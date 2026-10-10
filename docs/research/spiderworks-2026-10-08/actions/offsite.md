# Off-site and technical: the action plan after the SpiderWorks study

**Sweeper 3 (off-site and technical), 8 Oct 2026, 19:15 to 20:15 IST. Plan only: nothing in the repo, on the site or in any account was changed.** Execution is approved and runs as a separate build after release 21 merges.

Inputs: the reviewed report `spiderworks/report.md` (94 "Critic:" marks) and its research files and raw data (`architecture.md`, `authority.md`, `footprint.md`, `content.md`, `arch-raw/`, `authority-raw/`, `serp-raw/`, `recovery/serp-combined/`); the auditor's check `sw-actions/audit.md`; our rules (`docs/SEO-PRACTICES.md`, `docs/SEO-KEYWORDS.md`, `docs/CONTENT-AUTHORING.md`, `docs/CONSENT-REGISTER.md`); the Cowork reports of 7 and 8 Oct; `docs/launch/` (scorecard, citations, links, rank tracker, gbp-pack, reviews-kit, nap); `docs/prompts/` (directories, check-ups 2 and 3); `docs/TASKS.md` (15:45 IST); `docs/SEO-V2.md` §5; the merge branches (content/drillshore, content/zealous, fix/work-21, fix/cw2-22, content/consultant) and the education spec (`edu-build/spec.md`). Live reads were curl and plain HTTP requests only, one at a time, robots.txt checked first (section 9). Paths starting `spiderworks/`, `sw-actions/` or `edu-build/` are in the session scratchpad; paths starting `docs/` or `src/` are in the main checkout.

**Read this first**
1. Every SpiderWorks, directory and list position here is DuckDuckGo India, which shows Bing's index (report §1). Our Google positions are Cowork's signed-in checks from Kozhikode, so they are personalised. SpiderWorks' Google positions are still unmeasured.
2. Google indexing "today" is Search Console data of 4 Oct, the latest Cowork could see on 8 Oct. Check-up 3 (9 Oct) brings newer numbers.
3. Who does what. **Claude Code**: a build session, changing the site's code and the repo's docs. **Cowork**: Claude Cowork in the founder's signed-in Chrome. **Founder**: only Althameem (sign-ins, phone codes, client messages, money, decisions). **Others**: the ReelsBuddy and Xale teams, clients.
4. IDs. Existing TASKS IDs (D, G, O, N, T) are reused where an item already exists. New items here are **OS1 to OS30** (actions) and **OSD1 to OSD8** (decisions). Rank-tracker rows (K01, K110, B12) are a different series from TASKS' known issues (K1 to K19); this file always says "tracker row" for the first and "known issue" for the second.

---

## In one minute

1. **The site's technical base is clean. What holds us back is discovery and authority, not code.** All 165 sitemap URLs answered 200, "index, follow", self-canonical, one H1, valid JSON-LD with no rating or review markup, and came from Vercel's cache at a median 0.10 s (my crawl, 19:25 to 19:28 IST). SpiderWorks' HTML is never cached: 1.6 s median, up to 49 s (architecture.md §12). Against that: Google had indexed 34 of the 118 pages it knew (data of 4 Oct), Bing 2; we have 0 matching directory profiles, 0 Clutch reviews and 0 editorial links.
2. **Directories: start this week, TechBehemoths first, and choose categories by the list pages that rank.** TechBehemoths' packaging-design lists are #1 for all four packaging searches that name a Kerala place (Kerala twice, Kochi, Calicut). That is our best lane: Google #6 for "packaging design company in kerala", and SpiderWorks is in none of the 10 packaging top 20s. Sortlist holds the Kerala head terms; GoodFirms is #1 for "web design company in kozhikode"; Justdial's Calicut and Kozhikode lists sit at #6 to #9; Clutch's India lists are #1 for "saas explainer video company in india" and "motion graphics video company". D4 is the gate. The ready prompt needs five additions (section 3.6).
3. **Business Profile: we already lead in Calicut.** 4.8 from 70 reviews against SpiderWorks' Kozhikode profile at 5.0 from 3, in the same business park. Their Kozhikode primary category is "Internet marketing service", ours "Marketing agency", so the two don't share a primary category. We are in no map pack yet (Cowork, 8 Oct). Next: the phone switch (check-up 3, 9 Oct), D3, and review asks from 17 to 20 Oct.
4. **ReelsBuddy already credits us, but only in JavaScript and to the www host.** Its footer says "A Marketlube Company" and a box says "Visit our parent company's website", both linking `https://www.marketlube.in` with no nofollow (`docs/research/reelsbuddy.md` saw both on 28 Sep; SEO-V2 and D23 count only the server HTML). In the server HTML, every ReelsBuddy URL is the same 5.8 KB shell with the home page's title and canonical; `/robots.txt` and `/sitemap.xml` return that shell too. xale.in names Marketlube nowhere, and Xale is its own company (Xale Private Limited, three founders), so the "A Marketlube product" wording in SEO-V2 §5.2 #6 would be wrong for it (section 3.8).
5. **Client credits: 2 of the 7 client sites we built or designed credit us, and 1 links our site.** luxartbuilders.com: "Powered by Marketlube" to marketlube.in, rendered by JavaScript, still live. yesjay.in: "Marketlube" links our Instagram. clarixeducation.com, the DiYES admissions page, furnixr.com, zajel.com and skymark.in: no credit.
6. **The lists that rank give mentions, not links.** IIDE's Calicut list (#2 for "digital marketing agency in calicut") and Kerala list (#1 for "digital marketing company in kerala") link none of the agencies they name, and askDaman's Kerala list doesn't either. Most other ranking lists are agencies that rank themselves first, and they don't link their rivals. The only checked list that links the agencies it names (seoanalyst.in, SpiderWorks included) also sells "Featured Listing" spots. creativemonkeys.in is an agency's own service page, not a list (a correction to report §3.8). So the scorecard's 3 editorial followed domains by 1 Nov will very likely be missed. The realistic first ones are journalist requests and the data study, in November and December.
7. **Nothing records our Google positions over time.** `rank-tracker.csv` lists 76 queries and holds no positions. The readings sit in Cowork's prose reports. Start a dated rank log now, and before 1 Nov either buy the tracker (D41) or run the 80 searches on google.co.in signed out, so day 60 (1 Dec) has a measured baseline.
8. **One conflict-of-interest fix.** The review-ask list (`reviews-kit.md` §6) includes The Healthy Sugar Company, in which the founder is a partner. Take it off the review and directory-review lists.

---

## 1. Where we stand (8 Oct)

| Area | Marketlube | SpiderWorks | Source |
|---|---|---|---|
| Google indexing | 34 indexed of 118 known; 74 "Discovered, currently not indexed"; 7 "Crawled, currently not indexed" (2 are accounts.marketlube.in, O2); 2 redirects; 1 duplicate (the home page's two forms, resolving). Videos: 9 found, 0 indexed, "Video isn't on a watch page". Performance 30 Sep to 5 Oct: 20 clicks, 307 impressions, average position 11 | not measured | Cowork 8 Oct (data of 4 Oct) |
| Bing | 2 URLs indexed; sitemap "Success", 113 URLs, children last read 2 Oct; IndexNow received 41 URLs (7 Oct) and 48 (8 Oct, 47 pending crawl); 0 Copilot citations | in the DuckDuckGo top 20 for 28 of our 80 searches; we are in 1 | Cowork 7 and 8 Oct; footprint.md; known issue K10 |
| Sitemaps | index of 8 children; 165 URLs (pages 14, services 15, industries 8, locations 4, work 24, case studies 21, blog 79) plus 28 films on 3 pages in `sitemap-videos.xml`. 100 URLs carry a real `lastmod`, 65 carry none, as PRACTICES §5.2 requires. In the index, the locations and videos children have no `lastmod` until push 21 (fix/cw2-22). Google last read the index on 7 Oct (154 URLs) and had not picked up the video sitemap | 286 entries, 255 unique, 25 dead; every `lastmod` is the time of the request | my read 19:25 IST; Cowork 8 Oct; architecture.md §3.1 |
| robots.txt | allow all; 13 AI crawlers named and allowed; `/api/` and `/admin` disallowed; sitemap line | allow all | my read 19:25 IST |
| Structured data | 165 of 165 pages: valid JSON-LD; **0 AggregateRating, Review or rating keys**; FAQPage on 94 pages (the home page and 21 service, industry and market pages mark up only their 2 or 3 informational answers; 72 posts mark up 3 to 6 each); VideoObject for 28 films on 3 pages; Offers on 26 pages with no price except the SaaS pack; ProfilePage on both person pages; BreadcrumbList on 164 (not the home page) | star ratings in code on 13 pages, with four different review counts, never on screen; FAQPage on 48 city pages | my crawl; architecture.md §10.2; audit claim 6 |
| Speed | time to first byte from this Mac 0.10 s median, 0.22 s worst, all 165 served from cache; HTML median 293 KB (52 KB on the wire); home 852 KB (116 KB); 0 `<img>` without an alt attribute among 2,131; 0 titles over 60 characters; 0 duplicate titles. Field (Clarity, 7 Oct, 7 days): LCP 1.1 s, INP 190 ms, CLS 0 | 1.6 s median time to first byte, 3.7 to 49 s in a repeat test; HTML never cached; 1.1 to 1.25 MB of images a page, 0 lazy-loaded | my crawl; Cowork 7 Oct; architecture.md §12 |
| Business Profile | 1 profile: 4.8 from 70 reviews, 61 photos; Marketing agency (primary), Branding agency, Website designer, Video production service; 4th in Maps for "digital marketing agency HiLITE Business Park Kozhikode"; in no map pack for the 8 Oct searches | 5 profiles: Kochi 4.7 (92), Dubai 5.0 (27), Worcester 5.0 (4), Kozhikode 5.0 (3, ground floor of HiLITE Business Park, 23 photos, "Internet marketing service"), Pune 5.0 (1); none in Bangalore; Kozhikode absent from those 20 Maps results | authority.md §5 (Maps public data, 8 Oct 14:02 to 14:12 IST); Cowork 7 and 8 Oct |
| Directories | Clutch profile, 0 reviews, an old "team of techies" description; no TechBehemoths, GoodFirms, DesignRush or Sortlist profile; a Justdial listing with a wrong name may exist (citations.csv C05) | a profile on each: Clutch 0 reviews (read live); GoodFirms 0 and Sortlist 0 (archived Feb 2026 and Nov 2022); TechBehemoths 5 from 2017 to 2021 (archived Dec 2024) | Cowork 7 Oct; authority.md §6 |
| Our own brands | ReelsBuddy: credit in JavaScript only, to the www host; Xale: none | three owned sites with keyword-anchored "Top 10" lists | my reads 19:25 to 19:36 IST; authority.md §4 |
| Client credits | 2 of 7 sites; 1 links marketlube.in | in a sample of 10 client sites, 1 followed credit (fone4.in) and 1 nofollow | my reads; authority.md §7 |
| Editorial links | 0 (`links.csv` holds one row: Luxart's footer credit, which the KPI doesn't count) | 17 live pages with followed links from its own sites | links.csv; audit claim 9 |
| Rank tracking | 76 rows, no positions; 124 rows once pushes 21 to 23 merge (B13, K63 to K82, K83 to K109) | | rank-tracker.csv; the branches; edu spec §4.4 |

---

## 2. The plan by owner

### 2.1 Claude Code (site and repo)

| # | Action | When | Depends on | Existing item | Effort |
|---|---|---|---|---|---|
| OS1 | After each deploy (pushes 21, 22, 23): run the fixed IndexNow script with `--since` the last run plus the release's new URLs by name, keep the output, and hand Cowork that day's indexing list (section 3.1). Push 21's new URLs: `/case-studies/drillshore-academy`, `/case-studies/zealous-learning`, `/work/drillshore-academy-reels`, plus the changed `/case-studies`, `/work` and `/blog/education-marketing-case-studies` | each deploy | T16 merged | T16 (first use of its fix) | 10 min a release |
| OS2 | Write version 2 of the directories prompt with the five additions in section 3.6 (categories and city per site, Justdial and magicpin steps, review-link capture, where the profile shows in the ranking list pages, Drillshore and Zealous in the portfolio after push 21) | before the founder's sign-in session | D4 | D4, G5 | 30 min |
| OS3 | Write "Cowork check-up 4: off-site and technical" with the items check-up 3 doesn't carry (section 2.2, C) | for 12 to 14 Oct | none | N3 leftovers | 30 min |
| OS4 | Write the signed-out Google run: the 80 searches of `spiderworks/serp-raw/queries.csv` on google.co.in in a guest window, 15 a sitting, recording position and URL in the top 20 for marketlube.in and spiderworks.in, and the first directory in the top 10 | before 25 Oct | none | report decision 9 | 30 min |
| OS5 | Tracker hygiene in `docs/launch/rank-tracker.csv` (section 3.10): stale notes on tracker rows K06 to K09 and K29; add tracker row B12 for the Drillshore case study; the SpiderWorks study's rows from K110; the report's SpiderWorks URL corrections as notes | with the first docs commit after push 23 | pushes 22 and 23 merged | report §5.1; audit claim 20 | 45 min |
| OS6 | Start `docs/launch/rank-log.csv` (dated readings) and backfill the 7 and 8 Oct readings (section 3.10) | this week | none | new | 1 h |
| OS7 | Copy `queries.csv`, `fetch_ddg.py`, `parse_ddg.py` and `analyze.py` into `docs/research/spiderworks-2026-10-08/serp/` with a README: 5 to 8 s between requests, stop on HTTP 202, monthly, and retire it once D41 runs | this week | none | report decision 10 | 20 min |
| OS8 | Update `docs/launch/links.csv`: Luxart still live (8 Oct, JavaScript-rendered, followed); ReelsBuddy's two credits (followed, JavaScript-rendered, to the www host); Yesjay as `pending` (it links our Instagram); outreach targets as `pending` rows (section 3.9) | with OS5 | none | N6 (adds the 8 Oct findings) | 20 min |
| OS9 | Update `docs/launch/citations.csv`: C03 renamed Apple Business; C13 (Sortlist) to weeks 2 to 4 (SEO-V2 §5.2 #5); new rows for F6S, TopDevelopers' timing, Sulekha and QuicKerala (consultant categories, G13), seoanalyst.in (free listing only) and two to check (5bestincity, agencynetwork.org) | with OS5 | none | N6 | 20 min |
| OS10 | Markup once directory profiles are live and complete: add each to `sameAs` in `siteGraph()` (`src/lib/seo.ts`) next to the Clutch URL. Replace the Maps short link in `sameAs` and `hasMap` with the `cid` URL once Cowork confirms it (section 3.3) | after the directories run | Cowork's report | N16 (the Maps link) | 20 min |
| OS11 | Markup for our own brands, once the founder settles D23 (section 3.8): name ReelsBuddy from our Organization node only if it is part of Marketlube; Xale stays linked through the founders' Person nodes, which push 22 already writes | after D23 | D23 | D23 | 20 min |
| OS12 | A fix list for the ReelsBuddy site team (O4) and one for the Xale team (O3), in the style of `docs/prompts/zajel-site-fixes-2026-10-07.md` (section 3.8) | this week | none | O3, O4 | 40 min |
| OS13 | `reviews-kit.md` and `gbp-pack.md`: fill the Google review link; take The Healthy Sugar Company off the ask list; add Drillshore and Zealous; the second link per lane if OSD2 is approved; the SpiderWorks row in gbp-pack §2's neighbours table ("Internet marketing service", authority.md §5) | with OS5 | OSD2 | N6 | 30 min |
| OS14 | Draft the outreach note for list owners (factual, with our case studies, the dated review count and the HiLITE address, never asking for a link or a phrase) and one for clients' footer credits (the kit's §5 text exists) | this week | none | G20, G22 | 30 min |
| OS15 | Optional, if OSD4 says yes: a dated, visible line "4.8 from 70 Google reviews (8 Oct 2026)" on `/contact` and the home proof row, linking the profile; no markup (PRACTICES §5.4); updated at each monthly scorecard | after OSD4 | OSD4 | new | 1 h |
| OS16 | Day-7 speed record as planned (N5, 9 Oct), adding `/case-studies/clarix` (495 KB HTML, the heaviest page after the home page) to the four pages; no other speed work beyond N19 | 9 Oct | none | N5, N19 | as planned |

### 2.2 Cowork (in the founder's signed-in Chrome)

**A. Check-up 3, 9 Oct (written, no change).** Ten indexing requests, sitemaps, the home page's inspection, the duplicate canonical, the videos report; Bing's Site Scan and indexed count; five rank checks; the profile's phone switch; Clarity; GA4 (`docs/prompts/cowork-checkup-3-2026-10-09.md`, G23).

**B. The directories run (OS2's prompt), once the founder has signed in (OS17).**
- TechBehemoths, then the Clutch update, Sortlist, GoodFirms, DesignRush, with the categories and city in section 3.6.
- After the founder's phone code: claim Justdial and fix its name and categories (C05); claim magicpin and fix its name, locality and category (C04).
- Once the new main phone shows on Maps: Bing Places (import from the Business Profile, C02) and Apple Business (C03).

**C. Check-up 4: off-site and technical (OS3), 12 to 14 Oct.** These are the N3 items no check-up has run yet, plus new ones:
1. Search Console, Links: top linking sites and top linked pages, exported as CSV. Claude Code turns them into `links.csv` rows and checks each target URL answers 200 or redirects.
2. Search Console, Settings: Crawl stats (requests a day, average response time, responses by code) and "Search generative AI" set to Include (SEO-V2 §5.1 #2).
3. Search Console, Pages: the full "Excluded by noindex" list. It should be exactly the gated pages: Kochi, Qatar, Riyadh, app development, four industries and the Welt proposal.
4. Rich Results Test on 5 templates: `/`, `/services/packaging-design`, `/case-studies/bosq`, `/blog/product-label-design`, `/people/althameem-ali`. Never recorded before (N3).
5. Bing: delete the stale www site entry (N3); URL Inspection on `/services/seo`, `/services/packaging-design` and `/digital-marketing-agency-kerala`, noting the reason each isn't indexed; AI Performance.
6. Ahrefs Webmaster Tools: verify through the Search Console import (SEO-V2 §5.1 #14); export its backlinks and broken backlinks.
7. Open `https://www.google.com/maps?cid=3030747190778933116` and confirm it shows our profile (section 3.3).
8. Business Profile: how many reviews have no reply; the primary category of Ivoniz (HiLITE, 7th floor) and of the top 3 map results for "digital marketing agency calicut", "web design company calicut" and "social media marketing agency calicut" (the D3 input N3 asked for).
9. LinkedIn: follower counts for Marketlube (411 in a Bing snippet) and SpiderWorks (5,416 by a fetch tool), and the date of our last post.
10. Read `https://reelsbuddy.co.in/blog/top-video-production-company-kochi-2026` in the browser, where the JavaScript runs. Does it rank anyone first, and does it name or link Marketlube? It was #6 on DuckDuckGo for "video production company in kochi" on 8 Oct (section 3.8).
11. List sites, read only, with no form filled in: how an agency gets onto seoanalyst.in's regular Kozhikode list and onto ind.5bestincity.com's Kozhikode page (free or paid), and whether agencynetwork.org takes a free Kozhikode listing (section 3.9).

**D. Daily indexing requests**, about 10 a day, in the order of section 3.1. Each day the release URLs go first. Skip any URL that URL Inspection already shows as indexed.

**E. The signed-out Google run (OS4)** before 25 Oct, then again around 25 Nov, until D41 replaces it.

**F. Weekly (N18, Mondays from 12 Oct):** Search Console pages and performance; Bing's indexed count; new reviews and replies; Business Profile performance.

**G. Monthly (Mon 2 Nov):** the scorecard inputs; the ten AI prompts (`docs/research/ai-prompts.md`; month 0 was never recorded, so month 1 is the first).

### 2.3 Founder only

| # | Action | When | Existing item | Time |
|---|---|---|---|---|
| OS17 | Say go on D4, then sign up or sign in on TechBehemoths, GoodFirms, Sortlist and DesignRush (hello@marketlube.in), and on Clutch | this week | D4, G5 | 30 min |
| OS18 | Phone codes for the Justdial and magicpin claims; sign-ins for Bing Places and Apple Business | after OS17 | G13 | 20 min |
| OS19 | Directory fee and size fields (OSD5): hourly rate, minimum project size, team-size band. Default "Undisclosed" or blank | before the directories run | new | 5 min |
| OS20 | The client list with WhatsApp contacts (kept out of the repo); then 2 to 3 neutral asks a week from 17 to 20 Oct; reply to every review within 2 working days | 17 Oct onward | G10 | 20 min a week |
| OS21 | Footer-credit asks (section 3.9): Yesjay first (point "Powered By" at marketlube.in), then Clarix, DiYES and Furnixr; ZAJEL with consent ask 12, after its site fixes (O1) | from this week | G20 | 10 min a client |
| OS22 | Settle D23's wording (section 3.8) and forward OS12's fix lists to the ReelsBuddy and Xale teams | this week | D23, O3, O4 | 10 min |
| OS23 | D41: buy the rank tracker, set to Kozhikode (about ₹4,000 to ₹11,000 a month). D3: categories, with check-up 4's read of the top 3 map results | D41 now; D3 after check-up 4 | D41, D3 | 15 min |
| OS24 | Send the list-owner notes (OS14): IIDE first; askDaman and Brandveda next; the competitor lists last (section 3.9) | IIDE now; the rest from November | G22 | 10 min a note |
| OS25 | From November: 2 to 4 journalist requests a week (Featured, Qwoted); trade press only for real news; talks (KTX Global 2027: look for its call for speakers in January; KSUM; the Malabar Chamber); LinkedIn posts | Nov onward | G18, G22 | 1 h a week |
| OS26 | D6, the legal name: the domain's registry record names the registrant organisation "PRIMARKETLUBE LLP", Kerala (`spiderworks/authority-raw/rdap-marketlube.in.json`, read 8 Oct). Confirm the registered name, since directories and invoices may ask for it. Until then every profile says "Marketlube" | this week | D6 | 2 min |

### 2.4 Others, through the founder

| # | Who | What | Existing item |
|---|---|---|---|
| OS27 | ReelsBuddy's site team | OS12's list: the credit in the server HTML, linking `https://marketlube.in/`; a real robots.txt and sitemap; per-URL titles and canonicals; the inner-page stubs; the figures (D27) | O4 |
| OS28 | Xale's team | OS12's list: a brand-name credit line linking `https://marketlube.in/`; author pages that link the founders' pages here; a check of the WhatsApp number | O3 |
| OS29 | Clients | footer credits (OS21) and reviews (OS20) | G20, G10, O6 |
| OS30 | accounts.marketlube.in's owner; whoever answers D9 | the login redirect, noindex header and robots.txt, then a removal in Search Console (O2); the stray lalsons subdomain (D9) | O2, D9 |

---

## 3. Detail and evidence

### 3.1 Indexing (Google and Bing)

**Where it stands.** Google knew 118 URLs and had indexed 34 (data of 4 Oct). The live sitemaps now list 165. Twelve URLs were sent for indexing on 7 Oct, three on 8 Oct, and ten more are queued for 9 Oct (check-up 3). Bing has indexed 2 URLs, and its sitemap children were last read on 2 Oct.

**What my crawl rules out (19:25 to 19:28 IST).** No status, robots, canonical or header problem on any sitemap URL. All 9 gated pages answered "noindex, follow" and none is in a sitemap or `llms.txt`. `llms.txt` and the IndexNow key file answered 200. `http://` and `www.` reach the apex in one 308 each (`http://www.` takes two hops; no action). So no code change speeds up indexing today. What moves it is crawl demand: requests, sitemaps read again, links from pages Google has already indexed (push 21's "latest posts" row on the home page), and links from outside (directories, credits).

**The request queue** (Cowork, about 10 a day, after check-up 3's ten):
1. **Release URLs, on their day.** Push 21: the two new case studies, the new /work page, `/case-studies`, `/work`, `/blog/education-marketing-case-studies`. Push 22: both person pages (retitled), `/business-consultation`, `/about`, then each consultant post on its day. Push 23: `/industries/education/study-abroad-consultancies`, `/industries/education` and the education posts.
2. **Main pages not requested yet:** `/services/seo`, `/services/social-media-marketing`, `/services/performance-marketing`, `/services/branding`, `/services/video-production`, `/services/ecommerce-development`, `/services/ui-ux-design`, `/services/it-support`, `/digital-marketing-agency-dubai`, `/digital-marketing-agency-gcc`.
3. **Proof pages:** `/case-studies/xale`, `/case-studies/vona-school-of-design`, `/case-studies/skymark-education`, `/case-studies/luxart-builders`, `/case-studies/bosq`, `/case-studies/big-deals-realtors`, `/case-studies/hiline-developers`, `/case-studies/diyes`, `/case-studies/yesjay`, `/case-studies/tasheel-moral-academy`, `/case-studies/willmount`, `/case-studies/zajel`, `/case-studies/reelsbuddy`, `/ai-videos`.
4. **Industries:** real estate, construction and interiors, retail and e-commerce, restaurants and cafes, hotels and tourism, FMCG and food, automotive.
5. Then posts, newest first; /work pages and blog category pages last.

That is about 35 URLs on top of the releases, so about a week at 10 a day if nothing else competes.

**Bing.** Once T16 is live, IndexNow covers every new or changed URL (OS1). For the backlog, Cowork uses Bing's URL Inspection on the queue's main pages and records the reason each isn't indexed (check-up 4). Bing Places (C02) adds an entity record. Don't resubmit unchanged URLs through IndexNow in bulk: the protocol is for changed URLs, and the 2 Oct run already sent all 113.

**Targets** (scorecard): 80% of submitted URLs indexed by 1 Nov and 95% by 31 Dec in Google; in Bing, 50 URLs by 1 Nov and 120 by 31 Dec (report §5.4). Known issue K12 already marks the day-30 target as at risk.

**Hygiene that touches indexing, owned elsewhere.**
- The footer's Markets list links three noindex pages (Kochi, Qatar, Riyadh) from every page (audit, missed item 2; my crawl confirms all three answer "noindex, follow"). That's a decision for the on-site plan.
- accounts.marketlube.in sits in our domain property's "Crawled, currently not indexed" list (O2), and lalsons.marketlube.in serves a client page under our name (D9).

### 3.2 Sitemaps and robots

- **Sitemaps are right as they are.** No fake dates: 65 URLs carry no `lastmod` because nothing real dates them (PRACTICES §5.2). After push 21, the index carries `lastmod` for the locations child (8 Oct, the Kerala page's address change) and the videos child (the newest film's date). Cowork then resubmits the index in Search Console and Bing.
- **The video sitemap.** If check-up 3 shows `sitemap-videos.xml` still isn't listed, Cowork submits it on its own, so Search Console gives it a separate count. The films' status ("Video isn't on a watch page") is decision D50, not a sitemap fault.
- **robots.txt stays as it is.** It allows all crawlers and names the AI ones; previews are kept out by the `X-Robots-Tag` header, never by robots.txt (PRACTICES §5.2).
- **Our own brands.** xale.in has a proper robots.txt. On reelsbuddy.co.in, `/robots.txt` and `/sitemap.xml` both return the app's HTML shell (HTTP 200, text/html; read 19:25 IST). This goes on OS12's list.

### 3.3 Structured data

**Checked live on all 165 sitemap pages and the 9 gated pages (19:25 to 19:28 IST):**
- Every JSON-LD block parses. There is **no AggregateRating, Review, Rating, ratingValue, reviewCount or ratingCount anywhere**, so the rule "we never mark up ratings we don't show" holds, and in fact we mark up none at all. Client review counts (ZAJEL's 60,965, Skymark's 2,042) appear as dated text only.
- On the home page and the 21 service, industry and market pages that carry it, FAQPage markup holds only the 2 or 3 answers tagged informational. For example, on `/services/seo` it holds how long SEO takes, what it costs in Kerala and what GEO is; the pitch questions get no markup. The 72 posts mark up 3 to 6 questions each, from FAQ sections that hold informational questions only. That is CONTENT-AUTHORING §7 working. FAQ rich results aren't shown for a site like ours either way: report §2.3 quotes Google's 2023 limit to government and health sites, and SEO-V2 §5.6 records Google stopping FAQ results on 7 May 2026. The markup is kept for clean, quotable answers.
- VideoObject covers only full films: 15 AI films on `/ai-videos`, 10 Xale films on `/services/saas-explainer-videos`, 3 Bosq films. Muted previews carry none.
- Offers are services with no price, except the SaaS pack (₹10,000 and AED 400), which the page prints.
- There is one ProfessionalService node (the Calicut office), with hours `Mo-Sa 09:30-18:30`. No LocalBusiness exists for any place we are not.

**What changes, and when:**
1. **`sameAs`** (OS10). Today it lists Instagram, the LinkedIn company page, Facebook, Clutch and a Maps short link. Add each directory profile once it is live and complete, with the same name, address and phone. Clutch stays: it is already in `sameAs`, which is one more reason to fix its old description first. Add YouTube only when D35 puts real films on the channel.
2. **The Maps link** (N16). `https://maps.app.goo.gl/difZZMt53BvzCKUG8` redirects (302) to the place "Marketlube", `/g/11vzs1jlmz`, feature ID `0x3ba65b4a17e97c67:0x2a0f60832e642f7c`. The second half is the profile's `cid`: 3030747190778933116. Once Cowork confirms that `https://www.google.com/maps?cid=3030747190778933116` opens our profile, use it in `sameAs` and `hasMap` instead of the short link.
3. **Person nodes.** Push 22 already adds both founders' LinkedIn profiles and xale.in author pages to `sameAs`, and Xale Private Limited to `worksFor`, by the @id xale.in declares (`https://www.xale.in/#organization`, which I confirmed in xale.in's markup).
4. **Own brands** (OS11): only after D23 (section 3.8).
5. **Not changing:** no Review or AggregateRating, even after directory reviews arrive. If OSD4 says yes, our Google rating appears as text only (PRACTICES §5.4; Google's review-snippet rules make self-controlled reviews ineligible anyway, report §2.3). No `alternateName` "Market Lube": the old spelling stays out of the name fields (nap.md §1).
6. **Validation:** the Rich Results Test on five templates (Cowork, check-up 4) is the one check never recorded. Already tracked under N16: country codes in `areaServed` (2,487 Country nodes using "IN", "AE" and the like).

### 3.4 Page speed

- **Ours:** time to first byte 0.10 s median, every page served from Vercel's cache. Lab LCP 0.8 s on 4G for the home, education and packaging pages (Claude Code, 8 Oct). Field LCP 1.1 s, INP 190 ms, CLS 0 (Clarity, 7 Oct). Clarity's later "LCP 22 s average" covers 26 sessions and is skewed by outliers; check-up 3 asks for the 75th percentile.
- **Theirs:** time to first byte 1.6 s median, 26 to 49 s in a repeat test, HTML never cached, about 1.2 MB of images a page.
- **What we do:** nothing new. N5 (9 Oct) records PageSpeed from Google's servers: quote desktop, or the median of mobile runs, because of the known mobile emulation stall. N19 keeps the INP and home-page work. Known issue K2 tracks the home page's 852 KB of HTML (116 KB on the wire), which is under the lint's 1 MB warning and Googlebot's 2 MB limit. Speed is a lead to keep, not a gap.

### 3.5 Business Profile

| | Marketlube | SpiderWorks Kozhikode | SpiderWorks Kochi (head office) |
|---|---|---|---|
| Stars and reviews | **4.8 from 70** | 5.0 from 3 | 4.7 from 92 |
| Photos | 61 | 23 | 152 |
| Categories | Marketing agency (primary), Branding agency, Website designer, Video production service | Internet marketing service | 8, including Internet marketing service and Marketing agency |
| Address | 4th floor, HiLITE Business Park (1414) | ground floor, HiLITE Business Park | Kakkanad, Kochi |
| Website link | marketlube.in, tagged | spiderworks.in/kozhikode | spiderworks.in |
| Maps, "digital marketing agency HiLITE Business Park Kozhikode" | 4th | not in the 20 results | |

Source: authority.md §5, Maps public data, 8 Oct, 14:02 to 14:12 IST; our 70 matches Cowork's 7 Oct count.

**Sequence:**
1. **9 Oct (check-up 3):** the main phone becomes +91 90616 63675, with 085903 45332 kept as an extra number; the address stays (G6). Confirm that the ReelsBuddy post scheduled for 16 Oct says "3,000+ videos so far" (G2).
2. **After check-up 4's category read:** D3. One slot is free under our cap of four extra categories. The recommendation stays Software company, Graphic designer or Design agency, not Packaging company; the consultant spec wants the slot for Marketing consultant. Decide with the read, not before it. SpiderWorks' Kozhikode primary is "Internet marketing service", so our "Marketing agency" primary doesn't clash with it.
3. **Services (G6):** add "Label design", and "Business consultation (paid, one hour)" after push 22. A suggestion for the same edit session: "Education marketing", since education is our proven lane (Google #1 for "education marketing agency kerala", Cowork 8 Oct, signed in). The founder decides.
4. **Posts:** 10, 13, 16 and 19 Oct are scheduled; then one every two weeks, with our own images and tagged links (G6).
5. **Photos:** 2 to 4 a month from the shot list (gbp-pack §7), real photos only.
6. **Reviews:** section 3.7.
7. **Bing Places and Apple Business:** import once the new phone shows on Maps (C02, C03).
8. **Map-pack tracking:** D41's tracker, with a 7x7 grid on the six local tracker rows (K02, K03, K06, K12, K16, K32).

**Not doing:** a second profile anywhere (PRACTICES §6.1), a Kochi or Bangalore listing, or keywords in the name. The profile keeps "Marketlube | Digital Solutions" (settled 7 Oct; renaming needs re-verification).

### 3.6 Directories

**Why.** Directories hold about 14% of the top-10 places across our 80 searches (113 of 800; audit: 112 to 115 on the combined set). Where they rank depends on the place in the search (audit claim 12). The table adds which list pages rank, so each profile ticks the categories that put it on those pages. All positions are DuckDuckGo India (Bing), 8 Oct, from `spiderworks/recovery/serp-combined/ddg-results.csv`.

| Order | Directory | Top-10 searches by place (audit claim 12) | List pages that rank for our lanes (query number and position) | What the profile should pick | SpiderWorks there | Ours |
|---|---|---|---|---|---|---|
| 1 | **TechBehemoths** | Kerala 10, Calicut or Kozhikode 3, Kochi 2 | packaging-design: `/kerala` #1 (q16 and q17), `/kochi` #1 (q61), `/calicut` #1 (q62); web-design `/kerala` #1 (q12), web-development `/kerala` #1 (q13), custom-software-development `/kerala` #1 (q39), artificial-intelligence `/kerala` #1 (q44) and #2 (q32), e-commerce-development `/kerala` #3 (q15), web-development `/calicut` #3 (q67), web-design `/kozhikode` #3 (q66), branding `/kerala` #5 (q11) | Packaging design, Web design, Web development, E-commerce development, Custom software development, Artificial intelligence, Branding, Video production, Digital marketing. **City:** it publishes both "calicut" and "kozhikode" list URLs, so Cowork reports which one the profile lands in, and whether a second location field exists | 5 reviews, 2017 to 2021; "No Portfolio yet" (archived Dec 2024) | none |
| 2 | **Sortlist** | Kerala 19, Calicut or Kozhikode 2, Kochi 1 | digital-marketing `/kerala-kl-in` #1 (q02); s/performance-marketing `/kerala-kl-in` #1 (q09); branding `/kerala-kl-in` #1 (q11); l/kerala-kl-in #1 (q41); social-media #2 (q08); web-design #2 (q12); web-development #3 (q13); s/packaging-design #3 (q16) and #4 (q17); s/video #4 (q23); s/digital-marketing `/kozhikode-kl-in` #1 (q71); web-design `/kozhikode-in` #2 (q66) | Digital marketing, Performance marketing, Branding, Social media, Web design, Web development, Packaging design, Video. City Kozhikode (both "kozhikode-in" and "kozhikode-kl-in" URLs exist) | 0 reviews (archived Nov 2022) | none |
| 3 | **GoodFirms** | Kerala 9, Kochi 4, Calicut or Kozhikode 1 | top-web-design-companies `/kozhikode` #1 (q66); seo-agencies `/kerala` #2 (q06); web-development-agency `/kerala` #2 (q13); video-production `/kerala` #2 (q23); ecommerce-development-companies `/kerala` #4 (q15); artificial-intelligence `/kerala` #5 (q44) and #6 (q32); branding-agencies `/kerala` #10 (q11) | Web design, Web development, SEO, Video production, E-commerce, AI, Branding. City Kozhikode | 0 reviews (archived Feb 2026) | none |
| 4 | **Justdial** (claim, C05) | Calicut or Kozhikode 4, Kochi 2, Kerala 2 | Kozhikode Digital-Marketing-Services #6 (q71); Calicut Search-Engine-Optimization-Services #6 (q73); Calicut Packaging-Design-Services #8 (q62); Kozhikode Video-Production-Services #9 (q55); Kochi Marketing-Agencies-For-Education #2 (q45) and #3 (q50) | Claim the listing with the founder's phone; fix the name. Categories: Digital Marketing Services, Search Engine Optimization Services, Packaging Design Services, Video Production Services, Advertising Agencies, and Marketing Agencies For Education if offered for Kozhikode; consultant categories after push 22 (G13) | listings exist; a 4.7 rating seen only in a search snippet | a wrong-name listing may exist |
| 5 | **Clutch** (update) | none for Kerala, Kochi or Calicut; 5 Bangalore, 2 India, 3 with no place | in/agencies/video-production/explainer #1 (q60, "saas explainer video company in india"); in/agencies/video-production/motion-graphics #1 (q30); in/developers/artificial-intelligence/generative/video #9 (q57) and #10 (q25, q26) | Replace the old description with the master record (directories prompt). Service lines include Explainer videos, Motion graphics and AI video, which are our national lanes. Reviews are what move a profile up these lists | 0 reviews (read live) | profile, 0 reviews, old description |
| 6 | **DesignRush** | Kerala 2 and Kochi 1, all through Kochi pages | website-design-development `/in/kochi` #1 (q64) and #8 (q12); social-media-marketing `/in/kochi` #6 (q08) | Free listing only. Its ranking pages here are Kochi ones, where a Kozhikode agency won't show (my reading), so it comes last | only Google's rating, imported | none |
| Wave 2 | **TopDevelopers** (C15) | Kerala 7 | software-development-companies-in-kerala #3 (q39); ecommerce-developers `/kerala` #5 (q15); web-development-companies-in-kerala #8 (q13); digital-marketing-agencies `/kerala` #8 to #10 (q01, q02, q05) | Web development, custom software, e-commerce, digital marketing | not checked | none |
| Wave 2 | **F6S** (new row) | Kerala 3 | artificial-intelligence `/india/kerala` #1 (q32, "ai automation company in kerala") and #3 (q44) | Check the fit first: F6S lists startups and companies; Xale may fit there better than Marketlube | not checked | none |

**Five additions to the ready prompt** (`docs/prompts/cowork-directories-2026-10-08.md`, version 2 written by OS2):
1. The categories and city per site from the table above. Never tick app development anywhere while `/services/app-development` is gated (D22).
2. After the founder's phone code: the Justdial claim, then magicpin (C04, C05).
3. On each site, copy the review-request link into the report, so `reviews-kit.md` can use it (OS13).
4. Once a profile is live, open the list page that ranks for its city and service, then note whether the profile shows, on which page of the list, where SpiderWorks sits, and whether any spot is labelled "Sponsored" or "Featured" (authority.md §13, item 3).
5. Portfolio: add `/case-studies/drillshore-academy` and `/case-studies/zealous-learning` after push 21. The founder OK'd both as named, with data and spend (TASKS T14, T15). Every portfolio item repeats only what its case study publishes, with its labels (CONSENT-REGISTER).

**Fees and sizes** (OSD5). The prompt already says to leave hourly rate, minimum project size and team size as they are, or "Undisclosed". Our standing rule is never to publish fees beyond what the site prints (CONSENT-REGISTER §6), so a band goes in only if the founder picks one.

**KPI:** profiles and citations live and matching: 15 by 1 Nov, 25 by 31 Dec, 30 by 31 Mar (scorecard). The Business Profile, the four owned social profiles fixed (C06 to C09), Clutch, TechBehemoths, Sortlist, GoodFirms, DesignRush, Justdial, magicpin, Bing Places and Apple Business make 15. That is reachable by 1 Nov only if OS17 and OS18 happen this month.

**Guardrails:** free tiers only. A paid "featured" spot only as `rel="sponsored"`, logged in `paid-placements.csv` before paying (PRACTICES §7). No low-quality directories (Google lists "Low-quality directory or bookmark site links" as link spam, report §2.3). One name, address and phone everywhere (nap.md §1).

### 3.7 Reviews

- **Targets** (scorecard): Google 78 by 31 Dec (8 new) and 88 to 90 by 31 Mar. Clutch: 3 by **30 Nov**, not 31 Oct, because asks start 17 to 20 Oct and Clutch verifies each review (report critic's note). Then 5 by 31 Dec and 8 by 31 Mar. TechBehemoths' award threshold (5 reviews by late October, SEO-V2 §5.2 #5) is out of reach this year.
- **Who to ask** (`reviews-kit.md` §6): **remove The Healthy Sugar Company.** The founder is a small partner in it (`docs/research/consultant-founder-answers-2026-10-07.md`), and a review from a business the owner partly owns is a conflict of interest. Xale and ReelsBuddy are already excluded. Add Drillshore Academy and Zealous Learning, our newest named clients. ZAJEL gets its ask a week after its consent message (kit §6).
- **Links in each ask (OSD2).** The kit sends three fixed links (Google, Justdial, Clutch). With four more directories coming, the recommendation is Google first in every ask, plus one directory link assigned to each client by the kind of work before any ask goes out:
  - web and software clients: Clutch
  - packaging and branding clients: TechBehemoths
  - marketing and social clients: Sortlist or GoodFirms
  - Calicut shops and local businesses: Justdial

  Assigning the whole list by service type up front means nobody is chosen by how happy they are, which keeps us clear of review gating (PRACTICES §6.2). Default until the founder answers: the kit's three links.
- **Never:** suggest wording, stars, a service, a city or a keyword; ask only happy clients; incentivise; ask on the premises; set staff quotas (PRACTICES §6.2, kit §1). A client's contact goes into Clutch or TechBehemoths only with that client's OK (SEO-V2 §5.2 #5).
- **Replies:** reply to every new review within 2 working days. Check-up 4 counts older reviews with no reply, and the founder answers them with the kit's §4 texts.
- **Reviews on our pages:** quotes only with each reviewer's consent (G12), as text and never as markup. The dated rating line is OSD4.

### 3.8 Our own brands (D23)

**What they show today (curl, 19:25 to 19:36 IST):**

| | reelsbuddy.co.in | xale.in |
|---|---|---|
| Server HTML | a 5.8 KB shell for every URL, with the home page's title ("Best Reel Creation Agency in Kerala \| Calicut & Kochi \| ₹999 Onwards \| Reelsbuddy") and canonical `https://reelsbuddy.co.in/`; no JSON-LD; a meta keywords tag | full HTML (103 KB) with six JSON-LD blocks |
| Credit to Marketlube | JavaScript only: footer "A Marketlube Company" linking `https://www.marketlube.in` (`rel="noopener noreferrer"`, so followed); a "Want to know more about what we do? Visit our parent company's website" box linking the same; email hello@marketlube.in | none: "marketlube" appears 0 times |
| Organization markup | none in the server HTML | `@id` `https://www.xale.in/#organization`, legal name **Xale Private Limited**, three founders (Arjun CV, Althameem Ali, Fidal P, each "Founder ... & Director"), address Hilite Business Park, Tower 2, Second Floor; phone +91 62385 33609 |
| robots.txt and sitemap | both return the HTML shell (200, text/html) | proper robots.txt |
| Other | meta description "the best reel creation agency in Kerala with 1000+ projects" (D27a open; the founder's figure is 3,000+ videos); inner URLs served "not part of the homepage build yet" stubs with noindex on 28 Sep (`docs/research/reelsbuddy.md`) | its WhatsApp button opens +91 90616 63675, Marketlube's main number, while its markup lists +91 62385 33609 |

**What this means.**
- ReelsBuddy's credit exists, and has since at least 28 Sep (`docs/research/reelsbuddy.md` recorded the footer and the box). SEO-V2 §5.2 #6 counted "0 mentions" on 2 Oct because it read the server HTML only, so TASKS D23's "nothing added yet" is true only of the server HTML and of the markup. Google renders JavaScript, so it can see the credit. Crawlers that don't run JavaScript, which include several AI crawlers, see only the shell.
- Xale is a separate company with a third founder, so "A Marketlube product" would be untrue for it. The honest line is D23's default: "Built by the team behind Marketlube".
- "A Marketlube Company" and "parent company" on ReelsBuddy are claims about ownership. The founder calls it "another product from the house of marketlube" (`reelsbuddy.md`). Keep the words only if Marketlube does own it; otherwise use D23's default there too.

**Recommendation (OSD3):**
1. **ReelsBuddy** (OS12 to its team, O4):
   - put the credit line and link into the server HTML (`index.html`), linking `https://marketlube.in/` with the brand name as the link text
   - add a real robots.txt and sitemap
   - give each URL its own title and canonical in the HTML it serves
   - decide the inner-page stubs (restore them, or redirect them to the home page)
   - correct "1000+ projects"
   - leave its title alone: it carries tracker row K44's proof ("best reel creation agency in kerala"), and PRACTICES §1 rule 10 says don't break what ranks
2. **Xale** (OS12 to its team, O3): a footer line "Built by the team behind Marketlube" linking `https://marketlube.in/` in its server-rendered footer; author pages that link `marketlube.in/people/althameem-ali` and `/people/fidal-p` (O3b); a check that the WhatsApp button's number is intended.
3. **Our markup (OS11).** If ReelsBuddy is part of Marketlube, our Organization node names it, as `brand` or as `subOrganization` depending on whether it is a separate legal entity, and ReelsBuddy's markup points `parentOrganization` at `https://marketlube.in/#organization`. Xale stays linked only through the founders' Person nodes (push 22).
4. **The ReelsBuddy Kochi post.** "Top Video Production Company in Kochi - Complete 2026 Guide" (#6 on DuckDuckGo for "video production company in kochi") can't be read without JavaScript, so Cowork reads it (check-up 4, item 10). If it ranks ReelsBuddy or Marketlube first, or links us with keyword text, it is "SpiderWorks' network in miniature" (report §3.8). Reword it as a disclosed, unranked guide, or take Marketlube out of it.
5. **Limits:** one brand-name credit each; never keyword link text; never lists that rank us; never pages built only to cross-link (Google's link spam examples, report §2.3).
6. **Expected value: modest.** Two sites we control are not independent authority. They help Google and AI answers connect the brands; they won't lift rankings on their own.

### 3.9 Links we can earn

**Client credits** (curl, 19:28 to 19:33 IST; robots.txt checked first; the server HTML and up to four of each site's own scripts searched for "marketlube"):

| Site | Our work (as the case study says) | Credit today | Next |
|---|---|---|---|
| luxartbuilders.com | design and build | "© 2025 Luxart All rights reserved \| Powered by Marketlube", linking `https://marketlube.in`, no `rel` (followed), in a JavaScript chunk (`assets/footer-DLwyWQQi.js`); the server HTML is a 793-byte shell and robots.txt returns HTML | keep; if we next work on Luxart's site, ask Luxart whether the credit may move into the server HTML |
| yesjay.in | built | "Marketlube" linking `instagram.com/marketlube`, `rel="noopener noreferrer"`; its images load from our S3 bucket | **first ask (G20):** point it at `https://marketlube.in/` |
| clarixeducation.com | its site with its own CMS | none | ask, with consent ask 6 |
| admission.diyesinternational.edu.in | admissions landing page, built | none | ask, with consent ask 7; G19's fix list is still open |
| furnixr.com | store | none | ask |
| zajel.com | website designed and built | none | ask with consent ask 12, after O1's fixes |
| skymark.in | designed, not built | none | the kit asks only sites we designed and built; skip unless the founder wants "Design by Marketlube" |
| thehealthysugarcompany.com | its WooCommerce store isn't ours | none | never (kit §5) |

Marketing clients whose sites aren't ours (vonasod.com, bigdeals.pro, bosq.in, hilinedevelopers.com, drillshoreacademy.com, zealouslearning.com) mention us nowhere. A mention or a "marketing partner" line comes only if the client chooses, after its consent approval (SEO-V2 §5.2 #14; VONA first).

Credits stay a request: brand name only, the client chooses nofollow or not, never in a contract (PRACTICES §7; Google lists footer links spread across many sites as link spam). They count as `footer-credit`, not toward the editorial KPI.

**Lists that rank for our searches** (pages read 19:30 to 19:32 IST, robots.txt checked; positions from DuckDuckGo, 8 Oct):

| List | Ranks for | Written by | Links the agencies it names? | What to do |
|---|---|---|---|---|
| iide.co "2026's Top 12 Digital Marketing Agencies In Calicut" (updated 8 Apr 2026) | #2 "digital marketing agency in calicut" (tracker row K02, our home page's search) | IIDE, a digital marketing school | no: its outbound links go to its own course pages | **note to IIDE's editor now** (OS24): a mention, not a link, on the #2 result for our home page's search |
| iide.co "Top 10 Digital Marketing Companies In Kerala In 2026" (SpiderWorks #1; updated 7 Apr 2026) | #1 "digital marketing company in kerala", #7 "best digital marketing agency in kerala" | IIDE | no | the same note |
| askdaman.com "15 Best Digital Marketing Agencies In Kerala (2026)" (SpiderWorks #3) | #4 "best digital marketing agency in kerala", #6 "digital marketing agency in kerala" | askDaman | no | note, from November |
| brandveda.in "Top 10 SEO Company in Calicut (2025)" | #3 "seo company in calicut" | Brandveda, a digital marketing training institute | no | note, from November |
| captica.in Calicut top 10 | #5 "digital marketing agency in calicut" | Captica, an agency, itself #1 | no (its 2 outbound links go to Behance and a plugin site) | one note at most |
| flashyminds.com Calicut web development top 10 | #5 "website development company in calicut" | Flashyminds, an agency, itself #1 (with a method box; SpiderWorks #10) | no agency links | one note at most |
| visualbest.co "Best AI Video Production Companies in India 2026" | #1 "ai video production company in india" | Visual Best, itself first; names SpiderWorks | no (outbound links go to a content site and a booking page) | one note, with `/ai-videos` |
| whatastory.agency "Best 10 Explainer Video Companies In India" | #2 "saas explainer video company in india" | What a Story, itself #1 | no (outbound links go to a video directory, Behance and its own careers page) | one note, with the SaaS page |
| seoanalyst.in Kozhikode list | #9 "digital marketing agency in kozhikode" | SEOAnalyst.in; sells "Featured Listing" spots | **yes**: a followed "Visit Website" link to each of its six agencies, SpiderWorks included; the only checked list that links agencies | Cowork checks how an agency gets onto the regular list; free inclusion only; never a paid followed spot |
| brewmyidea.com Calicut social media | #6 "social media marketing agency in calicut" | Brew My Idea's own sales page | | skip |
| creativemonkeys.in "Top package designing agency in Calicut and Kochi" | #6 "packaging design company in calicut" | Creative Monkeys' own service page, not a list | | drop from report §3.8's outreach list |
| agencynetwork.org Kochi education list | #6 "education marketing agency" | a directory with "affiliate" wording; Kochi only | | check whether listing is free; low priority |
| ind.5bestincity.com Kozhikode | #7 "digital marketing agency in kozhikode" | refused my request (403) | | Cowork checks whether listing is paid |

Plus the Kerala lists in authority.md §8: Noir & Blanco (#2 for "best digital marketing agency in kerala"; itself #1; no link to SpiderWorks), Traffic Tail (itself #1) and OneCity ("no paid or referral relationship"; nofollow). These are competitors' lists: one factual note each, sent once, at most.

**The note** (OS14): who we are, the HiLITE address, links to three or four case studies with their labels, the dated review count, and what we specialise in. Never ask for a link, a position or a phrase, and never offer anything (PRACTICES §7).

**Everything else that earns links, from our own plans:**
- **Journalist requests:** 2 to 4 a week from November (Featured, Qwoted).
- **Trade press:** Adgully, exchange4media and Social Samosa, only for real news.
- **Our data study:** the Kerala business website index (N22: sample in November, measure in December, pitched to the business desks of Dhanam, Mathrubhumi and Manorama, plus KSUM and TiE Kerala).
- **Talks:** KTX Global 2027 (look for its call for speakers in January), KSUM, the Malabar Chamber.
- **Galleries:** D49 once 8 or more project pages are indexed. The free ones (SiteInspire, Lapa Ninja, Land-book) wait for the same gate; Behance for the Proteinuts and Tea Today packaging (G06).
- **YouTube:** films the clients allow (D35).
- **Printers:** a "design partner" line with printers we really work with (G22).
- **Wikidata:** only after 3 independent sources (N26).

**KPI realism.** The scorecard wants 3 editorial followed referring domains by 1 Nov. The lists that rank link nobody; profiles and credits don't count; press work starts in November. Score it red on 2 Nov with that reason, instead of chasing links that would break §7. The first realistic ones are journalist answers (November) and the data study (December).

### 3.10 The rank tracker and measurement

**Today.** `docs/launch/rank-tracker.csv` has 76 rows of queries, owner URLs and competitor URLs, and no positions: it was written to be loaded into a paid tracker (D41). Readings exist only in Cowork's reports: signed in, personalised, and stopped by a CAPTCHA after 19 searches on 7 Oct and at 39 results on 8 Oct.

**Actions:**
1. **D41 (OS23).** Buy the tracker, set to Kozhikode, mobile and desktop, with the 7x7 grid on six local rows. Until then, **OS4's signed-out run** of the 80 searches on google.co.in, 15 a sitting, before 25 Oct and again around 25 Nov. That measures SpiderWorks' Google positions too, which this study couldn't (report decisions 7 and 9).
2. **The rank log (OS6).** `docs/launch/rank-log.csv` with these columns: date, time (IST), source (Cowork signed in, Cowork signed out, DuckDuckGo, tracker, Search Console), engine, location, query, tracker row, our URL, our position, SpiderWorks URL, SpiderWorks position, note. Backfill:
   - Cowork 7 Oct: packaging Kerala #6, Calicut #19, "packaging design agency kerala" #45; the "not in the top 50" list as one note
   - Cowork 8 Oct: "education marketing agency kerala" #1; packaging #6 and #19; the seven not-in-top-50 searches; "ai video production company kerala" not in the first 39
   - DuckDuckGo 8 Oct: our home page #4 for q03 at 13:51 and out of the top 20 at 14:25, plus SpiderWorks' 28 positions (`recovery/serp-combined/`)
   - Search Console query averages ("packaging design kerala" 27; "video production company in calicut" 19.5), each noted as a query average with no page named (audit claim 15)

   Day 60 (1 Dec) then re-bases its targets on a series instead of two screenshots.
3. **Tracker hygiene (OS5):**
   - Tracker rows K06 to K09: drop "Page not built (gated on #5)"; `/web-design-company-calicut` went live on 7 Oct.
   - Tracker row K29: drop "'SEO Expert' title only once ranking proof is linked"; the condition has been met since 2 Oct (audit claim 18).
   - Add tracker row B12 "drillshore academy case study" (`/case-studies/drillshore-academy`); content/zealous adds B13 and left B12 for Drillshore (edu spec §6).
   - Add the SpiderWorks study's 13 rows (report §5.1) as K110 to K122, because the education build uses K83 to K109 (edu spec §4.4; audit). Confirm the next free ID on the day.
   - Apply the report's SpiderWorks URL corrections (tracker rows K21, K25, K10, K02 to K03) in the notes, and treat K04 and K11 as notes only, because their wordings differ from the searches checked (audit claim 20).
4. **The DuckDuckGo monthly check (OS7):** copy the scripts into the repo before the next restart wipes them. Run monthly at 5 to 8 s a request, stop on HTTP 202, and retire it once D41 runs.
5. **AI answers:** ChatGPT (signed in) named Marketlube #3 for "AI video production company in Kerala" on 7 Oct; Perplexity didn't name us. Month 1 of `ai-prompts.md` is on 2 Nov. Bing's AI Performance report goes into the weekly 30 minutes (N18).
6. **The competitor watch** (`scripts/agent-tools/competitor-sitemaps.sh`, runs saved for 30 Sep, 2 Oct and 7 Oct) stays monthly. It shows any new SpiderWorks city page; the 30-day counter-move rule applies (PRACTICES §11).

---

## 4. What we don't do (guardrails for this plan)

- No paid followed links, link swaps, guest-post farms, or lists that rank us, on our sites or on ReelsBuddy and Xale (PRACTICES §7, §12; Google's link spam examples, report §2.3).
- No keyword link text in anything we ask for: credits, notes, own brands (PRACTICES §7).
- No second Business Profile and no listing at an address where we have no office (§6.1, §6.4).
- No review coaching, gating, incentives, on-premises asks or staff quotas (§6.2). No review from a business the founder has a stake in (HSC).
- No fees, team sizes or client data on directories without the founder's or the client's OK (CONSENT-REGISTER §6).
- No rating or review markup about ourselves, even when directory reviews arrive (§5.4).
- No spam report against SpiderWorks (report decision 11, default No).
- No bulk IndexNow resubmission of unchanged URLs, and no fake sitemap dates.

---

## 5. Decisions for the founder (default in brackets)

**New:**
- **OSD1.** Directory order and categories as in section 3.6: TechBehemoths, then Sortlist, GoodFirms, the Justdial claim, the Clutch update, DesignRush; TopDevelopers and F6S in wave 2. **[Yes; part of D4's go]**
- **OSD2.** Each review ask carries Google plus one directory link assigned by the kind of work, instead of the kit's three fixed links. **[The kit as written until you answer; recommended: yes]**
- **OSD3.** ReelsBuddy keeps "A Marketlube Company" and "parent company" only if Marketlube owns it; Xale gets "Built by the team behind Marketlube", never "A Marketlube product". Both credits go into the server HTML and link `https://marketlube.in/`. **[ReelsBuddy's wording stays as it is until you say otherwise; Xale's line as D23's default]**
- **OSD4.** Show "4.8 from 70 Google reviews (date)" as visible, dated text on `/contact` and the home proof row, linking the profile, with no markup, updated monthly. **[No until you say yes]**
- **OSD5.** Directory fields for hourly rate, minimum project size and team size. **["Undisclosed", or blank where allowed]**
- **OSD6.** Take The Healthy Sugar Company off the review-ask list (you are a partner in it). **[Yes]**
- **OSD7.** Paid "featured" spots on list sites or directories. **[No, unless the link is `rel="sponsored"` and logged before paying]**
- **OSD8.** Mark the 1 Nov target of 3 editorial followed links as red on 2 Nov, with the reason in section 3.9, rather than chase it. **[Yes]**

**Existing ones this plan leans on:** D4 (directories go), D3 (categories), D23 (own brands), D41 (tracker), D6 (legal name; the domain record says "PRIMARKETLUBE LLP"), D35 (YouTube films), D49 (galleries), D50 (watch pages).

---

## 6. Calendar

| When | What | Owner |
|---|---|---|
| 8 to 9 Oct | Push 21; OS1 (IndexNow and the indexing list); check-up 3 (G23) with the phone switch | Claude Code, Cowork |
| 9 Oct | N5 day-7 speed record (OS16) | Claude Code |
| This week | OS17 and OS18 (sign-ins, phone codes); OSD1 to OSD8; OS2 to OS4, OS6, OS7, OS12, OS14 written; the directories run; the IIDE note | Founder, Claude Code, Cowork |
| Push 22 day | OS1; requests for both person pages and `/business-consultation`; G6 adds the consultation service | Claude Code, Cowork |
| Push 23 day | OS1; requests for the study abroad page, the education hub and its posts; OS5, OS8, OS9 and OS13 in the first docs commit after it | Claude Code, Cowork |
| 12 Oct (Mon) | First weekly routine (N18) | Cowork |
| 12 to 14 Oct | Check-up 4 (OS3) | Cowork |
| 10, 13, 16, 19 Oct | Profile posts; the 16 Oct ReelsBuddy post corrected (G2) | Cowork |
| After check-up 4 | D3; OS10 (`sameAs`, the `cid` link) | Founder, Claude Code |
| 17 to 20 Oct | Review asks begin, 2 to 3 a week (OS20) | Founder |
| By 25 Oct | Signed-out Google run 1 (OS4), unless D41 is live | Cowork |
| 1 to 2 Nov | Day 30: first monthly scorecard; AI prompts month 1; Indexing, Local, Authority lenses scored | Cowork, Claude Code |
| November | Journalist requests; the remaining list notes; the data study's sample; TopDevelopers, F6S and Crunchbase (C15, C16) | Founder, Claude Code |
| Around 25 Nov | Signed-out Google run 2 | Cowork |
| 30 Nov | 3 Clutch reviews (target) | Founder |
| 1 Dec | Day 60: re-base the targets on the rank log; D48 | Founder, Claude Code |
| 31 Dec | Day 90: 95% indexed, 78 Google reviews, 25 profiles, 8 editorial followed domains (scorecard) | all |

---

## 7. How this maps onto TASKS (so nothing is duplicated)

| This plan | Already in TASKS | What's new |
|---|---|---|
| OS1 | T16 | Its first use after each release, with the day's list for Cowork |
| OS2, OS17, OS18 | D4, G5, G13 | The categories and cities by ranking list page; the Justdial and magicpin steps; review links; list positions; Drillshore and Zealous in the portfolio |
| OS3 (check-up 4) | N3 (items never run) | Links export, crawl stats, Rich Results Test, Ahrefs, the `cid` check, the ReelsBuddy post read |
| OS4 | report decision 9; D41 | the prompt itself |
| OS5, OS6, OS7 | report decision 10; N6 (tracker notes) | the rank log; B12; K110 onward; K29 |
| OS8, OS9, OS13 | N6 | the 8 Oct findings: ReelsBuddy credit, Luxart re-check, Yesjay, outreach rows, new directories, HSC removed |
| OS10 | N16 | the `cid` value |
| OS11, OS12, OS22, OS27, OS28 | D23, O3, O4 | ReelsBuddy's JavaScript-only credit; Xale's legal status; the wording; the fix lists |
| OS14, OS21, OS24, OS25 | G20, G22, G18 | which lists to approach and which give links |
| OS15 | G12 | the dated rating line (OSD4) |
| OS16 | N5, N19 | add `/case-studies/clarix` |
| OS20 | G10 | HSC out; Drillshore and Zealous in; OSD2 |
| OS23 | D41, D3 | none |
| OS26 | D6 | the registry record's name |
| OS29, OS30 | G10, G20, O2, D9, O6 | none |

---

## 8. Corrections this sweep makes to the report and earlier docs

1. **Report §3.8:** creativemonkeys.in is Creative Monkeys' own service page, not a packaging list. IIDE's and askDaman's lists link none of the agencies they name, so they give mentions, not links. Of the 12 list pages read, only seoanalyst.in links its agencies (followed, SpiderWorks included), and it sells "Featured Listing" spots.
2. **Report §3.8, SEO-V2 §5.2 #6 and D23:** ReelsBuddy already names and links Marketlube, in JavaScript only and to the www host, as `reelsbuddy.md` recorded on 28 Sep; the gap is the server HTML and the markup, not the credit. "A Marketlube product" would be untrue for Xale, which is Xale Private Limited with three founders.
3. **Report §3.7 and audit claim 12:** Clutch matters for the national video lanes (#1 for "saas explainer video company in india" and "motion graphics video company"), not for Kerala, Kochi or Calicut searches.
4. **`reviews-kit.md` §6:** The Healthy Sugar Company should not be asked for reviews (conflict of interest).
5. **`links.csv`:** Luxart's credit was re-checked live on 8 Oct; ReelsBuddy's two credits are missing from the sheet.
6. **`rank-tracker.csv`:** the notes on tracker rows K06 to K09 and K29 are out of date; tracker row B12 is unassigned; new rows start at K110.

---

## 9. What I read, and how

- **marketlube.in, 19:25 to 19:28 IST:** robots.txt, the sitemap index and its 8 children, and all 165 sitemap URLs plus 14 extra paths (the 9 gated pages, `llms.txt`, the IndexNow key file, `/blog/feed.xml`, `/reviews`, `/business-consultation`). One keep-alive connection, 0.7 s between requests, 189 requests. Script `sw-actions/offsite-tools/ml_crawl.py`; output `sw-actions/offsite-raw/ml/pages.json` and `fetch-log.tsv`. Then `llms.txt` again and three redirect checks.
- **Our own brands, 19:25 to 19:36 IST:** www.xale.in (robots.txt, home page); reelsbuddy.co.in (robots.txt, home page, sitemap, the main script and three of its chunks, one blog URL). Saved in `sw-actions/offsite-raw/ext/`.
- **Client sites, 19:28 to 19:33 IST:** robots.txt, home page and up to four same-site scripts each for 14 sites; Luxart's footer chunks. Script `offsite-tools/credit_check.py`; output `offsite-raw/ext/credits/credits.json`.
- **Ranking list pages, 19:30 to 19:32 IST:** 14 pages, robots.txt first, 2.5 s apart (one 403, one DNS failure). Script `offsite-tools/list_check.py`; output `offsite-raw/ext/lists/lists.json`.
- **The Maps short link:** one HEAD request (19:34 IST) to read its redirect.
- **Not fetched:** no browser, no login, no search results page, no Google Maps page (only the short link's redirect header), nothing on spiderworks.in, and no directory site. Directory, Google Maps and LinkedIn figures come from the research files and Cowork's reports, with their dates.
- User agent: `Mozilla/5.0 (compatible; MarketlubeAudit/1.0; +https://marketlube.in/)`. Nothing was written outside `sw-actions/`.
