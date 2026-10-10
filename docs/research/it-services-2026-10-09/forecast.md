# What ranking would be worth: IT services forecast

**For:** T18, the plan stage (how many pages, of which kinds, in what order), and the founder's question "50, 500 or 1,000 pages?". **Written:** 9 Oct 2026, 00:45 to 01:25 IST. Research only: nothing in the repo, its worktrees, the live site or any account was changed. Public pages read: Advanced Web Ranking's CTR study, First Page Sage's and Ruler Analytics' conversion benchmarks, Ahrefs' ranking-time study, Google's "Do you need an SEO?" page (9 Oct, 00:50 to 01:10 IST).
**Inputs:** `demand-clusters.csv` and `demand.md` (this folder; rebuilt pool by pool with the demand stage's own `build_demand.py`, run read-only into `forecast-tools/tmp/`; the rebuild is byte-identical to `demand-clusters.csv` and every pool sum matches its cell); `docs/research/keyword-planner/2026-10-09-it/` (bids, the Discover export's low bids); Cowork's Google checks of 7 and 8 Oct (`scratchpad/tracker-today/cowork-paste.txt`, `docs/research/cowork-report-2026-10-08.md`); `inventory.md`; `docs/launch/rank-tracker.csv`; our published price posts (A2 website cost, B11 software cost, N3 AI automation cost, W9 maintenance cost) and the web pillar's FAQ.
**Outputs:** this file; `forecast.csv` (575 rows: every buyer cluster in every market where it has demand, with searches, clicks, ad value and enquiries at positions 1, 3, 5 and 10, and its 12-month forecast); `forecast-monthly.csv` (the 12 months by scenario, status, market and service). Scripts in `forecast-tools/` rebuild all three (section 8).

**Status letters used throughout** (from each cluster's owner in `demand-clusters.csv`):

| | meaning | examples |
|---|---|---|
| **A** | reachable now: an indexable marketlube.in page or post owns it | web pillar, Calicut web page, software, CRM, AI, e-commerce, UI/UX and IT support pages; A2, A4, A6, B11, B14, C3, C6, C7, C14, C23, N3, W9, CP8 (push 22) |
| **B** | unlocked by our own decision | three posts to write (app cost, ERP implementation, the India bridge C24); the app page leaving noindex (D22) |
| **C** | gated on facts we don't hold yet | every UAE intent (marketlube.ae, unregistered; UAE proof and a Dubai address), Kochi pages (3 Kochi clients), IT support in Dubai (IT-12) |
| **D** | no presence | Qatar, Saudi Arabia, Oman, Bahrain, Kuwait, Trivandrum |
| **S** | skipped by our rules or not ours | national heads (KW §3), software product and price searches (Tally, SAP, HubSpot), xale.in's own searches, stack pages |

---

## 1. In one minute

1. **The ceiling for the pages we control is small.** If every intent we can reach (A and B) ranked **#3 at once**, the pages would draw about **3,800 clicks a month** (810 to 9,500), worth **Rs 1.6 to 6.7 lakh a month** at Google's top-of-page bids, and about **13 enquiries a month** (1 to 130). At **#1 everywhere**: about 12,000 clicks and **43 enquiries a month**. No number of extra pages takes A and B past that; only new demand (opened gates, new markets) does.
2. **The money is in the gated UAE set.** At #3, the C rows are worth **Rs 4.3 to 15 lakh a month** in ad money (99% of it UAE searches, 81% UAE web and apps) and about **31 enquiries a month**, more than A and B together. A UAE app click carries a top-of-page bid of Rs 1,410 to 4,860, a Kerala web click Rs 31 to 112.
3. **The realistic 12 months (Nov 2026 to Oct 2027) for a young site, pages we control (A + B):** a median of **about 4,900 clicks, 25 enquiries and 5 clients** in the year (10th to 90th percentile: 1,900 to 11,000 clicks, 8 to 69 enquiries, 1.5 to 14 clients at 1 in 10 to 3 in 10 enquiries). By **Oct 2027** the run rate is about **850 clicks, 4 enquiries and 0.8 clients a month** (380 to 1,800; 1.6 to 11; 0.3 to 2.3), traffic that would cost **Rs 87,000 a month** to buy (Rs 33,000 to 2.0 lakh). The plain scenario midpoints are lower (3,000 clicks and 13 enquiries in the year; 2.3 enquiries a month by Oct 2027); section 2.7 explains why the two differ.
4. **Where it comes from:** Kerala and India give about **80%** of the enquiries (UAE 9%; Qatar, Saudi Arabia and Oman, Bahrain and Kuwait about 3% each, through the India bridge and the posts). Web gives about 40%, apps 15%, software 14%, ERP 10%, CRM 9%, AI 6%. Only **14%** of the India-located searches behind A and B come from Kerala: the volume sits in national cost and comparison topics.
5. **Posts carry the clicks; service pages carry half the enquiries.** In the mid scenario posts bring 93% of the year's clicks and 50% of its enquiries. 63% of the #3 clicks in A and B come from searches where under half the searchers are buyers (Zoho and Odoo pricing, WhatsApp chatbots, landing page design).
6. **Local packs decide the Kerala and Dubai service pages.** Google shows a map pack on local "company in <place>" searches (our rank tracker's map grids and our one pack impression for a Calicut search say so; how often, query by query, is unrecorded), and where it shows it takes most of the clicks (Advanced Web Ranking measures a 94% loss for the #1 organic result). The Calicut web page's mid forecast is about **25 clicks and 0.9 enquiries in its first year**; the Business Profile, which only ranks near HiLITE, holds most of the rest.
7. **UAE, once marketlube.ae is live:** its first 12 months would bring a median of **10 enquiries** (0 to 99) and Rs 3.4 lakh of ad-equivalent traffic (0 to 29 lakh). If it opens in May 2027, the median before Oct 2027 is **zero** (90th percentile: 13 enquiries).
8. **Break-even** (our published lean-team rate, Rs 625 to 1,250 an hour; 50% contribution per client):
   - **25 items** (10 pages, 15 posts): about 620 hours, **3.9 person-months, Rs 5.6 lakh** in year 1 (2.4 to 12.5). It needs **10 website clients or 1.4 software clients a year** (0.85 or 0.12 a month). The median forecast (5 clients) pays for it in year 1 if one of them is a software, app or CRM build, and in year 2 at the Oct 2027 run rate even if all are websites.
   - **75 items** (every measured intent; 41 of its 51 pages gated, without presence or skipped by our rules): **13 person-months, Rs 19 lakh**; needs **35 website or 5 software clients a year**.
   - **300 pages:** **60 person-months, Rs 86 lakh**; needs **158 website or 22 software clients a year** (13 or 1.8 a month). That is above the forecast's 90th percentile (14 clients) and above what A and B would bring even at #1 for every intent (43 enquiries, about 8.6 clients a month at 1 in 5). The whole measured universe, every buyer intent in every market including the gated UAE, at #3 gives 68 enquiries a month: 300 pages pay back on website-sized deals only if we held #3 on nearly all of it.

---

## 2. How each number is made

### 2.1 Searches: from a Planner band to three numbers

Keyword Planner gives bands, not counts (the account has no spend). Each **pool** (phrases Planner treats as one, counted once per location, as in `demand.md` §2) is turned into numbers this way:

| band | low | mid | high | ceiling (shown in the CSV only) |
|---|---|---|---|---|
| 0 to 10 | 0 | 3 | 5 | 10 |
| 10 to 100 | 10 | 32 | 50 | 100 |
| 100 to 1K | 100 | 316 | 500 | 1,000 |
| 1K to 10K | 1,000 | 3,162 | 5,000 | 10,000 |
| 10K to 100K | 10,000 | 31,623 | 50,000 | 100,000 |

- **Low** is the band's floor: the least the data allows.
- **Mid** is the band's geometric midpoint (floor x 3.16), its median if searches are spread evenly on a log scale. Search volumes follow a long tail (most phrases sit near the bottom of their band), so Planner's arithmetic midpoint (5,000 for 1K to 10K) overstates the typical phrase. This is an assumption; no exact counts exist to test it.
- **High** is Planner's own midpoint, the figure `demand.md` sums. For a single phrase there is about a 30% chance (log-uniform) its true volume is higher still, up to the ceiling; for a sum of many pools, the high is already generous.
- **Kerala-localised bare searches** ("web design company" typed in Kerala, answered with the searcher's city) count **20%**: the Calicut-area share (Kozhikode and Malappuram, about 21% of Kerala's people, Census 2011), as `demand.md` assumes. Kerala is inside India: Kerala- and India-named phrases use the India location and are never added to the Kerala column.
- **Phrases with no data** (242 of the 708, including "custom website development company in kerala", "custom erp development in <place>", "ai powered crm and erp") count **zero**. They can still bring the odd enquiry; no number can be put on it.

### 2.2 Clicks: the curve

**Source: Advanced Web Ranking, Google Organic CTR Study, July 2026 snapshot** ("Google Organic CTR by Position: 2026 Study + AI Overviews", Iulia Lacriceanu, published 14 Sep 2026, advancedwebranking.com/seo/organic-ctr, read 9 Oct 2026). Method: more than 1.75 million tracked US results pages a month (about 1 million desktop, 750,000 mobile), clicks and impressions for the top 20 organic positions, with every page's features recorded. The forecast uses its **unbranded, all-device** curve (our targets are non-brand searches):

| position | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| CTR, unbranded, all devices, July 2026 | 19.38% | 9.64% | 6.02% | 3.88% | 2.68% | 1.86% | 1.37% | 1.10% | 0.94% | 0.81% |

Positions 11 to 20 use the study's only published page-two data (desktop, all results pages: 0.67% to 0.27%), held so that no lower position beats a higher one; below 20 counts zero. Positions between whole numbers are interpolated.

Caveats, stated rather than corrected: the data is **Google US**; India and the UAE curves weren't available to me (the study's country view needs its app). Most Indian searches are on phones, and US mobile #1 CTR was 35.74% against 20.02% on desktop in July 2026, so the all-device curve may understate the top positions in India; map packs take more of a phone screen, which pulls the other way. The curve moves fast: US desktop #1 CTR fell from 45.6% in February 2026 to 14.6% in May before settling near 20%, while mobile rose from about 30% to 39%. July 2026 sits low in that range (the 12-month average for #1 was 20.9%, the year before 28.0%), so the curve leans conservative.

### 2.3 Clicks: what our own results pages show, and the adjustment for each

The research files show three things that cut organic clicks below that average:

- **Map packs.** The rank tracker sets 7 x 7 map grids on the Calicut searches (K02, K06, K12, K32; "the map pack is distance-limited from HiLITE"); Cowork's 7 Oct check notes that our one Search Console impression for "digital marketing agency in calicut" (average 5.0) most likely came from the pack; the 8 Oct check found Marketlube "not in any map pack"; `keywords.md` gives "near me" searches to the Business Profile. The Bing captures (`serp-*.md`) can't show Google's packs. **Advanced Web Ranking, same study: a local pack alone cuts the #1 organic result's CTR by 94%** against the average (to 1.17%; with an AI Overview as well, by 97%).
- **Ads.** Planner's median competition index on hiring phrases (`demand.md` §3.2): India 10, Kerala 7, UAE 32, Qatar 36, Saudi Arabia 44, Oman, Bahrain and Kuwait 29. Gulf results pages carry far more ads. Same study: on commercial searches the #1 organic CTR is **11.91% against 20.02%** across all intents (desktop, July 2026), a ratio of **0.595** that already mixes in the ads, packs and AI Overviews of US money searches. The founder's 7 Oct screenshot shows ads on a Kerala CRM search too ("best academy crm": xale.in "the first result after the sponsored one").
- **AI Overviews.** Cowork's signed-in Google check of 7 Oct found one on **4 of 19** service searches, most of them Kerala-named (performance marketing agency in calicut, crm development company kerala, ai video production company in kerala, saas explainer video company); 1 of the 7 IT searches. The check read the page's HTML and may miss Overviews that load late. The 8 Oct check saw Marketlube named first in the one for "education marketing agency kerala". Same study: an Overview cuts #1 CTR by **52%** on average (20.02% to 9.69%; an Overview alone, 36%). Cost and comparison posts are the searches Overviews answer most.

The factor applied to the curve, by kind of results page:

| results page | low | mid (geometric midpoint) | high | low means | high means |
|---|---|---|---|---|---|
| local service search, searcher in India (every hiring row: "company in <place>", bare service nouns, near me) | 0.06 | 0.245 | 1.0 | a map pack on every search | no pack; few ads (Kerala competition 7) |
| local service search, searcher in the Gulf | 0.06 | 0.189 | 0.595 | a map pack on every search | no pack; ads as on US money searches |
| cost, comparison and learning searches (posts) | 0.484 | 0.696 | 1.0 | an AI Overview on every search | no Overview |

The packs and Overviews shown by the research are within these ranges; the mid is not a measurement, only the midpoint on a log scale.

### 2.4 Ad value

**Ad value = clicks x the top-of-page bid range**, pool by pool, in INR (Planner's "top of page bid, low range" and "high range", Sep 2025 to Aug 2026; the Discover export's low bids added from its raw files). Pools with 100 to 1K searches or more and no bid take the location's median bid for the service, as in `demand.md`; smaller pools with no bid add nothing, so ad value runs slightly low. Raw bids are used, outliers included (Saudi app phrases bid up to Rs 12,649; flagged in `max_bid_hi`). Ad value is what the same traffic would cost to buy on Google Ads, not revenue.

### 2.5 Enquiries and clients

- **Service pages:** low **1.5%** of clicks enquire (First Page Sage, "B2B Conversion Rates by Industry, 2026", Evan Bailyn, published 18 Sep 2025, updated 23 Dec 2025, data Jan 2022 to Aug 2025: IT and managed services, conversions per unique visitor, all channels; software development 1.1%); high **8%** (Ruler Analytics, "Conversion Rate Benchmarks 2026", 26 May 2026: organic search, professional services 8.1%, software 7.9%; 110 million sessions; a conversion is a qualified lead or sale, forms and calls); mid **3.5%** (their geometric midpoint, rounded). Our own GA4 week (1 to 7 Oct: 6 WhatsApp or call taps in 50 sessions, mostly direct and brand) is too small and too branded to use.
- **Posts:** **0.2% / 0.5% / 1.5%**, an assumption (no published post-level benchmark found; set below First Page Sage's site-wide 1.5% because most readers of a cost or learning post are not hiring yet).
- **Buyer share:** each pool's enquiries are multiplied by `demand.md`'s intent factor: hire 1.0, bare service noun 0.4, cost 0.7, comparison 0.6, product price ("zoho crm pricing") 0.3, vendor choice 0.3, learning 0.3, product 0.05.
- **Clients:** **1 in 10 / 1 in 5 / 3 in 10** enquiries, an assumption. Xale holds Marketlube's own figure; replace this when it is exported.

### 2.6 The ramp: how a young domain climbs

Evidence:
- **Ahrefs** (Patrick Stox, "How Long Does It Take to Rank in Google? And How Old Are Top Ranking Pages?", 15 May 2025; a random sample of pages first seen in 2023): only **1.74%** of new pages reached the top 10 within a year (5.7% in 2017); **40.82%** of those that did, did so within a month; 72.9% of top-10 pages are more than 3 years old and the average #1 page is 5 years old. Ranking is "fast or not at all" more often than a slow climb.
- **Our site** (relaunched 2 Oct 2026): Google had indexed **34 of 118** known pages (4 Oct data); 30 Sep to 5 Oct, 20 clicks from 307 impressions at an average position of 11, mostly brand searches. Within 5 days `/services/packaging-design` ranked **#6** for "packaging design company in kerala" and by 8 Oct `/industries/education` was **#1** for "education marketing agency kerala" (niche searches). The IT pages were **not in Google's top 50** for any of 7 IT searches on 7 Oct; `/services/web-development` was still "Discovered, not indexed" on 8 Oct and the Calicut web page unknown to Google until indexing was requested that day.
- **The results pages:** directories and lists hold 4 to 9 of 10 places on most head searches; on Kerala web searches TechBehemoths, GoodFirms, Sortlist, Justdial and long-established agencies lead; on UAE searches every result read was a `.ae` firm with a Dubai address or a directory (`demand.md` §3.4, §5.2).

Positions by month after a page can first rank (blank = not indexed or below 20, no clicks). Month 1 is November 2026 for pages that exist today.

| tier | rows | scenario | m1 | m2 | m3 | m4 | m5 | m6 | m7 | m8 | m9 | m10 | m11 | m12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| R1 niche: Kerala- or Calicut-named long tail, narrow posts | WEB-CLT, SW-KL, ERP-KL, APP-KL, CRM-SMB, ERP-SMB, PRICE-SW, PRICE-AI, PRICE-WEB-MAINT, CRM-IMPL, and the small Kerala build wordings (redesign, custom website, WordPress, web app, portal, CRM and ERP builds) | low | | | 40 | 30 | 25 | 22 | 20 | 18 | 16 | 15 | 14 | 13 |
| | | mid | | 30 | 18 | 12 | 9 | 8 | 7 | 6 | 6 | 5 | 5 | 5 |
| | | high | 20 | 8 | 5 | 4 | 3 | 3 | 2 | 2 | 2 | 2 | 2 | 2 |
| R2 contested local heads | WEB-KL, WEB-HEAD@KL, APP-HEAD@KL, SW-HEAD@KL, AI-HEAD@KL, IT-HEAD@KL, UIUX-HEAD@KL, ECOM-HEAD@KL, WEB-KOCHI | low | | | | 60 | 50 | 45 | 40 | 35 | 32 | 30 | 28 | 26 |
| | | mid | | | 50 | 40 | 32 | 26 | 22 | 19 | 16 | 14 | 12 | 11 |
| | | high | | 30 | 18 | 12 | 9 | 7 | 6 | 5 | 5 | 4 | 4 | 4 |
| R3 national topics (posts against established publishers and vendors) | PRICE-WEB-KL, PRICE-APP, PRICE-ECOM, CRM-WA, WA-BOT, WEB-LANDING, AI-AGENTS, ERP-IMPL, AI-ERP-LEARN, EINVOICE-UAE, CRM-RE, SW-OFFSHORE | low | | | 50 | 45 | 40 | 35 | 32 | 30 | 28 | 26 | 25 | 24 |
| | | mid | | 45 | 32 | 25 | 20 | 17 | 15 | 14 | 13 | 12 | 11 | 10 |
| | | high | 30 | 15 | 10 | 8 | 7 | 6 | 5 | 5 | 5 | 4 | 4 | 4 |
| R5 vendor-owned price searches (Odoo's and Zoho's own pages hold #1) | ZOHO-PRICE, ODOO-PRICE, ERPNEXT-PRICE, PRICE-CRM, PRICE-ERP | low | | | | 70 | 60 | 50 | 45 | 40 | 38 | 36 | 35 | 34 |
| | | mid | | | 60 | 45 | 35 | 28 | 24 | 20 | 18 | 16 | 15 | 14 |
| | | high | | 30 | 18 | 12 | 9 | 8 | 7 | 6 | 6 | 5 | 5 | 5 |
| R4 a new marketlube.ae, from the month it opens | every C row in the UAE | low | never opens within the 12 months | | | | | | | | | | | |
| | | mid | | | 60 | 45 | 35 | 28 | 24 | 20 | 18 | 16 | 15 | 14 |
| | | high | | 40 | 25 | 16 | 11 | 8 | 7 | 6 | 5 | 5 | 4 | 4 |

When each group can first rank (assumption; the plan sets the real dates):

| group | low | mid | high |
|---|---|---|---|
| A (pages and posts live today) | Nov 2026 | Nov 2026 | Nov 2026 |
| B posts (app cost, ERP implementation, India bridge) | Jan 2027 | Dec 2026 | Nov 2026 |
| B app page (D22 lifted) | Apr 2027 | Dec 2026 | Dec 2026 |
| C UAE (.ae registered, 3 permissioned GCC projects, address question settled) | not within 12 months | May 2027 | Feb 2027 |
| C Kochi pages (3 Kochi clients) | not within 12 months | not within 12 months | Apr 2027 |

D and S rows aren't forecast (zero): no page is planned for them under our rules.

### 2.7 Two ways to read the uncertainty

- **Scenarios** (low, mid, high) multiply one end of every input together: the low takes floor volumes, a map pack on every search, the slow ramp and the lowest enquiry rate, so it rounds to almost nothing; the high takes Planner midpoints, no pack, the fast ramp and an 8% enquiry rate. They are **bounds, not outcomes**.
- **Simulation** (`forecast-tools/mc.py`, 4,000 draws): each pool's searches drawn log-uniform within its band; one draw per run for the map-pack factor (shared by every hiring row), one for the post factor, one ranking speed per tier (between its low, mid and high paths on a log scale), one enquiry rate for service pages (1.5% to 8%) and one for posts (0.2% to 1.5%), one point in each bid range, one close rate (10% to 30%); opening months fixed at the mid. It reports the 10th, 50th and 90th percentiles. Its median runs **1.6 to 2 times the scenario mid** (clicks and enquiries), because a sum of many pools tends to their average (above each band's median) and because the clicks a tier earns rise steeply when it ranks faster (the fast path is worth far more than the slow path loses). **Use the simulated range for planning; the scenario mid is the cautious case.**

### 2.8 The arithmetic, worked

**"Web design company in Kerala" (WEB-KL, the web pillar), searched in India, at #3:**
- Pools: one at 1K to 10K ("web design company in kerala" = "website design company in kerala" = "website designing company in kerala"), three at 100 to 1K, two at 10 to 100. Searches: low 1,000 + 3 x 100 + 2 x 10 = **1,320**; mid 3,162 + 3 x 316 + 2 x 32 = **4,173**; high 5,000 + 3 x 500 + 2 x 50 = **6,600** a month.
- Clicks at #3: 6.02% x factor. Low 1,320 x 6.02% x 0.06 = **4.8**; mid 4,173 x 6.02% x 0.245 = **62**; high 6,600 x 6.02% x 1.0 = **397** a month.
- Ad value (mid): 62 clicks x Rs 31 (search-weighted low bid) to 62 x Rs 112 (high bid) = **Rs 1,900 to 6,800 a month**.
- Enquiries (mid): 62 x 3.5% x 1.0 = **2.2 a month** (low 4.8 x 1.5% = 0.07; high 397 x 8% = 32).

**Web design or development company in Dubai and the UAE (WEB-DXB, gated), searched in the UAE, at #3:**
- 17 pools: five at 1K to 10K, five at 100 to 1K, six at 10 to 100, one at 0 to 10. Searches 5,560 / 17,583 / 27,805.
- Clicks: 17,583 x 6.02% x 0.189 = **200 a month** (low 20, high 996).
- Ad value: 200 x Rs 485 to 200 x Rs 1,705 = **Rs 0.96 to 3.4 lakh a month**. Enquiries: 200 x 3.5% = **7 a month**.

**"Odoo pricing" in the UAE (ODOO-PRICE, B14 post), at #3:** one pool at 1K to 10K and five at 10 to 100: searches 1,050 / 3,320 / 5,250. Clicks 3,320 x 6.02% x 0.696 = **139**. Ad value 139 x Rs 120 to 139 x Rs 512 = **Rs 16,500 to 70,000 a month**. Enquiries 139 x 0.5% x 0.3 (product-price buyers) = **0.2 a month**: large, valuable traffic that rarely hires anyone.

**The Calicut web page (WEB-CLT) through its first year, mid:** searches 632 a month (two pools at 100 to 1K). Positions Nov to Oct: not indexed, 30, 18, 12, 9, 8, 7, 6, 6, 5, 5, 5. Clicks a month = 632 x CTR at that position x 0.245: 0, 0, 0.9, 1.0, 1.5, 1.7, 2.1, 2.9, 2.9, 4.1, 4.1, 4.1, **25 in the year**; enquiries 25 x 3.5% = **0.9**.

---

## 3. What ranking would be worth (a month, if we held the position)

### 3.1 By market and status

Each cell: mid, with the low and high scenarios in brackets. "#3" means every row in the group at position 3 at once.

| market | status | searches a month | clicks at #1 | clicks at #3 | at #5 | at #10 | ad value at #3 (mid; low bid to high bid) | enquiries at #3 |
|---|---|---|---|---|---|---|---|---|
| Kerala and India | A | 69,000 (22,000 to 110,000) | 8,400 (1,800 to 21,000) | 2,600 (550 to 6,500) | 1,200 | 350 | Rs 68K to 3.1 lakh | 9 (0.6 to 94) |
| Kerala and India | B | 16,000 (5,000 to 25,000) | 1,900 (410 to 4,900) | 600 (130 to 1,500) | 270 | 81 | Rs 18K to 77K | 2.6 (0.2 to 23) |
| Kerala and India | C | 4,300 (1,400 to 6,800) | 200 (16 to 1,300) | 63 (5 to 410) | 28 | 9 | Rs 2.8K to 8.1K | 2.2 (0.1 to 32) |
| Kerala and India | D | 700 (220 to 1,100) | 36 (3 to 210) | 11 (1 to 66) | 5 | 1.5 | Rs 400 to 1.2K | 0.3 (<0.1 to 5) |
| Kerala and India | S | 55,000 (18,000 to 88,000) | 5,400 (1,000 to 17,000) | 1,700 (320 to 5,300) | 750 | 230 | Rs 42K to 1.7 lakh | 13 (0.6 to 180) |
| UAE | A | 11,000 (3,400 to 17,000) | 1,400 (310 to 3,300) | 440 (96 to 1,000) | 200 | 59 | Rs 61K to 2.5 lakh | 0.9 (0.1 to 7) |
| UAE | B | 700 (220 to 1,100) | 81 (17 to 200) | 25 (5 to 61) | 11 | 3 | Rs 1.9K to 9.6K | 0.1 (<0.1 to 1.2) |
| UAE | **C** | **78,000** (25,000 to 120,000) | 2,900 (300 to 14,000) | 900 (92 to 4,400) | 400 | 120 | **Rs 4.2 lakh to 14.9 lakh** | **27** (1.2 to 300) |
| UAE | D | 2,900 (900 to 4,500) | 110 (11 to 530) | 34 (4 to 160) | 15 | 5 | Rs 1.9K to 9.1K | 0.9 (<0.1 to 11) |
| UAE | S | 2,400 (770 to 3,900) | 180 (32 to 560) | 55 (10 to 170) | 24 | 7 | Rs 3.9K to 44K | 0.5 (<0.1 to 6) |
| Qatar | A | 1,200 (360 to 1,800) | 110 (21 to 290) | 33 (6 to 91) | 15 | 4 | Rs 770 to 3.1K | 0.2 (<0.1 to 2.4) |
| Qatar | B | 260 (80 to 400) | 25 (5 to 66) | 8 (1.6 to 21) | 3 | 1 | no bids | 0.1 (<0.1 to 0.6) |
| Qatar | C | 2,100 (620 to 3,300) | 76 (7 to 380) | 24 (2.2 to 120) | 10 | 3 | no bids | 0.8 (<0.1 to 9) |
| Qatar | D | 5,600 (1,800 to 8,900) | 210 (20 to 1,000) | 64 (6 to 320) | 29 | 9 | Rs 3.6K to 27K | 2.2 (0.1 to 25) |
| Qatar | S | 950 (290 to 1,500) | 35 (3 to 170) | 11 (1 to 54) | 5 | 1.5 | Rs 120 to 580 | 0.3 (<0.1 to 3) |
| Saudi Arabia | A | 1,500 (470 to 2,400) | 150 (31 to 400) | 47 (10 to 120) | 21 | 6 | Rs 5.2K to 20K | 0.2 (<0.1 to 2.5) |
| Saudi Arabia | B | 280 (90 to 450) | 26 (5 to 72) | 8 (1.6 to 22) | 4 | 1.1 | Rs 240 to 820 | 0.1 (<0.1 to 0.8) |
| Saudi Arabia | C | 2,200 (670 to 3,500) | 87 (9 to 410) | 27 (2.9 to 130) | 12 | 4 | Rs 240 to 1.1K | 0.8 (<0.1 to 9) |
| Saudi Arabia | D | 8,000 (2,500 to 13,000) | 290 (29 to 1,500) | 91 (9 to 460) | 41 | 12 | Rs 32K to 1.8 lakh | 3 (0.1 to 35) |
| Saudi Arabia | S | 920 (280 to 1,500) | 37 (4 to 170) | 11 (1.3 to 53) | 5 | 1.5 | Rs 130 to 550 | 0.3 (<0.1 to 3) |
| Oman, Bahrain, Kuwait | A | 1,100 (330 to 1,700) | 100 (20 to 270) | 32 (6 to 85) | 14 | 4 | Rs 850 to 4.3K | 0.2 (<0.1 to 2.1) |
| Oman, Bahrain, Kuwait | B | 200 (60 to 320) | 17 (3 to 49) | 5 (1 to 15) | 2.4 | 0.7 | no bids | 0.1 (<0.1 to 0.5) |
| Oman, Bahrain, Kuwait | C | 2,200 (660 to 3,400) | 86 (9 to 400) | 27 (2.9 to 130) | 12 | 4 | Rs 100 to 370 | 0.8 (<0.1 to 9) |
| Oman, Bahrain, Kuwait | D | 6,300 (2,000 to 9,900) | 230 (24 to 1,100) | 72 (7 to 360) | 32 | 10 | Rs 4.5K to 19K | 2.4 (0.1 to 27) |
| Oman, Bahrain, Kuwait | S | 950 (290 to 1,500) | 38 (4 to 180) | 12 (1.3 to 55) | 5 | 1.6 | Rs 90 to 300 | 0.3 (<0.1 to 3) |
| **all markets** | **A + B** | **100,000** (32,000 to 160,000) | **12,000** (2,600 to 31,000) | **3,800** (810 to 9,500) | 1,700 | 510 | **Rs 1.6 lakh to 6.7 lakh** | **13** (0.9 to 130) |
| **all markets** | **C** | 89,000 | 3,400 | 1,000 | | | Rs 4.3 lakh to 15 lakh | 31 |
| **all markets** | **every status** | 274,000 | 22,000 | 6,900 | | | Rs 6.7 lakh to 26 lakh | 68 |

At #1 the enquiries are 43 a month for A + B, 101 for C and 220 for every status (mid). The Gulf rows of A and B are the India bridge: Gulf searchers typing Kerala- or India-named phrases ("web development company in kerala" from the UAE bids Rs 2,035).

### 3.2 By service and market

Each cell: searches a month, mid (of which A + B) · enquiries a month at #3, mid (of which A + B).

| service | Kerala and India | UAE | Qatar | Saudi Arabia | Oman, Bahrain, Kuwait | all markets |
|---|---|---|---|---|---|---|
| Web design and development | 38,000 (23,000) · 13 (5.1) | 38,000 (790) · 13 (0.2) | 3,700 (390) · 1.5 (0.1) | 4,400 (420) · 1.7 (0.1) | 4,500 (350) · 1.8 (0.1) | 89,000 (25,000) · 31 (5.7) |
| Apps | 14,000 (10,000) · 3.7 (1.9) | 17,000 (350) · 6 (0.1) | 1,200 (130) · 0.5 (<0.1) | 1,600 (160) · 0.6 (0.1) | 740 (130) · 0.3 (<0.1) | 35,000 (11,000) · 11 (2.1) |
| Custom software, web apps, portals | 8,900 (4,100) · 3.5 (1.1) | 8,900 (410) · 3.2 (0.1) | 1,700 (140) · 0.7 (<0.1) | 2,800 (190) · 1.1 (<0.1) | 2,400 (140) · 0.9 (<0.1) | 25,000 (5,000) · 9.4 (1.3) |
| ERP, accounting, Odoo, e-invoicing | 42,000 (10,000) · 3 (0.8) | 10,000 (6,900) · 1.2 (0.4) | 800 (290) · 0.1 (<0.1) | 1,200 (220) · 0.2 (<0.1) | 770 (200) · 0.1 (<0.1) | 55,000 (18,000) · 4.7 (1.3) |
| CRM, Zoho | 29,000 (26,000) · 2 (1.5) | 4,400 (2,300) · 0.5 (0.1) | 660 (160) · 0.1 (<0.1) | 600 (160) · 0.1 (<0.1) | 660 (130) · 0.1 (<0.1) | 35,000 (28,000) · 2.8 (1.7) |
| AI and automation | 9,800 (8,900) · 1.1 (0.6) | 3,300 (630) · 1 (<0.1) | 730 (260) · 0.2 (<0.1) | 1,000 (540) · 0.2 (<0.1) | 650 (260) · 0.2 (<0.1) | 16,000 (11,000) · 2.6 (0.6) |
| E-commerce | 2,500 (1,800) · 0.7 (0.3) | 2,900 (190) · 0.8 (<0.1) | 330 (63) · 0.1 (<0.1) | 290 (63) · 0.1 (<0.1) | 270 (35) · 0.1 (<0.1) | 6,200 (2,200) · 1.8 (0.4) |
| UI/UX | 660 (350) · 0.3 (0.1) | 1,700 (32) · 0.5 (<0.1) | 140 (3) · 0.1 (<0.1) | 190 (32) · 0.1 (<0.1) | 170 (32) · 0.1 (<0.1) | 2,900 (450) · 1 (0.1) |
| IT support and services | 550 (480) · 0.2 (0.2) | 7,800 (0) · 2.9 (0) | 770 (0) · 0.3 (0) | 800 (0) · 0.3 (0) | 480 (0) · 0.2 (0) | 10,000 (480) · 3.9 (0.2) |

Ad value at #3 a month, all statuses (mid, low bid to high bid), and the A + B share: web Rs 1.8 to 6.6 lakh (A + B Rs 17K to 73K); **apps Rs 2.5 to 8.9 lakh** (Rs 9K to 44K); ERP and Odoo Rs 82K to 3.3 lakh (Rs 55K to 2.0 lakh); CRM and Zoho Rs 69K to 3.3 lakh (Rs 48K to 2.3 lakh); custom software Rs 31K to 1.4 lakh (Rs 7K to 25K); AI Rs 28K to 1.3 lakh (Rs 18K to 90K); IT support Rs 23K to 1.0 lakh (Rs 460 to 1K); e-commerce Rs 7K to 35K; UI/UX Rs 2K to 8K.

### 3.3 The 25 biggest rows by ad value at #3

| row | market | status | searches (low / mid / high) | clicks #1 | #3 | #5 | #10 | ad value at #3 (mid) | enquiries at #3 |
|---|---|---|---|---|---|---|---|---|---|
| APP-DXB | UAE | C | 2,100 / 6,600 / 10,000 | 240 | 76 | 34 | 10 | Rs 1.1 lakh to 3.7 lakh | 2.6 |
| WEB-DXB | UAE | C | 5,600 / 18,000 / 28,000 | 640 | 200 | 89 | 27 | Rs 96K to 3.4 lakh | 7 |
| APP-HEAD@UAE | UAE | C | 3,000 / 9,400 / 15,000 | 340 | 110 | 48 | 14 | Rs 1.0 lakh to 3.0 lakh | 2.9 |
| WEB-HEAD@UAE | UAE | C | 3,400 / 11,000 / 17,000 | 390 | 120 | 54 | 16 | Rs 30K to 1.2 lakh | 2.6 |
| APP-HEAD@KSA | Saudi | D | 200 / 630 / 1,000 | 23 | 7 | 3 | 1 | Rs 14K to 82K | 0.3 |
| ZOHO-PRICE | India | A | 5,700 / 18,000 / 28,000 | 2,400 | 750 | 340 | 100 | Rs 17K to 74K | 1.2 |
| ODOO-PRICE | UAE | A | 1,000 / 3,300 / 5,200 | 450 | 140 | 62 | 19 | Rs 16K to 70K | 0.2 |
| BILLING-SW-PRICE | India | S | 8,400 / 27,000 / 42,000 | 3,600 | 1,100 | 500 | 150 | Rs 11K to 60K | 1.7 |
| EINVOICE-UAE | UAE | A | 1,000 / 3,200 / 5,000 | 430 | 130 | 60 | 18 | Rs 23K to 58K | 0.2 |
| ZOHO-PRICE | UAE | A | 480 / 1,500 / 2,400 | 200 | 64 | 28 | 9 | Rs 7.6K to 52K | 0.1 |
| APP-KSA | Saudi | D | 110 / 350 / 550 | 13 | 4 | 1.8 | 0.5 | Rs 6.8K to 50K | 0.1 |
| ITSVC-DXB | UAE | C | 1,400 / 4,500 / 7,000 | 160 | 51 | 23 | 7 | Rs 12K to 45K | 1.8 |
| HUBSPOT-SF-PRICE | India | S | 300 / 950 / 1,500 | 130 | 40 | 18 | 5 | Rs 14K to 43K | 0.1 |
| PRICE-WEB-KL | India | A | 3,900 / 12,000 / 20,000 | 1,700 | 520 | 230 | 70 | Rs 9.1K to 42K | 1.8 |
| WA-BOT | India | A | 2,000 / 6,300 / 10,000 | 850 | 260 | 120 | 36 | Rs 6.7K to 41K | 0.2 |
| SW-DXB | UAE | C | 1,400 / 4,300 / 6,800 | 160 | 49 | 22 | 7 | Rs 9.9K to 37K | 1.7 |
| CRM-RE | India | A | 1,000 / 3,200 / 5,000 | 430 | 130 | 59 | 18 | Rs 9.5K to 34K | <0.1 |
| PRICE-APP | India | B | 2,500 / 7,900 / 12,000 | 1,100 | 330 | 150 | 45 | Rs 6.9K to 31K | 1.2 |
| IT-HEAD@UAE | UAE | C | 760 / 2,400 / 3,800 | 88 | 27 | 12 | 4 | Rs 7.4K to 31K | 0.7 |
| ERP-DXB | UAE | C | 470 / 1,500 / 2,400 | 54 | 17 | 8 | 2.3 | Rs 6K to 30K | 0.3 |
| AI-HEAD@UAE | UAE | C | 760 / 2,400 / 3,800 | 88 | 27 | 12 | 4 | Rs 8.2K to 29K | 0.8 |
| SW-HEAD@UAE | UAE | C | 520 / 1,600 / 2,600 | 60 | 19 | 8 | 2.5 | Rs 3.5K to 26K | 0.5 |
| ITSUP-DXB | UAE | C | 220 / 700 / 1,100 | 25 | 8 | 4 | 1.1 | Rs 2.9K to 24K | 0.3 |
| ODOO-PRICE | India | A | 1,500 / 4,700 / 7,500 | 640 | 200 | 88 | 27 | Rs 4.6K to 23K | 0.3 |
| WEB-IN | India | S | 3,300 / 10,000 / 17,000 | 500 | 150 | 69 | 21 | Rs 4.1K to 18K | 5 |

Every buyer row, with all four positions, the ad value ends and the enquiries, is in `forecast.csv`.

---

## 4. The 12-month forecast (Nov 2026 to Oct 2027)

### 4.1 Month by month, pages we control (A + B), scenarios

| month | clicks, low / mid / high | enquiries, low / mid / high | ad value, mid (low bid to high bid) |
|---|---|---|---|
| Nov 2026 | 0 / 0 / 29 | 0 / 0 / 0.9 | Rs 0 |
| Dec 2026 | 0 / 0 / 680 | 0 / 0 / 8 | Rs 0 |
| Jan 2027 | 0 / 19 / 1,300 | 0 / 0.2 / 21 | Rs 750 to 3.9K |
| Feb 2027 | 0 / 24 / 1,800 | 0 / 0.2 / 30 | Rs 930 to 4.8K |
| Mar 2027 | 0 / 110 / 2,400 | 0 / 0.5 / 43 | Rs 4.7K to 20K |
| Apr 2027 | 0 / 240 / 3,000 | 0 / 0.8 / 52 | Rs 10K to 43K |
| May 2027 | 1.8 / 290 / 4,200 | <0.1 / 1 / 75 | Rs 12K to 51K |
| Jun 2027 | 4 / 380 / 4,600 | <0.1 / 1.6 / 87 | Rs 16K to 67K |
| Jul 2027 | 4 / 440 / 4,600 | <0.1 / 1.9 / 88 | Rs 18K to 79K |
| Aug 2027 | 4 / 500 / 6,200 | <0.1 / 2.2 / 110 | Rs 20K to 89K |
| Sep 2027 | 4 / 500 / 6,200 | <0.1 / 2.2 / 110 | Rs 20K to 89K |
| Oct 2027 | 4 / 530 / 6,200 | <0.1 / 2.3 / 110 | Rs 22K to 96K |

### 4.2 The likely range (simulation, 4,000 draws): 10th / 50th / 90th percentile

| measure | A + B (pages we control) | C: the UAE pages, first 12 months if .ae opened in Nov 2026 | C: if .ae opens in May 2027 (to Oct 2027) |
|---|---|---|---|
| 12-month clicks | 1,900 / **4,900** / 11,000 | 0 / 390 / 3,000 | 0 / 0 / 410 |
| 12-month enquiries | 8 / **25** / 69 | 0 / 10 / 99 | 0 / 0 / 13 |
| 12-month clients (1 in 10 to 3 in 10 enquiries) | 1.5 / **5** / 14 | 0 / 1.9 / 20 | 0 / 0 / 2.5 |
| 12-month ad value | Rs 1.6 lakh / **5.1 lakh** / 12.4 lakh | Rs 0 / 3.4 lakh / 29 lakh | Rs 0 / 0 / 3.9 lakh |
| Oct 2027 clicks a month | 380 / **850** / 1,800 | 0 / 91 / 590 | 0 / 0 / 230 |
| Oct 2027 enquiries a month | 1.6 / **4** / 11 | 0 / 2.4 / 20 | 0 / 0 / 7 |
| Oct 2027 clients a month | 0.3 / **0.8** / 2.3 | 0 / 0.4 / 4 | 0 / 0 / 1.4 |
| Oct 2027 ad value a month | Rs 33K / **87K** / 2.0 lakh | Rs 0 / 79K / 5.7 lakh | Rs 0 / 0 / 2.1 lakh |

The UAE median is zero in some cells because in more than half the draws a new `.ae` site hasn't reached the top 20 within the window.

### 4.3 Totals by market and service (A + B)

| | 12-month clicks, scenario mid (low to high) | 12-month enquiries, scenario mid (low to high) | 12-month enquiries, simulated 10th / 50th / 90th | 12-month ad value, scenario mid (low bid to high bid) |
|---|---|---|---|---|
| Kerala and India | 2,500 (17 to 34,000) | 10 (<0.1 to 610) | 6 / 20 / 56 | Rs 71K to 3.2 lakh |
| UAE | 350 (2 to 4,400) | 1.1 (<0.1 to 49) | 0.6 / 2.1 / 6 | Rs 45K to 1.9 lakh |
| Qatar | 53 (1 to 780) | 0.4 (<0.1 to 24) | 0.2 / 0.7 / 2.7 | Rs 1.4K to 5.9K |
| Saudi Arabia | 73 (2 to 1,000) | 0.6 (<0.1 to 29) | 0.3 / 0.9 / 3 | Rs 6.5K to 27K |
| Oman, Bahrain, Kuwait | 50 (1 to 720) | 0.4 (<0.1 to 22) | 0.2 / 0.7 / 2.5 | Rs 1K to 5K |
| Web design and development | 710 (3 to 11,000) | 5 (<0.1 to 330) | 2.7 / 9 / 31 | Rs 15K to 63K |
| Apps | 280 (<0.1 to 4,600) | 1.9 (<0.1 to 120) | 0.9 / 4 / 11 | Rs 6.6K to 31K |
| Custom software, web apps, portals | 210 (5 to 3,200) | 1.8 (<0.1 to 100) | 0.9 / 3 / 10 | Rs 7.1K to 26K |
| ERP, accounting, Odoo, e-invoicing | 530 (4 to 7,100) | 1.3 (<0.1 to 58) | 0.7 / 2.4 / 7 | Rs 40K to 1.5 lakh |
| CRM, Zoho | 760 (5 to 9,400) | 1.2 (<0.1 to 46) | 0.5 / 2 / 6 | Rs 37K to 1.8 lakh |
| AI and automation | 450 (6 to 5,100) | 0.8 (<0.1 to 32) | 0.4 / 1.5 / 4 | Rs 18K to 87K |
| E-commerce | 71 (<0.1 to 920) | 0.4 (<0.1 to 20) | 0.2 / 0.8 / 2.3 | Rs 1K to 5.6K |
| UI/UX | 7 (<0.1 to 220) | 0.2 (<0.1 to 14) | 0.1 / 0.3 / 1.4 | under Rs 200 |
| IT support and services | 4 (0 to 170) | 0.1 (0 to 10) | 0 / 0.1 / 0.8 | under Rs 1K |
| **all, A + B** | **3,000** (23 to 41,000) | **13** (0.1 to 730) | **8 / 25 / 69** | **Rs 1.2 lakh to 5.4 lakh** |
| of which A (live today) | 2,600 | 10 | | Rs 1.1 lakh to 4.8 lakh |
| of which B (our decision) | 470 | 2.5 | | Rs 14K to 62K |

C, in the scenarios: zero in the mid (`.ae` opens May 2027 and doesn't reach the top 20 by October); 7,400 clicks and 520 enquiries in the high (opens Feb 2027, ranks fast, Kochi opens Apr 2027).

### 4.4 The rows that carry the A + B forecast

| row | market | owner | tier | searches mid | clicks at #3 (mid) | Oct 2027 position (low / mid / high) | 12-month clicks, mid (low to high) | 12-month enquiries, mid (low to high) |
|---|---|---|---|---|---|---|---|---|
| PRICE-WEB-KL | India | A2 website-development-cost-kerala | R3 | 12,000 | 520 | 24 / 10 / 4 | 440 (0 to 5,000) | 1.5 (0 to 52) |
| WEB-KL | India | /services/web-development | R2 | 4,200 | 62 | 26 / 11 / 4 | 33 (0 to 1,500) | 1.1 (0 to 120) |
| WEB-CLT | India | /web-design-company-calicut | R1 | 630 | 9 | 13 / 5 / 2 | 25 (0.4 to 780) | 0.9 (<0.1 to 62) |
| PRICE-APP | India | app cost post (to write) | R3 | 7,900 | 330 | 26 / 11 / 4 | 230 (0 to 3,200) | 0.8 (0 to 33) |
| ZOHO-PRICE | India | A6 and B14 | R5 | 18,000 | 750 | 34 / 14 / 5 | 350 (0 to 4,700) | 0.5 (0 to 21) |
| SW-KL | India | /services/custom-software-development | R1 | 350 | 5 | 13 / 5 / 2 | 14 (0.2 to 430) | 0.5 (<0.1 to 34) |
| APP-KL | India | /services/app-development (once indexable) | R1 | 410 | 6 | 20 / 5 / 2 | 14 (<0.1 to 440) | 0.5 (<0.1 to 35) |
| SW-OFFSHORE | India | India bridge post C24 (to write) | R3 | 2,600 | 110 | 26 / 11 / 4 | 76 (0 to 1,000) | 0.4 (0 to 15) |
| PRICE-AI | India | N3 ai-automation-cost-india | R1 | 950 | 40 | 13 / 5 / 2 | 110 (5 to 1,200) | 0.4 (<0.1 to 12) |
| WEB-HEAD@KL | Kerala (Calicut share) | Calicut web page and Business Profile | R2 | 1,700 | 26 | 26 / 11 / 4 | 14 (0 to 610) | 0.3 (0 to 27) |
| PRICE-SW | India | B11 custom-software-development-cost-india | R1 | 630 | 26 | 13 / 5 / 2 | 72 (3 to 780) | 0.3 (<0.1 to 8) |
| APP-HEAD@KL | Kerala (Calicut share) | /services/app-development | R2 | 1,800 | 26 | 40 / 12 / 4 | 11 (0 to 510) | 0.2 (0 to 22) |
| WA-BOT | India | C3 whatsapp-ai-chatbot-business | R3 | 6,300 | 260 | 24 / 10 / 4 | 220 (0 to 2,500) | 0.2 (0 to 7) |
| PRICE-ECOM | India | A2, for now | R3 | 1,600 | 66 | 24 / 10 / 4 | 56 (0 to 640) | 0.2 (0 to 7) |
| ERP-KL | India | software page (ERP in the title) | R1 | 440 | 7 | 13 / 5 / 2 | 18 (0.3 to 540) | 0.2 (<0.1 to 13) |
| EINVOICE-UAE | UAE | C23 uae-e-invoicing | R3 | 3,200 | 130 | 24 / 10 / 4 | 110 (0 to 1,300) | 0.2 (0 to 6) |
| CRM-WA | India | A4 whatsapp-crm-guide | R3 | 3,200 | 130 | 24 / 10 / 4 | 110 (0 to 1,300) | 0.2 (0 to 6) |
| WEB-LANDING | India | C14 landing-page-checklist | R3 | 3,200 | 130 | 24 / 10 / 4 | 110 (0 to 1,300) | 0.2 (0 to 6) |
| ERP-IMPL | India | ERP implementation post (to write) | R3 | 3,200 | 130 | 26 / 11 / 4 | 95 (0 to 1,300) | 0.1 (0 to 6) |
| ODOO-PRICE | India | B14 or an Odoo comparison page | R5 | 4,700 | 200 | 34 / 14 / 5 | 93 (0 to 1,200) | 0.1 (0 to 6) |

The top ten rows hold 54% of the A + B enquiries; the first three (the website cost post, the web pillar and the Calicut web page) hold 28%.

---

## 5. Break-even: how many clients the pages must bring

### 5.1 What a client is worth (our own published bands; mid = geometric midpoint)

| client | fee band (source) | contribution at 50% (low / mid / high) |
|---|---|---|
| Website, Kerala | Rs 60,000 to 2 lakh, a custom-designed business site (A2) | Rs 30,000 / 55,000 / 1 lakh |
| Website, Gulf | AED 8,000 to 30,000 (web pillar FAQ), Rs 2.1 to 7.8 lakh at Rs 26.14 to the dirham (Rs 95.99 to the dollar, FBIL 1 Oct 2026, as B11 uses; the dirham pegged at 3.6725) | Rs 1.0 / 2.0 / 3.9 lakh |
| E-commerce store | Rs 1.2 to 4 lakh (A2) | Rs 60,000 / 1.1 lakh / 2 lakh |
| Custom software, CRM, portal; apps | Rs 4 to 16 lakh (B11; no published app band, so apps use it too) | Rs 2 / 4 / 8 lakh |
| ERP | Rs 12 to 48 lakh (B11) | Rs 6 / 12 / 24 lakh |
| AI automation | Rs 20,000 to 10 lakh (N3) | Rs 10,000 / 71,000 / 5 lakh |

The 50% contribution follows B11's planning rule (we bill at twice the salary of the people doing the work). The pricing stage may replace these bands with our new "from" prices.

### 5.2 What the pages cost (assumption)

Hours per item, low / mid / high: a data-rich service or market page 16 / 24 / 40; a sourced post 8 / 12 / 20; upkeep 4 / 8 / 12 a year per item. Team cost Rs 625 / 900 / 1,250 an hour (B11's lean Kerala team, Rs 1 to 2 lakh a person-month of 160 hours). Founder review, mockups and fact-checks sit inside the hours.

| programme | hours, year 1 (build and upkeep) | person-months | year-1 cost | a month | break-even: website clients | break-even: software clients |
|---|---|---|---|---|---|---|
| **25 items** (10 pages, 15 posts) | 620 (380 to 1,000) | 3.9 (2.4 to 6.2) | **Rs 5.6 lakh** (2.4 to 12.5) | Rs 46,500 | **0.85 a month, 10 a year** (0.2 to 3.5 a month) | **0.12 a month, 1.4 a year** (0.02 to 0.52) |
| **75 items** (51 pages, 24 posts: every measured intent) | 2,112 (1,308 to 3,420) | 13.2 (8.2 to 21.4) | **Rs 19 lakh** (8.2 to 42.8) | Rs 1.58 lakh | **2.9 a month, 35 a year** (0.7 to 12) | **0.40 a month, 4.8 a year** (0.1 to 1.8) |
| **300 pages** | 9,600 (6,000 to 15,600) | 60 (37.5 to 97.5) | **Rs 86 lakh** (37.5 lakh to 1.95 crore) | Rs 7.2 lakh | **13 a month, 158 a year** (3 to 54) | **1.8 a month, 22 a year** (0.4 to 8) |

Gulf website clients: 0.23, 0.78 and 3.6 a month for the three programmes. ERP clients: 0.04, 0.13 and 0.6 a month.

### 5.3 Against the forecast

- **Forecast clients, A + B:** a median of **5 in year 1** (1.5 to 14), and **0.8 a month by Oct 2027** (0.3 to 2.3), about 10 a year if positions hold.
- **What they would be worth:** if all were Kerala websites, about Rs 2.6 lakh of contribution in year 1; at the forecast's own enquiry mix (web 41%, apps 15%, software 14%, ERP 10%, CRM 9%, AI 6%, e-commerce 3%) and mid fees, about Rs 3 lakh a client, or roughly Rs 14 lakh. The second figure depends on software and ERP enquiries closing at full size, which is the least tested assumption here.
- **25 items:** paid for in year 1 if one of the five clients is a software, app or CRM build; in year 2 at the Oct 2027 run rate even if every client is a website.
- **75 items:** needs about 5 software-sized or 35 website clients a year, above the year-1 median. Of the 51 page intents `demand.md` measures, 41 are gated (13 UAE, 3 Kochi, 1 Trivandrum), without presence (17 in Qatar, Saudi Arabia, Oman, Bahrain and Kuwait) or national heads our rules skip (7), so most of the extra items add cost without adding forecast demand until their gates open.
- **300 pages:** needs about 66 enquiries a month at 1 in 5 for website-sized deals (9 for software-sized). A + B at #1 everywhere gives 43; every measured buyer intent in every market at #3 gives 68. On website-sized deals it can't pay back from the intents we may build pages for, even at #1 on all of them; on software-sized deals it needs #1 to #3 across the reachable set within the year, which section 2.6's evidence puts out of reach for a young domain.

### 5.4 Against buying the same clicks

- The A + B organic traffic of year 1 would cost **Rs 5.1 lakh** to buy at top-of-page bids (Rs 1.6 to 12.4 lakh), about what the 25-item programme costs; by Oct 2027 it is worth **Rs 87,000 a month** (Rs 33,000 to 2.0 lakh) and keeps earning without a media bill.
- **Kerala web clicks are cheap; UAE clicks are dear.** "Web design company in kerala" bids Rs 31 to 112 a click: Rs 20,000 a month buys about 180 to 650 clicks now, against about 70 organic clicks in the whole first year for the Kerala web service rows (the pillar, the Calicut page and its bare-search and near-me shares; mid, 2,900 in the high). UAE web clicks bid Rs 485 to 1,705 and app clicks Rs 1,410 to 4,860: that is where ranking saves the most money, and where it is gated.

---

## 6. What the numbers imply for the page-count question (for the plan stage to weigh)

1. **Demand, not page count, caps the result.** The measured buyer universe is about 274,000 searches a month at the mid estimate; the part we can reach today is about 100,000 of it. 86% of that sits on post topics (cost, comparison, product-price and learning searches), and 57% in rows where under half the searchers are buyers; the service pages' own searches are about 14,000 a month. Extra pages on unmeasured phrasings (242 of the 708 have no data) add cost and no forecastable clicks.
2. **A handful of pages carries the forecast.** Ten rows hold 54% of the A + B enquiries: the website cost post, the web pillar, the Calicut web page, the app cost post, the Zoho comparison, the software page, the app page, the India bridge post, the AI cost post and the Calicut web page's bare-search share. Making those the strongest pages in their results moves the forecast more than adding new ones.
3. **The UAE is where ranking is worth most and where nothing ranks yet.** The C rows are worth Rs 4.3 to 15 lakh a month at #3 in ad money; a site that opens in May 2027 most likely earns little of it before Oct 2027. Every month the `.ae` gates stay shut pushes that value back a month.
4. **Local service searches are won in the map pack as much as on the page.** The low scenario (pack on every search) leaves the Kerala and Dubai service pages almost nothing; the Business Profile and its distance limit from HiLITE decide much of the Calicut value. Not modelled here.
5. **Qatar, Saudi Arabia, Oman, Bahrain and Kuwait** would bring about 8 enquiries a month at #3 together (D rows, mid), from 20,000 searches; nothing is forecast while we have no presence there.

---

## 7. Could not verify, and every assumption

- **Ranges only.** No exact Planner counts exist (no ad spend). The mid (geometric midpoint) is a modelling choice; the simulation draws log-uniform within bands. If volumes sit nearer the floor (a steeper long tail), every figure falls proportionally.
- **CTR is US data** (Advanced Web Ranking, July 2026); India and UAE curves weren't available to me. US desktop CTR swung by a factor of three within 2026, so the curve may move by the time pages rank.
- **The map-pack, ads and Overview factors are bounds from one study** (the same AWR data), not measurements of our results pages. No one has recorded, query by query, which of our targets show a pack or an Overview on Google from Kozhikode or Dubai. A Cowork pass recording pack, Overview and ad count for the head search of each row in section 4.4 (20 searches) and the four UAE heads in section 3.3 would replace the factor ranges with facts.
- **Enquiry rates** come from site-wide and all-organic benchmarks (First Page Sage 2025, Ruler Analytics 2026), not from non-brand service-page traffic; post rates and close rates are assumptions. Xale's own enquiry and close figures would replace them.
- **Ramp paths are judgement**, anchored on Ahrefs' 2025 study and our first week of rankings; the true speed for the IT pages is unknown until they are indexed. The opening months for B and C are assumptions the plan replaces.
- **Ad value** uses raw top-of-page bids (Saudi app outliers included), counts nothing for small pools without bids, and is what the traffic would cost to buy, not what it earns.
- **Client values** use our published planning bands and a 50% contribution; apps have no published band (B11's portal band is used); actual margins and deal sizes weren't available.
- **Costs** use B11's lean-team rate and my hour estimates; the founder's own time is not priced separately.
- **Not modelled:** the Business Profile's map-pack clicks, brand searches, directories and referrals, AI assistants, xale.in's own traffic, Arabic searches (93% Saudi), seasonality, and the value a page keeps after month 12.
- **Calicut share** of Kerala's bare searches (20%) is `demand.md`'s population-based assumption.
- **Google's "Do you need an SEO?" page** no longer carries the often-quoted "four months to a year" line (page updated 5 Jun 2026; the archived version couldn't be fetched, HTTP 429), so it is not cited.

---

## 8. Files and how to rebuild

- `forecast.csv`: one row per buyer cluster and market (575). Columns: `cluster`, `location` (Planner location of the searcher), `market`, `service`, `intent`, `page_type` (service or post), `status` (A, B, C, D, S, GBP), `owner_page`, `serp_class`, `tier` (R1 to R5), `proof_fit` (from `demand.md`); `searches_low/mid/high/ceiling` a month; `calicut_share_applied`; `buyer_share` (intent-weighted share of searches); `bid_lo_avg`, `bid_hi_avg` (search-weighted top-of-page bids, Rs), `max_bid_hi`, `share_no_bid`; `ctr_factor_low/mid/high`; `clicks_p{1,3,5,10}_{low,mid,high}` a month; `adval_p{1,3,5,10}_low` (low clicks x low bids), `_mid_lo`, `_mid_hi` (mid clicks x low and high bids), `_high` (high clicks x high bids), Rs a month; `leads_p{1,3,5,10}_{low,mid,high}` enquiries a month; `first_month_{low,mid,high}`; `m12_position_{low,mid,high}`; `y1_clicks_*`, `y1_adval_lo_*`, `y1_adval_hi_*` (that scenario's clicks at the low and high bid), `y1_leads_*`, `y1_clients_*` for Nov 2026 to Oct 2027.
- `forecast-monthly.csv`: scenario, month, status, market, service, clicks, ad value at the low and high bid, enquiries, clients.
- `forecast-tools/`: `pools.py` (reruns `demand-tools/build_demand.py` read-only into `tmp/`, checks it matches `demand-clusters.csv`, adds the Discover low bids; writes `pools.json`), `forecast.py` (every constant in sections 2.1 to 2.6; writes the two CSVs and `facts.json`), `mc.py` (the simulation; `mc.json`), `tables.py` and `breakeven.py` (the tables above). Rebuild: `python3 -I pools.py <it-plan> <it-plan>/forecast-tools/pools.json`, then `forecast.py <it-plan>`, `mc.py <it-plan> 4000`, `tables.py <it-plan>`, `breakeven.py <it-plan>`.
- Raw pages read for the sources: `forecast-web/` (the AWR study's HTML and extracted text).
