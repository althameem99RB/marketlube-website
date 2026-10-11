# Demand and results pages for our four products (construction ERP, dental, pet care, school transport)

**Researched 11 Oct 2026, 19:15 to about 20:00 IST, for the product SEO plan.** Planning only: no repo, live page or account was touched. This file answers one half of the founder's ask of 11 Oct 2026 (19:10 IST): "seo pages, explaining why our products are the best, ffeatures we have in it, why we are the best partners for construction erp custom build, etc based on industry, product and city based pages pricing or so", done within "our rules". It says what people search, who ranks and with what kind of page, how strong they are, whether place pages rank and whether they are thin copies, and where an honest, detailed, priced builder can win. Section 9 then sets the founder's five page types against that evidence and our rules, with three choices and a default. Section 10 is the Keyword Planner prompt for Cowork.

The products: **Lintora** (construction ERP, `/proposals/construction-erp-software`, built, not live), **Odanta** (dental clinics, `/proposals/dental-clinic-management-software`, built, in review), **Tailora** (pet care, `/proposals/pet-care-management-software`, built, not live), **SafarDesk** (school transport, `/proposals/school-transport-management-system-kuwait`, live since 10 Oct 2026, a client proposal for a Kuwait company). No customer runs any of them yet, and every page says so.

---

## Read this first: how it was done, and its limits

| Pass | What | When (IST, 11 Oct 2026) | Result |
|---|---|---|---|
| Existing research, read in full | Construction `seo.md`, pets `seo.md` (both in the lintora worktree), dental `seo.md`, the dental plan (sections 5.1, 7, 11), `SEO-PRACTICES.md`, `SEO-KEYWORDS.md`, the IT plan (section 2b), the proposals plan, Keyword Planner IT rounds 1 and 2 | 19:15 to 19:25 | Cited as R1 to R11 (section 14) |
| Google autocomplete | 115 seeds (construction 43, dental 6, pets 32, school transport 34), one request every 3 seconds, `gl=in` | 19:17:42 to 19:24:05 | All 115 answered HTTP 200. The dental run found the `gl` setting makes no difference, so these reflect an Indian connection, not Gulf users |
| DuckDuckGo (html, GET) | 44 searches of mine, about 13 seconds apart: 27 with region India, 17 with region "Arabia" for Gulf places. Plus 38 more searches saved in this run's shared folder by the sister researcher (19:20 to 19:28), which I parsed with the same script | 19:24 to 19:35 | **82 searches, 820 results** (construction 36 searches, school transport 19, pets 18, the hire side 6, dental 3). Dental's own 37 searches of this morning are in R5 and are not repeated |
| Brave Search | Meant as a second engine. It answered two searches and then HTTP 429 three times, at gaps of 80 seconds to 4 minutes | 19:17 to 19:26 | **Stopped.** Two reads only ("construction erp software", "school transport management system"); both agree with DuckDuckGo on page types |
| Bing, Mojeek, Yahoo | One test each | 19:16 to 19:17 | Not used. Bing returned off-topic results to a scripted request (results for "construction" alone), Mojeek showed a captcha, Yahoo redirected. I did not try to get round any of them |
| Page reads | 84 pages fetched once each, at least 2.5 seconds apart per host: place pages and a sibling of each, pricing pages, feature pages | 19:25:52 to 19:37:58 | 78 returned HTTP 200; **77 readable** (150 words or more). Not readable: SaaSAdviser and Techimply (403, bot wall), Construction Placements (403), Realx (certificate error), Dynamics Axis (404), MOVO-X Riyadh (410, "page removed"), Smart School Bus (a script shell) |
| Strength proxy | The Tranco list of the 1 million most visited domains (list 8PXYV, built 10 Oct 2026 from 11 Sep to 10 Oct data) | 19:29 | Each result's domain looked up. "Not in the list" means a small site |
| WebSearch and WebFetch | About 28 searches for school transport facts, prices and place pages; Google's spam policy page and helpful content page; one Search Engine Journal article | 19:16 to 19:35 | WebSearch is a US index with summaries. Facts taken from a summary are tagged **[search extract]** |

**Limits, plainly.**

1. **Every ranking here is web search, not Google's order.** DuckDuckGo's results come largely from Bing's index. Nobody has read Google for any of these searches. That is the biggest unknown in this file (section 13).
2. **Volumes are measured only where a Keyword Planner run exists.** That means a handful of construction phrases and some neighbours (section 1). Every dental, pet and school transport phrase is "volume not measured" until the run in section 10.
3. **Page types are labelled by rules on the URL and title**, spot-checked by hand on about 200 rows. Treat counts as approximate, good to about one or two results in ten.
4. **Strength is a proxy.** I read no link data. I use the site's Tranco rank, the page's length, whether it prints a price, and what markup it carries.
5. "Shared text" means the share of the smaller page's 8-word sequences also found on its sibling, with menus, headers, footers and forms removed. It is the same test as our own lint, which fails anything over 20%.

---

## The answer in brief

1. **Measured demand sits in product heads, in India, and only construction is measured.** "construction erp software" is 1K to 10K searches a month in India (competition Low, top bid ₹290) and 10 to 100 in Kerala, the UAE and the five other Gulf states together (R1). Neighbours: "school management software" 1K to 10K, "hospital management software" 1K to 10K, "custom erp software" 100 to 1K, "billing software" 10K to 100K, all India (R1). No dental, pet or school transport phrase has a number yet.
2. **Place demand is small or absent.** Planner shows every construction place phrase at 10 to 100 or no data; "erp for construction company in dubai" and every "custom erp development in <city>" phrase have no data in all six locations (R1). Google suggests nothing at all for "construction erp kochi", "construction erp oman" or "veterinary software saudi arabia", and for most Gulf countries it suggests only "jobs" and "company". Dubai and the UAE are the exception, with Indian metros and Tamil Nadu cities.
3. **Yet place pages hold the place results on web search.** Across 36 place searches (360 results), 157 results (44%) are a vendor's or builder's city or country page, and the first result is one in 18 of 36. "construction erp software kochi": 8 of 10. "construction erp qatar": 9 of 10. "construction erp kuwait": 8 of 10.
4. **Most of those pages are thin copies.** Measured today: XR Softwares' Kochi and Kozhikode pages share 88.8% (construction) and 90.0% (veterinary); Biddaro Kochi and Chennai 84.2%; Archdesk Saudi Arabia and UAE 83.5%; Inniti Cochin and Kozhikode 82.7%; CreativeCode Dubai and Saudi Arabia 74.0%; Tolga Ege 57.7% to 60.8% on pages of about 410 words. The dental run found the same (Modirify 91% to 93%). One site, Codingclave, publishes 7,430 URLs, 974 of them "<product> in <city>" pages across 55 cities.
5. **Not every place page is a copy, and the honest kinds also rank.** Acube (Kochi, an ERPNext partner with 31 case studies) writes each district page separately (28.1% shared) and is first for "construction software calicut". Swvl runs buses in the cities it names (53.2%). And three place **guides** are first or near it: Vetmonk's Tamil Nadu and Kerala post is first for "vet clinic software kerala", QcoTrack's Kuwait post is first for "school bus tracking software kuwait", SiteSetu's Kerala guide is ninth for "construction erp software kerala". Our country guides are that third kind.
6. **The fields are weak.** Only 11% of the results on construction place searches sit on a domain in Tranco's top 1 million (3% in the top 100,000); school transport place searches 11%; school transport heads 15%. marketlube.in is not in the list either, so we start level with most of them. The strong sites are the lists and directories on head and "best" searches (Forbes Advisor, SourceForge, Capterra, G2, SoftwareSuggest).
7. **Feature searches are won by dedicated feature pages.** "ra bill software": 9 of 10 results are one vendor's RA bill page each, none on a top 1 million domain. "school bus fee management software": 9 of 10. "pet shop billing software": 8 of 10. A heading on a long product page is a weak answer to these. This is the one place where the evidence argues for a new page type we have barred (section 9).
8. **Price searches are won by cost guides and pricing pages, and few rivals print a price.** "construction erp software price": 5 of 10 are cost guides or pricing pages, and the other 5 are lists, comparisons and a directory. In the Gulf, 0 of 10 construction pages I read print a price; the dental run found 8 of 44. Lintora's from-price (INR 1,40,000, KWD 450) is well under the two Kuwait figures seen (KD 1,800 and KWD 7,409).
9. **"Best" searches are lists and directories (10 of 10 for construction, 10 of 10 for vets).** Self-ranked lists are a known risk: six SaaS sites that leaned on them lost 29% to 49% of their organic visibility in January 2026 (Search Engine Journal, 5 Feb 2026). We answer "best" with a choosing section and a comparison post, as the Kerala page already does.
10. **"Custom" searches go to builders' industry pages**, mostly written for US buyers ("custom veterinary software development": 9 of 10). None pairs a ready design, working sample screens and a published price. Our proposal pages are exactly that. No second "why us" page per industry is needed: it would split one intent across two URLs.
11. **School transport is a different shape.** Every result is written for a school or a parent (tracking, RFID, parent alerts), and 47 of 60 head results are a vendor's product or module page (for the two "transport management" wordings, 19 of 20 are a school ERP's transport module page). Almost nothing is written for the transport company that owns the buses, bills the parents and pays the drivers. That is SafarDesk's buyer, and the open field.
12. **Recommended default (section 9): the earned set.** One product page each; one decision post and one or two cost posts each; country guides with at least 5 facts of their own; a place in a proposal's address only when the proposal was really written for a buyer there (SafarDesk's pattern); the proposals hub as the "why Marketlube" page. Plus two gated additions that need a rule changed: up to 3 feature pages per product, and up to 3 segment pages for Tailora. No city pages, no self-ranked lists.
13. **Three corrections to our earlier research** (section 12): Kerala is not an empty field for construction (SiteSetu's 3,700-word Kerala guide of 19 Aug 2026 already names K-SMART, the cess and K-RERA); Kuwait, Oman and Bahrain do have construction vendor pages; and cost guides for construction ERP in India already exist.

---

## 1. What is measured, and what is not

Keyword Planner, Google only, 1 Sep 2025 to 31 Aug 2026, ranges (R1, run 8 Oct 2026; R2, run 9 Oct 2026). "GCC5" is Qatar, Saudi Arabia, Oman, Bahrain and Kuwait together. Bids are INR, top of page, high end.

| Phrase | India | Kerala | UAE | Rest of the Gulf | Note |
|---|---|---|---|---|---|
| construction erp software | **1K to 10K** (Low, ₹290) | 10 to 100 | 10 to 100 (₹2,226) | 10 to 100 (₹797) | Discover file. Planner treats "erp software for construction industry" as its twin |
| construction erp · erp for construction industry | 100 to 1K (₹264) | 10 to 100 | 10 to 100 (₹1,742) | 10 to 100 (₹1,131) | Discover |
| best erp software for construction industry | 100 to 1K (₹445) | 10 to 100 | 10 to 100 | 10 to 100 | Discover. "best construction software" and "best erp for construction": 10 to 100 |
| construction crm | 100 to 1K (₹133) | 10 to 100 | 10 to 100 | 10 to 100 | Discover |
| real estate erp · real estate erp software | 100 to 1K (₹297 to ₹373) | 10 to 100 | 10 to 100 | 10 to 100 | Discover |
| erp for construction company | 10 to 100 (₹323) | 10 to 100 | 10 to 100 | 10 to 100 each (Saudi bids to ₹2,226) | Main table |
| erp for construction company in dubai | no data | no data | no data | no data | Main table |
| wps payroll software uae | no data | no data | no data | no data | Round 2. CN6's target phrase has no measurable demand |
| custom erp software | 100 to 1K (₹240) | 10 to 100 | 10 to 100 | 10 to 100 | Main table |
| custom erp development · custom erp development company | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | "custom erp development in calicut, dubai, doha, abu dhabi, bahrain": no data anywhere |
| erp software in kerala · in calicut · company in kochi | 100 to 1K · 10 to 100 · 10 to 100 | 100 to 1K · 10 to 100 · 10 to 100 | 10 to 100 | 10 to 100 or no data | Main table |
| school management software | 1K to 10K (Low, ₹58) | 10 to 100 | 10 to 100 | 10 to 100 | "school erp software" and "school management software in kerala / in uae": no data |
| hospital management software | 1K to 10K (₹94) | 100 to 1K | 10 to 100 | 10 to 100 | The nearest measured neighbour to clinic software |
| crm dental · crm for clinics | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | Discover |
| billing software | 10K to 100K | 100 to 1K | 10 to 100 | 10 to 100 | Context for contractor and pet shop billing |

**Not measured at all:** every dental phrase (the 98-phrase prompt of 11 Oct is written; the repo shows no result folder for it yet), every pet and veterinary phrase, every school bus and school transport phrase, and every construction feature, price, custom and city phrase. Section 10 covers them.

What the measured rows already tell us: buyers type the product ("erp software", "construction erp software"), not the build ("custom erp development"); the volume is Indian while the expensive clicks are in the Gulf (bids 4 to 8 times India's); and a place word cuts a phrase to 10 to 100 or to nothing.

---

## 2. What Google suggests (115 seeds, read 19:17 to 19:24 IST)

Suggestions show wording and intent, not size.

| Product | Buyer wordings Google completes | Noise it completes | Places |
|---|---|---|---|
| Construction | construction erp software in india · construction erp software price in india · price list · cost in india · construction erp software development · erp for contracting company · erp for small construction company · erp modules for construction company · best construction erp software in india · best construction erp in uae · construction erp features and benefits · construction management software for small contractors · contractor billing software · construction billing software · ra bill software · ra bill format in excel · running account bill format · boq software for interior design · boq software price · daily progress report app · labour management software for construction site · subcontractor billing software · construction crm software · erp software for builders · real estate erp software dubai | free download, github, jobs, meaning, pdf, "construction erp software kerala government" | **Suggested:** Pune, Chennai, Bangalore, Mumbai, Ahmedabad, Coimbatore, Tamil Nadu; price with Dindigul, Madurai, Coimbatore, Chennai, Trichy; Dubai, UAE. **Only jobs or company:** Saudi Arabia, Qatar, Kuwait, Bahrain. **Nothing:** Kochi, Oman |
| Dental (top-up to R5) | best dental software in india · dental software for small clinics · dental software features and benefits · dental software cost | brand costs (Open Dental, Curve, Dentrix, Eaglesoft), "custom dental clinic software free download" | See R5: Kerala suggested; Kochi, Calicut, Kuwait, Oman, Bahrain, Riyadh not |
| Pet care | veterinary software india · vet clinic software india · veterinary software price in india · veterinary clinic management system · pet clinic software · pet care management software · pet grooming software india · pet boarding software · kennel management software india · pet shop billing software · pet shop management software · best veterinary software for small business · pet care erp | jobs, careers, "project source code", github, free download, "veterinary software kerala login" | **Only jobs or company:** Dubai, UAE, Kuwait. **Nothing useful:** Saudi Arabia, Qatar, Kerala |
| School transport | school bus management software · school bus tracking app for parents · school bus tracking app india · school bus tracking system india · school bus tracking software price in india · school bus gps tracking system price · school bus fee management software · school bus routing software · school bus attendance app · school bus fleet management software · student transportation software in india · best school bus tracking system in india | project, github, ppt, source code, "kuwait airways", "qatar airways" | **Suggested:** Kerala ("school bus tracking app kerala government", the state's own app), Dubai and UAE ("school bus tracking app dubai", "school bus rules in uae"), Tamil Nadu price searches. **Only "company" or junk:** Kuwait, Qatar, Saudi Arabia, Oman, Bahrain |
| Arabic | برنامج مقاولات (with free, Excel, Access, accounting) · برنامج مستخلصات مقاولات · برنامج عيادة بيطرية · برنامج ادارة عيادة بيطرية · نظام تتبع الحافلات المدرسية | free, pdf | Held until a named native Arabic writer exists (house rule) |

Three things to take from this. First, **price is a real wording for all four** ("price in india", "price list", "cost"). Second, **"custom" is not**: Google turns "custom construction erp" into "custom construction software development" and "custom veterinary software" into "free download". Third, **the city wording lives in other people's markets** (Tamil Nadu, Pune, Dubai), not in Kochi, Calicut or the small Gulf states.

---

## 3. Who ranks, by page type (82 searches, 820 results; web search, not Google's order)

### 3.1 Page types by product and cluster

"Place page" is a vendor's or builder's page for one city or country. "Builder" is a firm that sells custom builds.

| Product | Cluster | Searches | What the 10 results are, summed |
|---|---|---|---|
| Construction | Heads | 4 | list posts 19 · vendor homes 8 · vendor product pages 6 · directories 3 · other 4 |
| Construction | Features | 7 | **vendor feature or product pages 33** · list posts 18 · vendor homes 9 · guides 4 · other 6 |
| Construction | Price | 2 | **pricing or cost pages 7** · list posts 7 · directories 3 · comparisons 2 · guides 1 |
| Construction | Custom | 3 | builders' industry pages 12 · builders' place pages 6 · guides 5 · other 7 |
| Construction | Best | 1 | list posts 6 · directories 2 · comparisons 2 |
| Construction | Comparison | 3 | comparison pages 22 · directories 3 · list posts 3 · other 2 |
| Construction | Places | 16 | **place pages 82** (vendors 75, builders 7) · vendor product pages 24 · local vendor homes 23 · list posts 18 · directories 6 · guides 4 · other 3 |
| Pet care | Heads | 4 | vendor homes 13 · list posts 12 · directories 8 · vendor product pages 3 · other 4 |
| Pet care | Features and segments | 5 | vendor feature pages 12 · directories 11 · list posts 9 · vendor homes 8 · guides 5 · other 5 |
| Pet care | Price | 1 | directories 3 · pricing pages 3 · list posts 2 · other 2 |
| Pet care | Custom | 1 | builders' industry pages 9 · other 1 |
| Pet care | Best | 1 | directories 7 · list posts 3 |
| Pet care | Places | 6 | **place pages 20** · vendor homes 14 · directories 10 · list posts 6 · builders 3 · other 7 |
| School transport | Heads | 6 | **vendor feature or product pages 47** (a school ERP's transport module page, or a tracking vendor's product page) · vendor homes 10 · list posts 3 |
| School transport | Features | 1 | vendor feature pages 9 · vendor home 1 |
| School transport | Price | 1 | directories 3 · pricing pages 2 · vendor pages 2 · other 3 |
| School transport | Custom | 1 | directories and code hosts 3 · guides 2 · builders 2 · other 3 |
| School transport | Best | 1 | list posts 6 · comparisons 2 · vendor pages 2 |
| School transport | Places | 9 | vendor product pages 35 · **place pages 23** · local vendor homes 23 · guides 5 · other 4 |
| Dental (top-up) | Features · price · custom | 3 | features: list posts 5, directories 3 · price: vendor homes 4, pricing pages 3 · custom: builders 6, directories 3 |
| The hire side | "erp software company in kochi / calicut", "custom erp development company kerala / dubai", "custom software development company dubai" | 5 | **place pages 32 of 50** (builders 23, vendors 9) · vendor homes 8 · directories 4 · other 6 |

Dental's own read of this morning (R5, 37 searches, 370 results): India 210 results (vendor product pages 112, lists 36, place pages 23, guides 15, builders 9); Gulf 160 (place pages 72, product pages 59, lists 18).

marketlube.in and xale.in appear in none of the 820 results, nor in dental's 370.

### 3.2 How strong they are

Share of results on a domain in Tranco's top 1 million, and in its top 100,000:

| Cluster | Construction | Pet care | School transport |
|---|---|---|---|
| Heads | 32% · 17% | 55% · 22% | 15% · 0% |
| Features | 25% · 10% | 52% · 18% | 10% · 0% |
| Price | 35% · 5% | 80% · 40% | 30% · 30% |
| Custom | 60% · 10% | 20% · 0% | 70% · 50% |
| Best | 30% · 20% | 80% · 50% | 70% · 30% |
| Places | **11% · 3%** | 23% · 10% | **11% · 5%** |

Read it this way: lists, directories and "best" searches are held by big sites (Forbes Advisor is rank 218, SourceForge 242, Capterra 5,875, G2 3,967, SoftwareAdvice 18,284, Tally 32,002, SoftwareSuggest 71,823, Worldmetrics 105,943). Feature, place and school transport results are held by small vendors nobody has heard of. The pet heads look strong only because directories fill them.

Who shows up most (results across that product's searches): construction: Construction Placements 13, Onsite 11, Construction Estimator India 11, FirstBit 7, ePROMIS 7, Focus Softnet 7, SiteSetu 7, Bhoomi ERP 6, BuildrPro 6, MidasSys 6. Pet care: SourceForge 12, Worldmetrics 11, Tolga Ege 7, Zipdo 5, Happy Pet Tech 5. School transport: EduGradUP 7, TrackSchoolBus 6, Vidyalaya 4, Renu 4. Of these 19 names, 5 are in Tranco's top 1 million.

### 3.3 What the ranking pages carry (77 pages read)

| What | Count |
|---|---|
| FAQ markup | 45 of 77 |
| SoftwareApplication markup | 27 of 77 |
| AggregateRating markup (star ratings) | 21 of 77, among them XR Softwares, Inniti, MidasSys and eBR, whose city pages are copies |
| LocalBusiness markup | 18 of 77 |
| Gulf construction pages that print a price | **0 of 10** (Alfa, Archdesk Saudi Arabia and UAE, Cubix, eBR, ePROMIS, Coral, Dofort, eresource, ERPNext Saudi). Two Kuwait pages read later do: Ultra Systems ("custom builds start from KD 1,800 for a single-module first phase") and VedMint (KWD 7,409, 12,348 and 27,166) |
| Kerala construction pages that print a price | 3 of 9 (CloudHouse: from ₹2.5 lakh, hosted from ₹15,000 a month; Biddaro: ₹660 and ₹1,080 a month; SiteSetu's guide, which reports others' prices) |
| Length | Thin templates run 329 to 480 words (ERPNext Saudi 329, Alfa 342, Tolga Ege about 410, Biddaro 432, Exploracion 411 to 479). Written pages run 1,400 to 3,900 (SISGAIN's UAE vet page 3,840, SiteSetu's Kerala guide 3,700, Aasaan's cost guide 2,909) |

We will not copy the ratings or the product markup (no users, and our rules bar both). The point is that the bar on these pages is low, and a page with a real price and real screens stands out.

---

## 4. Place pages: do they rank, and are they thin copies?

### 4.1 Do they rank? Yes, on web search

| Search (region) | Place pages in the 10 | First result |
|---|---|---|
| construction erp software kochi (India) | 8 | Inniti's "Construction ERP Software in Cochin (Kochi)" |
| construction software calicut (India) | 5 | Acube's "Construction ERP Software in Kozhikode (Calicut), Kerala" |
| construction erp software kerala (India) | 3 | MidasSys's Kerala page |
| construction erp qatar (Arabia) | 9 | a vendor's Qatar page |
| construction erp kuwait (Arabia) | 8 | Q8Coders' "Odoo ERP for Construction and Contracting in Kuwait" |
| construction erp bahrain (Arabia) | 7 | a vendor's Bahrain page |
| construction erp oman (Arabia) | 6 | BinaFlo, "Construction ERP for Oman" (a local vendor's home page) |
| construction erp software dubai (Arabia) | 5, plus 3 lists | Dofort's "Best Construction Software in UAE, Dubai" |
| construction erp saudi arabia (Arabia) | 2, plus 5 local vendor homes | HAz, a Saudi vendor's home page |
| veterinary software dubai · saudi arabia · kuwait (Arabia) | 4 · 4 · 4 | Tolga Ege's page for that place, each time |
| vet clinic software kerala (India) | 1 | Vetmonk's blog post for Tamil Nadu, Kerala and Pondicherry |
| school bus tracking qatar (Arabia) | 7 | a Qatar GPS firm's page |
| school transport management system kuwait (Arabia) | 5 | CentrixPlus, "Odoo School Management System Kuwait" |
| school bus tracking system dubai (Arabia) | 4 | Asta Innosys (a UAE vendor) |
| school bus tracking kerala (India) | 0 (8 vendor home pages, plus the state's Vidhya Vahan guide and app) | Waypoint, "Live school bus tracking for Kerala schools" |
| erp software company in kochi · in calicut (India) | 7 · 6 | a builder's or vendor's city page |
| custom erp development company kerala (India) | 9 | a builder's Kerala page |

Totals: construction 82 of 160 results (51%), the hire side 32 of 50 (64%), pet care 20 of 60 (33%), school transport 23 of 90 (26%). Dental (R5): Kochi 6 of 10, Kerala 6 of 10, Gulf 72 of 160.

### 4.2 Are they thin copies? Mostly, yes

| Site (what it is) | Pages compared | Words | Shared text |
|---|---|---|---|
| CloudHouse (Thrissur builder) | `/services/erp-development-kerala` and `/services/custom-erp-development-in-kerala` | 1,950 each | **100%** (one page at two addresses) |
| XR Softwares (vendor; Kerala and Tamil Nadu city pages) | veterinary clinic software: Kochi and Kozhikode | 943 each | **90.0%** |
| XR Softwares | construction ERP: Kochi and Kozhikode; Kochi and Thrissur | 1,421 each | **88.8%** both |
| Biddaro (vendor; about 20 Indian city pages linked from one hub) | Kochi and Chennai | 432 and 433 | **84.2%** |
| Archdesk (vendor) | ERP: Saudi Arabia and UAE | 1,751 and 1,733 | **83.5%** |
| Inniti (vendor; 11 city pages) | Cochin and Kozhikode; Cochin and Chennai | 1,344 and 1,314 | **82.7%** both |
| CreativeCode (Turkish builder) | veterinary software: Dubai and Saudi Arabia | 894 and 923 | **74.0%** |
| Tolga Ege (Turkish builder) | veterinary software: Dubai and Dammam; Dubai and Saudi Arabia | about 410 each | 60.8% · 57.7% |
| Swvl (runs school buses in these cities) | school transit: Kuwait City and Dubai | 919 and 884 | 53.2% |
| MidasSys (vendor) | construction: Kerala and India; Kerala and UAE | about 1,780 | 48.2% · 36.1% |
| Acube (Kochi ERPNext partner) | construction ERP: Ernakulam and Kozhikode | 1,553 and 1,419 | **28.1%** |
| Exploracion (template pages) | school transport: Kuwait and Kuwait City | 479 and 411 | 23.5% (short pages, reworded) |
| From the dental run (R5) | Modirify UAE, Kuwait, Saudi Arabia · ObjectDeveloper Kerala, Kochi · PatientBridge360 Qatar, Kuwait · DentSoft Kerala, Kochi | | 91% to 93% · 85.6% · 74.8% · 58.5% |

Our lint fails anything over 20%. None of the pairs measured today would pass it; the nearest are Exploracion (23.5%) and Acube (28.1%).

### 4.3 The scale behind them

From sitemaps saved in this run's shared folder at 19:21 to 19:22 IST (I counted the address lists):

- **Codingclave:** 7,430 URLs. 974 are "<product>-in-<city>" software pages across 55 cities (Kochi has 29), 1,120 "app-for" and 1,120 "website-for" pages, about 990 for Canada, about 630 for the UK, about 358 for the UAE, 194 state pages, 171 "best ... 2026" and compliance guides. It appears in our results for vets, dental and builders' CRM.
- **PatientBridge360:** 88 of its 108 URLs are `/geo/<country>/<city>/` pages.
- **Sendan (Saudi Arabia):** 425 URLs, 220 English and 205 Arabic, city by ERP brand by industry.
- **VedMint:** not counted, but its Kuwait pages are one template with the industry, service and country slotted in ("School ERP for Transportation in Kuwait", "Construction ERP Company in Kuwait"), each with three KWD prices and the line "not outsourced or AI-generated filler".

### 4.4 Three kinds of place page, and which one we already make

| Kind | Examples | Why it ranks | Could we make it honestly? |
|---|---|---|---|
| **Template copy:** one page, the place swapped | XR Softwares, Inniti, Biddaro, Tolga Ege, CreativeCode, Modirify, Codingclave, VedMint | Exact phrase and place in the title, in a field with no better page | No. It is Google's own doorway example, it is on our never list, and it says "in Kochi" with no client there |
| **Earned place page:** written per place by a firm with work there | Acube (31 case studies, an interior firm's story on the construction pages, district details), Swvl (it operates in those cities), SafarDesk's own page (a real proposal for a real Kuwait company) | Local detail and proof | Only where we have the proof: today, one (SafarDesk, Kuwait) |
| **Place guide:** a post on what that place requires | Vetmonk (first for "vet clinic software kerala"), QcoTrack (first for "school bus tracking software kuwait"), SiteSetu (ninth for "construction erp software kerala"), Health Cluster's country posts (dental) | Facts only that place has | **Yes. This is what DN1 to DN6, CN2 to CN4 and CN6 already are** |

### 4.5 What this does not tell us

Whether Google ranks the template copies. DuckDuckGo and Bing do, today. Google's spam policy names this pattern ("Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page"; page last updated 28 Aug 2026, read 11 Oct 2026), and the copies that rank belong to sites with nothing to lose. Section 11 asks Cowork for the Google read that settles it.

---

## 5. Construction ERP (Lintora), cluster by cluster

Base: R3 (about 50 WebSearch reads, no engine order, no autocomplete, no page opened). Today adds 36 ordered searches, 43 suggestion seeds and 44 page reads.

| # | Cluster | Phrases (measured, or suggested by Google) | Who ranks, and with what page | How strong | Place pages? | Where an honest, priced builder wins |
|---|---|---|---|---|---|---|
| 1 | **Product heads** | construction erp software (1K to 10K India) · construction erp (100 to 1K) · erp for construction company (10 to 100) · construction management software (not measured; suggested with "india", "for small contractors") | Lists first: Construction Placements "Top Construction ERP Software in India", ERPfocus "10 best", Forbes Advisor "10 Best Construction ERPs of 2026", NYGGS and BuildrPro "Top 10". Then vendors: NWAY, Tally's construction ERP page, Bhoomi ERP, StrategicERP, Tactive | The strongest cluster: 17% of results in Tranco's top 100,000 | No | Not soon. The page's long aim. Its edge is real: 16 working sample screens, a from-price in seven currencies, a client money view. Expect 12 months or more, uncertain |
| 2 | **Features** | contractor billing software · construction billing software · ra bill software · ra bill format (in excel, pdf) · boq software (for interior design, price) · daily progress report app · labour management software for construction (site, company) · subcontractor billing software. All unmeasured | Dedicated feature pages: 33 of 70. "ra bill software": ACGIL, SiteSetu, BuildX, True Site Sync, TechSlide, KaptIQ, Sotyn, Bhoomi, each with an RA bill page. "contractor billing software india": ContractorDash, Realx, Yojo, myBillBook, Conta, Billdev | Weak: 10% in the top 100,000; mostly vendors founded in the last few years | Few | **The best opening after price.** Our RA bill screen with retention, advance recovery, TDS and the tax point is deeper than these pages. Today it is a heading on the product page and half of post CN5. See section 9, feature pages |
| 3 | **Price and cost** | construction erp software price in india · price list · cost in india · construction management software price · price with Tamil Nadu cities. All unmeasured | Cost guides and pricing pages: Wizix (30 Jul 2026), Elitemindz, Aasaan (figures "checked in July 2026"), Concord ERP, NYGGS's pricing page; then lists | Small vendors' blogs; 5% in the top 100,000 | No | CN1, with a dated table from vendors' own pages and a first-year and five-year sum. Figures read today: Wizix says subscriptions run ₹1,000 to ₹3,000 a user a month and sells an owned system from ₹49,999; Aasaan lists Onsite at ₹12,000 plus GST a user a year (three users minimum) and StrategicERP at ₹4,000 a user a month; NYGGS from ₹5,000 a user a month. **CN1 is no longer first to this (section 12)** |
| 4 | **Custom build** | custom erp software (100 to 1K India) · custom construction software development · construction erp software development · customized construction erp software (unmeasured) | Builders' guides and industry pages: Space-O, Aalpha, NineHertz ("Construction ERP Software Development" guides), Devzish, Groovy Web, Sphyx ("ERP for Construction Companies, custom-built"), Bhoomi's "Customized Construction ERP" | 60% in the top 1 million: builders with big blogs | For Dubai, 6 of 10 are builders' Dubai pages | The product page already is this offer. None of them shows screens you can click or a price. Name "custom construction ERP" in the page's "why custom" section and in CN7. No second page |
| 5 | **Best and lists** | best erp software for construction industry (100 to 1K India) · best construction erp software in india · best construction erp in uae (suggested) | 10 of 10 lists or directories. Several are vendors ranking themselves (Inniti, NYGGS, BuildrPro, Construction Estimator India) | SourceForge, SoftwareSuggest; the rest small | Lists carry "in India", "in UAE" | Not as a list. A choosing section on the page and CN7, with a dated price table |
| 6 | **Comparisons** | construction erp vs construction management software · procore alternatives india · tally for construction (unmeasured) | Comparison pages 22 of 30 | Mixed | No | CN7 |
| 7 | **Kerala, Kochi, Calicut** | All 10 to 100 or less (R1). Google suggests "construction management software kerala" and "building construction software kerala"; nothing for Kochi | Kerala: MidasSys's Kerala page, Catalist ERP (twice), two directories, a "top 15 ERP in Kerala" list, Dimensions (Cochin), Prismatic (ERPNext), **SiteSetu's Kerala guide**, CloudHouse. Kochi: Inniti, NextGenPro, XR Softwares, Biddaro, MidasSys, CloudHouse, Acube, Realx. Calicut: **Acube first**, then MidasSys, Justdial, Kyle Solutions, IndiaMART | No Kerala result is on a top 1 million domain except the directories and listing sites | **Yes: 8 of 10 for Kochi, 5 for Calicut.** Copies at 82.7% to 100%, except Acube (28.1%) and MidasSys (36% to 48%) | The Kerala guide (CN2), if it beats SiteSetu's on facts (section 12). A Calicut builder with a published price is still unique: say "in Calicut, Kerala" in the page's opening lines. No Kochi or Calicut page (section 9) |
| 8 | **Indian metros and Tamil Nadu** | Suggested by Google: Pune, Chennai, Bangalore, Mumbai, Ahmedabad, Coimbatore, and price by Tamil Nadu town | Not read | | | Not our markets and no proof there. Five control phrases go into the Planner run to size city demand |
| 9 | **Dubai and the UAE** | 10 to 100 (R1), bids to ₹2,226. Suggested: construction erp software dubai, construction erp uae, construction software uae, best construction erp in uae | Dubai: Dofort, eBR, Cubix, Stimes, eresource (place pages), FirstBit and BuildFlow (UAE vendors' home pages), three "best ... 2026" lists. UAE: Horizon (fit.ae), FirstBit, Xrero, Archdesk, lists | FirstBit is the strongest (Tranco 608,945, 398 URLs, 371 of them blog posts); the rest small | Yes, 5 of 10 for Dubai. Archdesk's country pages 83.5% shared | CN3 (WPS from 1 June 2026, the midday break, VAT on retention) and a price in dirhams. 0 of 10 pages read print a price |
| 10 | **Saudi Arabia** | 10 to 100, the highest bids (to ₹2,226). Google suggests only jobs and company | Saudi vendors' home pages: HAz, Gulf AI Systems, FirstBit KSA, DTC ERP, SICIS; ePROMIS's and Archdesk's Saudi pages; ERPNext Saudi (329 words); Alfa (342 words) | Small, but local | 2 to 3 of 10 | CN4. Local vendors hold this one; a Kerala builder without Arabic is an outsider here |
| 11 | **Qatar, Kuwait, Oman, Bahrain** | 10 to 100 for the five small states together (R1). Suggestions: jobs and company; Oman nothing | Qatar: 9 place pages. Kuwait: Q8Coders, Mrfqy, Focus Softnet, ePROMIS, VedMint, Ultra Systems, CentrixPlus, Managely, MS Kuwait, In4Suite. Oman: BinaFlo, OmanERP, ePROMIS, Tactive, Takween, MidasSys (Muscat). Bahrain: 7 place pages | Small local Odoo partners and regional vendors | **Yes, 6 to 9 of 10** | CN6 and CN10 only. Too little demand for more. Our Kuwait price (KWD 450) against KD 1,800 and KWD 7,409 is worth one line in CN10 |
| 12 | **Arabic** | برنامج مقاولات and برنامج مستخلصات مقاولات are suggested, with "free", "Excel", "Access" | Not read today (R3: Daftra, Mostaql build requests) | | | Held for a native writer |

---

## 6. Dental clinic software (Odanta), cluster by cluster

Base: R5, the fullest of the three earlier files (37 ordered searches, 370 results, 108 pages read, 59 suggestion seeds, this morning). Today adds 6 seeds and 3 searches. Nothing here changes R5's plan.

| # | Cluster | Phrases | Who ranks, and with what page | How strong | Place pages? | Where we win |
|---|---|---|---|---|---|---|
| 1 | **Product heads** | dental clinic software · dental clinic management software · dental practice management software · dental software india. Unmeasured | Vendor product pages 112 of 210, lists 36 (R5). About 25 young Indian SaaS brands, most at ₹333 to ₹2,999 a month | SoftwareAdvice and lists on top; small brands below | Some | Not on price. On fit, ownership and the Gulf (R5) |
| 2 | **Features** | dental billing software · dental appointment software · dental patient portal · dental inventory management · dental lab management software. Suggested today: "dental software features and benefits" | Billing: product pages 8 of 10. Appointments: 7 of 10. Patient portal: 8 of 10 are login pages. "dental software features" (today): lists 5, directories 3, Open Dental's features page | Lists are strong (SoftwareAdvice 18,284, SelectHub, Worldmetrics) | No | Billing with part payments, advances and dues is the feature with product-page results and a real screen of ours. The checklist post (DN9) answers "features" |
| 3 | **Price** | dental software price in india · dental software cost · dental clinic software price | Vendor homes and pricing pages; 13 of 19 Indian product pages print a price (R5). "dental software pricing india" (today): vendor homes 4, pricing pages 3, lists 2 | Small | No | DN8, with the dated table. 8 of 44 Gulf pages print a price (R5) |
| 4 | **Custom build** | custom dental software · dental software development. Suggested today: only "custom dental clinic software free download" | Builders 7 of 10, mostly for US clinics (R5). Today's "custom dental software development company": builders 6, Clutch and two more directories 3 | Clutch (7,187), BairesDev (57,426) on top | No | No Kerala builder ranks, and none pairs a rupee and a dirham price with screens and a film (R5). The page and DN7 |
| 5 | **Best and lists** | best dental software in india (suggested, with "2026" and "list") | Lists; 7 of 8 carry "2026" (R5) | Strong | No | Not as a list. DN7 and DN8 |
| 6 | **Kerala, Kochi, Calicut** | dental software kerala is suggested; Kochi and Calicut are not (R5) | Kerala and Kochi: place pages 6 of 10 each, from vendors outside Kerala. Calicut: Dentobees first, a dental SaaS in our own business park | Small | **Yes.** ObjectDeveloper 85.6%, DentSoft 58.5% | DN1 (the fee display rule, Malayalam, Gulf patients), which 0 of 108 pages mention |
| 7 | **The Gulf** | dental software dubai, uae, saudi arabia suggested; Kuwait, Oman, Bahrain, Riyadh not | Place pages 72 of 160; local vendors; lists | Small | **Yes.** Modirify 91% to 93%, PatientBridge360 74.8% (88 of its 108 URLs are place pages) | DN2 to DN4 and DN6: tax by procedure, three-decimal dinars, health data rules, each absent from the ranking pages (R5) |

---

## 7. Pet care software (Tailora), cluster by cluster

Base: R4 (WebSearch only, no order, no autocomplete, no volumes). Today adds 18 ordered searches, 32 seeds and 15 page reads.

| # | Cluster | Phrases (all unmeasured) | Who ranks, and with what page | How strong | Place pages? | Where we win |
|---|---|---|---|---|---|---|
| 1 | **The umbrella head** | pet care management software · pet care software · pet management software | 10 of 10 lists and directories: Worldmetrics twice, SourceForge twice, Zipdo twice, Gitnux, a MoeGo guide; PetBoard's home page is the one Indian vendor | Strong: 55% in the top 1 million | No | Hard. And Google completes it with "system project source code": partly students. **The page's own slug phrase is the weakest head of the four products** |
| 2 | **Vet clinic heads** | veterinary software india · vet clinic software india · veterinary clinic management software · pet clinic software | Indian vendor home pages: Vetlify, Koko, PMSVetPro, Vetmonk, Pemilyy, TouchVet, VettoCRM, Petpriy, Adanas "Pet Care ERP"; directories for the "practice management" wording | Small vendors; directories above | No | A clinic that also grooms, boards and sells. Prices seen today: Petpriy ₹10,999 a year; PetBoard from ₹199 a month, ₹999 a branch a month on its top plan |
| 3 | **Segments: grooming, boarding, shop** | pet grooming software india · pet boarding software · kennel management software india · pet shop billing software · pet shop management software | Grooming: SourceForge, CuroPaw, Groomlik, Petzify, Capterra. Boarding: lists and directories. **Pet shop billing: 8 of 10 are billing vendors' pet shop pages** (Happy Pet Tech, InvoiceFree, myBillBook, BharatERP, Retail Daddy, GulSuite, Vyop, MargBooks) | Mixed | Few | Each segment is its own search with its own results and its own buyer. A groomer never types "pet care management software". This is the case for segment pages (section 9) |
| 4 | **Price** | veterinary software price in india · veterinary software pricing · pet grooming software price | Directories, US pricing pages (Shepherd, IDEXX Neo), Petpriy | Strong (directories) | No | P4 widened from grooming to the clinic too, in rupees |
| 5 | **Custom build** | veterinary software development (company) · pet care app development. Google suggests only "download" | 9 of 10 builders' industry pages: SISGAIN, Chetu, ScienceSoft, Akveo, Aristek, CleverDev, OSP | 20% in the top 1 million | No | The page. No builder shows a price or screens |
| 6 | **Best** | best veterinary software (for small business) | Directories 7, lists 3 | Strong | No | Not as a list |
| 7 | **Kerala** | Google suggests only "login" and "government" | **Vetmonk's post for Tamil Nadu, Kerala and Pondicherry is first** (2,003 words); XR Softwares' Kochi page second (90.0% the same as its Kozhikode page); then seven national vendors' home pages | Small | 1 of 10 | P1 (the dog licence on K-SMART). A place guide is first here today, which is our kind of page |
| 8 | **The Gulf** | Suggestions: jobs and company only; Saudi Arabia nothing | Dubai: Tolga Ege first, vetPMS (a UAE vendor), SISGAIN's UAE page (3,840 words), Inaaya, CreativeCode, Capterra UAE. Saudi Arabia: Tolga Ege first, VetFlow (a Saudi vendor), market reports. Kuwait: Tolga Ege first and third (Kuwait, Kuwait City), Zoftware, CreativeCode. Qatar: directories and lists 5 | **Very weak:** 400-word templates by builders with no Gulf address take first place | **Yes, 4 of 10 each.** Tolga Ege 58% to 61%, CreativeCode 74.0% | The lowest bar of any field here, and the least sign of demand. P2 (Dubai registration) and a price in dirhams on the page. Nothing more until Planner shows a number |

---

## 8. School transport software (SafarDesk), cluster by cluster

No earlier research file. Today: 19 ordered searches, 34 seeds, 25 page reads, about 17 fact searches.

| # | Cluster | Phrases (all unmeasured; neighbour "school management software" is 1K to 10K in India) | Who ranks, and with what page | How strong | Place pages? | Where we win |
|---|---|---|---|---|---|---|
| 1 | **"School transport management system / software"** | The page's own title phrase. Also student transport management system, transport management system for schools | **19 of 20 across the two wordings are a school ERP's transport module page:** Vidyalaya, SchoolERP, EduGradUP, Renu, SkoolSync, Edunext, iGuru, Schoolyst, eSchoolERP, Edumerge, MySchoolOne, Pathshala, ShalaPro. The other one is TrackOlap, a tracking vendor. Brave's one read agrees | Weak: 0% in the top 100,000, 15% in the top 1 million | No | Against module pages of 1,000 to 1,500 words, a priced page with working screens is competitive. But the page carries "Kuwait" in its title, so it is not aimed at this Indian head (section 9.6, PS7) |
| 2 | **"School bus tracking software / app / system"** | Suggested with india, for parents, kerala government, price | Tracking vendors: TrackSchoolBus, ProSchool360, GeoSafe, RADIQ, Tracko, Navionyx, Trackster, Alphatech; one list (Inkwelly) | Weak | No | Not ours. SafarDesk tracks from the driver's phone as an extra; these sell GPS devices and parent apps. Do not chase |
| 3 | **Features** | school bus fee management software · school bus routing software · school bus attendance app · school bus fleet management software | Fee management: 9 of 10 are school ERP transport pages (MasterSoft, EduGradUP, Edumerge, Pathshala, EdPayU, ShalaPro, Inkwelly, Renu, ESMS) | Weak | No | Fees, outstanding dues, payroll, fuel and maintenance are SafarDesk's core. "school bus fee management software" is the feature closest to it |
| 4 | **Price** | school bus tracking software price in india · school bus gps tracking system price (suggested, also by Tamil Nadu town) | TrackSchoolBus's pricing page (no figure in its text), a comparison page, DVM Techno's cost post, TrackOlap's pricing page, TradeIndia, Capterra | Mixed | No | A cost post in rupees and dinars. Figures read today: ProSchool360 says ₹1,000 a month for its software with unlimited students, a GPS device ₹4,000 to ₹8,000 a bus once, a SIM ₹150 to ₹300 a bus a month; Inkwelly says ₹100 to ₹300 a bus a month for SIM and platform; Big Yellow Bus (UAE) shows USD 35 and USD 75 a month. SafarDesk: INR 2,50,000 once, then INR 2,000 to 4,000 a month |
| 5 | **Custom build** | school bus tracking app development (company). Google completes with "github" and "project" | Cost guides and builders: Dev Technosys, IT Craft, AllRide Apps; a statement of work on Scribd; a Freelancer job; Medium posts | 70% in the top 1 million (hosts like Medium, Scribd) | No | Students and builders, few buyers. The page |
| 6 | **Best** | best school bus tracking app / system in india | List sites: Worldmetrics twice, Zipdo twice, Gitnux twice, WifiTalents; Inkwelly's India list | Strong | No | Not as a list |
| 7 | **Kerala and India** | school bus tracking app kerala (government) | 8 vendor home pages (Waypoint "for Kerala schools", Trackabus, MySmartBus, SkoolWay, BusMitra, BusTrak), the Motor Vehicles Department's Vidhya Vahan guide and its app | Small | 0 of 10 | Kerala's own free app already gives parents tracking (Onmanorama, 10 Dec 2022; Kerala Kaumudi reports the department asking for it at fitness tests) **[search extract]**. So tracking is not the gap in Kerala. Fees, drivers, fuel and accounts are |
| 8 | **Kuwait** | Suggestions: only "company" and junk ("kuwait airways") | "school transport management system kuwait": CentrixPlus (Odoo school system, Kuwait), Schoolyn (a Kuwait school platform, 173 words on its transport page), Autotek, Exploracion's two template pages, myschool-system, Vidyalaya's Kuwait page, VedMint's template (KWD 4,723, 7,871 and 17,316). "school bus tracking software kuwait": QcoTrack's Kuwait post first, then global tracking vendors, and TrackSchoolBus's page for transport providers tenth | Very weak | **Yes, 5 of 10**, thin | **SafarDesk's page is the only one written for a Kuwait transport company, with a real scope and a price.** It was not in these results (live one day; first in the indexing queue, R11) |
| 9 | **UAE, Qatar, Saudi Arabia, Oman, Bahrain** | school bus tracking app dubai / uae and "school bus rules in uae" are suggested | UAE: local GPS firms (Asta Innosys, IOTee, Big Yellow Bus, ID Vision "RTA and ADEK compliant", VZone, GoFleet). Qatar: 7 local GPS firms' pages. Saudi Arabia, Oman, Bahrain: vendor product pages and homes | Small local firms | Qatar 7, Dubai 4 | Not ours: these countries run official parent apps (Abu Dhabi's Salama, Dubai Taxi's school bus app, Qatar's Karwa tracking, Oman's Darb Al Salama) **[search extract]**, and local hardware firms hold the rest |
| 10 | **The transport company's side** | school bus operator software · school transport company software · school transportation provider software · staff transport management software (none suggested, none measured) | Almost nobody: TrackSchoolBus's "School Transportation Provider Software" (1,838 words) and Swvl, which is itself an operator | | | **The open field.** Demand is unproven, so measure it (section 10, set T6) before building on it |

Facts for later use, all **[search extract]** unless a page is named: the Central Board of Secondary Education made GPS compulsory on school buses in 2014 and revised its guidelines in 2017 (Deccan Chronicle); AIS-140 tracking devices are mandatory on new commercial vehicles (Fleetx, May 2026); Dubai made electronic tracking on school buses mandatory "from April 1" of an earlier year (Swvl's blog, a vendor source); Kuwait "has no published national code governing private school transport" (Swvl's Kuwait checklist, a vendor source: verify); Kuwait's Ministry of Education buses got GPS through KEMS Zajil Telecom; a Kuwait student transport app firm for sale said it charges KWD 1 a student a month (a SMERGERS listing). None of these goes on a page before it is read at a primary source.

---

## 9. What the demand says about each page the founder asked for

### 9.1 The five asks, against the evidence and the rules

| He asks for | What people search, and who ranks | What we already have | What a new page would need changed | Risk | Verdict |
|---|---|---|---|---|---|
| **1. Why our product is the best** | "best ..." is real (100 to 1K for construction in India) and is 10 of 10 lists and directories. "why ..." and "benefits of ..." are informational and small | The product page's "why custom" section; decision posts DN7 and CN7; the Kerala page's choosing FAQ as a pattern | A self-ranked "best" list or "best" in a title or H1 breaks `SEO-PRACTICES` section 2.5 and section 12 ("self-ranked #1 lists") and the lint | High for a list: an unbuilt product with no users ranking itself first is the pattern that lost six SaaS sites 29% to 49% of visibility in Jan 2026 | **No new page, no rule change.** Each product page gets a choosing section ("How do you choose a construction ERP?") and each product gets one decision post. "Best" stays out of titles and H1s; body copy argues the case with reasons, prices and screens |
| **2. Features** | Features are their own searches, and dedicated feature pages win them (33 of 70 for construction; 9 of 10 for "ra bill software"; 9 of 10 for "school bus fee management software") | Each feature is a heading on the product page, with a sample screen in the viewer; some have a post (CN5 for RA bills) | "No feature sub-pages of the proposal" (dental plan section 7.7; construction and pets `seo.md` never lists) | Medium: thin pages, two of our URLs answering one search, more URLs while about 29% are indexed | **Yes, on a gate (9.3).** At most 3 per product, only for a feature with a measured phrase and its own screen. This is the one rule I would change |
| **3. Why Marketlube is the right partner for a custom build** | "custom erp software" 100 to 1K (India); "custom construction software development" suggested; results are builders' industry pages. "custom ... in <city>" has no data anywhere | The product page is the custom-build offer; `/services/erp-development` and `/services/custom-software-development` own the hire searches; the `/proposals` hub opens when it lists 3 | A hire page per industry ("custom construction ERP development company") is an industry-by-product page, which the IT plan lists under "never as pages" (its example: "ERP for trading"), and `SEO-PRACTICES` section 2.3 asks for 3 real proofs. In construction, dental, pet or transport software we have none | High for a new page (no proof, and it splits "custom construction erp" with the product page) | **No new page per industry.** Three moves inside the rules: a "Why Marketlube builds it" block on each product page (who builds, how, what you own, the proof we may name); "custom" named in that page's headings; and the hub, which opens by itself with four proposals, written as the partner page for all of them |
| **4. Pricing** | "price in india", "price list", "cost" are suggested for all four; cost guides and pricing pages take 5 of 10 places for construction in India | The price block on each page, `/pricing`, cost posts DN8, CN1, CN10, P4 | Nothing | Low | **Covered, with two gaps to fill:** a cost post for SafarDesk (rupees and dinars), and P4 widened from grooming to the vet clinic. No per-product or per-country price page: the cost post is the right home for dated third-party prices |
| **5a. Pages per product** | Yes: the heads | The four proposal pages | Nothing | Low | **Done** |
| **5b. Pages per industry** | For these products the industry is the product. What does differ is the **segment**: groomer, boarder, pet shop and vet are four searches with four results pages; interior fit-out firms and contractors less so | Headings on the product page | "No wording variants as pages" and "a proposal never gets a page per wording" (`SEO-KEYWORDS` section 3 note, on the branches) | Medium | **Tailora only, on a gate (9.3):** up to 3 segment pages. For Lintora, Odanta and SafarDesk the segments stay as headings |
| **5c. Pages per city or country** | Small or no demand (section 1, 2); template copies rank on Bing and DuckDuckGo (section 4); Google unknown | A country table on each page; country guides (DN1 to DN4, DN6; CN2 to CN4, CN6; P1, P2); SafarDesk's Kuwait page | City pages: `SEO-PRACTICES` principle 2, sections 2.4 and 12, the 12-page cap, `SEO-KEYWORDS` rule 4 for Dubai, dental C11 and its twins, and the founder's own words of 8 Oct ("Near-duplicate city pages can be treated by Google as doorway pages and hurt the site") | High for city pages; low for guides | **Countries: yes, as the guides we have. Cities: no,** with one honest route to a place page (9.2, item 6) |

### 9.2 The strongest set that Google can trust (the recommended default)

Per product, in the order it earns:

1. **The product page** (exists). Add the choosing section, the "Why Marketlube builds it" block, and "in Calicut, Kerala" in the opening lines (we say where we are; it costs no URL).
2. **One decision post** ("custom or a monthly plan"): DN7 and CN7 exist. Tailora and SafarDesk need one each. SafarDesk's is "a school ERP module, a tracking app, or your own system".
3. **One cost post for India, one for the Gulf where the product sells there:** DN8; CN1 and CN10; P4 widened; SafarDesk new.
4. **Country guides, each with at least 5 facts of its own:** as planned. They are our place pages, and section 4.4 shows this kind already ranks first in thin fields. Each may carry the product phrase and the place in its title, as DN1, DN2 and CN3 do.
5. **Feature pages, gated** (new; 9.3).
6. **A place in a proposal's address only when the proposal was written for a real buyer there.** SafarDesk is the model: a real company's needs, its fleet size, its currency, its timeline, the buyer never named. The proposals plan of 10 Oct already says this is how the library compounds. Each new real proposal (a clinic in Doha, a builder in Kochi) may publish as its own page, checked by the proposal-family lint (at most 20% shared text, 5 facts of its own). This gives the founder place pages that are true, one at a time.
7. **The proposals hub** as the "why Marketlube for custom business software" page: four ready designs, each with screens and a price. It opens at 3 proposals by the existing gate.

Never, on the evidence here: a page per city (Kochi and Calicut have no suggestions, no measured demand, and no rule that differs from the rest of Kerala); a product page per country beside its guide (two URLs for one search); a self-ranked list; ratings or product markup.

**New URLs this adds beyond what is already staged:** 2 decision posts, 1 or 2 cost posts, 1 or 2 SafarDesk guides, the hub; later, on the gates, up to 12 feature pages and 3 segment pages.

### 9.3 The gates for the two new page types

A feature page (any product) or a segment page (Tailora) opens only when all of these hold:

1. **Measured:** Keyword Planner shows its main phrase at 100 to 1K or more in India, or 10 to 100 with a top bid of ₹200 or more.
2. **The results fit:** a Google read shows at least 5 of the first 10 results are vendors' pages for that feature or segment. If they are templates and how-to posts ("ra bill format"), it is a post, not a page.
3. **Its own substance:** its own working sample screen, at least 700 words that are not on the parent, at least 5 facts no sibling carries, at most 20% shared text with the parent and siblings (the lints we have), the price line ("included in the core" or its add-on price from `prices.ts`), and the honesty line.
4. **The parent first:** the product page is indexed and shows 20 or more impressions in 28 days (the IT plan's own rule for a child page). And either 80% of our URLs are indexed, or the founder waives that line for the page (PS2).
5. **A cap and an exit:** 3 per product in the first 90 days; a page with fewer than 20 impressions in 28 days, 90 days after indexing, merges back with a 301 (the ERP page's exit test).
6. **Never by place.**

Candidates to measure (section 10 carries their phrases):

| Product | Candidates |
|---|---|
| Lintora | contractor billing and RA bills ("ra bill software", "contractor billing software"; the post CN5 keeps "ra bill format") · BOQ and estimating ("boq software") · labour attendance and payroll ("labour management software for construction") |
| Odanta | billing with part payments ("dental billing software") · appointments and reminders ("dental appointment software") · stock ("dental inventory management software") |
| Tailora (segments) | vet clinic ("vet clinic software india") · grooming salon ("pet grooming software india") · pet shop ("pet shop billing software") or boarding ("kennel management software india") |
| SafarDesk | fees and dues ("school bus fee management software") · the driver's app ("school bus attendance app") · for transport companies ("school transport company software") |

### 9.4 Three choices

| | **A. The earned set (default)** | **B. A, plus priced country pages** | **C. The city matrix** |
|---|---|---|---|
| What | Section 9.2 and 9.3 | Each product's strongest country guides become selling pages under the product ("Construction ERP software in the UAE", price first, rules below), and the guide retires so one search has one URL. About 3 a product: 12 pages | A page per product per city and country (Kochi, Calicut, Dubai, Abu Dhabi, Riyadh, Doha, Kuwait City, Muscat, Manama and more): 40 or more pages |
| Rules to change | "No feature sub-pages" becomes the gate in 9.3. "No page per wording" gains the Tailora segment gate. The proposals note is clarified: a place in a proposal's address only for a real buyer there. And one reading to settle: a feature page is a selling page, so by `SEO-PRACTICES` section 4 it waits for 80% of our URLs to be indexed unless the founder waives the line for it, as D67 did for the ERP page | All of A, plus: dental C11 and its twins ("no product page for any place, ever"); `SEO-KEYWORDS` rule 4 for the UAE; `SEO-PRACTICES` section 2.4's "3 local projects" replaced by a "country pack" test; the cap of 12; the 80% indexed line for money pages | All of B, plus: `SEO-PRACTICES` principle 2 and section 12 ("doorway pages" on the never list), and the founder's own instruction of 8 Oct 2026 |
| What it gains | Feature and price searches, which is where the unmeasured demand most likely is; honest place cover | A page whose wording matches "construction erp software uae" more closely than a guide's. The guides already carry the place and product in their titles, so the gain is small | Bing and DuckDuckGo place results, where copies rank today. On Google: unknown |
| What it risks | Low. Feature pages can thin out; the gate and the exit test limit that | Medium. Twelve parallel pages for places where nobody runs the product; a `.in` site carries an India signal in the Gulf; every one needs a waiver of the indexing line | High. It is Google's own doorway example; our Kochi page would say nothing Calicut's does not; it would add 40 or more selling pages while about 29% of our URLs are indexed (34 of 118 on the 4 Oct data, R11), so the copies would compete with the pages that matter for Google's attention |
| Evidence for | Sections 3 and 4.4 | Section 4.1 (place wording ranks) | Section 4.1 and 4.2 |
| Evidence against | None found | Sections 1 and 2 (little demand); section 4.4 (guides already rank) | Sections 1, 2, 4.2, 4.5 |

**My recommendation is A.** It gives him four of his five asks as real pages or sections (why, features, partner, price), product pages, country cover through guides, and a true route to place pages through real proposals. B is defensible later for one country at a time, when Search Console shows a guide earning 20 or more impressions in 28 days on commercial wordings and Google has been read. C is the one I would not do.

### 9.5 What would change this advice

- **The Google read (section 11) shows template city pages in Google's first five** for "construction erp software kochi" or "dental software dubai". Then the cost of having no place page is real, and B is worth one test page in one country.
- **Keyword Planner shows a place phrase at 100 to 1K** (Kuwait for school transport, Dubai for construction). Then that place earns a guide of its own first, and B second.
- **Our indexed share passes 70%.** Then new page types cost less.
- **A customer goes live.** Then a case study and a real place page follow, and directories open.

### 9.6 Decisions for the founder (each default runs unless he says otherwise)

| ID | Question | Default |
|---|---|---|
| PS1 | Which choice: A, B or C? | **A** |
| PS2 | Allow up to 3 feature pages per product on the gate in 9.3, changing "no feature sub-pages", and waive the 80% indexed line for the first one per product? | **Yes**, after the Planner run and once the parent page is indexed |
| PS3 | Allow up to 3 Tailora segment pages (vet clinic, grooming, pet shop or boarding) on the same gate? | **Yes**, same conditions |
| PS4 | A place in a proposal's address only when it was written for a real buyer there, never named? | **Yes** (SafarDesk's pattern, made a written rule) |
| PS5 | Answer "best" with a choosing section and a decision post, never a list or a title? | **Yes** (the rule as it stands) |
| PS6 | The `/proposals` hub written as the "why Marketlube builds it" page when it opens? | **Yes** |
| PS7 | SafarDesk: keep the Kuwait proposal as it is, and add an open, place-free page for the product ("school transport management system", or the transport company wording if set T6 measures) only after the Planner run? | **Yes, wait for the run.** Today the page's title carries "Kuwait" and "Proposal", so it cannot rank for the Indian head, and that head is unmeasured |
| PS8 | Run the two Cowork reads (sections 10 and 11) before any new page type is built? | **Yes** |

---

## 10. Keyword Planner prompt for Cowork (ready to paste)

Format and settings follow `docs/prompts/cowork-keyword-planner-dental-2026-10-11.md`. It covers 287 phrases: construction 112, pet care 77, school transport 84, a dental top-up of 8 and 6 hire-side phrases. Sets are by page type: heads, features, price, custom build, best and comparisons, places. Two notes for whoever files it: "erp for construction company" is in on purpose as a control (10 to 100 in India on 8 Oct), and the dental list of 98 is a separate run that the repo does not yet show a result for.

```
You are working in Althameem's signed-in Chrome for Marketlube (https://marketlube.in), a growth partner in Calicut (Kozhikode), Kerala. Job: Google Keyword Planner volumes for 287 software phrases (construction ERP, pet care and veterinary software, school transport software, a few dental and hire-side phrases) in seven locations, with exactly the settings of the 8 and 9 Oct IT runs, and report back. Read-only research for the open proposals Lintora, Tailora, SafarDesk and Odanta and their posts.

ACCOUNT: the same one as the IT runs: Google account 123althuy@gmail.com, Google Ads account "Marketlube | Digital Solutions" (ID 319-927-7100).

RULES (follow strictly)
- Read-only. Do NOT create, edit, pause or enable any campaign, ad, budget, conversion, audience or setting. Don't save a plan.
- Do NOT enter or change billing or payment details, accept new terms, or start any paid plan. If Keyword Planner asks you to create a campaign, switch modes or add billing: STOP and tell me.
- If a page asks for a password or a 2-step code, stop and ask Althameem.
- Never click phone, email or WhatsApp links.

STEPS
1. Keyword Planner > "Get search volume and forecasts". Paste ALL 287 phrases below in one go (leave out the "SET" header lines), click "Get started". If Keyword Planner merges near-twins (it did 16 in the 8 Oct run), note which and run them on their own afterwards, as before; if it merges nothing, say so. Ten phrases are in Arabic: keep them; if Keyword Planner rejects or changes any, note it.
2. Historical metrics, Google only (not search partners), all languages, the last 12 months available (on 8 and 9 Oct that was September 2025 to August 2026; write down the exact range you get). Download the .csv once per location, each run with only the location named: RUN 1 India · RUN 2 Kerala, India (the state) · RUN 3 United Arab Emirates · RUN 4 Qatar · RUN 5 Saudi Arabia · RUN 6 Oman and Bahrain together · RUN 7 Kuwait alone. Write down each file name and its run. (Kuwait is on its own this time because SafarDesk's buyer is there.)
3. OPTIONAL, only if runs 1 to 7 went smoothly: "Discover new keywords", same date range, once for India and once for United Arab Emirates, with these seeds, one set at a time: (a) "construction erp software", "contractor billing software"; (b) "veterinary software", "pet grooming software"; (c) "school bus tracking software", "school transport management system". Then set (c) once more for Kuwait. Download each.

THE PHRASES (287)
SET C1 (construction: product heads)
construction erp software
construction erp
erp for construction company
erp software for construction company
erp for contractors
erp software for builders
construction management software
construction management software india
construction project management software
construction software
construction software india
civil contractor software
building contractor software
real estate erp software
interior design project management software
fit out erp software
SET C2 (construction: features)
contractor billing software
construction billing software
ra bill software
ra bill format
running account bill format
boq software
bill of quantities software
construction estimating software
daily progress report app
dpr format for construction
site diary app
labour management software for construction
labour attendance app for construction
subcontractor billing software
subcontractor management software
construction accounting software
construction accounting software india
construction procurement software
material management software for construction
construction equipment management software
construction payroll software
construction client portal
construction crm
construction crm software
SET C3 (construction: price and cost)
construction erp software price
construction erp software price in india
construction erp software price list
construction erp software cost
construction erp cost
construction management software price
construction software price in india
contractor billing software price
SET C4 (construction: custom build and partner)
custom construction erp
custom construction software
custom construction software development
construction software development company
construction erp software development
construction erp development company
construction app development company
customized construction erp software
SET C5 (construction: best, lists, comparisons, why)
best construction erp software in india
best construction erp software
best erp for construction company
best construction management software india
top 10 construction erp software in india
construction erp vs construction management software
procore alternatives india
tally for construction company
construction erp features
construction erp modules
benefits of construction erp
SET C6 (construction: Kerala, and Indian cities as a control)
construction erp software kerala
construction erp kerala
construction management software kerala
construction software kerala
construction erp software kochi
construction erp software in cochin
construction erp software calicut
construction erp software kozhikode
construction erp software in chennai
construction erp software in coimbatore
construction erp software in pune
construction erp software in bangalore
construction erp software in mumbai
SET C7 (construction: the Gulf)
construction erp software dubai
construction erp software in dubai
construction erp software uae
construction erp uae
best construction erp in uae
construction management software dubai
construction software uae
erp for contracting companies in uae
contracting erp software uae
construction accounting software uae
construction erp saudi arabia
construction erp software saudi arabia
construction erp software riyadh
erp for construction companies in saudi arabia
construction erp qatar
construction erp software qatar
construction erp kuwait
construction erp software kuwait
construction erp oman
construction erp software oman
construction erp bahrain
construction erp software bahrain
SET C8 (construction: Arabic)
برنامج مقاولات
برنامج ادارة المقاولات
برنامج محاسبة مقاولات
برنامج مستخلصات
SET C9 (construction: post topics)
construction cess kerala
k rera quarterly progress report
retention money in construction
wage protection system qatar
kuwait wage protection system
construction site camera
SET P1 (pet care: product heads)
pet care management software
pet care software
pet business software
pet management software
veterinary software
veterinary practice management software
veterinary clinic software
veterinary clinic management software
vet clinic software
vet software
pet clinic software
pet clinic management software
veterinary hospital management software
veterinary software india
vet clinic software india
SET P2 (pet care: features and segments)
pet grooming software
dog grooming software
grooming salon software
pet grooming software india
pet boarding software
dog boarding software
kennel software
kennel management software
dog daycare software
pet hotel software
pet shop software
pet shop billing software
pet shop management software
pet store pos
pet vaccine reminder
veterinary emr software
veterinary billing software
veterinary appointment software
pet erp
SET P3 (pet care: price and cost)
veterinary software price
veterinary software price in india
veterinary software pricing
veterinary software cost
pet grooming software price
pet shop billing software price
SET P4 (pet care: custom build and partner)
custom veterinary software
custom veterinary software development
veterinary software development
veterinary software development company
veterinary app development
pet care app development
pet care app development company
SET P5 (pet care: best, lists, comparisons, why)
best veterinary software
best veterinary software in india
best veterinary practice management software
best pet grooming software
veterinary software features
veterinary software comparison
what software do veterinarians use
SET P6 (pet care: places)
veterinary software kerala
vet clinic software kerala
veterinary software kochi
pet clinic software kochi
veterinary software dubai
veterinary software uae
veterinary clinic software dubai
veterinary clinic software uae
pet grooming software dubai
pet shop pos dubai
veterinary software saudi arabia
veterinary software riyadh
veterinary software qatar
veterinary software kuwait
veterinary software oman
veterinary software bahrain
SET P7 (pet care: Arabic)
برنامج عيادة بيطرية
برنامج ادارة عيادة بيطرية
SET P8 (pet care: post topics)
dog vaccination schedule india
dog licence kerala
pet registration dubai
dubai municipality pet registration
pet shop rules 2018
SET T1 (school transport: product heads)
school transport management system
school transport management software
school transport software
school bus management software
school bus management system
school bus tracking software
school bus tracking system
school bus tracking app
student transport management system
student transportation software
school transportation software
school bus fleet management software
transport management system for schools
SET T2 (school transport: features)
school bus fee management software
school bus fee management system
school transport fee management
school bus routing software
school bus route planning software
school bus attendance app
school bus attendance system
school bus gps tracking system
school bus rfid attendance system
school bus driver app
school bus tracking app for parents
school bus maintenance software
school erp transport module
SET T3 (school transport: price and cost)
school bus tracking software price
school bus tracking software price in india
school bus gps tracking system price
school bus gps tracker price in india
school bus tracking app cost
school transport software price
SET T4 (school transport: custom build and partner)
school bus tracking app development
school bus tracking app development company
school bus app development
custom school bus tracking app
school transport app development
transport management software development
fleet management software development company
SET T5 (school transport: best, lists, comparisons)
best school bus tracking app
best school bus tracking software
best school bus tracking system in india
best school bus routing software
school bus tracking software comparison
SET T6 (school transport: the transport company's side)
school bus operator software
school transport company software
school transportation provider software
bus fleet management software
bus operator software
staff transport management software
employee transport management system
employee transportation software
SET T7 (school transport: India and Kerala)
school bus tracking software india
school bus tracking app india
school bus tracking system india
school bus tracking app kerala
school bus tracking system in kerala
vidya vahan app
student transportation software in india
SET T8 (school transport: Kuwait)
school transport management system kuwait
school bus tracking system kuwait
school bus tracking kuwait
school transport kuwait
transport management system kuwait
transport management software kuwait
fleet management system kuwait
fleet management software in kuwait
school management software kuwait
school erp kuwait
SET T9 (school transport: the rest of the Gulf)
school bus tracking app dubai
school bus tracking app uae
school bus tracking uae
school bus tracking system dubai
school bus management system dubai
school transport management system uae
school bus tracking saudi arabia
school bus tracking system saudi arabia
school bus tracking qatar
school bus tracking oman
school bus tracking bahrain
SET T10 (school transport: Arabic)
نظام تتبع الحافلات المدرسية
تتبع الحافلات المدرسية
برنامج ادارة النقل المدرسي
نظام ادارة النقل المدرسي
SET D1 (dental: a top-up to the dental list of 11 Oct)
dental software comparison
dental software for small clinic
dental clinic erp software
dental erp software
dental software company
dental software development company
multi branch dental clinic software
dental clinic software with whatsapp
SET X1 (the hire side, where not yet measured)
custom software for construction company
software development company for construction industry
healthcare software development company kerala
clinic software development company
industry specific software development
custom business software with price

REPORT BACK
1. The account used, the date range used, and that the numbers are ranges (or exact).
2. Every file name with its run.
3. Any merged, renamed or rejected phrases (the ten Arabic ones especially), and any blocker.
4. End with a section titled "PROMPT FOR CLAUDE CODE" listing the files and their runs (Claude Code reads the files from Downloads and copies them into docs/research/keyword-planner/2026-10-products/).
```

**What each set decides.**

| Sets | Decides |
|---|---|
| C1, P1, T1 | Each page's main phrase. For Tailora: whether "pet care management software" stays the slug or a vet phrase replaces it (R4's own condition). For SafarDesk: whether an open product page is worth building (PS7) |
| C2, P2, T2 | Which features or segments pass gate 1 in section 9.3. A feature with no data stays a heading |
| C3, P3, T3 | The cost posts' main phrases, and whether SafarDesk gets one |
| C4, P4, T4, X1 | Whether "custom" wording has any demand by industry. If it shows no data, as it did for "custom erp development in <city>", the partner case stays a section and the hub |
| C5, P5, T5 | How big the "best" searches are, so we know what the choosing sections are worth. Never for our titles |
| C6 | Whether any Kerala city has demand. The five other Indian cities are a control: if Chennai and Pune show 10 to 100 or more and Kochi shows no data, the city question is closed |
| C7, P6, T8, T9 | Which countries earn a guide of their own, which fold into a shared post, and whether choice B is ever worth a test |
| T6 | Whether anyone searches from the transport company's side. This is the open field in section 8; if it shows no data, SafarDesk leads with fees and operations wording instead |
| C8, P7, T10 | Whether Arabic is worth a native writer |
| C9, P8 | The planned posts' targets |
| D1 | Small gaps in the dental list of 11 Oct (comparison, small clinic, ERP wording, the hire side) |

---

## 11. Also wanted: a Google read (the second Cowork run)

Format as `docs/prompts/cowork-google-dental-signed-out-2026-10-11.md`: signed out from Kozhikode for India, Ad Preview and Diagnosis for the Gulf, about one search a minute, stop at the first captcha. For every search record the first 10 results with their page type, the map pack, AI Overview sources, ads, and the first four "People also ask" questions.

| Part | Searches |
|---|---|
| Kozhikode, signed out (16) | construction erp software · construction erp software price in india · ra bill software · contractor billing software · custom construction erp · **construction erp software kochi** · **construction software calicut** · construction erp software kerala · veterinary software india · pet grooming software india · pet shop billing software · **vet clinic software kerala** · school transport management system · school bus fee management software · school bus tracking software price in india · school bus tracking app kerala |
| Dubai, Ad Preview (5) | **construction erp software dubai** · construction erp uae · veterinary software dubai · school bus tracking app dubai · dental software dubai (if the dental read has not run) |
| Kuwait City, Ad Preview (3) | **school transport management system kuwait** · construction erp kuwait · school bus tracking kuwait |

Track these domains' positions: innitisoftware.com, xrsoftwares.com, biddaro.com, acubeinnovations.com, midassys.com, sitesetu.app, codingclave.com, tolgaege.com, vedmint.com, exploracionsystems.com, vetmonk.com, qcotrack.com, marketlube.in.

What it decides: whether Google ranks the template copies (the bold searches), so how much choice A gives up by having no city pages; whether guides rank on Google where they rank on DuckDuckGo; the "People also ask" questions for each page's choosing section; and gate 2 in section 9.3.

---

## 12. Corrections to our earlier research

| Earlier file said | What today's reads show | What to change |
|---|---|---|
| Construction `seo.md`, brief item 3: Kerala, Kochi and Calicut are "almost empty", and "No page seen names the 1% workers' cess, K-RERA progress reports, guest worker registration or the monsoon" | The Kerala results are full: 8 of 10 place pages for Kochi, Acube first for Calicut. And **SiteSetu published "Construction Project Management Software in Kerala: The 2026 Guide for Contractors and Builders" on 19 Aug 2026**: 3,700 words naming K-SMART self-certified permits, the welfare cess, K-RERA, the 2025 building rule amendments, Kerala wage rates (a mason about ₹1,013 a day, Labour Bureau, Feb 2025), a State Planning Board-backed estimate of about 31 lakh guest workers, NRI clients, two monsoons, and local vendors' price bands | CN2 is second to this ground, not first. It must carry what SiteSetu's does not: the Kerala High Court's Aug 2026 ruling on the cess base, the ₹50 lakh own-house line under the Code on Social Security, the Athidhi and unified portal detail, and our Calicut office. Re-read SiteSetu's guide before CN2 is released, and write CN2 from our own sources, never from it |
| Same file, brief item 4: "Kuwait, Oman and Bahrain: no construction software vendor page seen at all" | Kuwait: 8 of 10 results are vendors' Kuwait pages (Q8Coders, Mrfqy, Focus Softnet, ePROMIS, VedMint, Ultra Systems, Managely, MS Kuwait). Oman: 6 (BinaFlo, OmanERP, ePROMIS, Tactive, Takween, MidasSys). Bahrain: 7 | CN6 and CN10 are entering fields with local vendors, though thin ones. No change to the plan |
| Same file, gap 11: India prices are "scattered and conflicting" | Dedicated cost guides exist: Wizix (30 Jul 2026), Aasaan (figures checked July 2026), Elitemindz, Concord ERP, and NYGGS's pricing page | CN1 needs the five-year sum and vendor-page sourcing to stand out; take Aasaan's table as a lead to each vendor's own page, never as a source |
| Same file, section 1.2 row 6: nothing joins the RA bill, retention and the tax point | Eight vendors have a dedicated RA bill page | The gap is depth, not existence. Section 9.3's first Lintora candidate |
| Pets `seo.md`: no Kochi or Calicut vendor seen; Gulf has "one regional vendor and global directories" | XR Softwares has Kochi and Kozhikode veterinary pages (90.0% the same). In the Gulf, builders' templates (Tolga Ege, CreativeCode, SISGAIN) and two local products (vetPMS in the UAE, VetFlow in Saudi Arabia) rank | No change to the plan; note the two local products in P2 |

---

## 13. What I could not verify

| Item | Status | Default until answered |
|---|---|---|
| Google's order for any search here | Not read. Everything is DuckDuckGo (Bing's index), plus two Brave reads | Section 11's run before any title is locked or any new page type is built |
| Volumes for dental, pet and school transport phrases, and for construction features, prices and cities | Not measured | Section 10's run |
| Gulf suggestions | Read from an Indian connection; the dental run found the country setting changes nothing | Treat Gulf wordings as untested until Planner |
| Whether Google has indexed SafarDesk's page | Not checked (Search Console is the founder's) | It was absent from all 19 school transport searches, one day after launch |
| Link strength of any ranking page | No link data read | Tranco rank, page length and price as a proxy |
| Page types | Labelled by rules, spot-checked | Approximate counts |
| Prices quoted from vendor pages | Read once today on the vendor's own page, except Aasaan's figures for Onsite and StrategicERP (Aasaan's page, "checked in July 2026") and the WebSearch extracts named as such | Re-read on each vendor's own page on the day a post prints them |
| School transport rules in India, Kuwait and the UAE | Search extracts and vendor blogs | Read the primary source before any page prints one |
| The 38 searches from the shared folder | Run by the sister researcher at 19:20 to 19:28 IST; I parsed the saved pages but did not run them | Counted as read, with that note |
| TrackSchoolBus's and TrackOlap's prices | Their pricing pages showed no figure in the text I could read | Not quoted |
| Acube's "100+ ERP projects" and "31 case studies" | Its own page's words | Named as its claim only |

---

## 14. Sources

**In the repo (read 11 Oct 2026).**
- **R1** Keyword Planner IT round 1, run 8 Oct 2026: `docs/research/keyword-planner/2026-10-09-it/` (`volumes-708.csv`, `discover-ideas.csv`, `README.md`).
- **R2** Keyword Planner IT round 2, run 9 Oct 2026: `docs/research/keyword-planner/2026-10-09-it-round2/volumes-round2.csv`.
- **R3** Construction: `.claude/worktrees/lintora/docs/research/construction-2026-10-11/seo.md` and `plan.md`.
- **R4** Pets: `.claude/worktrees/lintora/docs/research/pets-2026-10-11/seo.md`.
- **R5** Dental: `docs/research/dental-2026-10-11/seo.md`.
- **R6** Dental plan: `docs/research/dental-2026-10-11/plan.md`, sections 5.1, 7.1, 7.4, 7.7, 7.8 and 11 (C11).
- **R7** `docs/SEO-PRACTICES.md` (principles 1, 2 and 5; sections 2.2 to 2.5, 4 and 12). **R8** `docs/SEO-KEYWORDS.md` (section 0 rules 4 and 7; sections 1.5, 1.6 and 3), and the proposals note in section 3 on the dental and lintora branches. **R9** `docs/research/it-services-2026-10-09/plan.md`, section 2b. **R10** `docs/research/proposals-2026-10-10/plan.md`. **R11** `docs/TASKS.md` (indexing: 34 of 118 known URLs on the 4 Oct data; the founder's 11 Oct "publish when ready"; G32).

**This run (all 11 Oct 2026, IST; raw files in `demand-work/raw/`).**
- **W1** Google autocomplete, `suggestqueries.google.com`, 19:17:42 to 19:24:05: `suggest-in.tsv`.
- **W2** DuckDuckGo html: my 44 searches (19:24 to 19:35) in `ddg/`, the sister researcher's 38 in `ddg-shared/`; combined and typed in `all-serp-typed.tsv`.
- **W3** Brave Search, two reads: `serp.tsv`.
- **W4** Pages: `pages/` (six folders with their fetch logs).
- **W5** Tranco list 8PXYV, https://tranco-list.eu/ , built 10 Oct 2026: `tranco/top-1m.csv`.
- **W6** Sitemaps of Codingclave, PatientBridge360 and Sendan, saved by the sister researcher in the shared `raw/sitemaps/` at 19:21 to 19:22; counts are mine.

**Google and trade press (read 11 Oct 2026).**
- Google Search Central, "Spam policies for Google web search", doorway abuse and scaled content abuse, last updated 28 Aug 2026: https://developers.google.com/search/docs/essentials/spam-policies
- Google Search Central, "Creating helpful, reliable, people-first content", last updated 5 Oct 2026: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Search Engine Journal, Lily Ray, "Is Google Finally Cracking Down On Self-Promotional Listicles?", 5 Feb 2026: https://www.searchenginejournal.com/is-google-finally-cracking-down-on-self-promotional-listicles/566529/ (six sites, 29% to 49% drops from mid to late January 2026; the article says listicles were one factor among several)

**Ranking pages quoted for a figure or a fact (each read once, 11 Oct 2026).**
- SiteSetu, Kerala guide (19 Aug 2026): https://sitesetu.app/blog/construction-project-management-software-kerala
- Acube: https://acubeinnovations.com/service-areas/software-company-in-kerala/construction-erp-software-in-kozhikode/ and its Ernakulam twin
- Inniti: https://www.innitisoftware.com/erp-software-company-in-cochin · XR Softwares: https://xrsoftwares.com/construction-erp-software-kochi.php and https://xrsoftwares.com/veterinary-clinic-software-kochi.php · Biddaro: https://www.biddaro.com/erp/india/kochi · MidasSys: https://www.midassys.com/products/construction-management-software-kerala/ · CloudHouse: https://cloudhousetechnologies.com/services/erp-development-kerala
- Archdesk: https://archdesk.com/en-sa/solutions/erp and https://archdesk.com/en-ae/solutions/erp · Ultra Systems (Kuwait): https://ultrasystemsq8.com/erp/construction-kuwait · VedMint: https://www.vedmint.com/services/construction-erp-company-in-kuwait and https://www.vedmint.com/industries/transportation/school-erp-in-kuwait
- Cost pages: Wizix https://wizix.in/blog/construction-erp-software-price-india/ · Aasaan https://aasaan.co/construction-erp-pricing-in-india-for-builders-2026 · NYGGS https://nyggs.com/erp-software-pricing
- Pet care: Tolga Ege https://tolgaege.com/en/dubai/veterinary-software · CreativeCode https://creativecode.com.tr/en/dubai/veterinary-software · SISGAIN https://sisgain.ae/veterinary-app-software-development-in-uae · Vetmonk https://vetmonk.com/blog/veterinary-software-tamil-nadu-kerala-pondicherry · Petpriy https://petpriy.com/ · PetBoard https://www.petboard.in/
- School transport: ProSchool360 https://proschool360.com/gps-school-bus-tracking-software · Inkwelly https://inkwelly.com/en/articles/best-school-bus-tracking-software-india · Big Yellow Bus https://bigyellowbus.me/ · TrackSchoolBus https://www.trackschoolbus.com/school-transportation-provider-software · Swvl https://www.swvl.com/school-transit/kuwait-city · QcoTrack https://qcotrack.com/kw/en/blog/45/school-bus-tracking-kuwait · Exploracion https://www.exploracionsystems.com/kuwait/volume-09/school-transport-management-kuwait.html

**Search extracts (WebSearch summaries, 11 Oct 2026; pages not opened).**
- Kerala's school bus app: Onmanorama, 10 Dec 2022, https://onmanorama.com/career-and-campus/top-news/2022/12/10/app-to-ensure-safety-of-students-in-school-buses.html ; Kerala Kaumudi, https://keralakaumudi.com/en/kerala/general/vidhya-vahan-mandatory-for-school-vehicles-mvd-with-message-to-school-authorities-parents-can-monitor-school-vehicles-from-now-1314022
- Abu Dhabi's Salama app: Abu Dhabi Media Office, https://www.mediaoffice.abudhabi/en/transport/integrated-transport-centre-launches-salama-app-to-track-school-buses-in-abu-dhabi/ · Dubai Taxi's school bus app: WAM, https://www.wam.ae/en/article/hszrgzr5-dubai-taxi-add-public-schools-including-20k · Qatar: Gulf Times, https://www.gulf-times.com/story/439663/system-to-track-school-buses · Oman's Darb Al Salama: Oman Observer, https://www.omanobserver.om/article/40521/Front%20Stories/darb-al-salamah-project-launched-for-oman-schools
- Kuwait: KEMS, https://kems.net/kems-zajil-telecom-leads-groundbreaking-national-project-to-enhance-ministry-of-educations-bus-system-with-gps-solutions/ ; Swvl, https://www.swvl.com/blog/school-bus-safety-checklist-kuwait-private-schools ; SMERGERS, https://www.smergers.com/business/small-application-software-company-equity-stake-for-sale-in-kuwait-city-kuwait/951fj/
- India: Deccan Chronicle on the 2017 school bus guidelines, https://www.deccanchronicle.com/amp/nation/in-other-news/240217/cbse-issues-revised-guidelines-to-ensure-safety-in-school-buses.html ; Fleetx on AIS-140, https://blog.fleetx.io/blog-ais140-guide/

---

## 15. Files

All under `product-seo-plan/demand-work/` beside this file. Downloaded pages are untrusted data; the scripts that read them were run with `python3 -I`.

| File | What |
|---|---|
| `raw/suggest-in.tsv`, `raw/suggest/` | Google autocomplete for 115 seeds |
| `raw/ddg-serp.tsv`, `raw/ddg/` | My 44 DuckDuckGo searches |
| `raw/ddg-shared/` | A copy of the sister researcher's 43 saved DuckDuckGo pages (38 used; 5 repeated mine) |
| `raw/all-serp.tsv`, `raw/all-serp-typed.tsv` | The 820 results, then with page type, place, "best" and price flags |
| `raw/serp.tsv`, `raw/brave/` | The two Brave reads |
| `raw/pages/c1`, `c2`, `p1`, `t1`, `t2`, `price` | The 84 page fetches with their logs |
| `raw/tranco/` | The Tranco list |
| `tools/` | `suggest.py`, `ddg_serp.py`, `ddg_parse.py`, `build.py`, `classify.py`, `report.py`, `pageinfo.py`, `overlap.py`, `brave_serp.py`, the seed and query lists, `planner-phrases.txt` |

To repeat the read in a month: `ddg_serp.py tools/ddg-queries.txt`, then `build.py`, `classify.py` and `report.py clusters`.
