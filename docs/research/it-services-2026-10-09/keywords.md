# IT keyword universe and intent map

**For:** T18, the founder's main objective since 8 Oct 2026, 22:30 IST: rank Marketlube for custom website development, web apps and portals, e-commerce, custom software, ERP and custom ERP, CRM, AI-powered CRM and ERP, AI automation, apps and IT support, in Kerala, India, the UAE, Qatar and the GCC.
**Written:** 8 Oct 2026, 23:06 IST onwards. Research only: nothing in the repo, its worktrees, the live site or any account was changed.
**Status (updated 9 Oct 2026, 00:50 IST):** the Keyword Planner run of 708 IT phrases (G25) came back on 8 Oct at 23:35 IST (`docs/research/keyword-planner/2026-10-09-it/`). Section 5.3 now carries the measured ranges and each decision's outcome; section 5.1 adds what the run taught about reading ranges; section 6 records what Discover found and re-ranks round 2. The full analysis, with 295 page-intent rows and their value scores, is in `demand.md` and `demand-clusters.csv` beside this file. Sections 1 to 4 below were written before the data (23:06 IST) and are kept as they were; where they differ from section 5.3, section 5.3 wins.

**Files (this folder)**
- `clusters.csv`: 906 rows (columns `keyword, intent, cluster, owner_page, action, note`): the 708 phrases in their original order, then 30 IT phrases from the 7 Oct runs that are not in the 708, then 168 round-2 candidates. The `note` starts with the source: `[708 G1]` (the list's group), `[7Oct-B]` (LIST B), `[7Oct-D]` (Discover), `[R2 A]` or `[R2 B]` (round 2, priority A or B).
- `kw-tools/build_clusters.py`: every rule that produced the CSV, readable line by line; it refuses to write if any cluster has more than one owner (184 clusters, 0 conflicts). `kw-tools/read_ddg_dir.py` reads the sibling agents' saved result pages.

**Sources read:** the 708 list and the IT prompt; the 7 Oct README, Cowork's summary CSV, the three LIST exports (UTF-16) and the Discover analysis and classified CSV; `docs/SEO-KEYWORDS.md`, `SEO-PRACTICES.md`, `CONTENT-AUTHORING.md`, `CONSENT-REGISTER.md` (§1 to §6), `TASKS.md`, `launch/rank-tracker.csv`; the Cowork reports of 7 and 8 Oct; the SpiderWorks action plan in full; `src/content/services.ts` (all IT entries), `locations.ts` (Dubai, GCC), `city-pages.ts`, `projects/real.ts`, `case-studies.ts` (kinds and services), `src/lib/gates.ts`; the titles and target queries of all 72 live posts and the headings of the 10 IT posts nearest these intents; the push 22 post list (worktree `consult-22`, read only); the push 23 spec; `SEO-BLOG-PLAN.md` and the wave 3 plan's web section. **SERP evidence** comes from the sibling agents' saved DuckDuckGo pages in this folder (India region at 13:53 to 15:46 and 22:43 IST; "Arabia, English" region at 22:45 to 22:59 IST, 8 Oct): Bing's index, not Google's, read by me from the saved files with no new requests.

---

## 1. In one minute

1. **The universe.** 906 phrases in 184 page intents. Of the 708: **514 hire** (73%), **134 product** (19%), 22 job seekers, 19 price, 15 learn, 4 brand. More than half (**378**) name a Gulf place, 117 a Kerala place, 63 India, and 150 no place.
2. **Where they land.** 70 of the 708 go to an IT page we already have, 11 to a gated page (the app page, the planned Calicut software page), 28 to live or push 22 posts, 4 to candidate posts, 15 to xale.in, 3 to the Business Profile, **119 to marketlube.ae (gated)**, 68 are watch only and **390 are not targeted** (171 Gulf places with no proof or market plan, 112 product or listicle searches, 27 partner statuses we don't hold, 22 job searches, the rest national heads and offers we can't prove).
3. **Proof, not demand, is what limits new pages.** Gulf IT proof on file is ZAJEL alone (and `gates.ts` counts 0 Gulf IT projects, because ZAJEL has no `/work` row with a verified location); ERP proof is ReelsBuddy's ERP alone (a Marketlube company, which D53d keeps out of city gates); the app page waits on D22; the Calicut software page has at most 1 of 3 local builds (Skymark's first CRM, Manjeri; the Branch Accounts CRM's city isn't on file); Kochi waits on D25. So the 9 Oct volumes will mostly decide **titles, question H2s, FAQs and posts on the nine IT pages we have**, and feed three business decisions (D22 apps, D42 and D48 for `.ae`, and which proof to win next), not a wave of new pages.
4. **Product intent is big and isn't ours.** "erp software" and "crm software" in every market return vendors and software listicles (Kerala: 10 of 10 CRM vendors' pages for "crm software kerala"; ERP vendors for "erp software company in kerala"; Gulf: the same). CRM product searches can go to **xale.in** (Xale, built by the team behind Marketlube); ERP product searches go nowhere (B14 is the research answer).
5. **Directories hold the IT results.** TechBehemoths, GoodFirms, Sortlist, TopDevelopers, F6S, DesignRush and Clutch hold 4 to 6 of the top 10 for Kerala web, software and app searches, and 6 to 9 of 10 for many Gulf ones. D4 (directory profiles, with the IT categories) moves these searches as much as page work does.
6. **The Gulf, honestly.** Dubai service searches show `.ae` firms (several on exact-match domains) and directories, and **none of the 21 UAE service and price searches read had a `.in` domain in its top 10**. Gulf searches for Indian or Kerala vendors are the opposite: India-based firms' pages written for UAE buyers fill the top 10, with **no `.ae` domain** (10 of 10 India-based firms for "offshore software development company india dubai"; Kerala firms, a Calicut one among them, for "kerala web design company dubai"). So: Gulf service intents go to `.ae` when it's justified (D42, D48, ZAJEL's written OK), and `.in` can serve the India-bridge intent now, within rule 4 (decision IT-15).
7. **Conflicts found** (section 4.5): the IT support title names the UAE against KW §1.2's "one sentence"; "ai development company in kerala" has no owner (the AI page is the natural one; KW §1.2 gives the near-twin "ai software development services in kerala" to the software page); five pillar cost FAQs (three live, two coming in 24a-11) ask the same question as a live cost post; C11 quotes "best software company in Kerala" in an H2 that rule 1 gives to the software pillar; CW4 re-measures 9 IT phrases the IT run already measures.
8. **Round 2:** 168 candidates the 708 miss (57 priority A): Gulf wording ("bespoke", "software house", "website design packages", "IT AMC"), Kerala wording ("website making", "website designers", Malappuram), price wording ("charges", "how much does a website cost"), build forms of the founder's "AI-powered CRM and ERP", the India-bridge phrases, Kerala finance software (chit fund, gold loan) and portals.

---

## 2. What we start from

### 2.1 The IT pages and who owns what today

| Page | Title today | Primary (KW §1.2) | Google (Cowork reads) | Pending |
|---|---|---|---|---|
| `/services/web-development` | Website Design & Development Company in Kerala | website development company kerala · web design company kerala | discovered, not indexed (8 Oct) | 24a-5 retitle "Web Design Company in Kerala" (D53j); 24b-1 H2 |
| `/web-design-company-calicut` | Web Design Company in Calicut (Kozhikode) | web design company calicut | indexing requested 8 Oct | 24a-4 links; 24b-4 credits |
| `/services/ecommerce-development` | E-commerce Website Development, Calicut, Kerala | ecommerce website development company kerala | not indexed on 4 Oct (24b-1's list) | 24a-9 meta; 24b-1 H2; N21 |
| `/services/ui-ux-design` | UI/UX Design Company in Kerala | ui ux design company kerala | not indexed on 4 Oct | 24a-9 meta; 24b-1 H2 |
| `/services/crm-development` | Custom CRM Development in Calicut, Kerala | custom crm development kerala | not indexed on 4 Oct; indexing requested 7 Oct | 24a-11 SaaS line; 24b-1 H2 |
| `/services/custom-software-development` | Custom Software & ERP Development in Kerala | custom software development company kerala | not indexed on 4 Oct; indexing requested 7 Oct | 24a-11 cost FAQ; 24b-1 H2; 24b-9 |
| `/services/ai-automation` | AI Automation Company in Calicut, Kerala | ai automation company kerala | not indexed on 4 Oct; indexing requested 7 Oct | 24a-11 cost FAQ; 24b-1 H2 |
| `/services/app-development` | Mobile App Development Company in Calicut | mobile app development company calicut | **noindex** (2 shipped apps: D22) | off site-wide lists (24b-2) |
| `/services/it-support` | IT Support & Managed Services in Kerala & UAE | it support services kerala | in the indexing queue (CW5) | 24a-9 meta |
| `/people/althameem-ali` | (push 22) AI Consultant & SEO Expert in Kerala: Althameem Ali, Calicut | ai consultant in kerala (no data, 7 Oct) | | push 22 |
| `/software-development-company-calicut` | unbuilt | software development company in calicut | gated: 3 documented Calicut or Malabar builds | |

Rankings: Cowork's signed-in Google check of 7 Oct found us outside the top 50 for every web, software, CRM, ERP and AI automation phrase it ran.

### 2.2 IT proof on file (labels as the site and the register print them)

| Service | Published proof | Gate effect |
|---|---|---|
| Websites | Clarix (site with its own CMS), DiYES (admissions page, checked), Luxart (designed and built, checked), Yesjay (built, checked), Hiline (its first site, designed and built, since replaced), ZAJEL (zajel.com designed and built, live in English), Skymark (skymark.in designed); `/work`: Moto Craze | Calicut web page passes (4 local proofs); Kochi web has at most 2 (Clarix; Yesjay only if Aluva counts) |
| E-commerce | `/work` only: Proteinuts' online store, Furnixr (Shopify); no e-commerce case study | N21 (Proteinuts) is the gap |
| Custom software, portals, ERP | ZAJEL's Dubai Customs portal (designed, development supported); ReelsBuddy's ERP (ReelsBuddy, a Marketlube company); the Branch Accounts CRM (client withheld; an accounts system, never called an ERP) | ERP page: 1 ERP proof (own venture) |
| CRM | Skymark (a CRM our team built for it, which then evolved into Xale: the EQ-2 wording push 23 brings); Xale (built by the team behind Marketlube); the Branch Accounts CRM | Calicut software page: at most 1 of 3 (Skymark, Manjeri; the Branch Accounts CRM's city isn't on file; Xale and ReelsBuddy never count, D53d) |
| AI | Xale AI, as xale.in describes it (ours); no client AI build (G4d) | |
| Apps | ZAJEL's app (UI and development support); Xale's Android app (the sibling proof sweep found no store link on xale.in and no listing) | D22 |
| IT support | ZAJEL (reported), Evergreen (Google Workspace set up) | |
| Gulf IT | ZAJEL only; written approval not on file (ask 12) | `.ae` service pages need a permissioned UAE example |

### 2.3 IT volumes already measured (Keyword Planner, 7 Oct; India / Kerala)

| Phrase | India | Kerala | Competition (index) | Top-of-page bid |
|---|---|---|---|---|
| web design company in kerala | 1K to 10K | 1K to 10K | Low (7) | ₹30 to 107 |
| website development company in kerala | 100 to 1K | 100 to 1K | Low (11) | ₹25 to 95 |
| web design company in calicut | 100 to 1K | 100 to 1K | Low (21) | ₹39 to 93; 3-month and YoY change -90% |
| mobile app development company in kerala | 100 to 1K | 100 to 1K | Low (4) | ₹24 to 129 |
| ai automation agency | 1K to 10K | 10 to 100 | Medium (34) | ₹28 to 89 |
| ai crm | 100 to 1K | 10 to 100 | Medium (40) | ₹49 to 386 |
| ai erp | 100 to 1K | 10 to 100 | Low (12) | ₹26 to 172 |
| custom crm development | 100 to 1K | 10 to 100 | Low (6) | ₹39 to 290 |
| ecommerce website development company in kerala | 10 to 100 | 10 to 100 | Low (8) | none shown |
| erp software company in kerala | 10 to 100 | 10 to 100 | Low (10) | ₹12 to **410** |
| ai workflow automation agency | 10 to 100 | 10 to 100 | Low (19) | ₹35 to 101 |
| crm development company in kerala · custom software development company in kerala · ai automation company in kerala · ai consultant in kerala | no data | no data | | |

The Discover runs (education seeds) hold almost no IT buying phrases: education marketing software (India 10 to 100), higher education marketing software (10 to 100 / 10 to 100), edtech marketing platform, HubSpot brand searches, and 16 IT job searches (btech jobs for freshers is 1K to 10K in India). All 30 are in the CSV; none is a target.

### 2.4 What the saved result pages say about intent

| Search (region) | What holds the top 10 | Reading |
|---|---|---|
| website development, web design, web app, software development company in Kerala (India) | 4 to 6 directories and lists, then Kochi firms | hire; directories decide |
| custom website development company in kerala (India) | 10 company pages, 5 saying "custom websites" | hire; the founder's wording is live in the market |
| custom erp development kerala (India) | 10 of 10 custom ERP builders | hire |
| erp software company in kerala (India) | ERP product vendors and vendor lists | product (vendor choice) |
| crm software kerala (India) | 10 of 10 CRM product vendors | product |
| crm development company in kerala (India) | custom CRM firms; SpiderWorks #1 with its own list | hire |
| ai development company in kerala; ai automation company in kerala (India) | the same F6S, TechBehemoths and GoodFirms AI lists, then AI firms | hire, one intent |
| software company in calicut; it company in calicut (India) | 9 or 10 of 10 "top IT companies" lists, one "for freshers", one with salaries | job and list |
| web design dubai; website design company dubai; website design cost dubai (Arabia) | 4 to 6 `.ae` firms (several on exact-match domains) plus DesignRush and Clutch | hire, local presence wins |
| web development, software, custom software company in Dubai or Qatar (Arabia) | 6 to 9 directories and lists; `.qa` or `.ae` firms; offshore firms only through country pages (Appinventiv's `/ae/` page, Apptunix, TechGropse and Trango "location" pages, the `.qa` site of Zartek, a Kochi firm) | hire; the country-page pattern our rules ban without proof |
| erp software, crm software in Dubai, UAE, Qatar, Saudi, Oman (Arabia) | vendors and SoftwareSuggest or TechnologyCounter listicles | product |
| odoo partner Dubai, Qatar, Saudi (Arabia) | Odoo's reseller directory and partners | partner status |
| offshore software development company india dubai; outsource web development to india from uae; indian web development company in dubai; kerala web design company dubai (Arabia) | India-based firms' pages written for UAE buyers (10 of 10 for the offshore search); Kerala firms and freelancers for the Kerala search, Adox (Calicut) among them; 0 `.ae` | hire, India-bridge: winnable from `.in` |
| web development company in gcc (Arabia) | GCC agencies plus a "GCC companies in India" database | "GCC" also means Global Capability Centres |

---

## 3. Intent classes

| Intent | What the searcher wants | Signals | In the 708 | What we do |
|---|---|---|---|---|
| **hire** | a company or agency to build or run it | company, agency, developers, services, solutions (when service-led), development, implementation, a place | 514 | the owner page for that service and market, if proof exists |
| **product** | software to buy or subscribe to | "X software", "X system", "best X software", "X for [industry]", "cloud X", vendor names | 134 | never a marketlube.in target; CRM products to xale.in; comparisons to B14, A6, A5 |
| **price** | what it costs | cost, price, charges, packages, how much | 19 | a cost post (A2, B11, B14, N3, W9) or `.ae` for AED |
| **learn** | how it works or what to choose | ai in erp, what is, implementation (bare), chatbot (bare) | 15 | the matching post (C6, C7, C3, C23, CP8) |
| **job** | a job, or a list of employers | it companies in, software companies in, IT parks (Infopark, Technopark, Cyberpark), freshers | 22 | nothing (KW §3) |
| **student** | a course | training institute | 0 (1 in the 7 Oct Discover rows) | nothing |
| **brand** | one company or product by name | odoo, hubspot, a bare head like "software company" | 4 | nothing |

**Hard cases and how they were read** (each is a stated assumption where no result page was read):
- "erp software company in kerala": **product** (vendor choice; ERP vendors hold the top 10) but kept as a secondary phrase of the software page, which carries ERP in its title; it never takes the title unless it is a band above every custom-software phrase.
- "erp software in kerala": product, read from the line above (assumption).
- "software company in kerala", "it company in kerala", "it services company in kerala": **job and list** (the Calicut reads; Kerala not read, assumption).
- "website developers in kerala": hire, mixed with freelancers and job seekers; served by the pillar, never its title.
- "custom website development" (bare): hire mixed with learn; one deliverable or H2 line, never a page.
- "ai crm", "ai powered crm", "ai voice agent": **product** (AI CRM tools; Xale's AI and telecaller are the product answer, so xale.in). The build intent ("custom ai crm", "ai crm development") is the CRM pillar's and goes to round 2 for measurement.
- "ai erp", "ai powered erp": product; C7 is the research answer; we have no AI ERP and never claim AI runs in ReelsBuddy's ERP.
- "crm implementation" (bare) and "erp implementation" (bare): learn; CP8 (push 22, 16 Oct) owns CRM; ERP has no post.
- Partner searches (Odoo, Zoho, HubSpot, Salesforce, SAP, Google Workspace, Microsoft 365, "shopify expert"): **hire**, but they ask for a vendor status we don't hold on record; never targeted, never claimed.
- "near me": hire, answered by the map pack (the Business Profile), not a page.
- "... in gcc": hire, but in India-located searches "GCC" also means Global Capability Centres.

---

## 4. Page intents and their owners

One owner per intent is enforced by the script (a cluster with two owners stops the build). Geography splits intents: "web design company in kerala", "... in calicut", "... in kochi", "... in dubai" are four intents with four answers.

### 4.1 marketlube.in pages

| Owner | Page intents (clusters) | 708 rows | Action | Notes |
|---|---|---|---|---|
| `/services/web-development` | WEB-KL (13), WEB-CUSTOM (3), WEB-MAINT-KL, WEB-REDESIGN, WEB-CORP | 19 | keep; 24a-5; section? for "custom website development" | the founder's "custom website development" lands here (IT-2); W10 owns corporate examples, W8 the redesign checklist, W9 maintenance cost |
| `/web-design-company-calicut` | WEB-CLT | 8 | keep | all Calicut and Kozhikode web wordings |
| localised (Calicut page and Business Profile) | WEB-HEAD | 8 | watch | bare heads; tracked from Kozhikode only |
| `/services/ecommerce-development` | ECOM-KL (Kerala and Calicut, incl. Shopify) | 3 | keep; 24b-1 | title carries Calicut (no Calicut e-commerce page) |
| `/services/custom-software-development` | SW-KL, ERP-KL, WEBAPP-KL, PORTAL, AI-INTEGRATION, AI-CRM-ERP-BUILD | 20 | keep; 24a-11; 24b-1; 24b-9 | ERP, web apps, portals, SaaS, "ai integration services", the founder's "AI-powered CRM and ERP" (K55) |
| `/software-development-company-calicut` (planned, gated) | SW-CLT | 7 | page-gated | interim owner the software pillar; at most 1 of 3 builds (IT-4) |
| `/services/crm-development` | CRM-KL (Kerala and Calicut), AI-CRM-BUILD (round 2) | 7 | keep; 24b-1 | product searches go to xale.in; "zoho crm implementation" stays an FAQ with no partner claim |
| `/services/ai-automation` | AI-KL | 7 (+2 from 7 Oct) | keep; 24a-11; 24b-1 | adds "ai development company in kerala" (IT-8), "ai chatbot development in kerala" (FAQ), "whatsapp chatbot development company", "workflow automation services" |
| `/services/ui-ux-design` | UIUX-KL | 1 | keep; 24b-1 | |
| `/services/app-development` (noindex) | APP-KL | 4 | page-gated (D22) | demand already passes (100 to 1K Kerala) |
| `/services/it-support` | IT-KL, IT-SUP-UAE | 6 | keep; flag for the UAE rows | IT-12 |
| `/people/althameem-ali` | AI-CONSULT-KL | (7 Oct) 1 | keep (push 22) | person intent, never on the AI page |

### 4.2 Posts that own an intent

| Post | Intents | Rows |
|---|---|---|
| A2 `website-development-cost-kerala` | PRICE-WEB-KL; PRICE-ECOM for now (candidate post, IT-16) | 5 |
| B11 `custom-software-development-cost-india` | PRICE-SW, PRICE-ERP-BUILD, PRICE-CRM-BUILD | 4 |
| B14 `custom-erp-vs-odoo-zoho` | ERP-SMB, PRICE-ERP-PRODUCT (product prices, as research) | 2 |
| A6 `zoho-crm-vs-custom-crm` · A5 `real-estate-crm-kerala` · A4 `whatsapp-crm-guide` | CRM-SMB · CRM-RE · CRM-WA | 1 · 2 · 1 |
| C3 · C6 · C7 · C14 · C23 · N3 | WA-BOT · AI-AGENTS · AI-ERP-LEARN · WEB-LANDING · EINVOICE-UAE · PRICE-AI | 2 · 2 · 4 · 1 · 2 · 1 |
| CP8 `crm-implementation` (push 22, 16 Oct) | CRM-IMPL | 2 |
| C24, C25, W9 | OUTSOURCE-LEARN, WEB-ARABIC, PRICE-WEB-MAINT (round-2 rows only) | |

### 4.3 Other owners

| Owner | Clusters | 708 rows | Why |
|---|---|---|---|
| **xale.in** | CRM-PROD-KL, CRM-PROD-IN, AI-CRM-PROD, AI-VOICE, CRM-EDU, PRICE-CRM-PRODUCT, EDU-ADMISSIONS-SW | 15 | product searches for a CRM, an AI CRM, an AI telecaller or an education CRM; KW §1.4 and the push 23 spec already send education CRM there. xale.in's team decides (O3); marketlube.in never targets them |
| **marketlube.ae (gated: D42, D48)** | WEB-UAE, SW-UAE, ECOM-UAE, CRM-UAE, ERP-UAE, AI-UAE, APP-UAE, UIUX-UAE, PORTAL-UAE, IT-SVC-UAE, WEB-MAINT-UAE, PRICE-WEB-UAE, PRICE-APP-UAE | 119 | KW §0 rule 4; on `.in` one sentence, never an H2 |
| **Business Profile** | NEAR-ME-WEB, NEAR-ME-SW | 3 | the map pack; D3's "Software company" category |

### 4.4 No owner page (452 of the 708: 390 skipped, 57 watch only, 3 candidate posts, 2 waiting on IT-15), and why

| Reason | Rows | Examples |
|---|---|---|
| Gulf places with no proof or market plan (Qatar, Saudi Arabia, Oman, Bahrain, Kuwait, GCC) | 171 | web design company in doha; software company in riyadh |
| Product, brand or listicle searches | 112 | erp software in dubai; best crm software in india; billing software in kerala; hospital management software |
| Watch only (Kochi, national and localised heads) | 57 | website development company in kochi; custom erp development; ai automation agency (K118) |
| National or global heads, and the offshore decision (IT-15) | 43 | web design company in india; flutter app development company; offshore software development company in india |
| Partner statuses we don't hold | 27 | odoo partner in dubai; zoho crm partner in kerala; google workspace partner |
| Job seekers and lists | 22 | it companies in kochi; software companies in technopark |
| Outside what we can prove or offer | 17 | digital transformation company; lms development company; cloud migration services; Trivandrum pages |
| Candidate posts with no owner yet | 3 | erp implementation; mobile app development cost in india |

### 4.5 Cannibalisation and conflict check (against SEO-KEYWORDS and pushes 22 to 24)

| # | Risk | Where | Resolution | Who decides |
|---|---|---|---|---|
| C1 | The web pillar uses the Calicut page's phrase ("As a web design company in Calicut") | web pillar intro | 24a-5 changes it to Kerala (rule 2) | done in 24a |
| C2 | Pillar cost FAQs ask the same question as a live cost post: web ("How much does website development cost in Kerala?" vs A2), CRM (vs B11's CRM FAQ), e-commerce (vs A2's e-commerce FAQ), software and AI (24a-11, vs B11 and N3) | five pillars | keep (the FAQs link the posts), but watch each pillar's Search Console row: if a pillar shows for its cost query instead of the post, reword the FAQ question to the buyer's angle ("What changes the price of a website in Kerala?") and keep the link | Claude Code at the 1 Dec read |
| C3 | "best software company in kerala": rule 1 gives the singular to the money page; C11's H2 quotes it ("What should 'best software company in Kerala' mean?") | software pillar vs C11 | keep the pillar as owner; watch which URL Google shows; reword C11's H2 on its next refresh if C11 takes the pillar's query | 1 Dec |
| C4 | "ai development company in kerala" has no owner; KW §1.2 gives "ai software development services in kerala" to the software pillar | AI page vs software pillar | one owner, the AI page (the same AI lists rank for both "ai development" and "ai automation" in Kerala); move the KW phrase with it | plan stage, then KW §1.2 |
| C5 | The IT support title names the UAE ("in Kerala & UAE") while KW §1.2 says "it support for uae businesses (one sentence)" and rule 4 sends Dubai service intents to `.ae` | `/services/it-support` | IT-12 | founder |
| C6 | "crm implementation": CP8 (push 22) owns the informational; the CRM pillar may carry it only as an FAQ line, never an H2 | CRM pillar vs CP8 | as stated | push 24b copy check |
| C7 | "real estate crm": A5 owns "real estate crm kerala"; the CRM pillar's FAQ "Do you build real estate CRMs in Kerala?" is a hiring question | CRM pillar vs A5 | distinct intents; watch | 1 Dec |
| C8 | Education CRM: push 23's study abroad page has a "counselling CRM" section | push 23 vs xale.in | the spec already keeps "crm" out of its title, H1 and keyword; CRM-EDU stays xale.in's | none |
| C9 | "ai consultant in kerala" (person page, push 22) vs the AI page | | person vs company: the AI page never says "consultant" in a title or H2 | none |
| C10 | CW4 (Keyword Planner, city versions) re-measures 9 IT phrases the IT run (G25) measures: web design company in kozhikode and in kochi, website development company in calicut, ecommerce website development company in calicut, crm development company in calicut and in kochi, software development company in calicut and in kochi, mobile app development company in kochi | `docs/prompts/cowork-keyword-planner-cities-2026-10.md` | drop them from CW4 if G25 returns first (or keep as a cross-check) | plan stage |
| C11 | 24b-1's question H2s were worded on 7 Oct data (some phrases had no data) | web, e-commerce, UI/UX, CRM, software, AI pages | before 24b builds, set each H2's phrase to its cluster's top-band phrase from G25 (IT-5, IT-7, IT-8, IT-10) | push 24b |
| C12 | The Dubai hub lists only branding, packaging, social and AI video, though ZAJEL's web, portal, app UI and IT support are published UAE work | `locations.ts` Dubai `services` | add web development, custom software, UI/UX and IT support to that list (links, not H2s, so rule 4 holds) | plan stage |

### 4.6 How this folds into pushes 22 to 24

- **Push 22:** no change. The person page owns "ai consultant in kerala"; CP8 owns "crm implementation"; CP1 ("how to use ai in business operations") is informational and stays apart from the AI page.
- **Push 23:** no change. Education CRM searches stay with xale.in.
- **Push 24a:** 24a-5 (web retitle) stands, re-tested by IT-1 if G25 lands before the build; 24a-11 (cost FAQs) stands, watched by C2; 24a-9's metas for e-commerce, UI/UX and IT support are unaffected.
- **Push 24b:** 24b-1's H2 phrases are superseded by the G25 top-band phrase where the data differ (C11); 24b-9 (custom software on the Xale and ReelsBuddy studies) is consistent with SW-KL; 24b-2 keeps the app page off site-wide lists until D22.
- **SpiderWorks tracker rows** K113 (website development company in kerala), K114 (web design company in kochi), K118 (ai automation agency) and K119 (custom crm development) match the clusters here.

### 4.7 Changes this implies for SEO-KEYWORDS (proposals for the plan stage, not applied)

1. §1.2 web row: add "custom website development company in kerala", "web development company in kerala", "website developers in kerala" (secondary).
2. §1.2 software row: add "erp software company in kerala" (vendor phrase, secondary), "custom erp development in kerala", "erp solutions in kerala", "erp implementation in kerala" (FAQ), "b2b portal development", "customer portal development"; move "ai software development services in kerala" to the AI row if C4 is agreed.
3. §1.2 AI row: add "ai development company in kerala", "ai chatbot development in kerala" (FAQ), "whatsapp chatbot development company".
4. §1.2 CRM row: add "crm solutions in kerala", "crm implementation in kerala" (FAQ only), "zoho crm implementation" (FAQ, no partner claim).
5. §1.2 IT support row: record the outcome of IT-12.
6. §3 skip list: add partner-status searches (Odoo, Zoho, HubSpot, Salesforce, SAP Business One, Google Workspace, Microsoft 365, Shopify), "it services company in kerala", industry ERP and business software products, WhatsApp API provider searches, "digital transformation company", and "GCC" phrases measured from India.
7. A cross-domain line: CRM, AI CRM and AI telecaller product searches belong to xale.in.

---

## 5. Decision thresholds for when the ranges come back

### 5.1 Reading the ranges

- Ranges, not counts: 10 to 100, 100 to 1K, 1K to 10K, 10K to 100K. For sums use Planner's own midpoints (50, 500, 5,000, 50,000), 5 for 0 to 10, nothing for no data; sums show proportions, not traffic.
- **"No data" is not zero** for small local phrases: "packaging design company in kerala" had no data on 7 Oct while our page ranked #6 and brought enquiries. Search Console decides those.
- City locations come back as no data on this account (CW4's note), so city phrases are read at Kerala state level.
- A Gulf location counts everyone searching from that country, expats included. **Kerala and India phrases in the UAE run are the India-bridge signal:** "web design company in kerala" searched from the UAE means Gulf Malayalis or Gulf firms looking for a Kerala vendor (IT-15).
- "GCC" phrases from India mix in Global Capability Centres; read them from the Gulf runs only.
- Planner pools close variants: identical ranges, competition and bids across wordings are one pool (count once). The 7 Oct run showed this ("educational marketing agency" merged into "education marketing agency").
- Run 6 combines Oman, Bahrain and Kuwait and can't be split.
- If Cowork splits the paste in two (PART 1 and PART 2), check both halves have all six locations before comparing.

**What the 8 Oct run added (measured):**
- **Pools are real and common:** 81 of the 466 India phrases with data sit in 34 multi-phrase pools (identical range, competition and bids): web/website, design/designing and, in some places, company/agency. Planner even pools design with development at UAE country level ("web design company in uae" = "web development company in uae") but not in Kerala or Dubai.
- **Pools can mislabel:** "website redesign services" carries the "web design services" pool (identical in every location), so its India 1K to 10K is not redesign demand.
- **No data is common for long builds:** 242 of the 708 have no data anywhere, mostly "custom ... development", "bespoke", "<service> development company in <city>", "ai crm / erp in <place>" and partner wordings.
- **The export's location rows split a combined location:** Oman, Bahrain and Kuwait = 44% Kuwait, 36% Oman, 20% Bahrain of the summed midpoints; the Arabic run = 93% Saudi Arabia, 6% UAE, 1% Qatar.
- **Bare phrases are localised:** "web design company" searched in Kerala (100 to 1K) or the UAE (100 to 1K, Rs 1,168) is answered by local results; Discover's bare forms ("mobile app developers", "website development", "web design") are 1K to 10K in Kerala and the UAE. `demand-clusters.csv` gives them their own `@KL` and `@UAE` rows.
- **Bids separate buyers from job seekers:** median hiring bid Rs 113 (Kerala), Rs 150 (India), Rs 1,580 (UAE); job-seeker phrases Rs 48 (Kerala) and Rs 53 (India).

### 5.2 The ladder

| What we'd build | Needs all of these |
|---|---|
| **A new city, country or service page** | the head phrase at **100 to 1K or more in the page's own market** (Kerala state for a Kerala city; the country for a Gulf page); its proof gate passes (SEO-PRACTICES §2.3 and §2.4, `gates.ts`); a distinct intent, shown by dedicated pages ranking in a result-page read; under the cap (12 indexed geo pages on `.in`; 4 used); and, for city pages, 28 days of indexed data on the last one (SpiderWorks plan L1). Gulf pages only on `.ae` (D42, D48), never as `.in` country pages |
| **A title or H1 phrase change on an existing page** | the new phrase at least **one band above** the current primary in the same location, and the page's own Search Console row shows no top-20 position for the current primary (PRACTICES §10). Same band: the tie-breaks in 5.4, and keep the live wording if still tied |
| **A question H2** (24b-1 style) | the cluster's top-band phrase not already in the title, at **10 to 100 or more**; at 100 to 1K or more it is required |
| **An FAQ or a deliverable line** | **10 to 100 or more** in the page's market, same intent as the page |
| **A copy mention only** | no data but on the page's intent (founder phrases, tracked "to show") |
| **A post** | a price, how-to, comparison or question intent at **100 to 1K or more in India** (or the target country), no live owner, and a first-party element (CONTENT-AUTHORING §1); never a "[service] company [place]" head |
| **Nothing** | job, student, brand, product (unless xale.in takes it), partner statuses we don't hold, Gulf places without proof, and no data in all six locations |

### 5.3 The decisions the run settles: measured ranges and outcomes (8 Oct run, read 9 Oct 00:00 to 00:50 IST)

Ranges are "India / Kerala" unless a location is named; bids are top-of-page (high) in rupees; "pool" = identical Planner figures across wordings. The 23:06 hypotheses are superseded; the thresholds are unchanged.

| ID | Question | Measured | Threshold | Outcome |
|---|---|---|---|---|
| IT-1 | Web pillar title (D53j, 24a-5) | web design company in kerala = website design = website designing (one pool): 1K to 10K / 1K to 10K (Rs 107 to 114, competition 7). web / website development company in kerala (one pool): 100 to 1K / 100 to 1K (Rs 91 to 95). website developers in kerala 100 to 1K (Rs 171). Trends, Kerala: web design 52, website development 15 | retitle only if one band above every other wording | **Passes.** 24a-5 stands ("Web Design Company in Kerala") after its own Search Console check (PRACTICES §10); "website development company in Kerala" keeps the kicker or an H2 |
| IT-2 | "custom website development" | custom website development company in kerala: **no data** (every place version too). Bare custom website development = custom web development: India 100 to 1K (Rs 110), Kerala 10 to 100. custom website development company: India 100 to 1K (Rs 228) | 10 to 100 or more: a deliverable titled "Custom website development" and the phrase once in the intro | **Deliverable plus one intro line** on the web pillar. No H2, no page |
| IT-3 | Kochi web | web design company in kochi = website design company in kochi: 1K to 10K in Kerala (Rs 119). web / website development company in kochi: 100 to 1K (Rs 133) | 100 to 1K **and** 3 Kochi web case studies **and** D25 | **Demand passes, proof fails** (2 Kochi web clients at most). The largest Kerala city opportunity; it waits on D25 and D51j |
| IT-4 | Calicut software page | software development company in calicut: 10 to 100 (Rs 60). Kozhikode, custom software, custom ERP, ERP and web-application Calicut wordings: no data | build at 100 to 1K and 3 builds; at 10 to 100 or less, off the plan | **Off the plan.** The software pillar keeps "Calicut" in its H1 kicker (rule 2) |
| IT-5 | Software pillar wording | software development company in kerala 100 to 1K / 100 to 1K (Rs 33 to 39, competition 9: job seekers mixed in). custom software development company in kerala, saas, bespoke and "services in kerala": no data. erp software in kerala 100 to 1K (vendor choice). Bare "custom software development company" searched in Kerala: 100 to 1K (Rs 299) | title changes only if an ERP phrase is a band above every software phrase | **Keep the title.** 24b-1's H2 carries "software development company in Kerala" |
| IT-6 | A dedicated ERP page | Kerala-named ERP midpoint sum 700 (erp software in kerala 100 to 1K plus four at 10 to 100). Build wordings in India: custom erp software, erp development company, erp software development, erp implementation services (Rs 1,973) at 100 to 1K each | summed 500 or more in Kerala **and** 3 ERP proofs | **Demand passes; client proof fails.** ERP proof is our own: ReelsBuddy's ERP (a Marketlube company: sales, projects, file sharing, HR, accounts and auditing, web app plus private team app) and our accounting software (described, never shown). Whether own builds count for a service-page gate is a decision for the plan (D53d keeps them out of city gates). Until then ERP stays on the software pillar |
| IT-7 | CRM pillar wording | crm development company in kerala, custom crm development in kerala, crm solutions in kerala, crm implementation in kerala: **no data**. India: crm development company 100 to 1K (Rs 920), custom crm development 100 to 1K (Rs 291). crm software in kerala 10 to 100 | title stays unless the company phrase is a band above; CRM product rows at 100 to 1K or more go to Xale's team | **Keep the title.** Note to Xale's team (O3): crm software 1K to 10K in Kerala; education crm 100 to 1K in India (Rs 1,591); crm for schools 100 to 1K; ai voice agent 1K to 10K in India (xale.in calls its telecaller "an AI voice agent") |
| IT-8 | AI page wording and owner | ai development company in kerala, ai automation agency in kerala, ai chatbot development in kerala: **no data**. Bare "ai development company" searched in Kerala 100 to 1K (Rs 168; India 1K to 10K, Rs 248); "ai automation company" 10 to 100 in Kerala (Rs 62); Discover "ai automation" 100 to 1K in Kerala | retitle if "ai development company in kerala" is a band above the automation phrases | **Keep the title** (both no data). C4 applies: the AI page owns "ai development company". Put "AI development" in the H1 kicker or the 24b-1 H2: as searched in Kerala it is a band above "ai automation company" |
| IT-9 | App page (D22) | mobile app development company in kerala 100 to 1K (Rs 129, competition 4); the Calicut wording 10 to 100. Bare "mobile app development company" searched in Kerala 100 to 1K; Discover "mobile app developers / mobile app development" 1K to 10K in Kerala | lift noindex when D22 is yes with store links for 2 shipped apps | **Demand passes.** The founder answered D22 on 8 Oct ("dont question it"; round 2: no store links or screenshots, describe Xale's app and ReelsBuddy's private app). Replacing "store links" with "proof described on the page" is a gate change the plan must record. Title once indexable: "Mobile App Development Company in Calicut, Kerala" (49) |
| IT-10 | E-commerce wording | ecommerce website development company in kerala 10 to 100 / 10 to 100; shopify development company in kerala and the Calicut wording: no data | the H2 uses the higher; tie: the e-commerce wording | **As planned:** the e-commerce wording; N21 stays the lever |
| IT-11 | UI/UX | ui ux design company in kerala 10 to 100 / 10 to 100. Discover: bare "ui design" and "ux design" 100 to 1K in Kerala (Rs 73 to 76; students mixed in) | 100 to 1K for a proof pass | **Nothing** |
| IT-12 | UAE in the IT support title | managed it services in dubai 100 to 1K in the UAE (Rs 4,562); it support company in dubai 100 to 1K (Rs 1,962); it support company in uae 10 to 100. Kerala: it support company in kerala and managed it services in kerala no data; Discover "it support" 100 to 1K in Kerala and in the UAE | at 100 to 1K or more: keep "UAE" only on the founder's explicit exception to rule 4, else `.ae` | **Fires.** Founder decision: an exception to rule 4 for IT support (remote support for ZAJEL is on file, reported by our team), or "UAE" becomes one sentence and Dubai IT support waits for `.ae` |
| IT-13 | Gulf service intents (UAE) | heads 1K to 10K in the UAE: five web pools (Rs 1,548 to 1,965), three app pools (Rs 3,162 to 5,454), software company in dubai (Rs 659), it company in dubai (Rs 641). Mid-tail: custom website development company in dubai **no data**, corporate website development company in dubai 0 to 10, custom software development company in dubai 100 to 1K (no bid) | input to D42 and D48; mid-tail first, heads after a licensed Dubai office | **Heads confirmed; the planned mid-tail has no demand.** A `.ae` v0 would have to compete on heads (address) or on bare phrases localised in the UAE. Record for D48 (1 Dec) |
| IT-14 | Qatar, Saudi Arabia, Oman, Bahrain, Kuwait | Qatar: nothing above 100 to 1K (web design in doha or qatar pool Rs 479; web development company in qatar Rs 1,104). Saudi: web, software and apps 100 to 1K (app bids Rs 11,389 to 12,649). OBK: web design 100 to 1K per country; software company in kuwait and in oman 100 to 1K | volume never opens a page | **Unchanged.** Record for D48 |
| IT-15 | The India bridge | UAE: 96 Kerala- or India-named phrases at 10 to 100 each (midpoint 4,835, floor 960), none at 100 to 1K; bids Rs 1,183 to 7,013 (software company in india Rs 7,013; mobile app development company in india Rs 6,608; web development company in kerala Rs 2,035). Qatar, Saudi, OBK: 73 to 78 phrases each at 10 to 100 | summed 500 or more: one FAQ on web and software; a page needs its head at 100 to 1K in the UAE and 3 Gulf IT proofs | **FAQ yes** (web and software pillars, linking C24 and the ZAJEL study). **Page no** |
| IT-16 | Posts | erp implementation 1K to 10K in India (Rs 163). ecommerce website development cost in india 100 to 1K. mobile app development cost in india 100 to 1K, Discover "cost to develop an app" 1K to 10K. crm development cost 10 to 100. odoo pricing 1K to 10K in the UAE and India; Zoho price wordings 1K to 10K in India. customs clearance software 10 to 100 | per post | **ERP implementation post: yes. App cost post: yes** (D22 answered). E-commerce cost: wait for A2's 60-day read. CRM cost post: no. **B14's refresh moves up**; an Odoo cost comparison is a candidate (IT-22). Customs-portal post: no |
| IT-17 | Product intent | crm software 10K to 100K India, 1K to 10K UAE and Saudi; erp software and erp system 10K to 100K India, 1K to 10K UAE; billing software 10K to 100K India | never a marketlube.in target | **Unchanged.** CRM product rows to xale.in (O3) |
| IT-18 | Job, student, brand, partner | it companies in kochi and in calicut 1K to 10K in Kerala (Rs 42 to 50); odoo partner 100 to 1K in Kerala, 1K to 10K in India | nothing at any volume | **Unchanged** |
| IT-19 | Business Profile category (D3) | software company near me 10K to 100K / 100 to 1K (Rs 53 to 57, competition 6 to 10); bare software company 100 to 1K in Kerala (Rs 56) | 100 to 1K or more: evidence for "Software company" | **Threshold met, evidence weak:** the bids say job seekers. D3 stays the founder's call |
| IT-20 | National heads | web, software, IT, CRM and ERP heads 1K to 10K or 10K to 100K in India | watch; one copy line on the Kerala page when a national mid-tail phrase is 100 to 1K in India and its Kerala form has no data | **Copy lines earned:** custom crm development, crm development company (CRM page); erp development company, saas development company, mvp development company, web application development company, ai integration services (software page); custom website development company (web pillar); ai development company (AI page) |
| IT-21 (new) | UAE web page wording, when `.ae` opens | Dubai design pool 1K to 10K (Rs 1,674) and development pool 1K to 10K (Rs 1,676): same band. Trends, UAE: web design 55, website design 56, web development 43, website development 27 | tie-break by Trends | "Web Design" leads the title; "Development" in the H1 or kicker |
| IT-22 (new) | Odoo and Zoho comparison | odoo pricing 1K to 10K in the UAE (Rs 513) and India; odoo crm, erp and enterprise pricing 100 to 1K in India; Zoho price, crm cost, creator, inventory and erp pricing 1K to 10K each in India, 100 to 1K in the UAE; zoho competitors 100 to 1K in India. No "odoo alternative" or "odoo vs" idea surfaced | a comparison page only with Odoo's and Zoho's own published prices, dated, our builds as the alternative, and no partner wording | **Candidate.** The plan chooses between B14's refresh and a dedicated Odoo cost-and-alternative page; round 2 measures the alternative and "vs" wordings first |

### 5.4 Breaking ties inside a range

1. **Pools first:** identical range, competition and bids across wordings are one pool; keep the wording Google autocompletes from that location.
2. **Competition index** (0 to 100, in the export) and the **top-of-page bid high**: more advertisers and higher bids mean more buyers ("erp software company in kerala" at 10 to 100 carries a ₹410 bid high: a small but valuable search).
3. **Direction:** three-month and year-on-year change (the 7 Oct row for "web design company in calicut" shows -90% on both, worth a Trends check before leaning on it).
4. **Google Trends**, same location, one request for the competing wordings (Cowork step 4 of G25).
5. **Search Console impressions** for the page and the query, once the page has 28 days indexed.
6. **Autocomplete** from the location.
7. **The live wording** wins a remaining tie (don't break what ranks).

### 5.5 Ordering work inside one decision class (optional; the weights are my assumptions)

Score = band midpoint in the page's market × intent weight (hire 1, price 0.5, learn 0.3, product, job, brand 0) × proof factor (gate passes 1, partly 0.5, none 0) × result-page factor (0.7 where directories hold 5 or more of the top 10, since a directory profile may be the faster way onto that page; else 1). Use it only to order work, never to override the ladder.

---

## 6. What the 708 miss

### 6.1 What the Discover runs should catch (G25 step 2)

| Seed set and location | Likely to surface | Unlikely to surface |
|---|---|---|
| Set 1, Kerala and India | "website designing company in calicut" and "in kochi", "web designers", "website making", price wording ("charges", "how much does a website cost") | district places (Malappuram, Kannur), industry website types |
| Set 1, UAE and Gulf | Dubai wording ("web design dubai price", "website design packages", "web designers in dubai", "shopify agency dubai"), Doha, Riyadh and Muscat variants | the India-bridge phrases ("hire developers in india"), "bespoke website design dubai" |
| Set 2, Kerala and India | ERP and CRM brands (Tally, Odoo, Zoho, LeadSquared), "billing software", "crm for real estate", AI chatbot tools | Kerala finance software (chit fund, gold loan, nidhi), Malayalam AI |
| Set 2, UAE and Gulf | ERP vendors, Odoo partner wording, "erp companies in dubai", e-invoicing software, "it services" variants | "IT AMC" wording, Arabic chatbots, ZATCA integration work, customs declaration software |

When the Discover files come back, classify every idea with the intents in section 3 (as the 7 Oct analysis did) and promote only hire, price or learn ideas at 10 to 100 or more in the right location, for a service we offer, with no owner yet.

**Result (8 Oct run, classified 9 Oct):** 13,207 ideas; 3,291 at 100 to 1K or more somewhere, in 2,414 Planner pools. Buyer share (hire, bare service nouns, price, partner): Kerala 15%, India 6%, UAE 18%, gcc5 19%; consumer AI chat, vendor brands and products fill the rest. What it added: the bare and "developers / services" forms that carry the localised volume (mobile app developers 1K to 10K in Kerala and the UAE; website development 1K to 10K in Kerala and the UAE and 10K to 100K in gcc5); IT support, consulting and services heads (100 to 1K in Kerala and the UAE); app and web cost wordings (cost to develop an app, web design cost: 1K to 10K in India); Odoo and Zoho pricing (odoo pricing 1K to 10K in the UAE); industry app and software builds (healthcare app development company 1K to 10K in India); ERP and CRM build wordings (erp implementation services, crm software development, custom crm); partner and freelancer wordings. It surfaced only 12 of the 168 round-2 rows. Full lists: `demand.md` §6.

### 6.2 Round 2 after the run: what to measure next (9 Oct)

Same settings as G25 (Google only, last 12 months, all languages for historical metrics), locations Kerala, India, UAE, Qatar, Saudi Arabia, Oman + Bahrain + Kuwait. Already measured by Discover and dropped from round 2: odoo pricing, zoho crm pricing, erpnext, tally erp, best crm software, free crm software, telecalling crm, crm for clinics, real estate website design, shopify store development, custom erp software development, custom erp development company.

**Priority A (decides a page, a section or a post):**
1. **Odoo and Zoho comparison (IT-22):** odoo alternative, odoo alternatives, odoo vs custom erp, custom erp vs odoo, odoo vs zoho, odoo vs tally, odoo implementation cost uae, odoo price uae, odoo license cost, zoho alternative, zoho crm alternative, zoho one pricing, erp cost in uae, erp price dubai.
2. **The founder's AI builds (round 2 answers, 8 Oct):** ai voice agent development, ai voice agent company, ai calling agent, ai telecaller, ai receptionist, ai receptionist for clinics, ai receptionist for schools, ai phone answering service, ai proposal generator, proposal software, quotation software, quotation maker, invoice generator, automatic invoice software, ai crm development, custom ai crm, ai erp development, ai business analytics, whatsapp ai agent, malayalam voice bot.
3. **Builds from our own modules** (ReelsBuddy's ERP: sales, projects, file sharing, HR, accounts and auditing; our accounting software: daybook, ledger, receivables, branch-wise P&L, budget planner, commission): custom accounting software, accounting software development company, custom billing software, billing software development, branch accounting software, multi branch accounting software, sales management software development, project management software development, hr software development, document management system development, commission management software, budget planning software.
4. **Apps:** app developers in calicut, flutter app development company in kerala, app development cost in kerala, app development cost in dubai, mobile app development cost in uae.
5. **UAE wording for `.ae` (IT-13, IT-21):** web design and development company in dubai, web designers in dubai, website design packages dubai, how much does a website cost in dubai, software house in dubai, software solutions company in dubai, it support services dubai, it amc dubai, managed it services abu dhabi, shopify agency dubai, arabic website design dubai.
6. **India bridge (IT-15):** software development company in india for uae, indian software company in dubai, hire developers in india, offshore development center in kerala, outsource web development to india, kerala software company in dubai.
7. **Kerala wording:** website making company in kerala, website designers in kerala, web designers in calicut, website designing company in calicut, web design company in malappuram, it support in calicut, it amc kerala, computer amc calicut.
8. **Price:** website development charges in kerala, how much does a website cost in india, crm cost in india, erp cost in india, custom erp cost.

**Priority B:** the rest of the 23:06 list below (more Gulf and Kerala places, industry software, portal types), measured only when its market or proof opens.

### 6.2b The 23:06 round-2 list (168 rows in the CSV, action `round-2`; 57 priority A)

Priority A, grouped (owner if it measures in brackets):
- **Gulf wording:** bespoke website design dubai; bespoke web development dubai; custom website design dubai; website design services dubai; web development services uae; web designers in dubai; software house in dubai; software solutions company in dubai; website design packages dubai; how much does a website cost in dubai; shopify agency dubai; arabic website design dubai (all `.ae`); it amc dubai; it amc services in uae; it support services dubai (the IT support page, IT-12); peppol uae; uae e-invoicing accredited service provider (C23); arabic ai chatbot (no owner: no Arabic AI proof); customs declaration software (ZAJEL-adjacent).
- **India bridge:** software development company in india for uae; indian software company in dubai; hire developers in india; offshore development center in kerala; outsource web development to india (C24).
- **Kerala and India wording:** website making company in kerala; website designers in kerala (web pillar); web designers in calicut; website designing company in calicut (Calicut page); web design company in malappuram; website development company in malappuram (no page: KW §1.5's next geo, gated on 3 clients); school website design (`/industries/education`, KW §1.4); ai company in kerala; malayalam ai chatbot; malayalam voice bot; whatsapp automation (AI page: Xale AI's Malayalam is a real differentiator); chatgpt integration (software pillar); it support services in kerala; it amc kerala (IT support page); web portal development company in kerala (software pillar).
- **Price:** website making cost in kerala; ecommerce website cost in kerala; website development charges in kerala; how much does a website cost in india (A2); crm cost in india; custom erp cost (B11); erp cost in india (B14); app development cost in kerala (no owner while the app page is gated).
- **The founder's AI-powered CRM and ERP, as builds:** custom ai crm; ai crm development; ai crm development company (CRM pillar); ai erp development; ai erp solutions (software pillar); custom erp development company (watch).
- **Product with an angle of ours:** telecalling crm (xale.in); admission management system (xale.in); chit fund software; gold loan software (the withheld Branch Accounts CRM client is a multi-branch finance business, so Kerala finance software is worth sizing; no target without a nameable client).

Priority B (111) covers more Gulf places (Ajman, Ras Al Khaimah, Al Ain, Dammam, Manama), more Kerala districts, the product brands that size the product pool (Zoho CRM, Tally ERP, ERPNext, Odoo pricing), industry software (clinic, hotel, jewellery, typing centre, manpower, car rental, fleet) and portal types (student, dealer, vendor portals, dashboards).

**Suggested round-2 run:** the same settings as G25 (English, Google only, last 12 months), locations Kerala, India, UAE and Qatar + Saudi Arabia + Oman + Bahrain + Kuwait; plus Discover's "Start with a website" on two or three Gulf competitors' service pages (for example webcastle.ae's e-commerce page and a Doha firm's software page) to collect the wording Gulf buyers meet. Optional: Malayalam spellings of "website" and "software" if Cowork can type them.

### 6.3 Deliberately left out

"cheap" or "affordable" (KW §3), freelancer searches, Magento (not offered), white-label web development (declined, KW §1.6), CCTV and networking (not offered), "free website", course and internship searches.

---

## 7. Assumptions and what I could not verify

- **The run is back (8 Oct, 23:35 IST):** section 5.3 now uses measured ranges; ranges are bands, not counts (the account has no ad spend), and historical metrics are all-language. The value scores and proof factors in `demand.md` are my judgement and only order work.
- **Result pages are DuckDuckGo (Bing) through the sibling agents' captures**, India and "Arabia, English" regions on 8 Oct, not Google and not Kozhikode- or Dubai-located. They show what kind of page ranks, not our Google position.
- Intent for phrases whose results were not read is my reading, marked "assumption" in the CSV note (for example "software company in kerala", "it services company in kerala", "erp software in kerala").
- **Partner statuses:** none is on file (Zoho, Odoo, Shopify, HubSpot, Salesforce, SAP, Google Workspace, Microsoft); I assumed none exists. If one does, the PARTNER rows can be revisited.
- I assumed Marketlube doesn't sell staff augmentation ("dedicated development team") or Odoo customisation: neither is on the site.
- xale.in's page list was not re-read for this map; the xale.in owners rest on SEO-KEYWORDS §1.2 and §1.4 and the push 23 spec.
- The proof table repeats the site's and the register's labels; I checked no client fact anew.
- The CSV's 7 Oct figures come from the LIST exports (UTF-16) and Cowork's summary, which agree.
- One process slip: while checking CW4's list I redirected a command's output to a scratch file under `/tmp` for a moment (empty, deleted at once). Nothing else was written outside this folder.

---

## Appendix: codes in `clusters.csv`

**intent:** hire · product · price · learn · job · student · brand (section 3).
**action:** `keep` (an existing page owns it) · `keep+24a`, `keep+24b`, `keep+22` (owned, and that push changes the page) · `keep (flag)` (owned, with a conflict to decide) · `section?` (a section, deliverable or FAQ if the threshold is met) · `page-gated` (a page that exists or is planned but held by its gate) · `post-live`, `post-planned` (a live or push 22 post owns it) · `post?` (candidate post, IT-16) · `xale.in` · `ae-gated` (marketlube.ae, D42 and D48) · `gbp` (Business Profile) · `watch` (tracked, not targeted) · `skip` (not targeted; reason in the note) · `round-2` (not measured yet).
**cluster names:** service (WEB, ECOM, WEBAPP, SW, ERP, CRM, AI, APP, IT, UIUX, PORTAL, PRICE) then market: KL Kerala, CLT Calicut and Kozhikode, KOCHI, TVM, IN India, UAE, QA Qatar, KSA Saudi Arabia, OBK Oman, Bahrain and Kuwait, GCC, HEAD (no place); `-PROD` marks product intent.
**owner_page:** a marketlube.in path; a post as `/blog/<slug> (registry ID)`; `xale.in`; `marketlube.ae (gated)`; `Business Profile`; `none`. For round-2 rows it is the owner the phrase would get if it measures.
