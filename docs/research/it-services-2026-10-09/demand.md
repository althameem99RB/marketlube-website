# IT services demand: what the Keyword Planner run of 8 Oct 2026 shows

**For:** T18, the plan stage (how many pages, of which kinds, in what order). **Written:** 9 Oct 2026, 00:00 to 01:00 IST. Research only: nothing in the repo, its worktrees, the live site or any account was changed; one public page was read (xale.in/ai-telecaller, 00:18 IST).
**Inputs:** `docs/research/keyword-planner/2026-10-09-it/` (README, `volumes-708.csv`, `discover-ideas.csv`, the 21 raw exports and their location totals, Cowork's report with Trends and the Arabic run); `clusters.csv`, `inventory.md`, `keywords.md`, `proof.md` and the Bing captures (`serp-kerala.md`, `serp-uae.md`, `serp-gcc.md`) in this folder; `docs/research/it-founder-answers-2026-10-08.md` (rounds 1 and 2); SEO-KEYWORDS §0, §1.2, §1.5, §2, §3.
**Outputs:** `demand-clusters.csv` (295 rows), this file, and `keywords.md` §5.3 and §6 updated with the real ranges. Every phrase's intent is in `demand-tools/intent-708.csv` (708 rows) and every Discover pool's class in `demand-tools/intent-discover.csv` (2,414 pools, 3,291 ideas). Scripts in `demand-tools/` (`parse_raw.py`, `master.py`, `disc_master.py`, `disc_pools.py`, `build_demand.py`, `intent_rules.py`, `notes.py`, `facts.py`) rebuild everything from the inputs.

---

## 1. In one minute

1. **The money is in the UAE; the proof and the reachable pages are in Kerala.** The UAE has 23 phrases at 1K to 10K in 15 Planner pools, 10 of them hiring searches (web design and development in Dubai in five separate pools, apps in three, "software company in dubai", "it company in dubai"). The median top-of-page bid on UAE hiring phrases is **Rs 1,580**, against **Rs 113 in Kerala** and Rs 150 in India: a UAE click is worth about 14 Kerala clicks. On the value score (searches x bid x intent x proof, section 2), the UAE app and web intents score 17 to 19 times Kerala web even after a 0.25 to 0.3 proof factor. None of it is reachable from marketlube.in under our rules (KW §0 rule 4: Dubai service intents belong to `.ae`, unregistered; heads need a licensed Dubai address).
2. **Kerala has two service searches at 1K to 10K, both web:** "web design company in kerala" (one pool with "website design" and "website designing", Rs 107 to 114) and "web design company in kochi" (Rs 119). The other seven Kerala pools at 1K to 10K are products (crm software, erp software, erp system) or job seekers (it company, it companies in kochi and calicut, software company in kochi, at Rs 42 to 61 with competition 5 to 9).
3. **Kerala-named software, CRM, ERP, AI, IT support, e-commerce and UI/UX phrases are 10 to 100 or no data.** Every "crm development company in kerala", "ai development company in kerala", "custom software development company in kerala", "it support company in kerala" has no data. Kerala demand for these services exists only as bare phrases searched from Kerala, which Google localises to the searcher's city: "mobile app developers / mobile app development" 1K to 10K, "app development" 1K to 10K, "custom software development company" 100 to 1K, "ai development company" 100 to 1K, "it support" 100 to 1K (Discover).
4. **The founder's phrases, as worded, have no measurable demand, except "website development agency"** (India 1K to 10K; "website development agency in dubai" UAE 1K to 10K at Rs 1,965). "custom website development company in kerala", "custom erp development in <any place>", "ai powered crm and erp" and every "ai crm / ai erp in <place>": no data. Buyers type "web design company in kerala", "website development company in kerala", "erp software", "erp software in kerala / dubai", "ai crm" (tools) and "ai in erp" (learning) instead (section 4).
5. **Product intent dwarfs hiring intent for CRM, ERP and billing:** crm software, erp software, erp system and billing software are 10K to 100K in India and 1K to 10K in the UAE, and their results are vendors and lists. A custom-build page doesn't answer them. The founder's Odoo and Zoho angle has two measurable openings: **"odoo pricing" (UAE 1K to 10K, India 1K to 10K)** and **Zoho price searches (India 1K to 10K each; UAE 100 to 1K)**. Trends: "odoo" 70 against "erp software" 8 in the UAE, 69 against 2 in Saudi Arabia.
6. **Discover found what the list missed:** the bare and "developers / services" forms that carry the localised demand, IT support and consulting heads, app cost ("cost to develop an app", India 1K to 10K), Odoo and Zoho pricing, industry app and software builds ("healthcare app development company", India 1K to 10K at Rs 617), and partner and freelancer wordings (section 6).
7. **Arabic IT demand is Saudi:** of the Arabic run's 15,600 summed searches, Planner puts 14,565 (93%) in Saudi Arabia, 883 (6%) in the UAE and 152 (1%) in Qatar.
8. **Trends breaks the design-or-development tie toward "design"** in Kerala (web design 52, website development 15) and the UAE (web design 55, website design 56, web development 43, website development 27). Nationally Planner still has "website development company" a band above "web design company" (10K to 100K against 1K to 10K).
9. **Page count, from the data:** about **51 service-and-market page intents** and **about 24 post intents** have a 100 to 1K figure or more in their home market: roughly 75 measurable intents, not 300. Of the 51, 10 are Kerala or Calicut intents (9 owned by an indexable page today, the ERP one sharing the software pillar; the app page is noindex); 13 are UAE intents gated on `.ae`; 3 are Kochi (gated on Kochi proof); 1 is Trivandrum (no proof); 7 are national heads our rules skip; 17 are Qatar, Saudi, Oman, Bahrain and Kuwait intents with no presence (section 8).
10. **What one page ranks for:** Planner itself pools wordings (81 of the 466 India phrases sit in 34 multi-phrase pools: web and website, design and designing, company and agency); Bing shares 5 of 10 URLs between "website development company in kerala" and "web development company in kerala", and between "web design dubai" and "website design company dubai". The exception to watch: design against development shares only 0 to 1 of 10 URLs on Bing (3 to 5 of 10 domains), so firms that rank keep separate pages for the two.

---

## 2. Method: how to read the numbers

- **Ranges, not counts** (no ad spend on the account). Sums use Planner's own midpoints (10 to 100 = 50, 100 to 1K = 500, 1K to 10K = 5,000, 10K to 100K = 50,000) and carry their floors and ceilings: a CSV cell `5550 (1110-11100)` means a midpoint sum of 5,550, at least 1,110 and at most 11,100 searches a month. Sums show proportion, not traffic; many 10 to 100 phrases sit near the bottom of their band, so midpoint sums of long tails run high.
- **Pools count once.** In one location, phrases of one cluster with an identical range, competition index and both bids are one Planner pool.
- **Kerala is inside India.** Never add the two columns.
- **Localised rows (`@KL`, `@UAE`, `@QA`, `@KSA`, `@OBK`).** A bare phrase ("web design company", "mobile app developers") searched in a market is answered by that market's local results. Its volume in each location is a separate row; the India-wide figure (other Indian cities' local demand) is in the note and never counted. Kerala-located bare searches count **20%** in the value (Kozhikode and Malappuram districts hold about 21% of Kerala's people, Census 2011: the share a Calicut-localised result can reach; an assumption).
- **Which locations count in the value:** Kerala- and India-named phrases: India plus the four Gulf locations (the Gulf part is the India bridge). Gulf-named phrases: the Gulf locations only (India-located searches for "web development company in dubai" are mostly job seekers and agencies; Kerala-located 100 to 1K for it at Rs 285 says so). Topics, prices and products: India plus the Gulf.
- **value_score** = sum over pools of (midpoint x top-of-page bid, high, in Rs) x intent factor, in Rs lakh, x proof factor. Bids above Rs 5,000 are capped (Saudi app searches at Rs 11,389 to 12,649, "app developers in dubai" Rs 7,982); a pool with volume of 100 to 1K or more and no bid takes the location's median hiring bid for its service; 10 to 100 pools with no bid add nothing. It is an index for ordering work, not money.
- **Intent factors:** hire 1.0; hire-head (a bare service noun, learners and DIY mixed in) 0.4; price 0.7; product price ("zoho crm pricing") 0.3; compare 0.6; vendor (choosing a local ERP or CRM vendor) 0.3; learn 0.3; product 0.05; partner, job, brand, student, consumer 0.
- **proof_fit** (0 to 1) = how well a page we can honestly build, with proof we hold, answers the intent in that market. Web: Kerala and Calicut 1.0 (Clarix, Luxart, Yesjay, Hiline, DiYES; the Calicut gate passes), Kochi 0.5, UAE 0.3 (zajel.com, written OK not on file; Panashi may be named, its work never described), Qatar, Saudi, Oman, Bahrain, Kuwait 0.1. Apps: Kerala 0.6 (Xale's mobile app, ReelsBuddy's web app and private team app, ZAJEL's app design: describable, no screenshots or store links), UAE 0.25. Software: Kerala 0.75 (ZAJEL's customs portal, ReelsBuddy's ERP, Xale, the Branch Accounts CRM), UAE 0.3. ERP: Kerala 0.5 (ReelsBuddy's ERP and our accounting software are our own; no client ERP), UAE 0.1. CRM: Kerala 0.75, UAE 0.15. AI: Kerala 0.65 (Xale AI's telecaller, which xale.in calls "an AI voice agent built into Xale CRM"; an AI receptionist for Skymark Education and a proposal, quotation and invoice maker for ReelsBuddy, founder-reported), UAE 0.15. UI/UX: Kerala 0.75, UAE 0.35. IT support: Kerala 0.5, UAE 0.25. National heads 0.1 to 0.2 (KW §3 skips them). The full table is in `build_demand.py`.
- **Discover in the CSV:** pools found by Discover and not pooled with a 708 phrase are added to the india, kerala and uae columns and marked `[D]`; Discover's fourth location lumps Qatar, Saudi Arabia, Oman, Bahrain and Kuwait ("gcc5"), so its figure goes in the note, never in the qatar, saudi or obk columns.
- **Bing, not Google:** every result-page reading is the sibling agents' DuckDuckGo captures of 8 Oct (Bing's index; India and "Arabia, English" regions).

---

## 3. Intent: who is searching

### 3.1 The 708, by intent (466 phrases with data; pooled midpoints)

| intent | phrases | India | Kerala | UAE | Qatar | Saudi | OBK |
|---|---|---|---|---|---|---|---|
| hire | 317 | 338,520 | 41,835 | 81,230 | 13,875 | 17,550 | 14,725 |
| product | 59 | 266,600 | 20,900 | 21,800 | 3,560 | 14,005 | 8,290 |
| job | 19 | 231,600 | 23,700 | 7,200 | 1,355 | 7,205 | 2,250 |
| learn | 13 | 23,100 | 2,000 | 6,050 | 650 | 550 | 600 |
| price (and product price) | 16 | 8,450 | 800 | 1,250 | 285 | 570 | 525 |
| vendor | 37 | 6,800 | 2,750 | 4,455 | 1,200 | 1,510 | 1,195 |
| other (brand, partner, compare, hire-head) | 5 | 11,500 | 1,150 | 700 | 700 | 700 | 700 |
| **all** | **466** | **886,570** | **93,135** | **122,685** | **21,625** | **42,090** | **28,285** |

Hiring is 66% of the UAE's measured searches and 45% of Kerala's; job seekers are 25% of Kerala's (the "IT companies in Kochi and Calicut" lists) against 6% of the UAE's. India's hiring total is mostly national bare heads ("web development company" 10K to 100K) that Google localises to other cities.

### 3.2 Bids and competition as evidence (medians over phrases with a bid)

| intent | India | Kerala | UAE | Qatar | Saudi | OBK |
|---|---|---|---|---|---|---|
| hire | Rs 150 / 10 | Rs 113 / 7 | **Rs 1,580 / 32** | Rs 644 / 36 | Rs 837 / 44 | Rs 484 / 29 |
| vendor | Rs 224 / 11 | Rs 217 / 13 | Rs 1,925 / 44 | | | |
| product | Rs 212 / 25 | Rs 131 / 27 | Rs 1,233 / 55 | Rs 483 / 57 | Rs 808 / 64 | Rs 503 / 59 |
| learn | Rs 167 / 17 | Rs 168 / 20 | Rs 798 / 41 | | Rs 680 / 50 | |
| job | **Rs 53 / 5** | **Rs 48 / 5** | Rs 1,264 / 10 | | Rs 682 / 11 | |

(bid high / competition index 0 to 100). In India and Kerala, job-seeker phrases carry a third to two-fifths of the hiring bid (Rs 48 to 53 against Rs 113 to 150) and less competition: "it companies in kochi" (Kerala 1K to 10K) bids Rs 42, "web design company in kerala" (the same band) Rs 114. From the UAE the same "job" words are buyers: "software company in kerala" 10 to 100 at Rs 1,598, "software company in india" Rs 7,013 (the India bridge, section 7). Product phrases draw the most advertisers (competition 25 to 64): software vendors bid on them.

### 3.3 Discover (3,291 ideas at 100 to 1K or more somewhere, in 2,414 pools)

| class | pools | Kerala | India | UAE | gcc5 |
|---|---|---|---|---|---|
| consumer AI chat ("ai chat", "chatgpt") | 134 | 137,550 | 10,659,000 | 82,750 | 84,100 |
| brand or navigational (Odoo, Zoho, Tally, SAP, vendors) | 515 | 116,060 | 4,396,550 | 150,515 | 166,220 |
| product | 758 | 107,540 | 3,270,100 | 92,270 | 172,540 |
| hire | 440 | 36,850 | 638,500 | 41,335 | 27,740 |
| hire-head (bare service nouns) | 106 | 30,500 | 458,000 | 26,450 | 75,050 |
| learn | 189 | 27,450 | 504,000 | 19,800 | 14,805 |
| price | 83 | 6,850 | 127,000 | 11,305 | 5,155 |
| partner, DIY, student, job, compare, other | 189 | 31,805 | 597,500 | 32,250 | 42,610 |

Buyer share (hire, hire-head, price, partner) of the Discover pools: **Kerala 15%, India 6%, UAE 18%, gcc5 19%.** The classification is rule-based (`intent_rules.py`) with every hire, hire-head, price and partner pool and the 1K to 10K product pools read by hand; expect a few percent of mislabels in the product and other classes.

### 3.4 Samples checked against the saved result pages (Bing, 8 Oct)

| Search | Planner (bid, competition) | Top 10 | Read as |
|---|---|---|---|
| it company in calicut (Planner: "it companies in calicut") | Kerala 1K to 10K, Rs 50, 5 | 6 lists (5 for job seekers: salaries, freshers), 4 directories | job |
| software company in calicut | Kerala 100 to 1K, Rs 44, 5 | 5 directories, 4 job-seeker lists | job |
| crm software kerala | "crm software" Kerala 1K to 10K, Rs 142 | 9 CRM vendors and a buying guide | product |
| erp software company in kerala | India 10 to 100, Rs 411 | 7 ERP vendors' product pages, 2 vendor lists | product (vendor) |
| custom erp development kerala | no data | 7 custom-ERP service pages, 2 location pages | hire, tiny |
| web design company in kerala | 1K to 10K, Rs 114, 7 | 4 directories, 6 home pages | hire |
| custom website development company in kerala | no data | 8 service pages, 2 home pages | hire, tiny |
| web design dubai | UAE 1K to 10K, Rs 1,680, 47 | 6 `.ae` agency home pages, 2 directories | hire, local presence |
| it company dubai | UAE 1K to 10K, Rs 641, 64 | lists and directories 8 of 10, a staffing firm's list | hire, list-led (job seekers mixed in) |
| erp software dubai | UAE 100 to 1K, Rs 2,056, 53 | ERP vendors and resellers | vendor |
| odoo partner dubai | UAE 10 to 100, Rs 963 | Odoo's partner directory and partners | partner |
| website design cost dubai | UAE 10 to 100, Rs 726 | 10 of 10 cost guides, two by India-based firms | price |

Two reclassifications against `clusters.csv`: "it company in dubai", "it company in uae", "it company in qatar" and "it company in saudi arabia" move from job to **hire (list-led)** on their bids (Rs 328 to 656, competition 47 to 69); "erp system" moves from learn to **product**.

---

## 4. The founder's named targets

| Founder's words | Measured | What buyers type instead |
|---|---|---|
| "custom website development (project) company in kerala" | **no data** in all six locations, and so is every place version (Calicut, Kochi, Dubai, UAE, Qatar, Saudi) | web design company in kerala 1K to 10K (Rs 114); website development company in kerala 100 to 1K (Rs 95); website developers in kerala 100 to 1K (Rs 171). The bare "custom website development company" is India 100 to 1K (Rs 228); "custom web / website development" India 100 to 1K, Kerala 10 to 100, UAE 10 to 100 at Rs 1,181 |
| "website development agency" | **India 1K to 10K** (Rs 114); UAE 100 to 1K (Rs 1,581); **"... in dubai" UAE 1K to 10K (Rs 1,965)**; "... in india" India 1K to 10K; "... in uae" and "in qatar" 10 to 100; "in kerala" and "in saudi arabia" no data | "web design agency" India 1K to 10K; "web design agency in dubai" pools with "web design company in dubai" (UAE 1K to 10K); "web design agency in kerala" 10 to 100 |
| "custom erp solution" | "custom erp development" India 10 to 100 (Rs 317); "custom erp software" India 100 to 1K (Rs 240), UAE 10 to 100 (Rs 2,085); every "custom erp development / software in <place>" and "erp solutions in kerala, calicut, kochi, qatar, saudi" **no data** | erp software (India 10K to 100K; UAE 1K to 10K); erp system; erp solutions (India 1K to 10K; UAE 100 to 1K); erp software in kerala (Kerala 100 to 1K); erp software in dubai / in uae and erp solutions in dubai (UAE 100 to 1K at Rs 1,983 to 2,056). Discover: custom erp (India 100 to 1K; UAE 10 to 100 at Rs 2,151), custom erp software development (India 100 to 1K, Rs 414), erp implementation services (India 100 to 1K, Rs 1,973) |
| "ai powered crm/erp solutions" | "ai powered crm and erp", "ai powered business software", "ai crm in dubai / in india", "ai erp in dubai / in india": **no data** | ai crm, ai crm software, ai powered crm (India 100 to 1K each: AI CRM tools, xale.in's ground); ai erp = ai in erp (India 100 to 1K: learners, C7's ground); ai voice agent (India 1K to 10K: a product, xale.in's page); ai development company (India 1K to 10K; Kerala-located 100 to 1K) |
| (the objective's wider words) "custom software development company" | bare: India 1K to 10K (Rs 255), Kerala-located 100 to 1K (Rs 299), UAE 100 to 1K (Rs 2,770); "... in kerala" no data; "... in dubai" UAE 100 to 1K (no bid); "... in qatar" 10 to 100 | software development company in kerala 100 to 1K (Rs 33 to 39: job seekers mixed in); software company in dubai 1K to 10K (Rs 659) |

**Reading:** the founder's goal is right in substance (these are the services buyers want) and wrong in wording. Pages should carry the measured wording in titles and H1s and the founder's wording once, in the intro or a deliverable.

---

## 5. Where the demand is: markets and services

### 5.1 Home-market searches by service (midpoint sums; "b" = bare phrases searched in that market, localised)

| service | Kerala | Calicut | Kochi | India (national) | UAE | Qatar | Saudi | Oman, Bahrain, Kuwait |
|---|---|---|---|---|---|---|---|---|
| web | 6,600 + b 17,375 | 1,000 | 5,500 | 16,550 | 29,855 + b 20,960 | 1,300 + b 910 | 1,300 + b 2,210 | 2,300 + b 905 |
| apps | 650 + b 14,560 | 10 to 100 | 500 | 5,000 | 11,000 + b 15,505 | 550 + b 705 | 550 + b 1,155 | 150 + b 255 |
| software | 600 + b 4,910 | 50 | 550 | 6,600 | 7,300 + b 4,010 | 650 + b 615 | 1,550 + b 1,110 | 1,650 + b 570 |
| IT support and services | b 3,800 | . | . | 100 | 8,150 + b 3,800 | 550 + b 100 | 500 + b 100 | b 100 |
| AI | b 2,450 | . | . | 1,500 | 250 + b 3,800 | b 450 | b 450 | b 405 |
| ERP (build or vendor) | 700 + b 850 | . | 50 | 200 | 2,450 + b 1,300 | 50 + b 160 | 550 + b 205 | 150 + b 160 |
| CRM (build or vendor) | b 650 | . | . | 550 | 800 + b 605 | 50 + b 105 | 50 + b 150 | 150 + b 150 |
| e-commerce | 50 + b 1,600 | . | 50 | 1,000 | 1,200 + b 2,950 | 50 + b 200 | b 200 | b 200 |
| UI/UX | 50 + b 2,500 | . | . | 500 | 600 + b 2,050 | 50 + b 100 | b 100 | b 100 |

Kerala-named figures use the India location (it contains Kerala); "Kerala b" are bare phrases searched in Kerala, of which a Calicut page reaches the Calicut-area share. UAE place-named includes Abu Dhabi (web 1,500, apps 500, software 550) and Sharjah (web 550).

### 5.2 Market by market

- **UAE: the biggest and richest IT market in the set.** Web (about 51K a month at midpoints, floor about 10K) and apps (about 26K) lead; IT services and support (about 12K) and software (about 11K) follow; e-commerce, AI, ERP, UI/UX and CRM are 1K to 4K each. Bids: web Rs 1,548 to 1,965 on the head pools, apps Rs 3,162 to 5,454, managed IT Rs 4,562. Proof: ZAJEL only (written OK not on file), Panashi nameable with its work undescribed. Results: `.ae` firms with Dubai addresses and directories; no `.in` domain in 21 UAE results read.
- **Kerala: the market we can serve now, mostly web.** Two hiring pools at 1K to 10K (web design Kerala, web design Kochi), Calicut web 100 to 1K, app development Kerala 100 to 1K, software development company in kerala 100 to 1K (job-heavy), Kochi software 100 to 1K. Everything else Kerala-named is 10 to 100 or no data; the bare phrases searched in Kerala carry the volume (web 17K, apps 15K, software 5K, IT 4K, AI 2K).
- **India (national):** heads at 10K to 100K (web development company, website developers, software company, it company, crm and erp software, billing software). Our rules skip national heads as targets (KW §3); their Kerala-located share is in the Kerala columns.
- **Qatar: nothing above 100 to 1K.** Web design in Doha or Qatar (one pool, Rs 479), web development company in qatar (Rs 1,104), software company in qatar (Rs 595), it company in qatar (Rs 328), mobile app development company in doha. Kerala firms rank only with a Doha office (Zayn, Zartek).
- **Saudi Arabia:** web (Riyadh pool Rs 851; web design saudi arabia Rs 791), software company (Rs 943 to 1,227) and apps at 100 to 1K; crm software and erp system at 1K to 10K (products). The app bids (Rs 11,389 to 12,649) are the highest in the data and look like outliers. Arabic expected (section 9).
- **Oman, Bahrain, Kuwait** (one Planner location; Planner splits its total 44% Kuwait, 36% Oman, 20% Bahrain): web design company in kuwait (100 to 1K, Rs 699), web design oman (100 to 1K), web design bahrain (100 to 1K), software company in kuwait and in oman (100 to 1K). No client in any of them.

---

## 6. What Discover found that the 708 missed

- **The localised bare and "developers / services" forms**, which carry most of the reachable volume: mobile app developers = mobile app development (Kerala 1K to 10K at Rs 167, India 10K to 100K, UAE 1K to 10K at Rs 3,162, gcc5 1K to 10K), app development (Kerala 1K to 10K; gcc5 1K to 10K), website development (Kerala 1K to 10K, UAE 1K to 10K at Rs 1,109, **gcc5 10K to 100K**), web design (Kerala 1K to 10K), development of software (Kerala 100 to 1K), app developers (UAE 100 to 1K at Rs 3,162), web development services (UAE 100 to 1K), mobile development services (UAE 100 to 1K).
- **IT support, consulting and services heads:** it support (Kerala 100 to 1K, UAE 100 to 1K), it consulting (UAE 100 to 1K at Rs 1,493), it services and it solutions (UAE 100 to 1K), it helpdesk support, managed it support, it support for small business (UAE 10 to 100 at Rs 7,709).
- **Price:** cost to develop an app and mobile app cost (India 1K to 10K), web design cost and website development costs (India 1K to 10K), quotation for website development, website design packages, WordPress cost wordings (India 100 to 1K).
- **Odoo and Zoho pricing:** odoo pricing (UAE and India 1K to 10K), odoo crm pricing, odoo erp pricing, odoo enterprise pricing; zoho price, zoho crm cost, zoho creator pricing, zoho inventory pricing, zoho erp pricing (India 1K to 10K each); zoho competitors (India 100 to 1K, UAE 10 to 100 at Rs 1,971). No "odoo alternative" or "odoo vs" idea came back at 10 to 100 or more: measure them in round 2.
- **Industry builds:** healthcare app development company (India 1K to 10K, Rs 617; UAE 10 to 100 at Rs 2,407), ecommerce app development company (India 1K to 10K), enterprise software development services (India 100 to 1K, Rs 1,608), logistics software development company (India 100 to 1K).
- **Build wordings for ERP and CRM:** erp services (India 1K to 10K), erp implementation services (India 100 to 1K, Rs 1,973), erp software development (company and services), custom erp software development, crm software development (company and services), crm services (India 100 to 1K, UAE 10 to 100 at Rs 1,948), custom crm (India 100 to 1K; UAE 10 to 100 at Rs 1,565).
- **Partner and freelancer wordings:** odoo partner = odoo partnership (Kerala 100 to 1K, India 1K to 10K, UAE 100 to 1K); freelance web designer (India 1K to 10K, UAE 100 to 1K); single-developer searches in the UAE at Rs 1,409 to 4,262.
- **Of the 168 round-2 candidates in `clusters.csv`, Discover measured only 12** (odoo pricing, zoho crm pricing, erpnext, tally erp, best crm software, free crm software, telecalling crm, crm for clinics, real estate website design, shopify store development, custom erp software development, custom erp development company). Round 2 is still needed (keywords.md §6.2).

---

## 7. The India bridge (Gulf buyers looking for an Indian or Kerala team)

From the UAE, 96 Kerala- or India-named phrases show 10 to 100 each (midpoint sum 4,835, floor 960); none reaches 100 to 1K. The bids are high: software company in india Rs 7,013 (OBK Rs 7,023), mobile app development company in india Rs 6,608, software development company in india Rs 2,768, website development agency in india Rs 2,724, web development company in kerala Rs 2,035, website developers in kerala Rs 1,667, software company in kerala Rs 1,598. Qatar, Saudi Arabia and OBK show 73 to 78 such phrases at 10 to 100 each. Reading: a small, valuable, `.in`-reachable intent (Bing shows India-based firms' pages for it, no `.ae`); enough for an FAQ and C24, not yet for a page (IT-15).

---

## 8. Page intents ranked, and what that says about page count

### 8.1 The top 15 rows of `demand-clusters.csv` by value

| # | row | market | intent | home-market searches (midpoint) | best bid | value | proof | owner |
|---|---|---|---|---|---|---|---|---|
| 1 | WEB-DXB | UAE, Dubai-named | hire | 27,805 | Rs 1,965 | 141.5 | 0.3 | marketlube.ae (gated) |
| 2 | APP-DXB | UAE, Dubai-named | hire | 10,500 | Rs 7,982 | 118.2 | 0.25 | marketlube.ae (gated) |
| 3 | APP-HEAD@UAE | UAE, bare app phrases | hire-head | 14,900 | Rs 6,611 | 76.0 | 0.25 | the UAE app page (gated) |
| 4 | WEB-HEAD@UAE | UAE, bare web phrases | hire | 16,850 | Rs 4,052 | 32.1 | 0.3 | the UAE web page (gated) |
| 5 | SW-DXB | UAE, Dubai-named | hire | 6,750 | Rs 1,470 | 15.9 | 0.3 | marketlube.ae (gated) |
| 6 | ITSVC-DXB | UAE, IT company or services | hire (list-led) | 7,050 | Rs 1,956 | 12.5 | 0.2 | marketlube.ae (gated) |
| 7 | WEB-KL | Kerala-named web | hire | 6,600 | Rs 2,035 (from the UAE) | 10.3 | 1.0 | /services/web-development |
| 8 | SW-HEAD@UAE | UAE, bare software phrases | hire-head | 2,600 | Rs 3,162 | 9.9 | 0.3 | the UAE software page (gated) |
| 9 | PRICE-WEB-KL | India and Kerala, website cost | price | 19,550 (India) | Rs 739 | 8.6 | 0.7 | A2 website-development-cost-kerala |
| 10 | IT-HEAD@UAE | UAE, bare IT phrases | hire | 3,800 | Rs 7,709 | 8.5 | 0.25 | the UAE IT page (gated) |
| 11 | ITSUP-DXB | UAE, IT support | hire | 1,100 | Rs 4,562 | 8.3 | 0.25 | /services/it-support (IT-12 flag) or `.ae` |
| 12 | PRICE-APP | India, app cost | price | 12,500 (India) | Rs 2,077 | 7.3 | 0.7 | none yet (app cost post) |
| 13 | APP-AUH | Abu Dhabi apps | hire | 500 | no bid | 6.3 | 0.25 | marketlube.ae (gated) |
| 14 | NEAR-ME@UAE | UAE near-me IT | hire | 2,700 | Rs 1,509 | 5.8 | 0.3 | map pack (needs a UAE address) |
| 15 | AI-HEAD@UAE | UAE, bare AI phrases | hire-head | 3,800 | Rs 3,224 | 5.4 | 0.15 | the UAE AI page (gated) |

**Reachable now on marketlube.in** (an indexable page or a post owns it), by value: WEB-KL 10.3; PRICE-WEB-KL (A2) 8.6; ZOHO-PRICE (A6, B14) 5.2; EINVOICE-UAE (C23) 4.9; ODOO-PRICE (B14) 3.7; CRM-WA (A4) 3.3; WA-BOT (C3) 2.6; WEB-HEAD@KL (Calicut page and Business Profile) 1.4; WEB-LANDING (C14) 1.4; CRM-SMB (A6) 1.4; PRICE-ECOM (A2) 1.2; ERP-SMB (B14) 1.2; WEB-CLT 1.0; PRICE-AI (N3) 1.0; CRM-IMPL (CP8) 0.9; AI-AGENTS (C6) 0.9; PRICE-SW (B11) 0.8. Not yet owned: PRICE-APP (an app cost post; 7.3), SW-OFFSHORE (India bridge; 3.0), ERP-IMPL (an ERP implementation post; 2.7). Held back by our own gates: WEB-KOCHI (Kochi gate; 3.7), APP-HEAD@KL and APP-KL (the app page, noindex; 1.0 and 0.5).

### 8.2 Page intents (service x market), rolled up from the CSV

| service, market | rows | home searches (midpoint, floor to ceiling) | value |
|---|---|---|---|
| apps, UAE | APP-DXB, APP-HEAD@UAE, APP-INDUSTRY@UAE, APP-TECH@UAE | 26,005 (5,200 to 52,010) | 194.5 |
| web, UAE | WEB-DXB + nine `@UAE` web rows | 48,765 (9,750 to 97,530) | 180.1 |
| IT support and services, UAE | ITSVC-DXB, IT-HEAD@UAE, ITSUP-DXB | 11,950 (2,390 to 23,900) | 29.3 |
| software, UAE | SW-DXB, SW-HEAD@UAE, WEBAPP-HEAD@UAE, PORTAL@UAE and others | 10,760 (2,150 to 21,520) | 26.6 |
| web, Kerala (pillar) | WEB-KL and the Kerala `@KL` web sub-intents | 6,600 named + 3,575 bare | 10.4 |
| apps, Saudi Arabia | APP-KSA, APP-HEAD@KSA | 1,705 | 7.8 |
| apps, Abu Dhabi | APP-AUH | 500 | 6.2 |
| AI, UAE | AI-DXB, AI-HEAD@UAE | 4,050 | 5.6 |
| web, Abu Dhabi | WEB-AUH | 1,500 | 4.6 |
| web, Kochi | WEB-KOCHI | 5,500 | 3.7 |
| web, India (national) | WEB-IN | 16,550 | 3.6 |
| e-commerce, UAE | ECOM-DXB, ECOM-HEAD@UAE | 4,100 | 2.9 |
| software, Saudi Arabia | SW-KSA and `@KSA` rows | 2,660 | 2.8 |
| web, Calicut | WEB-CLT, WEB-HEAD@KL, NEAR-ME-WEB@KL | 1,000 named + 13,800 bare (Kerala-wide) | 2.4 |
| ERP, UAE | ERP-DXB, ERP-HEAD@UAE | 3,100 | 2.3 |
| apps, Kerala | APP-KL, APP-HEAD@KL and two `@KL` rows | 650 named + 14,560 bare | 1.4 |
| software, Kerala | SW-KL, SW-HEAD@KL, WEBAPP and portal rows | 600 named + 4,910 bare | 0.7 |
| IT support, Kerala | IT-HEAD@KL (IT-KL no data) | 3,800 bare | 0.5 |
| AI, Kerala | AI-HEAD@KL (AI-KL no data) | 2,450 bare | 0.2 |
| ERP, Kerala | ERP-KL, ERP-HEAD@KL | 700 named + 750 bare | 0.2 |
| CRM, Kerala | CRM-HEAD@KL (CRM-KL no data) | 650 bare | 0.0 |

The full roll-up (84 service-and-market intents) is in `demand-tools/facts.md`.

### 8.3 What this says about how many pages

- **Measurable distinct intents:** 51 service-and-market page intents have 100 to 1K or more in their home market (UAE 9, Abu Dhabi 3, Sharjah 1, Kerala 9, Calicut 1, Kochi 3, Trivandrum 1, India national 7, Qatar 4, Saudi Arabia 5, Kuwait 2, Oman 2, Bahrain 2, the OBK bare rows 2), and about 24 post intents (prices, comparisons, implementation, compliance, learning) have 100 to 1K or more in India or the UAE. Around **75 intents** in all; a 300-page set would mean four pages per measured intent, and the extra pages would compete with each other for the same pools.
- **Phrasings collapse into intents:** Planner pools 81 of the 466 India phrases into 34 pools (six Qatar web wordings are one pool; "app development company in dubai" is the same pool as "mobile app development company in uae"); 242 of the 708 have no data in any location. One page per intent ranks for its variants; extra phrasings belong in its H2s, FAQs and copy.
- **Reachable now** (owner exists, proof passes, our rules allow it): 8 indexable service pages covering 9 intents (web Kerala, web Calicut, software with ERP, CRM, AI, e-commerce, UI/UX, IT support), the app page once its proof is on the page (D22), and about 20 owned posts plus 2 to 4 candidates (app cost, ERP implementation, an Odoo cost comparison, an AED cost guide). **Gated:** 13 UAE intents (`.ae`, ZAJEL's written OK, a Dubai address for heads), 3 Kochi intents (3 Kochi clients). **No presence:** 17 Qatar, Saudi, Oman, Bahrain and Kuwait intents and Trivandrum. **Skipped by rule:** 7 national heads.
- Google's spam policies on doorway pages and scaled content abuse (cited with dates in the plan) are the other half of the answer; this file gives only the demand side.

---

## 9. Arabic

Run: 16 phrases, UAE + Qatar + Saudi Arabia together, all languages (Cowork, 23:28 IST). Planner's own split of the summed 15,600: **Saudi Arabia 14,565 (93%), UAE 883 (6%), Qatar 152 (1%).**

| Phrase | Meaning | Range | Bid (high) | Competition |
|---|---|---|---|---|
| شركة برمجيات | software company | 1K to 10K | Rs 632 | 18 |
| الفاتورة الإلكترونية | e-invoice | 1K to 10K (three-month and YoY change -90%) | Rs 1,572 | 54 |
| برنامج فواتير | invoicing software | 100 to 1K | Rs 2,135 | 71 |
| برنامج محاسبة | accounting software | 100 to 1K | Rs 1,268 | 66 |
| برمجة تطبيقات / تطبيق جوال | app programming / mobile app | 100 to 1K each | Rs 781 / 195 | 38 / 5 |
| تصميم مواقع / شركة تصميم مواقع / برمجة مواقع / شركة برمجة | website design / company / website programming / programming company | 100 to 1K each | Rs 480 / 773 / 342 / 702 | 49 / 58 / 47 / 37 |
| نظام erp / برنامج erp / نظام crm | ERP system / ERP software / CRM system | 100 to 1K each | Rs 386 / 509 / 609 | 52 / 37 / 56 |
| تصميم مواقع دبي / تطوير مواقع | website design Dubai / website development | 10 to 100 | Rs 455 / 483 | |
| الذكاء الاصطناعي للشركات | AI for companies | no data | | |

**What it means:** Arabic IT search is a Saudi market (93%); in the UAE it is about 6% of the Arabic total and small next to English (UAE English IT hiring: about 81K midpoint). The largest Arabic phrases are software-company and e-invoicing searches (Saudi ZATCA demand). It confirms the GCC research: Saudi Arabia needs Arabic (half the Saudi ranking pages offer it), while UAE IT buyers search in English. Our rules hold Arabic SEO until a native specialist exists (KW §3; D16, D21), so Arabic changes nothing for the UAE plan and adds one more gate for Saudi Arabia.

---

## 10. Trends: breaking ties (Cowork, past 12 months; each set on its own 0 to 100 scale)

| Set | Reading | Tie it breaks |
|---|---|---|
| Kerala: web design 52, website development 15, software company 61, erp software 9, crm software 4 | "web design" is the Kerala word; "software company" is high but job-heavy (bids Rs 38 to 61) | IT-1: the web pillar's "Web Design Company in Kerala" retitle (24a-5, D53j) |
| UAE: web design 55, website design 56, web development 43, website development 27, web designer 1 | design leads development in the UAE too; Planner has both at 1K to 10K (Dubai pools at Rs 1,674 and 1,676) | a UAE web page's title leads with "Web Design" and carries "Development" in the H1 or kicker |
| UAE: odoo 70, zoho crm 20, erp software 8, crm software 5, custom software 4 | buyers search vendors by name; "custom software" is weak | Odoo and Zoho comparisons outrank generic "custom ERP" wording |
| Saudi Arabia: odoo 69, web design 10, erp software 2, crm software 1, e-invoicing 1 | the same brand pull | as above |

Nationally, Planner keeps "website development company" (with "web development company", one pool, 10K to 100K) a band above "web design company" (1K to 10K); SEO-KEYWORDS §1.2's Trends note ("website development company" out-searches "web design company" in India) still holds for India, not for Kerala-named or UAE searches.

---

## 11. Thresholds and round 2

The decisions IT-1 to IT-20 in `keywords.md` §5.3 now carry the measured ranges and their outcomes; §6.2 re-ranks round 2. In short: IT-1 retitle stands; IT-2 a "Custom website development" deliverable, no page; IT-3 Kochi web passes on demand, fails on proof; **IT-4 the Calicut software page leaves the plan** (10 to 100); IT-5 keep the software title, H2 "software development company in Kerala"; IT-6 ERP page passes on demand, fails on client proof; IT-7 keep the CRM title, note to Xale's team; IT-8 keep the AI title, put "AI development company" in the kicker or H2; IT-9 app demand passes, title "Mobile App Development Company in Calicut, Kerala" once the page is indexable; IT-12 **fires** (UAE IT support 100 to 1K: founder's exception or `.ae`); IT-13 heads confirmed at 1K to 10K, the planned `.ae` mid-tail has no data; IT-15 India-bridge FAQ yes, page no; IT-16 ERP implementation post and app cost post qualify, B14's refresh moves up.

---

## 12. Could not verify, and assumptions

- **Ranges only.** Midpoint sums overstate long tails; floors are in every CSV cell. The account has no spend, so no exact counts exist; hello@marketlube.in wasn't checked for a client account (Cowork).
- **All-language historical metrics** for the 708 and the Arabic run; Discover is English. City locations aren't separable on this account; Kerala is state-level.
- **Bing, not Google**, for every result-page reading; no new searches were run for this file.
- **Intent reads are mine** where no result page was read (marked by the rules in `intent_rules.py`); job-versus-buyer readings rest on bids and competition.
- **The 20% Calicut-area share** of Kerala's bare searches is an assumption from district populations (Census 2011), not a measurement.
- **Proof factors are my judgement** from the proof on file and the founder's answers: ZAJEL's written approval is not on file (ask 12); Panashi's work may never be described; the AI receptionist (Skymark Education) and the proposal, quotation and invoice maker (ReelsBuddy) are founder-reported and not on the site; xale.in's telecaller wording was read on 9 Oct 2026 at 00:18 IST ("an AI voice agent built into Xale CRM ... it runs the call in Malayalam or English ... and hands the student to their own counsellor"); a person opens it on a student and hands the phone over, so "calling agent" should be worded as xale.in words it.
- **Outlier bids:** Saudi app bids (Rs 11,389 to 12,649) and a few 10 to 100 UAE phrases above Rs 5,000 are capped at Rs 5,000 in the value; raw bids stay in `best_bid_inr`.
- **Planner pooling can mislabel:** "website redesign services" carries the "web design services" pool (identical figures everywhere), so its 1K to 10K in India is not redesign demand.
- The value score orders work; it is not revenue, and it ignores how hard each result page is (directories hold 4 to 9 of 10 places on most head searches).
