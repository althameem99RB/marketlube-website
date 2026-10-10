# Logistics vertical: the plan to rank, and push 26 to build it (T20)

**Written 9 Oct 2026, evening IST. Research only:** nothing in the repo, its worktrees, the live site or any account was changed. The only web request of this step was one read of Air Cargo Week's Freightos article (27 Mar 2018) to check figures the page prints. Every title, meta description and heading below was measured with `plan-tools/measure.py` (the site's rule: " | Marketlube" is added only while the whole title stays at 60 characters or fewer), and the logistics family's H2s were pre-checked with `plan-tools/h2check.py` (the h2-family lint's normaliser, with logistics nouns stripped).

**Built from:** the Keyword Planner run of 9 Oct, 13:18 to 13:37 IST (`docs/research/keyword-planner/2026-10-09-logistics/`: README, `volumes-logistics.csv`, the raw exports and both Discover files); this folder's `demand.md`, `clusters.csv`, `cluster-summary.csv`, `serp.md`, `serp.csv`, `buyers.md` (with `buyers-raw/site-features.csv`, `logixboard-fw-2024.txt` and `mof-243.txt`, re-counted and re-read here), `fit.md`; the IT plan (`docs/research/it-services-2026-10-09/plan.md` §2b, §3.2, §5.0, §5.12, §5.13, §10, §12, §17); SEO-PRACTICES, SEO-KEYWORDS, CONTENT-AUTHORING, CONSENT-REGISTER, TASKS (9 Oct, 13:10), `docs/launch/rank-tracker.csv`; the code an industry page touches (`src/content/types.ts`, `industries.ts`, `industries/part-1.ts`, `part-2.ts`, `segments.ts`, `src/lib/gates.ts`, `src/app/industries/**`, `case-studies.ts` (ZAJEL), `brand-studies.ts` (Tagus Global), `ai-videos.ts`, `locations.ts`, `reading.ts`, `IndustriesProof.tsx`, `work/page.tsx`, `project-meta.ts`, `og/pageCard.tsx`, `scripts/seo-lint.mjs`, `scripts/lib/buyer-lint.mjs`, `scripts/validate-posts.mjs`, `scripts/routes.json`); and push 25 as it stands on `content/it-services` at 3167d66 (`src/content/prices.ts`, `src/lib/price.ts`, `scripts/lib/it-lint.mjs`, the `locations.ts` diff, post IT1).

**Labels.** Volumes are Keyword Planner bands (India, Kerala, UAE, Qatar, Saudi Arabia, and Oman + Bahrain + Kuwait together; 12 months to August 2026), never counts; Kerala is inside India and never added to it. Every ranking is Bing's, read through DuckDuckGo on 9 Oct 2026, unless marked otherwise: **Google's results were not read for any logistics search**. ZAJEL's scope is "reported by our team"; ZAJEL's counts are "ZAJEL's numbers, not results of our work", with their dates. Assumptions are marked "(assumption)".

**IDs used here (all free in TASKS, the tracker and the blog plan on 9 Oct):** decisions D69 to D73; founder-only items G29a to G29k; next-up rows N37 to N40; known issue K27; rank-tracker rows K154 to K170 and P04 to P05 (K110 to K129 and B12 are push 24b's, K130 to K153 push 25's); post rows LG1 and LG2 (a new prefix: L1 to L6 are SpiderWorks plan items). Push 26 is the logistics release, as TASKS T20 already says; the IT plan's own outline "push 26" (its N30) becomes **push 27** (§9.4).

---

## 1. In one minute

1. **The founder's two UAE phrases get no searches.** "logistics company marketing agency in uae", "logistics marketing agency in dubai" and every other Dubai- or UAE-named agency phrase (86 of them) show no data in any of six markets. So do all 12 Kerala-named and 12 India-named ones. Google's autocomplete knows none of his four phrases as typed.
2. **The demand that exists is place-free and small.** In the UAE, 28 of the 184 measured phrases reach 10 to 100 searches a month and none goes higher: "digital marketing for logistics companies", "logistics marketing agency", "digital marketing agency for logistics companies" (his third phrase as Google rewrites it), "logistics website design", "logistics company branding". India is a little bigger, and its five phrases at 100 to 1K are not ours to win with a marketing page: "logistics website" (people looking for logistics firms' sites), "logistics logo design" (logo makers), "logistics marketing" (guides and the textbook subject), and the app and software heads (the IT pages' ground).
3. **What it can bring, plainly: about 3 to 4 enquiries from search in the first 12 months** (range about 0.5 to 13), mostly from India; the UAE share is well under one. That is a sixth of the IT plan's first-year median (23). The ceiling for everything we can honestly build now, if it all held #3 in every market at once, is about 160 clicks and 4 enquiries a month. The vertical is worth doing anyway, for three reasons that don't depend on volume: a logistics client buys a bundle (ZAJEL's published scope runs from a customs portal and an app to the website, a film, SEO and IT support); the page is the landing page outreach to UAE couriers, forwarders and cargo firms needs; and the field's proof is thin (13 of 371 ranking pages name a real logistics client).
4. **Build one page and one post now:** `/industries/logistics`, titled **"Digital Marketing Agency for Logistics Companies"** (48, place-free), and **LG1 "Logistics Marketing Strategy for Couriers and Forwarders"** (56). **W7** (logistics website design, already planned) follows when zajel.com is fixed. Logistics FAQs go on the app and software pages, which own the 100 to 1K app and software searches. That is 2 new URLs in push 26 and 1 later, sized to the demand.
5. **Not built, and why:** no nested buyer pages (couriers, freight forwarders, cargo firms): one logistics client, and the code gate needs two published client case studies per buyer; every buyer phrasing but "freight forwarding marketing" has no data. No UAE, Dubai, city or country pages on marketlube.in: no searches, and SEO-KEYWORDS rule 4 gives Dubai service intents to marketlube.ae. No logistics web design, app or software page: one build of the three each would need. No logo, profile-template or movers pages.
6. **The UAE test the IT plan asked for: logistics differs from IT, in our favour.** IT's big UAE searches name Dubai and are held by firms with UAE addresses. Logistics' UAE searches carry no place, and Bing's page 1 for them is US specialists and guides: 5 of 100 places show any UAE address, none a UAE agency. So a marketlube.in page can compete for the UAE's logistics searches without a UAE office, and marketlube.ae is not needed for logistics. Google decides it (a signed-out read from Dubai, rule R1 in §2.5).
7. **Proof is the limit.** The page passes its code gate on ZAJEL's case study and holds two distinct proof subjects (ZAJEL and Tagus Global's brand guidelines, if filed under logistics: D71) against PRACTICES' three by day 90. A second logistics client (G29a, G29b) or one approved ZAJEL figure (G29d) would raise the page's conversion more than any extra page could raise its traffic.
8. **Urgent, outside our repo:** zajel.com, the site we built and our SEO client, tells search engines it lives at `http://localhost:3000` (canonical, robots.txt and all 26 sitemap URLs; re-checked 14:20 to 14:54 IST today), www serves a duplicate, plain http doesn't answer and zajel.ae's certificate fails. It blocks W7, the case-study re-shoot (N23), any SEO line about zajel.com and ZAJEL's own search data. Owner: D14 (G29g).
9. **Also fixed in push 26:** post C23 (UAE e-invoicing) says "international air cargo under an airway bill" is excluded; Decision 243, Article 4(1)(d), excludes transport of goods "provided by an Airline, where an Airway Bill is issued" (our read of the Ministry's PDF, 9 Oct 2026).
10. **Founder, about an hour:** D69 (the pace-rule waiver for this one page), D70 (the place-free title), D71 (Tagus and the film filed under logistics), G29a and G29b (any other logistics or cargo client), G29c (ask 12 to ZAJEL, now with a logistics line), G29g (zajel.com's fixes), G29k (a 45-minute Cowork run). Every item runs on its default until answered.

---

## 2. Demand, and the hypotheses the Keyword Planner run decided

### 2.1 What was measured (184 phrases, six locations; Discover adds 234 ideas, 210 of them new)

| Location | 100 to 1K | 10 to 100 | 0 to 10 | No data |
|---|---|---|---|---|
| India | 5 | 31 | 0 | 148 |
| Kerala (inside India) | 0 | 29 | 6 | 149 |
| UAE | 0 | 28 | 7 | 149 |
| Qatar | 0 | 10 | 11 | 163 |
| Saudi Arabia | 0 | 21 | 14 | 149 |
| Oman + Bahrain + Kuwait | 0 | 16 | 15 | 153 |

Place-named phrases: 114, no data in any of them. Place-free phrases: 70, of which 36 have data somewhere. Discover found no UAE idea at 100 to 1K. The only UAE top-of-page bid among the 184 is "logistics website" (Rs 62 to 170); India's highest are "logistics lead generation" (Rs 599), "logistics software development company" (Rs 415), "digital marketing for logistics companies" (Rs 300) and "logistics marketing agency" (Rs 150, the one Medium competition among the marketing phrases). 22 of the 108 UAE rows at 10 to 100 (Discover included) had no searches in August 2026, so most true volumes sit nearer the floor of their band (assumption, from the flags).

### 2.2 The founder's four phrases

| As typed (9 Oct, about 13:00 IST) | Measured | What we do with it |
|---|---|---|
| logistics company marketing agency in uae | no data anywhere, nor any "... in uae / in dubai" form | not targeted on .in (no searches; rule 4); its place-free form "logistics marketing agency" (10 to 100 in India, Kerala, the UAE, Saudi Arabia) is in the page's capsule and copy |
| logistics company website designing and development agency in UAE | no data; all 20 UAE-named web wordings: no data | not targeted on .in; "logistics website design" (10 to 100 in all six) goes to W7, "logistics web design agency" (10 to 100 in India, Kerala, the UAE) to the page's website section |
| digital marketing service for logisitcs company | unknown to autocomplete; Google rewrites it to "digital marketing agency for logistics companies" (Discover: 10 to 100 in India and the UAE) | **the page's title and H1**; tracked as typed (K169) |
| designing and creative agency for logistics company | no data, nor "logistics creative agency" or "logistics branding agency" | the page's brand section, on "logistics company branding" (10 to 100 in five markets); tracked as typed (K170) |

### 2.3 Hypotheses written before the run, and what the run decided

Each hypothesis and its threshold were written before the run (`cluster-summary.csv`, columns `hyp_*_before_run` and `confirm_rule`). The table keeps the ones that set a page decision.

| Hypothesis (before the run) | Threshold that decides it | Measured, 9 Oct | Verdict | Decision |
|---|---|---|---|---|
| A logistics marketing hub has its own demand | 1 hire wording other than "logistics marketing" at 100 to 1K, or 3+ hire pools at 10 to 100 in one market | India: 8 hire pools at 10 to 100; UAE: 9 at 10 to 100 (7 clean hire wordings) | passed in India and the UAE | build `/industries/logistics` |
| UAE- or Dubai-named agency demand exists | refuted if any such wording reaches 10 to 100 in the UAE | all 10 marketing and 28 web forms: no data | held (no demand) | no UAE-named page or title on .in; rule 4 not triggered |
| Kerala-, India-, Qatar- or Saudi-named demand exists | 10 to 100 in its own market | all 24: no data | held (no demand) | no place in the title or H1 (D70) |
| A courier buyer page | 2 courier client case studies; demand for its wording | "courier company marketing", "digital marketing for courier companies": no data | held | a buyer block on the page, no page |
| A freight forwarder buyer page | 2 forwarder case studies; demand orders the sections | "freight forwarding marketing" 10 to 100 in India and Kerala; "marketing for freight forwarders" no data | partly held | a buyer block, no page (0 forwarder clients) |
| Door-to-door cargo marketing is searched | refuted at 10 to 100 anywhere | no data, every form | held | outreach and ads, not search; a buyer block on what their customers search |
| SEO deserves a section | a hub H2 at 10 to 100; a post at 100 to 1K | "seo for logistics companies", "logistics seo" 10 to 100 in India, Kerala, the UAE | held | an H2 on the page, no post |
| Lead generation deserves a section | two pools at 10 to 100 | one pool ("logistics lead generation", India Rs 599, UAE) | rule failed | a paragraph in the new-business section; round 2 re-measures (§2.5) |
| Website demand supports W7 and a web section | W7 at 2+ pools at 10 to 100; a page needs 3 logistics site builds | 7 web wordings at 10 to 100 in India and the UAE; "best / top logistics websites" 10 to 100 | met for W7; 1 build of 3 | W7 ships; no logistics web design page |
| App and software demand | an app-page section at 100 to 1K in India; a page at 3 builds | "logistics app development company" and "logistics software development company" 100 to 1K in India | held | FAQs on the app and software pages; no industry-by-product page (IT plan §2b.3) |
| Branding and creative demand | a hub H2 at 2 pools of 10 to 100 | "logistics company branding" 10 to 100 in five; "logistics branding" 100 to 1K in India (galleries, mixed) | demand exists, small | an H2 on the page |
| A strategy post | one post at 2+ pools of 10 to 100 | 6+ pools ("logistics marketing ideas" 10 to 100 in all six) | held | LG1 |
| Company profile and brochure | template searches: skip as targets | "logistics company profile design" 10 to 100 in all six; Bing: templates 10 of 10 | held as templates; demand everywhere | a paragraph on the page; LG2 later as a guide (§5) |

### 2.4 What the vertical can bring

Buyer searches a month for the pages we can build now (after the buyer shares in `demand.md` §7.4; floor / geometric midpoint / Planner's value; sums of bands, so they overcount where Planner pools close variants):

| Owner | India | UAE | Qatar, Saudi Arabia, Oman + Bahrain + Kuwait | All |
|---|---|---|---|---|
| `/industries/logistics` | 250 / 798 / 1,250 | 165 / 539 / 844 | 118 / 440 / 694 | 532 / 1,777 / 2,788 |
| LG1 (strategy) | 85 / 272 / 425 | 40 / 142 / 222 | 50 / 175 / 275 | 175 / 588 / 922 |
| W7 (website design) | 15 / 48 / 75 | 15 / 48 / 75 | 15 / 48 / 75 | 45 / 144 / 225 |
| App and software FAQs (real demand, rarely won by an FAQ) | 515 / 1,635 / 2,580 | 125 / 409 / 640 | 60 / 208 / 328 | 700 / 2,253 / 3,547 |

| If every row held | Clicks a month | Enquiries a month | Of which the page, LG1 and W7 |
|---|---|---|---|
| #1 | 949 | 28 (4 to 102) | 512 clicks, 13 enquiries |
| #3 | 293 | 8.8 (1 to 32) | 158 clicks, 4.0 enquiries |
| #10 | 39 | 1.2 (0.2 to 4) | 21 clicks, 0.55 enquiries |

**The likely first 12 months (Nov 2026 to Oct 2027):** the page at about #10 in India and the Gulf outside the UAE and beyond page 1 in the UAE from February, the posts at about #10 from March: about 99 page clicks and 47 post clicks in the year, **3.7 enquiries (0.5 to 13.5) and 0.4 to 1.1 clients**; a good year about 13 enquiries. The SERP step's independent method lands in the same place (about 10 visits a month and 3 enquiries a year in its middle case); the fit step's generous ramp gives 3 to 18. Click-through is Advanced Web Ranking's unbranded curve (July 2026); enquiry rates are the IT plan's (1.5% to 8% of page visits, 0.2% to 1.5% of post visits). All positions and timings are assumptions: no Google read exists.

### 2.5 Hypotheses still open, the test for each, and the threshold

| ID | Hypothesis | Test | Threshold and what it changes |
|---|---|---|---|
| R1 | Google's UAE results for the place-free phrases are global, as Bing's are | Cowork, signed out, location Dubai, `gl=ae`, `hl=en`: "digital marketing agency for logistics companies", "digital marketing for logistics companies", "logistics marketing agency" (N37) | 3+ of each top 10 without a UAE address (Indian, US, global, guides): the UAE stays in the page's scope and forecast. 8+ UAE-addressed firms in each: the UAE is outreach-only for .in, the UAE forecast rows go to zero (the likely year loses about 0.3 enquiries), and the page keeps one UAE FAQ. In between: keep, re-read at day 90 |
| R2 | "digital marketing for logistics companies" is a guide search on Google too | the same read, `gl=in` and `gl=ae` | 6+ guides in both: LG1's quick answer and its first H2 carry the phrase as a secondary; the page keeps its title (it holds the words). 6+ agency pages: no change |
| R3 | "logistics website design" is a gallery and guide search | the same read, both locations | 5+ galleries, templates or guides: W7 as planned. 6+ agency service pages: W7 gains one short "who should build it" section linking the page (it stays a guide) |
| R4 | The app and software heads go to app firms' service pages | `gl=in`: "logistics app development company" | as expected: the app page's FAQ confirmed; never a page of its own |
| R5 | The control: Dubai-named searches belong to UAE agencies | `gl=ae`: "logistics marketing agency dubai" | recorded only (no demand) |
| P1 to P8 | Planner round 2 (about 43 phrases, same six locations; N37) | see §10.11 | either lead-generation phrase at 10 to 100+ in India or the UAE: the new-business section names it in its first sentence · a web hire wording at 100 to 1K in India: it leads the website section's copy · a courier, shipping or forwarding marketing wording at 10 to 100+: the buyer blocks reorder by demand · a packers-and-movers wording at 100 to 1K in India: a movers niche flagged to the founder (no client today) · three or more UAE lane phrases at 1K to 10K: LG1 prints the bids and a "Google Ads for cargo companies" post becomes a candidate · a trust phrase ("fiata membership uae", "aeo certification uae") at 10 to 100+ in the UAE: LG3 is planned · "logistics company profile" or "company profile for tender" at 100 to 1K anywhere: LG2 moves up |
| S1 | The page earns impressions for its own wordings | Search Console, page filter `/industries/logistics`, 28 days after Google indexes it | impressions for 3+ of its 5 head wordings (K154 to K159's phrases): on track. Fewer: check indexing and the title, build nothing new |
| S2 | The page is worth keeping indexed (D72) | the same, at day 90 | fewer than 20 impressions in 28 days on the logistics query group for the page **and** no third proof subject: the page goes noindex and stays live for outreach. 20 or more: one logged 90-day extension |
| S3 | The UAE is worth more work | the same, Country = UAE | 20+ UAE impressions in 28 days at an average position of 20 or better: AED prices move higher in the copy and the UAE FAQ grows; 50+ a month: logged as input to D48 (marketlube.ae, 1 Dec) |

---

## 3. Competition, and where we win first

### 3.1 Who holds page 1 (Bing, 9 Oct 2026; 60 reads, 371 distinct ranking URLs; Google unread)

| Search family | Who holds the top 10 | What it means for us |
|---|---|---|
| Place-free agency searches, read from the UAE ("digital marketing for logistics companies", "logistics marketing agency", "seo for logistics companies") | US logistics specialists (Logistics Marketing, Spiral, Fronetics, Logistix) and US generalists' industry pages (WebFX, SEO.com, Marcel Digital), plus long guides; 5 of 100 places show any UAE address, no `.ae` domain | a .in page can compete on substance; the guides are 1,500 to 6,000 words in the buyer's language (RFQs, lanes, shippers) |
| Agency searches, read from India | Clutch's India transportation list at #1 on 4 of 6; Indian agencies' industry pages: brandstorydigital.in (#1 for "logistics marketing agency", 6,420 words, 99.2% the same text as its construction page), lapaone.com, webzenia.com (an anonymised logistics case study), adsomia.com (a Trivandrum agency's buyer's guide with India price bands, no client) | the bar for substance is low; a named Dubai courier with a live site, portal and app is near the top on proof |
| Dubai- and UAE-named agency searches (no demand) | UAE agencies' `.ae` industry pages (GCC Tech, TEMS, ENH, Shaaz, Bird) and Clutch UAE; Indian pages only as guides or city-matrix pages | not ours on .in (rule 4); nothing lost |
| "logistics website design" and other place-free web searches | 99designs, Dribbble, Webflow, template lists (6 of 10 galleries) | W7, a guide with a real build, not a service page; a Dribbble or Behance shot of zajel.com (§7) |
| "logistics marketing" (India 100 to 1K) | guides, 16 of 20 places | LG1 |
| App and software heads | app firms' service pages with USD price tiers, 2,000 to 7,000 words, rating markup (17 of 20) | the IT pages' FAQs; not winnable as heads in 12 months (assumption) |
| Logo, profile and brochure searches | logo makers, template sites (10 of 10) | skip as targets |

**What almost nobody has:** a named logistics client with live work (13 of 371 URLs; on the seven UAE marketing reads, 1 of 17 agency pages: bird.ae's Aramex study, seen only in snippets); a dated result from a logistics engagement (none); AED prices on a marketing page (2 of 17); screens of a real logistics system (none outside app firms' mock-ups); an Arabic version (none of the 16 readable UAE marketing pages).

### 3.2 The UAE test: does an industry vertical behave differently from IT?

| Question | IT (IT plan §3.2) | Logistics (this run) |
|---|---|---|
| Do UAE searchers name the place? | yes: the big UAE IT searches are "... dubai" and "... uae" heads | **no**: all UAE-named phrases have no data; 28 place-free phrases have 10 to 100 |
| Who holds what UAE buyers type? | no `.in` site in 200 slots; 77% of agency pages show a UAE address | 5 of 100 places on the place-free reads show any UAE address (3 Indian agencies listing a UAE contact, a global office list, a firm with US, UK and UAE phones); no UAE agency |
| Can a .in page compete? | not for the heads, without a UAE presence | yes, on Bing's evidence; Google unread (R1) |
| Does the vertical need marketlube.ae (D42)? | yes, for about 80% of the measured IT value | **no**: there is no Dubai-named logistics intent for `.ae` to own |

Two cautions: Bing is about 4% of UAE searches (StatCounter, September 2026, as the IT plan quotes it), and the UAE's absolute numbers are small whichever engine is right.

### 3.3 Where we win first (timings counted from the day Google indexes the page; assumptions)

| Order | Where | Why it's winnable | What it needs |
|---|---|---|---|
| 1 | Bing, for the ZAJEL case study and the new page | "marketlube zajel" shows our home page, not the study: Bing hasn't indexed it | IndexNow and a Bing URL submission of `/case-studies/zajel` and `/industries/logistics` on push 26's day |
| 2 | India: "digital marketing agency for logistics companies", "logistics marketing agency", "digital marketing for logistics companies" | Clutch, a 99% template and generic industry pages; our proof is better | the page indexed, linked from 7 service pages, the Dubai and GCC pages and the ZAJEL study; 3 to 6 months to the top 10 (assumption) |
| 3 | "logistics marketing strategy", "logistics marketing ideas", "how to market a logistics company" | guides only, mostly US | LG1 with first-party data no US guide has (our UAE search read and the 41-site check); 6 to 12 months |
| 4 | The UAE, same place-free phrases | global results, 5 of 100 UAE-addressed | the page plus R1's Google read; 6 to 12 months |
| 5 | "logistics website design" | galleries; guides with a real build get in | W7 after zajel.com's fixes; a Dribbble shot for the gallery results |
| Not in 12 months | the app and software heads; UAE-named phrases; logo and template searches | app firms' long pages; no demand; tools | IT pages' FAQs; nothing; nothing |

---

## 4. The page set

### 4.0 The decisions this section takes

| Question | Decision | Why |
|---|---|---|
| An industry page? | **Yes**, `/industries/logistics`, the 13th industry | the hub rule passed in India and the UAE (§2.3); the landing page outreach needs; ZAJEL's case study passes the code gate once it carries the slug |
| Its title? | **"Digital Marketing Agency for Logistics Companies"** (48, renders on its own); H1 kicker the same words | the founder's third phrase as Google rewrites it (Discover: 10 to 100 in India and the UAE); its Bing results are agency pages and directories in both regions, which an agency page matches; its words also cover "logistics marketing agency" (Rs 150) and "digital marketing for logistics companies" (Rs 300). Not the fit step's "Logistics Marketing Agency for Courier and Freight Firms" (courier and freight agency wordings have no data) nor the demand step's "Digital Marketing for Logistics Companies \| Marketlube" (a guide search on Bing) |
| A place in the title? | **No** (D70) | every place-named form has no data; in Kerala "logistics" means jobs and courses (Trends: logistics jobs 54, logistics course 33, logistics marketing 1.1) |
| Nested buyer pages? | **No**; four buyer blocks on the page | 1 client (the gate needs 2 per buyer); no demand for courier, cargo or shipping marketing wordings |
| UAE or Dubai pages? | **Not on .in**; on .ae only after v0 and a second UAE logistics client | rule 4; no demand; §4.1 |
| A logistics web design, app or software page? | **No**; W7 and two FAQs | 1 build of 3; IT plan: no industry-by-product pages |
| Posts? | **LG1 now, W7 when zajel.com is fixed, LG2 in month 2**; the rest on triggers (§5) | 6+ strategy pools; W7's own gate; LG2's demand in all six markets |
| Indexable now? | **Yes, with the founder's waiver of the 80% line for this one page (D69)**, inside the weekly URL budget | the pace rule (IT plan §2b.4) holds new money pages until 80% indexed; one page, the vertical's landing page |

### 4.1 What lives where, and why

| Item | marketlube.in now | Waits for marketlube.ae (D42, D48) | Waits for more logistics clients or proof |
|---|---|---|---|
| The industry page | yes: place-free, ZAJEL's proof, AED beside INR, one UAE FAQ | a UAE logistics section on `.ae`'s web or app page (v1), with ZAJEL as its permissioned example (ask 12) | a third proof subject by day 90 (D72) |
| UAE- or Dubai-named logistics pages | never (rule 4; no searches) | "Marketing and Websites for UAE Logistics Companies" (50), only after v0 and a second UAE logistics client: a conversion page, not a traffic page (the phrasings have no data); under 20% shared sentences with the .in page; no UAE address or LocalBusiness | a second UAE logistics client |
| Buyer pages (couriers, forwarders, cargo, 3PL) | blocks on the page only | no | 2 published client case studies per buyer, a dated intent check (Google's page 1 showing that buyer's agency or guide pages), 700+ words of its own (PRACTICES §2.4) |
| Logistics web design, app or software pages | no: W7 and the IT pages' FAQs | no | 3 logistics builds each, and for app and software a founder decision on the IT plan's rule |
| ZAJEL's story | the case study, linked from the page | on `.ae`'s "UAE work" page (v0), canonical on one domain with a card on the other (KEYWORDS §2) | ZAJEL's written OK for `.ae` (ask 12) |
| Results figures | none (none on file) | | ZAJEL's OK and its own data (G29d) |

### 4.2 `/industries/logistics` (new, push 26)

| Field | Spec |
|---|---|
| URL | `/industries/logistics` (a new `IndustrySlug`; the route exists as `/industries/[slug]`) |
| Title | **Digital Marketing Agency for Logistics Companies** (48; renders on its own: with the suffix it would be 61) |
| H1 | tagline "Logistics." with the kicker **"Digital marketing agency for logistics companies"** (48) inside the same H1; no place, as the title |
| Meta (157) | Digital marketing agency for logistics companies: websites, customer portals, apps and SEO, from the team that designed ZAJEL's customs portal. See the work. |
| Capsule (3 sentences) | in §10.3 (who: a logistics marketing agency and growth partner; where: Calicut, Kerala, for the UAE, the Gulf and India; since: 2022; proof: ZAJEL, as reported; UAE hours, no UAE office) |
| H2 outline | template: "Where logistics marketing leaks." (four challenges) · "What we do about it." (six fixes) · **content H2s:** "What should a logistics website do in its first screen?" (55) · "When does a courier need a customer portal or an app?" (53) · "How does SEO work for a logistics company?" (42) · "Where do a company profile, livery and film come in?" (52) · "How do logistics companies win new business online?" (51) · "Which logistics companies do we work with?" (42; four buyer blocks) · template: "Four steps. No guesswork." with the targets band · "Logistics work." (ZAJEL's study, Tagus Global's book, the AI film) · "Reading for logistics teams." · "Logistics marketing, answered." (six FAQs) |
| Facts only it has | our read of Bing's UAE results for 12 shipper searches (lanes 10 of 10 company pages; generic searches 53 of 99 directory places; Arabic 15 of 20 company pages); our check of 41 UAE logistics home pages (32 quote forms, 3 instant quotes, 26 tracking, 6 customer logins, 13 any credential, 0 AEO, 4 of 33 English-search firms with Arabic against 10 of 10 Arabic-search firms); the FreightWaves and Logixboard survey (80% want a tracking portal, 52% left a provider over tracking); Freightos' quote test (57 hours, 72% failed to quote); Dubai Customs' Green Corridor (12,000 declarations in March to nearly 100,000 in April 2026); the Planner fact that "logistics company profile design" is searched in all six markets; ZAJEL's portal, app, site, film and review count, each with its label; Tagus Global's livery mockups; our "from" prices from `prices.ts` with the tax line |
| FAQs (6) | UAE work (pitch) · timelines (informational, from `prices.ts`) · cost with us (pitch, from `prices.ts`) · what a forwarder's quote form should ask (informational) · Arabic (pitch) · connecting tracking, rates and booking (pitch). FAQPage markup carries exactly the two informational ones |
| Schema | the template's: `Service` (serviceType "Logistics marketing", `BusinessAudience` "Logistics businesses", an `OfferCatalog` of the six fixes, `areaServed` from `site.ts`), `BreadcrumbList`, `FAQPage` (2 items); no `ItemList` (no /work projects), no `Offer` prices (their home is `/pricing` and the service pages), no `Review` or `AggregateRating` |
| Links out | `/case-studies/zajel`, `/case-studies/branding/tagus-global`, `/case-studies/drillshore-academy`, `/case-studies/clarix`, `/services/web-development`, `/services/custom-software-development`, `/services/app-development`, `/services/seo`, `/services/branding`, `/pricing`, `/ai-videos`, `/digital-marketing-agency-dubai`, LG1, W7 (plain text until it's public), IT1, C23, `click-to-whatsapp-ads-guide`, `how-to-target-nris-facebook-ads`; four dated outside sources |
| Links in | the ZAJEL case study's and Tagus brand study's credits (their industry links), `/ai-videos` (the film's industry), the Dubai and GCC pages' industries lists, the "industries we serve" row of 7 service pages (web, software, UI/UX, app, IT support, AI video, branding), `/industries`, the menus, `/work?industry=logistics`, LG1's first money link, W7, `llms.txt` and the sitemap (automatic) |
| Person | `INDUSTRY_PERSON`: Althameem Ali (systems, software and SEO are his under KEYWORDS rule 3) |
| Words | about 2,500 of its own, counted from §10.3 (PRACTICES: industry 600+; a new page 700+ not repeating its parent); on phones the five question rows and four buyer rows fold, every word kept in the HTML |
| Gate status | code (`industryIndexable`): passes once ZAJEL's `industry.slug` is "logistics" (1 published case study); docs (PRACTICES §2.4): 1 or 2 proof subjects at launch (ZAJEL; Tagus Global if D71), 3 by day 90 (D72); PRACTICES §2.3: distinct intent (yes), dedicated pages rank for it (yes, on Bing), 3 proof points (2 distinct subjects: the honest gap, recorded), 700+ words (yes); pace rule: D69; title rule: D70 |
| What passes the gate fully | a third logistics proof subject: a new logistics client's case study or brand study (G29a, G29b), or ZAJEL's approved figures counted as a results chapter (G29d does not add a subject; it strengthens the one we have) |

### 4.3 LG1 `logistics-marketing-strategy` (new post, push 26)

Title "Logistics Marketing Strategy for Couriers and Forwarders" (56); meta (160) "Logistics marketing strategy for couriers and forwarders: what shippers search, the channels that win accounts and our check of 41 UAE logistics sites. Read on."; H2s and brief in §5 and §10.5. Owns "logistics marketing strategy" and its learn variants; links the page within its first 150 words.

### 4.4 W7 `logistics-website-design` (planned in wave 3; waits for zajel.com)

Title "Logistics Website Design: What Courier Sites Need" (49, as planned); meta (157, new) "Logistics website design: what courier and freight sites need, from AWB tracking to quote forms, with our check of 41 UAE logistics sites. See the checklist." Its first-party element grows from "about eight UAE courier and freight sites" to the full 41-site check (re-read in the week of writing), with zajel.com as the worked example. Gate unchanged: zajel.com's fixes 1 to 5 live and re-read, so a reader who opens its source finds no localhost (O1, D14). Front matter gains `industries: ["logistics"]` (the slug exists after push 26).

### 4.5 Lines on existing pages (push 26)

| Page | Change | Owns |
|---|---|---|
| `/services/app-development` | new FAQ "Do you build apps for logistics and courier companies?" (no markup: a pitch answer) | "logistics app development company" (India 100 to 1K), "courier app development", "delivery app development" (10 to 100) |
| `/services/custom-software-development` | new FAQ "Do you build software for logistics and freight companies?" (no markup) | "logistics software development company" (India 100 to 1K, Rs 415), "freight forwarding software development" |
| 7 service pages | `relatedIndustries` gains "logistics": web development, custom software, UI/UX, app development, IT support, AI video production (ZAJEL), branding (Tagus Global) | links in |
| `/digital-marketing-agency-dubai`, `/digital-marketing-agency-gcc` | `industries` lists gain "logistics" (a link, never an H2: rule 4) | links in |
| `/case-studies/zajel` | `industry: { label: "Logistics & courier", slug: "logistics" }` | the code gate; a credit link |
| `/case-studies/branding/tagus-global` | `industry: { label: "Logistics, facilities & travel group", slug: "logistics" }` (D71) | the second proof subject |
| `/ai-videos` and the page's work section | ZAJEL's film gains `industry: "logistics"` (D71) | the film shows on the page |
| C23 `uae-e-invoicing` | the airline exclusion corrected, with `updated` and a changelog line | accuracy |

### 4.6 Not built, each with what would open it

| Page | Demand (9 Oct) | Opens when |
|---|---|---|
| `/industries/logistics/couriers`, `/freight-forwarders`, `/cargo-companies` | no data for courier, cargo or shipping marketing; "freight forwarding marketing" 10 to 100 in India and Kerala | 2 published client case studies for that buyer, a dated Google intent check, 700+ words of its own, a recorded decision; never before the industry page has 28 days of Search Console data |
| Any UAE-, Dubai-, emirate-, India- or Kerala-named logistics page on .in | none, all 114 place-named phrases | never on .in (rule 4, doorway policy); `.ae` as in §4.1 |
| A logistics web design page | 7 wordings at 10 to 100 | 3 logistics site builds |
| A logistics app or software page | 100 to 1K in India each | 3 logistics builds and a founder decision on the IT plan's no-industry-by-product rule; Google's page 1 showing logistics software firms we can match |
| Logo, company-profile template or brochure-template pages | 100 to 1K logo makers; 10 to 100 templates | never as pages (tools and templates hold them); LG2 is a guide, not a template page |
| Movers or trucking content | "moving company marketing" 10 to 100 everywhere; "trucking company marketing" India and Saudi | a movers or trucking client, and round 2 showing 100 to 1K for a packers-and-movers wording |
| A Kerala logistics page | Kerala means logistics jobs and courses | never |

---

## 5. Posts, the useful ones first

Every post owns one measured intent and carries first-party data no one else has (CONTENT-AUTHORING §1). Posts follow the site-wide weekly URL budget, after IT's queue (D68).

| Order | Post | The question it answers | Target query (measured) | Our data | Sources (read on the writing day) | When |
|---|---|---|---|---|---|---|
| 1 | **LG1** `logistics-marketing-strategy`: Logistics Marketing Strategy for Couriers and Forwarders (56) | Which channels, in which order, win a forwarder, courier or cargo firm new accounts in the Gulf and India in 2026? | "logistics marketing strategy" (10 to 100 in India, Kerala, the UAE, Saudi Arabia, O+B+K); also "logistics marketing ideas" (all six), "how to market a logistics company" (India, Kerala), "logistics marketing" (India 100 to 1K, mixed), "freight forwarding marketing strategy", "how to get customers for courier business" (India, High competition), "social media marketing for logistics companies" (India, Kerala, O+B+K) | our Bing read of 12 shipper searches (B01 to B12); the 41-site check, summarised (W7 has the full table); Google's suggestions for lanes and for "logistics company in dubai" (careers); ZAJEL as one worked example (scope reported, review count labelled); the Cowork customer-side Planner table if N37 has run | FreightWaves and Logixboard 2024; Freightos 2018 (Air Cargo Week); DataReportal Digital 2026 UAE (LinkedIn 10.0 million members); the 95:5 rule (Marketing Week); Dubai eSupply (dubai.ae); Dubai Media Office 17 May 2026; Khaleej Times and The National, 8 Sep 2026; EZDubai and Euromonitor, 28 Sep 2026 (UAE e-commerce AED 42.2 billion, 15.7% of retail); Meta's WhatsApp pricing; Google Trends (re-read: the 9 Oct read's window ends October 2025) | push 26, dated inside the budget (the week after the page, or the same week if the budget has two slots) |
| 2 | **W7** `logistics-website-design`: Logistics Website Design: What Courier Sites Need (49) | What does a courier or freight website need, page by page, and what do UAE logistics sites lack? | "logistics website design" (10 to 100 in all six); "best logistics websites", "top logistics websites" (10 to 100, India and the UAE; never "best" or "top" in its title or H1); "website for logistics company", "logistics company website design", "courier, cargo and transport website design" (10 to 100) | the full 41-site table, re-read in the writing week; zajel.com read on the day (its pages, tracking, rate calculator, phone bar, FAQ markup) | Google Search Central (structured data, FAQ limits, site names); web.dev (Core Web Vitals); UAE PDPL basics for forms (a link, not legal advice) | when O1 is live and re-read (N23) |
| 3 | **LG2** `logistics-company-profile`: Logistics Company Profile: What to Include, Page by Page (56) | What should a logistics company profile and brochure contain for RFQs, tenders and trade shows? | "logistics company profile design" (10 to 100 in all six markets), "logistics brochure design" (10 to 100 in five) | a page-by-page outline we write; the credentials on the 41 home pages (13 of 41 show any; NAFL 6, FIATA 7, IATA 3, ISO 4, AEO 0); Tagus Global's book as the brand example (mockups, labelled) | NAFL's membership page (fees, capital rule); IATA's UAE cargo agent requirements; ICP's AEO page; Dubai Customs' FAQ; dubai.ae's eSupply page; Abu Dhabi's supplier registration (re-read at source: the 9 Oct read was a search summary) | month 2 (N38), inside the budget, after LG1 has 28 days of Search Console data |
| 4 | LG3 (on a trigger) "Trust Signals for UAE Forwarders: FIATA, IATA, AEO, ISO" (55) | Which memberships and certifications do UAE shippers check, what does each take, and how should a site show them? | unmeasured: "fiata membership uae", "aeo certification uae" (round 2; P7 in §2.5) | the 41-site credential count | NAFL, IATA, ICP, Dubai Customs pages | only if round 2 shows 10 to 100+ in the UAE |

**Folded, not separate posts:** "how to get customers for courier business" and "social media marketing for logistics companies" are LG1 H2s; freight leads (buyers.md P10) is LG1's channels H2; courier app features and cost (P12) are already IT1's delivery-app example (₹7.5 to 9.5 lakh in its effort model), linked from the page; UAE e-invoicing for forwarders (P13) is C23's correction plus a later refresh; Arabic for logistics sites (P23) is a C25 refresh section when a native reviewer exists (D21).

**Parked, each on its trigger:** logistics branding from logo to livery (P5: needs G29e or G29h, real produced work); Google reviews for couriers (P9: a re-run of the 30 Sep Maps check); tracking pages (P11); events in the Gulf and India (P14: perishable; dates re-read quarterly); lane pages without doorways (P15) and door-to-door cargo marketing (P19) and Google Ads for cargo companies (P20): only if round 2 measures the lane searches (§2.5); route disruptions (P16: operational facts only); driver hiring ads (P17: needs G29i's figures); fleet livery and the RTA permit (P18: the RTA question answered first); customer portals build or buy (P21) and customs documents online (P22): only with a second portal build.

---

## 6. Proof plan: founder questions with defaults

Every item runs on its default until answered. Answer by ID ("D69: yes", "G29a: …").

### 6.1 Decisions (D69 to D73)

| ID | Question | Default (runs until you answer) | Why |
|---|---|---|---|
| D69 | Treat `/industries/logistics` as a money page under the pace rule and waive the 80% indexing line for this one page, as D67 did for push 25's three pages, inside the weekly URL budget, reviewed with D67 on 1 Dec? If you want it live for meetings at FLOW (Dubai, 4 to 5 Nov 2026, as listed; organiser not verified), say so and it takes the week of 2 Nov ahead of one IT post | **Yes** (week of 9 Nov at the latest under a 2-URL budget) | one page, the vertical's landing page for outreach; indexing is 29% (4 Oct data, not re-read). If no: it ships noindex (`HELD_INDUSTRIES`), off the sitemaps, menus and `llms.txt`, usable by direct link, and opens at 80% |
| D70 | A place-free title and H1 ("Digital Marketing Agency for Logistics Companies"), an exception to PRACTICES §2.1's "[industry] marketing agency kerala" pattern, written into §2.1 with the evidence? | **Yes** | every Kerala-, India-, Dubai- and UAE-named logistics agency phrase has no data; the fallback "Logistics Marketing Agency in Kerala" (36, renders 49) has no data and tells UAE buyers the page isn't for them |
| D71 | File Tagus Global's brand study under logistics (its label "Logistics, facilities & travel group" kept) and tag ZAJEL's AI film with logistics? | **Yes** | the page's work section shows three pieces; the day-90 count has two distinct subjects; nothing is claimed beyond what each page prints (Tagus's applications stay mockups) |
| D72 | At day 90 after Google indexes the page, with no third logistics proof subject, the page goes noindex (kept live for outreach) unless Search Console shows 20+ impressions in 28 days on the logistics query group for it, which buys one logged 90-day extension? | **Yes** | PRACTICES §2.4's "≥3 by day 90", applied honestly; the same extension buyer pages get |
| D73 | The home page's industry grid keeps its 12 tiles (its xl grid is a 5 × 4 frame with the heading and the quote block); logistics is reached from the menus, `/industries`, the service and market pages and the posts. Revisit with push 24b's D53k? | **Yes** | a 13th tile breaks the home grid at every width; the `/industries` mosaic gets the 13th tile (K27) |

### 6.2 Things only you can do (G29a to G29k)

| ID | Question | Default | Unlocks |
|---|---|---|---|
| G29a | Any other logistics clients, past or present: courier, cargo, freight forwarding, customs brokerage, shipping, transport or trucking, warehousing or 3PL, movers, e-commerce delivery? Name, city and country, the work, the year, and whether we may name them, describe the work and show figures | ZAJEL is the only one; the page says plainly where we have no published work | the day-90 third proof (D72); a buyer block's proof; any buyer page (two client case studies per buyer) |
| G29b | UAE-to-Kerala door-to-door cargo or Gulf parcel firms we have worked with or pitched, in Kerala or the UAE | none claimed | proof for the vertical's best-fit buyer; outreach targets |
| G29c | Send ask 12 to ZAJEL now (CONSENT-REGISTER §5, ZAJEL version), with one added line, "and on our pages about logistics marketing": written OK on the scope and screens, a footer credit on zajel.com ("Website by Marketlube", linking the case study) and a Clutch review | published on your approval (`founder`); no credit, no review | the `.ae` day-60 gate (D48); Clutch's transportation lists (first on Bing for 5 of 7 UAE logistics marketing reads); the most relevant link the vertical can get; protection against another vendor's claim (DXB Apps shows ZAJEL's logo under its own "UAE Government Projects") |
| G29d | ZAJEL figures with ZAJEL's OK: zajel.com's Search Console or analytics since launch (clicks, quote requests, bookings), the portal's use, the app since our redesign | none; only ZAJEL's dated public counts, labelled as ZAJEL's | the first logistics results anywhere on the site; the page's conversion |
| G29e | D15e and D15f together: is ZAJEL's new green identity ours, and which ZAJEL creatives may we show (social posts, site imagery, a company profile, brochures)? | not claimed; none shown | real logistics brand proof for your "design and creative" phrase; LG2's example; the parked branding post |
| G29f | On zajel.com, did our team connect tracking, the rate calculator and booking to ZAJEL's systems? | the features are described, the integration never claimed as ours | an integrations line on the page and the software page |
| G29g | D14, again and first: who deploys zajel.com's fixes? The canonical, robots.txt and 26 sitemap URLs still say localhost, www serves a duplicate, plain http doesn't answer and zajel.ae's certificate fails (our reads, 9 Oct 2026, 14:20 to 14:54 IST) | we fix the code and send ZAJEL's IT the site-address setting, the redirect list and the server rules (`docs/prompts/zajel-site-fixes-2026-10-07.md`) | W7, the re-shoot (N23), zajel.com as lead web proof, ZAJEL's own Search Console data (G29d), P04 and P05 |
| G29h | Tagus Global: did any freight and logistics application go into production (trucks, containers, uniforms, cartons)? Photos? | mockups, said so | a stronger brand section and LG2's example |
| G29i | Drillshore: may a page print the driver-hiring campaigns' own figures (a new CONSENT-REGISTER §10 row, word for word, first)? | drivers named among the roles, no driver figures | a hiring-ads FAQ with numbers for transport firms; the parked driver-hiring post |
| G29j | Any logistics enquiries in the lead register or your network today (couriers, forwarders, cargo firms)? | none known | a check on §2.4's conversion assumptions; outreach targets for the page |
| G29k | Run the Cowork logistics prompt (N37, about 45 minutes): 12 signed-out Google reads (six searches from Dubai, six from Kozhikode) and Keyword Planner round 2 (43 phrases, same six locations) | not run; the page ships on Bing's evidence, and R1 to R4 apply when the read lands | R1 to R5 and P1 to P8 (§2.5) |

---

## 7. Off-site: where a listing or an article is realistic

| Where | Why it matters (dated evidence) | Realistic action | Rule check |
|---|---|---|---|
| Clutch (profile exists, 0 reviews) | Clutch's transportation-industry lists were #1 on 5 of 7 UAE logistics marketing reads and 4 of 6 India ones (Bing, 9 Oct) | add "Logistics & Transportation" to the industry focus; a ZAJEL portfolio item (scope as published); ZAJEL's review via ask 12 (G29c) | D4 and G5 open the profile edits; reviews: neutral asks only (PRACTICES §6.2) |
| GoodFirms, TechBehemoths, Sortlist, DesignRush (D4's list) | GoodFirms' transportation list ranks on two place-free reads | the logistics industry tag and the ZAJEL portfolio item when each profile is created | D4 |
| Dribbble and Behance | galleries hold 6 of 10 places for "logistics website design" (99designs, Dribbble, Webflow) | one zajel.com project on each, after the re-shoot (N23), captioned with the scope as published | design galleries are allowed (PRACTICES §7); ZAJEL's written OK first is better (G29c) |
| zajel.com footer credit | the vertical's most relevant link | "Website by Marketlube", linking the case study (G29c) | never contractual; brand anchor; nofollow accepted |
| Logistics trade press (Logistics Middle East, Cargo Insights, Air Cargo Week; in India, Cargo Talk) | none measured | pitch the 41-site study as a data story once W7 publishes it ("What 41 UAE logistics websites show"), with the method box | never pay for a followed link; a sponsored link is `rel="sponsored"` and logged (PRACTICES §7). Acceptance not verified |
| NAFL (UAE freight association) | members' badges on 6 of 41 sites; its Open Majlis drew Dubai Customs | events and the member directory (behind a login) as outreach, not links; associate membership only if a non-UAE service firm may join and NAFL publishes a linking page | ordinary membership needs a UAE licence and AED 300,000 paid-up capital (NAFL, read 9 Oct): not eligible. Associate eligibility not verified |
| Trade shows: FLOW (Dubai Exhibition Centre, 4 to 5 Nov 2026), Global Logistics Forum (Riyadh, 29 Nov to 1 Dec 2026), Breakbulk Middle East (DWTC, 2 to 3 Feb 2027) | where forwarders and couriers meet | visits for outreach, with the page and the ZAJEL study as the follow-up links | dates as listed on 9 Oct; re-read before booking |
| CargoLinked (1,216 Dubai listings, freight requests) | a marketplace for logistics firms, not their suppliers | none: we are not a logistics firm | |
| Google Business Profile | | add a service "Websites and apps for logistics companies" in the next staged edit (G6) | services have no link field; one staged session (PRACTICES §6.1) |

---

## 8. Measurement

### 8.1 Rank-tracker rows (`docs/launch/rank-tracker.csv`, appended; exact CSV in §10.8)

K154 to K161: the page's wordings from Kozhikode and Dubai (the Dubai rows are place-free reads, not Dubai service intents, so rule 4 doesn't bar them). K162 to K164: LG1. K165 and K166: W7. K167 and K168: the app and software FAQs (watch rows). K169 and K170: the founder's two place-free phrases, group `founder`, "tracked to show". His two UAE-named phrases are not tracked on .in (rule 4; no data). P04 and P05: zajel.com's own rankings from Dubai, started after O1, never published without ZAJEL's OK. 19 rows. Until D41 buys a tracker, Cowork reads them once a month (Google stops it after 20 to 40 searches, so the logistics rows go in their own session).

### 8.2 Search Console (Performance; Custom regex)

- **Query group "logistics":** `logistic|courier|cargo|freight|forward(er|ing)|3pl|shipping|warehous|delivery app|transport compan|moving compan|customs`. Read with the page filter `/industries/logistics`, then `/blog/logistics-marketing-strategy`, then `/blog/logistics-website-design`, and with Country = India, UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait.
- **The same group** on `/services/app-development` and `/services/custom-software-development`, for the FAQs' share of the 100 to 1K heads.
- **URL Inspection** of `/industries/logistics` and `/case-studies/zajel` on deploy day, with indexing requested; in Bing Webmaster Tools, the URL submission of both.

### 8.3 Dated checks (N40)

| When | Check | Threshold and action |
|---|---|---|
| Before push 26 freezes copy | N37's Google read (G29k) | R1 to R5 (§2.5) |
| Deploy day | live checks (§10.10); IndexNow; Bing submission; URL Inspection | |
| Day 28 after Google indexes the page | S1 | §2.5 |
| 1 Dec 2026 (D48, D67 reviews) | S3's UAE read; D69 reviewed with D67 | §2.5 |
| Day 90 | S2 and D72 | noindex or a logged extension |
| Quarterly | LG1 and W7 refreshed as guides (re-read zajel.com, the 41 sites, sources) | |

---

## 9. Sequencing after push 25, file rules and effort

### 9.1 Order

| Step | What | When | Depends on |
|---|---|---|---|
| 0 (now, no code of ours) | zajel.com's fixes deployed by ZAJEL's IT (G29g, D14, O1); ask 12 sent (G29c); the Cowork run (G29k, N37) | this week | you |
| Push 25 merges | the IT release, as planned; its TASKS rows name its outline release "push 27", not "push 26" (§9.4) | as scheduled | IT review |
| **Push 26, cut and build** | everything in §10: the page, LG1 (dated), the FAQs, the tags and lists, C23's fix, the lints, the registers | about 4 to 5 working days after push 25 merges | push 25 merged (it owns `case-studies.ts`, `locations.ts`, `services.ts` and `prices.ts` until then) |
| **Push 26, deploy** | the page goes live in the first week the URL budget has a slot after IT's queue (D68): the week of 9 Nov at the latest under a 2-URL budget, the week of 2 Nov if D69's FLOW option is taken | per the budget | D69 |
| LG1 publishes | its `date`, inside the budget | the page's week or the next | |
| Push 26b (W7) | W7 written and published; the page's W7 links become live by themselves on its day | after O1 is live and re-read and N23's re-shoot | O1 |
| Month 2 | LG2 (N38); off-site items (N39) | from the week of 30 Nov, inside the budget | LG1's 28 days |
| Day 28, 1 Dec, day 90 | N40's checks | | |

### 9.2 Cut and branch

Cut `content/logistics` from `redesign/midnight` **after push 25 merges**, in a worktree (`.claude/worktrees/logistics-26`), never in the repo root. If push 24b has merged first, build on it; if not, the second of the two to merge rebases (both touch `scripts/seo-lint.mjs` in separate blocks, and `services.ts` in separate fields). The release deploys with `deploy-git.sh` (one clean snapshot; never push `redesign/midnight` to GitHub: K13).

### 9.3 File rules (push 26 owns these until it merges)

`src/content/industries/logistics.ts` (new), `src/content/industries.ts`, `src/content/types.ts` (`IndustrySlug`, `IndustrySection`, `Industry.sections`), `src/app/industries/_components/QuestionSections.tsx` (new), `BuyerSections.tsx` (export `ReadNext` only), `src/app/industries/[slug]/page.tsx`, `industry-meta.ts`, `industry-look.ts`, `src/app/industries/page.tsx`, `src/app/work/page.tsx` (`INDUSTRY_ORDER`), `src/app/work/_components/project-meta.ts` (`INDUSTRY_FALLBACK`), `src/components/og/pageCard.tsx` (`INDUSTRY_WORD`), `src/components/home/IndustriesProof.tsx` (the 12-tile filter), `src/lib/gates.ts` (`HELD_INDUSTRIES` only), `src/components/case-studies/CaseCredits.tsx`, `src/components/brand-studies/BrandCredits.tsx`, `src/components/ai-videos/AiVideoTile.tsx` (the industry link only when its page is indexable), `src/content/case-studies.ts` (ZAJEL's `industry` only), `src/content/brand-studies.ts` (Tagus's `industry` only), `src/content/ai-videos.ts` (the ZAJEL film's `industry` only), `src/content/locations.ts` (the Dubai and GCC `industries` lists only), `src/content/services.ts` (`relatedIndustries` of seven entries, one FAQ each on the app and software entries), `src/content/reading.ts` (`industries.logistics`), `src/content/blog/logistics-marketing-strategy.md` (new), `src/content/blog/uae-e-invoicing.md` (one line, `updated`, changelog), `scripts/seo-lint.mjs` (`H2_FAMILIES`, the logistics pairs), `scripts/lib/buyer-lint.mjs` (family nouns), `scripts/lib/it-lint.mjs` (`pricePagePath`), `scripts/segments.test.mjs`, `scripts/routes.json`, `scripts/mobile-audit.mjs` (the page list), `src/components/layout/nav-preview-colors.json` (regenerated by its script, if it changes); docs: `docs/research/logistics-2026-10-09/` (new), CONSENT-REGISTER, SEO-KEYWORDS, SEO-PRACTICES §2.1, SEO-BLOG-PLAN, `launch/rank-tracker.csv`, `launch/scorecard.md`, TASKS, `docs/prompts/cowork-logistics-google-planner-2026-10.md` (new).

### 9.4 The push number

TASKS T20 (9 Oct, 13:10) already calls the logistics release push 26; the IT plan's §10.1 and §17.14 call its next IT release "push 26" too (TASKS N30, written by push 25). Rename the IT one **push 27**: in push 25's TASKS rows if it hasn't merged when this plan is read (tell its reviewer), else in push 26's TASKS edit. Push 27 waits for push 24b's first cut, as the IT plan says, and rebases on push 26 (both touch `scripts/seo-lint.mjs`).

### 9.5 Effort (one build lead on the 8 GB Mac, the IT plan's measured model: about half a day a post, 1 to 1.5 days of build and checks a release)

| Work | Working days |
|---|---|
| Docs-only commit first (this plan and the research into `docs/research/logistics-2026-10-09/`) | 0.25 |
| Types, `QuestionSections`, the page wiring, `HELD_INDUSTRIES`, the credits guard | 0.75 |
| The 13th industry's plumbing (look, neighbours, mosaic, work order, fallback name, OG word, home-grid filter) | 0.25 |
| The page's content (§10.3 as written; facts re-read; prices from `prices.ts`) | 0.5 |
| LG1: re-reads, 1,800 to 2,300 words, fact-check | 1 |
| FAQs, related industries, lists, tags, C23's fix | 0.25 |
| Lints and tests | 0.5 |
| Registers and docs | 0.5 |
| Snapshot build, lint, muted browser checks, deploy, live audit, IndexNow and Bing | 0.75 to 1 |
| **Total** | **about 4.75 to 5** (about 2 elapsed days with agents in parallel; heavy jobs at most two at once, through `scripts/agent-tools/heavy`) |
| Founder | about 1 hour: D69 to D73, G29a and G29b, ask 12 (G29c), G29g; the Cowork run, about 45 minutes |

---

## 10. Push 26, build-ready

### 10.0 Scope, order, house rules

- **What it is:** the logistics release: one new indexable page (`/industries/logistics`), one new post (LG1, scheduled), two FAQs on IT pages, the 13th industry's plumbing, the proof tags, C23's correction, two lint extensions, the registers. 2 new URLs.
- **Before starting, read on the day** and use the new figure with its date wherever one moved: zajel.com (still localhost? then nothing on the page calls it built for search); the Air Cargo Week article (Freightos, 27 Mar 2018); the FreightWaves and Logixboard PDF; ICP's AEO page; NAFL's membership page; dubai.ae's eSupply page; the Dubai Media Office release of 17 May 2026; push 25's merged `prices.ts` (the copy builds from it, so a changed price changes the page by itself); the Ministry's Decision 243 PDF (C23); Google Trends for the LG1 comparisons (the 9 Oct read's window ends October 2025). If N37 has landed, apply R1 to R4 first.
- **House rules in every string:** no em dashes or spaced en dashes (write "4 to 8 weeks"); no "best", "top" or "#1" in a title or H1; growth partner, never studio; ZAJEL's scope "as our team reports"; ZAJEL's counts labelled ZAJEL's with their date; Tagus's applications "shown as mockups"; Drillshore named for its own placement drives, never a logistics client, never a driver count; **never a ZAJEL preview address** (no `vercel.app` anywhere in the built HTML of the page or LG1); Panashi never on a logistics page (D63); no Arabic claims (ZAJEL's site is English today).

### 10.1 Files

| File | Change |
|---|---|
| `docs/research/logistics-2026-10-09/` | **new, first commit (docs only):** `plan.md`, `demand.md`, `serp.md`, `buyers.md`, `fit.md`, `clusters.csv`, `cluster-summary.csv`, `serp.csv`, `fit/`, `plan-tools/`, `tools/*.py`, `buyers-tools/`, `buyers-raw/site-features.csv`, `buyer-serp.csv`, `mof-243.txt`, `logixboard-fw-2024.txt`, `data/*.csv` (about 6 MB in all). Not the HTML captures (`pages/`, `siblings/`, `raw-ddg/`, `raw/`, `buyers-raw/sites/`, `buyers-raw/serp/`: about 115 MB) |
| `src/content/types.ts` | `IndustrySlug` += `"logistics"`; new `IndustrySection`; `Industry.sections?` (§10.2) |
| `src/content/industries/logistics.ts` | **new** (§10.3) |
| `src/content/industries.ts` | `import { logistics } from "@/content/industries/logistics";` and `export const industries: Industry[] = [...industriesPart1, ...industriesPart2, logistics];`; the header comment: "13 vertical landing pages" |
| `src/app/industries/_components/QuestionSections.tsx` | **new** (§10.2) |
| `src/app/industries/_components/BuyerSections.tsx` | `export function ReadNext` (unchanged body) |
| `src/app/industries/[slug]/page.tsx` | render `<QuestionSections>` after `<SolutionGrid>`; `INDUSTRY_PERSON` += `logistics: "althameem-ali"`; the header comment's section list |
| `src/app/industries/_components/industry-meta.ts` | `NEIGHBOURS` += `logistics: ["retail-ecommerce", "fmcg-food-brands"]`; `BRAND_MODIFIER` += `Logistics: "logistics and courier"` |
| `src/app/industries/_components/industry-look.ts` | `LOOKS.logistics` (§10.2) |
| `src/app/industries/page.tsx` | the mosaic's fourth row becomes four tiles (§10.2); the comment |
| `src/app/work/page.tsx` | `INDUSTRY_ORDER` += `"logistics"` (last) |
| `src/app/work/_components/project-meta.ts` | `INDUSTRY_FALLBACK` += `logistics: "Logistics"` |
| `src/components/og/pageCard.tsx` | `INDUSTRY_WORD` += `logistics: "freight"` |
| `src/components/home/IndustriesProof.tsx` | `const list = ordered(industries).filter((i) => ORDER.includes(i.slug));` with a comment: "the xl grid is a 5 × 4 frame for twelve tiles; logistics is reached from the menus and /industries (D73)" |
| `src/lib/gates.ts` | `export const HELD_INDUSTRIES: readonly IndustrySlug[] = [];` (comment: "an industry held noindex by decision, D69's 'no' or D72's day-90 exit; its page stays live by direct link"); `industryIndexable` returns false for a held slug |
| `src/components/case-studies/CaseCredits.tsx`, `src/components/brand-studies/BrandCredits.tsx`, `src/components/ai-videos/AiVideoTile.tsx` | link the industry only when `industryIndexable(slug)`; otherwise its label as plain text (a held page is never linked from site-wide credits) |
| `src/content/case-studies.ts` | ZAJEL: `industry: { label: "Logistics & courier", slug: "logistics" },` (no `modified` change: no content change) |
| `src/content/brand-studies.ts` | Tagus Global: `industry: { label: "Logistics, facilities & travel group", slug: "logistics" },` (D71) |
| `src/content/ai-videos.ts` | the "every-city-has-its-rhythm" entry gains `industry: "logistics",` (D71); re-check `/ai-videos` from 768 to 3440 px per the file's own comment |
| `src/content/locations.ts` | Dubai: `industries: ["restaurants-cafes", "fashion-textiles", "logistics"],` with the comment's list of named UAE projects gaining "ZAJEL (logistics)"; GCC: `"logistics"` appended to its `industries` |
| `src/content/services.ts` | `relatedIndustries` += `"logistics"` on `web-development`, `custom-software-development`, `ui-ux-design`, `app-development`, `it-support`, `ai-video-production`, `branding`; one FAQ each on `app-development` and `custom-software-development` (§10.4) |
| `src/content/reading.ts` | `industries.logistics` (§10.4) |
| `src/content/blog/logistics-marketing-strategy.md` | **new** (§10.5) |
| `src/content/blog/uae-e-invoicing.md` | §10.4 |
| `scripts/routes.json` | += `"/industries/logistics"`, `"/blog/logistics-marketing-strategy"`, `"/blog/logistics-website-design"` (planned), `"/blog/logistics-company-profile"` (planned) |
| `scripts/seo-lint.mjs`, `scripts/lib/buyer-lint.mjs`, `scripts/lib/it-lint.mjs`, `scripts/segments.test.mjs` | §10.6 |
| `scripts/mobile-audit.mjs` | `/industries/logistics` in its page list, with the education page's allowance |
| `src/components/layout/nav-preview-colors.json` | re-run `scripts/agent-tools/nav-preview-colors.mjs` (the menu's logistics slides); commit only if it changes |
| docs | §10.7 to §10.9; `docs/prompts/cowork-logistics-google-planner-2026-10.md` (§10.11) |

### 10.2 Types and code

```ts
// src/content/types.ts
export type IndustrySlug =
  | "real-estate" | "healthcare" | "education" | "restaurants-cafes" | "hotels-tourism" | "retail-ecommerce"
  | "jewellery" | "construction-interiors" | "automotive" | "fashion-textiles" | "fmcg-food-brands" | "beauty-wellness"
  | "logistics";

/**
 * A question section on an industry page (push 26, logistics first): one buyer-question H2 with the facts
 * that answer it, drawn by <QuestionSections> after "What we do about it.". Content H2s: the h2-family lint
 * counts them. Facts only as their pages and the consent register publish them, each with its label.
 */
export interface IndustrySection {
  /** The anchor, unique on the page ("websites" → #websites) */
  id: string;
  /** A content H2, phrased as the buyer's question */
  h2: string;
  paragraphs: string[];
  /** In-paragraph links: each `text` links its first occurrence in the first paragraph that holds it */
  links?: InlineLink[];
  /** "Read next": a short link list (a post that isn't public yet shows as plain text) */
  readNext?: { label: string; href: string }[];
}

// in interface Industry, after buyerSections:
  /** Question sections (push 26): rendered after the solutions, before the buyer blocks */
  sections?: IndustrySection[];
```

`src/app/industries/_components/QuestionSections.tsx` (new), modelled on `BuyerSections`' `Row`:

```tsx
/**
 * An industry page's question sections (push 26; logistics first): one row per buyer question, its H2 as the
 * row's heading. Phones (below md): each row folds into a Disclosure row with the H2 as its summary, every word
 * kept in the HTML (MOBILE-DESIGN-PLAN §3.3: each section ≤ 1.3 screens; fold, never delete). md up: open.
 * An address that names a row (#seo) opens it, as on the buyer blocks. The wrapper carries
 * data-lint-question-sections (the overlap check reads it).
 */
import { Disclosure } from "@/components/ui/Disclosure";
import { MultiLinkedText } from "@/components/ui/LinkedText";
import { OpenOnHash } from "@/components/ui/OpenOnHash";
import { ReadNext } from "@/app/industries/_components/BuyerSections";
import { linksByParagraph } from "@/lib/linked-text";
import { openOnHashScript } from "@/lib/open-on-hash";
import type { IndustrySection } from "@/content/types";
import { cn } from "@/lib/cn";

const ANCHOR = "scroll-mt-[calc(var(--nav-h)+1rem)]";
const SECTION_ID = "buyer-questions";

export function QuestionSections({ sections }: { sections: IndustrySection[] }) {
  if (!sections.length) return null;
  return (
    <>
      <section id={SECTION_ID} data-lint-question-sections="" className={cn("container-x section-y", ANCHOR)}>
        <p className="text-[0.8125rem] font-medium text-fg-3">The questions buyers ask us</p>
        <div className="mt-4 border-t border-line">
          {sections.map((s) => {
            const links = linksByParagraph(s.paragraphs, s.links);
            return (
              <article key={s.id} id={s.id} className={ANCHOR}>
                <Disclosure
                  summary={<span className="block md:max-w-[20ch]">{s.h2}</span>}
                  headingAs="h2"
                  openFrom="md"
                  className="md:grid md:gap-5 md:py-12 lg:grid-cols-[minmax(0,calc(33.333%-1.6667rem))_minmax(0,1fr)] lg:gap-10"
                  summaryClassName="text-h4 font-semibold md:min-h-0 md:items-start md:py-0 md:text-[clamp(1.375rem,1.15rem+0.9vw,1.875rem)] md:leading-[1.1] md:tracking-[-0.03em]"
                  contentClassName="flex flex-col gap-5 pb-7 pt-1 md:pb-0 md:pt-0"
                >
                  {s.paragraphs.map((p, i) => (
                    <p key={i} className={cn("max-w-[66ch] leading-relaxed", i === 0 ? "text-[1.0625rem] text-fg" : "text-fg-2")}>
                      <MultiLinkedText text={p} links={links[i]} />
                    </p>
                  ))}
                  {s.readNext && s.readNext.length > 0 && (
                    <div className="mt-1">
                      <p className="text-[0.8125rem] font-medium text-fg-3">Read next</p>
                      <ul className="mt-1 flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-6">
                        {s.readNext.map((r) => (
                          <li key={r.label}>
                            <ReadNext href={r.href} label={r.label} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Disclosure>
              </article>
            );
          })}
        </div>
      </section>
      <script dangerouslySetInnerHTML={{ __html: openOnHashScript(SECTION_ID) }} />
      <OpenOnHash scope={SECTION_ID} />
    </>
  );
}
```

In `src/app/industries/[slug]/page.tsx`, right after the `<SolutionGrid … />` element (the solutions block, comment 3):

```tsx
{/* 3a: buyer questions, one H2 each (push 26: logistics) */}
{industry.sections && <QuestionSections sections={industry.sections} />}
```

(the buyer blocks' comment becomes "3b"). The page's own `<h2>`s then read: the template's, the five questions, the buyer blocks' H2.

`src/lib/gates.ts`:

```ts
/** Industries held noindex by a recorded decision (D69's "no", D72's day-90 exit): their pages stay live by direct link */
export const HELD_INDUSTRIES: readonly IndustrySlug[] = [];

export function industryIndexable(slug: IndustrySlug): boolean {
  if (HELD_INDUSTRIES.includes(slug)) return false;
  return realIndustryProjects(slug).length >= INDUSTRY_MIN_REAL || industryStudies(slug) >= 1;
}
```

If a slug is ever held, `scripts/validate-posts.mjs`'s `GATED` set gains its path in the same change (LG1's first money link then points at `/services/web-development` instead).

`src/app/industries/_components/industry-look.ts`:

```ts
  logistics: {
    // violet, unused by the other twelve; ink on it measures 5.59:1 (AA). The tile shows ZAJEL's site, our build
    bg: "#8b74ff",
    fg: INK,
    tile: "picture",
    picture: shot(
      "/case-studies/zajel/zajel-site-customs-1440.webp",
      "Customs clearance page of the ZAJEL website we designed and built: Every Border, Every Document, Handled, with a Get a Clearance Quote button",
      "ZAJEL",
      "35% 40%",
    ),
  },
```

`src/app/industries/page.tsx`, the mosaic (row 4 becomes four tiles, so the colour blocks still never touch: beauty moves under retail, a picture):

```ts
/**
 * lg mosaic: 12 columns, four rows, spans chosen so the colour blocks
 * (healthcare, jewellery, fashion, beauty) never touch each other:
 *   re 5 · hc 3 · ed 4 / rc 4 · ht 5 · jw 3 / rt 4 · ft 3 · ci 5 / bw 3 · au 3 · fm 3 · lg 3
 * Phones (two columns): logistics, the 13th, spans both (push 26, K27).
 */
  { slug: "beauty-wellness", span: "lg:col-span-3" },
  { slug: "automotive", span: "lg:col-span-3" },
  { slug: "fmcg-food-brands", span: "lg:col-span-3" },
  { slug: "logistics", span: "col-span-2 lg:col-span-3" },
```

(replacing the last three rows of `LAYOUT`; check that the tile names fit a span-3 tile at 1024 and 1440 px, as "Beauty & Wellness" already does).

### 10.3 `src/content/industries/logistics.ts` (exact copy)

```ts
/**
 * Logistics (push 26; docs/research/logistics-2026-10-09/plan.md §10.3): the 13th industry page,
 * /industries/logistics. Title and H1 place-free (D70): every Kerala-, India-, Dubai- and UAE-named
 * logistics agency phrase showed no data in Google's Keyword Planner in all six markets measured on
 * 9 Oct 2026; the place-free wordings showed 10 to 100 searches a month each in India and the UAE.
 * Proof only as published, with its labels (CONSENT-REGISTER §1 ZAJEL, §3 Tagus Global, §1 and §10
 * Drillshore): ZAJEL's scope is reported by our team and its counts are ZAJEL's, dated; Tagus's
 * applications are mockups; Drillshore is named for its own placement drives, no figures. One home per
 * proof: the portal's is the software page, the app's the app page, the story the case study; this page
 * names each once and links it. Prices build from src/content/prices.ts (the price lint reads this page).
 * Bing reads are labelled as Bing's; every outside figure carries its source and date. No preview address.
 */
import type { Industry } from "@/content/types";
import type { PriceId } from "@/content/prices";
import { getPrice, TAX_LINE } from "@/content/prices";
import { fromLine } from "@/lib/price";

/** A build's timeline as the price list states it ("4 to 8 weeks", "about 12 weeks") */
const t = (id: PriceId) => getPrice(id).timeline;

export const logistics: Industry = {
  slug: "logistics",
  name: "Logistics",
  icon: "Truck",
  short: "Websites, portals, apps and marketing for couriers, forwarders and cargo firms.",
  keyword: "digital marketing agency for logistics companies",
  // 48 characters: rendered on its own (with " | Marketlube" it would be 61)
  title: "Digital Marketing Agency for Logistics Companies",
  metaDescription:
    "Digital marketing agency for logistics companies: websites, customer portals, apps and SEO, from the team that designed ZAJEL's customs portal. See the work.",
  h1: "Digital marketing agency for logistics companies",
  tagline: "Logistics.",
  summary:
    "Marketlube is a logistics marketing agency and growth partner, founded in Calicut, Kerala, in 2022, that builds websites, customer portals, apps, search, creative and campaigns for couriers, freight forwarders and cargo companies in the UAE, the wider Gulf and India. For ZAJEL, a Dubai courier since 2008, we designed the portal its clients use for customs documents with Dubai Customs and the ZAJEL app, supporting both builds, and designed and built its new website at zajel.com, as our team reports the work. We work UAE hours from Calicut, 90 minutes ahead of Dubai, and have no office in the UAE.",
  challenges: [
    {
      title: "Your customers search lanes, not your name",
      body: "People shipping from the Gulf type the route and the price: door to door cargo from Dubai to India, cargo to Kerala, a rate per kilo. On Bing's UAE results for “door to door cargo from dubai to india” on 9 Oct 2026, all ten places were cargo companies' own lane pages; for “logistics company in dubai”, nine were directories and lists. A site with one page per lane and service gets found. A site with one Services page leaves the search to the directories.",
      link: { text: "one page per lane and service", href: "/blog/logistics-website-design" },
    },
    {
      title: "Quote requests that wait for days",
      body: "A shipper asks several forwarders for a price and books whoever answers well first. In Freightos' 2018 mystery-shopper test, forwarders that quoted by hand took 57 hours on average, and 72% failed to quote at all. Of the 41 UAE logistics home pages we checked on 9 Oct 2026, 32 ask for a quote and 3 promise an instant one.",
      link: { text: "Freightos' 2018 mystery-shopper test", href: "https://aircargoweek.com/freight-forwarders-failing-meet-customer-expectations/" },
    },
    {
      title: "Tracking decides who keeps the account",
      body: "In a 2024 FreightWaves and Logixboard survey, mostly of US shippers, 80% called an online tracking portal important when choosing a provider, and 52% had stopped working with a provider over its tracking and visibility tools. Only 6 of the 41 UAE home pages we checked link a customer login.",
      link: { text: "a 2024 FreightWaves and Logixboard survey", href: "https://freightwaves.com/wp-content/uploads/2024/07/25/Logixboard-Changing-the-Freight-Forwarding-Landscape-WP.pdf" },
    },
    {
      title: "Credentials hidden in a logo strip",
      body: "NAFL membership, IATA cargo accreditation and the UAE's Authorised Economic Operator status each take years and paperwork: AEO alone asks for three years of customs compliance. Yet only 13 of the 41 home pages we checked show any membership or certification, and none mentions AEO. A buyer comparing three forwarders can't credit what they can't see, with its number and its date.",
      link: { text: "Authorised Economic Operator", href: "https://icp.gov.ae/en/economic-operator/" },
    },
  ],
  solutions: [
    { title: "A site built around track, quote and book", body: "AWB tracking on the first screen, a quote form that asks what a price needs (route, mode, weight or volume, commodity and dates), a page for every service and lane worth selling, and WhatsApp and the phone a thumb away.", service: "web-development" },
    { title: "Customer portals for documents and shipments", body: "Accounts sign in to book, upload documents, follow their shipments and download invoices, with your own systems behind the portal wherever they offer an API.", service: "custom-software-development" },
    { title: "Apps for senders and riders", body: "A customer app for booking, tracking and delivery changes, and a rider or driver app on the same back end, with an admin dashboard for the office.", service: "app-development" },
    { title: "Search for services, lanes and Arabic", body: "Titles, facts and FAQs for each service and lane page, complete directory profiles where directories hold the first page, and Arabic pages scoped with a native writer where your lanes need them.", service: "seo" },
    { title: "Company profiles, livery and creatives", body: "A company profile that answers what RFQs and tender portals ask for, and one look across trucks, containers, uniforms, the app and social.", service: "branding" },
    { title: "Campaigns that bring quote requests", body: "Google Ads on quote searches, LinkedIn for the people who buy freight and Click-to-WhatsApp ads for cargo senders, with every request traced to the campaign that started it.", service: "performance-marketing" },
  ],
  sections: [
    {
      id: "websites",
      h2: "What should a logistics website do in its first screen?",
      paragraphs: [
        "Answer what people come to do: track a shipment, get a price and send one. As a web design agency for logistics companies, we start there. On ZAJEL's new site, which we designed and built, AWB tracking is the first thing on the home screen, every service from same-day delivery to customs clearance and sea freight has a page of its own, and a bar along the bottom of a phone keeps rates, tracking, sending, business and branches one tap away.",
        "Most of the market isn't there yet. Of 41 UAE logistics home pages that ranked on Bing for 12 shipper searches (our check, 9 Oct 2026), 38 show a phone number, 31 link WhatsApp, 26 offer tracking, 20 link at least one lane page and 12 have an Arabic version.",
        `Business websites start ${fromLine("web-site")}, and a Next.js site with a CMS ${fromLine("web-nextjs")}, ${TAX_LINE}.`,
      ],
      links: [
        { text: "ZAJEL's new site", href: "/case-studies/zajel" },
        { text: "Business websites", href: "/services/web-development" },
      ],
      readNext: [
        { label: "Logistics website design: our guide", href: "/blog/logistics-website-design" },
        { label: "Website packages and prices", href: "/pricing" },
      ],
    },
    {
      id: "portals-and-apps",
      h2: "When does a courier need a customer portal or an app?",
      paragraphs: [
        "When customers ship often enough to want their own login. A portal suits business accounts that book, upload documents and follow many shipments at once; an app suits senders who track on a phone and change a delivery on the way. ZAJEL's clients handle their customs documents with Dubai Customs in a portal we designed, and its senders book, track and redirect deliveries in an app we designed; we supported both builds, as our team reports.",
        `A customer portal with two user roles and one integration starts ${fromLine("sw-portal")} and takes ${t("sw-portal")}; a mobile app on Android and iOS with an admin dashboard starts ${fromLine("app")} and takes ${t("app")}, both ${TAX_LINE}. Our app cost guide prices a delivery app with a driver app and live tracking from the same effort model.`,
      ],
      links: [
        { text: "a portal we designed", href: "/services/custom-software-development" },
        { text: "an app we designed", href: "/services/app-development" },
        { text: "Our app cost guide", href: "/blog/app-development-cost-india" },
      ],
    },
    {
      id: "seo",
      h2: "How does SEO work for a logistics company?",
      paragraphs: [
        "SEO for logistics companies wins the searches that name a lane or a service, and leaves the generic ones to directories. On Bing's UAE results (9 Oct 2026), directories and lists such as Clutch, GoodFirms, CargoLinked and Yellow Pages held 53 of 99 places on nine generic searches like “freight forwarder in dubai”; company pages held all ten for a cargo lane, and 15 of 20 on two Arabic searches for shipping and customs clearance in Dubai. Google's results may differ, so we read them again before every plan.",
        "So we build a page for each service and lane with facts only it carries (transit times, documents, a price basis), keep your directory profiles complete, and add Arabic pages written with a native writer where your lanes are Arabic-speaking. We handle ZAJEL's SEO; its new site has only just gone live, so we claim no rankings for it yet.",
      ],
      links: [{ text: "a page for each service and lane", href: "/services/seo" }],
    },
    {
      id: "brand",
      h2: "Where do a company profile, livery and film come in?",
      paragraphs: [
        "When you bid, and when you're on the road. Logistics company branding has to hold on a trailer, a container, a uniform and an app screen at once, and tenders and RFQs ask for a current company profile: Dubai's eSupply portal registers suppliers for government tenders with a trade licence and compliance documents, and “logistics company profile design” shows 10 to 100 searches a month in each of the six markets we measured (Google Keyword Planner, 12 months to August 2026, read 9 Oct 2026). A good profile carries each licence and membership with its number and date, your lanes, your fleet and your systems.",
        "For Tagus Global, a Saudi group whose businesses include freight and logistics, we designed master brand guidelines with a lockup for each division and livery for trailers, box trucks and containers, shown as mockups. For ZAJEL we make the creatives and keep the brand consistent across the portal, the app and the site, and we made “Every city has its rhythm”, a 32-second brand film for ZAJEL, with AI and labelled as AI-made. Brand identities start around ₹60,000.",
      ],
      links: [
        { text: "Tagus Global", href: "/case-studies/branding/tagus-global" },
        { text: "Every city has its rhythm", href: "/ai-videos" },
        { text: "Brand identities", href: "/services/branding" },
      ],
    },
    {
      id: "new-business",
      h2: "How do logistics companies win new business online?",
      paragraphs: [
        "Marketing for logistics companies starts from how they already win work: referrals, networks, directories and quote requests, with search and ads catching the rest. In the 2024 FreightWaves and Logixboard survey, forwarders named winning new business their biggest challenge. What works: directory profiles with reviews, Google Ads on quote searches, LinkedIn for the people who buy freight, Click-to-WhatsApp ads for cargo senders, and a reply inside the hour. That is logistics lead generation as we run it, with every request traced to the campaign that brought it.",
        "Our logistics work so far is websites, portals, apps, search, film and creative. Our published lead campaigns are in other sectors, from Clarix Education's admissions to Drillshore Academy's placement drives.",
      ],
      links: [
        { text: "Click-to-WhatsApp ads", href: "/blog/click-to-whatsapp-ads-guide" },
        { text: "Clarix Education's admissions", href: "/case-studies/clarix" },
        { text: "Drillshore Academy's placement drives", href: "/case-studies/drillshore-academy" },
      ],
      readNext: [{ label: "Logistics marketing strategy: our guide", href: "/blog/logistics-marketing-strategy" }],
    },
  ],
  buyerSections: {
    label: "Who we work for",
    h2: "Which logistics companies do we work with?",
    lead: "Four kinds of logistics business, each sold differently: by the parcel, by the lane, by the kilo or by the contract. We say plainly where our published work is, and where it isn't yet.",
    blocks: [
      {
        id: "couriers",
        h3: "Couriers and express delivery",
        paragraphs: [
          "Senders want a price, tracking and a way to change the delivery; business accounts want a login and their invoices; and for a consumer courier the map listing is the shop window. ZAJEL's main Dubai listing had 60,965 Google reviews at 4.3 on 30 Sep 2026, the most of about 180 courier and delivery listings we checked in Dubai (ZAJEL's numbers, not results of our work).",
          "Our ZAJEL work runs from the customs portal and the app (designed, builds supported) and the website (designed and built) to a brand film made with AI, creatives, SEO and IT support, as our team reports the scope.",
        ],
        readNext: [
          { label: "ZAJEL case study", href: "/case-studies/zajel" },
          { label: "Apps for couriers", href: "/services/app-development" },
        ],
      },
      {
        id: "freight-and-customs",
        h3: "Freight forwarders and customs brokers",
        paragraphs: [
          "Freight forwarding marketing sells lanes and reliability to procurement teams, often through RFQs and annual tenders, so the site has to answer an RFQ before the call: lanes, modes, transit times, documents and credentials with their numbers. Customs brokers win on documents: on Bing's results for an Arabic search for customs clearance in Dubai (9 Oct 2026), Dubai Customs itself held two of the first three places.",
          "2026 added route updates to the brief: Dubai Customs' Green Corridor, which moved cargo landed at Omani and east-coast ports overland, handled nearly 100,000 declarations in April, up from 12,000 in March (Dubai Media Office, 17 May 2026). We haven't published work for a forwarder yet; the nearest is ZAJEL's own freight and customs clearance pages on zajel.com, and the customs portal we designed for its clients.",
        ],
        links: [
          { text: "Dubai Media Office, 17 May 2026", href: "https://www.mediaoffice.ae/en/news/2026/may/17-05/dubai-customs-green-corridor-secures-trade-flows-amid-sea-lane-disruptions" },
        ],
        readNext: [
          { label: "Customer portals", href: "/services/custom-software-development" },
          { label: "UAE e-invoicing: what software needs", href: "/blog/uae-e-invoicing" },
        ],
      },
      {
        id: "cargo",
        h3: "Door-to-door cargo companies",
        paragraphs: [
          "Expat senders search a lane and a price, then message on WhatsApp. On Bing's UAE results for “door to door cargo from dubai to india” (9 Oct 2026), all ten places were cargo companies' lane pages, one with its rate per kilo in the title, and Google's suggestions the same day offered lanes to India, Kerala, Pakistan, Sri Lanka and beyond, with “price per kg”. Lane pages with a price basis, a WhatsApp button, map reviews and ads timed to festival peaks do the work.",
          "We haven't published work for a cargo company yet.",
        ],
        readNext: [
          { label: "Click-to-WhatsApp ads", href: "/blog/click-to-whatsapp-ads-guide" },
          { label: "Reaching Gulf NRIs on Facebook and Instagram", href: "/blog/how-to-target-nris-facebook-ads" },
        ],
      },
      {
        id: "warehousing-and-transport",
        h3: "Warehousing, 3PL and transport",
        paragraphs: [
          "In 3PL marketing, contract buyers check capability before price: space and locations, free zones, certifications, systems and fleet. Tender packs and the company profile carry most of that, with case studies and credentials on the site. For hauliers, livery and driver hiring matter too.",
          "Tagus Global's brand guidelines show trailer, box-truck and container livery as mockups, and we run the Meta lead forms behind Drillshore Academy's own placement drives, which hire drivers among other roles. We haven't published work for a 3PL or a haulier yet.",
        ],
        readNext: [
          { label: "Tagus Global brand guidelines", href: "/case-studies/branding/tagus-global" },
          { label: "Drillshore Academy case study", href: "/case-studies/drillshore-academy" },
        ],
      },
    ],
  },
  playbook: [
    { title: "Map how your customers search", body: "Lanes, services and the questions buyers ask before a quote, read from Google's own tools for each market you sell in, plus what rival sites and directory profiles show." },
    { title: "Fix the quote path first", body: "Tracking, the quote form, WhatsApp and a stated reply time, measured from the first click to the quote you send." },
    { title: "Build the pages that win searches", body: "A page per service and lane with its own facts, credentials with their numbers and dates, and Arabic where the lane needs it." },
    { title: "Spend where quotes come from", body: "Google Ads, LinkedIn and WhatsApp campaigns judged by quote requests and booked shipments, not clicks." },
  ],
  benchmarks: [
    { value: "< 1 hour", label: "target first reply to a quote request in working hours" },
    { value: "1 tap", label: "from any page to tracking or a quote, on a phone" },
    { value: t("web-site"), label: "from signed scope to a new logistics website, live" },
  ],
  faqs: [
    {
      // a pitch answer: no FAQPage markup
      question: "Do you work with logistics companies in Dubai and the rest of the UAE?",
      answer: "Yes, from Calicut. ZAJEL, a Dubai courier, is our logistics client in the UAE. We have no office there: we work UAE hours, 90 minutes ahead of Dubai, and travel for kick-offs and shoots when a project needs it.",
      link: { text: "we work UAE hours", href: "/digital-marketing-agency-dubai" },
    },
    {
      question: "How long does a logistics website, portal or app take?",
      answer: `From a signed scope, a business website takes ${t("web-site")}, a Next.js site with a CMS ${t("web-nextjs")}, a customer portal with two user roles and one integration ${t("sw-portal")}, and a mobile app on Android and iOS ${t("app")}. Lane pages, an Arabic version and connections to your own systems add time, agreed in the written scope.`,
      informational: true,
    },
    {
      // our own prices: a pitch answer, no markup (IT plan §5, rule 4)
      question: "What does a website, portal or app cost with you?",
      answer: `Websites start ${fromLine("web-site")}, customer portals ${fromLine("sw-portal")} and mobile apps ${fromLine("app")}, all ${TAX_LINE}. Social media and SEO retainers usually start around ₹20,000 to ₹25,000 a month in India, or AED 3,500 in the Gulf. Ad spend, hosting and store fees are billed at cost, in your name, and you get a written quote before anything starts.`,
      link: { text: "Websites start", href: "/pricing" },
    },
    {
      question: "What should a freight forwarder's quote form ask?",
      answer: "What a price depends on: origin and destination, mode, the commodity and its HS code, weight and volume or container type, the Incoterm, the ready date and how often you ship. A form that asks these gets a quotable request the first time; one that asks only for a name and a message starts an email chain.",
      informational: true,
    },
    {
      question: "Do you build Arabic logistics websites?",
      answer: "We scope an Arabic version with a native Arabic writer before we quote, on pages of its own, never machine-translated. It matters by lane: of the 41 UAE logistics home pages we checked on 9 Oct 2026, 4 of the 33 firms ranking for English searches had an Arabic version, and all 10 ranking for two Arabic searches did. ZAJEL's new site is in English today.",
    },
    {
      question: "Can you connect tracking, rates and booking to our own system?",
      answer: "Yes, where your system has an API: the portal, app or site reads shipment status, rates and bookings from it instead of keeping a second copy. We scope each connection in writing before we quote.",
    },
  ],
  services: ["web-development", "custom-software-development", "app-development", "seo", "branding", "performance-marketing"],
  // not drawn today (industryLook draws the cover); a generic mock, never a client's name
  art: { type: "mock", variant: "phone", brand: "Logistics", mark: "L", palette: ["#0b0d12", "#8b74ff", "#f4efe6"], headline: "Track, quote, book." },
};
```

What the template wraps around it, for the record: the hero buttons "Get your logistics plan" and "See the work"; "Where logistics marketing leaks." with the lead "Four problems we plan around before a single rupee or dirham goes into media."; "What we do about it." with "Each fix maps to a service we run in-house in Calicut for logistics and courier brands in Kerala, across India and in the GCC."; "Four steps. No guesswork."; "Targets we plan against: Typical logistics planning goals, not guaranteed results"; "Logistics work." with ZAJEL's study, Tagus's book and the film, and "Meet Althameem Ali, co-founder"; "Reading for logistics teams."; "Logistics marketing, answered."; "Let's talk logistics."

### 10.4 Other content edits (exact)

**`src/content/services.ts`, `app-development`, a new FAQ after "Can we see apps you've built?"** (no `informational`: a pitch answer):

```ts
{
  // push 26 (logistics plan §4.5): "logistics app development company" is 100 to 1K in India; a pitch answer, no markup
  question: "Do you build apps for logistics and courier companies?",
  answer: "Yes, for logistics and courier firms: a customer app for booking and tracking, a rider or driver app on the same back end, and the admin dashboard behind both. The ZAJEL app on this page is one courier app we designed and supported. Our app cost guide prices a delivery app with a driver app and live tracking from our own effort model.",
  links: [
    { text: "logistics and courier firms", href: "/industries/logistics" },
    { text: "Our app cost guide", href: "/blog/app-development-cost-india" },
  ],
},
```

**`custom-software-development`, a new FAQ after its UAE FAQ** (no markup):

```ts
{
  // push 26 (logistics plan §4.5): "logistics software development company" is 100 to 1K in India (Rs 415); no markup
  question: "Do you build software for logistics and freight companies?",
  answer: "Yes, for logistics and freight firms: customer portals where accounts book, upload documents and follow shipments, and internal tools for quotes, rates and dispatch, connected to the systems you already run where they offer an API. The Dubai Customs portal we designed for ZAJEL is one. We scope each connection in writing before we quote.",
  link: { text: "logistics and freight firms", href: "/industries/logistics" },
},
```

Each link's `text` occurs in its answer (the build fails if it stops doing so). Run push 25's overlap and unique-facts lints after both edits: the sibling IT pages must stay under 20% shared 8-word sequences.

**`src/content/reading.ts`, `industries`:**

```ts
    // push 26: LG1 leads from its day; W7 joins second when it publishes (push 26b) and the last pick steps back
    logistics: {
      picks: ["logistics-marketing-strategy", "outsource-software-development-india-uae", "arabic-english-website-design", "how-to-choose-software-development-company"],
      fallbacks: ["landing-page-checklist", "whatsapp-crm-guide", "click-to-whatsapp-ads-guide"],
    },
```

**`src/content/blog/uae-e-invoicing.md` (C23):** in the "Excluded transactions" line, replace `international air cargo under an airway bill, for 24 months;` with `international transport of goods by an airline, where it issues an airway bill, for 24 months (freight forwarders' and couriers' own invoices are not among the exclusions as written: our reading, not tax advice);`. Add `updated: "<deploy date>"` to the front matter and, at the end:

```md
## Changelog
- <deploy date>: Corrected the air cargo exclusion to Decision 243's own wording (Article 4(1)(d): international transport of goods "provided by an Airline, where an Airway Bill is issued", for 24 months).
```

Re-read the Decision's PDF on the day (mof.gov.ae, Ministerial Decision no. 243 of 2025); if its wording moved, quote the new one.

### 10.5 LG1 `logistics-marketing-strategy`

```md
### Brief: logistics-marketing-strategy
- Registry row: SEO-BLOG-PLAN LG1 (Logistics wave)          Status: planned → briefed
- Title: "Logistics Marketing Strategy for Couriers and Forwarders" (56; renders on its own)
- Description (160): "Logistics marketing strategy for couriers and forwarders: what shippers search, the channels that win accounts and our check of 41 UAE logistics sites. Read on."
- Target query: "logistics marketing strategy"   Intent: how-to (strategy)
  Also: logistics marketing ideas · how to market a logistics company · logistics marketing (India 100 to 1K, mixed) · freight forwarding marketing strategy · marketing strategy for freight forwarding company · how to get customers for courier business · social media marketing for logistics companies · logistics advertising · marketing in logistics industry · digital marketing for logistics companies (only if R2 holds)
- Money-page check: SEO-KEYWORDS → /industries/logistics owns the hire intent ("digital marketing agency for logistics companies"); the post takes strategy only: ✔
- First money link within 150 words: /industries/logistics
- Other links: /services/seo, /services/performance-marketing, /services/web-development, /case-studies/zajel (one sentence), W7 (plain text until it's public), C24 outsource-software-development-india-uae, whatsapp-crm-guide, click-to-whatsapp-ads-guide, offline-conversion-tracking, cost-per-lead-benchmarks-india-uae, landing-page-checklist, uae-e-invoicing
- First-party elements: (1) our Bing read of 12 shipper searches, 9 Oct 2026 (B01 to B12: directories and lists against company pages, the lane search, the two Arabic searches), re-read in the writing week and dated; (2) the 41-site check in four numbers (32 quote forms, 3 instant quotes, 26 tracking, 6 customer logins), the full table in W7; (3) Google's suggestions for lanes ("price per kg") and for "logistics company in dubai" (careers, salary, vacancy: job seekers crowd the generic search), dated; (4) N37's customer-side Planner table, if it has run
- Inputs from the founder: none (G29j's enquiry count, if answered, as one sentence)
- Author: althameem-ali   category: "playbooks"   services: ["performance-marketing", "seo", "web-development", "social-media-marketing"]   industries: ["logistics"]
- Numbers and sources: FreightWaves and Logixboard 2024 (PDF; mostly US respondents); Air Cargo Week, 27 Mar 2018 (Freightos); DataReportal Digital 2026: the UAE (published 5 Nov 2025: LinkedIn 10.0 million members, registrations not users); Marketing Week (the 95:5 rule, a heuristic); dubai.ae (eSupply); Dubai Media Office, 17 May 2026; Khaleej Times and The National, 8 Sep 2026; EZDubai and Euromonitor, 28 Sep 2026; Meta's WhatsApp Business pricing (re-read); Google Trends (re-read; never the 9 Oct read's 2021 to 2025 window)
- Client names or metrics: ZAJEL (scope as reported; the 60,965 at 4.3 as ZAJEL's, 30 Sep 2026) under CONSENT-REGISTER §7's new LG1 row
- FAQ questions (informational): How fast should a forwarder reply to a quote request? · Which directories matter for a UAE forwarder? · Does a logistics website need Arabic in the UAE? · Do couriers need Google reviews? · Is LinkedIn worth it for a small forwarder?
- Refresh: guide, quarterly (re-read the 12 searches and the sources)
- Disclosure line: "We build websites, portals and campaigns for logistics companies, so we have a stake in this answer; every outside figure is linked and dated."
- Closing paragraph: the page, and the consultation link /people/fidal-p#topic-marketing
```

Front matter:

```yaml
---
title: "Logistics Marketing Strategy for Couriers and Forwarders"
description: "Logistics marketing strategy for couriers and forwarders: what shippers search, the channels that win accounts and our check of 41 UAE logistics sites. Read on."
date: "<inside the weekly budget: the page's week or the next>"
category: "playbooks"
tags: ["logistics", "freight-forwarding", "courier"]
keyword: "logistics marketing strategy"
author: "althameem-ali"
cover: { from: "#8b74ff", to: "#c9bdff", motif: "grid" }
services: ["performance-marketing", "seo", "web-development", "social-media-marketing"]
industries: ["logistics"]
---
```

Quick answer (exact): "> **Quick answer:** A logistics company wins customers where they already look: lane and service searches, directories, quote requests and referrals. Fix the quote path first (tracking, a quote form that asks the right questions, a reply inside the hour), then build a page per lane and service, keep directory profiles complete, and spend on quote searches and LinkedIn last. Our read of Bing's UAE results and of 41 UAE logistics home pages on 9 Oct 2026 shows where most firms fall short."

H2s, with what each holds:
1. **What do your customers search before they call?** The 12-search table (search, directories and lists, company pages, other), dated and labelled Bing; the lane finding (10 of 10); the Arabic finding (15 of 20); Google's suggestions (lanes, "price per kg"; careers on the generic search); the Trends comparison, re-read on the day.
2. **Which channels win a forwarder or courier new accounts?** Networks (WCA, JCtrans, GLA badges on 9 of 41 home pages), directories (CargoLinked's 1,216 Dubai listings with freight requests, read 9 Oct), tenders (eSupply), trade shows (FLOW, Breakbulk Middle East, dates re-read), LinkedIn, Google Ads, WhatsApp; FreightWaves' "winning new business 3.82"; the 95:5 rule.
3. **What should you fix before you spend on ads?** The quote path: Freightos' 57 hours and 72%; the four 41-site numbers; a stated reply time; tracking; measurement (link `offline-conversion-tracking`).
4. **How should a logistics company use LinkedIn and social media?** LinkedIn's UAE members (DataReportal); what to post (route and service updates, capability, people, hiring); "social media marketing for logistics companies"; ZAJEL's AI film as one format (one sentence, labelled AI-made).
5. **When do Google Ads pay for a logistics company?** Quote searches and lane searches; N37's bids if measured, otherwise "unmeasured" said plainly; Click-to-WhatsApp for cargo senders; the landing page (link `landing-page-checklist`); cost-per-lead ranges (link the benchmarks post).
6. **How does a courier win its first business accounts?** A merchant page, cash on delivery and integrations; the map listing and reviews (ZAJEL 60,965 at 4.3, Quiqup 17,615, Aramex's main office 3,062: public counts, 30 Sep 2026, ZAJEL's and the others' numbers, not results of ours); WhatsApp updates as utility templates (Meta's pricing, re-read); UAE e-commerce AED 42.2 billion, 15.7% of retail (EZDubai and Euromonitor).
7. **What changed in Gulf logistics marketing in 2026?** The Green Corridor; the minister's "permanent shifts" (8 Sep 2026); what to publish (a service-updates page, route pages, documents); e-invoicing dates and the airline exclusion (link C23). Operational facts only, no politics.
8. **What does a 90-day logistics marketing plan look like?** Weeks 1 to 2: search and site audit; 3 to 6: the quote path and the pages; 7 to 12: directories, LinkedIn, ads; the measures for each.
9. **Frequently asked questions** (the five above, informational only).

Length 1,800 to 2,300 words; no images; tables scroll inside themselves at 390 px.

### 10.6 Lints and tests

1. **`scripts/lib/buyer-lint.mjs`:** buyer nouns per family. Keep `H2_BUYER` as education's; add

```js
// push 26: the logistics family's buyer nouns (and places), stripped before H2s are compared
export const H2_BUYER_LOGISTICS = /\b(logistics?|couriers?|cargo|freight|forwarders?|forwarding|shipping|shippers?|transport(?:ers)?|trucking|hauliers?|3pl|warehous(?:e|es|ing)|customs(?: brokers?)?|compan(?:y|ies)|firms?|uae|gulf|gcc|dubai|india|kerala)\b/g;
export const H2_BUYER_BY_FAMILY = { education: H2_BUYER, logistics: H2_BUYER_LOGISTICS };
```

and let `h2Tokens(h, family = "education")` and `h2Family(members, family = "education")` use `H2_BUYER_BY_FAMILY[family]` (education's behaviour unchanged).
2. **`scripts/seo-lint.mjs`:** `const H2_FAMILIES = ["education", "logistics"];` and pass `ind` to `BL.h2Family(members, ind)`. A new pair check after the overlap block (each over 20% of the smaller side fails, as push 23's):

```js
// push 26: the logistics page against the pages that tell its proof, and against its posts
const PAGE_PAIRS = [["/industries/logistics", "/case-studies/zajel"], ["/industries/logistics", "/digital-marketing-agency-dubai"]];
const PAGE_POSTS = new Map([["/industries/logistics", ["logistics-marketing-strategy", "logistics-website-design"]]]);
```

pushing `[a, mainText(a), b, mainText(b)]` for each pair present, and `[hub, mainText(hub), /blog/slug, BL.markdownText(md)]` for each post with a file (a note otherwise), into `overlapPairs` before they are scored.
3. **`scripts/lib/it-lint.mjs`:** `pricePagePath` also returns true for `/industries/logistics`, so every "from ₹" and "from AED" figure on the page must equal `prices.ts`.
4. **`scripts/segments.test.mjs`:** two tests: "How does SEO work for a logistics company?" and "How does SEO work for a courier firm?" share their tokens under the logistics family and differ under education's; the education family's existing tests pass unchanged.
5. **Existing checks that must pass:** titles of 60 or fewer as rendered, descriptions 140 to 160, one H1, no "best" in titles or H1s, no dashes, no "studio", keyword rows (the page's row in SEO-KEYWORDS §1.4, LG1's in SEO-BLOG-PLAN), the geo cap (unchanged: industry pages don't count), sitemap and robots agreement, scheduled posts absent until their day, the IT pages' overlap and unique-facts lints after the two FAQs, `node scripts/validate-posts.mjs` (LG1: first money link within 150 words, every internal link in `routes.json`).

### 10.7 Registers and docs

**CONSENT-REGISTER** (before the deploy):
- §1, ZAJEL row, "Page" column, add: "since push 26 also `/industries/logistics` (capsule, the website, portals-and-apps, SEO and brand sections, the couriers and freight blocks, one FAQ: the scope as reported; AWB tracking on the first screen, a page per service, the phone bar, as the case study publishes them; 60,965 Google reviews at 4.3, ZAJEL's, 30 Sep 2026; the film), the app and software pages' logistics FAQs (one sentence each), and LG1 (one worked-example sentence and the review count, labelled)". Ask 12's message gains "and on our pages about logistics marketing".
- §1, Drillshore Academy row, "Page" column, add: "since push 26 also `/industries/logistics` (named twice for its own placement drives, which hire drivers among other roles; no figures; never a logistics client)".
- §3, brand studies row: "Tagus Global, since push 26 filed under logistics (D71) and named on `/industries/logistics` (master brand guidelines; trailer, box-truck and container livery shown as mockups)".
- §3, `/ai-videos` credits row: "ZAJEL's film, since push 26 tagged logistics (it shows on `/industries/logistics`)".
- §7, new row: "LG1 `logistics-marketing-strategy` (push 26) · its date · ZAJEL · only facts already published in the case study (scope as reported; the 60,965 at 4.3 with Quiqup's 17,615 and Aramex's 3,062 as public counts of 30 Sep 2026) · founder · no preview address; no SEO outcome for zajel.com while O1 is open".

**SEO-KEYWORDS:**
- §1.4 table, new row: `| /industries/logistics | digital marketing agency for logistics companies | 0 + ZAJEL (case study), Tagus Global (brand study, D71) | **indexable from push 26 (D69), P2**; place-free title and H1 (D70): *Digital Marketing Agency for Logistics Companies* (absolute, 48) | digital marketing for logistics companies · logistics marketing agency (capsule) · logistics digital marketing agency · marketing for logistics companies · seo for logistics companies (H2) · logistics web design agency (website section) · logistics company branding (brand H2) · logistics lead generation (new-business H2) · freight forwarding marketing and 3pl marketing (buyer blocks) · the founder's "digital marketing service for logisitcs company" and "designing and creative agency for logistics company" (K169, K170, tracked to show). Never: UAE-, Dubai-, India- or Kerala-named logistics phrases (no data in any market, 9 Oct 2026; rule 4 for the UAE ones), "logistics marketing" (LG1's), "logistics website" (navigational), "logistics logo design" (logo makers), the app and software heads (their pages' FAQs). Plan: docs/research/logistics-2026-10-09/plan.md |`
- §1.4a: one line under the table: "Logistics (push 26): no buyer pages. One client (ZAJEL); courier, cargo and shipping marketing wordings have no data. Buyer blocks on the page instead (plan §4.6)."
- §1.1, ZAJEL row, links in: add "`/industries/logistics` (its industry link, since push 26)".
- §1.2, app row, also satisfies: add "logistics app development company (India 100 to 1K) · courier app development · delivery app development (the FAQ 'Do you build apps for logistics and courier companies?', push 26)"; software row: add "logistics software development company (India 100 to 1K, Rs 415) · freight forwarding software development (the FAQ 'Do you build software for logistics and freight companies?', push 26)".
- §2 (.ae), one paragraph: "Logistics (T20, 9 Oct 2026): no UAE- or Dubai-named logistics phrase had data. A `.ae` logistics page only after v0 and a second UAE logistics client: 'Marketing and Websites for UAE Logistics Companies' (50), under 20% shared sentences with `/industries/logistics`."
- §3 skip list, add: "'logistics logo design' and logo makers' searches · 'logistics website' (people looking for logistics firms' own sites) · logistics market-size, jobs and course searches · 'marketing logistics' (the textbook subject)".
- §4, a paragraph: "**Logistics rows (push 26, K154 to K170, P04 and P05):** the page's wordings from Kozhikode and Dubai (place-free reads, not Dubai service intents), LG1's, W7's, the app and software FAQs' heads as watch rows, the founder's two place-free phrases (group `founder`, tracked to show; his two UAE-named phrases are not tracked on .in, rule 4), and zajel.com's own rankings from Dubai once O1 is live. <n> rows in all (`docs/launch/rank-tracker.csv`)." (Count the rows after the append and print the real number: 124 today, plus push 24b's 21 and push 25's 24 if they have merged, plus these 19.)

**SEO-PRACTICES §2.1**, a sentence under the table: "Exception (D70, 9 Oct 2026): an industry whose Kerala- and place-named agency phrases show no data in Keyword Planner in any market targets its place-free phrase, with no place in the title or the H1 (logistics; `docs/research/logistics-2026-10-09/plan.md` §2)."

**SEO-BLOG-PLAN**, a new section after the IT wave:

```md
### Logistics wave (planned 9 Oct 2026, T20)

Founder, 9 Oct 2026: "help me rank on logistics company marketing agency in uae, logistics company website designing and development agency in UAE, digital marketing service for logisitcs company, designing and creative agency for logistics company". Keyword Planner (9 Oct): the UAE-named phrases have no data; the place-free ones are 10 to 100 a month each. One page owns the hire intent (`/industries/logistics`); each post owns one measured intent and carries first-party data. Plan: `docs/research/logistics-2026-10-09/plan.md`.

| # | Slug | Title (≤60) | Target query | Links to | First-party element | Need from you |
|---|---|---|---|---|---|---|
| LG1 · push 26, in budget | `logistics-marketing-strategy` | Logistics Marketing Strategy for Couriers and Forwarders | logistics marketing strategy · logistics marketing ideas · how to market a logistics company · logistics marketing · freight forwarding marketing strategy · how to get customers for courier business · social media marketing for logistics companies | `/industries/logistics` (first link), SEO and performance pages, C24, the WhatsApp and landing-page posts | our Bing read of 12 shipper searches; the 41-site check in four numbers; Google's lane suggestions | none |
| W7 · when zajel.com is fixed (O1) | `logistics-website-design` | Logistics Website Design: What Courier Sites Need | logistics website design · website for logistics company · logistics company website design · courier, cargo and transport website design · best logistics websites (never in the title or H1) | `/services/web-development` (first link), `/industries/logistics`, `/case-studies/zajel`, C25, C24 | the full 41-site table, re-read in the writing week; zajel.com read on the day | zajel.com's fixes (D14); your OK to name the site in a post |
| LG2 · month 2, in budget | `logistics-company-profile` | Logistics Company Profile: What to Include, Page by Page | logistics company profile design · logistics brochure design | `/services/branding` (first link), `/industries/logistics`, Tagus Global's study | our page-by-page outline; the credentials on the 41 home pages | Tagus or ZAJEL production photos (G29h, G29e), if any |

Parked (each on its trigger, plan §5): LG3 trust signals for UAE forwarders (round 2 measures them); branding from logo to livery; courier reviews; tracking pages; events; lane pages, door-to-door cargo marketing and Google Ads for cargo companies (the customer-side Planner run); route disruptions; driver hiring (G29i); fleet livery (the RTA question); portals build or buy and customs documents online (a second portal build).
```

**`docs/launch/scorecard.md`**, the Indexing block: "D69 (push 26): `/industries/logistics` ships below the 80% line, like push 25's three pages under D67, inside the weekly budget; reviewed with D67 on 1 Dec."

### 10.8 Rank-tracker rows (`docs/launch/rank-tracker.csv`, appended; 14 columns)

```csv
K154,digital marketing agency for logistics companies,logistics,P1,/industries/logistics,"Kozhikode, Kerala, India",mobile,,,,,,,"Title keyword (push 26). Planner 9 Oct (Discover): 10 to 100 in India (rose from 0) and the UAE; the founder's 'digital marketing service for logisitcs company' as Google rewrites it. Bing 9 Oct (India): Clutch, brandstorydigital.in, digiadsolution.com"
K155,digital marketing agency for logistics companies,logistics,P2,/industries/logistics,"Dubai, United Arab Emirates",mobile,,,,,,,"A place-free UAE read, not a Dubai service intent (rule 4 not triggered). Bing 9 Oct (Arabia): stramasa.com, logistixmarketing.com, goodfirms.co; no .ae page"
K156,digital marketing for logistics companies,logistics,P1,/industries/logistics,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 10 to 100 in India (Rs 300 top bid), Kerala, the UAE and Oman+Bahrain+Kuwait. Bing: 8 of 10 guides; R2 may give it to LG1's quick answer"
K157,digital marketing for logistics companies,logistics,P2,/industries/logistics,"Dubai, United Arab Emirates",mobile,,,,,,,"UAE 10 to 100 (rose from 0). Bing (Arabia): WebFX, Windmill Strategy, Konstruct Digital: US and Canadian agencies and guides"
K158,logistics marketing agency,logistics,P2,/industries/logistics,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 10 to 100 in India (Medium, Rs 150), Kerala, the UAE and Saudi Arabia. Bing (India): brandstorydigital.in #1 (99.2% the same text as its construction page), adsomia.com #6 (Trivandrum)"
K159,logistics marketing agency,logistics,P2,/industries/logistics,"Dubai, United Arab Emirates",mobile,,,,,,,"UAE 10 to 100, none in Aug 2026. Bing (Arabia): 8 of 10 US specialists"
K160,seo for logistics companies,logistics,P3,/industries/logistics,"Kozhikode, Kerala, India",mobile,,,,,,,"H2 'How does SEO work for a logistics company?'. Planner: 10 to 100 in India, Kerala and the UAE. Bing: seo.com, fronetics.com, modifyed.in"
K161,logistics company branding,logistics,P3,/industries/logistics,"Kozhikode, Kerala, India",mobile,,,,,,,"Brand H2. Planner: 10 to 100 in five markets; the creative and branding agency wordings have no data"
K162,logistics marketing strategy,post,P2,/blog/logistics-marketing-strategy,"Kozhikode, Kerala, India",mobile,,,,,,,"LG1 (push 26, inside the weekly budget). Planner: 10 to 100 in India, Kerala, the UAE, Saudi Arabia, Oman+Bahrain+Kuwait"
K163,how to market a logistics company,post,P3,/blog/logistics-marketing-strategy,"Kozhikode, Kerala, India",mobile,,,,,,,"LG1's secondary. Planner: 10 to 100 in India and Kerala"
K164,logistics marketing,post,P3,/blog/logistics-marketing-strategy,"Kozhikode, Kerala, India",mobile,,,,,,,"Watch: India 100 to 1K, mixed with the textbook 'marketing logistics' and jobs (no bid). Bing: 9 of 10 guides. Record which URL shows"
K165,logistics website design,post,P2,/blog/logistics-website-design,"Kozhikode, Kerala, India",mobile,,,,,,,"W7, when zajel.com is fixed (O1). Planner: 10 to 100 in all six markets (India Rs 75). Bing: 99designs, Dribbble, Webflow (galleries)"
K166,logistics website design,post,P3,/blog/logistics-website-design,"Dubai, United Arab Emirates",mobile,,,,,,,"W7's UAE read. Planner UAE 10 to 100"
K167,logistics app development company,logistics-watch,P3,/services/app-development,"Kozhikode, Kerala, India",mobile,,,,,,,"India 100 to 1K. The app page's FAQ (push 26); never a page of its own (IT plan: no industry-by-product pages). Bing: appdeveloperindia.com, ripenapps.com, clonifynow.com. Record which URL shows"
K168,logistics software development company,logistics-watch,P3,/services/custom-software-development,"Kozhikode, Kerala, India",mobile,,,,,,,"India 100 to 1K (Rs 415). The software page's FAQ (push 26). Bing: onedatasoftware.com, appinventiv.com, apptunix.com"
K169,digital marketing service for logisitcs company,founder,P3,/industries/logistics,"Kozhikode, Kerala, India",mobile,,,,,,,"The founder's phrase as typed (9 Oct 2026), typo kept; no autocomplete; Google rewrites it to K154's wording. Tracked to show"
K170,designing and creative agency for logistics company,founder,P3,/industries/logistics,"Kozhikode, Kerala, India",mobile,,,,,,,"The founder's phrase; no data in any market (9 Oct 2026). Tracked to show. His two UAE-named phrases are not tracked on .in (rule 4) and have no data"
P04,zajel,proof,P2,https://zajel.com/,"Dubai, United Arab Emirates",mobile,,,,,,,"ZAJEL's brand on the site we built: start after zajel.com's fixes (O1); record whether zajel.com holds #1 with its own URLs (not localhost) and sitelinks. Never published without ZAJEL's OK (G29d)"
P05,customs clearance company in dubai,proof,P3,https://zajel.com/,"Dubai, United Arab Emirates",mobile,,,,,,,"ZAJEL's customs clearance page (our build; we handle ZAJEL's SEO, no rankings claimed). Start after O1; record the URL that shows. Bing 9 Oct: 6 company pages, Dubai Customs #7. Never published without ZAJEL's OK (G29d)"
```

Check that no ID repeats (K154 to K170 and P04 to P05 must be free on the day: push 24b holds K110 to K129 and B12, push 25 K130 to K153) and every row has 14 columns.

### 10.9 TASKS rows

- **T20**, status: "**Plan done (9 Oct)**: [plan](research/logistics-2026-10-09/plan.md). The Planner run settled it: the UAE- and Dubai-named phrases get no searches anywhere; the place-free ones 10 to 100 a month each in India and the UAE. So: one industry page (`/industries/logistics`, 'Digital Marketing Agency for Logistics Companies'), one new post (LG1), W7 when zajel.com is fixed, logistics FAQs on the app and software pages; no buyer, UAE or city pages. Likely first year from search: 3 to 4 enquiries, mostly India. Push 26 builds after push 25 merges", ETA "push 26: about 4 to 5 working days after push 25 merges; the page live in its URL-budget week (week of 9 Nov at the latest)".
- **D69 to D73** (§6.1), in a new "### Logistics (T20)" block of §2, each with its default; D69 and D70 in the "Next:" line.
- **G29**, with G29a to G29k (§6.2); G29g also noted on D14 and O1 ("re-checked 9 Oct, 14:20 to 14:54 IST: still localhost").
- **N37** "Cowork logistics prompt: 12 signed-out Google reads (Dubai and Kozhikode) and Keyword Planner round 2 (43 phrases), saved in `docs/prompts/cowork-logistics-google-planner-2026-10.md`; results into `docs/research/keyword-planner/2026-10-logistics-round2/`; then R1 to R5 and P1 to P8 applied (plan §2.5)" · depends on G29k.
- **N38** "LG2 `logistics-company-profile` (plan §5, §10.7)" · depends on LG1's 28 days in Search Console and the weekly budget.
- **N39** "Off-site logistics items (plan §7): Clutch focus and ZAJEL portfolio item; GoodFirms and TechBehemoths industry tags; Dribbble and Behance zajel.com project after N23; the trade-press pitch after W7" · depends on D4, G5, N23, W7.
- **N40** "Logistics dated checks (plan §8.3): day 28 (S1), 1 Dec (S3, D69 with D67), day 90 (S2, D72)" · depends on push 26 live.
- **N23**, add: "W7 now carries the full 41-site check (re-read in the writing week) and links `/industries/logistics`".
- **N30** (from push 25): "push 27 (renamed from the IT plan's 'push 26': the logistics release took 26)".
- **K27** "/industries mosaic: the 13th tile (row 4 four span-3 tiles; phones: logistics spans two columns); the home grid stays at 12 (D73)" · "measured at 390, 768, 1024, 1440 in push 26's checks".
- "Done recently": "9 Oct · Logistics plan (T20): demand, who ranks, buyers' needs and our proof mapped; one page and one post now; [plan](research/logistics-2026-10-09/plan.md)".

### 10.10 Checks

**Before the build:** `node scripts/validate-posts.mjs` (LG1 scheduled, its first money link within 150 words, every link in `routes.json`); `npm run check:dashes`; typecheck; `python3 -I plan-tools/measure.py` on the final strings; `node scripts/segments.test.mjs`; a copy sweep: no "best", "top" or "#1" in a title or H1, no "studio", no "guarantee", ZAJEL's scope always "as our team reports", ZAJEL's counts always labelled and dated, Tagus "shown as mockups", Drillshore never with a driver figure and never as a logistics client, no Panashi, no Arabic claim, no `vercel.app`, no "localhost".

**Build:** one snapshot build through `scripts/agent-tools/heavy` (never in the repo root; at most two heavy jobs at once), then `npm run seo-lint -- --dir <snapshot>/.next`.

**Browser (muted):** one Chromium pass started with `--mute-audio`, at 390, 768, 1024 and 1440 px, on `/industries/logistics`, `/industries`, `/`, `/work?industry=logistics`, `/ai-videos`, `/case-studies/zajel`, `/case-studies/branding/tagus-global`, `/digital-marketing-agency-dubai`, `/services/app-development`, `/services/custom-software-development`: the five question rows fold on phones and open from md, each section within 1.3 screens at 390 × 844, `/industries/logistics#seo` opens its row; the hero CTA pair ends at or above 560 px at 390; the 13th tile fills its row (phones: two columns wide; lg: four span-3 tiles, no colour blocks touching); the home grid unchanged (12 tiles); the film's tile links the page; the credits link it; the menus list 13 industries. **Never click mailto, tel, sms or WhatsApp links.**

**Live, after the deploy (curl):**
- `/industries/logistics` answers 200; title "Digital Marketing Agency for Logistics Companies", the H1 kicker, the meta of §4.2; `index, follow`; in `sitemap-industries` (or the industries group) and `llms.txt` ("Logistics: Websites, portals, apps and marketing for couriers, forwarders and cargo firms.");
- every JSON-LD block parses; `Service` with serviceType "Logistics marketing"; `FAQPage` with exactly two questions (the timelines and the quote form); no `Review`, `AggregateRating` or `Offer` price on the page;
- the HTML holds no `vercel.app`, no `localhost`, no em dash;
- `/blog/logistics-marketing-strategy` answers 404 before its day and 200 after, then appears in the blog sitemap and on the page's reading list;
- `/case-studies/zajel`'s credits link `/industries/logistics`; the Dubai and GCC pages list Logistics; the app and software pages show their new FAQ;
- C23 shows the corrected line, its `updated` date and the changelog.

**After:** IndexNow for the changed URLs (automatic) plus `/industries/logistics` and `/case-studies/zajel` by name; Bing URL submission of both; Search Console URL Inspection and indexing request for the page; TASKS updated with the push, its URL budget for the week, and N40's dates.

### 10.11 The Cowork prompt (save as `docs/prompts/cowork-logistics-google-planner-2026-10.md`)

**Part 1, Google, signed out** (a private window, location set as stated, `hl=en`; one search a minute; stop at the first CAPTCHA and report how far you got). For each search record the top 10 URLs in order, each one's type (agency service or industry page, guide, directory or list, gallery or template, a logistics firm's own site, other) and, for the Dubai reads, whether the page shows a UAE address or +971 number.
- From Dubai (`gl=ae`): digital marketing agency for logistics companies · digital marketing for logistics companies · logistics marketing agency · logistics website design · logistics company profile design · logistics marketing agency dubai (control).
- From Kozhikode (`gl=in`): digital marketing agency for logistics companies · digital marketing for logistics companies · logistics marketing agency · logistics website design · logistics app development company · logistics marketing strategy.

**Part 2, Keyword Planner** (the 9 Oct settings: "Get search volume", one run per location for India, Kerala, the UAE, Qatar, Saudi Arabia, and Oman + Bahrain + Kuwait together; then export):
- Marketing, round 2 (23): lead generation for logistics companies · logistics lead generation services · website design for logistics companies · logistics web design · logistics website development · logistics website design ideas · logistics website examples · logistics company website examples · marketing for shipping companies · courier marketing · courier service marketing · digital marketing for courier services · freight forwarding marketing agency · logistics design agency · customs broker marketing · customs clearance website · packers and movers website design · packers and movers seo · digital marketing for packers and movers · packers and movers leads · delivery app development cost · courier app development cost · logistics software development cost.
- The customer side (14, the UAE and India runs matter most): cargo to india from dubai · dubai to kerala cargo · door to door cargo to kerala · cargo service in dubai to india · dubai to kerala cargo rate per kg · courier service dubai · same day delivery dubai · customs clearance company in dubai · freight forwarder in dubai · sea freight company in uae · air freight forwarder dubai · warehousing company in dubai · شحن من دبي · تخليص جمركي دبي.
- Trust signals and profiles (6): fiata membership uae · aeo certification uae · iata cargo agent accreditation uae · nafl membership · logistics company profile · company profile for tender.

Save the exports in `docs/drafts/Keyword planner/` as before; the build session copies them into `docs/research/keyword-planner/2026-10-logistics-round2/` with a README and applies §2.5's rules.

---

## Could not verify, and assumptions

- **Google's results** for every logistics search, in every market: every ranking here is Bing's through DuckDuckGo (9 Oct 2026). Bing is about 2% of India's searches and 4% of the UAE's (StatCounter, September 2026, as the IT plan quotes it). R1 to R5 decide.
- **Positions, timings and the forecast** (§2.4) are assumptions: Advanced Web Ranking's US unbranded curve, the IT plan's enquiry rates, a February 2027 start for the page; our own enquiry rate is unmeasured.
- **Planner bands** are ranges; their sums overcount where Planner pools close variants; the buyer shares inside mixed phrases are judgements.
- **Indexing today** (29% on 4 Oct, the IT plan's figure) was not re-read, so the page's URL-budget week is an estimate.
- **Push 25** is in review: its prices, its merge date and IT1's date may move (read at 3167d66). The page builds its prices from `prices.ts`, so a price change follows by itself; a timing change moves push 26.
- **Trends:** the 9 Oct read covers October 2021 to October 2025; nothing from it is printed on the page, and LG1 re-reads it.
- **Re-read on the build day, not by this step:** the Dubai Media Office release (Green Corridor figures), NAFL's, IATA's and ICP's requirement pages, dubai.ae's eSupply page, the 41 home pages (W7), the 12 shipper searches (LG1). This step re-read Air Cargo Week's Freightos figures (57 hours, 72%, 3 of 20 instant, 15 of 20 contact forms), re-counted the 41-site CSV (all counts as printed), and re-read the FreightWaves PDF (80%, 52%, "winning new business" 3.82) and Decision 243 (Article 4(1)(d)).
- **ZAJEL's scope** is the founder's report; ZAJEL's written approval is not on file (ask 12); which app version carries our design, whether the identity is ours and how the site's tracking connects are unknown (D15d, D15e, G29f).
- **NAFL associate membership** for a non-UAE service firm, trade-press acceptance of a contributed article, and Clutch's lists on Google are not verified.
- **The colour (#8b74ff) and the mosaic's fourth row** are design choices made here; the build checks them, and the founder may change them.
- **The quote-form questions** (the FAQ) are common practice, not one sourced document.

## Sources (read for this plan)

This folder: `demand.md`, `clusters.csv`, `cluster-summary.csv`, `serp.md`, `serp.csv`, `buyers.md` (`buyers-raw/site-features.csv`, `logixboard-fw-2024.txt`, `mof-243.txt`), `fit.md`. Repo (read only): `docs/research/keyword-planner/2026-10-09-logistics/` (README, `volumes-logistics.csv`), `docs/research/it-services-2026-10-09/plan.md`, `docs/SEO-PRACTICES.md`, `docs/SEO-KEYWORDS.md`, `docs/CONTENT-AUTHORING.md`, `docs/CONSENT-REGISTER.md`, `docs/TASKS.md`, `docs/MOBILE-DESIGN-PLAN.md` §3.3, `docs/research/content-wave-3-plan.md` (W7), `docs/SEO-BLOG-PLAN.md`, `docs/launch/rank-tracker.csv`, and the code files listed in the header; push 25 at 3167d66 (`src/content/prices.ts`, `src/lib/price.ts`, `scripts/lib/it-lint.mjs`, `src/content/locations.ts`, `src/content/blog/app-development-cost-india.md`, `docs/launch/rank-tracker.csv`). Web: Air Cargo Week, "Freight forwarders failing to meet customer expectations", 27 Mar 2018 (read 9 Oct 2026).
