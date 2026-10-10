# SpiderWorks report: audit of the claims behind the plan

**Auditor's check, 8 Oct 2026, 18:46 to 19:15 IST. Read-only.** Input: `spiderworks/report.md` (the reviewed copy with 94 "Critic:" marks; same text as `docs/research/spiderworks-2026-10-08/report.md`).

Paths are relative to the scratchpad folder `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/`, except those starting `docs/` or `src/`, which are in the main checkout `/Users/althameem/Marketlube website` (branch redesign/midnight, which is what is live). Branches about to merge were read with `git show <branch>:<path>`.

---

## Verdict in one minute

**20 claims checked: 10 confirmed, 9 corrected, 1 unsupported.** The report's story holds: on Bing (seen through DuckDuckGo) SpiderWorks ranks where a search names a Kerala place, mostly with its old Kochi and Kerala pages; the Calicut city folder adds most of the rest; none of its pages shows proof; and it has keyword links from three sites it owns, whose effect can't be measured. Google positions for SpiderWorks are still unmeasured.

What changes our actions, most important first:
1. **"The pillar averages 19.5 on Google for 'video production company in calicut'" is unsupported.** Cowork's 7 Oct figure is the query's average across the site; no page is named, and most service pages were "Discovered, currently not indexed" in the same report. The 1 Dec rule must read the pillar's own row in Search Console (claim 15).
2. **Push 21 changes the proof counts.** Zealous Learning (Kozhikode; video, social, performance) makes 7 Calicut clients, not 6, for video, social media and performance marketing. Drillshore Academy (Kochi) is a fifth Kochi candidate the report doesn't list (claims 16 and 17).
3. **The person page already meets PRACTICES §2.6.** It carries "SEO Expert in Kerala" with linked, dated ranking proof (`rankingProof: true` since 2 Oct). "seo expert in kerala" waits on indexing, not on proof (claim 18).
4. **The one example of exact link text "working" is a different URL.** Bing ranks `/Kozhikode/seo-agency` (capital K), which SpiderWorks' own hub links; the network lists link the lowercase URL. Nothing in the data shows the network lifting a page (claim 10).
5. **Directory order should follow our lanes.** Clutch is in the top 10 for none of our Kerala, Kochi or Calicut searches; on Calicut searches Justdial and TechBehemoths appear most (claim 12).
6. **Five "Google today" rows were never measured.** They read "outside the top 50 (group)" but Cowork never ran those wordings (claim 20).
7. **Missed by the report:** the live footer already links three noindexed market pages (Kochi, Qatar, Riyadh) on every page; the Kochi page has two more place lists, one offering "landing pages for areas like Kakkanad, Edappally and Vyttila"; the searches push 22 targets are held by freelancers' personal sites, not by SpiderWorks; K109 is already taken by the education build.

---

## How I checked

- **DuckDuckGo results, re-parsed independently.** My own parser (Python's html.parser, not the researchers' regex; `sw-actions/tools/ddg_audit.py`, output `sw-actions/tools/ddg-audit.json`) on the saved raw pages: queries 1 to 56 from the morning run (`spiderworks/serp-raw/ddg/`, 13:51 to 14:03 IST) and 57 to 80 from the 15:44 re-check (`spiderworks/serp-raw/recheck-2026-10-08-pm/ddg/`). The morning positions for 57 to 80, whose raw pages were lost, come from the researcher's logged parser output (`spiderworks/recovery/transcript-evidence/footprint-tool-log.txt`, lines 2655 to 2678).
- **SpiderWorks' site, recounted from raw HTML.** `sw-actions/tools/site_audit.py` reads `spiderworks/arch-raw/crawl-index.tsv` and the saved pages in `spiderworks/arch-raw/pages/`; internal links recounted from `spiderworks/arch-raw/links.tsv`. Word counts and uniqueness taken from the researchers' metrics files and spot-checked.
- **Off-page and lost files.** RDAP JSON, the archived directory pages in `spiderworks/authority-raw/`, the re-fetched network lists in `spiderworks/strategy-raw/network-recheck/`, Google's policy pages in `spiderworks/strategy-raw/google/`, and the researchers' tool logs in `spiderworks/recovery/transcript-evidence/` for anything whose raw file was lost (Google Maps, Majestic, Clutch).
- **Our side.** `src/lib/gates.ts`, `src/content/*`, `src/components/layout/Footer.tsx`, `docs/*` (SEO-PRACTICES, SEO-KEYWORDS, TASKS, scorecard, citations, links, rank tracker, Cowork reports, Keyword Planner files), the five merge branches (content/drillshore, content/zealous, fix/work-21, fix/cw2-22, content/consultant) and the education build spec (`edu-build/spec.md`).
- **Live web, curl only.** marketlube.in: robots, the sitemap index and its 8 children, and 17 pages (18:55 to 18:58 IST). html.duckduckgo.com (robots.txt: "Allow: /"): 8 searches, 19:01 to 19:04 IST; the 8th answered HTTP 202 with no results, so I stopped. spiderworks.in (robots.txt allows all): 9 requests, 19:04 to 19:07 IST. No browser, no login, no other search engine.

---

## The 20 claims

Each: what the report says, the action it drives, the verdict, the evidence.

### 1. Reach: top 20 in 28 of 80 searches (35%), top 10 in 20 (19 after the re-check), first in 4; Sortlist beats SpiderWorks in the top 10 (23 against 20)
Drives: "they don't rank everywhere" (§1.1), the baseline for the monthly check (§5.3).
**Confirmed.** My re-parse of the combined set: 28 in the top 20, 19 in the top 10, 4 first; with the morning log for 57 to 80 the top 10 is 20. Sortlist: 24 searches in the top 20, 23 in the top 10. Two small differences: in the combined set GoodFirms and TechBehemoths are in 21 top 20s each (report: 20, the morning figure), and SpiderWorks is in 10 top 3s (report §7.3: 9), because "social media marketing agency in calicut" moved from #8 to #3 at 15:44.

### 2. By place: Kerala 16 of 27, Calicut or Kozhikode 7 of 12, Kochi 3 of 7, Bangalore 1 of 8, India 1 of 4, no place 0 of 22; packaging 0 of 10, education 0 of 8, SaaS explainers 0 of 3
Drives: which lanes are open to us (packaging, education, SaaS, searches with no place).
**Confirmed** in both the morning and the combined sets (same counts).

### 3. The city grid isn't what makes them look everywhere: their best page is a city-folder page in 7 of the 28 searches (Calicut 6, Bangalore 1); root service pages 11, homepage 5, blog lists 4, contact page 1; after the re-check 6, 12, 5, 3 and 2; every Kerala and Kochi search is won by the main site
Drives: "don't copy the grid; it isn't their engine" (§1.2, §2.2, §4).
**Confirmed.** Morning (my parse of 1 to 56 plus the log for 57 to 80): city 7, root 11, homepage 5, blog lists 4, contact 1. Combined: city 6, root 12, homepage 5, blog lists 3, contact 2. Kerala's 16 searches are won by root pages (9), the homepage (4) and blog lists (3) in both sets; Kochi's 3 by root pages (2) and the homepage (1) in the combined set (in the morning one of them was a blog list).

### 4. Every page that ranks names a place in its title; an exact-match page is "close to necessary"
Drives: step 4's rule "the exact phrase in the title, the H1, the first 100 words, one H2 and the meta description".
**Corrected (wording; the action stands).** All 33 appearances have a place in the title, but not always the place or the service searched:
- the contact page ("Contact SpiderWorks Digital Marketing Agency - Ernakulam, Kerala") is #19 for "digital marketing agency in calicut" and #18 (#19 at 15:44) for "digital marketing agency in kozhikode";
- the Kochi AI video page ("AI Video Production Agency in Kochi , Kerala") is #19 for "ai video production company in india";
- `/corporate-video-production` is #4 (#6 at 15:44) for "explainer video company in kerala", `/seo-services` #18 for "seo expert in kerala", the homepage #14 for "digital marketing consultant in kerala".

So a title naming a Kerala place in wording close to the search is nearly always there; an exact match isn't needed at the bottom of the top 20. In the top 10 the pattern holds except the explainer search.

### 5. The page grid: 276 live pages; 64 root service pages (53 titled with Kochi or Kerala); 56 city pages (Pune 21, Kozhikode 21, Bangalore 14); 102 posts; "{Service} {Agency or Company} in {City}" in the title and H1 of 56 of 56; median 2,167 words; 81% of a page's wording on no other city's version
Drives: §2.2 "what scale does"; step 4's comparison (theirs 1,600 to 3,300 words and 5 to 14 FAQs, ours 1,100 to 1,750 and 5 to 9).
**Confirmed.** From the raw HTML: 278 distinct URLs answered 200, two of them capitalised duplicates, so 276; 64 root service pages, 53 with Kochi, Kerala or Cochin in the title (the 11 without include `/packaging`); 56 city pages, all with "in {City}" in both title and H1. From the metrics files: median 2,167 words (478 to 3,248); FAQs on 48 (median 7, maximum 14); uniqueness 81.1%, measured on the 42 city pages that have the same service in another city. Our live pages (curl, 18:56): 1,090 to 1,753 words in the main content and 5 to 9 FAQ questions across the ten service and market pages checked.

### 6. No proof: the same 4 testimonials (uploaded Sep 2021), the same 15 logos and an empty "Case Studies" box on all 126 sales pages; 0 videos and 0 AI video clients on the AI video pages; star ratings in the page code (4.8 from 50, 125, 250 or 325) that never appear on screen; the Bangalore SEO and Pune software FAQ answers
Drives: "proof is our edge" and the counter-move (§1.3, §3.3, §4).
**Corrected (count).**
- The 4 testimonials (Kiltons, Klean Keepers, Hykon, Lemon Interior) and the empty case-study box are on **124** pages: the homepage, 64 root service pages, 3 city hubs and 56 city pages. `/services` and `/gallery`, which the report counts among the 126, use another template with neither. The 15-logo wall is on 126 pages (the 124, `/services` and `/company/about-us`).
- Upload dates decoded from the file names: the three testimonial images I decoded 20 Sep 2021; 14 logos 20 Sep 2021 and Norden's 13 Oct 2022.
- No `<video>`, .mp4, YouTube or Vimeo embed on the five AI video and explainer pages (Bangalore, Kozhikode, Pune, the Kochi root page, Pune explainer), nor on `/kozhikode/video-production`, their #2 Calicut video page. Of the 126 pages the report counts, only `/gallery` has video.
- Ratings in the page code on 13 pages: 4.8 from 50 reviews (60 ratings) on 5 pages, 4.8 from 125 (`/it-solutions-company`), 250 (`/bangalore/perfomance-marketing`) and 325 (`/kozhikode/digital-marketing`), 4.7 from 56 on the homepage and 4 contact-page variants. None appears in the visible text of 7 of the 8 rated service pages. On `/pune/ai-video-production-service` a broken script block leaves the rating code as loose text in the page head, which a browser may print on the page (not checked in a browser).
- Quotes found word for word in the saved pages: the Bangalore SEO FAQ (inside its FAQPage markup), "We do not have a software development team in Pune", "guarantees that your website will top the search engine results pages", "No: 1 SEO Company in Kochi", "We own several portals", and the H1 "AI Video Production Agency Agency in Kochi".

### 7. An established domain carries thin new pages: spiderworks.in registered 19 May 2010, marketlube.in 27 Feb 2023; `/bangalore/ai-video-production` first archived 10 Jun 2026, no internal link, #2 for "ai video production company in bangalore" and #1 for "ai video production bangalore"
Drives: "copying their grid would pile pages onto our young domain" (§1.4, §1.7, §2.4).
**Confirmed.** RDAP: registration 2010-05-19 and 2023-02-27 (`spiderworks/authority-raw/rdap-spiderworks.json`, `rdap-marketlube.in.json`). Wayback first capture 20260610034920 (`spiderworks/arch-raw/wayback/first-capture-sitemap-urls.tsv`). My recount from `links.tsv`: 0 pages link it. Raw page for query 56: #2; the footprint log (line 4118, 14:30 IST): #1 for "ai video production bangalore".
Context the report leaves out: RDAP also records a transfer of marketlube.in on 30 May 2024, and the Wayback Machine holds only 9 URLs for it (authority log, lines 4355 to 4363): a redirect on 6 Oct 2024, then two 2025 script files and client preview subdomains. Whatever the registration date, the domain's history is thin, which makes the report's "young domain" point stronger.

### 8. The domain isn't enough on its own: exact-title pages miss the top 20 for "seo company in kochi", "video production company in kochi", "seo company in calicut", "branding agency in calicut" and for 5 of 6 matching Bangalore pages; `/packaging` (titled "Packaging", 468 words) ranks for none of 10 packaging searches; the five Bangalore misses run 1,972 to 2,621 words
Drives: "no word target" (§3.5, decision 5) and "where several firms compete, the domain doesn't carry the page".
**Corrected (one example).** All the misses are in the data, and the word counts match `spiderworks/arch-raw/analysis/pages-metrics.tsv` (`/video-production` 2,946; Bangalore pages 1,972 to 2,621). But SpiderWorks has no page titled "SEO company in Kochi": `/seo-services` is "SEO Company in Kerala - SEO Services in Kochi, Kerala", a near match. The other three are exact titles ("Video Production Company in Kochi,Kerala ...", "Best SEO Company in Calicut,Kerala", "Best Branding Agency in Calicut,Kerala").

### 9. The keyword links come from three sites they own: dotnetspider.com (2003), indiastudychannel.com (2007), techulator.com (2012); 13 self-ranked lists (11 on techulator, 2 on dotnetspider, 2017 to 2026); 6 link an exact phrase to a city page (Calicut 4, Bangalore 1, Pune 1); 18 pages with a followed link, 13 with keyword text; dotnetspider sells "Paid/Promotional Article" slots and runs an "Article Exchange"; Majestic: 723, 409, 402 linking networks, spiderworks.in not in the top million
Drives: what we don't copy (§4) and decision 11 (no spam report).
**Corrected (count).** Of the 18 pages, techulator 17809 (the Dec 2018 Kerala list) answered HTTP 410 on 8 Oct (authority log, line 1018), so **17** live pages carry a followed link today, **12** of them with keyword text. Everything else checks out:
- RDAP dates in the authority log (lines 5128 to 5130): 6 Dec 2003, 26 Feb 2007, 4 Mar 2012. Ownership rests on the sites' own footers and pages ("Techulator is part of SpiderWorks Technologies Pvt Ltd"); whois hides the registrant.
- The four lists re-fetched at 15:50 link "SEO agency in Calicut", "digital marketing agency in Calicut", "web development company in Calicut" and "SEO agency in Bangalore" to the matching city pages, with no `rel` attribute.
- The promotions page reads: "We may be able to publish your promotional article free of cost if you can publish one of our guest articles on an equally qualified website owned by you" and "We charge a fee for publishing such promotional articles."
- Majestic Million lines in the log (4997 to 4999): 723, 409 and 402; the cut-off is 273 at #1,000,000 (line 5008); neither spiderworks.in nor marketlube.in is in the file.

### 10. What the links do: "the page two lists link as 'SEO agency in Calicut' is #2 for exactly 'seo agency in calicut'", while `/kozhikode/digital-marketing` misses "digital marketing agency in calicut" and `/bangalore/seo-services` misses "seo agency in bangalore"
Drives: the verdict "the network's effect can't be measured" (§1.5, §2.2).
**Corrected.** The URL that ranks is `https://www.spiderworks.in/Kozhikode/seo-agency`, with a capital K: #2 in the content researcher's check at 14:09 (content log, line 7832) and #3 in my live check at 19:01. SpiderWorks' server treats the capitalised path as a separate page with its own canonical (case check at 16:12, `spiderworks/arch-raw/casecheck/casecheck-rerun.log`), and its own Kozhikode hub links it ("SEO services"). The network lists link the lowercase `/kozhikode/seo-agency`. So this example says nothing about the network links. Between 19:04 and 19:07 IST the capitalised URL answered HTTP 500 on all three tries, while the lowercase one answered 200. The two misses are confirmed. Net: no clean test either way; keep "unclear" and drop the #2 as evidence.

### 11. Reviews and profiles are thin outside Kochi: Business Profiles Kochi 4.7 from 92, Kozhikode 5.0 from 3 (ground floor, HiLITE Business Park), Pune 5.0 from 1 (A905, a residential project), none in Bangalore; directories Clutch 0 (live), GoodFirms 0 and Sortlist 0 (archived copies), TechBehemoths 5 old reviews; Marketlube 4.8 from 70, with a Clutch profile and 0 reviews
Drives: step 6 (reviews, directories, the Business Profile).
**Confirmed, with dated sources.** Google Maps outputs in the authority log: Kochi 4.7 and 92 reviews (line 3143), Kozhikode 5 and 3 at "Ground floor, HiLITE Business Park" (line 3203), Pune "1 review" at "Vishnu Greens, A905" (lines 2968, 3005), "SpiderWorks Bangalore" returned the Kochi office and an embroidery shop (lines 2973 to 2976), Marketlube 4.8 and 70 (line 3159; Cowork 7 Oct). One Maps file survives (`spiderworks/authority-raw/gmaps-data-spiderworks.txt`, Kochi 4.7). Directory pages: GoodFirms "No reviews submitted yet" (archive of 15 Feb 2026), Sortlist "No review yet" and "awarded 0 times" (29 Nov 2022), TechBehemoths "5.0 From 5 reviews" and "No Portfolio yet" (7 Dec 2024), DesignRush "Reviews on Google 4.7 (69)" (14 Sep 2025); Clutch "Reviews (0)" through the fetch tool (authority log, line 2125). Our Clutch profile: Cowork 7 Oct and `docs/launch/citations.csv` C11. One nuance: C05 records a Justdial listing for us with a wrong name ("exists per EXECUTION-PLAN §0; not re-found 30 Sep"), so "a Clutch profile and nothing else" may not hold for Justdial.

### 12. Directories hold 113 of the 800 top-10 places (14%); Sortlist is in the top 20 for 24 searches, GoodFirms 20, TechBehemoths 20, Clutch 13, Justdial 12
Drives: step 6's order ("Sortlist moved up because it fills the most top-10 places").
**Corrected (where it applies to us).** The total holds. The researchers' classifier (footprint log, lines 3895 to 3922) lists job and freelance sites too, but none of those reach a top 10, so the 113 is all business directories. On the combined set their list gives 115 of 800 and mine 112 (mine leaves out TownIn and IndiaMART): Sortlist 29 places, TechBehemoths 20, GoodFirms 18, Clutch 10, Justdial 10, F6S 8, TopDevelopers 7, DesignRush 4, The Manifest 3, SuperbCompanies 2, Sulekha 1. Where they appear matters more:

| Searches naming | Directory in the top 10 (number of searches) |
|---|---|
| Kerala (27) | Sortlist 19, TechBehemoths 10, GoodFirms 9, TopDevelopers 7, F6S 3, DesignRush 2, Justdial 2, Clutch 0 |
| Calicut or Kozhikode (12) | Justdial 4, TechBehemoths 3, Sortlist 2, GoodFirms 1, Clutch 0 |
| Kochi (7) | GoodFirms 4, TechBehemoths 2, Justdial 2, Sortlist 1, DesignRush 1, Clutch 0 |
| Clutch's 10 top-10 searches | Bangalore 5, India 2, no place 3 |

On our Calicut P1 searches directories hold only 12 of 120 top-10 places. Clutch is in the top 10 for none of our Kerala, Kochi or Calicut searches. So: Justdial (fix the wrong-name listing, C05) and TechBehemoths first for Calicut, as TASKS D4 already recommends TechBehemoths first; Sortlist and GoodFirms for the Kerala head terms; Clutch reviews as trust proof, not as a result-page slot. All of this is Bing's ranking.

### 13. Internal links: SpiderWorks' city pages have a median of 2 linking pages, 8 have none and 3 of those rank #1 or #2; our SaaS explainer page showed "Referring page: None detected" (Cowork, 7 Oct)
Drives: step 5 (at least 5 pages linking each main service page by 22 Oct).
**Confirmed.** My recount from `links.tsv`: median 2, mean 3, maximum 10, 29 pages with 2 or fewer, and the same 8 with none; `/bangalore/ai-video-production` (#2), `/kozhikode/ai-video-production` (#1) and `/kozhikode/video-production` (#2) are among them. The Cowork line is in `docs/research/cowork-report-2026-10-07.md`. But see "missed" item 3: every service page is already linked from our sitewide footer.

### 14. Our indexing: Google knew 118 pages and indexed 34, with 74 "Discovered, currently not indexed" (data of 4 Oct); Bing has indexed 2; Google found 9 videos and indexed none; we appear in 1 of the 80 DuckDuckGo searches "mostly because Bing has indexed only 2 of our pages"; 165 sitemap URLs
Drives: step 1 (get indexed first).
**Confirmed.** Cowork 8 Oct: 34 indexed, 84 not (74 Discovered, 7 Crawled not indexed, 2 redirects, 1 duplicate); Bing 2 URLs; "Videos: 9 found, 0 indexed". Live sitemaps at 18:55: 165 URLs (pages 14, services 15, industries 8, locations 4, work 24, case studies 21, blog 79), plus the video sitemap (3 pages carrying 28 videos). The 79 blog URLs are 72 posts and 7 category pages. Live DuckDuckGo at 19:01: `site:marketlube.in` returns one result, the homepage, and our only appearance in the 80 (homepage #4 for "digital marketing agency in calicut" at 13:51) was out of the top 20 at 14:25 and out of the top 10 at 19:01. "Mostly because of Bing's index" is an inference, but nothing contradicts it.

### 15. Video: the pillar is titled "Video Production Company in Calicut, Kerala", "Google already puts the pillar at 19.5 on average" for "video production company in calicut", illoproductions.com is #1 and SpiderWorks #2 on DuckDuckGo, and SEO-KEYWORDS §1.2 records "no separate Calicut video page"
Drives: step 2 and decision 1 (wait; decide the Calicut video page on 1 Dec).
**Unsupported as attributed; the rest confirmed.** Cowork's 7 Oct report has "Video: 'video production company in calicut' 19.5" in its Performance section, with no page named, and the same report lists most service pages as "Discovered, currently not indexed" (data of 4 Oct); /services/video-production wasn't among the 12 URLs it requested indexing for. The impressions could have come from another page, such as the indexed homepage, whose title names Calicut. Confirmed: the live title ("Video Production Company in Calicut, Kerala | Marketlube"); the DuckDuckGo order (illoproductions.com #1, SpiderWorks `/kozhikode/video-production` #2, konzepta.in's Calicut page #3, illo's Calicut page #5 in the morning; the same top 3 at 19:01); SEO-KEYWORDS §1.2 ("One primary keyword; no separate Calicut video page"). The decision to wait still stands on §1.2 and the indexing backlog, but the 1 Dec trigger has to read the pillar's own row (Performance filtered by page, with its impressions), not the query average.

### 16. The Calicut video page would pass the gate in code: 6 independent Calicut or Malabar clients with published case studies that list video production (Clarix, VONA, Bosq, Skymark, Luxart, Big Deals); ReelsBuddy must not count, but the code would count it
Drives: step 2, step 8 and decision 4 (an own-venture flag).
**Confirmed for today; out of date once push 21 merges.** `cityPageProof` in `src/lib/gates.ts` counts published case studies that list the service and print a client place in Calicut, Kozhikode, Malappuram, Manjeri, Kannur, Kasaragod or Wayanad; it needs 3. `src/content/case-studies.ts` gives exactly the six (Clarix "offices in Kochi and Calicut", VONA Kozhikode, Bosq "Kozhikode and Bengaluru", Skymark "head office in Manjeri", Luxart Calicut, Big Deals Kozhikode); DiYES (Trivandrum), TasHeel (online) and ReelsBuddy (our own) also list video. There is no own-venture flag in `gates.ts` or `types.ts`, and `gates.ts` is unchanged on all five merge branches. After push 21, content/zealous adds Zealous Learning ("Kozhikode (Calicut)"; performance, video, social; muted cuts only), so the count becomes **7** for video and also 7 for the Calicut social media and performance marketing gates. The live video pillar already names Bosq (6 mentions), Skymark (5) and VONA, Luxart, Big Deals and Clarix (once each), so the planned Calicut and Malabar section builds on proof already on the page.

### 17. The Kochi page: built and held out of Google until 3 Kochi projects are confirmed; 4 candidates (Defzen, Shine On, Clarix, Willmount), The Healthy Sugar Company shown as a partner and never counted, Yesjay (Aluva) a fifth if Aluva counts; "trim the eleven Kochi place names"; Planner 1K to 10K in Kerala, the biggest city phrase measured; SpiderWorks #8 with its homepage, its Kochi folder retired ("answers 410")
Drives: step 3 and decision 2.
**Corrected.**
- Confirmed: live robots "noindex, follow"; `src/content/projects/real.ts` has Defzen and Shine On at "Kochi, Kerala", HSC at "Ernakulam, Kerala", Clarix at "Kochi and Calicut, Kerala", and no project with `locationVerified: true`; Willmount's case study says "Willmount, Kochi, founded in 2018" while its project row says "Kerala"; Yesjay's case study gives "Corporate office in Aluva" and it has no project row; the eleven names are in `src/content/locations.ts` (line 155); Planner and SpiderWorks #8 as stated.
- Missed: push 21 (content/drillshore) adds `drillshore-academy-reels`, "Malayalam reels and Meta ads for an oil and gas training institute in Kochi", location "Kochi, Kerala", with a published case study and `locationVerified` unset until the founder confirms it (DS-10). That makes 5 candidates (6 with Yesjay).
- Missed: two more place lists on the same page. An FAQ answer offers "landing pages for areas like Kakkanad, Edappally and Vyttila" (`locations.ts` line 224), which is a neighbourhood landing-page offer that our own §12 bans as doorway pages; another says "anywhere from Marine Drive to Fort Kochi" (line 219). SEO-V2 §5.3 #2 already says "Kochi (fix its wording first)".
- Status code: `/kochi/digital-marketing` and `/kochi/seo-services` answered HTTP 500 at 19:05 (the content researcher saw 410 at about 14:00). Retired either way.

### 18. "seo expert in kerala" (1K to 10K a month in Kerala) belongs to the person page, which may carry "SEO Expert" only once documented ranking results are linked, "so this target waits on that proof"
Drives: §3.5, the K111 row and the day-180 target.
**Corrected.** The condition is already met. The live `/people/althameem-ali` is titled "SEO Expert in Kerala: Althameem Ali, Calicut" with the H1 "Althameem Ali SEO expert in Kerala, based in Calicut" (curl, 18:56); it links `/case-studies/clarix`, `/case-studies/xale` and `/case-studies/reelsbuddy` and prints dated rows such as "'best bca colleges in kerala' · #2 on Google · Seen on Google from Kerala". `src/content/site.ts` sets `rankingProof: true` on the live branch (line 250, "2 Oct 2026: the dated 'Seen on Google' screenshots are linked on all three studies") and on content/consultant, where push 22 retitles the page "AI Consultant & SEO Expert in Kerala: Althameem Ali" (`src/app/people/_lib/profile.ts`) and adds a lint that checks the proof. What holds this keyword back is indexing (both person pages were "Discovered, currently not indexed" on the 4 Oct data) and the competition (missed item 4).

### 19. The Keyword Planner volumes behind the targets
Drives: §3.4, §3.5, §3.9 to §3.11 and the new tracker rows.
**Confirmed** against `docs/research/keyword-planner/2026-10-07/keyword_planner_india_kerala_2026-10-07.csv` and the Discover exports (India / Kerala): digital marketing agency in kochi 1K to 10K / 1K to 10K, the largest Kerala band of the four city phrases measured (calicut 100 to 1K, web design calicut 100 to 1K, video production calicut 10 to 100); digital marketing agency and company in kerala, seo company in kerala, seo expert in kerala and web design company in kerala 1K to 10K each; website development company in kerala, performance, social media and branding agency in kerala 100 to 1K; product label design 1K to 10K India, 100 to 1K Kerala; digital marketing for schools and for educational institutions 100 to 1K India; "marketing for colleges" and "digital marketing for universities" 100 to 1K India (Discover export of 20:01); saas explainer video 100 to 1K India; ai automation agency 1K to 10K India, 10 to 100 Kerala; custom crm development 100 to 1K India; packaging design kerala 10 to 100; "education marketing agency in kerala" and "packaging design company in kerala" no data.

### 20. Our Google India positions and the "Google today" baselines: #1 "education marketing agency kerala", #6 "packaging design company in kerala", #19 "packaging design company calicut", in no map pack, 70 reviews at 4.8; "outside the top 50 (group)" for the head terms
Drives: §1.7, §3.11 targets, §5.4 and the day-60 re-base.
**Corrected.** The three positions, "Not in any map pack" and 70 reviews at 4.8 are in the Cowork reports of 7 and 8 Oct (signed in, personalised). But §3.11 marks five searches "outside the top 50 (group)" that Cowork never ran: "digital marketing company in kerala", "seo company in kerala", "video production company in kerala", "custom crm development" and "ai automation agency". The 7 Oct list (`docs/prompts/cowork-checkup-2026-10-07.md`) had other wordings ("seo company in calicut", "crm development company kerala", "ai automation company in kerala") and no Kerala video search, and 9 of its 28 searches were never reached. These five should read "not checked". They are unlikely to rank today, but the day-60 re-base needs measured rows. In the same way, the tracker corrections for K11 ("best web design agency in kerala") and K04 ("best digital marketing agency in calicut") carry over DuckDuckGo results from other wordings; keep them as notes, not positions.

---

## Other numbers behind the recommendations

| Claim (section) | Verdict | Evidence |
|---|---|---|
| Google's policy wording: doorway, scaled content, site reputation "presumption", link spam, keyword stuffing; review snippets; FAQ results; "No one can guarantee a #1 ranking" (§2.3) | Confirmed, word for word | `spiderworks/strategy-raw/google/*.txt`; spam policies "Last updated 2026-08-28 UTC" (presumption sentence at line 1240, "we generally apply globally" at 1389); review snippet 2026-09-08; do-i-need-seo 2026-06-05 |
| "Best" in 25 titles (§4) | Corrected | 21 of the 126 sales-page titles contain "Best"; 23 contain best, top, leading, premier, #1 or No. 1 (my count) |
| The exact phrase 11 to 34 times a page (§2.2, §3.5) | Broadly confirmed | My stricter recount on five saved pages: Calicut SEO 34, Calicut AI video 24, Bangalore AI video 12, Kochi AI video 11, Pune SEO 6. The "2 to 4 uses" rule for us is unaffected |
| Median 12 superlatives and 6 "best/top/leading ... in {City}" phrases per city page (§4) | Confirmed | `spiderworks/arch-raw/analysis/checks.txt` lines 35 to 36 |
| 286 sitemap entries, 255 unique; 25 dead URLs in the services sitemap (§4) | Confirmed | Saved sitemaps: 14 + 102 + 21 + 21 + 120 + 8 = 286 entries, 255 unique; 25 rows with status 404 from `sitemap-services.xml` in `crawl-index.tsv` |
| Their blog: 102 posts, 40% of the sitemap, 12% of top-20 appearances, all from lists that rank themselves first (§3.10) | Confirmed | 102 of 255; 4 of 33; the CRM, web design and social media lists each start "1. SpiderWorks Technologies" in the saved HTML |
| 6 of 10 matching Kozhikode pages reach the top 20 (§2.2) | Confirmed for the morning; 5 of 10 at 15:44 | `/kozhikode/digital-marketing` left the top 20 for "... in kozhikode" in the re-check |
| Self-ranked lists of others: iide.co #2, flashyminds.com #5, brewmyidea.com #6, seoanalyst.in #9, creativemonkeys.in #6 (§3.8) | Confirmed | My re-parse (iide.co from the morning run; the other four from the 15:44 re-check) |
| Calicut social media and performance gates "met: 6 each"; Calicut branding 1 in code (Clarix), 3 if brand studies count (Damascas Kozhikode, Ynad Mount Resort Wayanad, Clarix); Calicut SEO only Clarix; only ZAJEL lists AI video (§3.9, K120) | Confirmed; 7 each for social and performance after push 21 | `case-studies.ts` service lists and places; `brand-studies.ts` locations |
| Cap check: 4 indexed city and market pages today (§3.9) | Confirmed | Live `sitemap-locations.xml`: Kerala, Dubai, GCC, Calicut web design |
| New tracker rows start at K109 (§5.1) | Corrected | The education build spec uses K83 to K109 (`edu-build/spec.md` line 26 and §4.4, K109 "best institute marketing agency"); the consultant branch uses K63 to K82. Start at K110, or the next free ID on the day |
| LinkedIn: 411 followers for us, 5,416 for SpiderWorks (§3.8) | 411 corroborated; 5,416 unsupported within the rules | A DuckDuckGo snippet of Bing's copy at 19:03 reads "Marketlube \| 411 followers on LinkedIn". linkedin.com disallows robots, so 5,416 rests on one fetch-tool read; "no post in about 10 months" not checked |
| Rank tracker about ₹4,000 to ₹11,000 a month (decision 7); Awwwards $65, CSS Design Awards $50 (§3.8) | Confirmed | TASKS D41 and D49; `citations.csv` G01, G02 |
| Scorecard targets: indexed share 80% / 95% / 95%; reviews 8 and 18 to 20 new (78 and 88 to 90); profiles 15 / 25 / 30; editorial followed domains 3 / 8 / 15; Calicut P1 top 10: 1 to 3 / 3 to 6; Kerala 0 to 1 / 2 to 4; organic leads 3 to 8 / 10 to 20 (§5.4) | Confirmed | `docs/launch/scorecard.md` KPI row; `links.csv` holds one row, Luxart's followed footer credit, which doesn't count |
| Our pages: 1,100 to 1,750 words and 5 to 9 FAQs (§3.1 step 4) | Confirmed | Live: 1,090 (branding) to 1,753 (SaaS explainer) words in the main content; 5 to 9 FAQ questions |
| "Our SEO page already says 'Do you guarantee rankings? No, and nobody honestly can.'" (§4) | Confirmed | Live `/services/seo` |

---

## What the report missed that matters for us

1. **Push 21 changes the counts the plan uses.** Zealous Learning (Kozhikode; video, social media, performance marketing) makes 7 Calicut clients for each of those three gates; its videos are muted cuts, so it adds proof of work, not playable films. Drillshore Academy (Kochi) is a fifth Kochi candidate (DS-10). Update steps 2, 3 and 8 and decision 2 after tonight's merge.

2. **The live footer already links three pages that are held out of Google.** The "Markets" list on every page reads: Calicut (head office), Kerala, **Kochi**, Dubai, GCC, **Riyadh**, **Qatar**, Web design in Calicut. Kochi, Riyadh and Qatar answer "noindex, follow" (curl, 18:58). `src/components/layout/Footer.tsx` filters industries and city-service pages by their gates but lists every entry in `locations` unfiltered; no merge branch changes it. The report's §3.6 describes the footer as carrying only indexed pages and says "Never list a page that's held out of Google". Decide one way: filter `locations` by `locationIndexable`, or drop that rule. (Linking a noindex page breaks no Google policy; the cost is crawling and showing pages we don't yet stand behind.)

3. **Internal links: discovery, not missing links.** Every service page is already in the sitewide footer, and all 72 posts link a money page within their first 150 words (53 of them one of their own listed service pillars; `sw-actions/tools/post_links.py`). So "Referring page: None detected" means Google hasn't processed the pages that link it. Links that help now come from pages Google has already indexed (34 on the 4 Oct data, the homepage first) and the homepage "latest posts" row on fix/cw2-22 (T16). Step 5 is still worth doing for relevance, but it won't fix discovery on its own.

4. **Push 22's searches are held by freelancers' personal sites, not by SpiderWorks.** "seo expert in kerala" at 19:02: all ten results are individuals' or freelancers' sites (jijojosephseo.in, seoexpertinkerala.com, sreevidyaseo.com, seoexpertkerala.com, nikhilsoman.in and others). "digital marketing consultant in calicut" (morning): all ten are sites named after individuals with the phrase in their title (iamvikasnk.com, jayarajt.com, fidhazamin.com and others). "digital marketing consultant in kerala": rahoof.in #1, nikhilsoman.in #2, SpiderWorks' homepage #14. nikhilsoman.in is in 11 of the 80 top 20s, more than any agency except SpiderWorks. "business consultant in kerala" is held by business advisory firms (BusinessPlus Advisors, Bramma Global, Leap Point), a different buyer from a marketing consultation; TASKS G18 already plans a WhatsApp quick reply for tax, GST and registration requests. Benchmark Fidal's and Althameem's pages against these sites, not against SpiderWorks.

5. **Education (push 23) is untouched by this study.** SpiderWorks is in none of the 8 education searches. Those pages are held by education-focused agencies (ormeon.com, ztatus.in, doptit.com, graffiti9.com, digiwebtech.co.in), LeadSquared and lead sellers for "student lead generation" and "study abroad lead generation", and Justdial's education category (#2 for "education marketing agency", #3 for "education marketing agency in kerala"). Nothing here changes push 23; Justdial's education category fits its directory step.

6. **SpiderWorks' Calicut SEO result now points at an erroring URL.** `/Kozhikode/seo-agency` (the capitalised duplicate Bing ranks for "seo agency in calicut") answered HTTP 500 at 19:05, as did their retired Kochi folder. If it persists, their Calicut SEO position may fall on its own; watch K26 and K27 rather than act.

7. **Our web development pillar's title doesn't contain its 1K to 10K phrase as written.** "Website Design & Development Company in Kerala" (retitled 7 Oct) doesn't include "web design company in kerala". Given the report's exact-match finding (on Bing), watch K10 closely; PRACTICES §10 and the 7 Oct retitle argue against changing it before data.

8. **DuckDuckGo can throttle.** My 8th live request got HTTP 202 and no results. The study's `fetch_ddg.py` treats any non-200 answer as blocked and backs off, so a monthly run won't record false misses, but it may take longer than the "about 20 minutes" the report expects.

---

## What changes in the plan

1. **Step 2 and decision 1:** count 7 Calicut video clients after push 21 (add Zealous, muted cuts); drop "the pillar averages 19.5"; make the 1 Dec trigger read `/services/video-production`'s own Search Console row (page filter, with impressions).
2. **Step 3 and decision 2:** add Drillshore as a Kochi candidate (DS-10); trim all three place lists on the Kochi page, including the FAQ that offers neighbourhood landing pages (SEO-V2 §5.3 #2 already asks for the wording fix).
3. **Step 5:** decide the footer's three noindex market links (filter `locations` by `locationIndexable`, or keep and drop the "never list" rule); aim new contextual links from pages Google has already indexed.
4. **Step 6:** order directories by our lanes: Justdial (fix the wrong-name listing, C05) and TechBehemoths for Calicut; Sortlist and GoodFirms for the Kerala head terms; Clutch reviews as trust proof, not a result-page slot.
5. **Person page and K111:** treat "SEO Expert" as already proven (PRACTICES §2.6 is met); the work is indexing and beating freelancers' personal sites.
6. **§3.11 and §5.4 baselines:** mark the five unmeasured "outside the top 50 (group)" rows "not checked" and add them to the next Cowork or rank-tracker run.
7. **Network links:** keep "effect unclear"; don't use "seo agency in calicut" as evidence either way.
8. **Small counts:** 124 sales pages with the shared proof, 17 live pages with followed network links (12 with keyword text), 72 posts plus 7 category pages, 21 titles with "Best".
9. **Tracker rows:** start at K110, or the next free ID after pushes 22 and 23.
10. **Monthly DuckDuckGo check (decision 10):** allow for throttling; spread the 160 requests out.

---

## Files and fetches

- **Scripts** (all mine, in `sw-actions/tools/`): `ddg_audit.py` (re-parse of the saved DuckDuckGo pages, output `ddg-audit.json`), `site_audit.py` (SpiderWorks page types, titles, H1s, testimonials, case-study box, videos, ratings from the raw HTML), `ml_pages.py` (titles, robots, words and FAQs of our live pages), `post_links.py` (money-page links in the first 150 words of our 72 posts), `ddg_live.py` (the 8 live searches). Run each with `python3 -I`.
- **Live captures** (`sw-actions/live/`): marketlube.in robots, sitemap index and 8 children (18:55 IST); 17 pages (18:56 to 18:58); DuckDuckGo raw pages and robots in `sw-actions/live/ddg/` (19:01 to 19:04).
- **Requests made:** marketlube.in 27; html.duckduckgo.com 9 (robots and 8 searches, 7 to 9 seconds apart; the last answered HTTP 202); spiderworks.in 9 (robots and 8 pages, 2 to 3 seconds apart). User agent "Mozilla/5.0 (compatible; MarketlubeAudit/1.0; +https://marketlube.in/)".
- **Limits:** every position here is Bing's, seen through DuckDuckGo; Google positions for SpiderWorks remain unmeasured. Google Maps, Majestic and Clutch figures rest on the researchers' logged outputs, not on new reads. One slip: a shell command wrote a temporary sort file to `/tmp/x`; I deleted it at once. Nothing else was written outside `sw-actions/`.
