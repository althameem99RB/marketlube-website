# Logistics vertical: the plan to rank, and push 26 to build it (T20), revision 2

**Written 9 Oct 2026; revised the same evening (about 16:25 to 17:00 IST) with the SEO critique (`critique-seo.md`, 18 findings) and the proof critique (`critique-proof.md`, 21 findings).** Revision 1 is kept as `plan-v1.md`. Research only: nothing in the repo, its worktrees, the live site or any account was changed. Every change a critique asked for is marked *(Critic: SEO n)* or *(Critic: proof n)*; changes of this revision's own are marked *(Revision)*. Findings not applied, or applied differently, are in §12, "Open disagreements". Every title, meta description, H1 and heading below was re-measured with `plan-tools/measure.py` (`plan-tools/strings-3.tsv`, output `plan-tools/measure-v2.txt`: 31 strings, 0 fails; the site's rule: " | Marketlube" is added only while the whole title stays at 60 characters or fewer). **No title or meta description changed in this revision**; the H2s that changed were re-checked with `plan-tools/h2check_v2.py` (0 alike pairs). The forecast was recomputed with `plan-tools/forecast_v2.py`.

**Web requests of this revision (9 Oct 2026, 16:27 IST, one each, 2 to 3 seconds apart per host; saved in `revision-raw/web/`):** zajel.com's home page, robots.txt and sitemap (still localhost: canonical, `og:url`, robots.txt's Host and Sitemap lines, all 26 sitemap URLs); ICP's AEO page (read in full: the requirements and the "more than 133" count; page updated 22 Oct 2025); Air Cargo Week's Freightos article (27 Mar 2018); the Dubai Media Office release of 17 May 2026; a HEAD of the FreightWaves PDF (bare domain 301 to `www.freightwaves.com`, which answers 200); dubai.ae's procurement page answered 403 to our script (the proof critique read it about 16:00; re-read on the build day). No mailto, tel, sms or WhatsApp link was requested. Google's result pages were not fetched.

**Built from:** the Keyword Planner run of 9 Oct, 13:18 to 13:37 IST (`docs/research/keyword-planner/2026-10-09-logistics/`: README, `volumes-logistics.csv`, the raw exports re-parsed with their change flags, both Discover files); this folder's `demand.md`, `clusters.csv`, `cluster-summary.csv`, `serp.md`, `serp.csv`, `buyers.md` (with `buyers-raw/buyer-serp.csv`, `site-features.csv`, `logixboard-fw-2024.txt` and `mof-243.txt`, re-counted and re-read here), `fit.md`, `suggest/suggest.json`; both critiques with their tools and raw reads (`critique-tools/`, `critique-raw/`); the IT plan (`docs/research/it-services-2026-10-09/plan.md` "Read this first", §2b.4, §3.2, §5.12, §5.13, §10, `forecast.md`); SEO-PRACTICES, SEO-KEYWORDS, CONTENT-AUTHORING, CONSENT-REGISTER, TASKS (9 Oct, 16:15 IST), the SpiderWorks action plan §2.3 (push 24b), `docs/launch/rank-tracker.csv`; the code an industry page touches (`src/content/types.ts`, `industries.ts`, `industries/part-1.ts`, `part-2.ts`, `segments.ts`, `src/lib/gates.ts`, `src/lib/blog.ts`, `src/components/ui/LinkedText.tsx`, `src/app/industries/**`, `src/app/layout.tsx`, `Footer.tsx`, `IndustriesProof.tsx`, `case-studies.ts`, `brand-studies.ts`, `ai-videos.ts`, `locations.ts`, `reading.ts`, `src/components/consult/consult.ts`, `scripts/seo-lint.mjs`, `scripts/lib/buyer-lint.mjs`, `scripts/validate-posts.mjs`, `scripts/routes.json`, `src/app/llms.txt/route.ts`); and push 25 as it stands on `content/it-services` at fa2ebda (its final pass: `prices.ts`, `price.ts`, `services.ts`, the posts' dates, the C23 diff, the tracker rows).

**Labels.** Volumes are Keyword Planner bands (India, Kerala, the UAE, Qatar, Saudi Arabia, and Oman + Bahrain + Kuwait together; 12 months to August 2026), never counts; Kerala is inside India and never added to it. Every ranking is Bing's, read through DuckDuckGo on 9 Oct 2026 from an Indian connection, unless marked otherwise. **For searches that don't name a place, those reads were placed in India whatever the region setting** (the same method returns Coimbatore couriers for "courier service" with the "Arabia" setting), so they say nothing about what UAE searchers see *(Critic: SEO 1)*. **Google's results were not read for any logistics search.** ZAJEL's scope is "reported by our team"; ZAJEL's counts are "ZAJEL's numbers, not results of our work", with their dates. Assumptions are marked "(assumption)".

**IDs used here (as TASKS reserves them, 9 Oct 16:15 IST):** decisions D69 to D73; founder-only items G29a to G29l (G29l is new in this revision and free); next-up rows **N41 to N44** (revision 1 said N37 to N40; TASKS has since filed N37 for the IT round 2 follow-ups); known issue **K28** (revision 1's K27; TASKS K27 is Bing's alt-text item); rank-tracker rows K154 to K170 and P04 to P05; post rows LG1 and LG2. Push 26 is the logistics release (TASKS T20). **Push 27 is the AI agents release with N37's IT follow-ups (TASKS T21 and N37, which says "Push 26 (logistics) first")**; revision 1's renumbering of the IT plan's outline release is superseded: that release (N30) takes whatever number TASKS gives it *(Revision)*.

---

## Read this first (revision 2)

### What the logistics vertical can bring, said plainly

- **Demand is small, niche and place-free** (Keyword Planner, 9 Oct, 184 phrases plus Discover, six markets). Nothing in the UAE goes above 10 to 100 searches a month, and half of the UAE's 28 phrases at 10 to 100 had a month with no searches at all, so most sit near the floor of the band. Counted once per Planner pool, the searches the logistics page can serve are about **150 to 490 a month in India, about 105 to 345 in the UAE and about 70 to 280 in Qatar, Saudi Arabia, Oman, Bahrain and Kuwait together** *(Critic: SEO 3)*. India's five phrases at 100 to 1K are other people's ground: "logistics website" (people looking for logistics firms' own sites), "logistics logo design" (logo makers), "logistics marketing" (guides and the textbook subject, LG1's), and the app and software heads (the IT pages').
- **The founder's four phrases:** none was measured as typed; their closest measured forms, and all 86 Dubai- or UAE-named phrases, show no data in any market *(Critic: proof 14)*. Round 2 measures the four as typed (G29k).
- **From search in the first 12 months: about 2 enquiries (likely 1.8, range 0.2 to 7), from India, and most likely no client from search in year one.** A good year, with the page at #3 in India from February, brings about 6. Revision 1 said 3.7; the cut comes from counting close variants once, giving LG1 and W7 their own wordings, a commercial click factor, and **counting no UAE or Gulf ranking until Google is read from Dubai** *(Critic: SEO 3, SEO 1)*.
- **Why build it anyway:** outreach to UAE couriers, forwarders and cargo firms needs a landing page; a logistics client buys a bundle (ZAJEL's published scope runs from a customs portal and an app to the website, a film, SEO and IT support); and the field's proof is thin (13 of the 371 pages that ranked on our Bing reads name a real logistics client).

### What we build first, and why

| Order | What | When | Why first |
|---|---|---|---|
| 1 | **C23's correction**, alone: the UAE e-invoicing post says "international air cargo under an airway bill" is excluded; Decision 243, Article 4(1)(d), excludes only transport of goods "provided by an Airline, where an Airway Bill is issued" (§10.4b) | **this week**: in push 25's final pass only if it hasn't deployed and its reviewers take a one-line change; otherwise a one-file deploy the next working day | it is live and wrong now, and its readers' first deadline (large businesses appoint a provider by 30 Oct 2026) comes before push 26 *(Critic: SEO 15, proof 1, proof 8)* |
| 2 | **Push 26, cut A:** `/industries/logistics` (the 13th industry page), shipped **held** (noindex, off every site-wide list, live by direct link); the logistics FAQs on the app and software pages; the plumbing, lints and registers | builds after push 24b's first cut merges (both rewrite the same lists); **if that hasn't merged by Mon 26 Oct, push 26 goes first** and 24b inherits its changes; about 5 working days; live, held, before FLOW (Dubai, 4 to 5 Nov) | the page is the outreach landing page; held, it serves FLOW and sales without spending a URL slot *(Critic: SEO 4, proof 4, proof 20)* |
| 3 | **The page opens to search** (one line: `HELD_INDUSTRIES` emptied) | the first slot of the week of 9 Nov, ahead of that week's IT posts (D69) | Planner: "digital marketing agency for logistics companies", "digital marketing for logistics companies" and "logistics marketing agency" are each 10 to 100 a month in India and the UAE; the page carries all three |
| 4 | **Push 26, cut B: LG1** "Logistics Marketing Strategy for Couriers and Forwarders" | dated by the weekly URL budget: likely late November or December (§9.2) | Planner: "logistics marketing strategy" 10 to 100 in five markets, "logistics marketing ideas" in all six, "logistics marketing" 100 to 1K in India (mixed); it hosts the 41-site study |

That is **2 new URLs**, sized to the demand: one page for the hire intent and one post for the strategy intent.

### What waits, and the trigger for each

| Item | Trigger |
|---|---|
| W7 "Logistics Website Design: What Courier Sites Need" (planned in wave 3) | zajel.com's fixes live and re-read (O1, D14: still localhost at 16:27 IST today) |
| LG2 "Logistics Company Profile: What to Include, Page by Page" | **both:** Google's page 1 for "logistics company profile design" shows 3 or more guides or agency pages of 9 (R6), **and** a real company profile or brochure we made (G29e, G29h). Otherwise dropped *(Critic: SEO 9)* |
| LG3 trust signals for UAE forwarders | round 2 shows "fiata membership uae" or "aeo certification uae" at 10 to 100+ in the UAE |
| Any UAE or Gulf number in the forecast | a Google read located in Dubai (R1) shows 2+ agency pages of firms with no UAE address on page 1 for two of three searches *(Critic: SEO 1, 2)* |
| Outreach to ZAJEL's competitors; ZAJEL on Dribbble, Behance and Clutch | ask 12 sent (G29c) and, for the off-site items, ZAJEL's written OK *(Critic: SEO 13, proof 12)* |
| The sentence "We handle ZAJEL's SEO" on the page | zajel.com fixed and re-read (`ZAJEL_SITE_FIXED`) *(Critic: proof 6)* |
| Buyer pages (couriers, forwarders, cargo, 3PL) | 2 published client case studies per buyer, a dated Google intent check, 700+ words of its own, 28 days of the page's Search Console data |
| A logistics web design, app or software page | 3 logistics builds each (we have 1) |
| A `.ae` logistics page | `.ae` v0 live and a second UAE logistics client; while UAE-named wordings have no data it ships noindex, as a sales page *(Critic: SEO 17)* |
| UAE-, Dubai-, city- or Kerala-named logistics pages on marketlube.in | never (no searches; SEO-KEYWORDS rule 4) |
| Day 90 after indexing | a third logistics proof subject, or 20+ impressions in 28 days, or the page goes noindex (D72) |

### Founder questions (answer by ID, for example "D69: yes"; each default runs until you answer)

| ID | Question | Default |
|---|---|---|
| **D69** | Ship the page held for FLOW and outreach, then open it in the first slot of the week of 9 Nov, ahead of that week's IT posts and below the 80% indexing line (exceptions to D68 and the scorecard for this one page, as D67 did for push 25)? | **Yes** |
| **D70** | A place-free title and H1, "Digital Marketing Agency for Logistics Companies", written into PRACTICES §2.1 as an exception? | **Yes** |
| D71 | File Tagus Global's brand study and ZAJEL's AI film under logistics? | **Yes** |
| D72 | Launch with two proof subjects, below PRACTICES §2.3's three (written into §2.3), with a day-90 exit: no third subject and fewer than 20 impressions in 28 days, and the page goes noindex? | **Yes** *(Critic: proof 15)* |
| D73 | The home grid and `/industries` show the indexable industries (push 24b-2's rule); logistics joins both when it opens? | **Yes** *(Critic: proof 4)* |
| G29c | Send ask 12 to ZAJEL before push 26 deploys, with the added line "and on our page for logistics companies, which we will show to other logistics firms" | we draft it; the page deploys on your approval as the case study does; outreach and off-site items wait for ZAJEL *(Critic: SEO 13; §12)* |
| G29g | D14: who deploys zajel.com's fixes? | we send the fix list; W7, the re-shoot and every SEO line about zajel.com wait |
| G29a, G29b | Any other logistics or cargo client, past or present, and may we name them? | ZAJEL is the only one |
| G29k | Cowork: the India half of the Google read (7 searches, about 15 minutes) before push 26 freezes its copy; the Dubai half by Google Ads' Ad Preview; Planner round 2 with your four phrases as typed | the build doesn't wait: if the India half hasn't run at the freeze, the title stands and R2 to R4 apply on the next deploy *(Critic: SEO 2; §12)* |
| **G29l** (new) | A 30-day UAE Google Ads test, phrase match on the five place-free wordings, capped at ₹10,000, to see real UAE demand | **not run** *(Critic: SEO 11)* |
| G29d, G29e, G29f, G29h, G29i, G29j | ZAJEL's figures; ZAJEL's identity and creatives; the integrations; Tagus in production; Drillshore's driver figures; logistics enquiries | the safe wording in §6.2 until answered |

### What the Keyword Planner results changed, and what the next reads can still change

The run (9 Oct, 13:18 to 13:37 IST) arrived before revision 1, so every page and post decision below already rests on its numbers. This revision corrects how they were read.

| Planner result | Decision it set |
|---|---|
| All 86 Dubai- or UAE-named phrases, 12 Kerala-named, 12 India-named and 4 Gulf-named: no data in any market | no place in the title or H1 (D70); no UAE, Dubai, city or Kerala page on marketlube.in; the founder's two UAE phrases are tracked only once `.ae` v0 is live |
| 36 of 70 place-free phrases have data somewhere, mostly 10 to 100; "digital marketing agency for logistics companies" (Discover) 10 to 100 in India and the UAE | one industry page, titled with that wording; the forecast in §2.4 |
| Courier, cargo and shipping marketing wordings: no data; "freight forwarding marketing" 10 to 100 in India and Kerala only | no buyer pages; four buyer blocks on the page |
| "logistics marketing strategy" 10 to 100 in five markets; "logistics marketing ideas" in all six | LG1 |
| "logistics lead generation": one pool (India's top bid, Rs 599), so the two-pool rule failed | an FAQ, not a section *(Critic: SEO 6)* |
| "logistics company branding" 10 to 100 in five markets; the creative and branding agency wordings: no data | the brand H2 carries "logistics company branding" and "creatives" *(Critic: SEO 7)* |
| "logistics web design agency" 10 to 100 in India, Kerala and the UAE; "logistics website design" in all six | the website H2 carries the hire wording; W7 keeps the design-guide wordings *(Critic: SEO 5)* |
| "logistics app development company" and "logistics software development company" 100 to 1K in India | FAQs on the app and software pages; no industry-by-product page |
| "logistics company profile design" 10 to 100 in all six (Bing: templates, 10 of 10) | LG2 gated on Google's page and real work *(Critic: SEO 9)* |
| 14 of 28 UAE rows with a zero month; Kerala mirroring India on 24 of 31 phrases | the band read as a floor: the forecast halves *(Critic: SEO 3)* |

**Still open, and what each can change** (§2.5): the Google read from Kozhikode (R2 to R4, R6) can move LG1's secondary phrase, W7's shape and LG2's gate; the Dubai read (R1, R5, R7) decides whether the UAE enters the forecast and whether Google's counts replace Bing's on the page; Planner round 2 (P1 to P9) can reorder the buyer blocks, name lead generation first in its FAQ, flag a movers niche, raise LG2 or open LG3; Search Console (S1 to S3) decides whether the page stays indexed at day 90 and whether the UAE earns more work; the Ads test (G29l, if run) measures real UAE demand.

### What changed in this revision

- **The UAE conclusion is withdrawn:** our "Arabia" reads were placed in India, so "a marketlube.in page can compete in the UAE" and "marketlube.ae is not needed for logistics" both go; the UAE is unknown until R1 *(Critic: SEO 1, 2)*.
- **The forecast halves** to about 2 enquiries in year one, from India *(Critic: SEO 3)*.
- **The page ships held, then opens in a named slot** (D69 rewritten), with a week-by-week URL budget *(Critic: SEO 4, proof 11)*.
- **Every line that stretched one courier into a wider client base is rewritten**: the capsule, `short`, three template lines (new `eyebrow`, `solutionsLead` and `playbookLead` fields), the buyer heading, the two IT-page FAQs and LG1's disclosure *(Critic: proof 2, 3; SEO 7, 8)*.
- **Two sections change shape:** the website section answers the hire question W7 doesn't; the new-business section becomes a lead-generation FAQ *(Critic: SEO 5, 6)*.
- **Printed figures fixed to their sources:** 53 of 89; eight lane pages and two guides; AEO's three years (ICP); the Green Corridor's route; eSupply linked; the two surveys' scope; 7 network badges *(Critic: proof 5, 7, 9, 21)*.
- **Arabic, Clarix and Drillshore lines** match what the site and the register already publish *(Critic: SEO 14, proof 10, 17, 18)*.
- **Push 26 orders after push 24b's first cut**, and its list, menu and credit changes run through one held-link rule *(Critic: proof 4)*.
- **C23 ships this week**, with the Decision's own definition and no legal reading of ours *(Critic: SEO 15, proof 1, 8)*.

---

## 1. In one minute

1. **The founder's phrases get no searches in any measured form.** None of his four phrases was measured as typed; their closest measured forms ("logistics marketing agency in uae", "logistics company website design in uae", "logistics web design agency in uae", "logistics creative agency") and every other Dubai- or UAE-named phrase (86 in all) show no data in any of six markets, nor do the 12 Kerala-named, 12 India-named and 4 Gulf-named ones. Google's autocomplete knows none of his four phrases as typed *(Critic: proof 14)*.
2. **The demand that exists is place-free and small.** In the UAE, 28 of the 184 measured phrases reach 10 to 100 searches a month and none goes higher; 14 of the 28 show a month with no searches, 10 of them in August 2026 itself *(Critic: SEO 3)*. They include "digital marketing for logistics companies", "logistics marketing agency", "logistics website design" and "logistics company branding"; Discover adds "digital marketing agency for logistics companies" (10 to 100 in India and the UAE), which Google's autocomplete offers for "digital marketing for logistics" *(Critic: proof 14)*. India is a little bigger, and its five phrases at 100 to 1K are not ours to win with a marketing page (see "Read this first").
3. **What it can bring, plainly: about 2 enquiries from search in the first 12 months (likely 1.8, range 0.2 to 7), from India, and most likely no client from search in year one.** None is counted from the UAE or the rest of the Gulf until a Google read located there shows a `.in` agency page on page 1 (R1). A good year (the page at #3 in India from February) brings about 6 *(Critic: SEO 3)*. The vertical is worth doing anyway, for three reasons that don't depend on volume: a logistics client buys a bundle; the page is the landing page outreach to UAE couriers, forwarders and cargo firms needs; and the field's proof is thin (13 of 371 ranking pages on our Bing reads name a real logistics client).
4. **Build one page and one post:** `/industries/logistics`, titled **"Digital Marketing Agency for Logistics Companies"** (48, place-free), shipped held and opened in the week of 9 Nov (D69); and **LG1 "Logistics Marketing Strategy for Couriers and Forwarders"** (56), dated by the URL budget. **W7** (logistics website design, already planned) follows when zajel.com is fixed. Logistics FAQs go on the app and software pages, which own the 100 to 1K app and software searches. 2 new URLs in push 26, 1 later.
5. **Not built, and why:** no nested buyer pages (one logistics client; the code gate needs two published client case studies per buyer; every buyer phrasing but "freight forwarding marketing" has no data). No UAE, Dubai, city or country pages on marketlube.in (no searches; SEO-KEYWORDS rule 4 gives Dubai service intents to marketlube.ae). No logistics web design, app or software page (one build of the three each would need). No logo, profile-template or movers pages. LG2 only on its two triggers *(Critic: SEO 9)*.
6. **The UAE test the IT plan asked for: not answered yet.** Every UAE reading in revision 1 came through DuckDuckGo from an Indian connection, and for searches without a place in them those reads were placed by the connection, not by the region setting: the same method returned Coimbatore couriers for "courier service" and Indian logistics firms for "logistics website". So we don't know what UAE searchers see for the place-free logistics searches. Until a Google read located in Dubai says otherwise (R1), the forecast counts no UAE or Gulf ranking, the page keeps its UAE FAQ and AED prices because outreach needs them, and logistics adds no evidence either way to D42 or D48 *(Critic: SEO 1)*.
7. **Proof is the limit.** The page passes its code gate on ZAJEL's case study and holds two distinct proof subjects (ZAJEL and Tagus Global's brand guidelines, if D71) against PRACTICES' three; D72 asks to launch below the line with a day-90 exit *(Critic: proof 15)*. ZAJEL is a single point of failure for the gate and for outreach to its competitors, so ask 12 goes out before push 26 deploys (G29c) *(Critic: SEO 13)*. A second logistics client (G29a, G29b) or one approved ZAJEL figure (G29d) would raise the page's conversion more than any extra page could raise its traffic.
8. **Urgent, outside our repo:** zajel.com, the site we built and our SEO client, still tells search engines it lives at `http://localhost:3000` (canonical, `og:url`, robots.txt's Host and Sitemap lines, all 26 sitemap URLs; re-read 9 Oct, 16:27 IST). It blocks W7, the case-study re-shoot (N23), any SEO line about zajel.com and ZAJEL's own search data. Owner: D14 (G29g).
9. **Urgent, ours:** post C23 (UAE e-invoicing) misstates the air cargo exclusion; fix it this week, outside push 26 (§10.4b) *(Critic: SEO 15, proof 1)*.
10. **Founder, about an hour:** D69 to D73, G29a and G29b, G29c (ask 12, now with a logistics line), G29g (zajel.com's fixes), G29k (the Cowork run), G29l (optional). Every item runs on its default until answered.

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

Place-named phrases: 114 (86 Dubai- or UAE-named, 12 Kerala-named, 12 India-named, 4 Gulf-named), no data in any of them. Place-free phrases: 70, of which 36 have data somewhere. Discover found no UAE idea at 100 to 1K. The only UAE top-of-page bid among the 184 is "logistics website" (Rs 62 to 170); India's highest are "logistics lead generation" (Rs 599), "logistics software development company" (Rs 415), "digital marketing for logistics companies" (Rs 300) and "logistics marketing agency" (Rs 150, the one Medium competition among the marketing phrases).

**The 10 to 100 band reads as a floor at this level** *(Critic: SEO 3)*: in the UAE, 14 of the 28 rows at 10 to 100 show a month with no searches (the three-month or year-on-year change is -100% or "∞"), 10 of them in August 2026 itself, among them "logistics marketing agency", "seo for logistics companies", "logistics company branding", "logistics company website design", "logistics lead generation" and "logistics marketing ideas" (`raw/vol-uae-13_22_41.csv`, re-parsed with `critique-tools/rawread.py`). Kerala shows the same band as all of India on 24 of the 31 phrases India has at 10 to 100; for a state with about 3% of India's people, that means the band is acting as a reporting floor (assumption: either Planner floors small sub-national values, or Kerala supplies much of India's searches; neither is national buyer demand).

### 2.2 The founder's four phrases

| As typed (9 Oct, about 13:00 IST) | Closest measured form *(Critic: proof 14)* | What we do with it |
|---|---|---|
| logistics company marketing agency in uae | not measured as typed; "logistics marketing agency in uae" and every "... in uae / in dubai" form: no data | not targeted on .in (no searches; rule 4); its place-free form "logistics marketing agency" (10 to 100 in India, Kerala, the UAE, Saudi Arabia) is in the page's capsule and copy; a founder watch row in SEO-KEYWORDS §4's Dubai and UAE set, read once `.ae` v0 is live *(Critic: SEO 4)* |
| logistics company website designing and development agency in UAE | not measured as typed; all 20 UAE-named web wordings: no data | not targeted on .in; "logistics web design agency" (10 to 100 in India, Kerala, the UAE) heads the page's website section *(Critic: SEO 5)*; "logistics website design" (10 to 100 in all six) goes to W7; a founder watch row as above |
| digital marketing service for logisitcs company | not measured as typed; unknown to autocomplete. Autocomplete offers "digital marketing agency for logistics companies" for "digital marketing for logistics" (Discover: 10 to 100 in India and the UAE) | **the page's title and H1**; tracked as typed (K169) |
| designing and creative agency for logistics company | not measured as typed; "logistics creative agency" and "logistics branding agency": no data | the brand H2 "What should logistics company branding and creatives cover?" on "logistics company branding" (10 to 100 in five markets) *(Critic: SEO 7)*; tracked as typed (K170) |

All four go into Planner round 2 as typed (P9).

### 2.3 Hypotheses written before the run, and what the run decided

Each hypothesis and its threshold were written before the run (`cluster-summary.csv`, columns `hyp_*_before_run` and `confirm_rule`). The table keeps the ones that set a page decision.

| Hypothesis (before the run) | Threshold that decides it | Measured, 9 Oct | Verdict | Decision |
|---|---|---|---|---|
| A logistics marketing hub has its own demand | 1 hire wording other than "logistics marketing" at 100 to 1K, or 3+ hire pools at 10 to 100 in one market | India: 8 hire pools at 10 to 100; UAE: 9 at 10 to 100 (7 clean hire wordings) | passed in India and the UAE | build `/industries/logistics` |
| UAE- or Dubai-named agency demand exists | refuted if any such wording reaches 10 to 100 in the UAE | all 86 Dubai- or UAE-named wordings in the 184 (20 web, 14 app or software, 52 marketing, brand, video and other): no data in any market *(Critic: SEO 18; revision 1 printed cluster counts)* | held (no demand) | no UAE-named page or title on .in; rule 4 not triggered |
| Kerala-, India-, Qatar- or Saudi-named demand exists | 10 to 100 in its own market | all 28: no data | held (no demand) | no place in the title or H1 (D70) |
| A courier buyer page | 2 courier client case studies; demand for its wording | "courier company marketing", "digital marketing for courier companies": no data | held | a buyer block on the page, no page |
| A freight forwarder buyer page | 2 forwarder case studies; demand orders the sections | "freight forwarding marketing" 10 to 100 in India and Kerala; "marketing for freight forwarders" no data | partly held | a buyer block, no page (0 forwarder clients) |
| Door-to-door cargo marketing is searched | refuted at 10 to 100 anywhere | no data, every form | held | outreach and ads, not search; a buyer block on what their customers search |
| SEO deserves a section | a hub H2 at 10 to 100; a post at 100 to 1K | "seo for logistics companies", "logistics seo" 10 to 100 in India, Kerala, the UAE | held | an H2 on the page, no post |
| Lead generation deserves a section | two pools at 10 to 100 | one pool ("logistics lead generation", India Rs 599, UAE) | rule failed | **an FAQ, "Do you run lead generation for logistics companies?", not a section** *(Critic: SEO 6)*; round 2 re-measures (P1) |
| Website demand supports W7 and a web section | W7 at 2+ pools at 10 to 100; a page needs 3 logistics site builds | 7 web wordings at 10 to 100 in India and the UAE; "best / top logistics websites" 10 to 100 | met for W7; 1 build of 3 | W7 ships; the page's website H2 takes the hire wording "logistics web design agency" *(Critic: SEO 5)* |
| App and software demand | an app-page section at 100 to 1K in India; a page at 3 builds | "logistics app development company" and "logistics software development company" 100 to 1K in India | held | FAQs on the app and software pages; no industry-by-product page (IT plan §2b.3) |
| Branding and creative demand | a hub H2 at 2 pools of 10 to 100 | "logistics company branding" 10 to 100 in five; "logistics branding" 100 to 1K in India (galleries, mixed) | demand exists, small | an H2 whose words carry "logistics company branding" and "creatives" *(Critic: SEO 7)* |
| A strategy post | one post at 2+ pools of 10 to 100 | 6+ pools ("logistics marketing ideas" 10 to 100 in all six) | held | LG1 |
| Company profile and brochure | template searches: skip as targets | "logistics company profile design" 10 to 100 in all six; Bing: templates 10 of 10 | held as templates | one sentence on the page; **LG2 only on R6 and real work** *(Critic: SEO 9)* |

### 2.4 What the vertical can bring (recomputed: Critic, SEO 3 and SEO 1)

Buyer searches a month for the pages we can build now, **counted once per Planner pool and with the owners the plan's own keyword map gives them** (floor / geometric midpoint / Planner's midpoint; `plan-tools/forecast_v2.py`, rows in `plan-tools/forecast-v2-rows.csv`, output in `plan-tools/forecast-v2.txt`):

| Owner | India | UAE | Qatar, Saudi Arabia, Oman + Bahrain + Kuwait | Revision 1, India / UAE (mid) |
|---|---|---|---|---|
| `/industries/logistics` | 152 / 487 / 762 | 105 / 343 / 536 | 72 / 279 / 441 | 798 / 539 |
| LG1 (strategy) | 85 / 271 / 425 | 42 / 142 / 222 | 58 / 199 / 312 | 272 / 142 |
| W7 (website design) | 52 / 168 / 262 | 52 / 168 / 262 | 52 / 184 / 290 | 48 / 48 |
| App and software FAQs (unchanged; real demand, rarely won by an FAQ) | 515 / 1,635 / 2,580 | 125 / 409 / 640 | 60 / 208 / 328 | |

**What changed from revision 1, each an assumption made explicit:**
- **Pools:** Planner shows one figure for close variants, so "marketing for logistics company" and "... companies", "digital marketing for logistics" and "... companies", "freight forwarding marketing" and "marketing freight forwarding", three freight-forwarding strategy wordings and three target-market wordings count once each, at the highest band any member shows in that market (the pairings are judgements).
- **Owners:** "logistics marketing" moves to LG1 (the SEO-KEYWORDS row gives it to LG1); five web wordings ("logistics company website design", "website for logistics company", "transport", "courier" and "cargo website design") move to W7 (the SEO-BLOG-PLAN row gives them to W7); "logistics pr agency" is dropped (we don't sell PR).
- **Click-through:** the page gets the IT plan's commercial factor (0.595: #1 organic click-through on commercial searches is 11.91% against 20.02% for all intents, IT `forecast.md`), and "#10" becomes **#8, the foot of Google's nine-result first page** (the IT Google read of 9 Oct: 9 organic results on 25 of 26 searches).
- **Place:** **the UAE, Qatar, Saudi Arabia and Oman, Bahrain and Kuwait all sit beyond page 1 (0.2%)** in every case until R1; revision 1 placed the Gulf outside the UAE at #10 with no read of it at all. Posts stay at #10 in every market, as in revision 1 (guides travel across borders more readily: assumption; India-only posts would cut 45 clicks and 0.3 enquiries).

**The first 12 months (Nov 2026 to Oct 2027; the page ranking from February 2027, posts from March):**

| Case | Page clicks | Post clicks | Enquiries | Clients |
|---|---|---|---|---|
| **Likely:** the page at #8 in India, beyond page 1 in the Gulf; posts at #10; mid volumes and rates | 40 (29 India, 11 Gulf) | 73 | **1.8** (0.2 to 6.7) | 0.2 to 0.6 |
| Low volumes: band floors, same positions, mid rates | 12 | 22 | 0.6 | 0.1 to 0.2 |
| Not on page 1 anywhere | 16 | 73 | 1.0 | 0.1 to 0.3 |
| **Good:** the page at #3 in India from February | 168 | 73 | **6.3** (0.8 to 22.8) | 0.6 to 1.9 |
| Revision 1's likely case, for comparison | 99 | 47 | 3.7 (0.5 to 13.5) | 0.4 to 1.1 |

Ranges in brackets run from band floors at the low enquiry rates to Planner's midpoints at the high ones, at the same positions (revision 1's method). Enquiry rates are the IT plan's (1.5%, 3.5% and 8% of page visits; 0.2%, 0.6% and 1.5% of post visits); clients 1 in 10 to 3 in 10 enquiries. The SEO critique's own recomputation landed at 1.7 with posts held at revision 1's 47 clicks; moving the eight wordings to LG1 and W7 lifts the posts to 73 clicks and the total to 1.8 *(Revision)*.

**Ceilings a month, for the page, LG1 and W7 only** (mid volumes; every market at one position; the page with the 0.595 factor; the app and software FAQ rows left out, since an FAQ rarely wins them) *(Critic: SEO 18)*:

| If every row held | Page clicks | Post clicks | Enquiries a month |
|---|---|---|---|
| #1 | 128 | 219 | 5.8 (0.7 to 21.2) |
| #3 | 40 | 68 | 1.8 (0.2 to 6.6) |
| #8 | 7 | 12 | 0.3 (0 to 1.2) |

**Said plainly:** from search, the logistics vertical most likely brings one or two enquiries in its first year and no client; a good year brings about six enquiries and one or two clients; the ceiling, at #1 in every market for everything we can honestly build now, is about six enquiries a month. That is less than a tenth of the IT plan's first-year median (23 enquiries). The page earns its place as the outreach landing page and as the home of real logistics proof, not as a traffic source. All positions and timings are assumptions: no Google read exists.

### 2.5 Hypotheses still open, the test for each, and the threshold

Google's first page holds nine organic results (the IT read: 25 of 26 searches), so every threshold below counts nine places *(Critic: SEO 2)*. India reads use Cowork's normal view from Kozhikode (not personalised; it worked for the 26 IT reads). Dubai reads use Google Ads' Ad Preview and Diagnosis tool in the Planner account (location "Dubai, United Arab Emirates", English, mobile), a results API, or D41's tracker set to Dubai, with the location each page states recorded (assumption: the tool shows organic results for the chosen location; the first control confirms it). Cowork cannot sign out of Chrome, and signed in it is placed in Kozhikode (the IT read's report, 9 Oct).

| ID | Hypothesis | Test | Threshold and what it changes |
|---|---|---|---|
| **R1** | **Blocking for any UAE or Gulf number in the forecast; not for the build.** A marketlube.in agency page can rank for UAE searchers on the place-free phrases | Dubai method. **Controls first** (R5); then "digital marketing agency for logistics companies", "logistics marketing agency", "digital marketing for logistics companies". Per search: map pack (yes or no), AI Overview (yes or no), and each organic place with its type (agency or industry page, guide, directory or list, other), its domain, and whether it shows a UAE address or +971 (N41) | **2 or more agency or industry pages of firms with no UAE address on page 1 for at least two of the three searches:** the UAE returns to the forecast (beyond page 1 to month 6, #8 after). **0 or 1 on every search:** the UAE is an outreach market for logistics on `.in`; the page keeps its UAE FAQ and AED prices, and the read goes to D42 and D48 *(Critic: SEO 2)* |
| R2 | "digital marketing for logistics companies" is a guide search on Google too | India method; Dubai method once R1's controls pass | 6 or more guides of the 9 in India (and in the UAE, if read): LG1's quick answer and its first H2 carry the phrase as a secondary; the page keeps its title (it holds the words). 6 or more agency pages: no change |
| R3 | "logistics website design" is a gallery and guide search | India method (Dubai if read) | 5 or more galleries, templates or guides of the 9: W7 as planned. 6 or more agency service pages: W7 gains one short "who should build it" section linking the page (it stays a guide) |
| R4 | The app and software heads go to app firms' service pages | India: "logistics app development company" | as expected: the app page's FAQ confirmed; never a page of its own |
| R5 | **The controls** that show the Dubai read is placed in Dubai | Dubai method: "courier service", "freight forwarder" | the read counts only if 7 or more of the 9 organic places on each control are UAE firms or UAE pages; else it is discarded and noted. (Revision 1's control, "logistics marketing agency dubai", names Dubai and returns UAE agencies on any index, so it couldn't tell a located read from an unlocated one) *(Critic: SEO 2)* |
| **R6** | "logistics company profile design" has guide or agency intent on Google | India and Dubai methods | **3 or more guides or agency pages of the 9:** LG2's first gate passes (it still needs real work, G29e or G29h). Fewer: LG2 is dropped and the page's one profile sentence stays *(Critic: SEO 9)* |
| **R7** | Google agrees with the Bing counts the page and LG1 print | Dubai method: B01 "freight forwarder in dubai", B04 "door to door cargo from dubai to india", B05 "logistics company in dubai", B12 "تخليص جمركي دبي" | the page and LG1 print Google's counts with their date; Bing's stay only as a second source where the two agree. Until the read lands, the Bing labels stay as written *(Critic: SEO 12)* |
| P1 to P9 | Planner round 2 (about 47 phrases, same six locations; N41) | §10.11 | **P1** either lead-generation phrase at 10 to 100+ in India or the UAE: the lead-generation FAQ names it in its first sentence · **P2** a web hire wording at 100 to 1K in India: it leads the website section's copy · **P3** a courier, shipping or forwarding marketing wording at 10 to 100+: the buyer blocks reorder by demand · **P4** a packers-and-movers wording at 100 to 1K in India: a movers niche flagged to the founder (no client today) · **P5** three or more UAE lane phrases at 1K to 10K: LG1 prints the bids and a "Google Ads for cargo companies" post becomes a candidate · **P6** a trust phrase ("fiata membership uae", "aeo certification uae") at 10 to 100+ in the UAE: LG3 is planned · **P7** "logistics company profile" or "company profile for tender" at 100 to 1K anywhere: LG2's demand case strengthens (its R6 and real-work gates still apply) · **P8** the cost wordings (delivery, courier and logistics app and software cost) at 10 to 100+: recorded for IT1's owner (the IT release), since the page already links IT1 from its portals section; no logistics page changes · **P9** the founder's four phrases as typed: recorded in §2.2 and on K169 and K170 *(Critic: proof 14)* |
| S1 | The page earns impressions for its own wordings | Search Console, page filter `/industries/logistics`, 28 days after Google indexes it | impressions for 3+ of its 5 head wordings (K154 to K161's phrases) **and an average position of 30 or better on at least two:** page 1 in India is realistic by month 3 to 6. **No head wording better than 50:** plan for 6 to 12 months, build nothing new for logistics, and check indexing and internal links first *(Critic: SEO 4)* |
| S2 | The page is worth keeping indexed (D72) | the same, at day 90 | fewer than 20 impressions in 28 days on the logistics query group for the page **and** no third proof subject: the page goes noindex and stays live for outreach. 20 or more: one logged 90-day extension |
| S3 | The UAE is worth more work | the same, Country = UAE | 20+ UAE impressions in 28 days at an average position of 20 or better: AED prices move higher in the copy and the UAE FAQ grows; 50+ a month: logged as input to D48 (marketlube.ae, 1 Dec). (This is Google's own data, so it counts for D48 where our Bing reads didn't.) |
| A1 | Real UAE demand for the place-free wordings (G29l, if run) | 30 days of Google Ads in the UAE, phrase match on "digital marketing agency for logistics companies", "digital marketing for logistics companies", "logistics marketing agency", "logistics web design agency" and "logistics company branding", English, capped at ₹10,000, landing on `/industries/logistics` | fewer than 100 impressions across the five: the UAE is an outreach market for logistics, closed for search. 300 or more, with hire wordings in the search-terms report: the UAE stays in the page's scope and ads become its UAE channel. The thresholds are judgements from Planner's bands, not a measured click rate *(Critic: SEO 11)* |

---

## 3. Competition, and where we win first

### 3.1 Who holds page 1 (Bing through DuckDuckGo, 9 Oct 2026, from an Indian connection; 60 reads, 371 distinct ranking URLs; Google unread)

| Search family | Who holds the top 10 | What it means for us |
|---|---|---|
| Place-free agency searches with the "Arabia" setting ("digital marketing for logistics companies", "logistics marketing agency", "seo for logistics companies") | US logistics specialists (Logistics Marketing, Spiral, Fronetics, Logistix) and US generalists' industry pages (WebFX, SEO.com, Marcel Digital), plus long guides; 5 of 100 places show any UAE address, no `.ae` domain | **Bing's results as placed in India; the UAE is unread** *(Critic: SEO 1)*. On these reads no Indian agency page on a `.in` address appears (our own home page shows only for the branded "marketlube zajel"); the three Indian agencies on the title phrase's read (quadrilite.com, noseberry.com, aqlix.com) use `.com` domains and list UAE contacts. The guides run 1,500 to 6,000 words in the buyer's language (RFQs, lanes, shippers) |
| Agency searches with the India setting | Clutch's India transportation list at #1 on 4 of 6; Indian agencies' industry pages: brandstorydigital.in (#1 for "logistics marketing agency", 6,420 words, 99.2% the same text as its construction page), lapaone.com, webzenia.com (an anonymised logistics case study), adsomia.com (a Trivandrum agency's buyer's guide with India price bands, no client) | the bar for substance is low; a named Dubai courier with a live site, portal and app is near the top on proof |
| Dubai- and UAE-named agency searches (no demand) | UAE agencies' `.ae` industry pages (GCC Tech, TEMS, ENH, Shaaz, Bird) and Clutch UAE; Indian pages only as guides or city-matrix pages | not ours on .in (rule 4); nothing lost. These name the place, so they return UAE firms on any index |
| "logistics website design" and other place-free web searches | 99designs, Dribbble, Webflow, template lists (6 of 10 galleries) | W7, a guide with a real build, not a service page; a Dribbble or Behance shot of zajel.com once ZAJEL agrees in writing (§7) |
| "logistics marketing" (India 100 to 1K) | guides, 16 of 20 places | LG1 |
| App and software heads | app firms' service pages with USD price tiers, 2,000 to 7,000 words, rating markup (17 of 20) | the IT pages' FAQs; not winnable as heads in 12 months (assumption) |
| Logo, profile and brochure searches | logo makers, template sites (10 of 10) | skip as targets |

**What almost nobody has:** a named logistics client with live work (13 of 371 URLs; on the seven "Arabia" marketing reads, 1 of 17 agency pages: bird.ae's Aramex study, seen only in snippets); a dated result from a logistics engagement (none); AED prices on a marketing page (2 of 17); screens of a real logistics system (none outside app firms' mock-ups); an Arabic version (none of the 16 readable "Arabia" marketing pages).

### 3.2 The UAE test: does an industry vertical behave differently from IT? (rewritten: Critic, SEO 1)

| Question | IT (IT plan §3.2) | Logistics (this run) |
|---|---|---|
| Do UAE searchers name the place? | yes: the big UAE IT searches are "... dubai" and "... uae" heads | **no, on Planner's evidence:** all 86 UAE-named phrases have no data; 28 place-free phrases have 10 to 100 in the UAE (14 of them with a zero month) |
| Who holds what UAE buyers type? | no `.in` site in 200 slots; 77% of agency pages show a UAE address | **unknown: our reads were placed in India** (§2.5 R1). On those India-placed "Arabia" reads, 5 of 100 places showed any UAE address; the Indian agencies that appear use `.com` domains and list UAE contacts; across 22 place-free "Arabia" reads (220 places), `.in` addresses appear three times (a guide on tring.co.in, Ekart's home page, and our own home page for the branded "marketlube zajel"), never as another Indian agency's page (fit.md §4.3 had said so; revision 1 dropped it) |
| Can a .in page compete? | not for the heads, without a UAE presence ("Indian sites with no UAE office rank only where the search says India") | **unknown:** no UAE-located read exists |
| Does the vertical need marketlube.ae (D42)? | yes, for about 80% of the measured IT value | **unknown; logistics adds no evidence to D42 or D48** until R1 or S3 |

**The evidence that the reads were placed in India** (`critique-raw/ddg/control-reads.txt`, 9 Oct, 16:07 IST, the same script and the "Arabia" setting): "courier service" returned Justdial's Coimbatore list, Delhivery, DTDC and seven more Indian results, none from the UAE; "freight forwarder" returned IndiaMART Coimbatore and Indian forwarders among global pages; "customs clearance" returned Chennai Customs and ICEGATE. Revision 1's own "logistics website" read returned Mahindra Logistics, Allcargo and Ekart. *(Revision:)* Google's autocomplete behaved the same way for us: "digital marketing for logistics" with `gl=ae` returned the same ten completions as with `gl=in`, ending in "... kerala", "... trivandrum", "... calicut" and "... kochi" (`suggest/suggest.json`). The 12 buyer reads (B01 to B12) all name Dubai, the UAE, Jebel Ali or Sharjah, so they return UAE firms on any index and stay valid as Bing's reads of those searches.

Two cautions remain: Bing is about 4% of UAE searches (StatCounter, September 2026, as the IT plan quotes it), and the UAE's absolute numbers are small whichever engine is right.

### 3.3 Where we win first (timings counted from the day Google indexes the page; assumptions)

| Order | Where | Why it's winnable | What it needs |
|---|---|---|---|
| 1 | Bing, for the ZAJEL case study and the new page | "marketlube zajel" shows our home page, not the study: Bing hasn't indexed it | IndexNow and a Bing URL submission of `/case-studies/zajel` and `/industries/logistics` on the opening day |
| 2 | India: "digital marketing agency for logistics companies", "logistics marketing agency", "digital marketing for logistics companies" | Clutch, a 99% template and generic industry pages; our proof is better | the page opened in the week of 9 Nov, linked from 7 service pages, the Dubai and GCC pages and the ZAJEL study, plus one body link from an indexed page; **page 1 possible but not likely by month 3, plausible by month 6** if the site's own Kerala pages are ranking by January (§3.4) *(Critic: SEO 4)* |
| 3 | "logistics marketing strategy", "logistics marketing ideas", "how to market a logistics company" | guides only, mostly US | LG1 with first-party data no US guide has (our search reads and the 41-site check); 6 to 12 months; it queues behind IT posts (§9.2) |
| 4 | The UAE, same place-free phrases | **not forecast until R1** *(Critic: SEO 1)* | R1's located read; G29l's test if you run it |
| 5 | "logistics website design" | galleries; guides with a real build get in | W7 after zajel.com's fixes; a Dribbble shot for the gallery results once ZAJEL agrees in writing |
| Not in 12 months | the app and software heads; UAE-named phrases; logo and template searches | app firms' long pages; no demand; tools | IT pages' FAQs; nothing; nothing |

### 3.4 Ranking in 3 to 6 months, phrase by phrase (new: Critic, SEO 4)

Counted from indexing, assumptions all. Today Google has indexed about 29% of the site (34 of 118 known URLs on 4 Oct, TASKS O7; not re-read) and Bing 2 URLs (K10); on 9 Oct marketlube.in was on page 1 for none of 26 of its own home-market IT searches (the IT Google read's README).

| Search | Owner | In 3 to 6 months | Why |
|---|---|---|---|
| logistics company marketing agency in uae (the founder's) | none on `.in` (rule 4) | **No** | no data in any market for any UAE-named form; a Dubai service intent; not targeted on `.in` by design |
| logistics company website designing and development agency in UAE (the founder's) | none on `.in` | **No** | the same |
| digital marketing service for logisitcs company, in the form autocomplete offers: "digital marketing agency for logistics companies" (the founder's) | the page's title | **India: possible, not likely by month 3; plausible by month 6** if the site's own Kerala pages are ranking by January. **UAE: unknown, unlikely** | Google unread; the site's Google visibility on 9 Oct; Bing indexes 2 URLs |
| designing and creative agency for logistics company (the founder's) | the brand section | long tail at most | no data; the brand H2 now carries "branding" and "creatives" |
| logistics marketing agency, digital marketing for logistics companies (India) | the page | as the title row | Bing's India field is Clutch, a 99% template and guides |
| logistics website design | W7 | **No** | W7 waits on zajel.com's fixes (D14, unanswered since 7 Oct) |
| logistics marketing strategy | LG1 | 6 to 12 months | posts queue behind IT posts |

---

## 4. The page set

### 4.0 The decisions this section takes

| Question | Decision | Why |
|---|---|---|
| An industry page? | **Yes**, `/industries/logistics`, the 13th industry | the hub rule passed in India and the UAE (§2.3); the landing page outreach needs; ZAJEL's case study passes the code gate once it carries the slug |
| Its title? | **"Digital Marketing Agency for Logistics Companies"** (48, renders on its own); H1 kicker the same words | the wording Google's autocomplete offers for "digital marketing for logistics", closest to the founder's third phrase *(Critic: proof 14)* (Discover: 10 to 100 in India and the UAE); its Bing results are agency pages and directories; its words also cover "logistics marketing agency" (Rs 150) and "digital marketing for logistics companies" (Rs 300). Not the fit step's "Logistics Marketing Agency for Courier and Freight Firms" (courier and freight agency wordings have no data) nor the demand step's "Digital Marketing for Logistics Companies \| Marketlube" (a guide search on Bing) |
| A place in the title? | **No** (D70) | every place-named form has no data; in Kerala "logistics" means jobs and courses (Trends: logistics jobs 54, logistics course 33, logistics marketing 1.1) |
| Nested buyer pages? | **No**; four buyer blocks on the page | 1 client (the gate needs 2 per buyer); no demand for courier, cargo or shipping marketing wordings |
| UAE or Dubai pages? | **Not on .in**; on .ae only after v0 and a second UAE logistics client, and noindex while UAE-named wordings show no data | rule 4; no demand; §4.1 *(Critic: SEO 17)* |
| A logistics web design, app or software page? | **No**; W7 and two FAQs | 1 build of 3; IT plan: no industry-by-product pages |
| Posts? | **LG1 in cut B, W7 when zajel.com is fixed, LG2 only on R6 and real work**; the rest on triggers (§5) | 6+ strategy pools; W7's own gate; LG2's template-heavy page 1 *(Critic: SEO 9)* |
| Indexable now? | **Held at first, opened in the week of 9 Nov (D69)**: cut A ships the page noindex and off every site-wide list, live by direct link for FLOW and outreach; it opens in the first slot of the week of 9 Nov, ahead of that week's IT posts | the pace rule (IT plan §2b.4) holds new money pages until 80% indexed and gives IT first claim on the weekly budget (D68); held, the page spends no slot until its named week *(Critic: SEO 4, proof 11)* |

### 4.1 What lives where, and why

| Item | marketlube.in now | Waits for marketlube.ae (D42, D48) | Waits for more logistics clients or proof |
|---|---|---|---|
| The industry page | yes: place-free, ZAJEL's proof, AED beside INR, one UAE FAQ | a UAE logistics section on `.ae`'s web or app page (v1), with ZAJEL as its permissioned example (ask 12) | a third proof subject by day 90 (D72) |
| UAE- or Dubai-named logistics pages | never (rule 4; no searches) | "Marketing and Websites for UAE Logistics Companies" (50), only after v0 and a second UAE logistics client: a conversion page, not a traffic page (the phrasings have no data); under 20% shared sentences with the .in page; no UAE address or LocalBusiness. **If it is built, it owns the place-free logistics intent for UAE searchers and the `.in` page's UAE FAQ links to it; while UAE-named wordings show no data, it ships noindex as a sales page** *(Critic: SEO 17)* | a second UAE logistics client |
| Buyer pages (couriers, forwarders, cargo, 3PL) | blocks on the page only | no | 2 published client case studies per buyer, a dated intent check (Google's page 1 showing that buyer's agency or guide pages), 700+ words of its own (PRACTICES §2.4) |
| Logistics web design, app or software pages | no: W7 and the IT pages' FAQs | no | 3 logistics builds each, and for app and software a founder decision on the IT plan's rule |
| ZAJEL's story | the case study, linked from the page | on `.ae`'s "UAE work" page (v0), canonical on one domain with a card on the other (KEYWORDS §2) | ZAJEL's written OK for `.ae` (ask 12) |
| Results figures | none (none on file) | | ZAJEL's OK and its own data (G29d) |

Revision 1's line "marketlube.ae is not needed for logistics" is withdrawn; logistics is not cited in D42 or D48 *(Critic: SEO 1)*.

### 4.2 `/industries/logistics` (new, push 26)

| Field | Spec |
|---|---|
| URL | `/industries/logistics` (a new `IndustrySlug`; the route exists as `/industries/[slug]`) |
| Title | **Digital Marketing Agency for Logistics Companies** (48; renders on its own: with the suffix it would be 61). Unchanged, re-measured |
| H1 | tagline "Logistics." with the kicker **"Digital marketing agency for logistics companies"** (48) inside the same H1; no place, as the title |
| Eyebrow | **"Logistics marketing · UAE, the Gulf & India"** (43), replacing the template's "Logistics marketing · Kerala & the Gulf": no logistics client exists in Kerala or India, and in Kerala "logistics" means jobs and courses (D70's own reason) *(Critic: SEO 8)* |
| Meta (157) | Digital marketing agency for logistics companies: websites, customer portals, apps and SEO, from the team that designed ZAJEL's customs portal. See the work. (Unchanged, re-measured) |
| Capsule (3 sentences) | §10.3: a growth partner founded in Calicut in 2022 that works as a logistics marketing agency; **"Our logistics client so far is ZAJEL"**, with the scope as our team reports it; UAE hours, no UAE office *(Critic: proof 2)* |
| H2 outline | template: "Where logistics marketing leaks." (four challenges) · "What we do about it." (six fixes; lead overridden) · **content H2s:** "What should you expect from a logistics web design agency?" (58) *(Critic: SEO 5)* · "When does a courier need a customer portal or an app?" (53) · "How does SEO work for a logistics company?" (42) · "What should logistics company branding and creatives cover?" (59) *(Critic: SEO 7)* · "How does marketing differ for couriers, forwarders, cargo firms and 3PLs?" (73; four buyer blocks) *(Critic: SEO 7, proof 2)* · template: "Four steps. No guesswork." (lead overridden) with the targets band · "Logistics work." (ZAJEL's study, Tagus Global's book, the AI film) · "Reading for logistics teams." · "Logistics marketing, answered." (eight FAQs). Revision 1's "How do logistics companies win new business online?" is gone: it was LG1's question with no logistics proof behind it *(Critic: SEO 6)* |
| Facts only it has | our read of Bing's results for 12 shipper searches (the lane search: 10 of 10 on cargo companies' own sites, eight lane pages and two guides; nine generic searches: directories and lists 53 of 89 places; two Arabic searches: 15 of 20 company pages) *(Critic: proof 5)*; our check of 41 UAE logistics home pages (32 quote forms, 3 instant quotes, 26 tracking, 6 customer logins, 13 any credential, 0 AEO, 4 of 33 English-search firms with Arabic against 10 of 10 Arabic-search firms); the FreightWaves and Logixboard survey (80% of shippers who answered want a tracking portal, 52% left a provider over tracking; respondents' countries not stated) *(Critic: proof 9)*; Freightos' 2018 test of the top 20 forwarders' air freight quotes (57 hours; 72% failed to quote); ICP's AEO requirements and count (three years; more than 133 companies at the end of Q1 2025) *(Critic: proof 7, 16)*; Dubai Customs' Green Corridor via Hatta (12,000 declarations in March to nearly 100,000 in April 2026) *(Critic: proof 7)*; eSupply's supplier registration (dubai.ae) *(Critic: proof 7)*; ZAJEL's portal, app, site, film and review count, each with its label; Tagus Global's livery mockups; our "from" prices from `prices.ts` with the tax line |
| FAQs (8) | UAE work (pitch) · timelines (**informational**, from `prices.ts`) · cost with us (pitch, from `prices.ts` and `AT_COST`) · lead generation (pitch, new) *(Critic: SEO 6)* · a forwarder's quote form (no markup: a checklist is not a range, timeline, regulation or neutral comparison) *(Critic: proof 16)* · the UAE's AEO requirements (**informational**: a regulation, with ICP's date) *(Critic: proof 16)* · Arabic (pitch) · connecting tracking, rates and booking (pitch). FAQPage markup carries exactly the two informational ones |
| Schema | the template's: `Service` (serviceType "Logistics marketing", `BusinessAudience` "Logistics businesses", an `OfferCatalog` of the six fixes, `areaServed` from `site.ts`), `BreadcrumbList`, `FAQPage` (2 items: timelines, AEO); no `ItemList` (no /work projects), no `Offer` prices (their home is `/pricing` and the service pages), no `Review` or `AggregateRating` |
| Links out | `/case-studies/zajel`, `/case-studies/branding/tagus-global`, `/case-studies/drillshore-academy`, `/case-studies/clarix`, `/services/web-development`, `/services/custom-software-development`, `/services/app-development`, `/services/seo`, `/services/branding`, `/pricing`, `/ai-videos`, `/digital-marketing-agency-dubai`, LG1 and W7 (plain text until each is public), IT1, C23, `click-to-whatsapp-ads-guide`, `how-to-target-nris-facebook-ads`; outside sources: Air Cargo Week (Freightos), FreightWaves' PDF at `www.freightwaves.com`, ICP, Dubai Media Office, dubai.ae (eSupply) |
| Links in (once open) | the ZAJEL case study's and Tagus brand study's credits, `/ai-videos` (the film's industry), the Dubai and GCC pages' industries lists, the "industries we serve" row of 7 service pages, the app and software FAQs, `/industries`, the home grid (D73), the menus, `/work?industry=logistics`, LG1's first money link, W7, `llms.txt` and the sitemap (automatic). While held, every one of these shows the page's name as plain text or leaves it out (§10.2) |
| Person | `INDUSTRY_PERSON`: Althameem Ali (systems, software and SEO are his under KEYWORDS rule 3; the page's proof is systems) *(Critic: SEO 16)* |
| Words | about 2,600 of its own (2,643 by `revision-tools/overlap_v2.py`'s count of the copy's strings, headings and FAQs included; the new-business section went, two FAQs came; recount on the build day); on phones the four question rows and four buyer rows fold, every word kept in the HTML |
| Doorway test | with industry nouns masked, revision 1's copy shared 2.7% to 6.1% of its 8-word sequences with three live industry pages (`critique-tools/overlap.py`); **revision 2's copy shares 1.9% (education), 4.2% (construction and interiors) and 3.9% (real estate), all of it the template's own wrapper** (`revision-tools/overlap_v2.py`, `revision-raw/overlap-v2.txt`). A new lint keeps every industry page under 20% (§10.6) *(Critic: SEO 8)* |
| Gate status | code (`industryIndexable`): passes once ZAJEL's `industry.slug` is "logistics" (1 published case study) and `HELD_INDUSTRIES` no longer holds it; docs (PRACTICES §2.4): 1 or 2 proof subjects at launch (ZAJEL; Tagus Global if D71), 3 by day 90 (D72); PRACTICES §2.3: distinct intent (yes), dedicated pages rank for it (yes, on Bing), 3 proof points (2 distinct subjects: **D72 asks for the exception, written into §2.3**) *(Critic: proof 15)*, 700+ words (yes); pace rule: D69; title rule: D70 |
| What passes the gate fully | a third logistics proof subject: a new logistics client's case study or brand study (G29a, G29b), or ZAJEL's approved figures counted as a results chapter (G29d does not add a subject; it strengthens the one we have) |

### 4.3 LG1 `logistics-marketing-strategy` (new post, push 26 cut B)

Title "Logistics Marketing Strategy for Couriers and Forwarders" (56); meta (160) "Logistics marketing strategy for couriers and forwarders: what shippers search, the channels that win accounts and our check of 41 UAE logistics sites. Read on." (both unchanged, re-measured). H2s and brief in §5 and §10.5. Owns "logistics marketing strategy", its learn variants and "logistics marketing" (India 100 to 1K, mixed); links the page within its first 150 words. **It is now the citable home of the 41-site study:** an aggregate table (feature, count of 41, share) with a method box, naming no firm *(Critic: SEO 10, proof 13)*. Dated by the weekly URL budget after the page opens: likely late November or December (§9.2) *(Critic: proof 11)*.

### 4.4 W7 `logistics-website-design` (planned in wave 3; waits for zajel.com)

Title "Logistics Website Design: What Courier Sites Need" (49, as planned); meta (157) "Logistics website design: what courier and freight sites need, from AWB tracking to quote forms, with our check of 41 UAE logistics sites. See the checklist." (unchanged, re-measured). **It cites LG1's table instead of carrying the full 41-site table**, and adds zajel.com as the worked example when O1 lands *(Critic: SEO 10)*; its H2 "What do 41 UAE logistics home pages show?" becomes "How does zajel.com compare with 41 UAE logistics home pages?" (60). It names a firm only for a neutral, dated feature, alphabetically, under a method box, with PRACTICES §2.5's mention check (public, sourced, dated facts; no verdicts; an accuracy check), since the 41 are also the firms outreach will write to *(Critic: proof 13)*. It keeps "What belongs in the first screen?", which the page no longer asks *(Critic: SEO 5)*. Gate unchanged: zajel.com's fixes 1 to 5 live and re-read, so a reader who opens its source finds no localhost (O1, D14). Front matter gains `industries: ["logistics"]`.

### 4.5 Lines on existing pages (push 26)

| Page | Change | Owns |
|---|---|---|
| `/services/app-development` | new FAQ "Do you build apps for logistics and courier companies?" (no markup: a pitch answer), worded to what we published: "Our logistics app work so far is the ZAJEL app" *(Critic: proof 3)* | "logistics app development company" (India 100 to 1K), "courier app development", "delivery app development" (10 to 100) |
| `/services/custom-software-development` | new FAQ "Do you build software for logistics and freight companies?" (no markup), with the portal's published scope only (customs documents) *(Critic: proof 3)* | "logistics software development company" (India 100 to 1K, Rs 415), "freight forwarding software development" |
| 7 service pages | `relatedIndustries` gains "logistics": web development, custom software, UI/UX, app development, IT support, AI video production (ZAJEL), branding (Tagus Global) | links in (filtered by `industryIndexable` in `ServiceWork.tsx`, so nothing shows while the page is held) |
| `/digital-marketing-agency-dubai`, `/digital-marketing-agency-gcc` | `industries` lists gain "logistics" (a link, never an H2: rule 4; filtered by `industryIndexable` in `LocationPage.tsx`) | links in |
| `/case-studies/zajel` | `industry: { label: "Logistics & courier", slug: "logistics" }` | the code gate; a credit link once open |
| `/case-studies/branding/tagus-global` | `industry: { label: "Logistics, facilities & travel group", slug: "logistics" }` (D71) | the second proof subject |
| `/ai-videos` and the page's work section | ZAJEL's film gains `industry: "logistics"` (D71) | the film shows on the page |

C23's correction is no longer in push 26: it ships this week on its own (§10.4b) *(Critic: SEO 15, proof 1)*.

### 4.6 Not built, each with what would open it

| Page | Demand (9 Oct) | Opens when |
|---|---|---|
| `/industries/logistics/couriers`, `/freight-forwarders`, `/cargo-companies` | no data for courier, cargo or shipping marketing; "freight forwarding marketing" 10 to 100 in India and Kerala | 2 published client case studies for that buyer, a dated Google intent check, 700+ words of its own, a recorded decision; never before the industry page has 28 days of Search Console data |
| Any UAE-, Dubai-, emirate-, India- or Kerala-named logistics page on .in | none, all 114 place-named phrases | never on .in (rule 4, doorway policy); `.ae` as in §4.1 |
| A logistics web design page | 7 wordings at 10 to 100 | 3 logistics site builds |
| A logistics app or software page | 100 to 1K in India each | 3 logistics builds and a founder decision on the IT plan's no-industry-by-product rule; Google's page 1 showing logistics software firms we can match |
| Logo, company-profile template or brochure-template pages | 100 to 1K logo makers; 10 to 100 templates | never as pages (tools and templates hold them) |
| LG2, the company-profile guide (a post) | "logistics company profile design" 10 to 100 in all six; Bing: templates 10 of 10 | R6 (3+ guides or agency pages of Google's 9) **and** a real profile or brochure we made (G29e, G29h); otherwise dropped *(Critic: SEO 9)* |
| Movers or trucking content | "moving company marketing" 10 to 100 everywhere; "trucking company marketing" India and Saudi | a movers or trucking client, and round 2 showing 100 to 1K for a packers-and-movers wording |
| A Kerala logistics page | Kerala means logistics jobs and courses | never |

---

## 5. Posts, the useful ones first

Every post owns one measured intent and carries first-party data no one else has (CONTENT-AUTHORING §1). Posts follow the site-wide weekly URL budget, after IT's queue (D68; §9.2).

| Order | Post | The question it answers | Target query (measured) | Our data | Sources (read on the writing day) | When |
|---|---|---|---|---|---|---|
| 1 | **LG1** `logistics-marketing-strategy`: Logistics Marketing Strategy for Couriers and Forwarders (56) | Which channels, in which order, win a forwarder, courier or cargo firm new accounts in the Gulf and India in 2026? | "logistics marketing strategy" (10 to 100 in India, Kerala, the UAE, Saudi Arabia, O+B+K); also "logistics marketing ideas" (all six), "how to market a logistics company" (India, Kerala), "logistics marketing" (India 100 to 1K, mixed), "freight forwarding marketing strategy", "how to get customers for courier business" (India, High competition), "social media marketing for logistics companies" (India, Kerala, O+B+K) | our Bing read of 12 shipper searches (B01 to B12; Google's counts if R7 lands); **the 41-site study's aggregate table with a method box, naming no firm** *(Critic: SEO 10, proof 13)*; Google's suggestions for lanes and for "logistics company in dubai" (careers); ZAJEL as one worked example (scope reported, review count labelled); round 2's customer-side table if N41 has run | FreightWaves and Logixboard 2024 (respondents' countries not stated; the PDF at `www.freightwaves.com`) *(Critic: proof 9)*; Freightos 2018 (Air Cargo Week: top 20 forwarders, air freight, posing as a US e-commerce firm) *(Critic: proof 9)*; DataReportal Digital 2026 UAE (LinkedIn 10.0 million members); the 95:5 rule (Marketing Week); Dubai eSupply (dubai.ae); Dubai Media Office 17 May 2026; Khaleej Times and The National, 8 Sep 2026; EZDubai and Euromonitor, 28 Sep 2026 (UAE e-commerce AED 42.2 billion, 15.7% of retail); Meta's WhatsApp pricing; Google Trends (re-read: the 9 Oct read's window ends October 2025) | push 26 cut B, dated with `scripts/reslot-posts.mjs` into the first non-IT slot after the page opens: likely late November or December *(Critic: proof 11)* |
| 2 | **W7** `logistics-website-design`: Logistics Website Design: What Courier Sites Need (49) | What does a courier or freight website need, page by page, and what do UAE logistics sites lack? | "logistics website design" (10 to 100 in all six); "best logistics websites", "top logistics websites" (10 to 100, India and the UAE; never "best" or "top" in its title or H1); "website for logistics company", "logistics company website design", "courier, cargo and transport website design" (10 to 100) | **LG1's 41-site table, cited**; zajel.com read on the day as the worked example (its pages, tracking, rate calculator, phone bar, FAQ markup); named firms only for neutral dated features under a method box *(Critic: SEO 10, proof 13)* | Google Search Central (structured data, FAQ limits, site names); web.dev (Core Web Vitals); UAE PDPL basics for forms (a link, not legal advice) | when O1 is live and re-read (N23) |
| 3 | **LG2** `logistics-company-profile`: Logistics Company Profile: What to Include, Page by Page (56) | What should a logistics company profile and brochure contain for RFQs, tenders and trade shows? | "logistics company profile design" (10 to 100 in all six markets), "logistics brochure design" (10 to 100 in five) | a page-by-page outline; the credentials on the 41 home pages (13 of 41 show any; NAFL 6, FIATA 7, IATA 3, ISO 4, AEO 0); a real profile or brochure we made; the Planner fact that the search runs in all six markets (moved here from the page) *(Critic: SEO 7)* | NAFL's membership page; IATA's UAE cargo agent requirements; ICP's AEO page; Dubai Customs' FAQ; dubai.ae's eSupply page; Abu Dhabi's supplier registration | **only on R6 and G29e or G29h** (N42) *(Critic: SEO 9)* |
| 4 | LG3 (on a trigger) "Trust Signals for UAE Forwarders: FIATA, IATA, AEO, ISO" (55) | Which memberships and certifications do UAE shippers check, what does each take, and how should a site show them? | unmeasured: "fiata membership uae", "aeo certification uae" (round 2; P6) | the 41-site credential count | NAFL, IATA, ICP, Dubai Customs pages | only if round 2 shows 10 to 100+ in the UAE |

**Folded, not separate posts:** "how to get customers for courier business" and "social media marketing for logistics companies" are LG1 H2s; freight leads (buyers.md P10) is LG1's channels H2, and since the page's new-business section went, LG1 is the only home of the channel list, FreightWaves' "winning new business" figure and the 95:5 rule *(Critic: SEO 6)*; courier app features and cost (P12) are already IT1's delivery-app example (₹7.5 to 9.5 lakh in its effort model), linked from the page; UAE e-invoicing for forwarders (P13) is C23's correction plus a later refresh; Arabic for logistics sites (P23) is a C25 refresh section when a native reviewer exists (D21).

**Parked, each on its trigger:** logistics branding from logo to livery (P5: needs G29e or G29h, real produced work); Google reviews for couriers (P9: a re-run of the 30 Sep Maps check); tracking pages (P11); events in the Gulf and India (P14: perishable; dates re-read quarterly); lane pages without doorways (P15), door-to-door cargo marketing (P19) and Google Ads for cargo companies (P20): only if round 2 measures the lane searches (§2.5 P5); route disruptions (P16: operational facts only); driver hiring ads (P17: needs G29i's figures, labelled as a training institute's placement drives); fleet livery and the RTA permit (P18: the RTA question answered first); customer portals build or buy (P21) and customs documents online (P22): only with a second portal build.

---

## 6. Proof plan: founder questions with defaults

Every item runs on its default until answered. Answer by ID ("D69: yes", "G29a: ...").

### 6.1 Decisions (D69 to D73)

| ID | Question | Default (runs until you answer) | Why |
|---|---|---|---|
| D69 | **Ship `/industries/logistics` in push 26 cut A as soon as it is built, held noindex (`HELD_INDUSTRIES`), so it serves FLOW (Dubai, 4 to 5 Nov, as listed; organiser not verified) and outreach without using a URL slot; it turns indexable in the first budget slot of the week of 9 Nov, ahead of that week's IT posts (an exception to D68's order for this one page, and to the scorecard's 80% line as D67 was for push 25), with indexing requested in Search Console and a Bing submission that day; LG1 takes the next non-IT slot.** Reviewed with D67 on 1 Dec | **Yes** *(Critic: SEO 4, proof 11)* | one page, the vertical's landing page; indexing is 29% (4 Oct data, not re-read), so without a named slot "the week of 9 Nov" isn't secured. **If no:** the page stays held (noindex, off the sitemaps, `llms.txt`, the menus, the home grid, `/industries`, the credits and the service and market lists, live by direct link) and opens at 80% indexed. (Revision 1 said a held page leaves the menus; it wouldn't have, since `app/layout.tsx` passes every industry to the header unfiltered. §10.2 filters it) *(Critic: proof 4)* |
| D70 | A place-free title and H1 ("Digital Marketing Agency for Logistics Companies"), an exception to PRACTICES §2.1's "[industry] marketing agency kerala" pattern, written into §2.1 with the evidence? | **Yes** | every Kerala-, India-, Dubai- and UAE-named logistics agency phrase has no data; the fallback "Logistics Marketing Agency in Kerala" (36, renders 49) has no data and tells UAE buyers the page isn't for them |
| D71 | File Tagus Global's brand study under logistics (its label "Logistics, facilities & travel group" kept) and tag ZAJEL's AI film with logistics? | **Yes** | the page's work section shows three pieces; the day-90 count has two distinct subjects; nothing is claimed beyond what each page prints (Tagus's applications stay mockups). If no: the work section's lead "for logistics and courier brands" is overridden too (§10.10) |
| D72 | **Launch below PRACTICES §2.3's three proof subjects (ZAJEL, and Tagus Global if D71), with the exception written into §2.3 beside D70's;** and at day 90 after Google indexes the page, with no third logistics proof subject, the page goes noindex (kept live for outreach) unless Search Console shows 20+ impressions in 28 days on the logistics query group for it, which buys one logged 90-day extension? | **Yes** *(Critic: proof 15)* | PRACTICES §2.3 justifies a new page only with "≥3 real proof points"; D69 waives the pace rule and D70 the title rule, so this gap gets its own answer instead of only a note |
| D73 | **The home grid and `/industries` show the indexable industries, as push 24b-2 builds them (8 today); logistics joins both the day it opens (9).** If push 26 goes before 24b: the home grid keeps its 12 tiles by slug (revision 1's filter) and `/industries` takes revision 1's 13-tile mosaic, both replaced by 24b-2's rule when it lands | **Yes** *(Critic: proof 4)* | 24b-2 (D53k, default yes) filters both lists with `industryIndexable`, and the four colour-block tiles revision 1's mosaic was arranged around (healthcare, jewellery, fashion, beauty) are exactly the four held industries, so revision 1's 13-tile layout would lay out tiles that don't render |

### 6.2 Things only you can do (G29a to G29l)

| ID | Question | Default | Unlocks |
|---|---|---|---|
| G29a | Any other logistics clients, past or present: courier, cargo, freight forwarding, customs brokerage, shipping, transport or trucking, warehousing or 3PL, movers, e-commerce delivery? Name, city and country, the work, the year, and whether we may name them, describe the work and show figures | ZAJEL is the only one; the page says plainly where we have no published work | the day-90 third proof (D72); a buyer block's proof; any buyer page (two client case studies per buyer) |
| G29b | UAE-to-Kerala door-to-door cargo or Gulf parcel firms we have worked with or pitched, in Kerala or the UAE | none claimed | proof for the vertical's best-fit buyer; outreach targets |
| G29c | **Send ask 12 to ZAJEL before push 26 deploys** (CONSENT-REGISTER §5, ZAJEL version), with one added line: **"and on our page for logistics companies, which we will show to other logistics firms"**: written OK on the scope and screens, a footer credit on zajel.com ("Website by Marketlube", linking the case study) and a Clutch review. Record the answer in CONSENT-REGISTER §1 | we draft it this week; the page deploys on your approval (`founder`), as the case study already does; **outreach to other logistics firms starts only once it is sent; Dribbble, Behance and the Clutch portfolio item wait for ZAJEL's written OK (`client-written`)**; if ZAJEL objects, `HELD_INDUSTRIES` gains "logistics" the same day *(Critic: SEO 13, proof 12; partly, §12)* | the `.ae` day-60 gate (D48); Clutch's transportation lists; the most relevant link the vertical can get; protection against another vendor's claim (DXB Apps shows ZAJEL's logo under its own "UAE Government Projects") |
| G29d | ZAJEL figures with ZAJEL's OK: zajel.com's Search Console or analytics since launch (clicks, quote requests, bookings), the portal's use, the app since our redesign | none; only ZAJEL's dated public counts, labelled as ZAJEL's | the first logistics results anywhere on the site; the page's conversion |
| G29e | D15e and D15f together: is ZAJEL's new green identity ours, and which ZAJEL creatives may we show (social posts, site imagery, a company profile, brochures)? | not claimed; none shown | real logistics brand proof for your "design and creative" phrase; LG2's real-work gate |
| G29f | On zajel.com, did our team connect tracking, the rate calculator and booking to ZAJEL's systems? | the features are described, the integration never claimed as ours | an integrations line on the page and the software page |
| G29g | D14, again and first: who deploys zajel.com's fixes? The canonical, `og:url`, robots.txt and 26 sitemap URLs still say localhost (re-read 9 Oct, 16:27 IST); www serves a duplicate, plain http doesn't answer and zajel.ae's certificate fails (9 Oct, 14:20 to 14:54 IST). **The case study's own SEO chapter says "We handle ZAJEL's SEO" today** *(Critic: proof 6)* | we fix the code and send ZAJEL's IT the site-address setting, the redirect list and the server rules (`docs/prompts/zajel-site-fixes-2026-10-07.md`) | W7, the re-shoot (N23), `ZAJEL_SITE_FIXED`, zajel.com as lead web proof, ZAJEL's own Search Console data (G29d), P04 and P05 |
| G29h | Tagus Global: did any freight and logistics application go into production (trucks, containers, uniforms, cartons)? Photos? | mockups, said so | a stronger brand section and LG2's real-work gate |
| G29i | Drillshore: may a page print the driver-hiring campaigns' own figures (a new CONSENT-REGISTER §10 row, word for word, first)? Any figure is labelled as a training institute's placement drive, never as a transport company's hiring result *(Critic: proof 18)* | drivers named among the roles, no driver figures | a hiring-ads FAQ with numbers; the parked driver-hiring post |
| G29j | Any logistics enquiries in the lead register or your network today (couriers, forwarders, cargo firms)? | none known | a check on §2.4's conversion assumptions; outreach targets |
| G29k | **Run the Cowork logistics prompt (N41, §10.11):** the India half of the Google read (7 searches from Kozhikode, about 15 minutes) **before push 26 freezes its title and H2s**; the Dubai half through Google Ads' Ad Preview (controls first; 11 searches); Keyword Planner round 2 (about 47 phrases, your four as typed among them) | the India half runs before the copy freeze; **if it hasn't, the build doesn't wait**: the title stands on Bing's evidence and R2 to R4 apply on the next deploy. The Dubai half stays optional but blocks any UAE number *(Critic: SEO 2; partly, §12)* | R1 to R7 and P1 to P9 (§2.5) |
| **G29l** (new) | A 30-day UAE Google Ads test in the Planner account: phrase match on "digital marketing agency for logistics companies", "digital marketing for logistics companies", "logistics marketing agency", "logistics web design agency" and "logistics company branding", English, capped at ₹10,000, landing on `/industries/logistics` (held or open) | **not run** *(Critic: SEO 11)* | A1 (§2.5): real UAE impressions and the search terms UAE buyers type |

---

## 7. Off-site: where a listing or an article is realistic

| Where | Why it matters (dated evidence) | Realistic action | Rule check |
|---|---|---|---|
| Clutch (profile exists, 0 reviews) | Clutch's transportation-industry lists were #1 on 5 of 7 "Arabia" logistics marketing reads and 4 of 6 India ones (Bing, 9 Oct; placed in India) | add "Logistics & Transportation" to the industry focus **at a share no larger than ZAJEL's place in our client list (one logistics client)** *(Critic: proof 19)*; a ZAJEL portfolio item and ZAJEL's review **only after ask 12's written OK** *(Critic: proof 12)*. One review makes the profile credible; it won't place us on page 1 of a Clutch logistics list, which orders firms by reviews and paid placement (assumption, Clutch's method not re-read), so expect no traffic from it *(Critic: SEO 18)* | D4 and G5 open the profile edits; reviews: neutral asks only (PRACTICES §6.2) |
| GoodFirms, TechBehemoths, Sortlist, DesignRush (D4's list) | GoodFirms' transportation list ranks on two place-free reads | the logistics industry tag when each profile is created; the ZAJEL portfolio item after ZAJEL's written OK | D4 |
| Dribbble and Behance | galleries hold 6 of 10 places for "logistics website design" (99designs, Dribbble, Webflow) | one zajel.com project on each, after the re-shoot (N23), captioned with the scope as published, **after ZAJEL's written OK, each logged on its own register line** *(Critic: proof 12)* | design galleries are allowed (PRACTICES §7) |
| zajel.com footer credit | the vertical's most relevant link | "Website by Marketlube", linking the case study (G29c) | never contractual; brand anchor; nofollow accepted |
| Logistics trade press (Logistics Middle East, Cargo Insights, Air Cargo Week; in India, Cargo Talk) | none measured | pitch the 41-site study as a data story **once LG1 publishes it** ("What 41 UAE logistics websites show"), with the method box and aggregates only *(Critic: SEO 10, proof 13)* | never pay for a followed link; a sponsored link is `rel="sponsored"` and logged (PRACTICES §7). Acceptance not verified |
| NAFL (UAE freight association) | members' badges on 6 of 41 sites; its Open Majlis drew Dubai Customs | events and the member directory (behind a login) as outreach, not links; associate membership only if a non-UAE service firm may join and NAFL publishes a linking page | ordinary membership needs a UAE licence and AED 300,000 paid-up capital (NAFL, read 9 Oct): not eligible. Associate eligibility not verified |
| Trade shows: FLOW (Dubai Exhibition Centre, 4 to 5 Nov 2026), Global Logistics Forum (Riyadh, 29 Nov to 1 Dec 2026), Breakbulk Middle East (DWTC, 2 to 3 Feb 2027) | where forwarders and couriers meet | visits for outreach, with the held page (direct link) and the ZAJEL study as the follow-up links, once ask 12 is sent | dates as listed on 9 Oct; re-read before booking |
| CargoLinked (1,216 Dubai listings, freight requests) | a marketplace for logistics firms, not their suppliers | none: we are not a logistics firm | |
| Google Business Profile | | add a service "Websites and apps for logistics companies" in the next staged edit (G6) | services have no link field; one staged session (PRACTICES §6.1) |

---

## 8. Measurement

### 8.1 Rank-tracker rows (`docs/launch/rank-tracker.csv`, appended; exact CSV in §10.8)

K154 to K161: the page's wordings from Kozhikode and Dubai (the Dubai rows are place-free reads, not Dubai service intents, so rule 4 doesn't bar them). **K155, K157 and K159 are read only by R1's located method or by D41's tracker set to Dubai; until then they are marked "not read"** *(Critic: SEO 2)*. K162 to K164: LG1. K165 and K166: W7. K167 and K168: the app and software FAQs (watch rows). K169 and K170: the founder's two place-free phrases, group `founder`, "tracked to show". **His two UAE-named phrases join SEO-KEYWORDS §4's "Dubai/UAE (20), added only when `.ae` v0 is live" set as founder watch rows**, so his ask has a measurement home without breaking rule 4 on `.in`; no CSV rows now *(Critic: SEO 4)*. P04 and P05: zajel.com's own rankings from Dubai, started after O1, never published without ZAJEL's OK. 19 rows. Until D41 buys a tracker, Cowork reads the Kozhikode rows once a month (Google stops it after 20 to 40 searches, so the logistics rows go in their own session).

### 8.2 Search Console (Performance; Custom regex)

- **Query group "logistics":** `logistic|courier|cargo|freight|forward(er|ing)|3pl|shipping|warehous|delivery app|transport compan|moving compan|customs`. Read with the page filter `/industries/logistics`, then `/blog/logistics-marketing-strategy`, then `/blog/logistics-website-design`, and with Country = India, UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait.
- **The same group** on `/services/app-development` and `/services/custom-software-development`, for the FAQs' share of the 100 to 1K heads.
- **URL Inspection** of `/industries/logistics` and `/case-studies/zajel` on the opening day, with indexing requested; in Bing Webmaster Tools, the URL submission of both.

### 8.3 Dated checks (N44)

| When | Check | Threshold and action |
|---|---|---|
| This week | C23's correction live (§10.4b) | the line, `updated`, the changelog; the Decision re-read that day |
| Before push 26 freezes copy | the India half of N41's Google read (G29k) | R2 to R4 and R6 (§2.5); if it hasn't run, the build doesn't wait |
| Cut A deploy (held) | §10.10's held checks: noindex, out of the sitemaps, `llms.txt`, menus, home grid, `/industries`, credits and lists; 200 by direct link | any held-out link found: fix before FLOW |
| Opening day (week of 9 Nov) | `HELD_INDUSTRIES` emptied; §10.10's open checks; IndexNow; Bing submission; URL Inspection | |
| **Day 14 after opening** | URL Inspection *(Critic: SEO 4)* | not indexed: request again and read the report; "Crawled, currently not indexed" at day 28: one more internal link from an indexed page with logistics in its text (the ZAJEL case study's body, not only its credits) |
| Day 28 after Google indexes the page | S1 | §2.5 |
| 1 Dec 2026 (D48, D67 reviews) | S3's UAE read; D69 reviewed with D67 | §2.5 |
| Day 90 | S2 and D72 | noindex or a logged extension |
| Quarterly | LG1 and W7 refreshed as guides (re-read zajel.com, the 41 sites, sources) | |

---

## 9. Sequencing after push 25, file rules and effort

### 9.1 Order

| Step | What | When | Depends on |
|---|---|---|---|
| 0 (now, no code of ours) | zajel.com's fixes deployed by ZAJEL's IT (G29g, D14, O1); ask 12 drafted and sent (G29c); the Cowork run (G29k, N41) | this week | you |
| 0b (now, ours) | **C23's correction** (§10.4b) | this week; in push 25's final pass only if push 25 hasn't deployed and its reviewers take it, else alone the next working day | the Decision's PDF re-read that day *(Critic: SEO 15, proof 1)* |
| Push 25 | the IT release (live this evening, 9 Oct, per TASKS; IT1, IT3 and IT2 dated 20, 23 and 27 Oct) | as scheduled | its reviewers |
| Push 24a, then 24b's first cut | SpiderWorks plan §2.2 and §2.3; 24b-2 (D53k) filters the site-wide lists, home grids and hubs with the gates | as TASKS N28 and N29 schedule them | |
| **Push 26 cut A, build** | the page (held), the FAQs, the plumbing, the held-link rule, the lints, the registers (§10) | **after push 24b's first cut merges; if it hasn't merged by Mon 26 Oct, push 26 goes first and N29 records what 24b inherits** (`HELD_INDUSTRIES`, the held-link rule, the logistics tile); about 5 working days *(Critic: proof 4, 20)* | 24b's first cut, or the 26 Oct trigger |
| **Push 26 cut A, deploy (held)** | live by direct link, noindex, off every list | as soon as it is built, before FLOW (4 to 5 Nov) | D69 |
| **The opening** | `HELD_INDUSTRIES` emptied (one line), the opening checks | the first slot of the week of 9 Nov (D69) | D69 |
| **Push 26 cut B** | LG1, dated with `scripts/reslot-posts.mjs` into the next non-IT slot (§9.2) | about 1.25 working days, any time after cut A; publishes on its date | the budget |
| Push 26b (W7) | W7 written and published; its links on the page become live by themselves on its day | after O1 is live and re-read and N23's re-shoot | O1 |
| LG2 | only on R6 and G29e or G29h (N42) | | R6, real work |
| Day 14, day 28, 1 Dec, day 90 | N44's checks | | |

**Push 27 (the AI agents release, T21, with N37's IT follow-ups):** N37 says "Push 26 (logistics) first". The two can't build at once on the 8 GB Mac (two heavy jobs at most); if push 26 waits on 24b past the 26 Oct trigger's reach, you may prefer push 27 first: they touch `services.ts` in different entries (the AI page against the app and software FAQs) and `scripts/seo-lint.mjs` in separate blocks, so either order works with one rebase *(Revision)*.

### 9.2 The weekly URL budget, week by week (new: Critic, proof 11 and SEO 4)

The pace rule (IT plan §2b.4, D61 revised) applies from the week of 19 Oct: below 70% indexed, new indexable URLs a week ≤ max(2, half of the URLs Google newly indexed the week before); IT money pages first, then IT posts, then other streams (D68). "2" is the floor; "4" if Google newly indexes 8 or more a week. A held page and a page's held days use no slot. Dates of other streams are as filed on 9 Oct; the IT ramp's posts after IT2 are the IT plan's (assumption: 1 to 2 a week from 6 Nov).

| Week of (Mon) | Already claimed | Budget | Logistics |
|---|---|---|---|
| 12 Oct | push 22's posts, 12 to 17 Oct (6; before the rule) | the rule starts 19 Oct | C23's correction (a fix, not a new URL) |
| 19 Oct | IT1 (20 Oct), IT3 (23 Oct) | 2 of 2 | push 26 cut A building (if 24b's first cut has merged) |
| 26 Oct | IT2 (27 Oct) | 1 of 2 | cut A building (the 26 Oct trigger applies here); no slot used |
| 2 Nov | the IT ramp from 6 Nov (1 to 2 IT posts: IT4 onward, N37's IT4 with a UAE section first); push 27's AI pages if they ship, IT first | 2 | **cut A live, held**, for FLOW (4 to 5 Nov): no slot |
| 9 Nov | 1 IT post; B2, the relaunch log (Thu 12 Nov, another stream) | 2 (4 if indexing picks up) | **the page opens in the first slot (D69)**; B2 moves a week unless the budget is 3 or more |
| 16 Nov | 1 to 2 IT posts; N20's 16 Nov slot (another stream) | 2 | LG1 only if IT uses one slot |
| 23 Nov, 30 Nov | 1 to 2 IT posts each | 2 | **LG1's likely week: late November or December**; at a budget of 4, it could share the page's week |

### 9.3 Cut and branch

Cut `content/logistics` from `redesign/midnight` **after push 24b's first cut merges** (or on the 26 Oct trigger), in a worktree (`.claude/worktrees/logistics-26`), never in the repo root. Push 25 has merged by then. The docs-only commit (§9.6 row 1) can go first at any time; it needs nothing else. The release deploys with `deploy-git.sh` (one clean snapshot; never push `redesign/midnight` to GitHub: K13).

### 9.4 File rules (push 26 owns these until it merges)

`src/content/industries/logistics.ts` (new), `src/content/industries.ts`, `src/content/types.ts` (`IndustrySlug`, `IndustrySection`, `Industry.sections`, `eyebrow`, `solutionsLead`, `playbookLead`), `src/app/industries/_components/QuestionSections.tsx` (new), `BuyerSections.tsx` (export `ReadNext` only), `src/app/industries/[slug]/page.tsx`, `industry-meta.ts`, `industry-look.ts`, `src/app/industries/page.tsx`, `src/app/work/page.tsx` (`INDUSTRY_ORDER`), `src/app/work/_components/project-meta.ts` (`INDUSTRY_FALLBACK`), `src/components/og/pageCard.tsx` (`INDUSTRY_WORD`), `src/components/home/IndustriesProof.tsx`, `src/lib/gates.ts` (`HELD_INDUSTRIES`, `isHeldIndustryPath`), `src/components/ui/LinkedText.tsx` (`isHeldHref` only), `src/app/layout.tsx` (the header's industries filter), `src/components/case-studies/CaseCredits.tsx`, `src/components/brand-studies/BrandCredits.tsx`, `src/components/ai-videos/AiVideoTile.tsx` (each through the one held-link rule), `src/content/case-studies.ts` (ZAJEL's `industry` only), `src/content/brand-studies.ts` (Tagus's `industry` only), `src/content/ai-videos.ts` (the ZAJEL film's `industry` only), `src/content/locations.ts` (the Dubai and GCC `industries` lists only), `src/content/services.ts` (`relatedIndustries` of seven entries, one FAQ each on the app and software entries), `src/content/reading.ts` (`industries.logistics`), `src/content/blog/logistics-marketing-strategy.md` (new, cut B), `scripts/seo-lint.mjs` (`H2_FAMILIES`, the logistics pairs, the industry-overlap check), `scripts/lib/buyer-lint.mjs` (family nouns), `scripts/lib/it-lint.mjs` (`pricePagePath`), `scripts/validate-posts.mjs` (`GATED`, while held), `scripts/segments.test.mjs`, `scripts/routes.json`, `scripts/mobile-audit.mjs` (the page list), `src/components/layout/nav-preview-colors.json` (regenerated by its script, if it changes); docs: `docs/research/logistics-2026-10-09/` (new), CONSENT-REGISTER, SEO-KEYWORDS, SEO-PRACTICES §2.1 and §2.3, SEO-BLOG-PLAN, `launch/rank-tracker.csv`, `launch/scorecard.md`, TASKS, `docs/prompts/cowork-logistics-google-planner-2026-10.md` (new).

**Overlap with push 24b-2** *(Critic: proof 4)*: `IndustriesProof.tsx`, `src/app/industries/page.tsx`, `industry-meta.ts`, `CaseCredits.tsx`, `BrandCredits.tsx`, `brand-studies.ts`, `Header.tsx`, `Footer.tsx`, `app/layout.tsx`, `scripts/seo-lint.mjs`, `services.ts`. Whichever merges second rebases and keeps one rule: "a held-out page is never linked from a site-wide list". **Overlap with push 25** (merged first): about 15 files, among them `types.ts`, `gates.ts`, `reading.ts`, `project-meta.ts`, `IndustryCases.tsx`, `seo-lint.mjs`, `validate-posts.mjs`, `routes.json` and six docs; push 26 builds on push 25's versions. `uae-e-invoicing.md` is no longer push 26's (§10.4b).

**Push 24b note (11 Oct 2026, branch `fix/push-24b`, not merged yet; SpiderWorks plan 24b-2, D53k and D73):** 24b-2 built what D73 assumes. `src/app/layout.tsx` filters the header's industries with `industryIndexable` and passes only the indexable markets, so §10.1's layout.tsx row is a skip. The home grid (`IndustriesProof.tsx`) and `/industries` run on `industryIndexable` with 8 tiles, and neither has a free cell for a ninth: the home grid is now xl 4 × 4 (the 2 × 2 heading, 8 tiles, the 2 × 2 quote or lime block at column 3) and 4 columns from md, and `/industries`' LAYOUT is three full 12-column rows (re 5 · ed 4 · rc 3 / ht 4 · rt 5 · ci 3 / au 6 · fm 6), where a new industry falls to `rest` at span 4. So push 26 re-lays both for 9 tiles and re-measures them at 390, 768, 1024 and 1440 (K28); revision 1's 13-tile mosaic is moot. Industry links already go through `industryIndexable` in the footer, the header, the home grid, `/industries`, post footers (`ArticleFooter`), `/work/[slug]` (the Industry credit and "More in …"), `AiVideoTile`, `CaseCredits` and `BrandCredits`, so a `HELD_INDUSTRIES` check inside `industryIndexable` reaches all of them with no new guard; in-copy links still need `isHeldHref`. Market links go through `src/lib/held-links.ts` (`locationPathLinkable`) and `locationIndexable`. If push 24b merges before Mon 26 Oct, push 26 builds after it and the 26 Oct trigger falls away.

### 9.5 The push number

Superseded *(Revision)*: TASKS (9 Oct, 16:15 IST) files push 26 as logistics and push 27 as the AI agents release with N37's IT follow-ups. The IT plan's outline release (N30) takes the number TASKS gives it when it is cut; push 26's TASKS edit doesn't rename anything.

### 9.6 Effort (one build lead on the 8 GB Mac, the IT plan's measured model: about half a day a post, 1 to 1.5 days of build and checks a release)

| Work | Working days |
|---|---|
| Docs-only commit first (this plan and the research into `docs/research/logistics-2026-10-09/`) | 0.25 |
| Re-spec against push 24b-2 (home grid, `/industries` layout, the one held-link rule, the header filter) *(Critic: proof 4, 20)* | 0.5 |
| Types (`sections`, `eyebrow`, `solutionsLead`, `playbookLead`), `QuestionSections`, the page wiring, `HELD_INDUSTRIES`, `isHeldIndustryPath` | 0.75 |
| The 13th industry's plumbing (look, neighbours, layout, work order, fallback name, OG word) | 0.25 |
| The page's content (§10.3 as written; about ten sources re-read on the build day at the house's spacing; prices from `prices.ts`) *(Critic: proof 20)* | 0.75 |
| FAQs, related industries, lists, tags | 0.25 |
| Lints and tests (with the industry-overlap check) *(Critic: SEO 8)* | 0.75 |
| Registers and docs | 0.5 |
| Snapshot build, lint, muted browser checks, the held deploy, live audit | 0.75 to 1 |
| The opening (week of 9 Nov): one line, deploy, open checks, IndexNow, Bing, URL Inspection | 0.25 |
| **Cut A** | **about 5 to 5.25** |
| **Cut B:** LG1 (about twelve sources and the twelve Bing searches re-read at the house's spacing, 1,800 to 2,300 words, the aggregate table and method box, fact-check), dated by `reslot-posts.mjs` | **1.25** |
| **Push 26 in all** | **about 6.25 to 6.5** (about 2.5 to 3 elapsed days with agents in parallel; heavy jobs at most two at once, through `scripts/agent-tools/heavy`) |
| C23's correction, outside push 26 | 0.25 |
| Founder | about 1 hour: D69 to D73, G29a and G29b, ask 12 (G29c), G29g; the Cowork run, about 45 minutes; G29l if you choose it |

---

## 10. Push 26, build-ready

### 10.0 Scope, order, house rules

- **What it is:** the logistics release in two cuts. **Cut A:** one new page (`/industries/logistics`), shipped held and opened in the week of 9 Nov; two FAQs on IT pages; the 13th industry's plumbing; the held-link rule; the proof tags; three lint extensions; the registers. **Cut B:** LG1, scheduled. 2 new URLs.
- **Before starting, read on the day** and use the new figure with its date wherever one moved: zajel.com (still localhost? then `ZAJEL_SITE_FIXED` stays false); the Air Cargo Week article (Freightos, 27 Mar 2018); the FreightWaves and Logixboard PDF (at `www.freightwaves.com`); ICP's AEO page (the three years, the "more than 133" count, the page's update date); NAFL's membership page; dubai.ae's eSupply page (it refused our script with a 403 on 9 Oct; if a script is refused again, read it by WebFetch or in the Cowork run); the Dubai Media Office release of 17 May 2026; push 25's merged `prices.ts` (the copy builds from it, so a changed price changes the page by itself); Google Trends for the LG1 comparisons (the 9 Oct read's window ends October 2025). If N41 has landed, apply R1 to R7 first.
- **House rules in every string:** no em dashes or spaced en dashes (write "4 to 8 weeks"); no "best", "top" or "#1" in a title or H1; growth partner, never studio; ZAJEL's scope "as our team reports"; ZAJEL's counts labelled ZAJEL's with their date; **ZAJEL named as our only logistics client wherever a line could read as more** *(Critic: proof 2)*; Tagus's applications "shown as mockups"; Drillshore named as a Kochi training institute for its own placement drives, never a logistics client, never a driver count; Clarix as a college-guidance brand, never a college *(Critic: proof 17)*; **never a ZAJEL preview address** (no `vercel.app` anywhere in the built HTML of the page or LG1); Panashi never on a logistics page (D63); no Arabic claim beyond the live web page's wording (D21, D64) *(Critic: SEO 14, proof 10)*.

### 10.1 Files

| File | Change |
|---|---|
| `docs/research/logistics-2026-10-09/` | **new, first commit (docs only):** `plan.md`, `plan-v1.md`, `critique-seo.md`, `critique-proof.md`, `demand.md`, `serp.md`, `buyers.md`, `fit.md`, `clusters.csv`, `cluster-summary.csv`, `serp.csv`, `fit/`, `plan-tools/`, `critique-tools/`, `revision-tools/`, `tools/*.py`, `buyers-tools/`, `buyers-raw/site-features.csv` (names the 41 firms: research only, never printed by name on the site), `buyer-serp.csv`, `mof-243.txt`, `logixboard-fw-2024.txt`, `data/*.csv`, `critique-raw/overlap-test.txt`, `critique-raw/ddg/control-reads.txt` (about 6 MB in all). Not the HTML captures (`pages/`, `siblings/`, `raw-ddg/`, `raw/`, `buyers-raw/sites/`, `buyers-raw/serp/`, `critique-raw/*.html`, `revision-raw/`: about 117 MB) |
| `src/content/types.ts` | `IndustrySlug` += `"logistics"`; new `IndustrySection`; `Industry.sections?`, `eyebrow?`, `solutionsLead?`, `playbookLead?` (§10.2) |
| `src/content/industries/logistics.ts` | **new** (§10.3) |
| `src/content/industries.ts` | `import { logistics } from "@/content/industries/logistics";` and `export const industries: Industry[] = [...industriesPart1, ...industriesPart2, logistics];`; the header comment: "13 vertical landing pages" |
| `src/app/industries/_components/QuestionSections.tsx` | **new** (§10.2) |
| `src/app/industries/_components/BuyerSections.tsx` | `export function ReadNext` (unchanged body) |
| `src/app/industries/[slug]/page.tsx` | render `<QuestionSections>` after `<SolutionGrid>`; the three template strings read `industry.eyebrow`, `industry.solutionsLead` and `industry.playbookLead` when set; `INDUSTRY_PERSON` += `logistics: "althameem-ali"`; the header comment's section list |
| `src/app/industries/_components/industry-meta.ts` | `NEIGHBOURS` += `logistics: ["retail-ecommerce", "fmcg-food-brands"]`; `BRAND_MODIFIER` += `Logistics: "logistics and courier"` (used now only by the work section's lead) |
| `src/app/industries/_components/industry-look.ts` | `LOOKS.logistics` (§10.2) |
| `src/app/industries/page.tsx` | after 24b-2: logistics added to its indexable layout, spans re-measured at 1024 and 1440 (K28); before 24b: revision 1's 13-tile mosaic (§10.2) |
| `src/app/work/page.tsx` | `INDUSTRY_ORDER` += `"logistics"` (last) |
| `src/app/work/_components/project-meta.ts` | `INDUSTRY_FALLBACK` += `logistics: "Logistics"` |
| `src/components/og/pageCard.tsx` | `INDUSTRY_WORD` += `logistics: "freight"` |
| `src/components/home/IndustriesProof.tsx` | after 24b-2: nothing (its `industryIndexable` filter adds logistics when it opens; re-measure the grid at 390 to 1440 for 9 tiles); before 24b: revision 1's `.filter((i) => ORDER.includes(i.slug))`, removed by 24b-2 (D73) |
| `src/lib/gates.ts` | `HELD_INDUSTRIES` (cut A: `["logistics"]`; the opening: `[]`); `industryIndexable` returns false for a held slug; new `isHeldIndustryPath` (§10.2) |
| `src/components/ui/LinkedText.tsx` | `isHeldHref` also returns true for a held industry path (§10.2) *(Revision, with Critic: proof 4c)* |
| `src/app/layout.tsx` | `navIndustries` filtered with `industryIndexable` (skip if 24b has done it) *(Critic: proof 4)* |
| `CaseCredits.tsx`, `BrandCredits.tsx`, `AiVideoTile.tsx` | each industry link goes through `isHeldHref` (24b-2's market links use the same rule): a held industry shows its label as plain text. One rule, not three guards *(Critic: proof 4)* |
| `src/content/case-studies.ts` | ZAJEL: `industry: { label: "Logistics & courier", slug: "logistics" },` (no `modified` change: no content change) |
| `src/content/brand-studies.ts` | Tagus Global: `industry: { label: "Logistics, facilities & travel group", slug: "logistics" },` (D71) |
| `src/content/ai-videos.ts` | the "every-city-has-its-rhythm" entry gains `industry: "logistics",` (D71); re-check `/ai-videos` from 768 to 3440 px per the file's own comment |
| `src/content/locations.ts` | Dubai: `industries: ["restaurants-cafes", "fashion-textiles", "logistics"],` with the comment's list of named UAE projects gaining "ZAJEL (logistics)"; GCC: `"logistics"` appended to its `industries` |
| `src/content/services.ts` | `relatedIndustries` += `"logistics"` on `web-development`, `custom-software-development`, `ui-ux-design`, `app-development`, `it-support`, `ai-video-production`, `branding`; one FAQ each on `app-development` and `custom-software-development` (§10.4) |
| `src/content/reading.ts` | `industries.logistics` (§10.4) |
| `src/content/blog/logistics-marketing-strategy.md` | **new, cut B** (§10.5) |
| `scripts/routes.json` | += `"/industries/logistics"`, `"/blog/logistics-marketing-strategy"`, `"/blog/logistics-website-design"` (planned), `"/blog/logistics-company-profile"` (planned, gated) |
| `scripts/validate-posts.mjs` | `GATED` gains `/industries/logistics` in cut A and loses it at the opening |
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
  /**
   * Template overrides (push 26; Critic, SEO 8 and proof 2): set only where the template's words would claim
   * a market or a result the industry's proof can't back. The hero eyebrow (default "[Industry] marketing ·
   * Kerala & the Gulf"), the solutions lead (default "... for [brands] in Kerala, across India and in the GCC.")
   * and the playbook lead (default "... to revenue you can trace back to a campaign.").
   */
  eyebrow?: string;
  solutionsLead?: string;
  playbookLead?: string;
```

In `src/app/industries/[slug]/page.tsx`, the three template strings become:

```tsx
eyebrow={industry.eyebrow ?? `${sentenceName(industry.name)} marketing · Kerala & the Gulf`}
// ...
lead={industry.solutionsLead ?? `Each fix maps to a service we run in-house in Calicut for ${brands} in Kerala, across India and in the GCC.`}
// ...
lead={industry.playbookLead ?? `How a ${lower} engagement runs, from the first brief to revenue you can trace back to a campaign.`}
```

and, right after the `<SolutionGrid … />` element (the solutions block, comment 3):

```tsx
{/* 3a: buyer questions, one H2 each (push 26: logistics) */}
{industry.sections && <QuestionSections sections={industry.sections} />}
```

(the buyer blocks' comment becomes "3b"). The page's own `<h2>`s then read: the template's, the four questions, the buyer blocks' H2.

`src/app/industries/_components/QuestionSections.tsx` (new), modelled on `BuyerSections`' `Row`. Revision 1's `data-lint-question-sections` attribute is dropped: no lint read it, and the industry-overlap check reads `<main>` *(Critic: proof 21)*.

```tsx
/**
 * An industry page's question sections (push 26; logistics first): one row per buyer question, its H2 as the
 * row's heading. Phones (below md): each row folds into a Disclosure row with the H2 as its summary, every word
 * kept in the HTML (MOBILE-DESIGN-PLAN §3.3: each section ≤ 1.3 screens; fold, never delete). md up: open.
 * An address that names a row (#seo) opens it, as on the buyer blocks.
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
      <section id={SECTION_ID} className={cn("container-x section-y", ANCHOR)}>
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

`src/lib/gates.ts` and `src/components/ui/LinkedText.tsx` (the held-link rule; *Critic: proof 4, with the Revision's extension to in-copy links*):

```ts
// src/lib/gates.ts
/**
 * Industries held noindex by a recorded decision: D69 (cut A ships logistics held; the opening empties the
 * list), D72's day-90 exit, a client withdrawing its OK (G29c). Their pages stay live by direct link; the
 * sitemaps, llms.txt, the menus, the home grid, /industries, the credits and every list leave them out, and
 * in-copy links to them render as their plain words (isHeldHref).
 */
export const HELD_INDUSTRIES: readonly IndustrySlug[] = ["logistics"];

export function industryIndexable(slug: IndustrySlug): boolean {
  if (HELD_INDUSTRIES.includes(slug)) return false;
  return realIndustryProjects(slug).length >= INDUSTRY_MIN_REAL || industryStudies(slug) >= 1;
}

/** "/industries/<slug>" of an industry that isn't indexable (held or below its gate) */
export function isHeldIndustryPath(href: string): boolean {
  const m = /^\/industries\/([a-z-]+)\/?(?:[#?].*)?$/.exec(href);
  if (!m) return false;
  const ind = industries.find((i) => i.slug === m[1]);
  if (!ind) throw new Error(`page copy links ${href}, but "${m[1]}" is not an industry in src/content/industries`);
  return !industryIndexable(ind.slug);
}

// src/components/ui/LinkedText.tsx
export function isHeldHref(href: string): boolean {
  return isHeldPost(href) || isHeldSegmentPath(href) || isHeldIndustryPath(href);
}
```

This agrees with 24b-2's check (0 links to the four held industries from `/`, the Kerala page, an industry page and `/about`), and it is what keeps the two IT-page FAQs, the credits and LG1 from linking the page while it is held; the words stay. Check on the build day that no existing test expects a live link to a held industry.

`src/app/layout.tsx`: `const navIndustries: NavIndustry[] = industries.filter((i) => industryIndexable(i.slug)).map(({ slug, name }) => ({ slug, name }));` (the four held industries leave the menus too, as D53k intends).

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

`src/app/industries/page.tsx`: **after 24b-2**, logistics joins its indexable layout (8 tiles today, 9 when logistics opens), with spans re-measured at 1024 and 1440 so the colour blocks still never touch (K28). **Only if push 26 goes before 24b**, revision 1's 13-tile mosaic (row 4 becomes four span-3 tiles; phones: logistics spans both columns), which 24b-2 then replaces:

```ts
/**
 * lg mosaic: 12 columns, four rows, spans chosen so the colour blocks
 * (healthcare, jewellery, fashion, beauty) never touch each other:
 *   re 5 · hc 3 · ed 4 / rc 4 · ht 5 · jw 3 / rt 4 · ft 3 · ci 5 / bw 3 · au 3 · fm 3 · lg 3
 * Phones (two columns): logistics, the 13th, spans both (push 26, K28).
 */
  { slug: "beauty-wellness", span: "lg:col-span-3" },
  { slug: "automotive", span: "lg:col-span-3" },
  { slug: "fmcg-food-brands", span: "lg:col-span-3" },
  { slug: "logistics", span: "col-span-2 lg:col-span-3" },
```

`scripts/validate-posts.mjs`: `GATED` gains `"/industries/logistics"` in cut A and loses it at the opening (LG1 publishes after the opening, so its first money link is the page).

### 10.3 `src/content/industries/logistics.ts` (exact copy)

```ts
/**
 * Logistics (push 26; docs/research/logistics-2026-10-09/plan.md §10.3, revision 2): the 13th industry page,
 * /industries/logistics. Title and H1 place-free (D70): every Kerala-, India-, Dubai- and UAE-named
 * logistics agency phrase showed no data in Google's Keyword Planner in all six markets measured on
 * 9 Oct 2026; the place-free wordings showed 10 to 100 searches a month each in India and the UAE.
 * Proof only as published, with its labels (CONSENT-REGISTER §1 ZAJEL, Clarix and Drillshore, §3 Tagus
 * Global, Tea Today for its bilingual identity only): ZAJEL's scope is reported by our team and its counts
 * are ZAJEL's, dated. ZAJEL is our only logistics client: every line that names forwarders, cargo firms,
 * 3PLs, India or Kerala says "not yet" or what we would do. Tagus's applications are mockups; Drillshore is
 * a Kochi training institute named for its own placement drives, no figures; Clarix is a college-guidance
 * brand. One home per proof: the portal's is the software page, the app's the app page, the story the case
 * study; this page names each once and links it. Prices build from src/content/prices.ts (the price lint
 * reads this page). Bing reads are labelled as Bing's; every outside figure carries its source and date.
 * No preview address.
 */
import type { Industry } from "@/content/types";
import type { PriceId } from "@/content/prices";
import { AT_COST, getPrice, TAX_LINE } from "@/content/prices";
import { fromLine } from "@/lib/price";

/** A build's timeline as the price list states it ("4 to 8 weeks", "about 12 weeks") */
const t = (id: PriceId) => getPrice(id).timeline;

/**
 * O1: zajel.com's canonical, og:url, robots.txt and all 26 sitemap URLs said http://localhost:3000 on
 * 9 Oct 2026 (16:27 IST). Set true only when they show zajel.com and the build-day re-read confirms it;
 * until then no sentence here says we handle the site's search.
 */
const ZAJEL_SITE_FIXED = false;

export const logistics: Industry = {
  slug: "logistics",
  name: "Logistics",
  icon: "Truck",
  short: "Websites, portals, apps and marketing for logistics companies, from the team that designed ZAJEL's portal, app and site.",
  keyword: "digital marketing agency for logistics companies",
  // 48 characters: rendered on its own (with " | Marketlube" it would be 61)
  title: "Digital Marketing Agency for Logistics Companies",
  metaDescription:
    "Digital marketing agency for logistics companies: websites, customer portals, apps and SEO, from the team that designed ZAJEL's customs portal. See the work.",
  h1: "Digital marketing agency for logistics companies",
  tagline: "Logistics.",
  // template overrides: no logistics client in Kerala or India; one client, no logistics campaign result
  eyebrow: "Logistics marketing · UAE, the Gulf & India",
  solutionsLead: "Each fix maps to a service we run in-house in Calicut, on UAE hours for Gulf clients. Our logistics work so far is for one client, ZAJEL.",
  playbookLead: "How we'd run a logistics engagement, from the first brief to quote requests you can trace back to a campaign.",
  summary:
    "Marketlube, a growth partner founded in Calicut, Kerala, in 2022, works as a logistics marketing agency for couriers, freight forwarders and cargo companies in the UAE, the wider Gulf and India, building websites, customer portals, apps, search, creative and campaigns. Our logistics client so far is ZAJEL, a Dubai courier since 2008: we designed the portal its clients use for customs documents with Dubai Customs and the ZAJEL app, supporting both builds, and designed and built its new website at zajel.com, as our team reports the work. We work UAE hours from Calicut, 90 minutes ahead of Dubai, and have no office in the UAE.",
  challenges: [
    {
      title: "Your customers search lanes, not your name",
      body: "People shipping from the Gulf type the route and the price: door to door cargo from Dubai to India, cargo to Kerala, a rate per kilo. On Bing's results for “door to door cargo from dubai to india” on 9 Oct 2026, all ten places were cargo companies' own pages, eight of them lane pages and two guides on their blogs; for “logistics company in dubai”, nine were directories and lists. A site with one page per lane and service gets found. A site with one Services page leaves the search to the directories.",
      link: { text: "one page per lane and service", href: "/blog/logistics-website-design" },
    },
    {
      title: "Quote requests that wait for days",
      body: "A shipper asks several forwarders for a price and books whoever answers well first. In Freightos' 2018 mystery-shopper test, posing as a US e-commerce firm asking the top 20 forwarders for air freight quotes, the forwarders that quoted by hand took 57 hours on average, and 72% failed to quote. Of the 41 UAE logistics home pages we checked on 9 Oct 2026, 32 ask for a quote and 3 promise an instant one.",
      link: { text: "Freightos' 2018 mystery-shopper test", href: "https://aircargoweek.com/freight-forwarders-failing-meet-customer-expectations/" },
    },
    {
      title: "Tracking decides who keeps the account",
      body: "In a 2024 survey by FreightWaves, a US freight publisher, and Logixboard, 80% of the shippers who answered called an online tracking portal important when choosing a provider, and 52% had stopped working with one over its tracking and visibility tools; the paper doesn't say where they are based. Only 6 of the 41 UAE home pages we checked link a customer login.",
      link: { text: "a 2024 survey by FreightWaves", href: "https://www.freightwaves.com/wp-content/uploads/2024/07/25/Logixboard-Changing-the-Freight-Forwarding-Landscape-WP.pdf" },
    },
    {
      title: "Credentials hidden in a logo strip",
      body: "NAFL membership, IATA cargo accreditation and the UAE's Authorised Economic Operator status each take paperwork, and AEO asks for at least three years of compliance with customs laws and procedures (ICP, page updated 22 Oct 2025). Yet only 13 of the 41 home pages we checked show any membership or certification, and none mentions AEO. A buyer comparing three forwarders can't credit what they can't see, with its number and its date.",
      link: { text: "Authorised Economic Operator", href: "https://icp.gov.ae/en/economic-operator/" },
    },
  ],
  solutions: [
    { title: "A site built around track, quote and book", body: "AWB tracking on the first screen, a quote form that asks what a price needs (route, mode, weight or volume, commodity and dates), a page for every service and lane worth selling, and WhatsApp and the phone a thumb away.", service: "web-development" },
    { title: "Customer portals for documents and shipments", body: "Accounts sign in to book, upload documents, follow their shipments and download invoices, with your own systems behind the portal wherever they offer an API.", service: "custom-software-development" },
    { title: "Apps for senders and riders", body: "A customer app for booking, tracking and delivery changes, and a rider or driver app on the same back end, with an admin dashboard for the office.", service: "app-development" },
    { title: "Search for services and lanes", body: "Titles, facts and FAQs for each service and lane page, complete directory profiles where directories hold the first page, and Arabic pages scoped with a native writer before we quote, where your lanes need them.", service: "seo" },
    { title: "Company profiles, livery and creatives", body: "A company profile that answers what RFQs and tender portals ask for, and one look across trucks, containers, uniforms, the app and social.", service: "branding" },
    { title: "Campaigns that bring quote requests", body: "Google Ads on quote searches, LinkedIn for the people who buy freight and Click-to-WhatsApp ads for cargo senders, with every request traced to the campaign that started it.", service: "performance-marketing" },
  ],
  sections: [
    {
      id: "websites",
      h2: "What should you expect from a logistics web design agency?",
      paragraphs: [
        "A site built around what people come to do: track a shipment, get a price and send one. That is where we start as a web design agency for logistics companies, and it is how we built ZAJEL's new site, the one logistics site we have built so far: AWB tracking is the first thing on the home screen, every service from same-day delivery to customs clearance and sea freight has a page of its own, and a bar along the bottom of a phone keeps rates, tracking, sending, business and branches one tap away.",
        "Most of the firms we checked aren't there yet. Of 41 UAE logistics home pages that ranked on Bing for 12 shipper searches (our check, 9 Oct 2026), 38 show a phone number, 31 link WhatsApp, 26 offer tracking, 20 link at least one lane page and 12 have an Arabic version.",
        `Business websites start ${fromLine("web-site")}, and a Next.js site with a CMS ${fromLine("web-nextjs")}, ${TAX_LINE}.`,
      ],
      links: [
        { text: "ZAJEL's new site", href: "/case-studies/zajel" },
        { text: "Business websites", href: "/services/web-development" },
      ],
      readNext: [
        { label: "Logistics website design: the page-by-page checklist", href: "/blog/logistics-website-design" },
        { label: "Our check of 41 UAE logistics sites", href: "/blog/logistics-marketing-strategy" },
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
        "SEO for logistics companies wins the searches that name a lane or a service, and leaves the generic ones to directories. On Bing's results for nine generic searches like “freight forwarder in dubai” (9 Oct 2026), directories and lists such as Clutch, GoodFirms, CargoLinked and Yellow Pages held 53 of 89 places; company pages held all ten for a cargo lane, and 15 of 20 on two Arabic searches for shipping and customs clearance in Dubai. Google's results may differ, so we read them again before every plan.",
        `So we build a page for each service and lane with facts only it carries (transit times, documents, a price basis), keep your directory profiles complete, and, where your lanes are Arabic-speaking, scope Arabic pages with a native writer before we quote.${ZAJEL_SITE_FIXED ? " We handle ZAJEL's SEO on the site we built; we'll publish its search results here, with dates, once there are some to show." : ""}`,
      ],
      links: [{ text: "a page for each service and lane", href: "/services/seo" }],
      readNext: [{ label: "Logistics marketing strategy: our guide", href: "/blog/logistics-marketing-strategy" }],
    },
    {
      id: "brand",
      h2: "What should logistics company branding and creatives cover?",
      paragraphs: [
        "Everything a buyer sees, from a tender to a truck. Logistics company branding has to hold on a trailer, a container, a uniform and an app screen at once, and tenders and RFQs ask for a current company profile: Dubai Government entities publish their tenders on eSupply, where suppliers register with company details, trade licences and compliance documents (dubai.ae). A good profile carries each licence and membership with its number and date, your lanes, your fleet and your systems.",
        "For Tagus Global, a Saudi group whose businesses include freight and logistics, we designed master brand guidelines with a lockup for each division and livery for trailers, box trucks and containers, shown as mockups. For ZAJEL we make the creatives and keep the brand consistent across the portal, the app and the site, and we made “Every city has its rhythm”, a 32-second brand film for ZAJEL, with AI and labelled as AI-made. Brand identities start around ₹60,000.",
      ],
      links: [
        { text: "eSupply", href: "https://www.dubai.ae/government-procurement" },
        { text: "Tagus Global", href: "/case-studies/branding/tagus-global" },
        { text: "Every city has its rhythm", href: "/ai-videos" },
        { text: "Brand identities", href: "/services/branding" },
      ],
    },
  ],
  buyerSections: {
    label: "Who it's for",
    h2: "How does marketing differ for couriers, forwarders, cargo firms and 3PLs?",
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
          "2026 added route updates to the brief: Dubai Customs' Green Corridor, which moved shipments arriving through Oman overland to Dubai via the Hatta crossing, handled nearly 100,000 declarations in April, up from 12,000 in March, while cargo routed through Fujairah and Khorfakkan got eased procedures too (Dubai Media Office, 17 May 2026). We haven't published work for a forwarder yet; the nearest is ZAJEL's own freight and customs clearance pages on zajel.com, and the customs portal we designed for its clients.",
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
          "Expat senders search a lane and a price, then message on WhatsApp. On Bing's results for “door to door cargo from dubai to india” (9 Oct 2026), all ten places were cargo companies' own pages (eight lane pages, two guides), one with its rate per kilo in the title, and Google's suggestions the same day offered lanes to India, Kerala, Pakistan, Sri Lanka and beyond, with “price per kg”. Lane pages with a price basis, a WhatsApp button, map reviews and ads timed to festival peaks do the work.",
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
          "Tagus Global's brand guidelines show trailer, box-truck and container livery as mockups, and we run the Meta lead forms behind the placement drives of Drillshore Academy, a Kochi training institute, which hire drivers among other roles. We haven't published work for a 3PL or a haulier yet.",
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
    { title: "Build the pages that win searches", body: "A page per service and lane with its own facts, credentials with their numbers and dates, and an Arabic version scoped with a native writer where the lane needs it." },
    { title: "Spend where quotes come from", body: "Google Ads, LinkedIn and WhatsApp campaigns judged by quote requests and booked shipments, not clicks." },
  ],
  benchmarks: [
    { value: "< 1 hour", label: "target first reply to a quote request in working hours" },
    { value: "1 tap", label: "from any page to tracking or a quote, on a phone" },
    { value: t("web-site"), label: "from signed scope to a business website (up to 8 pages), live" },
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
      // our own prices: a pitch answer, no markup (IT plan §5, rule 4); the at-cost list from prices.ts
      question: "What does a website, portal or app cost with you?",
      answer: `Websites start ${fromLine("web-site")}, customer portals ${fromLine("sw-portal")} and mobile apps ${fromLine("app")}, all ${TAX_LINE}. Social media and SEO retainers usually start around ₹20,000 to ₹25,000 a month in India, or AED 3,500 in the Gulf. ${AT_COST} Ad spend is billed to you directly too, and you get a written quote before anything starts.`,
      link: { text: "Websites start", href: "/pricing" },
    },
    {
      // a pitch answer: no markup. Replaces revision 1's new-business section (LG1's intent; no logistics campaign on file)
      question: "Do you run lead generation for logistics companies?",
      answer: "Not for a logistics client yet. Our logistics work so far is websites, portals, apps, search, film and creative, and our published lead campaigns are in other sectors, from Clarix Education's lead-form campaigns to Drillshore Academy's placement drives. For a forwarder or courier we'd start with the quote path, then Google Ads on quote searches, LinkedIn for the people who buy freight and Click-to-WhatsApp ads for cargo senders, with every request traced to the campaign that brought it.",
      link: { text: "Clarix Education's lead-form campaigns", href: "/case-studies/clarix" },
    },
    {
      // a checklist, not a range, timeline, regulation or neutral comparison: no markup (CONTENT-AUTHORING §7)
      question: "What should a freight forwarder's quote form ask?",
      answer: "What a price depends on: origin and destination, mode, the commodity and its HS code, weight and volume or container type, the Incoterm, the ready date and how often you ship. A form that asks these gets a quotable request the first time; one that asks only for a name and a message starts an email chain.",
    },
    {
      // a regulation, with its source and date: FAQPage markup
      question: "What does the UAE's AEO status ask of a logistics company?",
      answer: "The UAE's Authorised Economic Operator programme, run by the Federal Authority for Identity, Citizenship, Customs and Port Security (ICP), asks for at least three years of compliance with customs laws and procedures, records and internal controls that let customs trace goods, financial solvency shown by paying duties and taxes on time, and supply chain security to the World Customs Organization's SAFE Framework. More than 133 UAE companies held it at the end of the first quarter of 2025 (ICP, page updated 22 Oct 2025). None of the 41 UAE logistics home pages we checked on 9 Oct 2026 mentions it.",
      link: { text: "Authorised Economic Operator programme", href: "https://icp.gov.ae/en/economic-operator/" },
      informational: true,
    },
    {
      // a pitch answer, worded as the live web development FAQ (D21, D64): no markup
      question: "Do you build Arabic logistics websites?",
      answer: "Not yet: our Arabic work so far is design, such as Tea Today's bilingual identity, and ZAJEL's new site is in English today. If your lanes need Arabic, we'll scope the right-to-left layout and a native Arabic writer with you before we quote, on pages of their own, never machine-translated. It matters by lane: of the 41 UAE logistics home pages we checked on 9 Oct 2026, 4 of the 33 firms ranking for English searches on Bing had an Arabic version, and all 10 ranking for two Arabic searches did.",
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

**What each critic finding changed in this file:** `short` and `summary` *(proof 2)*; `eyebrow`, `solutionsLead`, `playbookLead` *(SEO 8, proof 2)*; challenge 1 and the cargo block *(proof 5)*; challenges 2 and 3 *(proof 9; §12 item 3)*; challenge 4 *(proof 7a)*; `solutions[3]`, the SEO section's Arabic clause, `playbook[2]` and the Arabic FAQ *(SEO 14, proof 10)*; the website section's H2, first paragraph, second paragraph's first sentence and reading list *(SEO 5, SEO 10, proof 2)*; the SEO section's "53 of 89" *(proof 5)*, `ZAJEL_SITE_FIXED` *(proof 6)* and its reading list *(SEO 6)*; the brand section's H2 *(SEO 7)*, the Planner clause cut *(SEO 7)*, eSupply linked and the Green Corridor's route *(proof 7)*; the new-business section deleted and its lead-generation FAQ *(SEO 6, proof 17)*; the buyer label and H2 *(SEO 7, proof 2)*; the Drillshore sentence *(proof 18)*; the benchmark label and the at-cost line *(proof 21)*; the quote-form FAQ untagged and the AEO FAQ added *(proof 16)*.

What the template wraps around it, for the record: the hero buttons "Get your logistics plan" and "See the work"; the eyebrow above; "Where logistics marketing leaks." with the lead "Four problems we plan around before a single rupee or dirham goes into media."; "What we do about it." with `solutionsLead`; "Four steps. No guesswork." with `playbookLead`; "Targets we plan against: Typical logistics planning goals, not guaranteed results"; "Logistics work." with "Case studies and real Marketlube projects for logistics and courier brands." (ZAJEL's study, Tagus's book, the film: two subjects if D71 is yes; if no, add a `workLead` override the same way) and "Meet Althameem Ali, co-founder"; "Reading for logistics teams."; "Logistics marketing, answered."; "Let's talk logistics."

### 10.4 Other content edits (exact)

**`src/content/services.ts`, `app-development`, a new FAQ after "Can we see apps you've built?"** (no `informational`: a pitch answer) *(Critic: proof 3)*:

```ts
{
  // push 26 (logistics plan §4.5): "logistics app development company" is 100 to 1K in India; a pitch answer, no markup.
  // ZAJEL's app is the one logistics app on file: we designed its interface and supported its development.
  question: "Do you build apps for logistics and courier companies?",
  answer: "We do. For a courier or logistics firm that usually means a customer app for booking and tracking, a rider or driver app on the same back end, and an admin dashboard behind both. Our logistics app work so far is the ZAJEL app: we designed its interface and supported its development. Our app cost guide prices a delivery app with a driver app and live tracking from our own effort model.",
  links: [
    { text: "a courier or logistics firm", href: "/industries/logistics" },
    { text: "Our app cost guide", href: "/blog/app-development-cost-india" },
  ],
},
```

**`custom-software-development`, a new FAQ after its UAE FAQ** (no markup) *(Critic: proof 3)*:

```ts
{
  // push 26 (logistics plan §4.5): "logistics software development company" is 100 to 1K in India (Rs 415); no markup.
  // The portal's published scope is customs documents only (case study, portal chapter)
  question: "Do you build software for logistics and freight companies?",
  answer: "We do. For logistics and freight firms that usually means customer portals where accounts book, upload documents and follow shipments, and internal tools for quotes, rates and dispatch, connected to the systems you already run where they offer an API. Our logistics software work so far is ZAJEL's: we designed the portal its clients use for customs documents with Dubai Customs and supported its development. We scope each connection in writing before we quote.",
  link: { text: "logistics and freight firms", href: "/industries/logistics" },
},
```

Each link's `text` occurs in its answer (the build fails if it stops doing so). While the page is held, both links render as their plain words (`isHeldHref`, §10.2). Run push 25's overlap and unique-facts lints after both edits: the sibling IT pages must stay under 20% shared 8-word sequences.

**`src/content/reading.ts`, `industries`:**

```ts
    // push 26: LG1 leads from its day; W7 joins second when it publishes (push 26b) and the last pick steps back
    logistics: {
      picks: ["logistics-marketing-strategy", "outsource-software-development-india-uae", "arabic-english-website-design", "how-to-choose-software-development-company"],
      fallbacks: ["landing-page-checklist", "whatsapp-crm-guide", "click-to-whatsapp-ads-guide"],
    },
```

### 10.4b C23's correction, now and outside push 26 *(Critic: SEO 15, proof 1, proof 8)*

`src/content/blog/uae-e-invoicing.md` is live (`date: "2026-10-07"`; HTTP 200 and `index, follow` at 16:03 IST, 9 Oct, per the proof critique) with "international air cargo under an airway bill, for 24 months". Push 25 changes only its `category` line, so the fix doesn't collide with it. Ship it **this week**: in push 25's final pass only if push 25 hasn't deployed when this is read and its reviewers take a one-line change; otherwise alone, one file, through `deploy-git.sh`, the next working day. Re-read the Decision's PDF that day (mof.gov.ae, Ministerial Decision no. 243 of 2025); if its wording moved, quote the new one.

- In the "**Excluded transactions**" bullet, replace `international air cargo under an airway bill, for 24 months;` with `international transport of goods by an airline, where the airline issues an airway bill for it, for 24 months from the date the e-invoicing system becomes effective;`
- At the end of the same bullet, add: `The Decision defines an airway bill as "an electronic document issued by an Airline to confirm the receipt of goods and to prove the contract of carriage" and doesn't mention forwarders' house air waybills, so a forwarder should ask its tax adviser whether its own invoices fall under this exclusion.`
- Revision 1's parenthetical ("freight forwarders' and couriers' own invoices are not among the exclusions as written") is **not** used: no Ministry or FTA text addresses forwarders, and a courier group's own airline can be an "Airline" under Article 1 *(Critic: proof 8)*.
- Front matter: `updated: "<deploy date>"`. At the end of the post (a new section; the house format, as in `cost-per-lead-benchmarks-india-uae.md`):

```md
## Changelog

- <deploy date>: Corrected the air cargo exclusion to Decision 243's wording: Article 4(1)(d) excludes international transport of goods "provided by an Airline, where an Airway Bill is issued for such services", for 24 months from the date the system becomes effective.
```

- While the file is open, re-read the whole "Excluded transactions" bullet against Article 4 (the financial services clause included) and change nothing else unless it is wrong. TASKS: one line under T20 and in "Done recently" when it ships.

### 10.5 LG1 `logistics-marketing-strategy` (cut B)

```md
### Brief: logistics-marketing-strategy
- Registry row: SEO-BLOG-PLAN LG1 (Logistics wave)          Status: planned → briefed
- Title: "Logistics Marketing Strategy for Couriers and Forwarders" (56; renders on its own)
- Description (160): "Logistics marketing strategy for couriers and forwarders: what shippers search, the channels that win accounts and our check of 41 UAE logistics sites. Read on."
- Target query: "logistics marketing strategy"   Intent: how-to (strategy)
  Also: logistics marketing ideas · how to market a logistics company · logistics marketing (India 100 to 1K, mixed) · freight forwarding marketing strategy · marketing strategy for freight forwarding company · how to get customers for courier business · social media marketing for logistics companies · logistics advertising · marketing in logistics industry · digital marketing for logistics companies (only if R2 holds)
- Money-page check: SEO-KEYWORDS → /industries/logistics owns the hire intent ("digital marketing agency for logistics companies") and lead generation as an FAQ; the post takes strategy only: ✔
- First money link within 150 words: /industries/logistics (open by then: LG1 publishes after the page opens)
- Other links: /services/seo, /services/performance-marketing, /services/web-development, /case-studies/zajel (one sentence), W7 (plain text until it's public), C24 outsource-software-development-india-uae, whatsapp-crm-guide, click-to-whatsapp-ads-guide, offline-conversion-tracking, cost-per-lead-benchmarks-india-uae, landing-page-checklist, uae-e-invoicing
- First-party elements: (1) our Bing read of 12 shipper searches, 9 Oct 2026 (B01 to B12: directories and lists against company pages, 53 of 89 on the nine generic searches; the lane search, 10 of 10 on cargo companies' own sites, eight lane pages and two guides; the two Arabic searches, 15 of 20), re-read in the writing week and dated, with Google's counts beside them if R7 has landed; (2) **the 41-site study's aggregate table** (feature, count of 41, share: phone 38, WhatsApp 31, quote form 32, tracking 26, lane links 20, credentials 13, Arabic 12, customer login 6, instant quote 3, AEO 0; network badges 7) **with a method box** (sample: the company pages that ranked on Bing's first page for the 12 shipper searches on 9 Oct 2026; one GET per home page; a home page is not the whole site; biased towards SEO-active small and mid-sized firms), **naming no firm**; the named CSV stays in the research folder (Critic: SEO 10, proof 13); (3) Google's suggestions for lanes ("price per kg") and for "logistics company in dubai" (careers, salary, vacancy: job seekers crowd the generic search), dated; (4) round 2's customer-side Planner table, if N41 has run
- Inputs from the founder: none (G29j's enquiry count, if answered, as one sentence)
- Author: althameem-ali (the post's evidence is search reads and site checks, his under KEYWORDS rule 3; Fidal's byline needs your OK, as for CP6 and CP7)   category: "playbooks"   services: ["performance-marketing", "seo", "web-development", "social-media-marketing"]   industries: ["logistics"]
- Numbers and sources: FreightWaves and Logixboard 2024 (the PDF at www.freightwaves.com; respondents' countries not stated; 80% of shippers who answered, 52%, "winning new business" 3.82); Air Cargo Week, 27 Mar 2018 (Freightos: the top 20 forwarders, air freight quotes, posing as a US e-commerce firm; 57 hours; 72% failed to quote); DataReportal Digital 2026: the UAE (published 5 Nov 2025: LinkedIn 10.0 million members, registrations not users); Marketing Week (the 95:5 rule, a heuristic); dubai.ae (eSupply); Dubai Media Office, 17 May 2026 (the corridor via Hatta; Fujairah and Khorfakkan separately); Khaleej Times and The National, 8 Sep 2026; EZDubai and Euromonitor, 28 Sep 2026; Meta's WhatsApp Business pricing (re-read); Google Trends (re-read; never the 9 Oct read's 2021 to 2025 window)
- Client names or metrics: ZAJEL (scope as reported; the 60,965 at 4.3 as ZAJEL's, 30 Sep 2026) under CONSENT-REGISTER §7's new LG1 row
- FAQ questions (informational): How fast should a forwarder reply to a quote request? · Which directories matter for a UAE forwarder? · Does a logistics website need Arabic in the UAE? · Do couriers need Google reviews? · Is LinkedIn worth it for a small forwarder?
- Refresh: guide, quarterly (re-read the 12 searches and the sources)
- Disclosure line: "We sell websites, portals and campaigns to logistics companies, and our logistics client so far is ZAJEL, a Dubai courier, so we have a stake in this answer; every outside figure is linked and dated." (Critic: proof 2)
- Closing paragraph: the page, and the consultation link /people/althameem-ali#topic-leads (Leads and follow-up, his topic in consult.ts; Critic: SEO 16)
- Date: with scripts/reslot-posts.mjs into the first non-IT slot after the page opens (§9.2); print the week in TASKS T20 (Critic: proof 11)
```

Front matter:

```yaml
---
title: "Logistics Marketing Strategy for Couriers and Forwarders"
description: "Logistics marketing strategy for couriers and forwarders: what shippers search, the channels that win accounts and our check of 41 UAE logistics sites. Read on."
date: "<from reslot-posts.mjs: the first non-IT slot after the page opens>"
category: "playbooks"
tags: ["logistics", "freight-forwarding", "courier"]
keyword: "logistics marketing strategy"
author: "althameem-ali"
cover: { from: "#8b74ff", to: "#c9bdff", motif: "grid" }
services: ["performance-marketing", "seo", "web-development", "social-media-marketing"]
industries: ["logistics"]
---
```

Quick answer (exact): "> **Quick answer:** A logistics company wins customers where they already look: lane and service searches, directories, quote requests and referrals. Fix the quote path first (tracking, a quote form that asks the right questions, a reply inside the hour), then build a page per lane and service, keep directory profiles complete, and spend on quote searches and LinkedIn last. Our read of Bing's results for 12 shipper searches and of 41 UAE logistics home pages on 9 Oct 2026 shows where most firms fall short."

H2s, with what each holds:
1. **What do your customers search before they call?** The 12-search table (search, directories and lists, company pages, other), dated and labelled Bing (Google's beside it if R7 landed); the lane finding (10 of 10 on cargo companies' own sites, eight lane pages and two guides); the Arabic finding (15 of 20); Google's suggestions (lanes, "price per kg"; careers on the generic search); the Trends comparison, re-read on the day.
2. **Which channels win a forwarder or courier new accounts?** Networks (WCA, JCtrans, GLA badges on **7** of 41 home pages) *(Critic: proof 21)*, directories (CargoLinked's 1,216 Dubai listings with freight requests, read 9 Oct), tenders (eSupply), trade shows (FLOW, Breakbulk Middle East, dates re-read), LinkedIn, Google Ads, WhatsApp; FreightWaves' "winning new business 3.82"; the 95:5 rule.
3. **What should you fix before you spend on ads?** The quote path: Freightos' 57 hours and 72%, with the test's scope; **the 41-site aggregate table and its method box** *(Critic: SEO 10)*; a stated reply time; tracking; measurement (link `offline-conversion-tracking`).
4. **How should a logistics company use LinkedIn and social media?** LinkedIn's UAE members (DataReportal); what to post (route and service updates, capability, people, hiring); "social media marketing for logistics companies"; ZAJEL's AI film as one format (one sentence, labelled AI-made).
5. **When do Google Ads pay for a logistics company?** Quote searches and lane searches; round 2's bids if measured, otherwise "unmeasured" said plainly; Click-to-WhatsApp for cargo senders; the landing page (link `landing-page-checklist`); cost-per-lead ranges (link the benchmarks post).
6. **How does a courier win its first business accounts?** A merchant page, cash on delivery and integrations; the map listing and reviews (ZAJEL 60,965 at 4.3, Quiqup 17,615, Aramex's main office 3,062: public counts, 30 Sep 2026, ZAJEL's and the others' numbers, not results of ours); WhatsApp updates as utility templates (Meta's pricing, re-read); UAE e-commerce AED 42.2 billion, 15.7% of retail (EZDubai and Euromonitor).
7. **What changed in Gulf logistics marketing in 2026?** The Green Corridor (via Hatta; Fujairah and Khorfakkan separately); the minister's "permanent shifts" (8 Sep 2026); what to publish (a service-updates page, route pages, documents); e-invoicing dates and the airline exclusion (link C23, corrected). Operational facts only, no politics.
8. **What does a 90-day logistics marketing plan look like?** Weeks 1 to 2: search and site audit; 3 to 6: the quote path and the pages; 7 to 12: directories, LinkedIn, ads; the measures for each.
9. **Frequently asked questions** (the five above, informational only).

Length 1,800 to 2,300 words; no images; tables scroll inside themselves at 390 px.

### 10.6 Lints and tests

1. **`scripts/lib/buyer-lint.mjs`:** buyer nouns per family. Keep `H2_BUYER` as education's; add

```js
// push 26: the logistics family's buyer nouns (and places), stripped before H2s are compared
export const H2_BUYER_LOGISTICS = /\b(logistics?|couriers?|cargo|freight|forwarders?|forwarding|shipping|shippers?|transport(?:ers)?|trucking|hauliers?|3pls?|warehous(?:e|es|ing)|customs(?: brokers?)?|compan(?:y|ies)|firms?|uae|gulf|gcc|dubai|india|kerala)\b/g;
export const H2_BUYER_BY_FAMILY = { education: H2_BUYER, logistics: H2_BUYER_LOGISTICS };
```

and let `h2Tokens(h, family = "education")` and `h2Family(members, family = "education")` use `H2_BUYER_BY_FAMILY[family]` (education's behaviour unchanged). `3pls?` now also strips the buyer H2's "3PLs" *(Revision)*.
2. **`scripts/seo-lint.mjs`:** `const H2_FAMILIES = ["education", "logistics"];` and pass `ind` to `BL.h2Family(members, ind)`. A pair check after the overlap block (each over 20% of the smaller side fails, as push 23's):

```js
// push 26: the logistics page against the pages that tell its proof, and against its posts
const PAGE_PAIRS = [["/industries/logistics", "/case-studies/zajel"], ["/industries/logistics", "/digital-marketing-agency-dubai"]];
const PAGE_POSTS = new Map([["/industries/logistics", ["logistics-marketing-strategy", "logistics-website-design"]]]);
```

pushing `[a, mainText(a), b, mainText(b)]` for each pair present, and `[hub, mainText(hub), /blog/slug, BL.markdownText(md)]` for each post with a file (a note otherwise), into `overlapPairs` before they are scored.
3. **The industry-overlap check (new)** *(Critic: SEO 8)*: every indexable industry page against every indexable sibling, 8-word sequences of the visible `<main>` text with each industry's own nouns masked (`critique-tools/overlap.py` is the method; its mask list moves into `buyer-lint.mjs`), failing over 20% of the smaller side. It turns the founder's "not some template like writing" rule into a build failure for all 13 industry pages, not only logistics.
4. **`scripts/lib/it-lint.mjs`:** `pricePagePath` also returns true for `/industries/logistics`, so every "from ₹" and "from AED" figure on the page must equal `prices.ts`.
5. **`scripts/segments.test.mjs`:** two tests: "How does SEO work for a logistics company?" and "How does SEO work for a courier firm?" share their tokens under the logistics family and differ under education's; the education family's existing tests pass unchanged. A third: `isHeldIndustryPath("/industries/logistics")` is true while `HELD_INDUSTRIES` holds it and false after.
6. **Pre-checks run for this revision:** `plan-tools/h2check_v2.py` (the page's four question H2s and the buyer H2 against LG1, W7 and LG2: 0 alike pairs, worst Jaccard 0.2); `revision-tools/overlap_v2.py` (revision 2's copy against the three live industry pages, with the new eyebrow and leads: 1.9%, 4.2% and 3.9% shared, all template wrapper; output `revision-raw/overlap-v2.txt`).
7. **Existing checks that must pass:** titles of 60 or fewer as rendered, descriptions 140 to 160, one H1, no "best" in titles or H1s, no dashes, no "studio", keyword rows (the page's row in SEO-KEYWORDS §1.4, LG1's in SEO-BLOG-PLAN), the geo cap (unchanged: industry pages don't count), sitemap and robots agreement, scheduled posts absent until their day, the IT pages' overlap and unique-facts lints after the two FAQs, `node scripts/validate-posts.mjs` (LG1: first money link within 150 words, every internal link in `routes.json`), FAQPage with exactly the two informational items.

### 10.7 Registers and docs

**CONSENT-REGISTER** (before the held deploy):
- §1, ZAJEL row, "Page" column, add: "since push 26 also `/industries/logistics` (capsule, the website, portals-and-apps, SEO and brand sections, the couriers and freight blocks, two FAQs: the scope as reported; AWB tracking on the first screen, a page per service, the phone bar, as the case study publishes them; 60,965 Google reviews at 4.3, ZAJEL's, 30 Sep 2026; the film), **`/industries` (the logistics tile: the customs clearance page capture of 30 Sep 2026), the Industries menu preview and `/work?industry=logistics`** *(Critic: proof 12)*, the app and software pages' logistics FAQs (one sentence each), and LG1 (one worked-example sentence and the review count, labelled). The page is shown to other logistics firms in outreach: ask 12's message says so (G29c). Off-site (Dribbble, Behance, Clutch portfolio): only after ZAJEL's written OK (`client-written`), each on its own line." Ask 12's message gains "and on our page for logistics companies, which we will show to other logistics firms".
- §1, Drillshore Academy row, "Page" column, add: "since push 26 also `/industries/logistics` (named twice, as a Kochi training institute, for its own placement drives, which hire drivers among other roles; no figures; never a logistics client)" *(Critic: proof 18)*.
- §1, Clarix row, add: "since push 26 also `/industries/logistics`'s lead-generation FAQ ('Clarix Education's lead-form campaigns'; never a college's own marketing, E10)" *(Critic: proof 17)*.
- Tea Today's row, add: "since push 26 also `/industries/logistics`'s Arabic FAQ, named for its bilingual identity only, as push 25's web FAQ does" *(Critic: SEO 14)*.
- §3, brand studies row: "Tagus Global, since push 26 filed under logistics (D71) and named on `/industries/logistics` (master brand guidelines; trailer, box-truck and container livery shown as mockups)".
- §3, `/ai-videos` credits row: "ZAJEL's film, since push 26 tagged logistics (it shows on `/industries/logistics`)".
- §7, new row: "LG1 `logistics-marketing-strategy` (push 26 cut B) · its date · ZAJEL · only facts already published in the case study (scope as reported; the 60,965 at 4.3 with Quiqup's 17,615 and Aramex's 3,062 as public counts of 30 Sep 2026) · founder · no preview address; no SEO outcome for zajel.com while O1 is open; the 41-site study as aggregates, no firm named".

**SEO-KEYWORDS:**
- §1.4 table, new row: `| /industries/logistics | digital marketing agency for logistics companies | 0 + ZAJEL (case study), Tagus Global (brand study, D71) | **held from push 26 cut A, indexable from the week of 9 Nov (D69), P2**; place-free title and H1 (D70): *Digital Marketing Agency for Logistics Companies* (absolute, 48) | digital marketing for logistics companies · logistics marketing agency (capsule) · logistics digital marketing agency · marketing for logistics companies · logistics web design agency (website H2) · seo for logistics companies (H2) · logistics company branding (brand H2) · logistics lead generation (lead-generation FAQ) · freight forwarding marketing and 3pl marketing (buyer blocks' H2) · the founder's "digital marketing service for logisitcs company" and "designing and creative agency for logistics company" (K169, K170, tracked to show). Never: UAE-, Dubai-, India- or Kerala-named logistics phrases (no data in any market, 9 Oct 2026; rule 4 for the UAE ones), "logistics marketing" (LG1's), "logistics website design" and the other design-guide wordings (W7's), "logistics website" (navigational), "logistics logo design" (logo makers), the app and software heads (their pages' FAQs). Plan: docs/research/logistics-2026-10-09/plan.md |`
- §1.4a: one line under the table: "Logistics (push 26): no buyer pages. One client (ZAJEL); courier, cargo and shipping marketing wordings have no data. Buyer blocks on the page instead (plan §4.6)."
- §1.1, ZAJEL row, links in: add "`/industries/logistics` (its industry link, from the week of 9 Nov)".
- §1.2, app row, also satisfies: add "logistics app development company (India 100 to 1K) · courier app development · delivery app development (the FAQ 'Do you build apps for logistics and courier companies?', push 26)"; software row: add "logistics software development company (India 100 to 1K, Rs 415) · freight forwarding software development (the FAQ 'Do you build software for logistics and freight companies?', push 26)".
- §2 (.ae), one paragraph: "Logistics (T20, 9 Oct 2026): no UAE- or Dubai-named logistics phrase had data. A `.ae` logistics page only after v0 and a second UAE logistics client: 'Marketing and Websites for UAE Logistics Companies' (50), under 20% shared sentences with `/industries/logistics`. If it is built, it owns the place-free logistics intent for UAE searchers and the `.in` page's UAE FAQ links to it; while UAE-named wordings show no data, it ships noindex as a sales page. Logistics adds no evidence to D42 or D48 until a Google read located in Dubai (plan §2.5 R1)." *(Critic: SEO 17, SEO 1)*
- §3 skip list, add: "'logistics logo design' and logo makers' searches · 'logistics website' (people looking for logistics firms' own sites) · logistics market-size, jobs and course searches · 'marketing logistics' (the textbook subject)".
- §4, the "Dubai/UAE (20), added only when `.ae` v0 is live" set gains two founder watch rows: "logistics company marketing agency in uae" and "logistics company website designing and development agency in UAE" (group `founder`, no data, 9 Oct 2026) *(Critic: SEO 4)*; and a paragraph: "**Logistics rows (push 26, K154 to K170, P04 and P05):** the page's wordings from Kozhikode and Dubai (place-free reads, not Dubai service intents; the Dubai rows marked 'not read' until a located method exists), LG1's, W7's, the app and software FAQs' heads as watch rows, the founder's two place-free phrases (group `founder`, tracked to show), and zajel.com's own rankings from Dubai once O1 is live. <n> rows in all (`docs/launch/rank-tracker.csv`)." (Count the rows after the append and print the real number: 124 on `redesign/midnight` today, 148 with push 25's 24, plus push 24b's 21 if it has merged, plus these 19.)

**SEO-PRACTICES §2.1**, a sentence under the table: "Exception (D70, 9 Oct 2026): an industry whose Kerala- and place-named agency phrases show no data in Keyword Planner in any market targets its place-free phrase, with no place in the title or the H1 (logistics; `docs/research/logistics-2026-10-09/plan.md` §2)." **§2.3**, a sentence under item (3): "Exception (D72, 9 Oct 2026): `/industries/logistics` launched with two distinct proof subjects (ZAJEL, Tagus Global), with a day-90 exit: a third subject, or 20+ impressions in 28 days for one logged extension, or noindex." *(Critic: proof 15)*

**SEO-BLOG-PLAN**, a new section after the IT wave:

```md
### Logistics wave (planned 9 Oct 2026, T20; revised the same evening)

Founder, 9 Oct 2026: "help me rank on logistics company marketing agency in uae, logistics company website designing and development agency in UAE, digital marketing service for logisitcs company, designing and creative agency for logistics company". Keyword Planner (9 Oct): none of the four was measured as typed; their closest forms and every UAE-named phrase have no data; 36 of 70 place-free phrases have data somewhere, mostly 10 to 100; India has five at 100 to 1K. One page owns the hire intent (`/industries/logistics`); each post owns one measured intent and carries first-party data. Plan: `docs/research/logistics-2026-10-09/plan.md`.

| # | Slug | Title (≤60) | Target query | Links to | First-party element | Need from you |
|---|---|---|---|---|---|---|
| LG1 · push 26 cut B, in budget | `logistics-marketing-strategy` | Logistics Marketing Strategy for Couriers and Forwarders | logistics marketing strategy · logistics marketing ideas · how to market a logistics company · logistics marketing · freight forwarding marketing strategy · how to get customers for courier business · social media marketing for logistics companies | `/industries/logistics` (first link), SEO and performance pages, C24, the WhatsApp and landing-page posts | our Bing read of 12 shipper searches; the 41-site study's aggregate table and method box (no firm named); Google's lane suggestions | none |
| W7 · when zajel.com is fixed (O1) | `logistics-website-design` | Logistics Website Design: What Courier Sites Need | logistics website design · website for logistics company · logistics company website design · courier, cargo and transport website design · best logistics websites (never in the title or H1) | `/services/web-development` (first link), `/industries/logistics`, `/case-studies/zajel`, LG1, C25, C24 | LG1's 41-site table, cited; zajel.com read on the day as the worked example | zajel.com's fixes (D14); your OK to name the site in a post |
| LG2 · only on its two gates | `logistics-company-profile` | Logistics Company Profile: What to Include, Page by Page | logistics company profile design · logistics brochure design | `/services/branding` (first link), `/industries/logistics`, Tagus Global's study | our page-by-page outline; the credentials on the 41 home pages; a real profile or brochure we made | Google's page 1 with 3+ guides or agency pages (R6) and a real profile or brochure (G29e, G29h) |

Parked (each on its trigger, plan §5): LG3 trust signals for UAE forwarders (round 2 measures them); branding from logo to livery; courier reviews; tracking pages; events; lane pages, door-to-door cargo marketing and Google Ads for cargo companies (the customer-side Planner run); route disruptions; driver hiring (G29i); fleet livery (the RTA question); portals build or buy and customs documents online (a second portal build).
```

**`docs/launch/scorecard.md`**, the Indexing block: "D69 (push 26): `/industries/logistics` ships held, then opens in the first slot of the week of 9 Nov, below the 80% line and ahead of that week's IT posts, like push 25's three pages under D67; reviewed with D67 on 1 Dec."

### 10.8 Rank-tracker rows (`docs/launch/rank-tracker.csv`, appended; 14 columns)

```csv
K154,digital marketing agency for logistics companies,logistics,P1,/industries/logistics,"Kozhikode, Kerala, India",mobile,,,,,,,"Title keyword (push 26; open from the week of 9 Nov). Planner 9 Oct (Discover): 10 to 100 in India (rose from 0) and the UAE; Google's autocomplete offers it for 'digital marketing for logistics', the nearest form of the founder's 'digital marketing service for logisitcs company'. Bing 9 Oct (India setting): Clutch, brandstorydigital.in, digiadsolution.com"
K155,digital marketing agency for logistics companies,logistics,P2,/industries/logistics,"Dubai, United Arab Emirates",mobile,,,,,,,"A place-free UAE read, not a Dubai service intent (rule 4 not triggered). Not read until a located Dubai method exists (plan §2.5 R1: Ad Preview, an API, or D41's tracker set to Dubai); Cowork from Kozhikode can't read it"
K156,digital marketing for logistics companies,logistics,P1,/industries/logistics,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 10 to 100 in India (Rs 300 top bid), Kerala, the UAE and Oman+Bahrain+Kuwait. Bing: 8 of 10 guides; R2 may give it to LG1's quick answer"
K157,digital marketing for logistics companies,logistics,P2,/industries/logistics,"Dubai, United Arab Emirates",mobile,,,,,,,"UAE 10 to 100 (rose from 0). Not read until a located Dubai method exists (R1). Bing's 'Arabia' read (placed in India): WebFX, Windmill Strategy, Konstruct Digital"
K158,logistics marketing agency,logistics,P2,/industries/logistics,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 10 to 100 in India (Medium, Rs 150), Kerala, the UAE and Saudi Arabia. Bing (India): brandstorydigital.in #1 (99.2% the same text as its construction page), adsomia.com #6 (Trivandrum)"
K159,logistics marketing agency,logistics,P2,/industries/logistics,"Dubai, United Arab Emirates",mobile,,,,,,,"UAE 10 to 100, none in Aug 2026. Not read until a located Dubai method exists (R1). Bing's 'Arabia' read (placed in India): 8 of 10 US specialists"
K160,seo for logistics companies,logistics,P3,/industries/logistics,"Kozhikode, Kerala, India",mobile,,,,,,,"H2 'How does SEO work for a logistics company?'. Planner: 10 to 100 in India, Kerala and the UAE (UAE none in Aug 2026). Bing: seo.com, fronetics.com, modifyed.in"
K161,logistics company branding,logistics,P3,/industries/logistics,"Kozhikode, Kerala, India",mobile,,,,,,,"Brand H2 'What should logistics company branding and creatives cover?'. Planner: 10 to 100 in five markets; the creative and branding agency wordings have no data"
K162,logistics marketing strategy,post,P2,/blog/logistics-marketing-strategy,"Kozhikode, Kerala, India",mobile,,,,,,,"LG1 (push 26 cut B, dated by the weekly budget). Planner: 10 to 100 in India, Kerala, the UAE, Saudi Arabia, Oman+Bahrain+Kuwait"
K163,how to market a logistics company,post,P3,/blog/logistics-marketing-strategy,"Kozhikode, Kerala, India",mobile,,,,,,,"LG1's secondary. Planner: 10 to 100 in India and Kerala"
K164,logistics marketing,post,P3,/blog/logistics-marketing-strategy,"Kozhikode, Kerala, India",mobile,,,,,,,"Watch: India 100 to 1K, mixed with the textbook 'marketing logistics' and jobs (no bid). Bing: 9 of 10 guides. Record which URL shows"
K165,logistics website design,post,P2,/blog/logistics-website-design,"Kozhikode, Kerala, India",mobile,,,,,,,"W7, when zajel.com is fixed (O1). Planner: 10 to 100 in all six markets (India Rs 75). Bing: 99designs, Dribbble, Webflow (galleries)"
K166,logistics website design,post,P3,/blog/logistics-website-design,"Dubai, United Arab Emirates",mobile,,,,,,,"W7's UAE read. Planner UAE 10 to 100. Not read until a located Dubai method exists (R1)"
K167,logistics app development company,logistics-watch,P3,/services/app-development,"Kozhikode, Kerala, India",mobile,,,,,,,"India 100 to 1K. The app page's FAQ (push 26); never a page of its own (IT plan: no industry-by-product pages). Bing: appdeveloperindia.com, ripenapps.com, clonifynow.com. Record which URL shows"
K168,logistics software development company,logistics-watch,P3,/services/custom-software-development,"Kozhikode, Kerala, India",mobile,,,,,,,"India 100 to 1K (Rs 415). The software page's FAQ (push 26). Bing: onedatasoftware.com, appinventiv.com, apptunix.com"
K169,digital marketing service for logisitcs company,founder,P3,/industries/logistics,"Kozhikode, Kerala, India",mobile,,,,,,,"The founder's phrase as typed (9 Oct 2026), typo kept; not measured as typed (round 2 measures it); no autocomplete. K154 is the nearest form autocomplete offers. Tracked to show"
K170,designing and creative agency for logistics company,founder,P3,/industries/logistics,"Kozhikode, Kerala, India",mobile,,,,,,,"The founder's phrase; not measured as typed (round 2 measures it); its closest forms ('logistics creative agency', 'logistics branding agency') have no data in any market (9 Oct 2026). Tracked to show. His two UAE-named phrases are founder watch rows in SEO-KEYWORDS §4's Dubai/UAE set, read once .ae v0 is live"
P04,zajel,proof,P2,https://zajel.com/,"Dubai, United Arab Emirates",mobile,,,,,,,"ZAJEL's brand on the site we built: start after zajel.com's fixes (O1), by a located Dubai method; record whether zajel.com holds #1 with its own URLs (not localhost) and sitelinks. Never published without ZAJEL's OK (G29d)"
P05,customs clearance company in dubai,proof,P3,https://zajel.com/,"Dubai, United Arab Emirates",mobile,,,,,,,"ZAJEL's customs clearance page (our build; no rankings claimed). Start after O1, by a located Dubai method; record the URL that shows. Bing 9 Oct: 6 company pages, Dubai Customs #7. Never published without ZAJEL's OK (G29d)"
```

Check that no ID repeats (K154 to K170 and P04 to P05 must be free on the day: push 24b holds K110 to K129 and B12, push 25 K130 to K153) and every row has 14 columns. *(Critic: SEO 2 for K155, K157, K159, K166, P04, P05; proof 14 for K154, K169, K170)*

### 10.9 TASKS rows

- **T20**, status: "**Plan done (9 Oct; revised the same evening with two critiques)**: [plan](research/logistics-2026-10-09/plan.md). The Planner run settled it: no UAE- or Dubai-named phrase gets searches anywhere; 36 of 70 place-free phrases have data somewhere, mostly 10 to 100 a month; India has five at 100 to 1K. So: one industry page (`/industries/logistics`, 'Digital Marketing Agency for Logistics Companies'), shipped held for FLOW and opened in the week of 9 Nov (D69); one post (LG1), dated by the budget (likely late November or December); W7 when zajel.com is fixed; logistics FAQs on the app and software pages; no buyer, UAE or city pages. Likely first year from search: about 2 enquiries (range 0.2 to 7), from India; most likely no client from search in year one; the UAE is unread on Google. C23's air cargo line corrected <date>. Push 26 builds after push 24b's first cut (or from 26 Oct)", ETA "push 26 cut A: about 5 working days; held before FLOW (4 to 5 Nov); open in the week of 9 Nov".
- **D69 to D73** (§6.1), in a new "### Logistics (T20)" block of §2, each with its default; D69, D70 and D72 in the "Next:" line.
- **G29**, with G29a to G29l (§6.2); G29g also noted on D14 and O1 ("re-read 9 Oct, 16:27 IST: still localhost in the canonical, `og:url`, robots.txt and all 26 sitemap URLs; the case study's SEO chapter says 'We handle ZAJEL's SEO'").
- **N41** "Cowork logistics prompt (§10.11): the India half of the Google read (7 searches from Kozhikode) before push 26's copy freezes; the Dubai half through Google Ads' Ad Preview (controls first, 11 searches); Keyword Planner round 2 (about 47 phrases, the founder's four as typed among them), saved in `docs/prompts/cowork-logistics-google-planner-2026-10.md`; results into `docs/research/keyword-planner/2026-10-logistics-round2/`; then R1 to R7 and P1 to P9 applied (plan §2.5)" · depends on G29k.
- **N42** "LG2 `logistics-company-profile` (plan §5): opens only on R6 (3+ guides or agency pages of Google's 9 for 'logistics company profile design', from Kozhikode and Dubai) **and** a real profile or brochure we made (G29e or G29h); otherwise dropped" · depends on N41, G29e, G29h.
- **N43** "Off-site logistics items (plan §7): Clutch focus at one client's share; GoodFirms and TechBehemoths industry tags; the ZAJEL portfolio items, Dribbble and Behance only after ZAJEL's written OK; the trade-press pitch after LG1" · depends on D4, G5, N23, G29c, LG1.
- **N44** "Logistics dated checks (plan §8.3): the held deploy, the opening, day 14, day 28 (S1), 1 Dec (S3, D69 with D67), day 90 (S2, D72)" · depends on push 26 live.
- **N23**, add: "W7 cites LG1's 41-site table and links `/industries/logistics`".
- **N29**, add: "push 26 (logistics) builds after 24b's first cut; if 24b's first cut hasn't merged by 26 Oct, push 26 goes first and 24b inherits `HELD_INDUSTRIES`, the held-link rule (`isHeldIndustryPath`) and the logistics tile".
- **K28** "/industries and the home grid with logistics: laid out on 24b-2's indexable set (9 tiles when logistics opens), or revision 1's 13-tile mosaic and 12-tile home grid if push 26 goes first; no colour blocks touching" · "measured at 390, 768, 1024, 1440 in push 26's checks".
- "Done recently": "9 Oct · Logistics plan (T20): demand, who ranks, buyers' needs and our proof mapped; two critiques applied; one page and one post; [plan](research/logistics-2026-10-09/plan.md)".

### 10.10 Checks

**Before the build:** `node scripts/validate-posts.mjs` (LG1 scheduled, its first money link within 150 words, every link in `routes.json`); `npm run check:dashes`; typecheck; `python3 -I plan-tools/measure.py` on the final strings; `node scripts/segments.test.mjs`; a copy sweep: no "best", "top" or "#1" in a title or H1, no "studio", no "guarantee", ZAJEL's scope always "as our team reports", ZAJEL's counts always labelled and dated, **every sentence that names forwarders, cargo firms, 3PLs, India or Kerala as customers either says "not yet" or describes what we would do** *(Critic: proof 2)*, Tagus "shown as mockups", Drillshore never with a driver figure and never as a logistics client, Clarix never a college, no Panashi, no Arabic claim beyond the web FAQ's wording, no `vercel.app`, no "localhost"; **zajel.com re-read: still localhost, then `ZAJEL_SITE_FIXED` stays false** *(Critic: proof 6)*; if D71 is "no", the work section's lead gets a `workLead` override.

**Build:** one snapshot build through `scripts/agent-tools/heavy` (never in the repo root; at most two heavy jobs at once), then `npm run seo-lint -- --dir <snapshot>/.next` (with the industry-overlap check).

**Browser (muted):** one Chromium pass started with `--mute-audio`, at 390, 768, 1024 and 1440 px, on `/industries/logistics`, `/industries`, `/`, `/work?industry=logistics`, `/ai-videos`, `/case-studies/zajel`, `/case-studies/branding/tagus-global`, `/digital-marketing-agency-dubai`, `/services/app-development`, `/services/custom-software-development`: the four question rows fold on phones and open from md, each section within 1.3 screens at 390 × 844, `/industries/logistics#seo` opens its row; the hero CTA pair ends at or above 560 px at 390; **held:** the page absent from the menus (open the Industries menu once on a phone width), the home grid, `/industries` and the credits, the FAQs' link words plain; **open:** the tile fills its row with no colour blocks touching (K28), the home grid per D73, the film's tile links the page, the credits link it, the menus list it. **Never click mailto, tel, sms or WhatsApp links.**

**Live, after the held deploy (curl):**
- `/industries/logistics` answers 200 with `noindex, follow`; the title, the H1 kicker, the eyebrow and the meta of §4.2; absent from `sitemap-industries`, `llms.txt`, the header's server HTML, `/`, `/industries`, `/case-studies/zajel`'s credits and the Dubai and GCC pages' lists; `/services/app-development` and `/services/custom-software-development` show their new FAQ with the link words as plain text;
- every JSON-LD block parses; `Service` with serviceType "Logistics marketing"; `FAQPage` with exactly two questions (the timelines and AEO); no `Review`, `AggregateRating` or `Offer` price on the page;
- the HTML holds no `vercel.app`, no `localhost`, no em dash, and not the words "We handle ZAJEL's SEO".

**Live, after the opening (curl):** `index, follow`; in `sitemap-industries` and `llms.txt` ("Logistics: Websites, portals, apps and marketing for logistics companies, from the team that designed ZAJEL's portal, app and site."); `/case-studies/zajel`'s credits, the Dubai and GCC pages, the seven service pages' industry rows and the two FAQs link `/industries/logistics`; `/blog/logistics-marketing-strategy` answers 404 before its day and 200 after, then appears in the blog sitemap and on the page's reading list.

**After the opening:** IndexNow for the changed URLs (automatic) plus `/industries/logistics` and `/case-studies/zajel` by name; Bing URL submission of both; Search Console URL Inspection and indexing request for the page; TASKS updated with the push, its URL budget for the week, and N44's dates.

### 10.11 The Cowork prompt (save as `docs/prompts/cowork-logistics-google-planner-2026-10.md`)

**Part 1, Google, located** *(Critic: SEO 2, 9, 12)*. Record, for each search: the location the page states at its foot; map pack (yes or no); AI Overview (yes or no); each of the 9 organic places in order with its type (agency service or industry page, guide, directory or list, gallery or template, a logistics firm's own site, other), its domain, and, for the Dubai reads, whether it shows a UAE address or +971 number. One search a minute; stop at the first CAPTCHA and report how far you got.
- **India, before push 26 freezes its copy** (Cowork's normal Chrome view, not personalised, as for the 26 IT reads; location Kozhikode): digital marketing agency for logistics companies · digital marketing for logistics companies · logistics marketing agency · logistics website design · logistics app development company · logistics marketing strategy · logistics company profile design.
- **Dubai** (Google Ads' Ad Preview and Diagnosis tool in the Planner account: location "Dubai, United Arab Emirates", language English, device mobile; if the tool shows no organic results, stop and say so): **controls first:** courier service · freight forwarder (the read counts only if 7 or more of the 9 organic places on each are UAE firms or UAE pages); then digital marketing agency for logistics companies · digital marketing for logistics companies · logistics marketing agency · logistics website design · logistics company profile design · freight forwarder in dubai · door to door cargo from dubai to india · logistics company in dubai · تخليص جمركي دبي.

**Part 2, Keyword Planner** (the 9 Oct settings: "Get search volume", one run per location for India, Kerala, the UAE, Qatar, Saudi Arabia, and Oman + Bahrain + Kuwait together; then export):
- **The founder's four, as typed** *(Critic: proof 14)*: logistics company marketing agency in uae · logistics company website designing and development agency in UAE · digital marketing service for logisitcs company · designing and creative agency for logistics company.
- Marketing, round 2 (23): lead generation for logistics companies · logistics lead generation services · website design for logistics companies · logistics web design · logistics website development · logistics website design ideas · logistics website examples · logistics company website examples · marketing for shipping companies · courier marketing · courier service marketing · digital marketing for courier services · freight forwarding marketing agency · logistics design agency · customs broker marketing · customs clearance website · packers and movers website design · packers and movers seo · digital marketing for packers and movers · packers and movers leads · delivery app development cost · courier app development cost · logistics software development cost.
- The customer side (14, the UAE and India runs matter most): cargo to india from dubai · dubai to kerala cargo · door to door cargo to kerala · cargo service in dubai to india · dubai to kerala cargo rate per kg · courier service dubai · same day delivery dubai · customs clearance company in dubai · freight forwarder in dubai · sea freight company in uae · air freight forwarder dubai · warehousing company in dubai · شحن من دبي · تخليص جمركي دبي.
- Trust signals and profiles (6): fiata membership uae · aeo certification uae · iata cargo agent accreditation uae · nafl membership · logistics company profile · company profile for tender.

**Part 3, only if the founder approves G29l:** the 30-day UAE test as §2.5 A1 states it, in the same account, with the search-terms report exported on day 30.

Save the exports in `docs/drafts/Keyword planner/` as before; the build session copies them into `docs/research/keyword-planner/2026-10-logistics-round2/` with a README and applies §2.5's rules.

---

## 11. Critic findings: where each one went

| Finding | Verdict | Where |
|---|---|---|
| SEO 1 (critical): the UAE conclusion has no UAE evidence | applied | Labels; Read this first; §1 item 6; §3.1; §3.2 (rewritten, with this revision's autocomplete evidence); §3.3 row 4; §4.1; §10.7 KEYWORDS §2; forecast places |
| SEO 2: R1 can't run as written | applied, the build-wait part partly (§12 item 2) | §2.5 R1, R5; §10.11; G29k; K155, K157, K159, K166, P04, P05 |
| SEO 3: the forecast is about twice the evidence | applied, posts recomputed (§12 item 4) | §2.1; §2.4; Read this first; §1 item 3; T20; a note in `demand.md` §7.4; `plan-tools/forecast_v2.py` |
| SEO 4: 3 to 6 months isn't secured | applied | D69; §3.4; S1; §8.3 day 14; KEYWORDS §4 founder watch rows; §9.2 |
| SEO 5: the website section answers W7's question | applied | §10.3 `sections[0]`; §4.2; §4.4; forecast owners |
| SEO 6: the new-business section repeats LG1 | applied | §10.3 (section deleted, lead-generation FAQ); §2.3; §4.2; §5; `h2check_v2.py` |
| SEO 7: the buyer and brand H2s | applied (buyer H2 chosen over proof 2's, §12 item 6) | §10.3; §4.2; LG2's brief |
| SEO 8: the template's Kerala claim; a doorway lint | applied; the optional targets-band idea not applied (§12 item 5) | §10.2 (`eyebrow`, `solutionsLead`, `playbookLead`); §10.3; §10.6 item 3 |
| SEO 9: LG2 is a guide for a template search | applied | R6; §4.6; §5; N42 |
| SEO 10: the 41-site study needs a citable home | applied | §4.3; §4.4; §5; §7; §10.3 `sections[0]`; §10.5 |
| SEO 11: a cheap UAE demand test | applied as an option | G29l; §2.5 A1; §10.11 Part 3 |
| SEO 12: Bing's counts where buyers use Google | applied | R7; §10.11 |
| SEO 13: ZAJEL a single point of failure | partly (§12 item 1) | G29c; §10.7; §7 |
| SEO 14: the Arabic offer | applied, with proof 10's wording (§12 item 6) | §10.3; §10.7 |
| SEO 15: C23 shouldn't wait | applied | §10.4b; Read this first; §9.1 |
| SEO 16: person and author | applied | §4.2; §10.5 |
| SEO 17: the `.ae` twin | applied | §4.0; §4.1; §10.7 |
| SEO 18: small corrections | applied | §2.3 row 2; §7 Clutch; §2.4 ceilings |
| Proof 1: C23 live now | applied (vehicle note, §12 item 7) | §10.4b |
| Proof 2: one courier stretched into a practice | applied | §10.3 `summary`, `short`, leads, buyer H2, website paragraph; LG1 disclosure; §10.10 sweep |
| Proof 3: the two IT-page FAQs | applied | §10.4; §4.5 |
| Proof 4: push 24b collides | applied | §9.1 to §9.4; §10.1; §10.2; D69; D73; N29; K28 |
| Proof 5: 53 of 89; two guides | applied (re-counted from `buyer-serp.csv`) | §10.3; §4.2; §10.5 |
| Proof 6: "We handle ZAJEL's SEO" | applied | `ZAJEL_SITE_FIXED`; §10.10; G29g |
| Proof 7: AEO, Green Corridor, eSupply | applied (ICP and the release re-read at 16:27) | §10.3; §4.2 |
| Proof 8: the C23 parenthetical | applied | §10.4b |
| Proof 9: the surveys' scope | applied, with the article's own words on the 72% (§12 item 3) | §10.3; §10.5; §5 |
| Proof 10: Arabic lines | applied | §10.3 |
| Proof 11: dates not from the budget | applied | §9.2; D69; §10.5 date |
| Proof 12: consent surfaces; off-site before ask 12 | applied | §10.7; §7; G29c |
| Proof 13: the 41 named prospects | applied (aggregates; the named CSV stays in research) | §4.4; §10.5; §7 |
| Proof 14: the four phrases weren't measured as typed | applied | §1; §2.2; P9; K154, K169, K170; SEO-BLOG-PLAN; T20 |
| Proof 15: no waiver for §2.3's three proof points | applied | D72; §10.7 PRACTICES §2.3 |
| Proof 16: the quote-form FAQ's markup | applied (the AEO FAQ, verified on ICP) | §10.3; §4.2 |
| Proof 17: Clarix | applied | §10.3; §10.7 |
| Proof 18: Drillshore in the transport block | applied | §10.3; G29i; §10.7 |
| Proof 19: Clutch's focus ceiling | applied | §7 |
| Proof 20: effort; two cuts | applied | §9.6; §10.0 |
| Proof 21: small items | applied (attribute dropped; 7 badges; benchmark label; `AT_COST`) | §10.2; §10.3; §10.5 |

## 12. Open disagreements

1. **SEO 13, partly: the page's deploy is not held on ask 12.** The critique makes "send ask 12 before push 26 deploys" G29c's default. We keep that as the target and hold **outreach to other logistics firms and every off-site item** on it (and the off-site items on ZAJEL's written answer), but if ask 12 hasn't gone out, cut A still deploys held and the page still opens on your approval. Reason: every ZAJEL fact on the page is already public on the case study under the same `founder` status, so holding the page adds no protection the case study lacks; the new exposure is showing ZAJEL's work to its competitors, which is outreach. If ZAJEL objects, `HELD_INDUSTRIES` takes the page out the same day.
2. **SEO 2, partly: the build doesn't wait for the India Google read.** The critique makes the India half's run before the copy freeze the default. Cowork needs your Chrome and your time, so it can't be our default action; we schedule it before the freeze and, if it hasn't run, the title ships on Bing's evidence. Reason: the title holds the word "agency", which Bing's page 1 matches with agency pages and directories in both settings; what the read can change (R2's LG1 secondary, R3's W7 section, R6's LG2 gate) changes posts, not the page's title, and a later title change costs one deploy.
3. **Proof 9, one clause: Freightos' "72%".** The critique's rewrite says "72% of those that couldn't quote instantly never quoted" (13 of 18). Air Cargo Week's article, re-read at 16:27 IST, says only "forwarders who quote manually took 57 hours on average, 72 per cent failed to quote" and doesn't state the base; it also says "of the seven forwarders who quoted", which doesn't reconcile with 13 of 18 on its own. So the page quotes the article's words ("72% failed to quote") with the test's scope (the top 20 forwarders, air freight, posing as a US e-commerce firm) and doesn't print a base the source doesn't give. Freightos' own report, if found and read, could settle it.
4. **SEO 3, a method detail, not a rejection:** the critique held posts at revision 1's 47 clicks while moving "logistics marketing" and five web wordings to LG1 and W7. Moving them lifts posts to 73 clicks; the likely year goes from the critique's 1.7 to 1.8 enquiries. Its conclusion stands.
5. **SEO 8's optional item, not applied:** replacing the targets band ("< 1 hour", "1 tap", the website timeline) with dated first-party figures needs a heading override in `Benchmarks.tsx`, whose label says "Targets we plan against". The page's first-party figures already sit in the challenges and the website section, and a fourth override for one industry adds template divergence for little gain. Revisit when a second industry wants the same.
6. **Choices between two fixes for one problem:** for the buyer H2, SEO 7's "How does marketing differ for couriers, forwarders, cargo firms and 3PLs?" over proof 2's "What does each kind of logistics business need?", because it carries the buyer nouns the keyword row assigns to the blocks ("freight forwarding marketing", "3pl marketing") and matches the lead ("each sold differently"). For the Arabic FAQ, proof 10's wording over SEO 14's, because it repeats the live web development FAQ's sentence (D64) and starts with "Not yet". For the solutions lead, both: SEO 8's "on UAE hours for Gulf clients" and proof 2's "our logistics work so far is for one client, ZAJEL".
7. **Proof 1's vehicle:** it suggests folding C23's fix into push 25 since push 25 already edits the file. Push 25 is in its final pass with two reviewers and releases this evening, so we don't reopen it unless its reviewers take the one line; otherwise the fix ships alone the next working day. Both critiques agree on the substance.

---

## Could not verify, and assumptions

- **Google's results** for every logistics search, in every market: every ranking here is Bing's through DuckDuckGo (9 Oct 2026), and for place-free searches those reads were placed in India. Bing is about 2% of India's searches and 4% of the UAE's (StatCounter, September 2026, as the IT plan quotes it). R1 to R7 decide.
- **Where the DuckDuckGo reads were placed:** the control reads show Indian results for place-free searches with the "Arabia" setting; whether DuckDuckGo or Bing placed them by our connection or by DuckDuckGo's own server is unknown. Either way they are not UAE reads. Google's autocomplete returned the same completions for `gl=ae` and `gl=in`.
- **Google Ads' Ad Preview and Diagnosis tool** showing organic results for a chosen location is from how the tool is documented to work, not tested here; R5's controls confirm it on the first search.
- **Positions, timings and the forecast** (§2.4) are assumptions: Advanced Web Ranking's US unbranded curve, the IT plan's commercial factor and enquiry rates, the page ranking from February 2027; our own enquiry rate is unmeasured. Which wordings Planner pools is not published row by row; the pairs are judgements. The reading of the 10 to 100 band as a floor is an inference from the change flags and from Kerala mirroring India.
- **Indexing today** (29% on 4 Oct, the IT plan's figure) was not re-read, so the week-by-week budget (§9.2) is a model, not a schedule; the IT ramp's posts after IT2 and push 27's timing are the IT plan's and TASKS' as of 9 Oct.
- **Push 24b's first cut** has no date on 9 Oct (no 24b branch exists); the 26 Oct trigger is our judgement of the latest start that still puts the held page live before FLOW.
- **Push 25** was read at fa2ebda, its final pass; its merge tonight and IT1 to IT3's dates (20, 23, 27 Oct) are as TASKS and the branch state them. The page builds its prices from `prices.ts`, so a price change follows by itself.
- **dubai.ae's eSupply page** refused our script (403) at 16:27; the wording is the proof critique's and buyers.md's read (page last modified 23 Oct 2025). Re-read on the build day.
- **Freightos' base for "72%"**: not stated in the article (§12 item 3).
- **FreightWaves "a US freight publisher"**: a description, not read from the paper.
- **Re-read on the build day, not by this revision:** NAFL's and IATA's requirement pages, the 41 home pages (LG1), the 12 shipper searches (LG1), DataReportal's "Digital 2026: the UAE", Khaleej Times and The National of 8 Sep 2026, EZDubai and Euromonitor, FLOW, Global Logistics Forum and Breakbulk dates. This revision re-read zajel.com (home, robots.txt, sitemap), ICP's AEO page, the Freightos article, the Green Corridor release and the FreightWaves PDF's address; re-counted `buyer-serp.csv` (53 of 89; B04's two guides) and `site-features.csv` (7 network badges); and re-parsed the Planner's raw UAE export.
- **ZAJEL's scope** is the founder's report; ZAJEL's written approval is not on file (ask 12); which app version carries our design, whether the identity is ours and how the site's tracking connects are unknown (D15d, D15e, G29f).
- **NAFL associate membership** for a non-UAE service firm, trade-press acceptance of a contributed article, and Clutch's list order are not verified.
- **The colour (#8b74ff) and the layouts** are design choices; the build checks them, and the founder may change them.
- **The quote-form questions** (the FAQ) are common practice, not one sourced document.

## Sources (read for this plan)

This folder: `plan-v1.md`, `critique-seo.md`, `critique-proof.md` (with `critique-tools/` and `critique-raw/`), `demand.md`, `clusters.csv`, `cluster-summary.csv`, `serp.md`, `serp.csv`, `buyers.md` (`buyers-raw/buyer-serp.csv`, `site-features.csv`, `logixboard-fw-2024.txt`, `mof-243.txt`), `fit.md`, `suggest/suggest.json`, `data/forecast-rows.csv`; this revision's `plan-tools/forecast_v2.py`, `forecast-v2.txt`, `forecast-v2-rows.csv`, `h2check_v2.py`, `h2check-v2.txt`, `strings-3.tsv`, `measure-v2.txt`, `revision-tools/htmltext.py`, `revision-tools/overlap_v2.py`, `revision-raw/`. Repo (read only): `docs/research/keyword-planner/2026-10-09-logistics/` (README, `volumes-logistics.csv`, `raw/`), `docs/research/it-services-2026-10-09/plan.md` and `forecast.md`, `docs/research/spiderworks-2026-10-08/actions/plan.md` §2.3, `docs/SEO-PRACTICES.md`, `docs/SEO-KEYWORDS.md`, `docs/CONTENT-AUTHORING.md`, `docs/CONSENT-REGISTER.md`, `docs/TASKS.md` (9 Oct, 16:15 IST), `docs/MOBILE-DESIGN-PLAN.md` §3.3, `docs/research/content-wave-3-plan.md` (W7), `docs/SEO-BLOG-PLAN.md`, `docs/launch/rank-tracker.csv`, the code files listed in the header; push 25 at fa2ebda. Web (9 Oct 2026, 16:27 IST): zajel.com (home, robots.txt, sitemap.xml); icp.gov.ae/en/economic-operator/; aircargoweek.com, "Freight forwarders failing to meet customer expectations" (27 Mar 2018); mediaoffice.ae, Green Corridor release (17 May 2026); freightwaves.com (HEAD); dubai.ae/government-procurement (403).
