# IT pages: how many, how fast, and what never to build (the risk and quality case)

**For:** T18, the plan stage's page-count debate (this is the risk and quality side). **Written:** 9 Oct 2026, 00:40 to 01:40 IST. **Research only:** nothing in the repo, its worktrees, the live site or any account was changed. Reads: Google's own documentation, blog posts and status dashboard (14 pages), 7 trade articles and studies, one forum thread, and 9 requests to our own sitemaps (00:52 IST, 2 s apart). Every fetch is logged in `scale-raw/google/fetch-log.txt`; saved copies are in `scale-raw/`; the scripts that make every number below are in `scale-tools/` (`grid.py`, `owners.py`, `page_per_row.py`, `html2text.py`, `show_cells.py`; output `grid-cells.csv`).
**Inputs:** `demand.md` and `demand-clusters.csv` (read first), `proof.md`, `inventory.md`, `keywords.md`; `docs/research/keyword-planner/2026-10-09-it/` (README, `volumes-708.csv`, `cowork-report.md`); the Cowork reports of 7 and 8 Oct (the newest; check-up 3 has not reported yet); `it-founder-answers-2026-10-08.md` (rounds 1 and 2); SEO-PRACTICES, SEO-KEYWORDS, CONTENT-AUTHORING, `docs/launch/scorecard.md`, `src/lib/gates.ts`, `src/lib/indexable.ts`, `scripts/seo-lint.mjs`; the SpiderWorks report and action plan.

---

## 1. The answer in one minute

1. **Don't publish 300 pages as a batch. Not because Google counts pages (it doesn't), but because we can't make 300 pages that each carry facts no other page has.** Read literally, "a page for every keyword" means one page for each of the 295 demand rows. Of those 295 pages, **3 (1%) would be new, measurable and reachable today.** 66 would duplicate a page or post we already have. 108 would be Gulf country or city pages where we have no IT client. 56 would fail a proof gate today (47 of them UAE pages, which belong on marketlube.ae). 62 would target job seekers, software buyers, partner searches, national heads or phrases with no data (section 2).
2. **One strong page per intent already covers the wordings.** On the demand file's own mapping, our IT money pages (8 indexable plus the held-out app page) already own 32 demand rows holding 352 measured phrasings, about 39 per page. Keyword Planner itself pools near-twins ("app development company in dubai" is the same search as "mobile app development company in uae"; six Doha and Qatar web wordings are one search). Google shows at most two listings from one site in its top results, so extra variant pages compete with each other, not with SpiderWorks (section 3).
3. **The money is in the UAE, and pages can't buy it.** 78.5% of the demand file's value score sits in 47 UAE rows. They belong to marketlube.ae (unregistered, D42), and we have one describable UAE client (ZAJEL, written OK not on file) plus a name (Panashi). The 108 Gulf rows with no presence hold 3.4% of the value; making pages for them buys the biggest policy risk for the smallest prize.
4. **Google's own words fit a 300-page grid exactly.** Doorway abuse: "pages targeted at specific regions or cities that funnel users to one page" (spam policies, last updated 28 Aug 2026). Scaled content abuse: "many pages ... for the primary purpose of manipulating search rankings ... no matter how it's created". The March 2024 core update was aimed at, among others, "sites created primarily to match very specific search queries" (Google, 5 Mar 2024). Google applies "a presumption that individual pages (including new pages) match the overall quality of other pages on the domain" (section 4).
5. **Our indexing reality says "not yet".** Google had indexed 34 of the 118 pages it knew (4 Oct, the newest data); 74 were "Discovered, currently not indexed". Our sitemap now lists 167 URLs, and 48 posts went public between 5 and 8 Oct. Our own scorecard blocks new page launches while fewer than 80% of submitted URLs are indexed. With 300 more URLs, 80% would mean about 386 indexed pages, 352 more than on 4 Oct (section 6).
6. **Safe and most effective ramp (IT only, on top of pushes 22 to 24):** push 25 adds **at most 10** new indexable IT URLs. **3 months:** 25 to 40 new IT URLs (indexable IT money pages up from 9 to between 10 and 12; 20 to 35 posts; 1 to 3 new case studies). **6 months:** 50 to 80 new IT URLs on .in, plus 3 to 7 on marketlube.ae if its day-60 gate passes. **12 months:** 100 to 160 new IT URLs on .in (14 to 18 IT money pages), plus 5 to 10 on .ae. The IT ramp alone takes the whole site to about 280 to 340 URLs in a year, earned; 300 IT URLs arrive in about 1.5 to 2.5 years at this pace, sooner only if proof arrives sooner (section 10).
7. **Expand only on signals; stop on signals.** Expand when 80% or more of submitted URLs are indexed, every IT money page is indexed, the parent page already shows 20 or more impressions in 28 days for the child phrase at an average position of 8 to 30, Google's top 10 for the child phrase shares 3 or fewer URLs with the parent's, and the new page has 3 or more proof points of its own with at most 20% text overlap with its siblings. Stop a page type when under half of it is indexed 28 days after submission (section 11).

---

## 2. What "300+ pages" would actually be

### 2.1 One page per demand row (the literal reading)

`page_per_row.py` puts each of the 295 rows in `demand-clusters.csv` in the first bucket that fits. Value = the demand file's value score (searches x bid x intent x proof; an index for ordering work, not money; total 585.2).

| What the page would be | Rows | Share of rows | Share of value | Why it can't be a page (or what owns it) |
|---|---|---|---|---|
| A Gulf country or city page with no IT client there (Qatar, Saudi Arabia, Oman, Bahrain, Kuwait, GCC) | 108 | 37% | 3.4% | Google's doorway example ("pages targeted at specific regions or cities that funnel users to one page"); PRACTICES §1.2 "Earn every geo page"; `gates.ts` needs 3 verified local projects; we have 0 IT projects in these markets |
| A second page for an intent a live page, post, the Business Profile or xale.in already owns | 66 | 22% | 12.0% | One intent, one URL (PRACTICES §1.1). A twin splits the signals and competes with its owner for the two listings Google shows per site |
| A UAE service page (47) or a Kochi or Trivandrum page (9) | 56 | 19% | 79.3% (UAE alone 78.5%) | UAE service intents belong to marketlube.ae (SEO-KEYWORDS §0 rule 4), not registered (D42), one describable client; Kochi has 2 of the 3 web proofs it needs (D25); Trivandrum 1 |
| A page for job seekers, software buyers, partner searches or our brand | 39 | 13% | 1.5% | Wrong audience, or a claim we can't make: we are not Odoo or Zoho partners (founder, 8 Oct) |
| A national head ("web development company in india") | 9 | 3% | 1.3% | Skip list (SEO-KEYWORDS §3) |
| A small row: 10 to 100 or no data, product price lists, stack and industry stubs | 14 | 5% | 0.3% | Thin by construction |
| **New, measurable and reachable now** | **3** | **1%** | **2.2%** | An app cost post (PRICE-APP), an ERP implementation post (ERP-IMPL), the India-bridge answer as an FAQ and inside post C24, not a page (SW-OFFSHORE, IT-15) |

### 2.2 The city x service grid behind the 708 phrases

`grid.py` reads `volumes-708.csv` and files every phrase by the place it names and its service. Each phrase is judged in its home market (Kerala places in the Kerala column, Dubai in the UAE column, and so on).

- 562 of the 708 phrases name a place (19 place names); 146 name none.
- They fill **129 service x place cells**: 65 cells have at least one phrase at 100 to 1K or more in their home market (counting job and product phrases, so this flatters the grid); **64 cells top out at 10 to 100 or less, and 25 have no data at all.**
- **242 of the 708 phrases (34%) have no data in any of the six locations**, mostly "custom ... development", "bespoke", "crm/erp development company in <city>" and partner wordings (Keyword Planner README).
- After the demand file keeps only hiring intent, **51 service-and-market page intents** have 100 to 1K or more in their home market, and about **24 post intents** do (demand.md §8.3).

### 2.3 The place twins Planner counts as one search

`grid.py`'s pool check (identical range, competition and both bids in one location) finds three pools that join different place names:

- "app development company in dubai" = "mobile app development company in uae"
- "software development company in dubai" = "software development company in uae"
- "web design company in doha" = "web design company in qatar" = "web design qatar" = "website design company in doha" = "website design company in qatar" = "website design qatar"

Within single places, India has 81 phrases in 34 multi-phrase pools, Kerala 59 in 26, the UAE 48 in 21. A Dubai page and a UAE page, or a Doha page and a Qatar page, would chase one search with two URLs: Google's "substantially similar pages" example.

### 2.4 The demand ceiling

Of the 75 measurable intents, 7 are national heads we skip, which leaves **44 page intents** a page of ours could ever serve: 10 in Kerala and Calicut (all owned today; the app page held out), 3 in Kochi, 1 in Trivandrum, 13 in the UAE and 17 in Qatar, Saudi Arabia, Oman, Bahrain and Kuwait. Several of those would be sections of one market page, not pages. **A 300-page set means about four pages per measured intent and seven per page intent;** past about 44 money pages, every extra money page either duplicates a pool or targets no measured demand.

---

## 3. What one strong page ranks for

### 3.1 The evidence

| Evidence | What it shows | Source |
|---|---|---|
| Keyword Planner pools | Planner treats wording variants (web or website, design or designing, company or agency) and some place twins as one search (section 2.3) | `volumes-708.csv`, `grid.py` |
| Bing result pages, 8 Oct | "website development company in kerala" and "web development company in kerala" share 5 of their top 10 URLs; so do "web design dubai" and "website design company dubai" | demand.md §1 item 10 |
| Our Search Console, 2 to 6 Oct | `/services/packaging-design` showed for "packaging design kerala" (position 27) and "packaging design services in kadayanallur" (25), a town it never names; "video production company in calicut" averaged 19.5 with no Calicut video page | Cowork, 7 Oct |
| Cowork's signed-in check, 8 Oct | the same Kerala page is #6 for "packaging design company in kerala" and #19 for "packaging design company calicut" with no Calicut packaging page | Cowork, 8 Oct (personalised, Kozhikode) |
| The demand file's own mapping | our IT money pages (8 indexable plus the held-out app page) are the owners of 32 rows and **352 phrasings** (the 708 plus Discover forms), about 39 each; 14 posts own 24 rows and 81 phrasings. Largest: custom software and ERP 68, apps 59, the Calicut web page 48, the web pillar 39, IT support 37 | `owners.py` |
| Google's ranking systems | RankBrain "helps us understand how words are related to concepts. It means we can better return relevant content even if it doesn't contain all the exact words used in a search"; neural matching "understand[s] representations of concepts in queries and pages"; passage ranking scores sections of a page | "A guide to Google Search ranking systems", last updated 10 Dec 2025 |
| Ahrefs, 3 million searches | the average #1 page also ranks in the top 10 for "nearly 1,000 other relevant keywords" (median about 400), more with stronger links; but "ranking for more than one 10k+ keyword with a single page is very rare" | Ahrefs, first published 9 May 2017, updated 24 Aug 2026 |

**Reading:** one page per **intent** wins its wordings and long tail; one page can't win several unrelated head intents. So the unit is the intent (web design in Kerala, apps in Kerala, ERP), never the wording or the town.

### 3.2 Why extra variant pages don't add places

- **Site diversity:** "we generally won't show more than two web page listings from the same site in our top results, so that no single site tends to dominate all the top results" (ranking systems guide).
- **Deduplication:** "Some of these may be very similar to each other. In such cases, our systems show only the most relevant results to avoid unhelpful duplication" (same guide).
- So five pages for "web design company in kerala" and its twins can't take five places; at best they trade the same one or two, and Search Console splits the impressions between them.

### 3.3 When a variant earns its own page

Only when all three hold (the thresholds are our assumptions, not Google's):
1. **The results differ:** Google's top 10 for the variant shares **3 or fewer** URLs with the parent's top 10. Watch case: on Bing, "design" and "development" phrasings share only 0 to 1 of 10 URLs (3 to 5 of 10 domains), so firms that rank keep separate pages for the two (demand.md §1). Check it on Google before splitting the web pillar.
2. **Google already ties us to it:** the parent page shows **20 or more impressions in 28 days** for the variant (the bar L1 uses) at an average position of **8 to 30** after at least 28 days indexed. Top 5 already: don't split.
3. **The new page has proof of its own:** 3 or more proof points that no sibling page carries (section 8).

---

## 4. Google's documentation, quoted and dated

All read on 9 Oct 2026 between 00:45 and 00:59 IST; copies in `scale-raw/google/`.

| Document (date on the page) | What it says | What it means for a 300-page plan |
|---|---|---|
| **Spam policies for Google web search** (last updated 28 Aug 2026 UTC) | **Doorway abuse:** "when sites or pages are created to rank for specific, similar search queries. They lead users to intermediate pages that aren't as useful as the final destination." Examples: "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page"; "Generating pages to funnel visitors into the actual usable or relevant portion of a site"; "Creating substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy" | A page per city or country that ends at the same contact form, with nothing local on it, is the named example |
| same | **Scaled content abuse:** "when many pages are generated for the primary purpose of manipulating search rankings and not helping users. This abusive practice is typically focused on creating large amounts of unoriginal content that provides little to no value to users, no matter how it's created." Examples include "Using generative AI tools or other similar tools to generate many pages without adding value for users"; "automated transformations like synonymizing, translating, or other obfuscation techniques"; "Creating many pages where the content makes little or no sense to a reader but contains search keywords" | Rewriting one template 300 ways doesn't escape it: SpiderWorks' city pages are 81% unique in wording and still hold nothing local. Machine-translated Arabic copies are named too |
| same | **Site reputation policy:** applies "where third-party content is published on a host site mainly because of that host's already-established ranking signals"; third parties include "freelancers, white-label services, and content created by people not employed directly by the host site". And: **"Google generally applies a presumption that individual pages (including new pages) match the overall quality of other pages on the domain."** | The policy itself barely touches us (our content is first-party, and our domain has no established signals to borrow). The presumption does: 300 template pages would set the quality Google presumes for every new page we publish, the good ones included (our reading) |
| same | **Keyword stuffing** examples include "Blocks of text that list cities and regions that a web page is trying to rank for". Consequence for any policy: "Sites that violate our policies may rank lower in results or not appear in results at all", found "through automated systems and, as needed, human review" | Place-name lists stay banned (PRACTICES §1.2, §12; 24a-2 removes the Kochi page's lists) |
| **Creating helpful, reliable, people-first content** (last updated 5 Oct 2026 UTC) | Warning signs: "Are you producing lots of content on many different topics in hopes that some of it might perform well in search results?"; "Are you using extensive automation to produce content on many topics?"; "Did you decide to enter some niche topic area without any real expertise, but instead mainly because you thought you'd get search traffic?"; "Are you writing to a particular word count because you've heard or read that Google has a preferred word count? (No, we don't.)"; "Is the content mass-produced ... so that individual pages or sites don't get as much attention or care?" Main content: "using generative AI to produce large amounts of text without manual oversight or curation represents little to no effort"; originality is "unique, original information or perspectives that aren't already available on other websites". Deceptive authorship "is a signal of a low-quality page" | "Make 300+ pages ... to rank on all those keywords" answers yes to the first question by design. Our word-count floors (700 to 1,000 for city pages) are a house proxy: never pad to reach them |
| **What web creators should know about our March 2024 core update and new spam policies** (Search Central blog, 5 Mar 2024; updates 26 Apr and 4 Jun 2024) | "producing content at scale is abusive if done for the purpose of manipulating search rankings and ... this applies whether automation or humans are involved." "Our core ranking systems are primarily designed to work on the page level ... We do have some site-wide signals that are also considered." | Hand-written template pages are covered too. Pages are judged one by one, with some site-wide signals on top |
| **Google Search: New updates to address spam and low-quality results** (blog.google, Elizabeth Tucker, Director, Product Management, 5 Mar 2024; update 26 Apr 2024) | The update targets pages that "feel like they were created for search engines instead of people. **This could include sites created primarily to match very specific search queries.**" Outcome: "You'll now see 45% less low-quality, unoriginal content in search results versus the 40% improvement we expected" | Google's own measure of how much it removed |
| **An update on doorway pages** (Search Central blog, Brian White, Google Webspam Team, 16 Mar 2015) | "we've seen sites try to maximize their 'search footprint' without adding clear, unique value ... **Sites with large and well-established doorway campaigns might see a broad impact** from this change." Its test questions include: "Do the pages duplicate useful aggregations of items (locations, products, etc.) that already exist on the site for the purpose of capturing more search traffic?" and "Do these pages exist as an 'island?'" | "Broad impact" reads as more than the doorway pages themselves (our reading). Hub lists in the footer that exist to reach the pages are the "island" warning |
| **Manual actions report** (Search Console Help) | "If a site has a manual action, some or all of that site will not be shown in Google search results." "Thin content with little or no added value" lists "Doorways"; "Major spam problems" cites "aggressive spam techniques such as scaled content abuse". Reconsideration "can take several days or weeks" | The downside is the whole site, for weeks |
| **Optimize your crawl budget** (last updated 22 Jul 2026 UTC) | Written for very large sites and for "**Sites with a large portion of their total URLs classified by Search Console as Discovered - currently not indexed**". "Every site starts with the same default, conservative crawl capacity limit." Demand "varies based on a site's size, update frequency, page quality, and relevance, compared to other sites"; "Even if the crawl capacity limit isn't reached, if crawl demand is low, Google will crawl your site less." Crawling resources for Search factor in "popularity, overall user value, content uniqueness, and serving capacity". "Eliminate duplicate content to focus crawling on unique content rather than unique URLs" | We meet the third criterion today (74 of 118, 4 Oct). Section 6 |
| **Page indexing report** (Search Console Help) | "Discovered - currently not indexed: The page was found by Google, but not crawled yet. Typically, Google wanted to crawl the URL but this was expected to overload the site; therefore Google rescheduled the crawl." "After a page URL is known, it can take some time (up to a few weeks)". "Google doesn't guarantee that all pages everywhere will make it into the Google index." | Adding URLs doesn't add indexing |
| **Google Search's guidance on using generative AI content** (last updated 1 Oct 2026 UTC) | "using generative AI tools or other similar tools to generate many pages without adding value for users may violate Google's spam policy on scaled content abuse." "It is critical to manually factcheck and review all AI-generated content for accuracy and trustworthiness before publishing." | Our drafts are AI-assisted; at our pace the fact-check is real; at 300 pages it would be nominal |

---

## 5. What happened to sites that scaled, and how solid each source is

| Source (date) | What it reports | How solid |
|---|---|---|
| Google, Search Central blog (16 Mar 2015) | A doorway ranking adjustment; "Sites with large and well-established doorway campaigns might see a broad impact" | Google's own. The doorway text is still in the spam policies (28 Aug 2026) |
| Search Engine Roundtable, Barry Schwartz (12 Dec 2019) | John Mueller, asked about 1,300 keyword-plus-city landing pages: "That sounds like doorway pages, not something I'd recommend." (his tweet, 10 Dec 2019) | A Google employee, quoted in trade press |
| Search Engine Land, "Location pages in Google's crosshairs after October spam update" (late 2022) | Service-area business sites saw their location pages deindexed en masse after the October 2022 spam update; sites with low authority or little helpful content were hit hardest | **Not read in full:** the page answered 403 to our fetch, and the archive answered 429, so I stopped. Known only from a search engine's summary |
| blog.google, Elizabeth Tucker (5 Mar 2024; update 26 Apr 2024) | The March 2024 core update aimed at "sites created primarily to match very specific search queries"; "45% less low-quality, unoriginal content" | Google's own measure |
| Search Engine Journal, Matt G. Southern (12 Mar 2024) | Ian Nuttall tracked 49,345 sites: 837 (1.7%) were removed from Google entirely in the first week of the March 2024 manual actions, about 20.7 million monthly visits; Originality.ai found AI content on every affected site in its sample, half at 90 to 100% | Independent tracking in trade press. These were AI content sites, not location-page sites |
| Search Engine Journal, Pedro Dias, opinion (16 Mar 2026) | "In June 2025, Google began issuing manual actions specifically for scaled content abuse"; notices cited "aggressive spam techniques, such as large-scale content abuse"; the August 2025 spam update continued it | An opinion column. I found no Google post confirming June 2025; Google's manual actions help does name scaled content abuse under "Major spam problems" |
| Local Search Forum, Joy Hawkins and others (3 to 17 Sep 2026) | Reports of city "service area pages" hit by the August 2026 spam update; one practitioner: "Around June, most of my location pages fell out of the index", now keeps pages to "no further than 1 town over"; another: "I've only seen anecdotal data so far" | Anecdotal, unverified |
| Google Search Status Dashboard (read 9 Oct 2026) | Since March 2024: **9 core updates and 8 spam updates**; in 2026 so far: 2 core (March, May) and 4 spam (March, June, August, September). The **September 2026 spam update ran from 24 Sep to 8 Oct**, the week our new site went live | Google's own. Every page we publish is re-judged about six times a year |
| Our SpiderWorks study (8 Oct 2026; Bing via DuckDuckGo) | 109 place-titled sales pages on a domain from 2010; their city pages are the best result in only 7 of their 28 top-20 appearances; 5 of 6 Bangalore pages miss the top 20; but Pune pages rank #1, #1 and #2, with a Pune address and Business Profile | Our own measurement, Bing not Google. **The honest counter-case:** a grid can rank for an old domain with a local presence. We have neither in the Gulf, and "a young domain that copied their page grid would face the same policies with no cushion" (study §2.4) |
| Vendor blogs on the May 2026 core update | Claim city x service template pages lost 40 to 90% | **Not used:** no reliable source; Google called it "a regular update designed to better surface relevant, satisfying content" (Search Engine Roundtable, 2 Jun 2026) |

**What it adds up to.** No reliable source says Google counts pages, and none of the 2025 or 2026 core updates was announced as aimed at location pages. Every Google document says the same thing about purpose and value, and the outcomes on record are severe where scale had no substance: a doorway ranking adjustment with "broad impact" on sites running doorway campaigns (2015), whole sites removed (2024), location pages dropped from the index (2022 report, 2026 anecdotes). The risk is lopsided: a manual action hides "some or all" of a site for weeks, and a domain whose new site is a week old has no reputation in the bank to absorb it.

---

## 6. Our indexing reality, and the crawl arithmetic

### 6.1 Facts (newest first)

- **Sitemaps now (9 Oct, 00:52 IST, our own fetch):** 167 URLs: pages 14, services 15, industries 8, locations 4, work 24, case studies 23, blog 79 (72 posts and 7 category pages); the video sitemap holds 3 entries. Pushes 22 and 23 add about 15 more (`/business-consultation` and 8 posts; the study-abroad page and 5 posts): **about 182**.
- **Posts:** 24 at launch; **48 more went public between 5 and 8 Oct, 36 of them in one push on 7 Oct** ("Publish all now"). The post count tripled in six days, all of it after the 4 Oct Pages data.
- **Google Pages report (data of 4 Oct, still the newest on 8 Oct):** 34 indexed, 84 not: 74 "Discovered, currently not indexed", 7 "Crawled, currently not indexed", 2 redirects, 1 duplicate. **34 of 118 known = 29%.** One IT service page was indexed (`/services/it-support`); the web pillar was still "Discovered" on 8 Oct.
- **Bing:** 2 URLs indexed (8 Oct). **Videos:** 9 found, 0 indexed.
- **Manual indexing requests:** about 10 a day. Cowork used 12 on 7 Oct, and the quota ran out after 3 on 8 Oct.
- **Rankings:** none for any IT phrase (Cowork, 7 and 8 Oct, signed in from Kozhikode).
- **Context, honestly:** the 4 Oct data was two days after the new site went live, so a low share then is normal and says nothing yet about quality (the SpiderWorks critic made the same point). Check-up 3 (9 Oct) brings the first newer read.

### 6.2 Crawl budget: what is and isn't our problem

- **Not our problem:** server capacity. Google's guide is written mainly for sites with 1 million or more pages, or 10,000 or more that change daily; at about 180 URLs on Vercel, Googlebot isn't short of capacity, and 300 more URLs wouldn't strain the server.
- **Our problem:** crawl demand and the evaluation after the crawl. We meet the guide's third audience ("a large portion ... Discovered - currently not indexed": 63% on 4 Oct). Demand rises with "popularity", "overall user value" and "content uniqueness"; a young domain with no editorial links has little of the first. Adding 300 URLs raises what the guide calls "perceived inventory" without raising demand, so a smaller share of the site gets crawled, and the pages we most need (the 9 IT money pages, the case studies) wait in the same queue.

### 6.3 The arithmetic

| | Without a batch | With 300 more IT pages |
|---|---|---|
| URLs in the sitemaps after pushes 22 and 23 | about 182 | about 482 |
| Indexed pages our 80% rule needs (scorecard: red below 80%, and "Any hard-check failure (Indexing, Honesty) blocks new page launches until fixed") | 146 | **386** |
| More indexed pages needed than on 4 Oct (34) | 112 | **352** |
| URLs waiting to be indexed (182 or 482, minus 34) | about 148 | about 448 |
| Days of manual requests to touch each once (about 10 a day) | 15 | 45 |
| Share of the site made of the new batch | | **62%** |

Sitemaps do most of the discovery, so the request quota is a speed limit, not a wall. The binding point is the scorecard: a 300-page batch would almost certainly put Indexing in the red at the first monthly scorecard (Mon 2 Nov), which by our own rule blocks every new page launch, the good ones included.

---

## 7. Quality signals on a young domain

- **Presumption and site-wide signals.** Google presumes new pages "match the overall quality of other pages on the domain" and keeps "some site-wide signals" (section 4). Today our site is proof-heavy: 23 case-study URLs, 24 project pages, 15 service pages and 72 posts with first-party elements. A 300-page batch would make 62% of the site template pages, and the presumption would then follow the majority (our reading of Google's words, not a measured effect).
- **Age and links.** marketlube.in was registered on 27 Feb 2023 (RDAP, SpiderWorks study); the new site has been live for a week. Editorial followed referring domains: none recorded yet, only one client footer credit (Luxart, `links.csv`; scorecard KPI: 3 by day 30, 8 by day 90, 15 by day 180); Clutch shows 0 reviews; our Business Profile has 70 Google reviews at 4.8. Ahrefs (published 15 May 2025, updated 12 Aug 2026): only 1.74% of newly published pages reached Google's top 10 within a year (6.11% of non-empty English pages), 72.9% of top-10 pages are over 3 years old, and the average #1 page is 5 years old. Applied to 300 pages, that base rate is 5 to 18 pages in a top 10 within a year (an illustration, not a forecast: Kerala results are thinner than the web average).
- **What has worked for us already.** Within a week: #1 for "education marketing agency kerala" and #6 for "packaging design company in kerala" (Cowork, signed in). Both are thin result pages answered by one exact-match page with deep proof. That is the pattern to repeat: one strong page per intent, not many weak ones.
- **Promises at scale.** Every post prints "Drafted with AI tools; researched, edited and approved by <author>". At 300 pages that promise can't be kept, and Google calls deceptive authorship "a signal of a low-quality page". Google also asks "Does the content have any easily-verified factual errors?": our fact-check per page is what makes pages data-rich, and 300 pages at once is 300 fact-checks.
- **The founder's own bar (8 Oct, 23:50):** "Page count alone doesn't rank. Each location page needs its own content (local clients, pricing, case studies). Near-duplicate city pages can be treated by Google as doorway pages and hurt the site." Section 8 shows how few pages can meet it today.

---

## 8. Proof supply: the real limit

Labels as `proof.md` and the founder's answers give them. "Own" = Xale (built by the team behind Marketlube) or ReelsBuddy (a Marketlube company), which never count toward a city gate (D53d).

| Market or service | Proof on file | Count | Gate today |
|---|---|---|---|
| Web, Kerala | Clarix, ZAJEL (zajel.com), DiYES, Luxart (checked), Yesjay (checked), Hiline (checked), Skymark (design), Moto Craze | 8 | open (the pillar) |
| Web, Calicut | Luxart, Hiline, Skymark, Clarix | 4 | open (`cityPageProof` 4 of 3) |
| Web, Kochi | Clarix, Yesjay | 2 | closed (needs 3; D25) |
| Web, Trivandrum | DiYES | 1 | closed |
| Software and web apps | ZAJEL's customs portal (design and development support), Clarix's CMS and admin panel, the Branch Accounts CRM (client withheld); own: Xale, ReelsBuddy | 3 client, 2 own | pillar open; Calicut software page closed (0 to 1 of 3) |
| ERP | own: ReelsBuddy's ERP (sales, projects, file sharing and management, HR, accounts and auditing), our accounting software (modules only, never shown), Xale's CRM, ERP and HR modules | 0 client, 3 own | a separate ERP page is arguable under PRACTICES §2.3; no client ERP |
| CRM | Skymark's CRM (reported), the Branch Accounts CRM (withheld); own: Xale, ReelsBuddy's CRM | 2 client, 2 own | pillar open; Calicut CRM 1 of 3 |
| AI | Skymark's AI receptionist (founder-reported); own: Xale AI's telecaller (xale.in: "an AI voice agent built into Xale CRM"), ReelsBuddy's proposal, quotation and invoice maker (founder-reported) | 1 client, 2 own | pillar open; an AI CRM or AI ERP page closed |
| Apps | ZAJEL's app (design and development support); own: Xale's mobile app, ReelsBuddy's private team app (modules described; no screens, no store links) | 1 client (partial), 2 own | D22 answered: the page opens once this proof is on it |
| UAE | ZAJEL (website, customs portal, app, IT support; written OK not on file, ask 12); Panashi (may be named, work never described) | 1 describable | `.ae` v0 needs 3 permissioned GCC projects: 0 today |
| Qatar | Blaze (social media, not IT) | 0 IT | closed |
| Saudi Arabia | Tagus Global (brand guidelines, not IT) | 0 IT | closed |
| Oman, Bahrain, Kuwait | none | 0 | closed |

**Capacity.** About 20 to 25 distinct IT proof items exist. A page needs at least 3 of its own; reusing the same names across sibling pages is how sibling pages become near-duplicates ("the same six names on four pages would be SpiderWorks' shared-proof problem in miniature", SpiderWorks report §3.9). That supports about 10 to 12 IT money pages with proof of their own today: roughly what we have (9) plus the app page and one more. Prices are now ours to set (founder, round 2), and a price table in each market's currency is a real fact per market; it can't on its own turn a city page with no clients into a non-doorway.

---

## 9. Page types: dangerous at scale, and safe at scale

### 9.1 Dangerous at scale (never as a set)

| Page type | Example | Measured demand | Proof | What it meets | Verdict |
|---|---|---|---|---|---|
| City x service grid | "erp software company in kochi", "crm development company in doha" | 64 of 129 grid cells at 10 to 100 or less; 25 with no data | 3 local proofs exist only for Kerala-wide pages and Calicut web | doorway examples 2 and 4; PRACTICES §1.2, §2.4 | Never as a grid. City pages one at a time, when their gate passes |
| Place twins | a Dubai page and a UAE page; Doha and Qatar; Calicut and Kozhikode | Planner pools them (section 2.3) | the same proof twice | "substantially similar pages"; site diversity | One page per market at most; the other names in copy, once |
| Wording variants | web design, web designing, website design, website designing company in kerala | one pool | the same | doorway ("specific, similar search queries") | Never: H2s, FAQs and copy on the owner |
| "Custom ... development in <place>" | "custom erp development in calicut" | no data in all six locations (most of the 242) | | helpful content: made for search engines | Never: a deliverable line on the pillar |
| Gulf country pages with no IT client | "software company in kuwait", "web design oman" | some at 100 to 1K | 0 | doorway example 2; PRACTICES §6.4 | Only with 3 or more local projects; Qatar and Riyadh stay noindex |
| UAE service pages on .in | "web design company in dubai" | 1K to 10K | 1 client | SEO-KEYWORDS §0 rule 4; no `.in` domain in 21 UAE results read (Bing) | On marketlube.ae, when its gates pass |
| Stack x place | "flutter app development company in kochi" | 10 to 100 | | thin; doorway | Deliverables on the app page |
| Industry x service without industry proof | "school erp", "logistics software in dubai", "crm for hospitals" | mostly product intent | 1 per industry at most | helpful content; PRACTICES §2.3 | A section, until 3 builds in that industry |
| Partner-implying pages | "odoo partner in kerala", "zoho partner" | 1K to 10K in India | we are not partners | a false claim; founder's rule | Never: fair, sourced, dated comparisons instead |
| Self-ranked lists | "best web design companies in kerala" listing us first | | | helpful content; PRACTICES §2.5 and §12 ("self-ranked #1 lists") | Only the two-guide pilot (B4, B5), disclosed and unranked |
| Near-me pages | "software company near me" | 1K to 10K (UAE) | | answered by the map pack by distance | The Business Profile owns it |
| Machine-translated Arabic | شركة برمجيات (software company) | 1K to 10K, 93% Saudi | no native reviewer (D21) | scaled content ("translating") | Never machine-translated |
| Product and job-seeker pages | "crm software", "billing software", "it companies in calicut" | 10K to 100K and 1K to 10K | | wrong audience | Never on .in; CRM product rows to xale.in |
| Hub lists that exist to reach those pages | a footer block linking every city page | | | 2015 doorway question: "Do these pages exist as an 'island?'" | Link from real copy only (24b-2 already takes held-out pages off site-wide lists) |

### 9.2 Safe at scale, as long as each unit carries facts no other page has

| Page type | Why it scales safely | Limit |
|---|---|---|
| Case studies of real IT builds | Each client is unique by definition | Consent register first; ZAJEL ask 12 |
| Posts that answer one buyer question with our data and dated sources | Normal publishing; the first-party element is the uniqueness | 2 to 3 IT posts a week while the Monday checks are green (section 11) |
| Comparisons with published, dated data (custom build against Odoo, Zoho) | Original analysis; Odoo pricing is 1K to 10K in the UAE and India | A handful, not a template per competitor; fair wording only |
| One market page per currency where we have clients (INR Kerala now; AED on .ae later) | Different clients, prices, rules and buyer questions | Gate: 3 local projects |
| Interactive tools (a website or app cost estimator) | Google lists "Interactive features: ... calculators" as main content | One good tool beats ten cost pages |

---

## 10. Safe count and pace: 3, 6 and 12 months

Baseline (9 Oct): 9 indexable IT money pages (7 IT services, the SaaS explainer page, the Calicut web page) plus the held-out app page; 34 live IT posts (5 more in push 22). Counts below are **new IT URLs**, on top of pushes 22 to 24.

| Horizon | IT money pages (.in) | IT posts | New IT case studies (chapters added to existing studies are not new URLs) | New IT URLs (.in) | marketlube.ae | Conditions |
|---|---|---|---|---|---|---|
| **Push 25** (October) | open `/services/app-development` (+1); at most 1 new service page (an ERP page is the only candidate, and only if our own three ERP builds are accepted as its proof points: IT-6 found no client ERP) | 6 to 8, dated across 2 to 3 weeks, never one batch | 0 to 1 | **at most 10** | register the domain only (D42; holding page, noindex) | every new page passes the doorway test (11.3); no new city or country page |
| **3 months** (to 9 Jan 2027) | 10 to 12 indexable | +20 to 35 (2 to 3 a week, fewer in amber weeks) | +1 to 3 | **25 to 40** | 0 | 80% indexed by 1 Nov, or the scorecard freeze applies; the 1 Dec review (D48) |
| **6 months** (to 9 Apr 2027) | 12 to 15 (Kochi web once D25 and a third Kochi web case study exist; Calicut software or CRM once 3 local builds are published; ERP if not done) | +45 to 70 in all | +2 to 5 | **50 to 80** | v0 and v1: 3 to 7 pages, if ZAJEL's written OK and 2 more permissioned GCC projects arrive by the day-60 review | one city page at a time, 28 days of data before the next |
| **12 months** (to 9 Oct 2027) | 14 to 18 | +90 to 140 in all | +4 to 10 | **100 to 160** | 5 to 10 (AED pages per service with UAE proof) | every expansion signal green at each step |

- **Where that leaves the totals.** IT URLs on .in grow from 43 today (9 money pages, 34 posts) to about 145 to 205 in 12 months, and the IT ramp alone takes the whole site from about 182 URLs to about 280 to 340. **300 IT URLs arrive in about 1.5 to 2.5 years** (257 more at 8 to 13 a month), sooner only if Gulf clients, permissions and new builds arrive sooner.
- **The hard ceiling.** Even with every gate open, money pages stop at about 44 (the page intents in section 2.4). Past that, growth comes from posts and case studies, never from more money pages.
- **Most effective use of the first 3 months** (our judgement): about 60% of the effort on what decides rankings for a young domain (getting the 9 pages and the case studies indexed, links from pages Google already shows, the directory profiles in D4, client footer credits, reviews from IT clients, prices and AI features added to the 9 pages) and 40% on new URLs. The 78.5% of value in the UAE opens through D42, ask 12 and the Gulf client list (G26), not through pages on .in.

---

## 11. When to expand, and when to stop

### 11.1 Expansion signals (all must be green before a new page type or any batch over 10 URLs)

| Signal | Where we read it | Green: expand | Hold | Source of the threshold |
|---|---|---|---|---|
| Indexed share of submitted URLs | Search Console Pages report (Cowork) | 80% or more | 70 to 80%: no new money pages or page types (the scorecard's hard check), posts at 1 a week; below 70%: stop rule 2 | scorecard (30-day target 80%, then 95%; red below 80%) |
| IT money pages indexed | URL Inspection on each | all of them | any still "Discovered" | ours |
| Posts at least 14 days old that are indexed | Pages report against post dates | rising week on week, and 70% or more | flat | SpiderWorks report §3.10; 70% is an assumption |
| "Crawled, currently not indexed" | Pages report | 10% or less of known URLs | rising | assumption: fetched and declined is a quality signal |
| Parent page impressions for the child phrase | Performance, 28 days | 20 or more | under 20 | L1's bar |
| Parent's average position for the child phrase | Performance, after 28 days indexed | 8 to 30 | top 5 (don't split) or none | assumption |
| Overlap of Google's top 10 (child against parent) | Cowork's signed-out check | 3 URLs or fewer shared | 5 or more shared: same intent, same page | assumption; Bing showed 5 of 10 for wordings, 0 to 1 for design against development |
| Proof the new page carries alone | content files and `gates.ts` | 3 or more (verified places for a city page) | fewer | PRACTICES §2.3, §2.4; `LOCAL_MIN_REAL = 3` |
| Text overlap with sibling pages | a new lint (11.3) | 20% or less | more | SEO-KEYWORDS §2 (the `.ae` pages' 20% rule) |
| Organic IT leads | lead register | at least 1 a month from an IT page before a new market | none | scorecard KPI (3 to 8 leads a month by day 90) |

### 11.2 Stop rules

1. **A new page type with under half its URLs indexed 28 days after submission:** add no more of that type; merge or noindex the weakest.
2. **The site's indexed share below 70%, or "Crawled, currently not indexed" doubling in a month:** freeze new URLs, posts included, for two weeks; spend them on links and refreshes.
3. **Two of our pages trading impressions for the same query in Search Console:** merge into the stronger and redirect.
4. **The IT money pages losing 30% or more of their impressions in the 28 days after a batch**, outside a confirmed core or spam update window, and only once they had 200 or more impressions a month: put the batch back to noindex while we look (an assumption; today's numbers are too small to read).
5. **Any manual action:** noindex the pattern it names and request review; nothing new ships until it's lifted.
6. **Pace limits:** one new city page at a time, the next only after the last is indexed with 28 days of data (SpiderWorks report §3.9); a new page type starts as a pilot of 1 to 3 pages, judged after 28 days; IT posts at 2 to 3 a week, 1 a week when amber, 0 new (refreshes only) when red.

### 11.3 The doorway test for every new page (proposed for the build)

A page ships only if all six hold:
1. It answers one intent no live page owns (SEO-KEYWORDS registry check).
2. It carries 3 or more facts no sibling page has: named clients with verified places, its own prices, its own screens or process, buyer questions with local answers.
3. Its body text overlaps any sibling by 20% or less. **Proposal:** a check in code beside `gates.ts` and `seo-lint.mjs` (5-word shingles over the main content, against every page of the same family), because today the lint enforces the 12-page geo cap (`seo-lint.mjs` line 785) but nothing measures near-duplicates.
4. A visitor who came straight to us would find it useful (Google's "people-first" test); it isn't there only to catch a phrase.
5. It sits in the browsable hierarchy and is linked from real copy, not only from a list of pages.
6. It passes Google's 2015 doorway questions: no funnel to "the actual usable" part of the site, no duplicate aggregation of locations, no island.

---

## 12. How this folds into pushes 22 to 24 and the open decisions

**Kept as is:** push 24a and 24b in full, including their guardrails: no new city, market or neighbourhood page in push 24; the Kochi page's place-name lists out (24a-2); the web pillar retitled "Web Design Company in Kerala" (24a-5, D53j), which is one page per intent in practice; held-out pages off site-wide lists (24b-2, D53k); own ventures and HSC never counted toward a city gate (24b-3, D53d); one city page at a time with 28 days of data; the Calicut web page as the first city-page test, read on 1 Dec (D48).

**Added by this file:** the push 25 cap (10 new indexable IT URLs, scheduled, not batched); the expansion signals and stop rules (11.1, 11.2); the doorway test and the proposed overlap check (11.3); the IT post pace (2 to 3 a week); the page types never to build as sets (9.1).

**Superseded:** the "300+ pages" batch. It becomes the ramp in section 10: about 280 to 340 URLs site-wide within a year from the IT ramp alone, 300 IT URLs in about 1.5 to 2.5 years, each one carrying its own facts.

**Decisions that unlock scale honestly** (all already open in TASKS): G26 (the Gulf client list, with permission to name and describe), ask 12 (ZAJEL's written OK), D42 (register marketlube.ae), D25 and D51j (the Kochi clients), D41 (a rank tracker, so the position signals in 11.1 can be read without Cowork's CAPTCHA limit), D4 (directory profiles, which build the popularity that drives crawl demand).

---

## 13. Could not verify, and assumptions

- **The indexing data is five days old.** The 4 Oct Pages data (34 of 118) predates the 48 posts published 5 to 8 Oct and was read two days after launch; check-up 3 (9 Oct) will replace it. Every arithmetic row in 6.3 should be redone with that read.
- **Search Engine Land's 2022 location-pages report** was not read in full (403, then the archive's 429; I stopped at the first block). Its summary comes from a search engine.
- **Scaled content manual actions in June 2025** are reported by an opinion column; I found no Google post confirming that date.
- **Forum reports (Sep 2026)** are anecdotes. **Vendor claims about the May 2026 core update** were not used.
- **No reliable source ties a 2025 or 2026 core update specifically to location pages.** The case rests on Google's written policies, the 2015 doorway adjustment, the 2024 enforcement, and our own numbers.
- **"The presumption follows the majority"** is our reading of Google's sentence, not a measured effect.
- **Thresholds marked "assumption"** in 11.1 and 11.2 (70% of 14-day-old posts, 10% crawled-not-indexed, position 8 to 30, 3 of 10 shared URLs, the 30% impression drop) are house choices to be tuned on our own data.
- **Ahrefs' base rates** are web-wide and mostly US English; local Kerala results are thinner. Used as an illustration only.
- **The bucket counts in 2.1** depend on `page_per_row.py`'s rules (first match wins; owned rows checked first); a different order moves a few rows, not the conclusion.
- **Rankings** quoted from Cowork are signed-in and personalised; Bing readings come through DuckDuckGo.
- **Proof** rows are as `proof.md` and the founder's answers label them; the Skymark AI receptionist and the ReelsBuddy proposal, quotation and invoice maker are founder-reported and need a consent-register row before a page names Skymark.

---

## 14. Sources (read 9 Oct 2026, IST)

Google
- Spam policies for Google web search, last updated 28 Aug 2026 UTC: https://developers.google.com/search/docs/essentials/spam-policies (00:45)
- Creating helpful, reliable, people-first content, last updated 5 Oct 2026 UTC: https://developers.google.com/search/docs/fundamentals/creating-helpful-content (00:45)
- What web creators should know about our March 2024 core update and new spam policies, 5 Mar 2024: https://developers.google.com/search/blog/2024/03/core-update-spam-policies (00:45)
- Google Search: New updates to address spam and low-quality results, Elizabeth Tucker, 5 Mar 2024, updated 26 Apr 2024: https://blog.google/products/search/google-search-update-march-2024/ (00:47)
- An update on doorway pages, Brian White, 16 Mar 2015: https://developers.google.com/search/blog/2015/03/an-update-on-doorway-pages (00:48)
- Optimize your crawl budget, last updated 22 Jul 2026 UTC: https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget (00:45)
- A guide to Google Search ranking systems, last updated 10 Dec 2025 UTC (the old helpful content FAQ URL now redirects here): https://developers.google.com/search/docs/appearance/ranking-systems-guide (00:45)
- Google Search's guidance on using generative AI content, last updated 1 Oct 2026 UTC: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content (00:45)
- Page indexing report: https://support.google.com/webmasters/answer/7440203 (00:47)
- Manual actions report: https://support.google.com/webmasters/answer/9044175 (00:49)
- Google Search Status Dashboard, ranking history and the September 2026 spam, August 2026 spam and May 2026 core incidents: https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history (00:47 to 00:58)

Trade press, studies and forums
- Search Engine Roundtable, Google Warns: City Landing Pages Can Be Doorway Pages & Against Guidelines, 12 Dec 2019: https://www.seroundtable.com/google-city-landing-pages-doorway-pages-28670.html (00:48)
- Search Engine Land, Location pages in Google's crosshairs after October spam update (late 2022; 403, summary only): https://searchengineland.com/location-pages-google-october-spam-update-390016
- Search Engine Journal, Google's March 2024 Core Update Impact: Hundreds Of Websites Deindexed, Matt G. Southern, 12 Mar 2024: https://www.searchenginejournal.com/googles-march-2024-core-update-impact-hundreds-of-websites-deindexed/ (00:50)
- Search Engine Journal, You're Not Scaling Content. You're Scaling Disappointment, Pedro Dias, 16 Mar 2026 (opinion): https://www.searchenginejournal.com/youre-not-scaling-content-youre-scaling-disappointment/569235/ (00:50)
- Search Engine Roundtable, Google May 2026 Core Update Has Completed Rolling Out, 2 Jun 2026: https://www.seroundtable.com/google-may-2026-core-update-done-41435.html (00:59)
- Local Search Forum, Is Google Targeting Service Area Pages with the August 2026 Spam Update?, 3 to 17 Sep 2026: https://localsearchforum.com/threads/is-google-targeting-service-area-pages-with-the-august-2026-spam-update.63374/ (00:49)
- Ahrefs, How many keywords can you rank for with one page?, Tim Soulo, 9 May 2017, updated 24 Aug 2026: https://ahrefs.com/blog/also-rank-for-study/ (00:51)
- Ahrefs, How Long Does It Take to Rank in Google?, Patrick Stox, 15 May 2025, updated 12 Aug 2026: https://ahrefs.com/blog/how-long-does-it-take-to-rank-in-google-and-how-old-are-top-ranking-pages/ (00:51)

Ours
- marketlube.in sitemaps (00:52); `docs/research/cowork-report-2026-10-07.md` and `-08.md`; `docs/launch/scorecard.md`; the SpiderWorks report (§2.2 to §2.4, §3.9, §3.10) and action plan (§2.1); the files in this folder named at the top.
