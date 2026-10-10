# The case for maximum coverage: how many IT pages, of which kinds, and how fast

**For:** T18, the page-count debate (this is the "maximum" side; another worker argues the other side). **Written:** 9 Oct 2026, 00:45 to 02:00 IST. **Research only:** nothing in the repo, its worktrees, the live site or any account was changed.
**Inputs read:** `demand.md` and `demand-clusters.csv` first, then `keywords.md`, `proof.md`, `inventory.md`, `demand-tools/` (`facts.md`, `intent-708.csv`, `intent-discover.csv`, the saved xale.in telecaller page); `docs/research/keyword-planner/2026-10-09-it/` (README, `volumes-708.csv`, `cowork-report.md`); `docs/research/it-founder-answers-2026-10-08.md` (both rounds); the SpiderWorks action plan in full (`docs/research/spiderworks-2026-10-08/actions/plan.md`); SEO-PRACTICES, SEO-KEYWORDS, CONTENT-AUTHORING, CONSENT-REGISTER, SEO-BLOG-PLAN, TASKS; the Cowork reports of 7 and 8 Oct (the newest; check-up 3 has not run yet); push 23's spec (its overlap and H2-family lints); `scripts/seo-lint.mjs`, `src/lib/gates.ts`, `src/lib/indexable.ts`, the `src/content` and `src/app` layout.
**Web requests:** six `curl` reads of Google's own pages (developers.google.com and support.google.com, 3 to 4 seconds apart, 9 Oct 00:49 to 00:50 IST); the spam-policies page came from the SpiderWorks study's saved copy (8 Oct, 15:44 IST). No search engines were queried.
**Files written** (all in `scratchpad/it-plan/`): this file; `scale-max-tools/` with `coverage.py` and `coverage.json` (demand coverage by tier), `pageset.py` and `pageset.csv` (the 88 URLs below as data), `measure.py`, `drafts.txt`, `drafts2.txt` (every title and meta in this file, measured), `learn-price-pools.txt` (Discover's learn, price and compare pools), `html2txt.py`, `google-raw/` (the Google pages and a fetch log).

---

## 1. The answer in one minute

1. **The largest honest set is 88 new IT URLs in 12 months**, about 96 at the ceiling: 9 service, solution and city pages on marketlube.in, 13 pages on marketlube.ae, 56 posts (14 vendor-pricing and alternative posts, 2 cost guides, 7 compliance explainers, 12 learn, examples and AI-solution posts, 5 templates, 1 glossary, 6 module buy-or-build posts, 9 round-3 intents), 6 first-party data pages, 2 calculators and 2 new IT case studies. Each one owns a distinct measured intent (or carries proof another page needs) and carries facts no sibling has. With the roughly 60 IT URLs live or queued today, that is about 150 IT URLs by October 2027.
2. **300+ new IT pages is not reachable at quality, and the data says why.** The 708 phrases and Discover's 13,207 ideas resolve into about 75 measurable page intents, plus about 25 price, examples and compliance intents Discover found that we can own, plus about 30 that round 2 may confirm: roughly 130. About 25 are owned today, about 18 are Gulf markets (and Trivandrum) where we have no client, and 7 are national heads our rules skip. What remains is this plan. A 300-page set would put three or four URLs on every intent (they would split the same Planner pools, where one page already ranks for 10 to 150 phrasings) or add city, emirate and industry variants with no client of ours in them, which is Google's own doorway example (section 2).
3. **"300+ pages" for the site, yes.** marketlube.in lists 167 URLs in its sitemaps today; pushes 22 and 23 take it to about 182. With this plan's 75 marketlube.in URLs and about 4 non-IT posts a month, it passes 300 indexable URLs around month 12 (marketlube.ae adds 13 of its own).
4. **The calculation that matters most: page count on marketlube.in barely moves the money.** Of the measured IT value (demand.md's index: searches x top-of-page bid x intent x proof fit), today's owners hold **8%**. Every marketlube.in page we could honestly add lifts that to **13%**. Opening marketlube.ae and a Kochi page lifts it to **89%**, and half of all the value (49.6%) is Dubai-named head searches that need a licensed Dubai address to rank. The biggest lever for "rank on all the IT keywords" is the UAE presence decision, not the number of pages.
5. **Ramp:** 8 URLs in weeks 1 to 4 (push 25), 22 more in months 2 to 3 (30 in all), 32 more in months 4 to 6 (62), 26 more in months 7 to 12 (88). The pace is set by an indexing rule, not by ambition: Google had indexed 34 of the 118 URLs it knew on 4 Oct and was holding 74 as "Discovered, currently not indexed", so new IT URLs per week are capped at half of what Google newly indexed the week before (floor 2). If indexing stalls, the same 88 arrive about six weeks later, or the year ends near 75.
6. **What it needs:** the decisions in section 11, five of which change the scope (own builds count as proof for service pages; split ERP and web apps out of the software pillar; register marketlube.ae now and push for 1 Dec; a vendor-pricing post family; a national stack page), the round-2 Planner run this week, ZAJEL's written OK plus two more GCC permissions, three Kochi web clients, push 23's overlap and H2 lints widened to every IT family, a single price file, and about 80 working days of build and fact-check time over the year.

---

## 2. What Google's policies allow, in Google's words (dated)

| Source (date on the page) | What it says that bears on page count |
|---|---|
| **Spam policies**, "Doorway abuse" (last updated 2026-08-28 UTC; saved copy of 8 Oct 2026, 15:44 IST) | "Doorway abuse is when sites or pages are created to rank for specific, similar search queries. They lead users to intermediate pages that aren't as useful as the final destination." Examples include "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page" and "Creating substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy". |
| **Spam policies**, "Scaled content abuse" (same page) | "Scaled content abuse is when many pages are generated for the primary purpose of manipulating search rankings and not helping users. This abusive practice is typically focused on creating large amounts of unoriginal content that provides little to no value to users, no matter how it's created." Examples include "Using generative AI tools or other similar tools to generate many pages without adding value for users" and "Stitching or combining content from different web pages without adding value". And: "If you're hosting such content on your site, exclude it from Search." |
| **Google Search Central blog, 5 Mar 2024**, "What web creators should know about our March 2024 core update and new spam policies" | The policy covers scale "whether automation or humans are involved": "producing content at scale is abusive if done for the purpose of manipulating search rankings". |
| **Creating helpful, reliable, people-first content** (last updated 2026-10-05 UTC; read 9 Oct, 00:49 IST) | Warning signs include "Are you producing lots of content on many different topics in hopes that some of it might perform well in search results?", "Are you using extensive automation to produce content on many topics?", "Are you mainly summarizing what others have to say without adding much value?", "Are you writing to a particular word count because you've heard or read that Google has a preferred word count? (No, we don't.)" and "Did you decide to enter some niche topic area without any real expertise, but instead mainly because you thought you'd get search traffic?" Its first quality question: "Does the content provide original information, reporting, research, or analysis?" |
| **Guidance on using generative AI content** (last updated 2026-10-01 UTC) | "using generative AI tools or other similar tools to generate many pages without adding value for users may violate Google's spam policy on scaled content abuse"; "It is critical to manually factcheck and review all AI-generated content for accuracy and trustworthiness before publishing", which "also applies to metadata like <title> elements, meta description elements, structured data, and alternate texts for images". |
| **A guide to Google Search ranking systems** (last updated 2025-12-10 UTC; the old helpful-content FAQ address now redirects here) | "Our ranking systems are designed to work on the page level ... Site-wide signals and classifiers are also used and contribute to our understanding of pages." |
| **Optimize your crawl budget** (last updated 2026-07-22 UTC) | Written for, among others, "Sites with a large portion of their total URLs classified by Search Console as Discovered - currently not indexed" (our case). "Even if the crawl capacity limit isn't reached, if crawl demand is low, Google will crawl your site less." Demand rests on "Perceived inventory" ("If many of these URLs are duplicates ... this wastes a lot of Google crawling time on your site"), popularity and staleness; for Search, resources follow "popularity, overall user value, content uniqueness, and serving capacity". |
| **Page indexing report help** (no date on the page; read 9 Oct, 00:50 IST) | "Discovered - currently not indexed: The page was found by Google, but not crawled yet. Typically, Google wanted to crawl the URL but this was expected to overload the site; therefore Google rescheduled the crawl." "Crawled - currently not indexed ... It may or may not be indexed in the future; no need to resubmit this URL for crawling." |

**What this means for a maximum plan.** Volume itself is not the violation. Sameness, funnels to one page, pages made "primarily" for rankings and unreviewed mass output are. So the ceiling is set by three things: how many **distinct intents** exist (one page per intent), how many **facts only that page has** we can put on each, and how fast Google **indexes** a site it already crawls sparingly. Site-wide signals mean a batch of weak pages can cost the strong ones, which is why every family below has a gate in code and a lint before it ships. Our own rules say the same: one intent, one URL (PRACTICES §1.1); a page needs a distinct intent, dedicated pages ranking, 3 real proof points and 700 words that don't repeat the parent (§2.3); no place lists or geo pages without local proof (§1.2, §2.4); "doorway pages" and "AI-spun filler" are on the never list (§12); Dubai service intents belong to marketlube.ae (SEO-KEYWORDS §0 rule 4).

---

## 3. What one page can rank for

- **Planner pools phrasings itself.** 81 of the 466 India phrases with data sit in 34 pools with identical ranges, competition and bids (web and website, design and designing, company and agency); six Qatar web wordings are one pool; "app development company in dubai" is the same pool as "mobile app development company in uae" (demand.md §8.3). 242 of the 708 phrases have no data anywhere.
- **Results agree.** On Bing (the sibling captures of 8 Oct), "website development company in kerala" and "web development company in kerala" share 5 of their top 10 URLs; so do "web design dubai" and "website design company dubai". The one split to respect: design against development shares only 0 to 1 of 10 URLs (3 to 5 of 10 domains), so firms that rank keep separate pages for the two (section 6.1, P07).
- **How many phrasings each owner in this plan would carry** (`coverage.py`, from demand-clusters.csv):

| Owner page | Planner rows | 708 phrasings | Discover pools | Value |
|---|---|---|---|---|
| marketlube.ae web page (and its AED guide) | 12 | 58 | 90 | 187.4 |
| marketlube.ae app page | 6 | 12 | 62 | 200.7 |
| `/services/app-development` (opened) | 4 | 10 | 62 | 1.4 |
| marketlube.ae software and portal page | 8 | 29 | 40 | 27.6 |
| `/web-design-company-calicut` (with the Business Profile) | 3 | 14 | 34 | 2.4 |
| `/services/custom-software-development` | 6 | 15 | 32 | 0.6 |
| `/services/web-development` | 7 | 18 | 21 | 10.4 |
| marketlube.ae IT support page | 2 | 8 | 29 | 21.0 |

One URL per intent already covers 20 to 150 phrasings. A second URL for the same pool would compete with the first, not add a ranking.

---

## 4. Our indexing reality, and the rule that sets the pace

**Where we are** (Cowork, 7 and 8 Oct, both on Search Console's data of 4 Oct; check-up 3 runs on 9 Oct and has no report yet): 34 of 118 known URLs indexed (29%); 74 "Discovered, currently not indexed", 7 "Crawled, currently not indexed" (including `/industries/retail-ecommerce`); Bing had indexed 2 URLs. `/services/web-development` was still "Discovered" on 8 Oct; the software, CRM and AI pages had indexing requested on 7 Oct. TASKS K12 flags the day-30 target (80% indexed by 1 Nov) as at risk. Pushes 22 and 23 add about 15 URLs this month regardless of this plan.

**The rule (proposed; Cowork already reads the inputs every Monday, SpiderWorks CW6):**
- New IT URLs next week ≤ max(2, half the URLs Google newly indexed this week), while fewer than 70% of known URLs are indexed; ≤ max(4, the number newly indexed) once 70% or more are.
- CW6's post test stays on top: the share of posts at least 14 days old that are indexed must rise; two flat weeks mean posting drops to 2 or 3 a week.
- Pushes already committed (22, 23, 24a, 24b) don't count against the IT budget; push 25 (8 URLs, section 7) is a one-off.

**Why half:** the backlog shrinks only while we add fewer URLs than Google indexes. At 74 discovered and, say, 15 newly indexed a week, half keeps about 7 a week flowing in and clears the backlog in about ten weeks.

**Two scenarios:**

| | Google keeps up (10 to 20 newly indexed a week, as the 80% and 95% targets need) | Indexing stalls (4 or fewer a week) |
|---|---|---|
| IT budget a week | 5 to 10 | 2 |
| This plan's average need | 2 to 3 a week | 2 to 3 a week |
| New IT URLs by month 3 / 6 / 12 | 30 / 62 / 88 | 26 / 52 / 88 if the stall lifts by spring; about 75 if it never does (posts are cut first) |

---

## 5. Where the measured demand is, and what each tier of pages can reach

Tiers used everywhere in this file: **T0** owned today by an indexable page or a live or queued post; **A** a new owner we can publish without new proof; **B** a new owner that waits on a named input (a founder decision, the round-2 measurement, a consent row); **C** waits on new proof or presence we can plausibly get within 12 months (marketlube.ae with ZAJEL's written OK; three Kochi web clients); **D** no owner within 12 months (no proof and no presence plan); **X** never a marketlube.in target (job, brand, partner, freelancer, product heads, national heads by KW §3, xale.in's product intents). Every one of the 295 rows in `demand-clusters.csv` is mapped in `coverage.py`; none is unmapped.

**5.1 Measured value by tier** (sum of `value_score`, 585.2 in all)

| Tier | Value | Share | Cumulative |
|---|---|---|---|
| T0 today | 47.7 | 8% | 8% |
| A | 20.9 | 4% | 12% |
| B | 9.7 | 2% | 13% |
| C | 442.7 | 76% | 89% |
| D | 39.4 | 7% | 96% |
| X | 24.9 | 4% | 100% |

Inside C: Dubai- or UAE-named head pools 290.4 (49.6% of all value), bare phrases searched in the UAE 134.7 (23.0%), Abu Dhabi and Sharjah 13.8 (2.4%), Kochi web 3.7 (0.6%). On Bing, none of 21 UAE service results had a `.in` domain, and the head results were `.ae` firms with Dubai addresses (keywords.md §1). So a marketlube.ae without a licensed address can own these intents on paper and compete for the mid-tail, price and UAE-buyer-of-an-Indian-team searches; the heads wait for the day-180 presence decision (D48, 31 Mar 2027).

**5.2 Buyer-side searches in each tier's home market** (midpoint sums of hire, hire-head, price, compare, vendor, learn and product-price rows; ranges, so long tails run high)

| Tier | India | Kerala (bare, localised) | UAE | Qatar | Saudi | Oman, Bahrain, Kuwait |
|---|---|---|---|---|---|---|
| T0 | 54,350 | 35,970 | 7,500 | 0 | 0 | 0 |
| A | 96,200 | 14,560 | 9,105 | 0 | 0 | 0 |
| B | 8,500 | 765 | 1,500 | 0 | 0 | 0 |
| C | 5,500 | 0 | 102,680 | 0 | 0 | 0 |
| D | 2,300 | 0 | 17,710 | 6,745 | 10,430 | 7,450 |
| X | 36,250 | 3,800 | 4,515 | 100 | 100 | 55 |

A's India figure is mostly vendor-price searches (Zoho, Tally, Marg, Odoo), which carry low value per search: the reason A adds 4% of value on 96,200 searches.

**5.3 The 708 phrases by tier** (all / with data): T0 91 / 53; A 7 / 7; B 4 / 4; C 95 / 77; bare phrases split by market (their Kerala share is T0, their UAE share C) 85 / 81; D 261 / 128; X 165 / 116. At most 282 of the 708 (222 of the 466 with data) can have an owner within 12 months; the other 426 are Gulf markets with no client, products, jobs, partner statuses and national heads. No page we may honestly build ranks for those.

---

## 6. The page set, type by type

Summary (`pageset.csv` holds all 88 rows with their evidence, proof and gate):

| Type | New URLs | Tier mix | What makes each one different | Gate |
|---|---|---|---|---|
| Service, solution, pricing and city pages, marketlube.in | 9 | A 3, B 4, C 2 | 3+ named proof rows with their labels; its own deliverables, from-prices and timings; 6 to 10 buyer FAQs from measured phrases; labelled sample screens; under 20% shared 8-word sequences with any sibling | PRACTICES §2.3 in code (a `serviceProof()` count), SEO-KEYWORDS row |
| marketlube.ae pages | 13 | C | UAE proof (ZAJEL), AED prices with the VAT note, UAE hours from Calicut, UAE-only FAQs; under 20% overlap with the `.in` counterpart | D42, D48, 3 permissioned GCC projects |
| Vendor-pricing and alternative posts | 14 | A 4, B 10 | 10+ vendor prices, each with its source link and date; a 3- and 5-year cost table from our calculator; "when to stay with X"; a distinct H2 set | quarterly freshness lint |
| Cost guides | 2 | A 1, B 1 | 8+ lines from our own price file; an estimator; timelines from our builds | price-file lint |
| Compliance explainers | 7 | B | every rule linked to its primary source and dated; a field-level checklist from modules we built | measured intent; primary sources read on the day |
| Learn, examples and AI-solution posts | 12 | A 6, B 6 | our own systems as the worked examples (published screens or labelled samples) | first-party element |
| Templates and checklists | 5 | B | a downloadable template we actually use | measured intent |
| Glossary | 1 | B | one URL, each term with an example from a system we built; no term pages | none beyond quality |
| Module buy-or-build posts | 6 | B | the module's real feature list from our build; dated vendor ranges; a decision table | round 2 or 3 |
| Round-3 intents | 9 | B | named when measured | 100 to 1K in India or the target country |
| First-party data pages | 6 | B | our own measurements, method box, downloadable table | 25+ sites per slice |
| Calculators | 2 | B | the price file and vendor file, computed | own URL only if "calculator" phrases measure |
| New IT case studies | 2 | C | a nameable client build with consent | G26 |
| **All** | **88** | **A 14, B 57, C 17** | | |

### 6.1 Service, solution, pricing and city pages on marketlube.in (9)

| ID | URL | Title draft (rendered length) | Tier, when | Intent evidence (Planner, 8 Oct run) | Proof and unique facts | Gate |
|---|---|---|---|---|---|---|
| P01 | `/services/app-development` (lift noindex) | Mobile App Development Company in Calicut, Kerala (49) | A, weeks 1 to 4 | mobile app development company in kerala 100 to 1K (Kerala, Rs 129, competition 4); "mobile app developers / development" searched in Kerala 1K to 10K (Rs 167) | Xale's Android app (Xale is built by the team behind Marketlube); ReelsBuddy's web app and its private team app with sales, projects, file sharing and management, HR, and accounts and auditing modules (founder, 8 Oct 23:58; no screenshots or store links); ZAJEL's app (interface design and development support); app types, from-prices, store-publishing steps in the client's own accounts | D22 answered ("dont question it"); the gate text changes from "2 shipped apps with store links" to "proof described on the page", logged in SEO-KEYWORDS |
| P02 | `/pricing` | Website Packages and Software Prices in Kerala (59) | A, weeks 1 to 4 | website design packages, website packages, web development packages, web development pricing: 100 to 1K each in India | the pricing stage's from-prices per package and service, consistent with what the site prints (websites from ₹60,000; GCC websites from AED 8,000; the SaaS pack from ₹10,000); AED as one sentence per service (rule 4) with the VAT note (D38); links to every cost guide | prices set (founder: "You can decide pricing on your own") |
| P03 | `/services/erp-development` (split from the software pillar) | Custom ERP Development in Calicut, Kerala (54) | A, weeks 1 to 4 | Kerala-named ERP 700 midpoint (erp software in kerala 100 to 1K); ERP searched bare in Kerala 750; India: erp development company 100 to 1K (Rs 354), custom erp software 100 to 1K (Rs 240), erp implementation services 100 to 1K (Rs 1,973) | four proof points: ReelsBuddy's ERP (a Marketlube company; screens and dated counts already on its case study), our own accounting software (modules only: daybook, ledger, receivables and reminders, branch-wise P&L, assets, capital, liabilities, budget planner, commission; never shown), Xale's CRM, ERP and HR modules (founder-reported), the Branch Accounts system (client withheld). The AI layer: Xale's telecaller in xale.in's words ("an AI voice agent built into Xale CRM"), Skymark Education's AI receptionist and ReelsBuddy's proposal, quotation and automatic invoice maker (both "reported by our team"). An Odoo and Zoho block with their published prices, linked and dated, and no partner wording | decision M1 (own builds count as proof for service pages; D53d still keeps them out of city gates). The software pillar drops ERP from its title |
| P04 | `/services/web-application-development` (split) | Web App and Portal Development in Calicut, Kerala (49) | B, months 2 to 3 | web app development 1K to 10K India and 100 to 1K in Kerala (Rs 144); web app development company 100 to 1K India (UAE Rs 2,635); custom web application development 100 to 1K India | ZAJEL's customs portal (designed, development supported, live, checked 7 Oct 2026); Clarix's CMS, admin panel and OTP login (reported); ReelsBuddy's installable web app; Xale's web app; the Branch Accounts dashboard | decision M2 (SEO-KEYWORDS §1.2 says "no second software page") plus a Google read showing dedicated web-app pages |
| P05 | `/services/accounting-software-development` | Accounting Software Development in Calicut, Kerala (50) | B, months 4 to 6 | product context: billing software in kerala 100 to 1K, accounting software in uae 100 to 1K (Rs 1,308); the build phrases are in round 2 | our accounting software's modules, the Branch Accounts system, ReelsBuddy's accounts, auditing and automatic invoices; GST e-invoicing and audit-trail duties (India), VAT and e-invoicing readiness (UAE); labelled sample screens | round 2 shows a build phrase at 100 to 1K in India; G26(c) |
| P06 | `/services/nextjs-development` | Next.js Development Company in Calicut, Kerala (59) | B, months 4 to 6 | next js development company 100 to 1K India, 10 to 100 Kerala | clarixeducation.com (headless Next.js), yesjay.in (Next.js 16), DiYES's admissions page (Next.js on Vercel), zajel.com (our `curl` of 7 Oct: `x-powered-by: Next.js`), marketlube.in itself | decision M6 (a stack phrase is not a national head) |
| P07 | `/services/web-design`, with `/services/web-development` retitled "Website Development Company in Kerala" (50) | Web Design Company in Kerala (41) | B, months 2 to 3 | web design company in kerala 1K to 10K (Rs 114) against website development company in kerala 100 to 1K (Rs 95); Trends, Kerala: web design 52, website development 15; Bing: 0 to 1 shared URLs between design and development searches | design-led proof (interfaces, conversion) on one, build-led proof (stacks, CMS, integrations, speed) on the other, overlap under 20% | decision M3: only if Google's first page (Cowork, signed out, Kozhikode, CW3 by 25 Oct) shares 2 or fewer URLs between the two Kerala searches; otherwise 24a-5's single page stands |
| P08 | `/web-design-company-kochi` | Web Design Company in Kochi (Cochin) (49) | C, months 4 to 6 | web design company in kochi 1K to 10K in Kerala (Rs 119); web or website development company in kochi 100 to 1K (Rs 133) | three Kochi web case studies: Clarix, Yesjay if Aluva counts, and one more | D25 and D51j, one more Kochi web client, and 28 days of the Calicut page's data (SpiderWorks L1) |
| P09 | `/services/ai-voice-agents` | AI Voice Agent Development in Calicut, Kerala (58) | C, months 7 to 12 | "ai voice agent" 1K to 10K India is xale.in's product intent; the build phrases are in round 2 | Xale's telecaller (xale.in's wording), Skymark's AI receptionist (reported), a third voice build | a third voice build and a build phrase at 100 to 1K in India; never the product phrase |

**Meta description drafts** (measured; each has the keyword, one proof point and a soft call to action):
- P01 (154): "Mobile app development company in Calicut, Kerala, from the team behind Xale's Android app and ReelsBuddy's private team app for sales and HR. Talk to us."
- P02 (155): "Website packages and software development prices in Kerala, from the team that built zajel.com and Clarix Education's site. See what each package includes."
- P03 (158): "Custom ERP development in Calicut, Kerala: sales, projects, files, HR and accounts in one system, as in the ERP we built for ReelsBuddy. Compare it with Odoo."
- P04 (150): "Web app and portal development in Calicut, Kerala: client portals, dashboards and web apps, like the customs portal we designed for ZAJEL. Talk to us."
- P05 (151): "Accounting software development in Calicut, Kerala: daybook, ledgers, reminders and branch-wise P&L, as in the system our own books run on. Talk to us."
- P06 (158): "Next.js development company in Calicut, Kerala: fast, search-ready sites and web apps such as clarixeducation.com and yesjay.in, built on Next.js. Plan yours."

With P03, the software pillar's title becomes "Custom Software Development in Calicut, Kerala" (59): its Calicut page left the plan (IT-4), so rule 2 lets the pillar carry Calicut in the title and the H1 kicker. If the plan keeps a Calicut software page in reserve, the title stays Kerala-only.

### 6.2 marketlube.ae (13)

| ID | Page | Title draft (length) | When | Evidence |
|---|---|---|---|---|
| AE01 to AE04 | home, UAE work, about (Calicut head office, UAE hours), contact (own route) | | months 2 to 3 | v0 (SEO-KEYWORDS §2) |
| AE05 | web design | Web Design for Dubai and UAE Businesses (52) | months 2 to 3 | Dubai web pools 1K to 10K (Rs 1,548 to 1,965); bare web phrases in the UAE 16,850 midpoint; Trends, UAE: web design 55, website development 27 (IT-21: "Web Design" leads) |
| AE06 | website development (only if the design and development test passes) | Website Development for UAE Businesses (51) | months 4 to 6 | web development company in dubai 1K to 10K (Rs 1,676) |
| AE07 | apps | App Design and Development for UAE Businesses (58) | months 4 to 6 | Dubai app pools 10,500 midpoint (Rs 3,952 to 5,454); bare app phrases in the UAE 14,900 |
| AE08 | software and portals | Software and Portal Development for UAE Businesses (50) | months 4 to 6 | software company in dubai 1K to 10K; bare software phrases 2,600 |
| AE09 | IT support (if IT-12 sends it here) | IT Support for UAE Businesses, Run From Kerala (59) | months 4 to 6 | IT company or services in Dubai 7,050; managed IT services in dubai 100 to 1K (Rs 4,562) |
| AE10 | UI/UX | UI/UX Design for UAE Apps and Portals (50) | months 7 to 12 | 600 Dubai-named, 2,050 bare |
| AE11 | AED guide | Website Cost in Dubai: AED Price Guide (2026) (58) | months 4 to 6 | website development cost in dubai 100 to 1K in the UAE (Rs 718); SEO-BLOG-PLAN §G already parks `website-development-cost-dubai` for `.ae` |
| AE12 | AED guide | App Development Cost in the UAE (AED, 2026) (56) | months 7 to 12 | 10 to 100 today: ships only if round 2 shows 100 to 1K |
| AE13 | AED guide | ERP Cost in the UAE: Odoo, Zoho or Custom (54) | months 7 to 12 | round 2 (erp cost in uae, odoo implementation cost uae) |

Rules that keep these out of doorway territory: each page carries ZAJEL (website designed and built; customs portal designed with development support; app interface designed with development support; IT support, all as the case study labels them) plus Indian builds as the other proof points; Panashi appears by name on the UAE work page only, its work never described (founder, round 2), and it counts as a named client, not as one of the three permissioned projects; titles say "for Dubai and UAE Businesses", never "company in Dubai", until a licensed address exists; no `LocalBusiness`, no UAE address, English only (D16, D21); AED prices carry "excl. UAE VAT where applicable" (D38); every page stays under 20% shared sentences with its `.in` counterpart; no hreflang unless a pair is genuinely the same content localised (by default none); UAE case studies stay canonical on one domain and show as cards on the other; no Abu Dhabi or Sharjah pages (no client there; the UAE pages carry those phrasings). **Gate:** register marketlube.ae now (D42, about AED 125 a year, a noindex holding page), send ZAJEL's written-OK ask (ask 12) and two more GCC permission asks (Tea Today, Tailor on Wheels, Blaze or Tagus Global) this month, and take the v0 go to D48 on 1 Dec with 3 permissioned GCC projects with verified years. If 1 Dec is no-go, AE01 to AE05 move to months 4 to 6.

### 6.3 Vendor-pricing and alternative posts (14)

The founder's direction: "tackle odoo developers, by custom built, because we can compare them" and "we can custom built, better than zoho and odoo". These are the measured openings (Discover, price-product class):

| ID | Title draft (length) | Tier, when | Intent |
|---|---|---|---|
| S03 | Odoo Pricing in 2026: India, UAE and Saudi Explained (52) | A, weeks 1 to 4 | odoo pricing 1K to 10K in India and the UAE (Rs 513); odoo erp, crm and enterprise pricing 100 to 1K. One URL with INR, AED and SAR tables: never one page per country |
| S04 | Zoho Pricing in India (2026): Zoho One and Suites (49) | A, weeks 1 to 4 | zoho price 1K to 10K India |
| S06 | Zoho CRM Pricing in India (2026) and the Real Cost (50) | A, months 2 to 3 | zoho crm cost 1K to 10K India |
| S07 | Tally Prime Price in 2026 and When Custom Billing Pays (54) | A, months 2 to 3 | tally software price 1K to 10K India, 100 to 1K Kerala |
| S20 | WhatsApp Business API Pricing in India and the UAE (50) | B, months 2 to 3 | whatsapp business api provider 100 to 1K India (UAE Rs 1,717); read Meta's page on the day (the 72-hour window question in 24a-1) |
| S21 | Zoho Creator Pricing vs a Custom Build (2026) (58) | B, months 4 to 6 | 1K to 10K India |
| S22 | Zoho ERP Pricing in India: Plans and the Real Cost (50) | B, months 4 to 6 | 1K to 10K India |
| S23 | Zoho Alternatives for Indian and Gulf Businesses (48) | B, months 4 to 6 | zoho competitors 100 to 1K India (UAE Rs 1,971) |
| S24 | Odoo Alternatives: Custom ERP, ERPNext and More (60) | B, months 4 to 6 | round 2 (no "odoo alternative" idea surfaced in Discover) |
| S25 | SAP Business One Cost in India for SMEs (2026) (59) | B, months 4 to 6 | sap software cost 1K to 10K India |
| S26 | ERPNext Pricing: Self-Hosted, Frappe Cloud or Custom (52) | B, months 4 to 6 | 100 to 1K India (UAE Rs 2,418) |
| S27 | HubSpot vs Zoho CRM Cost for Indian Teams (2026) (48) | B, months 4 to 6 | hubspot crm cost and freshsales pricing 100 to 1K India |
| S45 | Marg, Winman or Tally: Billing Software Prices Compared (55) | B, months 7 to 12 | marg erp price and winman software price 1K to 10K India (Winman 100 to 1K in Kerala) |
| S46 | Microsoft Dynamics 365 Pricing for SMEs (2026) (59) | B, months 7 to 12 | 100 to 1K India |

Each is unique by construction: the vendor's own plan table (link, date, currency), add-ons, partner implementation rates as sourced ranges, renewal costs, our 3- and 5-year cost model, the custom alternative from our price file, "when to stay with this vendor", migration notes, the disclosure line ("We build custom systems, and we still point some teams to Zoho"), no affiliate links (so no thin-affiliation question), no claims about a vendor's quality we can't source, no partner wording. B14 (`custom-erp-vs-odoo-zoho`) and A6 (`zoho-crm-vs-custom-crm`) keep their comparison intents and get distinct headings at their next refresh (SpiderWorks L18): push 23's H2-family check already finds them sharing a skeleton. The family is capped at 14: beyond the products we build an alternative to, the "primary purpose" of the site would blur (helpful-content question "Does your site have a primary purpose or focus?").

### 6.4 Cost guides and calculators (2 posts, 2 tools)

- **S01** App Development Cost in India (2026): A Price Guide (51), A, weeks 1 to 4: "cost to develop an app" and "mobile app cost" 1K to 10K India; "mobile app development cost in india" 100 to 1K. Our from-prices, a feature-to-cost table, the estimator, timelines from Xale's and ReelsBuddy's apps (no client figures).
- **S13** E-commerce Website Cost in India (2026 Guide) (58), B, months 2 to 3: ecommerce website cost, ecommerce site development cost and shopify website development cost, 100 to 1K each in India; waits on A2's 60-day read (about 28 Nov), as IT-16 set.
- **T01** website cost calculator and **T02** ERP 5-year cost calculator: built inside A2 and S03 first; own URLs only if round 2 shows "website cost calculator" or "erp cost calculator" at 100 to 1K in India. Server-rendered method and price table; the calculator is an enhancement (PRACTICES §1.4).
- Already owned and kept: A2 (website cost, Kerala), B11 (custom software, CRM and ERP build cost), N3 (AI automation cost), W9 (website maintenance). No CRM cost post (crm development cost is 10 to 100; A6 keeps "crm pricing").

### 6.5 Compliance explainers (7, all B)

S14 Payroll Software in the UAE: WPS Rules, Buy or Build (52), months 2 to 3 (payroll software in uae 100 to 1K, Rs 5,331; hr and payroll software 100 to 1K in the UAE, Rs 7,174); S15 Accounting Software in the UAE: VAT, Tax and E-Invoicing (56), months 2 to 3 (100 to 1K in the UAE, Rs 1,308); S16 Billing Software in Kerala: GST Rules, Buy or Build (51), months 2 to 3 (100 to 1K Kerala); S31 UAE E-Invoicing Service Providers: How to Choose One (52), months 4 to 6 (round 2; C23 keeps the timeline intent); S32 GST E-Invoicing Rules for Software Buyers in India (50) and S33 Audit Trail Rules for Accounting Software in India (50), months 4 to 6, each only once measured; S47 ZATCA e-invoicing for UAE and Indian suppliers, in English, months 7 to 12, once measured (Arabic stays held: D21). Each links every rule to its primary source (Ministry of Finance, FTA, GSTN, CBIC, MCA, ZATCA) with the date read, says it is not legal advice, and carries a field-level checklist of what the software must do, drawn from the modules we have built. UAE learn posts live on marketlube.in, as C23 does: they are not Dubai service intents.

### 6.6 Learn, examples and AI-solution posts (12)

A: **S02** ERP Implementation: Steps, Timeline and Real Costs (50; erp implementation 1K to 10K India, Rs 163), weeks 1 to 4. **S05** What Is ERP? The Modules, Shown in a Real ERP (58; what is erp 10K to 100K India), weeks 1 to 4, with ReelsBuddy's ERP as the worked example. **S08** CRM Examples: Five Real CRMs and What Each One Does (51; crm software examples 1K to 10K India; types of crm software 100 to 1K): Xale, Skymark's first CRM, the Branch Accounts system, ReelsBuddy's sales CRM, DiYES's CRM tagging. **S10** Dashboard Design Examples From Real Business Systems (52; three dashboard phrasings at 100 to 1K India). **S11** AI Automation Examples From Systems We Built (57; ai automation examples 100 to 1K India). **S12** Website Development Quotation: A Sample, Line by Line (53; quotation for website development 100 to 1K India, Rs 184), our own quote structure with prices from the price file. All months 2 to 3 except S02 and S05.

B: **S09** What Is a CRM? A Plain Guide With Real Examples (60; what is crm 10K to 100K India, 1K to 10K UAE; written only if S08's angle leaves enough that is new). **S17** AI Receptionist for Education Businesses: What It Does (54), **S18** AI Voice Agents: What It Takes to Build One (56) and **S19** Automatic Quotations and Invoices From Your CRM (60), months 2 to 3 once round 2 measures them; S17 needs Skymark's register row first, S18 stays off xale.in's product phrase "ai voice agent". **S28** BPM Software vs Custom Workflow Automation (55; business process management software 1K to 10K India, UAE Rs 2,499) and **S29** Construction Company Website Examples From Kerala (49; "best construction websites" 100 to 1K India, with Luxart and Hiline's first site; the word "best" stays out of our title), months 4 to 6.

### 6.7 Templates and checklists (5) and the glossary (1)

S34 Software Requirements Template for Small Businesses (51), S35 Website Brief Template: What to Send Before a Quote (51), S36 IT Audit Checklist for Small Offices (49; it audit 100 to 1K India, UAE Rs 764), months 4 to 6; S37 UAT Checklist: Test Software Before It Goes Live (48) and S38 ERP Data Migration Checklist: From Tally or Excel (49), months 7 to 12. Each ships with the file we actually use. S30 ERP and CRM Glossary: Terms With Real Examples (59), months 4 to 6: one URL with anchors (the "erp system stand for" and "crm stand for" pools are 1K to 10K in India), never a page per term.

### 6.8 Module buy-or-build posts (6) and round-3 intents (9)

From modules we have built (founder, round 2): project management (ReelsBuddy's projects module and production board), document management (its file sharing and management; ZAJEL's customs documents flow), HR and payroll in India (Xale's HR module, ReelsBuddy's HR and hiring), commission management and budget planning (our accounting software), and "sales CRM or ERP first?". Months 7 to 12, each once round 2 or 3 measures its build or buy-versus-build phrase at 100 to 1K in India. If a build phrase measures as a hire intent ("hr software development company"), it becomes a module page instead (posts never take hire intents: CONTENT-AUTHORING §1), and only with 3 proof points. Nine more posts are reserved for round-3 Discover intents (a run seeded with about 40 module, vendor and how-to terms in November), named only when measured.

### 6.9 First-party data pages (6) and case studies (2)

The Kerala business website index (SEO-BLOG-PLAN §D: about 150 sites, "live by month 4") as one hub and up to five slices (education, real estate and construction, hotels, healthcare, retail), each only with 25 or more sites measured in it: our measurements, a method box, a downloadable table. They earn links and AI citations more than rankings, and they are the clearest answer to "original information, reporting, research, or analysis". Two new IT case studies are held for G26's answers (months 7 to 12).

### 6.10 What gets no page, and what would change that

| No page | Why | Trigger that would open it |
|---|---|---|
| Arabic pages (0, ceiling 2) | Arabic IT demand is 93% Saudi (14,565 of 15,600 midpoints); UAE Arabic is 6%; no native reviewer (D21) | a named native reviewer and marketlube.ae with impressions: then Arabic versions of AE05 and AE07, translated by a person, never machine-translated (PRACTICES §4) |
| Qatar, Saudi, Oman, Bahrain, Kuwait pages (0) | no IT client in any of them; Qatar nothing above 100 to 1K; Saudi app bids look like outliers | 3 permissioned IT projects in that country and a market decision (Saudi also needs Arabic) |
| Abu Dhabi, Sharjah, Jeddah, Doha city pages (0) | Google's doorway example: city pages that funnel to one page, with no client of ours there | a client there with a published case study |
| Industry x product pages: "ERP for trading", "CRM for real estate", school, hospital, POS (0) | product intents (vendors and listicles hold them); we have no build in trading, real estate CRM, schools or hospitals | 2 to 3 builds in that industry and a measured build phrase; then one page, not one per sub-industry |
| National heads (0) | KW §3; Google localises them to other cities | none (copy lines only, IT-20) |
| Partner phrases (Odoo, Zoho, Shopify, HubSpot partner) (0) | we hold no partner status | a real partner status (never implied) |
| Calicut software, Trivandrum web, Kochi software or apps (0) | 10 to 100 (Calicut software, IT-4) or no local proof | 3 local builds each |
| Shopify and WordPress pages (0) | 2 founder-reported Shopify stores, no WordPress build on file | a Shopify partner listing and 3 named stores; a WordPress build |

---

## 7. The ramp

| Period | New URLs | What | Needs first | Cumulative |
|---|---|---|---|---|
| **Weeks 1 to 4** (9 Oct to 5 Nov; push 25) | 8 | P01 app page opened, P02 pricing page, P03 ERP page; posts S01 app cost, S02 ERP implementation, S03 Odoo pricing, S04 Zoho pricing, S05 What is ERP. Plus upgrades to the 9 indexable IT pages (no new URLs): 24b-1's question H2s set from the 8 Oct ranges (C11), xale.in's telecaller wording and the two reported AI builds on the AI automation page, the software pillar's retitle, ERP and web-app phrases moved, the Dubai hub's services list gaining web, software, UI/UX and IT support as links (C12) | M1; the pricing stage's prices; register rows (Skymark's receptionist, ReelsBuddy's modules, Panashi name-only); D42 registered (no indexable `.ae` page yet) | 8 |
| **Months 2 to 3** (6 Nov to 8 Jan) | 22 | P04 web apps (after M2 and a Google read), P07 web design split (only if M3's test passes); posts S06 to S20 (15); marketlube.ae v0 and AE05 (5) after D48's go on 1 Dec | round 2 (this week); CW3 by 25 Oct; ZAJEL's OK and 2 more GCC permissions; A2's 60-day read for S13 | 30 |
| **Months 4 to 6** (9 Jan to 8 Apr) | 32 | P05 accounting, P06 Next.js, P08 Kochi; posts S21 to S36 (16); the website index and slices (6); T01 and T02 if measured (2); AE06 to AE09 and AE11 (5) | round 2 results; G26(c); D25 and D51j plus a Kochi client; the index study run in Nov and Dec | 62 |
| **Months 7 to 12** (9 Apr to 8 Oct 2027) | 26 | P09 AI voice agents; posts S37 to S47 and the 9 round-3 intents (20); AE10, AE12, AE13 (3); 2 case studies | a third voice build; round 3; G26 builds; the day-180 presence decision (31 Mar 2027) for any `.ae` head term | 88 |

**What is reachable safely:** about 30 new IT URLs by month 3, 62 by month 6 and 88 by month 12 if Google keeps indexing at the pace the day-30 and day-90 targets assume; about 26, 52 and 75 to 88 if indexing stalls (section 4). The ceiling of about 96 adds up to four module pages (if round 2 or 3 measures their build phrases as hire intents and each has 3 proof points), one education-software page (only if "education software development" measures and doesn't cut across xale.in or the education hub) and two Arabic pages (section 6.10).

**Why not fewer (the max case's argument against a minimal set):** (1) every URL here owns an intent with measured searches and a first-party element, so each is a separate chance to rank and to be cited; (2) the vendor-pricing, compliance and examples posts build the ERP, CRM and accounting topic depth that the money pages need, and comparison tables are what AI answers quote; (3) the biggest value is in the UAE, and a minimal plan that waits past 1 Dec for marketlube.ae waits on 76% of the measured value; (4) the cost per URL is modest (section 9.6) and the governor stops the program before quantity can hurt the site; (5) posts compound, and a month not published is a month of indexing time lost.

**Where the max case concedes:** pages don't rank without links and profiles (the SpiderWorks finding: our gap is being found, not copy), so directories (D4), reviews and the rank tracker (D41) run alongside this plan and matter as much as its first 30 URLs; and none of the Dubai head terms will rank before a licensed UAE presence.

---

## 8. How the pages interlink

- **Hubs and spokes.** `/services` lists only indexable IT pages (24b-2's rule). The software pillar gains a "Systems we build" block linking P03, P04 and P05; each of those links the pillar back (push 23's "island" check, widened). Breadcrumbs: Home > Services > Custom software > ERP.
- **Money page to posts.** P03 links S02, S03, S04, S22, S24, B14, B11 and C7, and the ReelsBuddy case study; P05 links S07, S15, S16, S32, S33, S45 and C23; the CRM page links S06, S08, S27, A6, A4 and B13, and sends product searchers to xale.in; the AI automation page links S11, S17, S18, S19, N3, C6 and C3, then P09 once it opens; the app page links S01, C10 and the Xale, ReelsBuddy and ZAJEL case studies; the web page or pages link A2, W8, W9, S12, S29, D01, `/pricing` and the Calicut and Kochi pages.
- **Posts to money pages.** Every post's first money link sits within its first 150 words (the validator enforces it), plus one sibling post and one case study. Vendor posts link the ERP, CRM or accounting page, never each other in chains (one "see also" line at most).
- **Price links.** `/pricing` links every cost guide; each service page's cost FAQ links `/pricing` and its guide. Keyword map conflict C2 (a pillar FAQ outranking its own cost post) is watched on each page's Search Console row at the 1 Dec read.
- **Across domains.** marketlube.ae shows `.in` case studies as cards (canonical on `.in`); marketlube.in links `.ae` only from the Dubai and GCC hubs and one sentence per pillar (rule 4); no hreflang by default.
- **Anchors and depth.** At most 30% exact-match internal anchors; every money page within three clicks of the home page; each new post linked from at least two pages within 7 days of its date (Cowork's indexing queue takes the rest).

---

## 9. What it takes to produce them at quality on this site

### 9.1 Content files and routes
- **Service and module pages:** new entries in `src/content/services.ts` (the `/services/[slug]` route exists), with a `parent` field for breadcrumbs and the "Systems we build" block, a `proof` list that marks each row `client` or `own`, and a `samples` list for labelled sample screens.
- **Prices:** a new `src/content/prices.ts` as the single source for service pages, `/pricing`, the calculators and every "our price" line in posts; `src/app/pricing/page.tsx` (new route).
- **Kochi:** an entry in `src/content/city-pages.ts` (the `<CityServicePage>` template exists).
- **Posts:** Markdown in `src/content/blog/`, a row in SEO-BLOG-PLAN, a slug in `scripts/routes.json`, scheduled one a day at 09:00 IST after the consultant and education posts (from about 18 Oct).
- **Vendor data:** a new `src/content/vendor-prices.ts` (vendor, plan, price, currency, unit, source URL, `checkedOn`), read by the vendor posts' tables and the ERP calculator.
- **Data pages:** a new `/research/[slug]` route with downloadable tables in `public/`.
- **marketlube.ae:** the `SITE` config PRACTICES §5.5 already specifies (same repo, second Vercel project, its own sitemaps, contact route, Search Console and Bing; `.ae`-only paths 404 on `.in`).

### 9.2 Gates in code
- `serviceProof()` and `SERVICE_MIN_PROOF = 3` in `src/lib/gates.ts`, counting client and own builds for service and module pages; `cityPageProof()` keeps 24b-3's rule (client case studies only).
- `serviceIndexable()` reads the gate instead of today's `indexable !== false`; a page below its gate is not added to production at all (push 23's practice), and the gate is the safety net.
- `aeIndexable()` on the `.ae` build: its UAE proof row present and the overlap check passed.

### 9.3 Lints to add (extending push 23's overlap and H2-family checks in `scripts/seo-lint.mjs`)
1. **Overlap**, 8-word sequences, fail above 20% of the smaller page, for every IT family: service and module pages pairwise and against their pillar; vendor posts pairwise; cost guides pairwise; each `.ae` page against its `.in` counterpart.
2. **H2 family** for IT posts with vendor and product names normalised (push 23's Jaccard 0.6 rule; B14 and A6 need their L18 heading refresh first).
3. **Unique facts:** each page in a family carries at least 5 numbers, dates or names that appear on no sibling.
4. **Vendor-price freshness:** the build fails when any `checkedOn` is older than 120 days (the quarterly rule, enforced).
5. **Price consistency:** every "our price" figure on a page or post matches `prices.ts`.
6. **Sample-screen labels:** every image under the samples folder renders with a visible "Sample screen" caption and alt text that says it is an illustration.
7. **Proof verbs:** "built", "designed" and "supported its development" on IT pages match the source case study's verb.
8. **Own-brand wording:** "Xale" never appears with "our own product" or "a Marketlube product" (proof.md §2.7 found the service cards print "Our own product" today).
The existing checks stay: titles of 60 characters or fewer, no "best" in titles or H1s, descriptions of 140 to 160 characters, one H1, no dashes, no "studio", the keyword row for every page and post, the geo cap of 12 (Kochi would be the fifth), and the sitemap and noindex agreement.

### 9.4 Facts, consent and labels
Every vendor price comes from the vendor's own page with a link and the date read; every compliance rule from its primary source; every Marketlube price from `prices.ts`; every build fact from its case study, with its label ("reported by our team", "checked", "public count"). New CONSENT-REGISTER rows go in before the page: Skymark's AI receptionist, ReelsBuddy's modules (ours, no consent needed, still recorded), Panashi by name only. Xale is "built by the team behind Marketlube"; ReelsBuddy's figure, if used, is "3,000+ videos so far (reported by our team)". Each page is fact-checked by a person before it ships, titles and metadata included (Google's generative-AI guidance), and every post keeps its provenance line.

### 9.5 Images
Sample screens for ERP, accounting, CRM and app dashboards are drawn with the existing mock-art system (`src/components/art/Art`, previewed at `/dev/mockart`, which already has `dashboard` and `browser` variants) and placed on a Mac frame, in the house style (solid colour blocks, editorial and minimal; no neon, glass or glow). Each is captioned "Sample screen, not a client's system". Our accounting software is described by its modules and never shown (founder, round 2).

### 9.6 Effort, capacity and the Mac
Estimated working days: posts about 33 (56 at about half a day, vendor and compliance posts three-quarters); `.in` pages about 12 (9 pages plus the module fields, the gate, the price file and the pricing route); `.ae` about 12 (4 days of setup plus 13 pages); the data study about 6; calculators 2; lints about 2.5; case studies 2; refreshes about 9 a year (14 vendor posts quarterly, cost posts twice a year). About 80 days in all, a third of the working year, mostly Claude Code's time; the founder's time is decisions, consents, permissions and proof (about one to two hours a week). One release a week at most, with snapshot builds through `scripts/agent-tools/heavy` and never more than two heavy jobs at once on the 8 GB Mac.

### 9.7 Review and stop rules
- Day 30 after publishing: not indexed means URL Inspection and a link check.
- Day 90: no impressions for its own queries means a rewrite or a merge into its parent.
- Day 180: still nothing means a 301 to the parent (PRACTICES' 9 to 12 month rule, brought forward for new families).
- Stop new posts when CW6's 14-day indexed share is flat for two weeks; freeze releases on any manual action or a site-wide drop after a release.
- Cap the vendor family at its current size if, after 6 months, it carries more than a quarter of IT impressions with no enquiries.

---

## 10. How this folds into pushes 22 to 24

- **Push 22 and push 23: no change.** The AI receptionist post (S17) never targets education CRM phrases (xale.in's); AI posts close with Althameem's person page, never in an FAQ (keyword map conflict C9).
- **24a-5 (web retitle, D53j): stands** unless M3's test shows separate result sets for design and development; then P07 supersedes it, with `/services/web-design` taking "Web Design Company in Kerala" and `/services/web-development` "Website Development Company in Kerala". 24a-4's links to the Calicut page, 24a-9's metas and 24a-11's cost FAQs stand; once P03 ships, the ERP cost line moves to the ERP page and still links B11.
- **24b-1 (question H2s): folded into push 25 for the IT pages**, using the 8 Oct top-band phrases (C11): "software development company in Kerala" (IT-5) and "AI development company in Kerala" (IT-8).
- **24b-2:** the app page returns to site-wide lists by itself once indexable.
- **24b-3:** stays as written; the own-builds rule (M1) applies to service pages only.
- **24b-9:** stands, and the ReelsBuddy and Xale case studies also link P03 and P01; ZAJEL and Clarix link P04.
- **CW4:** drops the 9 IT phrases the 8 Oct run already measured (C10).
- **The SpiderWorks plan's "no grid of city pages" holds:** the only new city page here is Kochi, and only at its gate.

---

## 11. Decisions this plan needs (defaults shown)

| ID | Question | Default |
|---|---|---|
| M1 | Do our own builds (Xale's modules, ReelsBuddy's ERP and app, our accounting software) count as proof points for service and module pages, labelled as ours, while never counting toward city gates (D53d)? | Yes (PRACTICES §2.3 asks for "real proof points" and doesn't exclude them; the founder's round-2 answers describe them as our work) |
| M2 | Split the software pillar: ERP now, web apps after a Google read; amend SEO-KEYWORDS §1.2's "no second software page"? | ERP yes; web apps after the read |
| M3 | Web design and website development as two pages if Google's first page shares 2 or fewer URLs? | Test by 25 Oct (CW3); otherwise one page as 24a-5 plans |
| M4 | marketlube.ae: register now (D42), send ZAJEL's ask 12 and two more GCC permission asks in October, decide v0 on 1 Dec (D48)? | Yes |
| M5 | A vendor-pricing post family, capped at 14, re-checked quarterly by lint, with no affiliate links? | Yes |
| M6 | A national stack page (Next.js) when India shows 100 to 1K and we have 3 builds on that stack? | Yes |
| M7 | IT-12: keep "UAE" in the IT support title as an exception, or move UAE IT support to marketlube.ae (AE09)? | Move it to `.ae` (rule 4) |
| M8 | Round 2 Planner run this week (keywords.md §6.2 priority A) and a round-3 Discover run in November? | Yes (Cowork) |
| M9 | The indexing rule in section 4 as the pace setter? | Yes |

---

## 12. Could not verify, and assumptions

- **Not read for this plan:** any vendor's current prices (each post reads them on the day); the UAE WPS, VAT, corporate tax and e-invoicing rules, India's GST e-invoicing thresholds and audit-trail rule, and ZATCA's waves (each explainer reads its primary sources on the day); Google's own result pages (every result-page reading here is the sibling agents' Bing captures through DuckDuckGo, 8 Oct).
- **Round 2 hasn't run:** 17 posts, 2 pages and both calculators wait on it; if fewer intents measure, those slots shrink rather than being filled with unmeasured pages.
- **The value score is demand.md's index** (Planner midpoints x top-of-page bid x intent factor x proof fit), not revenue; ranges, not counts; bids are Planner's estimates. "Owning" an intent is not ranking for it.
- **Indexing projections are assumptions:** 10 to 20 newly indexed URLs a week if Google keeps up; check-up 3 (9 Oct) gives the first new reading.
- **Founder-reported, not on the site yet:** Skymark's AI receptionist; ReelsBuddy's proposal, quotation and automatic invoice maker (whether it uses AI is to confirm); Xale's ERP and HR modules; the ReelsBuddy private app's modules. Each is labelled "reported by our team" and gets its register row first. Xale's telecaller wording is xale.in's own (its page read on 9 Oct, 00:18 IST, by the demand stage; quoted from that saved copy).
- **Panashi** is named only; it doesn't count toward a "permissioned project" because its work and year can't be stated.
- **Site totals** assume pushes 22 and 23 add about 15 URLs and that non-IT posts run at about 4 a month.
- **Effort estimates** are mine.
- **"No data" is not zero:** some unmeasured long-tail pages might earn enquiries (as packaging did). This plan doesn't count on them, and won't build pages for them without a measured intent and a first-party element.
