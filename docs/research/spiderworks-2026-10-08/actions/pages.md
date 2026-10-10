# Sweep 1: service, industry, location, city and people pages

**For the SpiderWorks actions build.** Written 8 Oct 2026, 19:20 to 19:55 IST, by sweeper 1. This file plans only: execution runs as a separate build after release 21 merges. Read-only everywhere else; the only files written are this one and the working files in `sw-actions/sweep1/`.

**What it covers.** Every indexable service, industry, location, city and people page on marketlube.in today (push 20 and 20b, branch `redesign/midnight`), the gated pages that the report or the footer touch (Kochi, Qatar, Riyadh, app development, four gated industries), and what pushes 21 to 23 add or change on these pages. For each: title and H1, meta description, answer capsule, proof, FAQs, schema, internal links in and out, words, the query it owns with its Keyword Planner range, the gaps against what the report says wins, and fixes ranked by demand and ease. Section 2 lists the pages where a change could break something that ranks today.

**Sources** (all read 8 Oct 2026):
- The live site: 173 URLs fetched with curl, 19:22 to 19:24 IST, one at a time, 0.4 s apart: the 165 sitemap URLs (sitemaps captured 18:55 by the auditor) plus 8 gated pages. All answered HTTP 200. Raw HTML in `sw-actions/sweep1/live/pages/`.
- Search Console and ranks: Cowork's full 7 Oct paste (`scratchpad/tracker-today/cowork-paste.txt`: the Pages report of 4 Oct with the 34 indexed URLs named, the Performance rows by page and query for 2 to 6 Oct, the URL inspections) and `docs/research/cowork-report-2026-10-08.md` (the signed-in Google India ranks of 8 Oct). Google ranks are Cowork's, in the founder's signed-in Chrome in Kozhikode, so personalised.
- Demand: `docs/research/keyword-planner/2026-10-07/keyword_planner_india_kerala_2026-10-07.csv` and `discover-analysis.md`. Ranges read "India / Kerala".
- What wins: the report and its research files; the DuckDuckGo (Bing) top 10s of the 80 searches, combined set (`spiderworks/recovery/serp-combined/ddg-results.csv`), re-counted here for title wording and for directories and lists.
- Our rules and plans: `docs/SEO-PRACTICES.md`, `docs/SEO-KEYWORDS.md`, `docs/CONTENT-AUTHORING.md`, `docs/CONSENT-REGISTER.md`, `docs/TASKS.md`, `docs/SEO-V2.md`, `docs/launch/rank-tracker.csv`; the merge branches `content/drillshore`, `content/zealous`, `fix/work-21`, `fix/cw2-22` (merged so far as `release/push-21`), `content/consultant`; the push 23 spec `scratchpad/edu-build/spec.md`; the auditor's `sw-actions/audit.md`.

**How to read the tags.** Demand: **D3** = the page's query is 1K to 10K a month in Kerala; **D2** = 100 to 1K; **D1** = 10 to 100; **D0** = not measured or no data. Ease: **S** = a copy or one-field change using facts already published, under an hour; **M** = a template or code change, or several fields with a fact-check, half a day; **L** = needs the founder, a client or new proof. "From indexed pages" counts links on the 34 URLs Google had indexed in the 4 Oct data.

---

## 0. In one minute

1. **Titles already do what the report says wins, with two exceptions.** 28 of the 30 indexable pages in scope (15 services, 8 industries, 3 market pages, the Calicut web page, the home page, 2 people) put the service and the keyword map's place in the title and H1, as the pages that win on Bing do. The exceptions:
   - `/services/web-development` doesn't contain its biggest phrase, "web design company in kerala" (1K to 10K / 1K to 10K), in its title or H1. The 7 Oct retitle chose "Website Design & Development Company in Kerala" from Google Trends; Keyword Planner, read the same evening, puts "website development company in kerala" one band lower (100 to 1K / 100 to 1K). The page isn't indexed, so nothing ranks to break.
   - `/people/fidal-p` is a founder profile until push 22 retitles it "Digital Marketing Consultant in Kerala: Fidal P, Calicut".

   Two gaps sit below the title: `/digital-marketing-agency-kerala` never uses "digital marketing company in kerala" (1K to 10K / 1K to 10K, the same band as its title phrase), and no H2 on any of the 15 service pages carries its service phrase or is a buyer's question (PRACTICES §3; the report's placement rule asks for one H2).
2. **Proof is our strength and is already linked both ways.** All 15 service pages link every published case study that lists their service, and every one of those case studies links back (52 of 52 pairs). The gaps are presentation: 15 pages have no proof point in the meta description; no page shows a client quote (G12 is open); the deliverables on 11 of 15 service pages name no example; "Industries we do this for" lists industries without a project; the video and social pillars have no Calicut section, though 7 Calicut and Malabar clients qualify after push 21.
3. **Internal links: the new city page is the outlier.** `/web-design-company-calicut` has 1 contextual link (from the web pillar) and none from any indexed page. The four Calicut case studies it names don't link it. Meanwhile indexed pages link each held-out market page (Kochi, Qatar, Riyadh) from 8 places, and the footer links all three from every page.
4. **Indexing is still the blocker.** Of the 32 indexable pages in scope (the 30 above plus the `/services` and `/industries` hubs), 11 were indexed on the 4 Oct data, 1 was crawled and not indexed, 2 were unknown to Google and 18 were discovered but not crawled. Bing had 2 of our pages in all. Links from the 34 indexed URLs are the fastest lever for the rest (steps 1 and 5 of the report).
5. **The results pages differ by place.** On Bing, directories and "top 10" lists hold 4 to 6 of the 10 places for our biggest Kerala phrases (digital marketing agency and company in kerala, seo company in kerala, web design and website development company in kerala), but 0 to 2 for the Calicut ones (video production, branding, web design, social media marketing, digital marketing agency in calicut), where firms' own exact-title pages win. So on Kerala head terms the directory and list work (report steps 6 and 7) carries as much weight as page copy; on Calicut terms, the page, its local proof and its links do.
6. **Pushes 21 to 23 fit the report.** Push 21 adds Drillshore (Kochi) and Zealous (Kozhikode) as proof on the performance, video, social and education pages and as gate counts (7 Calicut clients for video, social and performance; a 5th Kochi candidate). Push 22's person titles match how freelancers' winning pages word "seo expert in kerala" and "digital marketing consultant in kerala"; one small fix: keep "Calicut" in Althameem's new title (it fits at 60 characters). Push 23's study abroad page and hub sections keep the hub's title, H1 and meta, which protects its #1.

**The ten actions that matter most** (full ranked list in section 7):

| # | Page | Action | Demand | Ease | Needs |
|---|---|---|---|---|---|
| 1 | `/web-design-company-calicut` | Link it from indexed pages (home, Kerala page, Clarix study) and from the other three Calicut case studies, three web posts and two industry pages | D2 | S to M | nothing |
| 2 | `/digital-marketing-agency-kerala` | "digital marketing company in Kerala" once in the body; a neutral "How do you choose a digital marketing agency in Kerala?" FAQ linking the buying guide; a proof point in the meta; link the Calicut web page | D3 | S | nothing; title, H1 and URL untouched (it ranks) |
| 3 | `/services/web-development` | Title "Web Design Company in Kerala \| Marketlube" (41), H1 kicker "Web design and website development company in Kerala" (52), meta unchanged | D3 | S | founder's OK (reverses the 7 Oct retitle; changelog line in SEO-KEYWORDS) |
| 4 | `/services/seo` | Proof point in the meta; the dated "Seen on Google" rows on its proof card; one H2 and a neutral choosing FAQ | D3 | S | nothing |
| 5 | Footer, home, hubs, industry "Markets" list | Stop linking pages held out of Google from site-wide lists (Kochi, Qatar, Riyadh, four gated industries, app development), or decide to keep them | all | S | founder's call (the auditor's step 5 decision) |
| 6 | `/digital-marketing-agency-kochi` | Trim the three place-name lists, label or drop The Healthy Sugar Company, lead with Kochi work, add a meta proof point; it then indexes itself at 3 confirmed Kochi clients | D3 | S (copy), L (confirmation) | D25 (now 5 candidates with Drillshore) |
| 7 | 15 service pages | One content-supplied H2 per page as a buyer's question with the service and place; non-indexed pages first | D1 to D3 | M | nothing |
| 8 | 15 pages | A proof point in each meta description that lacks one (facts already on the page) | D0 to D3 | S each | nothing |
| 9 | Video and social pillars | The Calicut sections already planned (N15, SEO-V2 §5.2 #12), with the 7 Calicut and Malabar clients and their own labels | D1 to D2 | M | push 21 merged |
| 10 | `/services/custom-software-development` and others under 3 | Add the service to the ReelsBuddy and Xale case studies' service lists (both indexed, both already shown as its proof); post links for UI/UX, IT support, social, SaaS, AI video and e-commerce (N15) | D0 to D2 | S | founder's yes on the two lists |

---

## 1. What wins, measured against our pages

The report: an exact service-in-place title is "close to necessary" but "not sufficient"; proof plays no visible part in which SpiderWorks pages rank on Bing (our proof wins the click and AI answers, content.md §9); internal links matter, and our pages can't count on SpiderWorks' domain to rank without them. All positions below are Bing's, through DuckDuckGo India; Google is Cowork's signed-in check.

Columns: **exact** = top-10 titles containing the phrase in order ("in" optional, Calicut = Kozhikode); **svc+place** = titles with all the service words and the place; **dir/list** = directories plus other "top/best N" lists in the top 10.

| Query (owner page) | Planner India / Kerala | exact | svc+place | dir/list | SpiderWorks | marketlube.in, Google |
|---|---|---|---|---|---|---|
| digital marketing agency in kerala (Kerala page) | 1K to 10K / 1K to 10K | 4 | 5 | 5 | #2 home | not in top 50 (7 Oct) |
| digital marketing company in kerala (Kerala page) | 1K to 10K / 1K to 10K | 0 | 1 | 6 | #4 home | not checked |
| best digital marketing agency in kerala (Kerala page) | 1K to 10K / 1K to 10K | 0 | 1 | 8 | #12 home | not in top 50 (7 Oct) |
| digital marketing agency in kochi (Kochi page, gated) | 1K to 10K / 1K to 10K | 5 | 7 | 3 | #8 home | not checked |
| seo company in kerala (`/services/seo`) | 1K to 10K / 1K to 10K | 4 | 5 | 5 | #3 | not checked |
| seo expert in kerala (Althameem's page) | 1K to 10K / 1K to 10K | 7 | 7 | 1 | #18 | not in top 50 (8 Oct) |
| web design company in kerala (web pillar) | 1K to 10K / 1K to 10K | 1 | 5 | 4 | #17 (a list) | not in top 50 (8 Oct) |
| website development company in kerala (web pillar) | 100 to 1K / 100 to 1K | 2 | 2 | 6 | not in top 20 | not in top 50 (7 Oct) |
| digital marketing agency in calicut (home) | 1K to 10K / 100 to 1K | 7 | 7 | 2 | #19 contact page | not in top 50 (7 and 8 Oct) |
| web design company in calicut (Calicut page) | 100 to 1K / 100 to 1K | 3 | 5 | 1 | #4 city page | not in top 50 (8 Oct) |
| branding agency in kerala (branding pillar) | 100 to 1K / 100 to 1K | 3 | 7 | 3 | #8 | not checked |
| branding agency in calicut (no page; gated) | not measured | 10 | 10 | 0 | not in top 20 | not checked |
| performance marketing agency in kerala (pillar) | 100 to 1K / 100 to 1K | 7 | 7 | 2 | not in top 20 | not checked ("in calicut": not in top 50, 7 Oct) |
| social media marketing agency in kerala (pillar) | 100 to 1K / 100 to 1K | 3 | 5 | 4 | #11 (a list) | not checked |
| social media marketing agency in calicut (pillar) | not measured | 7 | 8 | 1 | #8, then #3 | not checked |
| digital marketing consultant in kerala (Fidal, push 22) | 100 to 1K / 100 to 1K | 6 | 6 | 3 | #14 home | not in top 50 (8 Oct) |
| business consultant in kerala (`/business-consultation`, push 22) | 100 to 1K / 100 to 1K | 3 | 3 | 2 | not in top 20 | not checked |
| video production company in kerala (video pillar) | 10 to 100 / 10 to 100 | 6 | 7 | 2 | #9 | Search Console: query average 33 (page not named) |
| video production company in calicut (video pillar) | 10 to 100 / 10 to 100 | 5 | 6 | 0 | #2 city page | Search Console: query average 19.5 (page not named) |
| packaging design company in kerala (packaging pillar) | no data | 3 | 4 | 3 | not in top 20 | **#6** (7 and 8 Oct) |
| ai video production company in kerala (AI video pillar) | not measured ("ai video production company": 100 to 1K / 10 to 100) | 2 | 3 | 1 | #2 | not in top 39 (8 Oct) |
| saas explainer video company (SaaS page) | 10 to 100 / 10 to 100 | 3 | 3 | 2 | not in top 20 | not in top 50 (7 Oct) |
| ecommerce website development company in kerala (e-commerce pillar) | 10 to 100 / 10 to 100 | 1 | 3 | 4 | #1 | not checked |
| crm development company in kerala (CRM pillar) | no data | 2 | 4 | 2 | #1 (own list), #3 | not in top 50 (7 Oct) |
| custom software development company in kerala (software pillar) | no data | 6 | 6 | 4 | #12 | not in top 50 (7 Oct) |
| ai automation company in kerala (AI automation pillar) | no data | 2 | 3 | 3 | not in top 20 | not in top 50 (7 Oct) |
| education marketing agency in kerala (education hub) | no data ("education marketing agency": 100 to 1K / 10 to 100) | 1 | 2 | 1 | not in top 20 | **#1** (8 Oct, typed without "in") |

What this says for our pages:
- **Calicut searches are won by firms' own exact-title pages** (exact 3 to 10 of 10, directories and lists 0 to 2). Our Calicut-titled pages (home, the Calicut web page, the video, social, performance, SaaS, AI automation, CRM and e-commerce pillars) already word the title that way. What they lack is a place in Bing's index, links, and for video and social a visible Calicut section.
- **Kerala head terms are half directories and lists** (4 to 6 of 10 for digital marketing agency and company, SEO company, web design and website development company). On those, page fixes are necessary but the directory profiles (D4, G5; report step 6) and list outreach (SEO-V2 §5.3 #5; report §3.8) carry as much weight.
- **Person searches are won by personal sites whose title is the phrase** ("SEO Expert in Kerala | name": 7 of 10). Push 22's titles follow that form.

---

## 2. Pages that rank today: what not to break

Search Console page rows are 2 to 6 Oct (Cowork's 7 Oct paste); Google positions are Cowork's signed-in reads of 7 and 8 Oct; index states are the 4 Oct Pages report. PRACTICES §10: before changing a live page, check its clicks and links, keep the URL, keep the primary keyword, re-validate schema, log the change.

| Page | What it has today | Don't change | Safe in this plan | Check after |
|---|---|---|---|---|
| `/services/packaging-design` | Indexed. Google **#6** "packaging design company in kerala", #19 "packaging design company calicut", #45 "packaging design agency kerala"; Search Console "packaging design kerala" average 27 | URL; title "Packaging & Label Design Company in Kerala"; H1 kicker; the proof row | One H2 wording (log it); meta unchanged (it already names Proteinuts) | URL Inspection within 48 hours; tracker row K35 and the report's proposed Calicut packaging row (§5.1) |
| `/industries/education` | Indexed. Google **#1** "education marketing agency kerala" (also first in the AI Overview, 8 Oct); 1 click, 12 impressions, average 12.8 | URL, title, H1, meta (push 23 keeps all four, judged on 28 days of data about 5 Nov) | Push 21's two new cases (automatic) and push 23's sections, as specced | Its own Search Console row 7 and 28 days after push 23 |
| `/digital-marketing-agency-kerala` | Indexed. **60 impressions, 1 click, average 7.1**: more than any other page in scope except the home page's URLs | URL, title "Digital Marketing Agency in Kerala", H1 | Body additions, one FAQ, the meta (affects the snippet, not the rank) | Its row weekly (N18) |
| `/services/video-production` | Indexed. 16 impressions, average 16.4. Queries seen site-wide: "video production company in calicut" 19.5, "in kerala" 33, "video production agency in kozhikode" 11, "video production services in calicut" 27 (page not named per query) | URL; the Calicut title and H1 until the 1 Dec rule reads this page's own row (report §3.3, D48) | The planned Calicut section, one Kerala-phrase use | 1 Dec: Performance filtered by page and the Calicut query |
| `/digital-marketing-agency-gcc` | Indexed; 16 impressions, average 11.8 | URL, title | A meta proof point | n/a |
| `/digital-marketing-agency-dubai` | Indexed; 7 impressions, average 6.7 | URL, title | A meta proof point | n/a |
| `/industries/hotels-tourism`, `/industries`, `/services/it-support`, `/industries/fmcg-food-brands` | Indexed; 4, 5, 1 and 1 impressions | URL, title | Meta proof points; disclosure line (FMCG) | n/a |
| `/` (owner of "digital marketing agency in calicut") | Indexed; brand "marketlube" average 1.4; "digital marketing agency in calicut" 1 impression at 5.0 (Cowork: most likely the map pack) | Title, H1, URL | Adding one body link | n/a |

No other page in scope ranks in Google's top 50 for its query on the checks we have, and none of the other 29 pages in scope (8 of them gated) was indexed on the 4 Oct data, so no other fix in this plan can break a ranking. Two fixes in this plan touch ranking pages and are marked: the service-template H2 (packaging and video; log the change and do the non-indexed pages first) and push 23's hub edits (spec keeps the head).

---

## 3. The scorecard

Measured on the live HTML (19:22 IST). **Title** and **H1**: does the page's main phrase appear (exact), or only its words (words)? **Meta proof**: a client name or a figure in the meta description. **FAQ**: buyer questions on the page / of those marked up as FAQPage. **In**: pages linking from body copy / of those, pages Google had indexed (4 Oct). **Posts**: posts linking it within their first 150 words. **Out**: case studies / work pages / posts linked from the body.

### 3.1 Service pages

| Page | Index (4 Oct) | Main phrase (Planner India / Kerala) | Title (chars) | H1 | Meta proof | Capsule | FAQ | Words | In | Posts | Out |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `/services/seo` | discovered | seo company in kerala (1K to 10K / 1K to 10K) | exact (57) | exact | no | 2 sentences, no "since" | 6 / 3 | 1,137 | 36 / 12 | 6 | 4 / 0 / 4 |
| `/services/web-development` | discovered | web design company in kerala (1K to 10K / 1K to 10K); website development company in kerala (100 to 1K / 100 to 1K) | no for "web design company" (the word "web" is absent); words for "website development company" (59) | words (only through the poster word "Web.") | yes (zajel.com, Clarix) | 2, no "since" | 7 / 3 | 1,294 | 43 / 15 | 5 | 9 / 3 / 4 |
| `/services/branding` | discovered | branding agency in kerala (100 to 1K / 100 to 1K) | exact (59) | exact | no | 2 | 6 / 3 | 1,090 | 38 / 9 | 3 | 8 / 5 / 4 |
| `/services/performance-marketing` | discovered | performance marketing agency in kerala (100 to 1K / 100 to 1K) | words ("in Calicut, Kerala") (60) | words | no | 2 | 6 / 3 | 1,134 | 61 / 17 | 6 | 8 / 1 / 4 |
| `/services/social-media-marketing` | discovered | social media marketing agency in kerala (100 to 1K / 100 to 1K); in calicut (not measured) | Calicut exact, Kerala words (60) | same | yes (Big Deals, Willmount) | 2 | 6 / 0 | 1,138 | 60 / 15 | 1 | 8 / 10 / 4 |
| `/services/packaging-design` | **indexed** | packaging design company in kerala (no data; Google #6) | words (55) | words | yes (Proteinuts) | 2 | 8 / 3 | 1,357 | 26 / 6 | 7 | 7 / 5 / 4 |
| `/services/video-production` | **indexed** | video production company in kerala and in calicut (10 to 100 / 10 to 100 each) | Calicut exact, Kerala words (56) | same | yes (Bosq) | 2 | 6 / 2 | 1,197 | 50 / 15 | 3 | 9 / 4 / 4 |
| `/services/ai-video-production` | discovered | ai video production company in kerala (not measured); ai video production company (100 to 1K / 10 to 100) | exact (56) | exact | yes (ZAJEL, Selvi, Ynad) | 2 | 7 / 0 | 1,332 | 11 / 5 | 1 | 1 / 0 / 4 |
| `/services/saas-explainer-videos` | discovered; "Referring page: None detected" (7 Oct) | saas explainer video company (10 to 100 / 10 to 100); saas explainer video (100 to 1K / 10 to 100) | exact (60) | exact | yes (Xale, ₹10,000) | 3, after the price line | 9 / 0 | 1,753 | 12 / 3 | 1 | 1 / 0 / 1 |
| `/services/ecommerce-development` | discovered | ecommerce website development company in kerala (10 to 100 / 10 to 100) | words (60) | words | no | 2 | 6 / 3 | 1,147 | 19 / 5 | 2 | 0 / 3 / 4 |
| `/services/ui-ux-design` | discovered | ui ux design company kerala (not measured) | exact (43) | exact | no | 2 | 6 / 2 | 1,056 | 20 / 7 | **0** | 5 / 5 / 4 |
| `/services/crm-development` | discovered | custom crm development kerala (not measured); custom crm development (100 to 1K / 10 to 100); crm development company in kerala (no data) | words; "company" form absent (54) | words | yes (Xale) | 2 | 7 / 3 | 1,295 | 45 / 11 | 8 | 3 / 1 / 4 |
| `/services/custom-software-development` | **unknown to Google** (7 Oct) | custom software development company in kerala (no data); erp software company in kerala (10 to 100 / 10 to 100) | words (56) | exact | yes (ReelsBuddy) | 2 | 6 / 2 | 1,287 | 17 / **2** | 9 | 3 / 0 / 4 |
| `/services/ai-automation` | discovered | ai automation company in kerala (no data); ai automation agency (1K to 10K / 10 to 100; national, watch only) | words (53) | words | yes (Xale) | 3, "since 2022" | 7 / 0 | 1,744 | 17 / 4 | 2 | 3 / 0 / 4 |
| `/services/it-support` | **indexed** | it support services kerala (not measured) | words (58) | words | no | 2 | 6 / 0 | 1,102 | 5 / 2 | **0** | 1 / 1 / 1 |
| `/services/app-development` | gated (noindex, D22) | mobile app development company in kerala (100 to 1K / 100 to 1K) | exact for Calicut (54) | exact | no | 2 | 6 / 4 | 974 | 3 / 2 | 0 | 2 / 0 / 0 |

Common to all 15: Service JSON-LD with an OfferCatalog, BreadcrumbList, FAQPage only where two or more answers are informational (none on social, AI video, SaaS, AI automation and IT support by design), no self-ratings anywhere (checked: no Review or AggregateRating on any of the 173 pages). Every page is in the footer (172 pages link each). H2s on every service page: a problem statement, "What's included", "N steps. No surprises.", "Work that proves it.", "Read this before you brief us.", "Questions, answered.", a closing line. None names the service or the place; none is a question. Deliverables ("formats") name an example on 4 of 15 pages (CRM, SaaS, AI automation and software, all with Xale or ReelsBuddy, plus DiYES on AI automation); the other 11 name none.

### 3.2 Industry pages

| Page | Index (4 Oct) | Main phrase (Planner) | Title (chars) | H1 | Meta proof | Capsule proof | Proof on page | FAQ | Words | In | Posts |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `/industries/education` | **indexed, #1** | education marketing agency kerala (no data; "education marketing agency" 100 to 1K / 10 to 100) | words (59) | exact | Xale (ours) | Xale | 6 case studies (Clarix, DiYES, Skymark, TasHeel, VONA, Xale) | 7 / 3 | 1,916 | 50 / 10 | 7 |
| `/industries/real-estate` | discovered | real estate digital marketing agency kerala (not measured) | exact (59) | exact | no | Hiline, Big Deals | 2 case studies, 2 work pages | 5 / 3 | 1,475 | 37 / 11 | 2 |
| `/industries/retail-ecommerce` | **crawled, not indexed** | ecommerce digital marketing agency kerala (not measured) | exact (58) | exact | no | none | 3 work pages (Kursii, Proteinuts, Furnixr), no case study | 5 / 3 | 1,357 | 34 / 7 | 1 |
| `/industries/construction-interiors` | discovered | digital marketing for interior designers kerala (not measured) | exact (50, no brand) | words | no | none | Luxart (case study), Evergreen, Blaze, Defzen | 5 / 3 | 1,414 | 21 / 6 | **0** |
| `/industries/restaurants-cafes` | discovered | restaurant marketing agency kerala (not measured) | exact (50) | exact | no | none | Damascas (brand study), Tea Today (2 work pages) | 5 / 3 | 1,350 | 22 / 8 | **0** |
| `/industries/hotels-tourism` | **indexed** | hotel & resort digital marketing kerala (not measured) | exact (55) | exact | no | Ynad | Willmount (case study), Ynad (brand study), Kuruva | 5 / 2 | 1,399 | 19 / 4 | 1 |
| `/industries/automotive` | discovered | car dealership marketing kerala (not measured) | exact (54) | exact | no | Moto Craze | Moto Craze only (identity, website) | 5 / 2 | 1,230 | 8 / 2 | **0** |
| `/industries/fmcg-food-brands` | **indexed** | fmcg branding agency kerala (not measured) | exact (59) | exact | Proteinuts, The Healthy Sugar Company | Proteinuts | 2 work pages (Proteinuts, HSC) | 5 / 2 | 1,360 | 27 / 7 | 2 |
| `/industries` (hub) | **indexed** | (hub) | (56) | | | | links all 12 industries, 4 of them gated | 0 | 563 | 2 / 0 | 0 |
| Gated: healthcare, jewellery, beauty and wellness, fashion and textiles | noindex (G4e) | | | | | | | 5 each | 1,240 to 1,305 | 4 to 8 | 0 to 1 |

All eight carry Service, BusinessAudience and ItemList JSON-LD and FAQPage on their informational answers. Every industry page (gated ones included) ends with "Markets we run it in: Kerala, Kochi, Dubai, GCC, Riyadh, Qatar", three of them held out of Google.

### 3.3 Location, city and home

| Page | Index (4 Oct) | Main phrase (Planner) | Title (chars) | H1 | Meta proof | Capsule | Proof | FAQ | Words | In | Posts |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `/digital-marketing-agency-kerala` | **indexed** (60 impressions, 7.1) | digital marketing agency in kerala; best ...; digital marketing company in kerala (1K to 10K / 1K to 10K each) | exact for agency (47); "company" form nowhere on the page | exact | no | 2, HiLITE | 3 case studies (Bosq, Clarix, Xale), 4 work pages, 6 named Kerala projects with places | 5 / 2 | 1,553 | 60 / 14 | 5 |
| `/digital-marketing-agency-dubai` | **indexed** | digital marketing agency in dubai for indian brands (not measured) | exact (51, absolute) | exact | no | 2, "no Dubai office" | ZAJEL study; Tea Today, Tailor on Wheels, Blaze | 7 / 2 | 1,506 | 32 / 10 | 1 |
| `/digital-marketing-agency-gcc` | **indexed** | digital marketing agency gcc (not measured) | exact (52) | exact | no | 2 | ZAJEL, Tagus Global studies; 4 work pages | 5 / 0 | 1,565 | 24 / 7 | 1 |
| `/web-design-company-calicut` | **unknown**; indexing requested 8 Oct | web design company in calicut (100 to 1K / 100 to 1K) | exact (54) | exact | yes (Luxart, Hiline, Clarix) | 3, four named sites, HiLITE | 5 case studies (Luxart, Hiline, Skymark, Clarix, DiYES) | 6 / 2 | 1,514 | **1 / 0** | **0** |
| `/` (Calicut owner) | **indexed** | digital marketing agency in calicut (1K to 10K / 100 to 1K) | exact (60) | exact | "since 2022", no client | 1 sentence | 18 case studies, 21 work pages | 7 / 2 | 2,828 | (logo and crumbs on every page) | 0 |
| Gated: `/digital-marketing-agency-kochi` | noindex until 3 confirmed Kochi clients | digital marketing agency in kochi (1K to 10K / 1K to 10K) | exact (55) | exact | no | 2 | Defzen, Shine On, HSC, Clarix (unconfirmed), plus Calicut work | 5 / 0 | 1,391 | 20 / 8 | 0 |
| Gated: Qatar, Riyadh | noindex | | | | | | | 5 / 3 each | 1,339; 1,435 | 19 / 8; 22 / 8 | 0 |

### 3.4 People pages

| Page | Index (4 Oct) | Main phrase (Planner) | Title today | Title after push 22 | Proof | FAQ | Words | In |
|---|---|---|---|---|---|---|---|---|
| `/people/althameem-ali` | discovered | seo expert in kerala (1K to 10K / 1K to 10K); ai consultant in kerala (no data) | "SEO Expert in Kerala: Althameem Ali, Calicut" (57) | "AI Consultant & SEO Expert in Kerala: Althameem Ali" (51) | Clarix, Xale, ReelsBuddy studies; dated "Seen on Google" rows (`rankingProof`) | 0 today; consult FAQs in push 22 | 3,342 | 68 / 9 (64 are bylines); not in header or footer |
| `/people/fidal-p` | discovered | digital marketing consultant in kerala (100 to 1K / 100 to 1K) from push 22 | "Fidal P, Co-founder of Marketlube, Calicut" (42) | "Digital Marketing Consultant in Kerala: Fidal P, Calicut" (56) | brand studies, Kursii, Proteinuts, Tea Today; push 22 adds campaign proof with labels | 0 today; 7 in push 22 | 788 | 11 / 2 |

Both carry Person and ProfilePage JSON-LD; neither has a photo (G17, O5).

---

## 4. Page by page: gaps and fixes (live pages)

Each fix: demand, ease, what it needs. Facts named in proposed copy are already published on the page or its case study, with the same label. Lengths were measured.

### 4.1 Service pages, by demand

**`/services/seo`** (D3). Proof card: Clarix ("ten guides in the top ten in our own check and 1,466 lead-form enquiries in Meta's count"), then Xale, ReelsBuddy (ours) and ZAJEL; "Meet Althameem Ali" link. Local proof: Kerala (Clarix). On Bing, 5 of the top 10 for its phrase are directories and lists (OneCity, GoodFirms twice, Sortlist, Coralbees).
1. Meta proof point (S). Proposed, 156 characters: "SEO company in Kerala for Google and AI search: Clarix Education's guides reached #2 on Google for "best bca colleges in kerala" (2 Oct 2026). Get an audit." The #2 is the verified row on the person page and in the push 23 spec ("our screenshot from Kerala, 2 Oct 2026").
2. Put the dated "Seen on Google" rows (already on `/people/althameem-ali` under `rankingProof`) on the SEO proof card (S to M).
3. One H2 as a buyer's question with the phrase, for example "What does our SEO company in Kerala do in the first 90 days?" (with fix 7.1).
4. A neutral FAQ "How do you choose an SEO company in Kerala?" (the pattern of the AI video page's choosing FAQ, which is how map rule 1 meets "best" searches; markup only if the answer stays a neutral comparison, CONTENT-AUTHORING §7) (S).
5. Off-page, already planned: directory profiles (D4, G5) and list owners (SEO-V2 §5.3 #5); OneCity and Coralbees are lists that rank here.
6. Not now: `/seo-company-calicut` waits for three client SEO case studies (report §3.9; SEO-V2 §5.2 #8).

**`/services/web-development`** (D3). Proof: Clarix lead; Hiline, Skymark and Moto Craze cards; "More proof" links to ZAJEL, DiYES, Luxart, Yesjay, Xale, Skymark, Hiline, ReelsBuddy, the stores and "Web design in Calicut". Not indexed (Discovered, 8 Oct), not in Google's top 50 for either phrase.
1. Title and H1 (S, founder). The title holds neither phrase as typed. Recommended: title "Web Design Company in Kerala | Marketlube" (41 + suffix = 54); H1 kicker "Web design and website development company in Kerala" (52, keeps both words and the place); meta unchanged (it opens "Website development company in Kerala:"). Evidence: Planner 1K to 10K against 100 to 1K in Kerala; on Bing 5 of 10 winners carry the service and place, and the Calicut page already uses the "Web Design Company in ..." form. Nothing ranks to break; it reverses a 7 Oct choice, so it needs the founder's OK and a changelog line (SEO-KEYWORDS §1.2, PRACTICES §10). Default if no answer: keep and re-read on 1 Dec.
2. One question H2 with the phrase (fix 7.1).
3. A choosing FAQ ("How do you choose a web design company in Kerala?") for K11 "best web design agency in kerala" (S).
4. Off-page: 4 of the top 10 for "web design company in kerala" and 5 for "website development company in kerala" are TechBehemoths, Sortlist, GoodFirms, DesignRush and TopDevelopers profiles (D4).

**`/services/branding`** (D2). Proof: Kursii, Tea Today, Moto Craze work; Clarix study; six brand studies (Damascas, Ynad, Tagus Global, Clarix Education, TBJ; Welt shown as "Brand proposal"). On Bing, 7 of 10 winners carry the service and place; SpiderWorks #8 with `/branding`.
1. Meta proof point (S). Proposed, 155: "Branding agency in Kerala: brand strategy, logos and identity systems for Kerala and Gulf brands, from Damascas in Kozhikode to Tagus Global. See the work."
2. One question H2 (fix 7.1); a choosing FAQ for "best branding agency in kerala" (K14) (S).
3. "Industries we do this for" with one named project each (fix 7.3): Restaurants: Damascas; Hotels: Ynad Mount Resort; Education: Clarix; Automotive: Moto Craze.
4. Calicut branding page: decision 3 of the report (count brand studies toward the gate; Damascas, Ynad, Clarix) and D25. One city page at a time (report §3.9).

**`/services/performance-marketing`** (D2). Proof: VONA lead ("50+ admissions in 45 days, reported by our team"), then "More proof" (11 links: Evergreen, seven more case studies, three industries). Push 21 adds Drillshore Academy third, with Meta's counts and spend ("making Drillshore the lead is a one-line looks.ts change, for the lead to decide").
1. After push 21, lead with a result in Meta's count (S, lead's choice): Drillshore (5,761 course enquiries at ₹47 each, to 4 Oct 2026) or Clarix (1,466 at ₹262). VONA's figures are "reported" and its written OK (ask 1) is still pending. The pillar's P1 move still waits for a client-written CPL approval (SEO-KEYWORDS §1.2; ask 1 VONA or ask 13 Drillshore).
2. Meta proof point (S). Proposed after push 21, 158: "Performance marketing agency in Calicut, Kerala: Meta and Google ads tracked to leads, like Drillshore Academy's 5,761 course enquiries at ₹47 (Meta's count)."
3. "performance marketing agency in Kerala" appears 0 times as typed (the title reads "in Calicut, Kerala"; 7 of 10 Bing winners have the Kerala phrase exact). Use it once, in the new H2 or an FAQ, without touching the title (S).

**`/services/social-media-marketing`** (D2). Proof: Tejori, Skymark, Willmount cards and "More proof" (19 links: seven work pages, eight case studies, four industries). Only 1 post links it in its first 150 words; no FAQPage (one informational answer).
1. The Calicut section (M; already N15 and SEO-V2 §5.2 #12): after push 21 seven case studies qualify (Clarix, VONA, Skymark, Luxart, Big Deals, Hiline, Zealous), each with its own label. On Bing the Calicut phrase is won by exact-title Calicut pages (7 of 10); SpiderWorks moved #8 to #3 in one afternoon.
2. Two or more posts linking it in the first 150 words (S): `instagram-marketing-restaurants-kerala` already does; candidates are the posts the page itself recommends, `hotel-social-media-marketing`, `short-form-video-formats-gulf` and `ramadan-marketing-strategy`, where a sentence fits.
3. One question H2 with the Kerala phrase (fix 7.1).

**`/services/packaging-design`** (ranks; protect). Indexed; Google #6. Proof row, brand studies, 8 FAQs, 7 posts in the first 150 words. No change to title, H1 or URL. Optional: the template H2 (logged). Not recommended: chasing "product packaging design" or "label design" here (both 1K to 10K in India, but Bing's top 10s are all design tools and idea galleries; the W posts own them).

**`/services/video-production`** (D1; ranks a little; protect). Indexed; 16 impressions at 16.4. Proof: Bosq lead (3D films, Kozhikode), reel cards, then "More proof" (15 links: Skymark, Big Deals, DiYES, TasHeel, Clarix, VONA, Luxart, ReelsBuddy, AI videos, SaaS videos, Proteinuts, four industries).
1. The Calicut and Malabar section (M): report step 2, already N15 and SEO-V2 §5.2 #12. Seven clients after push 21 (Clarix, VONA, Bosq, Skymark, Luxart, Big Deals, Zealous), each shown as its case study prints it (report §3.3: only Bosq's films and one Skymark film play in full; VONA's and Zealous's are muted cuts; Luxart "reported by our team"; Big Deals' reels are its own public posts; Clarix stills).
2. Use "video production company in Kerala" once (an H2 or FAQ), the map's primary, which today appears only as separate words (S).
3. Keep the title and URL until the 1 Dec rule (D48) reads this page's own Search Console row filtered by the Calicut query (the auditor's correction to "19.5").

**`/services/ai-video-production`** (D1 India). ChatGPT names us #3 for "AI video production company in Kerala" (Cowork, 7 Oct). Proof: ZAJEL study; films for ZAJEL, Selvi Furniture, Ynad Mount Resort and Tailor on Wheels play from the hero and gallery; no VideoObject on this page (the films' markup is on `/ai-videos`); no price.
1. Links (S): 11 body in-links, 5 from indexed pages; 1 post in the first 150 words (`ai-video-ads-vs-shoot`). Candidates are the posts the page itself recommends (`corporate-video-ideas-kerala-businesses`, `ramadan-marketing-strategy`, `short-form-video-formats-gulf`), where a sentence about AI films fits.
2. Watch pages for the films (D50; report decision 8: five Xale films first).
3. Price or range: waits on D37 and D33b.

**`/services/saas-explainer-videos`** (D1 to D2 India). Strongest proof page: 10 playable Xale films with VideoObject, a pack price. Links are the gap: 12 body in-links, 3 from indexed pages, 1 post in the first 150 words.
1. Links from `/services/crm-development` and `/services/custom-software-development` copy, where software buyers read (S). The indexed pages that link it today are the home page, the Xale study and the video pillar.
2. Watch pages for five Xale films (D50), captions as transcripts.
3. D30 (label the AI voice-over) before more traffic arrives.

**`/services/ecommerce-development`** (D1). Proof: Furnixr and Proteinuts stores, HSC (first store). No meta proof.
1. Meta proof point naming Furnixr's store (S).
2. The Healthy Sugar Company: add the partner disclosure line where it is named as proof (fix 7.6).
3. A post link in the first 150 words of `how-to-start-a-food-brand` or `ecommerce-packaging-design` (S). SpiderWorks is #1 on Bing with "Ecommerce Development Company in Kerala"; 4 of 10 are directories.

**`/services/crm-development`** (D1 India). Proof: Xale (ours), Skymark, ReelsBuddy, a withheld accounts CRM; 8 posts in the first 150 words (10 after push 22).
1. "crm development company in kerala" (K25, P1) appears nowhere on the page. Use it once in an H2 or FAQ (S). The title stays "Custom CRM Development in Calicut, Kerala".

**`/services/custom-software-development`** (D1 for ERP). Unknown to Google on 7 Oct; 2 body in-links from indexed pages.
1. Add `custom-software-development` to the service lists of the ReelsBuddy and Xale case studies (S, founder's yes): both are indexed, both are already this page's proof, and the case-study template would then link the page from both. Today only ZAJEL lists it.
2. A cost FAQ that summarises `custom-software-development-cost-india` with that post's own labels and links it (S; the page prints no price today; no new figure of ours, D37).

**`/services/ai-automation`** (D0 Kerala; national head term watch only). Proof is our own software (Xale, ReelsBuddy) plus DiYES's lead flow, honestly labelled; no price, no timeline answer.
1. A cost and timeline FAQ that summarises `ai-automation-cost-india` with its labels and links it (S).
2. Push 22 adds "Do you offer AI consulting before a build?" (linking Althameem's page). No other change.

**`/services/ui-ux-design`** (D0). 0 posts link it in the first 150 words (4 link it lower down). Add a link in the first 150 words of one or two of the posts the page recommends (`pwa-vs-native-app`, `arabic-english-website-design`) where it reads naturally (S). Meta proof point (the Xale dashboards or the ZAJEL app UI, as its proof row shows them) (S).

**`/services/it-support`** (D0; indexed). 5 body in-links, 0 posts in the first 150 words. Low priority: one link from `website-maintenance-cost-india` (S). Meta: no client; add Evergreen's Google Workspace set-up (already named in its intro) (S).

**`/services/app-development`** (gated, D22). Linked from the homepage body, `/services` and the Xale study. Covered by fix 7.5.

### 4.2 Industry pages

**`/industries/education`** (ranks #1; protect). Push 21 adds Drillshore and Zealous to "Education work" automatically (cases filter by industry) and names them in the academies FAQ. Push 23 adds six buyer sections and the study abroad page (section 5). No other change from this plan.

**`/industries/real-estate`** (D0). Capsule names Hiline and Big Deals; the meta doesn't.
1. Meta proof point (S). Proposed, 160: "Real estate digital marketing in Kerala for builders and realtors like Hiline Developers and Big Deals Realtors: lead ads, WhatsApp funnels, CRM and site films."
2. Two posts link it in their first 150 words today; candidates for more are `real-estate-crm-kerala` (indexed) and `how-to-target-nris-facebook-ads` (S).

**`/industries/retail-ecommerce`** (D0; "Crawled, currently not indexed", the one page in scope Google read and declined). No client in the capsule or meta; no case study; proof is three /work pages.
1. Capsule and meta proof (S): Furnixr's store and Proteinuts' store, as their /work pages describe them.
2. HSC's first store with the disclosure line (fix 7.6), if shown.
3. Request indexing after the change (N3 routine). A Proteinuts case study (N21) is the real fix.

**`/industries/construction-interiors`** (D0). Capsule and meta name no client though Luxart Builders (Calicut) is a published case study here. Capsule and meta proof (S). Proposed meta, 159: "Digital marketing for interior designers, architects and builders in Kerala, like Luxart Builders in Calicut: portfolio films, lead ads, NRI funnels and a CRM." 0 posts in the first 150 words: `real-estate-video-marketing` or `click-to-whatsapp-ads-guide` (S).

**`/industries/restaurants-cafes`** (D0). Proof is thin for "restaurant marketing": Damascas is a brand identity (Kozhikode), Tea Today a GCC tea brand's identity and packaging. Capsule proof: Damascas (S). Link from `instagram-marketing-restaurants-kerala` in its first 150 words (S). More proof waits on the founder (A20 needs Calicut restaurant material, TASKS N14).

**`/industries/hotels-tourism`** (indexed). Meta proof point: Willmount (119,416 followers on 29 Sep 2026, a public count) or Ynad Mount Resort's brand guidelines (S).

**`/industries/automotive`** (D0). One client (Moto Craze), said honestly in the capsule. Leave; N21 (a Moto Craze case study) would strengthen it.

**`/industries/fmcg-food-brands`** (indexed). The meta names The Healthy Sugar Company, a company the founder is a partner in, with no disclosure on the page (fix 7.6).

**`/industries` hub** (indexed). Links all 12 industries, 4 of them gated (fix 7.5).

### 4.3 Location and city pages

**`/digital-marketing-agency-kerala`** (D3; indexed, 60 impressions at 7.1; protect the head). Strong local substance: the Onam and Karkidakam calendar, Malayalam and Manglish, six named Kerala projects with district and year, the office with unit number.
1. "digital marketing company in Kerala" (1K to 10K / 1K to 10K; SpiderWorks #4 with a homepage titled "Digital Marketing Company in Kochi, Kerala") appears 0 times. Use it once in the body, for example in the "Why Kerala brands pick us" lead, never in place of the title phrase (S).
2. A neutral FAQ "How do you choose a digital marketing agency in Kerala?" (55 characters), linking the buying guide `digital-marketing-agencies-kerala` and `how-to-choose-digital-marketing-agency`. "best digital marketing agency in kerala" is 1K to 10K, and 8 of its Bing top 10 are lists and directories; a neutral answer is how our rules let the page meet it (S).
3. Meta proof point (S). Proposed, 155: "Digital marketing agency in Kerala, based in Calicut: Malayalam and English ads, reels, websites and CRMs for Kerala brands like Clarix Education and Bosq."
4. Link 4 to 6 Kerala case studies (3 today: Bosq, Clarix, Xale): already N15 and SEO-V2 §5.2 #12.
5. Link `/web-design-company-calicut` from "What we run in Kerala" (S; fix 1 of section 7).
6. Turn the "Kerala, decoded" examples into named proof (S): the sentence "A furniture brand in Kochi, a clinic in Malappuram and a resort in Wayanad" names places where we show no project (no clinic client exists; healthcare is gated for zero work). Use named work instead, for example Bosq (Kozhikode), Clarix (Kochi and Calicut), Ynad Mount Resort (Wayanad). PRACTICES §1.2.

**`/web-design-company-calicut`** (D2; built 7 Oct; the report calls it our first city page of this kind and the test of whether a Calicut page indexes and ranks on our domain, read on 1 Dec). Unknown to Google until requested on 8 Oct. Its one weakness is links: 1 contextual link in (the web pillar, "Web design in Calicut"), 0 from indexed pages, 0 posts.
1. Indexed pages first (S): the homepage (the Calicut owner; a "web design in Calicut" link beside the web tile or in "Built in Calicut"), the Kerala page (above), `/case-studies/clarix` (indexed and one of the four local proofs).
2. The four local case studies (S to M): a rule in the case-study credits, "if this study is a counted proof row of a city page (`gates.ts` cityPageProof), link that page next to the service", so Luxart, Hiline, Skymark and Clarix link it automatically and the link disappears if the gate drops.
3. Posts, first 150 words (S): `website-development-cost-kerala` (it already sits in the page's reading), `website-maintenance-cost-india`, `landing-page-checklist`.
4. Industry pages (S): `/industries/real-estate` (Hiline) and `/industries/construction-interiors` (Luxart), one sentence each.
5. Anchors: vary them ("web design in Calicut", "websites we built for Calicut businesses"); at most 30% exact (PRACTICES §3).
6. Footer keeps it (D40a).

**`/digital-marketing-agency-dubai`, `/digital-marketing-agency-gcc`** (indexed; low stakes). A meta proof point each from the Gulf work already on the page with its label (ZAJEL; Tagus Global) (S). The Dubai page's post links (A13, A14, A15) are already N15.

**`/digital-marketing-agency-kochi`** (D3; gated until 3 Kochi clients are confirmed, D25). The biggest city phrase we measured. Before it can index:
1. Remove or rewrite three place-name lists (S): the "city of distinct audiences" paragraph (eleven places with no project in any), the FAQ offering "landing pages for areas like Kakkanad, Edappally and Vyttila" (a neighbourhood landing-page offer, which PRACTICES §12 rules out), and "anywhere from Marine Drive to Fort Kochi". Keep a place only where a named client is.
2. The Healthy Sugar Company appears in "Recent work from the team" with "Ernakulam, Kerala": add the disclosure or drop it here (report §3.4; never counted, decision 4).
3. Lead "Recent work" with the Kochi clients (Defzen, Shine On, Clarix, and Drillshore after push 21) instead of Calicut work (S).
4. Meta proof point naming a confirmed Kochi client, once confirmed (S).
5. Gate: candidates after push 21 are Defzen, Shine On, Clarix, Willmount (project row says "Kerala") and Drillshore; Yesjay (Aluva) only if Aluva counts and it gets a /work row. Report decisions 2 and 4.

**Qatar and Riyadh** (gated). Linked from every page's footer, from all 12 industry pages and from the market pages (fix 7.5).

**`/`, as the Calicut owner** (D2 Kerala, D3 India). For the home-page sweeper: the capsule is one sentence (17 words) without "who"; the meta has no client. From this sweep: add the link to the Calicut web page; the homepage body links 8 held-out pages (4 gated industries, app development, Kochi, Qatar, Riyadh) (fix 7.5).

### 4.4 People pages

**`/people/althameem-ali`** (D3). Live title already carries "SEO Expert in Kerala" with the linked proof PRACTICES §2.6 asks for (the auditor's correction to the report). What holds it back is indexing (Discovered on 4 Oct) and competition from freelancers' personal sites. 64 of its 68 in-links are post bylines; it isn't in the header or footer; 9 links come from indexed pages.
1. Push 22's new title drops "Calicut". Keep it: "AI Consultant & SEO Expert in Kerala: Althameem Ali, Calicut" is 60 characters, inside the absolute limit, and keeps K30 "seo expert calicut" (P1) in the title (S, push 22 lead's call).
2. A photo (G17) and request indexing after push 22 (G23 lists it).

**`/people/fidal-p`** (D2 from push 22). 788 words today; push 22 adds the consulting topics, campaign proof with labels and 7 FAQs. On Bing, 6 of 10 winners for "digital marketing consultant in kerala" are consultants' own pages with the phrase in the title, which push 22's title matches. Photo (O5) and indexing are the open items.

---

## 5. What pushes 21 to 23 add, checked against the report

| Push | Pages touched | What changes | Against the report | Gaps or flags |
|---|---|---|---|---|
| 21 (`release/push-21`: drillshore, cw2-22, zealous; `fix/work-21` separate) | `/services/performance-marketing`, `/services/video-production`, `/services/social-media-marketing` | Drillshore Academy joins the performance and video proof rows (third); Drillshore and Zealous join the "More case studies" links of all three pillars (each lists all three services) | More proof with Meta's counts and spend; the auditor's counts: 7 Calicut clients for video, social and performance gates (Zealous, Kozhikode); a 5th Kochi candidate (Drillshore) | Choose the performance lead (4.1). Update steps 2, 3 and 8 of the report and decision 2 after the merge (auditor) |
| 21 | `/industries/education` | Drillshore and Zealous in "Education work" (automatic) and in the academies FAQ; `updated` 8 Oct | Proof only; title, H1, meta untouched | None. The #1 page changes body only |
| 21 | `/digital-marketing-agency-kerala` | `updated` 8 Oct for the office address in the first FAQ | none | None |
| 22 (`content/consultant`) | Both person pages | Retitled as consultants; consulting topics with labelled proof; FAQs; proof flags enforced by lint | Titles match how winners word person searches (section 1); proof stays labelled | Keep "Calicut" in Althameem's title (4.4). Photos (G17, O5) |
| 22 | `/business-consultation` (new) | "Business Consultant in Calicut, Kerala" (38 + suffix); Service JSON-LD, no FAQPage; 10 FAQs; footer link "Consultations" on every page | P3 watch, as the auditor found: the Kerala results are business advisory firms (BusinessPlus Advisors, Bramma Global, Leap Point), a different buyer | None. Don't chase the head term; the scope line already sends tax and GST questions elsewhere |
| 22 | All 16 service pages, 4 industries, home, about, contact | "Meet <co-founder>" links to the person pages | More contextual links to the person pages, from pages that are mostly not indexed yet | None |
| 22 | 8 posts | First-150-word links: performance +2, CRM +2, SEO +1, AI automation +1, software +1, FMCG +1 | Report step 5 | UI/UX, IT support, social, SaaS, AI video, e-commerce and the Calicut page stay under 3 |
| 23 (spec) | `/industries/education/study-abroad-consultancies` (new) | Title "Study Abroad Marketing for Consultancies in Kerala" (50, absolute); Skymark and Clarix proof cards with labels; 6 FAQs, 2 marked; Service, ItemList, FAQPage; switch rule on Cowork's 9 Oct read | Exact phrase plus place in title and H1; proof; links in from 8 pages (the hub's card and FAQ, E1, E2, E4, E5, both case studies, `/industries`) plus `llms.txt` and the sitemap, no exact-match anchor; SpiderWorks has no education page in any of our 8 education searches | Day-90 rule (a third consultancy client or fold back) is in the spec; keep it in TASKS |
| 23 (spec) | `/industries/education` hub | Six buyer sections (about 890 words), "training institutes" in the capsule; one FAQ and one benchmark move to the new page | Title, H1 and meta kept: protects the #1 | Check the hub's own Search Console row 7 and 28 days after; URL Inspection within 48 hours |

---

## 6. Overlaps with open tasks (so the build doesn't duplicate)

| This plan's fix | Already open as | What this sweep adds |
|---|---|---|
| Kerala page links 4 to 6 case studies; video Calicut and ad-film sections; social Calicut section; post links to little-linked service pages; posts that link gated pages | N15 (and SEO-V2 §5.2 #12) | The client lists after push 21 (7 Calicut clients), the measured link counts (section 3), named candidate posts |
| Home headings naming service and place | N16 | none |
| FMCG and retail pages link W3, W5, W6 | N9 | none |
| Kochi copy fixes before indexing | SEO-V2 §5.3 #2 ("fix its wording first"), D25 | The three lists, HSC, the work order (4.3) |
| Calicut web page's four clients confirmed | D17 | Its links (4.3) |
| Price bands | D37 | Use published post ranges with their labels where a page prints no price (software, AI automation) |
| Directory profiles, list owners | D4, G5, SEO-V2 §5.3 #5 | Which of our pages they matter for most (section 1) |
| Watch pages for films | D50 | none |
| Testimonials | G12 | One consented quote per main service page once quotes exist |
| Gated industries | G4e | Stop listing them site-wide meanwhile (7.5) |
| New tracker rows | report §5.1 (start at K110, auditor) | No new rows from this sweep |

---

## 7. Cross-page fixes and the full ranked list

### 7.1 One question H2 per service page (M)
Today every service page shares the same seven fixed H2s, none naming the service or place and none a question. Add an optional content field per service (as `/web-design-company-calicut` and the push 23 page already supply their own H2s) and rename at least the "What's included" or "Work that proves it." H2 into a buyer's question carrying the service and the page's place once, for example "What does our SEO in Kerala include?" or "Which video work have we made for Calicut and Malabar brands?". Order: the 12 non-indexed service pages first; packaging, video and IT support (indexed) with a logged change after 28 days of data.

### 7.2 Meta proof points (S each)
15 pages have no client or figure in the meta description (PRACTICES §3 asks for one proof point): SEO, branding, performance, e-commerce, UI/UX, IT support, Kerala, Dubai, GCC, real estate, retail, construction, restaurants, hotels, automotive. Use facts already on each page with their labels. Proposals for five are in section 4.

### 7.3 "Industries we do this for" with a named project (M)
The service template lists related industries as plain links. Show one named project per industry, picked by code from case studies and real projects that list both the service and the industry (report step 4: "industries, with one named project each"). No new facts.

### 7.4 Deliverables with an example each (L, six main pages first)
Report step 4: "a section for each format, each with our own example". 11 of 15 service pages name no example in their deliverables (the four that do use our own products, Xale and ReelsBuddy, plus DiYES). Add an example only where a case study or /work page already publishes that deliverable, with its label; leave the rest plain. Start with SEO, web, branding, performance, social (the report's six minus the Kerala page). Pair with 2 to 4 more real buyer FAQs per page (8 to 12 in all, report step 4; FAQPage only on informational answers). Word count follows; no target (report decision 5).

### 7.5 Links to pages held out of Google (S, founder's call)
Indexed pages link the three gated market pages from 8 places each, and every page's footer links them; the homepage body links 4 gated industries and app development; `/industries` and `/services` list them; every industry page's "Markets we run it in" lists Kochi, Riyadh and Qatar. The Calicut web page, which is indexable, gets 0 links from indexed pages. Options (the auditor's step 5 decision): filter site-wide lists by the same gate functions (`locationIndexable`, `industryIndexable`, `serviceIndexable`), or keep them and drop the report's "never list a held-out page" rule. Recommended: filter the footer, the industry "Markets" list, the homepage grids and the two hubs; keep in-copy mentions where a reader needs them. Linking a noindex page breaks no Google policy; the cost is crawl attention on a young site with 74 pages waiting.

### 7.6 The Healthy Sugar Company disclosure (S)
HSC is named as proof on the FMCG page (meta and work), the e-commerce pillar, the Kerala page and the Kochi page, with no partner line. Push 22's lint requires the line only within 400 characters of an HSC figure, so these pass the lint. The report asks for the disclosure with HSC on the Kochi page (§3.4: "Show it with that disclosure and don't count it"); the same reasoning applies wherever HSC is shown as our proof. Recommended: the one-line disclosure push 22 already wrote ("Althameem Ali, Marketlube's co-founder, is a small partner in The Healthy Sugar Company.") wherever HSC appears as proof, and extend the lint rule to any mention on a money page.

### 7.7 Capsules: "since when" (S)
PRACTICES §3 wants who, what, where and since when. 26 of 30 indexable pages in scope don't say when we started (the home, AI automation and both person pages do). A short clause in the template or each summary covers it. Low weight; do it with the H2 change.

### 7.8 The ranked list

Ranked by demand, then ease, then whether the fix gets an unindexed page linked from an indexed one.

| Rank | Page(s) | Fix | Demand | Ease | Needs | Ranking risk |
|---|---|---|---|---|---|---|
| 1 | Calicut web page | Links from home, Kerala page and Clarix study (all indexed) | D2 | S | none | none |
| 2 | Kerala page | "digital marketing company in Kerala" once; choosing FAQ; meta proof; link to the Calicut page | D3 | S | none | low (body and meta only; log it) |
| 3 | Web pillar | Title and H1 with "web design company in Kerala" | D3 | S | founder | none (not indexed) |
| 4 | SEO pillar | Meta proof; "Seen on Google" rows on the card; choosing FAQ | D3 | S | none | none |
| 5 | Site-wide lists | Filter held-out pages from footer, home grids, hubs, industry "Markets" | all | S | founder | none |
| 6 | Kochi page | Trim three place lists; HSC line; Kochi work first | D3 | S | none now; D25 to index | none (noindex) |
| 7 | Calicut web page | Case-study credit rule (city proof rows link the city page); 3 posts; 2 industry pages | D2 | S to M | none | none |
| 8 | Performance pillar | Lead with a Meta's-count result (after push 21); meta proof; Kerala phrase once | D2 | S | lead's choice; push 21 | none |
| 9 | Branding pillar | Meta proof; choosing FAQ | D2 | S | none | none |
| 10 | 15 service pages | Question H2 with service and place (7.1) | D1 to D3 | M | none | low (log packaging, video, IT) |
| 11 | E-commerce, UI/UX, IT support, Dubai, GCC, automotive | Meta proof points (7.2; the other nine are in ranks 2, 4, 8, 9, 20 and 21) | D0 to D1 | S | none | none |
| 12 | Software pillar | Add the service to ReelsBuddy and Xale studies; cost FAQ from the post | D1 | S | founder's yes | none |
| 13 | HSC pages | Disclosure line; lint rule (7.6) | n/a | S | none | none |
| 14 | Social pillar | Calicut section with 7 clients; 2 post links | D2 | M | push 21 | none |
| 15 | Video pillar | Calicut and Malabar section; Kerala phrase once | D1 | M | push 21 | low (indexed; body only) |
| 16 | CRM pillar | "crm development company in Kerala" once | D1 | S | none | none |
| 17 | Althameem (push 22) | Keep "Calicut" in the new title | D3 | S | push 22 lead | none |
| 18 | Kerala page | "Kerala, decoded" examples become named work | D3 | S | none | low |
| 19 | AI video, SaaS, UI/UX, IT, e-commerce | Post links in the first 150 words (N15) | D0 to D2 | S | none | none |
| 20 | Retail industry | Capsule and meta proof; request indexing | D0 | S | none | none |
| 21 | Construction, real estate, restaurants, hotels | Capsule and meta proof; one post link each | D0 | S | none | none |
| 22 | AI automation pillar | Cost and timeline FAQ from the post | D0 | S | none | none |
| 23 | Service template | Industries with a named project (7.3) | D1 to D3 | M | none | none |
| 24 | Six main pages | Deliverable examples and 8 to 12 FAQs (7.4) | D2 to D3 | L | fact-check | none |
| 25 | Main pages | One consented client quote each | D2 to D3 | L | G12 | none |
| 26 | AI video, SaaS | Watch pages, five Xale films first | D1 to D2 | L | D50 | none |
| 27 | AI video | A price range | D1 | L | D37, D33b | none |
| 28 | All capsules | "since 2022" (7.7) | low | S | none | none |

**If time is short:** ranks 1 to 9 and 12 are copy, data-field or small code changes that need no new facts, and four of them wait only on a yes from the founder or the build lead (3, 5, 8, 12). They cover the three 1K to 10K pages (Kerala, SEO, web), the biggest gated page (Kochi) and the city page the report treats as our first test of a service-in-place page (Calicut web design).

---

## 8. Method, files and limits

**Files** (all in `sw-actions/sweep1/`):
- `tools/fetch_live.sh`: the curl fetch (user agent "Mozilla/5.0 (compatible; MarketlubeAudit/1.0; +https://marketlube.in/)"); `live/pages/` and `live/pages/index.tsv` (status, X-Robots-Tag, bytes).
- `tools/parse_pages.py` → `live/pages.json`: title, meta, robots, canonical, H1, capsule, H2s, FAQ items, JSON-LD types, words in `<main>` (nav, header, footer, scripts removed), places and client names, every internal link with its region (body, nav inside main, header, footer).
- `tools/summarise.py` → `live/summary.txt`, `live/inlinks.tsv` (in-links by region); `live/inlinks-from-indexed.tsv` (from the 34 indexed URLs of 4 Oct); `live/page-metrics.tsv` (the scorecard numbers); `live/compact-rest.txt`, `live/proof-sections.txt`.
- `tools/placement.py` → `live/placement.tsv`: where each page's phrase sits (title, H1, meta, first 100 words, H2) and how often.
- `tools/post_targets.py` → `live/post-targets-live.tsv` (72 live posts) and `live/post-targets-c22.tsv` (80 posts on `content/consultant`): posts linking each money page in their first 150 words and anywhere.
- `tools/serp_titles.py` → `live/serp-titles.tsv`: exact and service-plus-place title counts in each of the 80 DuckDuckGo top 10s.
- `profile-c22.ts`, `cs-r21.ts`: copies of the push 22 person-page copy and the push 21 case studies, read with `git show`.

**Limits.**
- Every SERP position here is Bing's, through DuckDuckGo India (8 Oct). Google positions are Cowork's signed-in, personalised reads; most Google rows are "not in the top 50" or "not checked".
- Index states are the 4 Oct Pages report, before release 20; several pages were sent for indexing on 7 and 8 Oct.
- Search Console page rows cover 2 to 6 Oct, a few hundred impressions in all; treat them as signs, not trends.
- Counting rules: words include the closing card (about 50 words) and carousel captions; client names were counted before the closing card, whose rotating six-client strip would otherwise add names to every page; "FAQ" counts visible questions ending in "?" (deliverable accordions also use `<summary>` and are excluded).
- Push 22 and 23 pages were read from source and spec, not built; their link counts are planned, not measured.
- Keyword Planner gives ranges, and "no data" phrases can still bring enquiries ("packaging design company in kerala" has no data and ranks #6 with enquiries, README).
- Requests made: marketlube.in 173 pages. Nothing else fetched; no browser; nothing written outside `sw-actions/`.
