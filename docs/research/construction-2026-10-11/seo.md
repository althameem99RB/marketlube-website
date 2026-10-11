# Construction ERP: what people search, who ranks, the gaps, and the page plan (SEO)

**Researched 11 Oct 2026 for the construction ERP proposal (name not chosen; written `Lintora` below).** Planning only: nothing in the repo, the live site or any account was changed. Models: `docs/research/pets-2026-10-11/seo.md` and `docs/research/dental-2026-10-11/seo.md`, with `docs/research/dental-2026-10-11/plan.md` §7 for the post rules. House rules: `docs/SEO-PRACTICES.md`, `docs/SEO-KEYWORDS.md`, `docs/SEO-BLOG-PLAN.md`, `scripts/routes.json`. The name check is another researcher's file.

**How this was done, and its limits (read this first).**

- All searches were made with WebSearch on 11 Oct 2026 (about 50 searches: English, plus three in Arabic). WebSearch is a US index that returns a short list and a summary. **It is not Google's order and not a Kerala or Gulf view.** Every "who came back" list below means "seen in web search, read 11 Oct 2026", never a ranking position.
- Opening pages did not work this run: WebFetch failed on DNS (`getaddrinfo ENOTFOUND` on the first vendor tried), and the proxy refused Google autocomplete, DuckDuckGo and Bing with a 403. So there are **no autocomplete suggestions and no People Also Ask boxes** here. Facts come from search result titles and summaries.
- Tags: **[search extract]** read only in a search result summary, page not opened; **[repo]** already in this repo; **[verify]** not confirmed, or sources disagree; read it at the source before it goes on a page. Sources are numbered S1 to S83 in section 10 (S83 added after the review) (publisher, page title, address, all read 11 Oct 2026).
- **Volumes: some are measured.** Keyword Planner IT round 1 (run 8 Oct 2026, Google only, 1 Sep 2025 to 31 Aug 2026, ranges) already holds a few construction phrases in its "Discover new keywords" file and its main table (S1). They are in section 1.1. **Every other phrase in this file is "volume not measured".** Section 8 lists the phrases for the next run.

---

## The answer in brief

1. **"Construction ERP software" is a real Indian search.** Keyword Planner put it at 1K to 10K a month in India (Low competition, top bid ₹290), with "construction erp" and "construction crm" at 100 to 1K. Kerala, the UAE and the other five Gulf states show 10 to 100 for every construction phrase measured, and "erp for construction company in dubai" had no data at all (S1). So the head phrase is national, and place phrases are small: the case for one page and no place pages is in the data, not only in our rules.
2. **India's results are lists, directories and one content farm.** One vendor site (constructionestimatorindia.com) answers almost every India search we ran (ERP, management software, BOQ, RA bills, CRM, GST, BOQ templates, even "Construction ERP Software in Dubai & UAE 2026") with near-identical "Best ... 2026" and "Top 10 ... 2026" posts (S6). The rest are SourceForge, Capterra India and SoftwareSuggest directories (S7 to S9), Tally's construction ERP page (S2), CivitBUILD (S3), Highrise (S4) and Powerplay, the Indian site app (S10 to S12).
3. **Kerala, Kochi and Calicut: almost empty, and what is there is thin.** Seen: CloudHouse in Thrissur ("Kochi's #1", custom ERP from ₹2.5 lakh, S14), Astral's Buildsmart on IndiaMART city listings (₹2,00,000 and ₹3,50,000 shown, S15), Sesame's BPIS in Kozhikode on IndiaMART (S16), Catalist, a Kerala Startup Mission startup in Aluva (S17), and Codingclave's swapped-name "builder crm software in kochi" and "in thiruvananthapuram" pages (S19). **No page seen names the 1% workers' cess, K-RERA progress reports, guest worker registration or the monsoon.**
4. **The Gulf is vendors, implementers and template pages.** UAE: FirstBit (general cloud ERP from AED 475 a month, S52), Dynamics Axis ("FTA accredited", S53), Emeron (Arabic and English, S54), Archdesk (S55), Procore's Middle East entry (S56). Saudi Arabia: DANAOS ProjectVIEW (S60) and Sendan's city by ERP brand by industry pages that each claim "100% ZATCA Phase 2" (S59). Qatar: SkyStruct and an Odoo-based "Qatar's first construction ERP" (S70). Kuwait, Oman and Bahrain: no construction software vendor page seen at all.
5. **The gaps are 2026 rules and money, not features.** No construction software page seen covers: the UAE's WPS rule from 1 June 2026 (wages by the 1st, S47); Qatar's WPS change of 8 Sep 2026 (S68); Kuwait's new wage payment system of late Sep 2026 (S71); Bahrain's mandatory LMRA WPS from Feb 2026 (S73); the summer midday bans inside an attendance module (S48, S49, S69); Saudi Arabia's Nitaqat rule counting only Qiwa-documented contracts from 15 Apr 2026 (S63); the Kerala High Court's Aug 2026 ruling that the 1% cess falls on construction cost, not contract value (S30); or worker privacy when clients watch a live site camera (S39, S41, S46).
6. **Page: `/proposals/construction-erp-software`.** Title `Lintora: Construction ERP for Contractors and Builders` (47 characters plus the name). One page; places only in its country table and in posts.
7. **Eight posts:** cost in India (CN1), Kerala (CN2), UAE (CN3), Saudi Arabia (CN4), RA bills and retention (CN5), GCC payroll and summer hours (CN6), ERP or site app (CN7), live site cameras and privacy (CN8). No "construction CRM for builders" post: `/blog/real-estate-crm-kerala` already owns that buyer and journey. (After the review, two more are being written to meet the founder's brief: CN9, a CRM for contractors from enquiry to a signed job, and CN10, software costs across the six GCC countries; `plan.md` §7.)
8. **Never:** a page per place, a page per wording, feature sub-pages of the proposal, or a "best construction software" list.

---

## 1. What people search

### 1.1 What Keyword Planner already measured (S1; Google only, 1 Sep 2025 to 31 Aug 2026; ranges; bids in INR)

"Discover" rows are English-only ideas from seed set 2 (ERP, CRM, AI, IT); "gcc5" is Qatar, Saudi Arabia, Oman, Bahrain and Kuwait together. "Main table" rows are Historical metrics, all languages, six locations (obk = Oman, Bahrain and Kuwait together).

| Phrase | India | Kerala | UAE | GCC5 / Qatar, Saudi, OBK | Top bid India · UAE · Gulf | File |
|---|---|---|---|---|---|---|
| construction erp software | **1K to 10K** (competition Low) | 10 to 100 | 10 to 100 | 10 to 100 | ₹290 · ₹2,226 · ₹797 | Discover |
| erp software for construction industry | 1K to 10K (same figures: Planner treats it as a twin) | 10 to 100 | 10 to 100 | 10 to 100 | same | Discover |
| construction erp | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | ₹264 · ₹1,742 · ₹1,131 | Discover |
| erp for construction industry | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | same as above | Discover |
| best erp software for construction industry | 100 to 1K (never in our titles) | 10 to 100 | 10 to 100 | 10 to 100 | ₹445 | Discover |
| construction crm | 100 to 1K | 10 to 100 | 10 to 100 | 10 to 100 | ₹133 | Discover |
| construction crm software · contractor crm · crm for construction company | 10 to 100 each | 10 to 100 | 10 to 100 | 10 to 100 | ₹232 · ₹248 · ₹162 (India) | Discover |
| erp for construction companies · construction erp system · erp system for construction company | 10 to 100 each | 10 to 100 | 10 to 100 | 10 to 100 | Gulf bids up to ₹2,226 | Discover |
| odoo construction management | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | UAE ₹1,939 | Discover |
| procore construction software | no data | no data | 10 to 100 | 10 to 100 | Gulf ₹939 | Discover |
| erp for construction company | 10 to 100 | 10 to 100 | 10 to 100 | Qatar, Saudi, OBK 10 to 100 each | India ₹64 to ₹323; UAE ₹250 to ₹1,179; **Saudi ₹892 to ₹2,226** | Main table |
| erp for construction company in dubai | **no data** in all six locations | | | | | Main table |
| Context, not ours: erp software · erp software in kerala · erp software in uae | 10K to 100K · 100 to 1K · 100 to 1K | 1K to 10K · 100 to 1K · 100 to 1K | 1K to 10K · 10 to 100 · 100 to 1K | | | Main table |

What it tells us: the money is in the Gulf clicks (bids 4 to 8 times India's), but the volume is Indian; the head is "construction erp software"; and "construction" plus a place is close to zero in Planner's eyes. Nothing was measured for estimating, BOQ, RA bills, labour, payroll, equipment, DPR, client portals, Arabic phrases or any Kerala city: those are all **volume not measured**.

### 1.2 By cluster

| # | Cluster and phrase family | Intent | Who came back (read 11 Oct 2026) | Gap |
|---|---|---|---|---|
| 1 | **Construction ERP (head):** construction erp · construction erp software · construction erp software india · erp for construction industry · construction erp system · construction erp price india | product, comparison, price | Tally's construction ERP page (S2); CivitBUILD (S3); Highrise on G2 and Product Hunt (S4); constructionplacements "top construction erp software india"; constructionestimatorindia "Best Construction ERP Software in India 2026" and "Top 10 ERP Software for Builders" (S6); kitemetric blog | Lists and vendor pages. Prices quoted are unsourced ranges (biCanvas "₹3 to 5 lakh" on a list, "15 to 25% cost saving" claims). No page shows a client portal, a money trail for the client, or Kerala or Gulf rules |
| 2 | **Construction management and project management software and tools:** construction management software (india) · construction project management software · construction project management tools · construction management app · procore alternatives india | product, price | SourceForge India, Capterra India, SoftwareSuggest (S7 to S9); Powerplay pages and its "Buildertrend vs Procore vs Powerplay" comparisons (S10, S12); SiteSetu (S13); ONES's free tools list; constructionestimatorindia "Top 7 Procore Alternatives in India 2026" | Directories of mostly foreign tools. One list calls Powerplay "not a full ERP, best as field companion" (S6, not neutral). Nobody ties site boards to accounts |
| 3 | **Construction CRM for builders and contractors:** construction crm · crm for builders · builder crm · contractor crm · crm for construction company | product | SourceForge and Capterra India construction CRM (S21); Sell.Do's builder CRM post (S20); Acrobuild on G2 (S22); Codingclave city pages (S19); constructionestimatorindia "Construction CRM + ERP" | Builders' sales CRM (site visits, channel partners, NRI buyers, RERA) is already answered on our site by `/blog/real-estate-crm-kerala`. A contractor's tender to award pipeline is rarely written about |
| 4 | **Construction accounting:** construction accounting software (india / uae) · accounting software for builders · tally for construction | product | Tally construction accounting and GST pages (S2); AI Accountant blog; UAE: FirstBit case study, Vyapar UAE, Capterra UAE construction accounting; Saudi: Daftra in Arabic (S66) | Tally is the default in Indian contractors' offices (Tally's own claim and one blog, S2). Our ERP must import from or sit beside Tally |
| 5 | **Estimating and BOQ:** boq software · construction estimating software india · construction cost estimation software · quantity takeoff software · boq format excel | product, template | constructionestimatorindia, about ten near-identical "Best ... Estimating Software ... India 2026" and "BOQ" posts (S6); AI CivilQuant Pro; Procore Estimating in lists | A content farm owns it. Buyers want local rate books (CPWD DSR is named on those pages) and Excel import. Hold a post for evidence (section 6.4) |
| 6 | **Contractor billing, RA bills and retention:** ra bill format · running account bill · ra bill software · contractor billing software · progress billing · retention money in construction · مستخلصات (Arabic for progress bills) | how-to, template, product | InfraLens RA bill and deductions pages (S23); Scribd RA bill formats; Law Insider definitions; constructionestimatorindia RA bill guide (S24); Khurana & Khurana on GST and retention (S25); Wafeq on ZATCA progress billing (S61); Daftra on retention deductions (S66) | Nothing joins the bill, the retention, the tax point (GST, UAE VAT, Saudi VAT) and the subcontractor's 45 day MSME clock on one page |
| 7 | **Supply chain, procurement and subcontractors:** construction procurement software · material management software construction · purchase order software construction · subcontractor management software · site indent | product | BuildSupply (S79); Archdesk procurement pages in en-ae, en-au and en-ca variants (S79); ProcurePro and others on Capterra India alternatives pages | Few Indian pages. None mentions paying micro and small suppliers within 45 days (S27) |
| 8 | **Equipment and fleet:** construction equipment management software (india) · heavy equipment tracking · fleet management for construction | product | Slashdot India (S76); heavyvehicleinspection blogs ("30%" savings, unsourced); Cognecto's 2022 RKS press release (S76); FleetWatcher; Fleeter (rental marketplace) | Telematics vendors. Machine hours charged to a project's cost is rarely shown |
| 9 | **Workforce, payroll and HR:** labour attendance app for construction · construction labour management software · construction payroll software (india / uae) · wps payroll software uae · mudad | product, compliance | Powerplay labour (S12); Petpooja's construction payroll guide (S38); Emsphere; Gulf: Zoho Payroll UAE's "New WPS rules 2026" page, Deloitte and Clyde & Co on UAE WPS (S47), greytHR on Qatar and Kuwait WPS (S71), PaySpace on GOSI (S62) | Payroll vendors and law firms explain the 2026 Gulf rules; no construction software page seen ties attendance to WPS or to the summer midday ban |
| 10 | **Site diary and DPR apps:** site diary app · dpr app construction · daily progress report construction · dpr format | product, template | DPR 360 on the App Store, Site Diary on Capterra India, Powerplay's "What is DPR in construction?" (S77); InfraLens DPR format (S23); SafetyCulture templates | Templates and apps; none sends the DPR on to the client portal and WhatsApp |
| 11 | **Client portals and live site view:** construction client portal · homeowner portal · construction site camera · construction time lapse camera india · live construction camera | product | US portals: Buildertrend, Projul, BuildTools, Buildern (S78); Indian cameras: OpticVyu (since 2017, S44), CCTV Time-Lapse, IMEPL; Brick & Bolt's homeowner app with escrow releases (S45); Metro Group's "Live Construction Tracker" (S43) | **Nobody covers worker privacy.** Portals show photos, not where the client's money went |
| 12 | **Interior fit-out:** fit out project management software dubai · interior design project management software india · interior boq software | product | RDash and ePROMIS at Sobha Interiors (S80); Zygn and InteriorFolio listings; Archdesk's fit-out ERP post | A named buyer in the brief. An H2 on the page and a section in CN7, not a page |
| 13 | **Arabic:** برنامج مقاولات (contracting program) · برنامج ادارة المقاولات · برنامج مستخلصات (progress bills program) · نظام ادارة مشاريع المقاولات | product, build | Daftra (S66); Mostaql project requests asking for "source code for an integrated contracting and construction ERP that works in the browser and on mobile" (S67); Khamsat freelancer programs | Buyers post build requests, so a custom build fits. **No Arabic page or post until a named native Arabic writer exists** (house rule) |

### 1.3 By market

| Market | Phrases to test (volume not measured unless section 1.1 says so) | Who came back | Gap |
|---|---|---|---|
| **India (national; Mumbai, Delhi NCR, Bengaluru, Chennai, Hyderabad, Pune)** | construction erp software india (measured 1K to 10K as "construction erp software") · construction management software india · construction software price india · procore alternatives india · construction erp mumbai / bangalore / pune (not measured; expect tiny, as Dubai's twin had no data) | Section 1.2 rows 1 to 2; vendors from Pune (Highrise, S4), Pune and Mumbai (CivitBUILD, S3), Bengaluru (Powerplay, S12) | Metro searches add a city word to the same national results. **Metros are never pages or titles**; one sentence in CN1 at most |
| **Kerala (Kochi, Calicut, Thiruvananthapuram, Thrissur)** | construction erp kerala · construction software kerala · construction management software kerala · builder software kochi · construction software calicut (all 10 to 100 or unmeasured) | CloudHouse (Thrissur, S14); Astral Buildsmart city listings (S15); Sesame BPIS, Kozhikode (S16); Catalist, Aluva (S17); Construction Computer Software's BuildSmart, Kochi (S18); Codingclave builder CRM pages for Kochi and Thiruvananthapuram (S19) | No Kerala rules on any page seen; no sample screens or film from a Kerala builder; no Malayalam |
| **UAE (Dubai, Abu Dhabi)** | construction erp uae · construction erp software dubai · construction management software dubai / abu dhabi · construction accounting software uae · fit out software dubai | FirstBit (S52); Dynamics Axis (S53); Emeron (S54); Archdesk (S55); Procore's Middle East entry (S56); Capterra UAE (S57); SIGNAX; Closeoutsoft (Abu Dhabi); biCanvas's dev.to guide (S58); constructionestimatorindia's Dubai page (S6) | Vendors stress VAT, FTA accreditation and post-dated cheques (S53). None seen covers WPS from 1 June 2026, the midday break, or the VAT refund guide for UAE nationals building homes (S51) |
| **Saudi Arabia (Riyadh, Jeddah, Dammam)** | construction erp saudi arabia · construction software riyadh · zatca e invoicing construction · برنامج مقاولات | DANAOS ProjectVIEW (S60); ITSystematic (Monsha'at listing, says ZATCA integration); Sendan's templated city pages (S59); Odoo's construction page; Wafeq (S61); Daftra (S66); Mostaql requests (S67) | "100% ZATCA Phase 2" repeated on templated pages; nothing on GOSI 2026 rates, Nitaqat through Qiwa, Muqawil membership or Etimad |
| **Qatar** | construction erp qatar · construction management software qatar | SkyStruct in QDB's Binaa directory; Codes & Colors (S70); a Doha software business for sale; Krowdbase's "contractor CRM Qatar" list | No page covers Decision 50 of 2026 (WPS) or the 10 am to 3:30 pm summer ban (S68, S69) |
| **Kuwait** | construction erp kuwait · construction software kuwait | Softhealer's Odoo post; an OMNI listing on a Kuwait directory; IMCO's 2012 IFS choice | No construction vendor page; no KWD three-decimal or KWPS note |
| **Oman** | construction erp oman | Only company directories (Galfar, D&B list of 783 Muscat construction profiles) and eresource naming Oman | Nothing on Oman's WPS thresholds (S72) |
| **Bahrain** | construction erp bahrain | Dynamics Axis's general Bahrain claim; job listings | Nothing on LMRA's WPS (S73) |

### 1.4 Noise to keep out

Jobs ("erp coordinator", "construction erp jobs"), courses, free downloads, student projects (an EasyChair preprint on a construction attendance app came back for the payroll search), "construction website design" and "best construction websites" (marketing intents: `/services/web-development` and `/industries/construction-interiors`), "digital transformation in construction" (informational, 10 to 100, no buyer signal in S1), Procore and Autodesk brand searches, and owner searches ("house construction cost per sq ft"). A post may answer one in a section when it helps a contractor.

---

## 2. Who ranks, and what wins

### 2.1 What wins, and whether we copy it

| What wins on these results | Copy it? |
|---|---|
| Directory listings (Capterra India and UAE, SourceForge, SoftwareSuggest, Techjockey, Slashdot) | **Later**, once a real client runs Lintora. No listing, rating or review before that |
| One vendor's farm of "Best ... 2026" and "Top 10 ... 2026" posts, several per query (S6) | **No.** No "best", "top" or "#1" in our titles. CN1 carries a dated, sourced price table instead, which can win the same price searches honestly |
| Vendor comparison pages (Powerplay's "Buildertrend vs Procore vs Powerplay", S10) | **Not on the page.** CN7 may name tools with public, dated facts only |
| Swapped-name city and country templates (Codingclave Kochi and Thiruvananthapuram pages, S19; Sendan's city by ERP brand pages, S59; Archdesk's en-ae, en-au, en-ca procurement pages, S79) | **No.** Each post carries facts only it has (section 6.6) |
| Compliance words in titles ("FTA accredited", "ZATCA Phase 2", S53, S59) | **Only where true and scoped:** "what your system must do for ZATCA" in CN4; never "ZATCA approved", "FTA accredited" or "certified" until a real accreditation exists |
| A price on the page | **Yes**, only from `src/content/prices.ts` (the pricing researcher sets the construction rows; the founder's floor is about USD 1,500, in round INR, AED, SAR, QAR, KWD, OMR and BHD figures) |
| Unsourced savings ("15 to 25% cost saving", "40% faster payments", "30% lower costs") | **No.** No result figures at all: no construction firm runs Lintora yet |
| "Kochi's #1" and similar claims (S14) | **No** |

### 2.2 Who looks strongest, by type (seen, not ranked)

- **Indian product brands:** Powerplay (site app, priced ₹71,999 to ₹1,99,999 a year on third-party and comparison pages, S10, S11), Highrise (Kanix, Pune; one unlabelled listing shows ₹14,328 a month, S5), CivitBUILD (SoftTech, 16+ modules, S3), Tally (accounting with construction features, S2), SiteSetu (₹2,500 a month on Capterra; "USD 2,500" on SaaSworthy, a conflict, S13), RDash (fit-out; "about ₹1,500 a month" on one list, S6).
- **Gulf:** FirstBit, Dynamics Axis, Emeron, Archdesk, Procore (with Mubadala, S56), DANAOS, Sendan, SkyStruct, Codes & Colors.
- **Custom builders that rank:** CloudHouse (Thrissur, from ₹2.5 lakh, about 8 weeks, S14); PerfectionGeeks and Space-O cost posts (general ERP ranges); Codingclave (template pages). **No Calicut builder of custom construction software ranks**, and none pairs a price in rupees and dinars with sample screens and a film.

---

## 3. Content gaps an honest, local builder can fill

Evidence is search summaries of 11 Oct 2026 (pages not opened), so "0 seen" means "not in any summary we read", not a count of pages.

| # | Gap | Evidence | Where we fill it |
|---|---|---|---|
| 1 | Kerala's 1% workers' cess on construction cost, the Aug 2026 High Court ruling, and the cess receipt before a building number | 0 software pages seen; news only (S30, S31) | CN2; the page's India row; the accounts module (cess line per project) |
| 2 | Guest worker registration in Kerala (Athidhi, then a unified portal with Aadhaar) | 0 software pages seen (S32) | CN2; labour module |
| 3 | K-RERA quarterly progress reports and the money a promoter must keep in the project account | 0 Kerala pages seen; other states' orders show penalties for missing reports (S36) | CN2 (from the software's side only; the ad rules stay on `/industries/construction-interiors` and the video post) |
| 4 | UAE WPS from 1 June 2026: wages due by the 1st, 85% threshold (S47) | 0 construction software pages seen; payroll vendors and law firms only | CN3; payroll module |
| 5 | Summer midday bans in all six Gulf states, as a rule in the attendance and DPR modules | Law firm comparisons only (S49); 0 software pages | CN3, CN4, CN6; labour module |
| 6 | Qatar Decision 50 of 2026, Kuwait's KWPS, Oman's 90% WPS rule, Bahrain's LMRA WPS | 0 software pages seen (S68, S71, S72, S73) | CN6 |
| 7 | Saudi payroll in 2026: GOSI rates, Nitaqat counting only Qiwa contracts, Mudad (S62, S63) | 0 construction software pages seen | CN4 |
| 8 | RA bills with retention and the tax point in India, the UAE and Saudi Arabia, plus the 45 day MSME clock for paying subcontractors | Practitioner blogs only (S25, S26, S27, S50, S61) | CN5; billing module |
| 9 | The client sees where their money went (cost breakdown by stage and trade) | Portals show photos and milestones (S78); Brick & Bolt shows escrow releases (S45) | The page's money H2; CN7 |
| 10 | Live site camera for clients **with** worker privacy | Camera vendors and portals; 0 seen on DPDP or UAE privacy law (S39, S41, S44, S46) | CN8; the page's portal H2 |
| 11 | Prices in rupees and every Gulf currency, dated | India prices scattered and conflicting (S5, S10, S11, S13); Gulf: FirstBit's general AED 475 a month only (S52) | CN1; the page's price table |
| 12 | Malayalam for site teams and Arabic for Gulf crews and clients | Emeron says Arabic and English (S54); 0 Malayalam seen | Page (if the product ships it; product decision) |
| 13 | A Calicut builder with a published price, sample screens and a film | None seen | The page |

---

## 4. Facts for the posts, with sources

All read 11 Oct 2026. Tags as in "How this was done". Every [verify] is read at its source on publish day or cut.

**Prices (India)**
- Powerplay: "annual subscription of ₹74,999" and "Pro Plus ₹1,99,999 per year" on its own comparison page (S10); "from INR 71,999 per year" on Techjockey (S11); "Pro ₹72,000/year; Pro+ ₹1.2 lakh/year" on a list (S6). Sources disagree [search extract; verify on getpowerplay.in].
- Highrise: "INR 14328.00 Per Month" on Techimply, tier and basis not stated (S5) [search extract; verify].
- SiteSetu: ₹2,500 a month (Capterra Canada) against "USD 2,500" (SaaSworthy) (S13) [search extract; verify].
- Astral Buildsmart: ₹3,50,000 and ₹2,00,000 on IndiaMART listings, edition not stated (S15) [search extract; verify].
- CloudHouse: custom ERP "starting price of ₹2.5 lakh", about 8 week go-live, Infopark Thrissur (S14) [search extract].
- Tally Prime: **no price kept** (dropped 11 Oct 2026). The only figures seen were on a content-farm list (S6), not on Tally's own page, and may be old one-time licence prices of an earlier Tally product, not yearly fees (`critic.md` F12) [verify: general knowledge]. No post prints a Tally figure until Tally Solutions' own price page is read.
- Procore prices by "Annual Construction Volume" with unlimited users; no rupee list price (S75) [search extract].
- Our price: only from `prices.ts` once the construction rows exist [repo, pending].
- WhatsApp: India utility ₹0.115 and marketing ₹0.8631 a message plus 18% GST; UAE utility AED 0.0576 and marketing AED 0.2115 plus 5% VAT, from 1 Oct 2026 (S82: `docs/research/ai-agents-2026-10-09/facts.md`) [repo, rates secondary].

**India-wide rules**
- GST on government works contracts rose from 12% to 18% from 18 Jul 2022 (Notification 03/2022-CT(Rate), S28) [search extract]. Several 2026 blogs say GST 2.0 (22 Sep 2025) left most works contracts at 18% and affordable housing at 1% without input credit; rates and housing limits **conflict** across sources (S29) [verify against CBIC before printing any rate].
- Input credit on a bill must be reversed if it is not paid within 180 days (CGST s. 16(2)), which bites on retention (S25) [search extract; verify].
- Retention is taxed as income only when received or when the contract is satisfactorily completed, per tribunal and High Court decisions cited by Lakshmikumaran & Sridharan (S26) [search extract].
- Micro and small suppliers must be paid within the agreed date, at most 45 days (15 days with no written agreement), or the expense is allowed only when paid: s. 37(2)(g) of the Income-tax Act, 2025 from 1 Apr 2026 (s. 43B(h) of the 1961 Act before), with MSMED s. 15; a Rajya Sabha reply of 21 Jul 2026 says the two sections match (S27; `rules-india.md` §2.3) [search extract].
- The four labour codes came into force on 21 Nov 2025, replacing 29 central labour laws; state rules still roll out (S37) [search extract]. A guide says principal employers become liable if contractors default on PF or ESIC (S38) [search extract; vendor source; verify].
- RERA Act s. 3: registration when land exceeds 500 sq m or the project has more than 8 apartments (Bihar RERA FAQ, S36) [search extract]. Haryana's regulator fined promoters ₹25,000 a day for missing quarterly progress filings, capped at 5% of project cost under s. 63 (S36) [search extract; Kerala's own QPR rules **verify** on rera.kerala.gov.in].
- DPDP Rules notified Nov 2025; most duties from 13 May 2027; the government says AI-enabled CCTV is covered (MediaNama, Apr 2026, S39) [search extract]. A law firm reads a one year retention for security purposes, with doubts (S40) [verify].

**Kerala**
- The 1% workers' cess today: since the labour codes came into force (21 Nov 2025), the cess sits in the Code on Social Security, 2020, at 1% of the cost of construction with land left out (S.O. 2322(E), 8 May 2026); work on a person's own house costing up to ₹50 lakh is outside it, and commercial buildings pay at any cost (Onmanorama, 24 Nov 2025: "Building cess only for houses above ₹50 lakh as new labour codes take effect"); in Kerala, local bodies collect it, and the receipt is needed for the completion certificate and building number (S83, S31) [secondary, search extract; verify the Gazette notice and Kerala's order now in force]. The old ₹10 lakh and 100 sq m exemption under the 1996 Cess Act is superseded: never print it.
- The Kerala High Court held in Aug 2026 that the 1% cess falls only on the part of a composite works contract that is the "cost of construction", not the whole contract value (Kerala Water Authority contractors' case) (S30) [search extract; verify the judgment and which law it applied].
- Guest workers: the Athidhi portal (Aug 2023) lets workers, contractors and employers register workers for a unique ID; the Labour Commissioner said the ID would be mandatory for benefits including the Aawaz insurance; a Sep 2024 report says employers, labour contractors and building owners must register, now with Aadhaar, on a new unified portal (S32) [search extract; verify the portal in use today].
- Migrant workforce: a 2013 GIFT study estimated 2.5 million migrant workers in Kerala, 60% in construction; the figure is contested, and a 2024 paper says no robust estimate exists (S33) [search extract; print only with that caveat].
- 2026: a Kerala Kaumudi editorial says many migrant workers who went home to vote in West Bengal had not returned and that work on flats and houses slowed or stopped (S34) [search extract].
- Monsoon: the IMD declared the south-west monsoon's onset over Kerala on 5 Jun 2026, with heavy rain after (S35) [search extract].
- Local vendors, named only with public facts in CN2: CloudHouse (S14), Astral Buildsmart (S15), Sesame BPIS (S16), Catalist (S17), Construction Computer Software (S18).

**UAE**
- WPS: Ministerial Resolution 340 of 2026, in force 1 June 2026, replaces Resolution 598 of 2022; a month's wages are due by the first day of the next month (was up to the 15th); compliance threshold up from 80% to 85% of wages due; exempt groups include workers in disputes and on documented unpaid leave (Deloitte, S47) [search extract]. The day-by-day sanctions differ between Deloitte and EIG Law (S47) [verify on MoHRE].
- Midday break 2026: 15 Jun to 15 Sep, 12:30 to 3 pm, the 22nd year; concrete pours and asphalt that cannot stop are exempt; shade, water and cooling required (Khaleej Times, S48) [search extract]. Fines AED 5,000 a worker up to AED 50,000 are from older articles (S48) [verify for 2026].
- VAT: construction is a continuous supply billed in stages at 5%; for retentions the date of supply is the earliest of payment, the tax invoice for the retention, or 12 months after the work is certified complete (BDO, 2018, S50) [search extract; verify in the current FTA guide].
- A 2026 revision of the FTA's guide on VAT refunds for UAE nationals building new homes (VATGRH1) (PwC, S51) [search extract]: a reason contractors must keep invoices the owner can claim from.
- E-invoicing: revenue of AED 50 million or more goes live 1 Jan 2027, with a provider that had to be appointed by 30 Oct 2026 (a deadline that will have passed when the page and CN3 go out, so say it in the past); others appoint a provider by 31 Mar 2027 and go live 1 Jul 2027 (S82: dental plan §7.3 DN2 fact 11 and `/blog/uae-e-invoicing`) [repo].
- Federal Decree-Law 34 of 2021, Art. 44: invading privacy with an IT device without consent, including taking or sharing pictures of people, carries at least six months in prison and AED 150,000 to 500,000 (BSA, Hadef & Partners, S46) [search extract; how it applies to fixed site cameras **verify** with counsel].

**Saudi Arabia**
- ZATCA: VAT-registered businesses whose VAT revenue passed SAR 187,500 in any year from 2022 to 2025 connect to Fatoora by 1 Feb 2027 (S82: `prices.ts`, ZATCA read 9 Oct 2026) [repo].
- Progress billing: once an approved completion certificate covers a phase, VAT is due and an e-invoice is needed then, whatever the payment date; advance recoveries and retention deductions must be handled on the e-invoice (Wafeq, S61) [search extract; verify against ZATCA's rules].
- GOSI: expatriates 2%, employer only (occupational hazards); Saudis registered before 3 Jul 2024 21.5%; those registered on or after, 23.5% from 1 Jul 2026 per most sources, 22.5% per one; base is basic plus housing, capped at SAR 45,000 a month (PaySpace, S62) [search extract; sources conflict; verify on gosi.gov.sa].
- Nitaqat: since 15 Apr 2026 only Saudi employees with contracts documented on Qiwa count; a Saudi earning at least SAR 4,000 counts fully; construction targets conflict across sources (Mercans, S63) [search extract; verify on Qiwa].
- Midday ban: 15 Jun to 15 Sep, about 12 noon to 3 pm (Morgan Lewis, Jun 2026, S49) [search extract].
- Saudi Contractors Authority: membership through the Muqawil platform, fees SAR 750 to 10,000 by size (S64) [search extract]; Etimad is the government's e-procurement system [search extract].
- Retention is contractual, typically 5 to 10%, with no statutory duty to ring-fence it (DLA Piper, Oct 2025, S65) [search extract]. In Arabic, progress bills are "مستخلصات"; Daftra describes a final performance guarantee of about 5% (S66) [search extract].

**Qatar, Kuwait, Oman, Bahrain**
- Qatar: Minister of Labour Decision 50 of 2026, published 7 Sep 2026, in force the next day: monthly wages due on the first day of each month, transfer through WPS within seven days (EY, S68) [search extract]. Outdoor work banned 10 am to 3:30 pm, 1 Jun to 15 Sep 2026, under Ministerial Decision 17 of 2021 (The Peninsula, 31 May 2026, S69) [search extract]; legal action against 388 sites in 2026 (Khaleej Times, S69) [search extract]. No VAT in force (S82, dental plan) [repo].
- Kuwait: the Central Bank of Kuwait launched the Kuwait Wage Payment System (KWPS) in late Sep 2026; the Public Authority for Manpower monitors employers (S71) [search extract]. An earlier guide says employers with five or more staff must pay through a local bank, fines KD 100 to 1,000 (S71) [verify how the two fit]. Outdoor work banned 11 am to 4 pm, 1 Jun to 31 Aug (S49) [search extract]. KWD has three decimals; no VAT (S82) [repo].
- Oman: Ministerial Resolution 729 of 2024 (Gazette 15 Dec 2024): wages for at least 75% of workers through WPS from Sep 2025 wages, 90% from Nov 2025 wages (Gulf News, S72) [search extract]. Midday break 12:30 to 3:30 pm, 1 Jun to 31 Aug (S49) [search extract]. VAT 5%; OMR three decimals (S82) [repo].
- Bahrain: LMRA's mandatory advanced WPS from Feb 2026; all salaries through the LMRA WPS portal, direct transfers no longer allowed (EY, 6 Nov 2025, S73) [search extract]. Summer ban for 2026 not found; a 2024 table gives 15 Jun to 15 Sep [verify hours and dates]. VAT 10%; BHD three decimals (S82) [repo].

**Live site cameras (India)**
- Ahmedabad's civic body required CCTV at large sites to watch dust; builders resisted, saying live feeds would let others monitor people on site (PropNewsTime, S41) [search extract].
- A RICS South Asia official: some Indian developers share webcam feeds with buyers, showing overall project progress, not single units (Housing.com, S42) [search extract].
- Metro Group says it launched a "Live Construction Tracker" for a Thane project (S43) [search extract, company claim].
- OpticVyu sells construction cameras (time-lapse, 360 interiors) since 2017 (S44) [search extract].

---

## 5. The product page

### 5.1 Slug: `/proposals/construction-erp-software`

Checked against what ranks and what is measured:

1. **It carries the measured head.** "construction erp software" is 1K to 10K in India with Low competition, the largest construction phrase measured (S1). Vendor pages rank with the same words in their addresses (Tally's `/construction-erp-software/`, S2; Kohezion's and Experion's pages, S74).
2. **"ERP" fits the scope.** The founder asked for leads, projects, accounts, estimating, procurement, equipment and payroll. Sources describe construction management software as the project side that leaves accounting, payroll and HR to other systems, and construction ERP as the whole company (S74). "Construction management software" and "construction project management software" become H2 phrases.
3. **It follows the house pattern** (`/proposals/dental-clinic-management-software`, `/proposals/pet-care-management-software`) and carries no place name.
4. **It does not compete with our own pages.** `/services/erp-development` owns the hiring intent ("custom erp development company kerala"); the proposal owns the product phrase, which the proposals note in `SEO-KEYWORDS.md` §3 allows for a priced build. `/industries/construction-interiors` owns marketing ("digital marketing for interior designers kerala"). Neither page takes the other's words.

**One condition:** if the next Keyword Planner run (section 8) shows "construction management software" many times larger than "construction erp software" in India **and** the founder wants the page led by project management, change the slug once, before launch, to `/proposals/construction-management-software`. After launch, move it once with a 301, never keep two copies.

### 5.2 Title, meta, H1

| Item | Text | Count |
|---|---|---|
| Title (absolute, at most 60) | **`Lintora: Construction ERP for Contractors and Builders`** | 47 plus the name (54 with a 7-letter name; fits names up to 13 letters) |
| Fallback title | `Lintora: Construction ERP Software for Builders` | 40 plus the name |
| Meta, before `prices.ts` has the rows | **`Lintora, construction ERP we build for contractors and builders: leads, BOQ estimates, project boards, purchases, labour, equipment, accounts, a client app.`** | 149 plus the name (154 to 159 for names of 5 to 10 letters) |
| Meta, once the price row exists | `Lintora, construction ERP from INR X,XX,XXX: leads, BOQ estimates, team boards, purchases, labour, equipment, accounts, a client portal, WhatsApp updates.` | 147 plus the name, counted with a 12-character figure such as the form "INR X,XX,XXX"; the figure only from `prices.ts`; re-measure on the build day |
| H1 | **`Lintora: construction ERP for contractors, builders and interior fit-out firms`** | |
| Line under the H1 | "Leads, estimates, projects with a board for every team, purchases, subcontractors, labour, equipment and accounts in one system, with a client portal and WhatsApp updates, for India and the Gulf." | |
| Honesty line near the top | "A system we build for your company from a ready design and scope. No construction firm runs it yet. Screens and the film show sample data." | |

### 5.3 Keywords

- **Primary:** construction erp software (with "construction erp").
- **Secondary, one H2 each (5.4):** construction crm · construction estimating software · boq software · construction project management software · construction management software · site diary app · dpr app · construction procurement software · subcontractor management software · construction equipment management software · construction labour management software · construction payroll software · construction accounting software · contractor billing software · ra bill software · job costing · construction client portal · construction site camera · fit out project management software.
- **Place words, only in the country table and in posts:** india, kerala, kochi, calicut, uae, dubai, abu dhabi, saudi arabia, riyadh, qatar, kuwait, oman, bahrain.
- **Not targeted anywhere:** "best construction software" and its kin (lists), "construction website design" (marketing), "custom erp development" (the ERP page's), any partner-status phrase for any vendor.

### 5.4 Heading map (each H2 owns one phrase family)

1. What Lintora runs (construction erp software, construction management software)
2. Leads, site visits and signed contracts (construction crm, crm for contractors; one line linking `/blog/real-estate-crm-kerala` for builders selling units)
3. Estimates, BOQ and tenders (construction estimating software, boq software, quantity takeoff)
4. Projects with a board for every team (construction project management software, construction project management tools)
5. Site diary, daily progress reports and photos (site diary app, dpr app)
6. Purchases, stock and subcontractors (construction procurement software, subcontractor management software, material management)
7. Equipment and vehicles (construction equipment management software, fleet management for construction)
8. Labour, attendance, payroll and HR (construction labour management software, labour attendance app, construction payroll software, WPS)
9. Bills, RA bills, retention and accounts (construction accounting software, contractor billing software, ra bill software)
10. Where every rupee and dirham went: the cost breakdown (job costing, project cost control)
11. The client portal: progress, payments and the live site view (construction client portal, construction site camera)
12. Automations and WhatsApp updates (construction automation, whatsapp updates for clients; with the per-message cost)
13. For interior fit-out firms (fit out project management software)
14. Built for India and the Gulf (the country table, 5.5)
15. Price (from `prices.ts` only; seven currencies)
16. Why custom, not another monthly app (custom construction erp; links CN7)
17. Sample screens and the film
18. Work we have done (5.9)
19. Questions construction firms ask (5.6)

### 5.5 Country table (the only place places go on the page; two lines a row at most)

| Country | What the system must handle | Post |
|---|---|---|
| India (Kerala) | GST bills and RA bills with retention; the 1% workers' cess per project; guest worker records; K-RERA progress reports for registered projects | CN1, CN2, CN5 |
| UAE | 5% VAT on stage bills and retention; e-invoicing in 2027; wages through WPS by the 1st; no outdoor work 12:30 to 3 pm in summer | CN3, CN6 |
| Saudi Arabia | 15% VAT; Arabic e-invoices through Fatoora; wages through Mudad; GOSI and Nitaqat; midday ban | CN4, CN6 |
| Qatar | No VAT; WPS transfer within 7 days of the 1st; outdoor ban 10 am to 3:30 pm in summer | CN6 |
| Kuwait | No VAT; KWD with three decimals; the new KWPS; outdoor ban 11 am to 4 pm in summer | CN6 |
| Oman | 5% VAT; OMR with three decimals; WPS for 90% of workers | CN6 |
| Bahrain | 10% VAT; BHD with three decimals; salaries only through LMRA's WPS | CN6 |

Prices in the table come only from `prices.ts` (one Gulf figure in AED, QAR and SAR; its own figure in KWD, OMR and BHD; never a live conversion, per `GULF_DINAR_NOTE`).

### 5.6 FAQ questions (not from People Also Ask, which was not reachable; refine after the Google read in section 8)

1. What is a construction ERP, and how is it different from a site app?
2. Can every project have its own board for each team: site, purchase, accounts?
3. Does it make BOQ estimates and RA bills with retention?
4. Can clients log in to see progress, what they have paid and where the money went?
5. Can clients watch the site on a live camera? How are workers' privacy and consent handled?
6. Does it send WhatsApp updates, and what does each message cost?
7. Does it handle labour attendance and payroll, including WPS in the Gulf?
8. Does it track equipment hours, fuel and servicing against each project?
9. Does it make GST bills in India and VAT bills in the Gulf, in Arabic too, and ZATCA e-invoices? (honest scope: with the client's e-invoicing provider)
10. Can it work beside Tally or our current accounts?
11. Does it work on site with a weak signal?
12. Who owns the code and the data? Can we export it?
13. Can we move our projects from Excel or another app?
14. What does it cost, and how long does it take?
15. Is it a ready product? (the honesty line)

No FAQ markup (section 5.7).

### 5.7 Schema

A **Service** with **Offers** (minPrice per currency from `prices.ts`, as on Odanta) and Organization as provider, plus a **BreadcrumbList** (Home, Proposals, Lintora). A VideoObject only if the tour film ships, as on Odanta. **Never** FAQPage, Product, SoftwareApplication, AggregateRating or Review.

### 5.8 Internal links

**Into the page (one line each, no proof copied):**
- `/services/erp-development`: one sentence ("a construction ERP we have scoped, with a price"), never "construction erp software" as its own heading.
- `/services/custom-software-development`: the proposals line gains Lintora for construction firms.
- `/services/crm-development`, `/services/app-development`, `/services/ai-automation`: one line each where the module fits (leads; the site app; automations).
- `/industries/construction-interiors`: one sentence or FAQ, "Need software, not marketing? See Lintora", linking the page. The industry page keeps its marketing intent.
- `/pricing`: the construction rows once in `prices.ts`.
- `/proposals` hub and the sister proposals (`/proposals/dental-clinic-management-software`, `/proposals/pet-care-management-software`, `/proposals/school-transport-management-system-kuwait`) as "another system we have scoped".
- Posts: `/blog/real-estate-crm-kerala` (one sentence for builders who need site, purchases and accounts beyond the sales CRM), `/blog/custom-erp-vs-odoo-zoho`, `/blog/erp-implementation`, `/blog/custom-software-development-cost-india`, `/blog/uae-e-invoicing`; `llms.txt` and the proposals sitemap.

**Out of the page:** the eight CN posts (from the country table and the H2s they deepen), `/services/erp-development`, `/pricing`, the PDF, `/blog/real-estate-crm-kerala`, `/blog/whatsapp-crm-guide`, `/blog/dpdp-compliance-checklist`, `/blog/uae-e-invoicing`, `/industries/construction-interiors` (for marketing).

### 5.9 Proof, honestly

- Software proof, as the site already words it: Xale (built by the team behind Marketlube) and ReelsBuddy's ERP (its case study). No other card: the house never list keeps one more client's portal off proposal pages (as on Tailora's page).
- **SD1, decided 11 Oct 2026: no construction client is named on the page.** The two Calicut builders Marketlube does marketing for stay on their own case studies and the industry page, in the words those pages already print; the consent register shows no consent on file for a new sentence (`critic.md` must fix 14). Never a logo row, never in the H1, meta or schema, and never any line that says or suggests Marketlube built software for them.

### 5.10 The rule: never a page per place

No Kerala, Kochi, Calicut, Mumbai, Bengaluru, Dubai, Abu Dhabi, UAE, Saudi, Riyadh, Qatar, Kuwait, Oman or Bahrain page for this product. Reasons: Planner shows place phrases at 10 to 100 or no data (S1); `SEO-PRACTICES.md` §2.4 and §12 (no doorway pages, no place lists without proof); `SEO-KEYWORDS.md` §1.5 (Dubai service pages on .in: never) and §3 (a proposal never gets a page per place or per wording); we have no construction software client anywhere; and the swapped-name pages that rank (S19, S59) are the doorway pattern the founder dislikes.

---

## 6. The posts

Every post: author Althameem Ali with the provenance line ("Drafted with AI tools; researched, edited and approved by Althameem Ali"), a `> **Quick answer:**` opening, the disclosure "We build custom construction software (Lintora), and monthly apps compete with it.", the page linked within the first 150 words, a "checked on" date, "Not legal or tax advice" where rules appear, one first-party element, a closing "How Lintora handles this" box with "No construction firm runs Lintora yet", and no em or en dashes. Category: "Software, ERP and Apps". Titles above 47 characters are absolute titles (no suffix). IDs CN1 to CN8 are free in `SEO-BLOG-PLAN.md` (checked 11 Oct 2026).

### CN1. Cost in India (wave A)

| Field | Detail |
|---|---|
| Title | **Construction ERP Cost in India (2026): Apps, ERPs, Custom** (57) |
| Meta | What construction software costs in India in 2026: site apps, construction ERPs and custom builds in rupees, plus the running costs most price lists leave out. (159) |
| Slug | `/blog/construction-erp-cost-india` |
| Target query | construction erp price india · construction software price india · construction erp cost · construction management software price (volume not measured; "construction erp software" 1K to 10K is the page's) |
| Market | India, with one short paragraph on Gulf prices that links CN3, CN4 and CN6 |
| Angle | What a contractor really pays in year one and over five years: a site app, a packaged construction ERP, Tally with add-ons, or a custom build; and the costs lists skip (users, sites, set-up, data moves, WhatsApp, cameras, hosting) |
| Facts only it has | Dated price table: Powerplay ₹71,999 to ₹1,99,999 a year (three sources disagree, S10, S11, S6); Highrise ₹14,328 a month, basis unstated (S5); SiteSetu ₹2,500 a month vs "USD 2,500" (S13); Tally named without a price (its list prices were dropped as unconfirmed, §4); Astral Buildsmart ₹2,00,000 and ₹3,50,000 (S15); CloudHouse custom from ₹2.5 lakh (S14); Procore priced by construction volume, unlimited users (S75); WhatsApp ₹0.115 a utility message plus GST (S82). **Every vendor figure re-read on the vendor's own page before publishing, then every 6 months** |
| First-party element | Our 1 year and 5 year cost model at 1, 3 and 10 sites; our price from `prices.ts`; the WhatsApp sum for a sample firm (sample data) |
| Overlap risks | `custom-software-development-cost-india` (B11), `odoo-pricing-india` (IT3), `erp-implementation` (IT2), `custom-erp-vs-odoo-zoho` (B14): no Odoo or Zoho price table here (link IT3 and B14); siblings: CN7 owns the decision, CN1 owns the numbers |

### CN2. Kerala (wave A)

| Field | Detail |
|---|---|
| Title | **Construction Software in Kerala: Kochi to Calicut** (49) |
| Meta | What construction software must handle in Kerala, from Kochi to Calicut: the 1% workers' cess, K-RERA progress reports, guest worker records and the monsoon. (157) |
| Slug | `/blog/construction-software-kerala` |
| Target query | construction software kerala · construction erp kerala (10 to 100, S1) · construction management software kerala · construction software kochi · construction software calicut (not measured) |
| Market | Kerala (Kochi and Calicut in the title and one section, never URLs) |
| Angle | What a Kerala contractor or builder's system must track because of Kerala: the cess per project, guest worker IDs, K-RERA's quarterly reports and project account for registered projects, and planning around the monsoon and workers going home |
| Facts only it has | Kerala HC, Aug 2026: cess on construction cost, not contract value (S30); the cess under the Code on Social Security: 1% of cost without land, own houses up to ₹50 lakh outside it, commercial buildings at any cost, the receipt before the building number (S83, S31; verify Kerala's order); Athidhi and the unified portal with Aadhaar (S32); the GIFT 2013 estimate with its caveat (S33); the 2026 labour shortage after the West Bengal vote (S34); monsoon onset 5 Jun 2026 (S35); RERA s. 3 thresholds and missed-QPR penalties elsewhere (S36; Kerala's own rules verify); Kerala vendors with dated public facts (S14 to S18) |
| First-party element | A Kerala site set-up checklist (cess line, worker IDs, QPR dates, monsoon buffer in the schedule); our office at HiLITE Business Park, Kozhikode |
| Overlap risks | `/industries/construction-interiors` FAQs (K-RERA in ads, pre-monsoon advertising): CN2 stays on operations, never marketing; `real-estate-video-marketing` (K-RERA QR in videos) and `real-estate-crm-kerala` (its RERA section): one line each, linked; `dental-clinic-software-kerala` shares the title pattern only |

### CN3. UAE (wave A)

| Field | Detail |
|---|---|
| Title | **Construction Software in the UAE: WPS, VAT, Midday Break** (56) |
| Meta | What construction software must do in the UAE in 2026: wages through WPS by the 1st, the summer midday break for outdoor work, and VAT on bills and retention. (158; the rule stops outdoor work in the sun, with exemptions, not all site work: `critic.md` must fix 14) |
| Slug | `/blog/construction-software-uae` |
| Target query | construction erp uae · construction erp software dubai · construction management software dubai · construction accounting software uae (10 to 100 or not measured) |
| Market | UAE (Dubai and Abu Dhabi in the body) |
| Angle | An informational guide to the rules a UAE contractor's system must follow, never a "software company in Dubai" page (`SEO-KEYWORDS.md` rule 4, as DN2) |
| Facts only it has | WPS Resolution 340 of 2026 (S47); the 2026 midday break and its exemptions (S48); stage billing and the retention date of supply (S50, one paragraph; detail in CN5); the 2026 VAT refund guide for UAE nationals building homes (S51); e-invoicing dates (S82, one paragraph linking `/blog/uae-e-invoicing`); Procore's Middle East entry and FirstBit's published AED figure as market context (S56, S52) |
| First-party element | A UAE site payroll calendar (attendance cut-off, WPS file, the 1st) and a summer shift plan that keeps outdoor work out of 12:30 to 3 pm |
| Overlap risks | `uae-e-invoicing` (one paragraph only), `outsource-software-development-india-uae`; siblings: CN6 gives the UAE one line and links here; CN8 owns Art. 44 |

### CN4. Saudi Arabia (wave B)

| Field | Detail |
|---|---|
| Title | **Construction Software in Saudi Arabia: ZATCA, Mudad, GOSI** (57) |
| Meta | What construction software needs in Saudi Arabia: Arabic e-invoices through ZATCA's Fatoora, wages through Mudad, GOSI and Nitaqat counts, and retention. (153) |
| Slug | `/blog/construction-software-saudi-arabia` |
| Target query | construction erp saudi arabia · construction software riyadh · zatca e invoicing construction (not measured; "erp for construction company" 10 to 100 in Saudi with bids to ₹2,226, S1) |
| Market | Saudi Arabia |
| Angle | The Saudi rules that shape a contractor's billing and payroll, and what to ask any vendor that says "ZATCA Phase 2" |
| Facts only it has | Fatoora by 1 Feb 2027 at SAR 187,500 (S82); VAT due at the certified phase (S61); GOSI 2026 rates and their conflict (S62); Nitaqat counts only Qiwa contracts from 15 Apr 2026 (S63); midday ban (S49); Muqawil membership SAR 750 to 10,000 and Etimad (S64); retention is contractual, 5 to 10% (S65); "مستخلصات" as the Arabic term; Mostaql build requests as a sign buyers want custom systems (S67) |
| First-party element | A Saudi go-live checklist for a contractor's system (Fatoora, Mudad file, Qiwa contracts, Arabic bill layout as sample data) |
| Overlap risks | `uae-e-invoicing` (its Saudi comparison section: link, do not repeat); siblings: CN5 holds the cross-country tax point table; CN6 gives Saudi one line |
| Note | Arabic lines only after a named native Arabic writer checks them |

### CN5. RA bills and retention (wave B)

| Field | Detail |
|---|---|
| Title | **RA Bills and Retention for Contractors in India and the GCC** (59) |
| Meta | How contractors in India and the GCC raise RA bills and hold retention: the measurement, the deductions, when GST or VAT falls due, and a sample bill to copy. (158) |
| Slug | `/blog/ra-bill-retention-contractors` |
| Target query | ra bill format · running account bill · retention money in construction · ra bill software (not measured) |
| Market | India, the UAE, Saudi Arabia (one row each for Qatar, Kuwait, Oman, Bahrain: no VAT or the rate only) |
| Angle | The one place that explains the bill, the deductions (retention, advance recovery, TDS [verify], material issued), the tax point by country and paying your own subcontractors on time |
| Facts only it has | Retention 5 to 10%, half at completion and half after defects liability, as practice (S23, S65); ITC reversal after 180 days (S25); retention taxed on receipt (S26); 45 day MSME rule (S27); UAE retention date of supply (S50); Saudi VAT at the certified phase (S61); the 2022 rise to 18% on government works (S28) |
| First-party element | A sample RA bill (sample data): measurement, cumulative to date, this bill, retention, advance recovery, tax, net payable; downloadable as a sheet |
| Overlap risks | CN3 and CN4 carry one line each on retention and link here; `erp-implementation` (GST and e-invoicing section): link |

### CN6. GCC payroll and summer hours (wave B)

| Field | Detail |
|---|---|
| Title | **Construction Payroll in the GCC: WPS and Summer Work Hours** (58) |
| Meta | Construction payroll rules for 2026 in Qatar, Kuwait, Oman, Bahrain, the UAE and Saudi Arabia: wage protection deadlines, summer work bans, what to track. (154) |
| Slug | `/blog/construction-payroll-wps-gcc` |
| Target query | wps payroll software · construction payroll software uae · wage protection system qatar · kuwait wage protection system (not measured) |
| Market | Qatar, Kuwait, Oman, Bahrain in full; the UAE and Saudi Arabia one row each linking CN3 and CN4 |
| Angle | One table of six countries' 2026 wage protection deadlines and summer bans, then what the attendance and payroll system must enforce |
| Facts only it has | Qatar Decision 50 of 2026 and the 10 am to 3:30 pm ban with 388 sites charged (S68, S69); Kuwait's KWPS and the 11 am to 4 pm ban (S71, S49); Oman's Resolution 729 of 2024 thresholds and the 12:30 to 3:30 pm ban (S72, S49); Bahrain's LMRA WPS from Feb 2026 (S73); three-decimal dinars and rials (S82) |
| First-party element | The six-country table (each cell sourced and dated) and a payroll month calendar per country |
| Overlap risks | CN3 and CN4 (their WPS and Mudad detail stays there); keep the six-country rows short so the 20% overlap check holds |
| Split later | A Qatar or Kuwait post only if Planner shows 10 to 100 or more for that country's construction phrase **and** 5 facts the split carries that CN6 then drops |

### CN7. ERP or site app (wave A)

| Field | Detail |
|---|---|
| Title | **Construction ERP or a Site App? How Contractors Choose** (54) |
| Meta | Construction ERP, a site app or a custom system? What each covers, what five years cost, what you own, and when a monthly app is the better buy for your firm. (158) |
| Slug | `/blog/construction-erp-vs-site-app` |
| Target query | construction erp vs construction management software · custom construction erp · construction project management tools (not measured) |
| Market | India and the Gulf |
| Angle | The founder's "construction CRM, ERP and project management tools", told as a decision: what a site app (Powerplay type), a packaged ERP (Highrise, CivitBUILD, FirstBit type), Tally with add-ons and a custom build each cover; when a monthly app is the better buy (said first); fit-out firms as their own case |
| Facts only it has | The ERP vs management software scope split (S74); "not a full ERP, best as field companion" as one list's view (S6, labelled); Procore's volume-based pricing (S75); what ownership means (code, data, the firm's own WhatsApp number) |
| First-party element | A module coverage matrix (CRM, estimates, boards, DPR, purchases, equipment, labour, payroll, billing, accounts, client portal, camera) across the four routes; our 5 year cost figure from CN1 |
| Overlap risks | `custom-erp-vs-odoo-zoho` (B14) and `low-code-vs-custom-software` (C9): construction-specific only, no Odoo or Zoho tables; CN1 owns all prices (link) |

### CN8. Live site cameras and privacy (wave C)

| Field | Detail |
|---|---|
| Title | **Live Site Cameras for Clients: Privacy Rules for Builders** (57) |
| Meta | Builders who let clients watch the site live must protect workers' privacy: what India's DPDP Rules and UAE law say, where to point cameras and what to keep. (157) |
| Slug | `/blog/construction-site-camera-privacy` |
| Target query | construction site camera · construction time lapse camera india · live construction camera (not measured) |
| Market | India and the UAE (one line each for the other Gulf states: data law named, not explained) |
| Angle | The founder's "view live work (sourced from CCTV)", done safely: camera placement on the structure, not on faces or rest areas; notices on site; no audio; client access to their own project only; time-lapse instead of live where people are close; retention |
| Facts only it has | DPDP Rules and the government's word on AI CCTV (S39); Ahmedabad's mandate and builders' privacy objection (S41); RICS on webcams (S42); Metro Group's tracker (S43); OpticVyu since 2017 (S44); UAE Art. 44 penalties (S46) |
| First-party element | A site camera privacy checklist and a sample notice for workers (English and Malayalam; Arabic once a native writer checks it) |
| Overlap risks | `dpdp-compliance-checklist` (link for the Act; no repeat) |
| Gate | Publish only after (1) the product decision that the camera feature ships, and (2) a lawyer reads the India and UAE lines. Not legal advice |

### 6.1 Release order

| Wave | URLs | Why |
|---|---|---|
| A | the page, CN7, CN1, CN2, CN3 | The page needs its "why custom" (CN7) and its cost answer (CN1) at once; the home market (CN2) and the Gulf market with the most clicks and new 2026 rules (CN3) |
| B | CN4, CN5, CN6 | Saudi Arabia (highest bids, S1), the billing guide, then the four smaller Gulf states in one post |
| C | CN8 | After the camera decision and the legal read |

Each URL publishes the day it passes its checks (founder, 11 Oct 2026: no future dating), inside the weekly pace rule (`SEO-BLOG-PLAN.md`), and after the lead releases Odanta and Tailora, as Tailora's posts wait today. The page goes first in the day's indexing plan; IndexNow on publish; each joins `llms.txt` and its sitemap.

### 6.2 Candidates tested and not chosen

| Candidate | Decision and reason |
|---|---|
| Construction CRM for builders (lead to site visit to booking) | **No post.** `/blog/real-estate-crm-kerala` (A5) already covers site visits, channel partners, NRI buyers and RERA for Kerala builders; a second post would split one intent. `SEO-KEYWORDS.md` §3 keeps CRM product searches off posts. Instead: the page's leads H2 carries "construction crm" (100 to 1K in India, S1), and A5 gains one sentence linking the page |
| Separate Qatar, Kuwait, Oman and Bahrain guides | **Fold into CN6.** Construction phrases are 10 to 100 for all five smaller Gulf states together (S1), and "erp for construction company in dubai" had no data at all; their unique facts are payroll and heat rules. Split on evidence (CN6 note) |
| Construction payroll and WPS across the GCC | **Chosen as CN6**, scoped to the four smaller states plus one row each for the UAE and Saudi Arabia, so it does not copy CN3 and CN4 |
| A separate Gulf cost post | **No.** Gulf prices go in one paragraph of CN1 and the cost section of each country post, from `prices.ts` |

**Update after the review (11 Oct 2026).** The founder's brief asked for posts on "construction crm" and on pricing "based on different nationals" (`critic.md` must fix 8). Two posts are now being written: **CN9**, a construction CRM for contractors (`/blog/construction-crm-contractors`: from enquiry and tender to a signed job, the pipeline §1.2 row 3 says is rarely written about; builders selling units stay with `/blog/real-estate-crm-kerala`), and **CN10**, construction software cost across the six GCC countries (`/blog/construction-software-cost-gcc`: Gulf prices in AED, SAR, QAR, KWD, OMR and BHD, which CN1 then links instead of carrying its own Gulf paragraph). Their rows and checks belong to the posts' own files and `docs/SEO-BLOG-PLAN.md`; `plan.md` §7 lists all ten.

### 6.3 Overlap rules for the cluster

1. The site's cluster check on the page, the three other proposals and the eight posts: at most 20% shared 8-word sequences between any two; at least 5 numbers, dates or names on each that no sibling carries.
2. One home per fact family: prices in CN1; retention and tax points in CN5; UAE WPS in CN3; Saudi payroll in CN4; the four smaller states in CN6; camera law in CN8; the decision in CN7.
3. Competitors named only in posts, with public, dated facts; never on the page.

### 6.4 Later, on evidence (each needs Planner 10 to 100 or more in India and 5 facts no sibling has)

- "BOQ and Estimates: From Drawings to a Tender Price" (50), on "boq software" or "construction estimating software india".
- "Daily Progress Report (DPR) for Sites: A Free Template" (54), on "dpr format" or "site diary app".
- "Construction Equipment Cost per Hour: What to Track" (51), on "construction equipment management software".
- "Paying Subcontractors on Time: MSME 45 Days and Retention" (57), on subcontractor phrases; only if CN5 does not already rank for them.

---

## 7. Never list

- **No city or country pages** for the product, under any folder: kerala, kochi, calicut, thiruvananthapuram, mumbai, bengaluru, pune, delhi, dubai, abu dhabi, sharjah, uae, saudi arabia, riyadh, jeddah, qatar, doha, kuwait, oman, muscat, bahrain, manama.
- **No wording variants as pages:** construction management software, construction project management software, construction crm, builder crm, contractor billing, ra bill software, boq software, labour management, construction payroll, equipment management, site camera.
- **No feature sub-pages of the proposal** (no `/proposals/construction-erp-software/<module>`); modules are H2s.
- No "best", "top" or "#1" construction software lists or titles; no ratings, reviews, client counts or savings figures for Lintora; no Product, SoftwareApplication, AggregateRating, Review or FAQPage markup.
- No builders' sales CRM post (6.2: `/blog/real-estate-crm-kerala` owns it; CN9 covers only a contractor's pipeline from enquiry and tender to a signed job); no Arabic or Malayalam page, and no machine translation; no claims of ZATCA, FTA or any certification or accreditation we do not hold; no partner-status claims for any vendor.
- No result claims from live cameras or AI (no "AI safety detection", no "x% faster"); no live camera demo with real people's faces.
- The builders Marketlube markets for (Luxart Builders, Hiline Developers) never named on the page (SD1), and never described as software clients anywhere.
- No separate domain for the product, and no web address for it in any copy until the founder sets one.

---

## 8. Next run: Keyword Planner phrases (66), by market

Settings as the 8 Oct IT run (S1): Google only, the last 12 months available, historical metrics, all languages; locations: India; Kerala; UAE; Saudi Arabia; Qatar; Oman, Bahrain and Kuwait together. Phrases already measured in section 1.1 are left out except where a fresh exact-match reading is wanted (marked *). All others: volume not measured.

```
SET A  India (national)
construction erp software*
construction erp*
construction management software
construction management software india
construction project management software
construction project management software india
construction project management tools
construction management app
construction software india
construction erp software india
construction erp price india
construction software price
custom construction erp
construction crm*
crm for builders
construction accounting software
construction accounting software india
contractor billing software
ra bill format
ra bill software
running account bill
retention money in construction
boq software
construction estimating software
construction estimating software india
quantity takeoff software
construction procurement software
subcontractor management software
construction equipment management software
labour attendance app for construction
construction labour management software
construction payroll software india
site diary app
dpr app construction
daily progress report construction
construction client portal
construction site camera
construction time lapse camera india
interior design project management software
SET B  Kerala
construction erp kerala
construction software kerala
construction management software kerala
construction software kochi
construction software calicut
construction cess kerala
k rera quarterly progress report
SET C  UAE
construction erp uae
construction erp software dubai
construction management software dubai
construction accounting software uae
construction payroll software uae
wps payroll software uae
fit out project management software dubai
SET D  Saudi Arabia (Arabic only after a native writer checks the spellings)
construction erp saudi arabia
construction software riyadh
zatca e invoicing construction
برنامج مقاولات
برنامج ادارة المقاولات
برنامج مستخلصات
نظام ادارة مشاريع المقاولات
SET E  Qatar, Kuwait, Oman, Bahrain
construction erp qatar
construction erp kuwait
construction erp oman
construction erp bahrain
wage protection system qatar
kuwait wage protection system
```

What each set decides: A settles the slug condition (5.1) and which "later" posts open (6.4); B decides whether Kochi and Calicut stay in CN2's title; C and D confirm CN3 and CN4's primaries; E decides whether any CN6 country splits; D decides whether an Arabic post is ever worth a native writer.

**Also wanted (Cowork, signed out, as dental `seo.md` §9):** a Google read from Kozhikode for construction erp software, construction management software, construction erp kerala, construction software kochi, ra bill format, construction erp price india, construction site camera; and through Ad Preview for Dubai (construction erp uae, construction management software dubai, wps payroll software uae) and Riyadh (construction erp saudi arabia, برنامج مقاولات). Record the order, page types, AI Overview sources and the first four People Also Ask questions, to lock titles and the FAQ.

**Rank tracker (after publish; next free IDs K208 and B15 in `docs/launch/rank-tracker.csv`, checked 11 Oct 2026, unless another plan claims them first):** construction erp software (the page) · construction erp · construction management software (watch) · construction crm (the page's H2, watch) · custom construction erp (page and CN7, one intent watch) · construction erp price india (CN1) · construction software kerala, kochi, calicut (CN2, from Kochi and Kozhikode) · construction erp uae (CN3, from Dubai) · construction erp saudi arabia (CN4, from Riyadh) · ra bill format (CN5) · wps payroll software (CN6) · construction site camera (CN8) · the product's name (B15).

---

## 9. Open questions and [verify] list

| Item | Status | Default until answered |
|---|---|---|
| The product name | Another researcher's file | `Lintora` in every string; re-measure titles and metas once named |
| The construction rows in `prices.ts` (founder's floor about USD 1,500; round INR and Gulf figures) | Pricing researcher | Meta without a price (5.2) |
| Whether "construction crm" may be an H2 on the page under `SEO-KEYWORDS.md` rule 7 | Rule 7 is written for xale.in's CRM product searches; the proposals note allows a solution's product phrase | Default: one H2 on the page, no post; the lead confirms |
| An `SEO-KEYWORDS.md` row for the page | Odanta has one; Tailora relies on seo-lint's `ROW_ALLOW` | Add a row like Odanta's, with CN1 to CN8 primaries beside it |
| Kerala's QPR rules and the current cess procedure | Search summaries only | Read rera.kerala.gov.in and K-SMART before CN2 |
| GST rates on works contracts after 22 Sep 2025 | Sources conflict | Read the CBIC notifications before CN1 and CN5 print a rate |
| UAE midday fines for 2026; WPS sanction days | Older or conflicting sources | Read MoHRE before CN3 |
| GOSI rates for Saudis registered after 3 Jul 2024; Nitaqat construction targets | Sources conflict | Read GOSI and Qiwa before CN4 |
| Bahrain's 2026 summer ban; Kuwait KWPS against the older rule | Not found or unclear | Read the ministries before CN6 |
| Camera law in India and the UAE for fixed site cameras | Commentary only | A lawyer reads CN8 before it publishes |
| Malayalam and Arabic in the product | Product decision | Gap 12 claims drop if not shipped |
| SD1: name the two builders on the page | Decided 11 Oct 2026 | Never on the page (5.9) |

---

## 10. Sources (all read 11 Oct 2026 through WebSearch summaries unless marked [repo])

- **S1** [repo] Keyword Planner IT round 1, `docs/research/keyword-planner/2026-10-09-it/` (`discover-ideas.csv`, `volumes-708.csv`, `README.md`), run 8 Oct 2026.
- **S2** Tally Solutions, "Construction ERP Software: Manage Projects, Costs & Compliance", https://tallysolutions.com/construction-erp-software/ ; "Construction Accounting Software", https://tallysolutions.com/accounting-software/construction/
- **S3** SoftTech Engineers, "SoftTech Engineers launches CivitBUILD, an exclusive cloud based and AI powered construction ERP software", https://softtechglobal.com/softtech-engineers-launches-civitbuild-an-exclusive-cloud-based-and-ai-powered-construction-erp-software/
- **S4** G2, "Highrise ERP, Construction Management Software" (Kanix Infotech), https://www.g2.com/sellers/kanix-infotech
- **S5** Techimply, "Highrise ERP" profile, https://www.techimply.com/profile/highrise-erp-construction-management-software
- **S6** Construction Estimator India posts, including the India construction ERP comparison (https://constructionestimatorindia.com/?p=10059), small business management software (https://constructionestimatorindia.com/?p=12057), ERP for builders (https://constructionestimatorindia.com/?p=12160), construction software roundup (https://constructionestimatorindia.com/?p=7654), estimating software (https://constructionestimatorindia.com/?p=5743), construction ERP in Dubai and the UAE (https://constructionestimatorindia.com/?p=2299). Titles paraphrased here because they contain dashes.
- **S7** SourceForge, "Best Construction Management Software in India", https://sourceforge.net/software/construction-management/india/
- **S8** Capterra India, construction management software directory, https://www.capterra.in/directory/30057/construction-management/software
- **S9** SoftwareSuggest, "Best Construction Management Software in India", https://www.softwaresuggest.com/construction-management-software/india
- **S10** Powerplay, "Buildertrend, Procore, and Powerplay Comparison", https://www.getpowerplay.in/compare/buildertrend-vs-procore/
- **S11** Techjockey, Powerplay listing, https://techjockey.com/detail/powerplay
- **S12** Powerplay, labour management page, https://www.getpowerplay.in/labour-management/
- **S13** Capterra Canada, "SiteSetu", https://www.capterra.ca/software/1111796/SiteSetu ; SaaSworthy, "SiteSetu pricing", https://www.saasworthy.com/product/sitesetu/pricing
- **S14** CloudHouse Technologies, custom ERP development in Kerala, https://cloudhousetechnologies.com/services/custom-erp-development-in-kerala
- **S15** IndiaMART, Astral Ites LLP ERP solutions, https://m.indiamart.com/astraltechnologies/erp-solutions.html
- **S16** IndiaMART, Sesame Technologies "BPIS Web Based Software", https://m.indiamart.com/proddetail/bpis-web-based-software-4500203033.html
- **S17** Kerala Startup Mission, startup profile (Catalist Construction ERP), https://startups.startupmission.in/startups/8q6Vv
- **S18** Construction Computer Software, "CCS India", https://constructioncomputersoftware.com/home/ccs-india/
- **S19** Codingclave, "builder crm software in kochi", https://codingclave.com/software/sub/builder-crm-software-in-kochi ; "builder crm software in thiruvananthapuram", https://codingclave.com/software/sub/builder-crm-software-in-thiruvananthapuram ; UAE construction page, https://codingclave.com/uae/industries/construction
- **S20** Sell.Do, "Best Builder CRM Software for Developers and Contractors", https://www.sell.do/blog/best-builder-crm-software-for-developers-and-contractors
- **S21** SourceForge, "Compare the Top Construction CRM Software in India", https://sourceforge.net/software/construction-crm/india/ ; Capterra India construction CRM, https://www.capterra.in/directory/30657/construction-crm/software
- **S22** G2, Acrobuild, https://www.g2.com/sellers/acrobuild
- **S23** InfraLens, "Running Account (RA) Bill", https://infralens.in/pmc/billing/running-account-ra-bill ; "Deductions register for RA bills", https://www.infralens.in/pmc/billing/deductions-register-ra-bills ; DPR format, https://infralens.in/formats/site-execution/daily-progress-report-dpr-site
- **S24** Construction Estimator India, RA bill guide, https://constructionestimatorindia.com/?p=11387
- **S25** Khurana & Khurana, "GST issues in construction milestone billing", https://www.khuranaandkhurana.com/gst-issues-in-construction-milestone-billing-tax-treatment-compliance-challenges
- **S26** Lakshmikumaran & Sridharan, Direct Tax Amicus, June 2018, https://www.lakshmisri.com/Media/Uploads/Documents/L&S_Direct_Tax_Amicus_June_2018.pdf
- **S27** TaxGuru, "Finance Ministry clarifies section 43B(h) 45 day MSME payment rule", https://taxguru.in/income-tax/finance-ministry-clarifies-section-43bh-45-day-msme-payment-rule.html
- **S28** TaxGuru, "GST on constructions services to Central & State Government or local authorities wef 18.07.2022", https://taxguru.in/goods-and-service-tax/gst-constructions-services-central-state-government-local-authorities-wef-18-07-2022.html
- **S29** Razorpay Learn, "GST on construction", https://razorpay.com/learn/gst-on-construction/ (with conflicting 2026 blogs)
- **S30** LiveLaw, "1% Construction Cess Only On Actual Construction Cost, Not Entire Contract Value: Kerala High Court", https://www.livelawbiz.com/others-taxes/kerala-high-court-says-1-construction-cess-cannot-be-levied-on-entire-contract-value-546836
- **S31** Onmanorama, 29 Mar 2023, construction workers' welfare fund cess, https://onmanorama.com/news/kerala/2023/03/29/kerala-govt-construction-workers-welfare-fund-cess-building.html ; Onmanorama, 27 Jul 2022, cess on private buildings, https://www.onmanorama.com/news/kerala/2022/07/27/kerala-govt-cess-on-private-buildings.html
- **S32** HR Katha, "Kerala launches Athidhi portal to register migrant workers", https://www.hrkatha.com/news/kerala-launches-athidhi-portal-to-register-migrant-workers/ ; Onmanorama, 4 Sep 2024, "Registration of migrant workers: Kerala govt to launch unified portal, mobile app", https://onmanorama.com/news/kerala/2024/09/04/migrant-workers-registration-mandatory-in-kerala-govt-to-launch-unified-portal-mobile-app.html
- **S33** Gulf Times, "Kerala has 2.5mn migrant labourers: study", https://www.gulf-times.com/story/342276/kerala-has-25mn-migrant-labourers-study
- **S34** Kerala Kaumudi, editorial "Construction sector in crisis", https://keralakaumudi.com/en/en/editorial/editorial/construction-sector-in-crisis-1747872
- **S35** Onmanorama, 5 Jun 2026, "Heavy monsoon rains lash Kerala", https://www.onmanorama.com/news/kerala/2026/06/05/heavy-rain-kerala-imd-alert-death-damages.html
- **S36** Bihar RERA, FAQ, https://rera.bihar.gov.in/FAQs/FAQP.pdf ; Haryana RERA show-cause order, https://haryanarera.gov.in/assistancecontrol/viewOrderPdf/MjUzOTg=
- **S37** EY India, "New labour codes implemented across the country effective 21 November 2025", https://www.ey.com/content/dam/ey-unified-site/ey-com/en-in/alerts-hub/2025/11/new-labour-codes-implemented-across-the-country-effective-21-november-2025.pdf
- **S38** Petpooja blog, "Payroll software for construction in India", https://blog.petpooja.com/industry-business-guides/payroll-software-construction-india/
- **S39** MediaNama, Apr 2026, AI-enabled CCTV and the DPDP Rules, https://www.medianama.com/2026/04/223-govt-ai-enabled-cctv-cameras-dpdp-rules/
- **S40** Khurana & Khurana, "Workplace surveillance, productivity software and employee privacy", https://www.khuranaandkhurana.com/workplace-surveillance-productivity-software-and-employee-privacy
- **S41** PropNewsTime, "Ahmedabad's construction site CCTV mandate faces resistance over privacy issues", https://propnewstime.com/latestnewsstories/MTE0NTg=/ahmedabad-s-construction-site-cctv-mandate-faces-resistance-over-privacy-issues
- **S42** Housing.com, "Site visits: can developers bar home buyers from checking construction progress?", https://housing.com/news/site-visits-can-developers-bar-home-buyers-from-checking-construction-progress/
- **S43** MGS Architecture, "Bringing transparency in real estate", https://www.mgsarchitecture.in/real-estate/bringing-transparency-in-real-estate.html
- **S44** Construction Placements, OpticVyu profile, https://www.constructionplacements.com/company/opticvyu/
- **S45** Brick & Bolt, remote project monitoring, https://answers.bricknbolt.com/task/blog/home-construction-companies-india-remote-project-monitoring
- **S46** BSA, "Legal risks of photography and technology use: navigating privacy laws under Federal Decree-Law No. 34 of 2021", https://bsalaw.com/insight/legal-risks-of-photography-and-technology-use-navigating-privacy-laws-under-federal-decree-law-no-34-of-2021/ ; Hadef & Partners, "No photos, no videos", https://hadefpartners.com/news-insights/insights/no-photos-no-videos-is-photographing-or-videoing-of-people-in-a-public-place-illegal/
- **S47** Deloitte Middle East, "UAE introduces a new rule for WPS effective 1 June 2026", https://www.deloitte.com/middle-east/en/services/tax/perspectives/uae-introduces-a-new-rule-for-wps-effective-1-june-2026.html ; Clyde & Co, "UAE introduces stricter wage protection system enforcement framework", https://www.clydeco.com/es/insights/2026/06/uae-introduces-stricter-wage-protection ; EIG Law, "UAE tightens Wage Protection System rules from June 2026", https://eiglaw.com/uae-tightens-wage-protection-system-rules-from-june-2026/
- **S48** Khaleej Times, "UAE midday break starts June 15", https://www.khaleejtimes.com/uae/uae-midday-break-starts-june-15-work-under-direct-sunlight-banned-during-peak-afternoon-hours ; Gulf News, "Companies told to follow midday break rule", https://gulfnews.com/uae/government/companies-told-to-follow-midday-break-rule-1.1840180
- **S49** Morgan Lewis, "The GCC midday sun rule: what employers need to know across the Gulf" (Jun 2026), https://www.morganlewis.com/blogs/shiftingsandsoflaborlaw/2026/06/the-gcc-midday-sun-rule-what-employers-need-to-know-across-the-gulf ; Clyde & Co, "Understanding the GCC midday work ban", https://www.clydeco.com/en/insights/2026/06/understanding-the-gcc-midday-work-ban
- **S50** BDO UAE, "VAT update: changes to the real estate guide", https://ae-www.bdo.global/en-gb/news/news/vat-update-changes-to-the-real-estate-guide
- **S51** PwC Middle East, "UAE VAT Guide (VATGRH1): VAT refund for UAE nationals building residences", https://www.pwc.com/m1/en/services/tax/middle-east-tax-news-alerts/2026/uae-vat-refund-nationals-building-residences.html
- **S52** FirstBit, cloud ERP, https://firstbit.ae/services/deployment/cloud ; FirstBit, ERP implementation cost for a construction company in the UAE in 2026, https://www.firstbit.ae/blog/guides/how-much-does-erp-implementation-cost-for-a-construction-company-in-the-uae-in-2026-a-complete-break/
- **S53** Dynamics Axis, "Best Construction ERP software in Dubai, UAE", https://www.dynamicsaxis.com/construction-erp-software-in-dubai-uae/
- **S54** Emeron Infospace, "Digitize UAE Contracting with Emeron's Contractor & Project Management Solutions", https://emeron.io/?p=990086
- **S55** Archdesk, "Construction management software Dubai", https://archdesk.com/blog/construction-management-software-dubai
- **S56** PBC Today, Procore's Middle East expansion, https://www.pbctoday.co.uk/news/digital-construction/construction-technology-news/procore-middle-east/95798/
- **S57** Capterra UAE, construction management directory, https://www.capterra.ae/directory/30057/construction-management/software
- **S58** DEV Community (biCanvas), "Construction ERP Software UAE: A Complete Guide for Contractors in 2026", https://dev.to/bicanvas_erp_b531006b2494/construction-erp-software-uae-a-complete-guide-for-contractors-in-2026-1d7h
- **S59** Sendan Technologies, construction and contracting ERP pages, https://www.sendantech.com/en-SA/riyadh/oracle/construction-contracting/erp-implementation and https://www.sendantech.com/en/jeddah/odoo/construction-contracting/erp-implementation
- **S60** Technical Review Middle East, "ProjectVIEW ERP, leading construction ERP system in Saudi Arabia", https://technicalreviewmiddleeast.com/construction/projectview-erp-leading-construction-erp-system-in-saudi-arabia
- **S61** Wafeq, "Construction Progress Billing Under ZATCA E-Invoicing: How to Handle Advance Payments and Retention", https://www.wafeq.com/en-sa/tax-and-reporting/construction-progress-billing-under-zatca-e-invoicing-how-to-handle-advance-payments-and-retention
- **S62** PaySpace, "Saudi Arabia GOSI Contribution Rates Increase 1 July 2026", https://payspace.com/blog/saudi-arabia-gosi-contribution-rates-increase-1-july-2026-new-employee-employer-rates
- **S63** Mercans, "Saudi Arabia Saudization (Nitaqat)", https://mercans.com/glossary/saudi-arabia-saudization-nitaqat/
- **S64** Saudi Contractors Authority, membership, https://sca.sa/en/services/membership ; Muqawil, https://www.muqawil.org/en/contractors/info
- **S65** DLA Piper, "Security of payment: Saudi Arabia", Global Construction Bulletin, https://www.dlapiper.com/insights/publications/global-construction-bulletin/2025/september-2025/security-of-payment-saudi-arabia
- **S66** Daftra blog (Arabic), contracting accounting and guarantees, https://www.daftra.com/blog/?p=6029
- **S67** Mostaql project requests, https://mostaql.com/project/395391 , https://mostaql.com/project/709499 , https://mostaql.com/project/872230
- **S68** EY Tax News, "Qatar amends wage protection system salary payment deadlines effective 8 September 2026", https://taxnews.ey.com/news/2026-2050-qatar-amends-wage-protection-system-salary-payment-deadlines-effective-8-september-2026
- **S69** The Peninsula, 31 May 2026, "Regulated outdoor summer working hours come into force on June 1 in Qatar", https://www.thepeninsulaqatar.com/article/31/05/2026/regulated-outdoor-summer-working-hours-come-into-force-on-june-1-in-qatar ; Khaleej Times, "Qatar takes legal action against 388 sites violating outdoor work ban", https://www.khaleejtimes.com/world/gulf/qatar-legal-action-388-sites-violating-outdoor-work-ban-2026
- **S70** QDB Binaa directory, project management, https://binaa.qdb.qa/en/project-management ; Codes & Colors, "Qatar's First Construction ERP", https://codesncolors.odoo.com/construction
- **S71** Khaleej Times, "Kuwait launches system to monitor wage payments to private sector employees", https://www.khaleejtimes.com/world/gulf/kuwait-launches-wage-payment-system-private-sector-employees ; Telangana Today, "Kuwait mandates digital salaries for private sector", https://telanganatoday.com/kuwait-mandates-digital-salaries-for-private-sector-including-foreign-workers ; greytHR, "Kuwait WPS Guide 2025", https://www.greythr.com/middle-east/blog/kuwait-wps-ashal-portal-compliance-2025/
- **S72** Gulf News, "Oman sets new wage transfer compliance deadlines for companies", https://gulfnews.com/business/markets/oman-sets-new-wage-transfer-compliance-deadlines-for-companies-1.500230698
- **S73** EY Tax News, 6 Nov 2025, "Bahrain announces mandatory advanced wages protection system effective February 2026", https://taxnews.ey.com/news/2025-2235-bahrain-announces-mandatory-advanced-wages-protection-system-effective-february-2026
- **S74** ERP Focus, "Construction ERP vs Construction Management Software", https://www.erpfocus.com/construction-erp-vs-construction-management-software.html ; Projul, "Construction ERP vs project management software", https://projul.com/blog/construction-erp-vs-project-management-software/
- **S75** Capterra India, Procore, https://capterra.in/software/56250/procore
- **S76** Slashdot, equipment management software in India, https://slashdot.org/software/equipment-management/in-india/ ; Newswire, RKS Construction chooses Cognecto, https://www.newswire.ca/news-releases/ram-kripal-singh-rks-construction-india-s-leading-construction-company-chooses-cognecto-heavy-equipment-management-platform-for-enterprise-wide-implementation-860622445.html
- **S77** App Store, "DPR 360", https://apps.apple.com/in/app/dpr-360/id6747879968 ; Capterra India, "Site Diary", https://www.capterra.in/software/157245/sitediary ; Powerplay, "What is DPR in Construction?", https://www.getpowerplay.in/resources/blogs/what-is-dpr-in-construction/
- **S78** Buildertrend, "Construction Client Portal", https://badge.buildertrend.com/communication/construction-client-portal/ ; Projul, "Construction client portal benefits guide", https://projul.com/blog/construction-client-portal-benefits-guide/
- **S79** IronPros, "BuildSupply Cost Manager", https://www.ironpros.com/product-categories/technology-and-software/materials-logistics-management/procurement-and-supply-chain-management/product/22899501/buildsupply-cost-manager ; Archdesk procurement (UAE), https://archdesk.com/en-ae/solutions/procurement
- **S80** RDash, https://rdash.io/?p=32025 ; Middle East Construction News, "Sobha Interiors opts for ePROMIS ERP software", https://meconstructionnews.com/30579/sobha-interiors-opts-for-epromis-erp-software/amp
- **S81** ChatDaddy, "WhatsApp CRM for Construction", https://chatdaddy.tech/blog/whatsapp-crm-construction
- **S82** [repo] `docs/research/ai-agents-2026-10-09/facts.md` (WhatsApp rates, secondary); `src/content/prices.ts` (ZATCA threshold, `GULF_DINAR_NOTE`, the seven currencies); `src/content/blog/uae-e-invoicing.md`; `docs/research/dental-2026-10-11/plan.md` §7.3 (UAE e-invoicing dates; Qatar and Kuwait without VAT; Oman 5% and Bahrain 10% VAT; three-decimal KWD, OMR and BHD); `src/content/industries/part-2.ts` (the construction and interiors page); `docs/SEO-KEYWORDS.md`; `docs/SEO-BLOG-PLAN.md`; `scripts/routes.json`.
- **S83** [repo] `docs/research/construction-2026-10-11/rules-india.md` §3.5 (read 11 Oct 2026, mostly as search extracts): Ministry of Labour and Employment, "The Code on Social Security, 2020", https://labour.gov.in/static/uploads/2025/07/b0620548445580767b5c0d18c95c26f7.pdf [primary, search extract]; Onmanorama, 24 Nov 2025, "Building cess only for houses above ₹50 lakh as new labour codes take effect", https://onmanorama.com/news/kerala/2025/11/24/construction-cess-exemption-labour-codes-kerala.html ; Taxmann, "[Analysis] BOCW Cess under Code on Social Security 2020", taxmann.com/post/blog/analysis-bocw-cess-under-code-on-social-security ; Taxheal on S.O. 2322(E) [secondary, search extract]. Added after the review (`critic.md` must fix 1, F8).
