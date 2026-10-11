# Dental clinic software: what people search, who ranks, the gaps, and the page plan (SEO)

**Researched 11 Oct 2026, 02:09 to 02:35 IST, for the dental clinic software product (name still open, written `<Name>` below).** Planning only: nothing in the repo, the live site or any account was changed. Every ranking list here is **web search, not Google's order** (DuckDuckGo's html endpoint and Bing, which share one index), unless it says Google. Search volumes come only from earlier Keyword Planner runs; the new dental phrases are unmeasured until the Cowork run in section 8. Working files, raw pages and scripts are in `seo-work/` beside this file (section 12).

---

## The answer in brief

1. **Demand is real but mostly unmeasured.** Google's suggestions show buyers typing "dental clinic software (india)", "dental clinic management software india", "dental practice management software india/price", "dental software kerala", "offline dental software india", "dental billing software india", "ai receptionist for dental clinics", "dental practice management software dubai", "nabidh approved clinic management software dubai", "dental software saudi arabia" and, in Arabic, "برنامج عيادة اسنان". Kochi, Calicut, Kuwait, Oman, Bahrain and Riyadh dental phrases return no suggestions (small demand). The only measured neighbours: "hospital management software" 1K to 10K in India and 100 to 1K in Kerala (up 900% a year), "ai receptionist for clinics" 10 to 100 in India, Kerala, the UAE, Qatar and Saudi Arabia (3-month change +900%), "crm dental" and "crm for clinics" 10 to 100. The Keyword Planner list in section 8 (65 phrases, six locations) fixes this.
2. **India's head terms belong to cheap SaaS and "best of 2026" lists.** On 21 India searches, 112 of 210 results are vendor product pages and 36 are lists; 13 of 19 readable product pages print a price, from ₹333 to ₹2,999 a month or ₹6,999 to ₹38,000 a year. A custom build at ₹1,00,000 cannot win "dental clinic management software" on price; it can win on fit, ownership, the AI receptionist and the Gulf.
3. **A direct neighbour:** Dentobees, a dental SaaS at HiLITE Business Park Phase 2, Kozhikode (our own business park), is in the top 10 of 10 of our 21 India searches (first for "dental software calicut", third for "dental billing software", fourth for "dental clinic management software"), with plans of ₹12,000, ₹20,000 and ₹38,000 a year. Aumy (aumai.co.in) already sells an "AI receptionist for dental clinics in India" at ₹5,000 a month plus ₹50,000 to ₹1,00,000 setup, AI calls extra.
4. **Kerala, Kochi and every Gulf country are answered by template pages.** Sibling city or country pages from one vendor share 50% to 93% of their 8-word sequences (Modirify's UAE, Kuwait and Saudi pages 91% to 93%, with the same "1,200" labelled AED, KWD and SAR; ObjectDeveloper's Kerala and Kochi pages 86%). 72 of the 160 Gulf results are such geo pages, some of 167 to 345 words. Bing ranks them today; how Google treats them is unknown until the read in section 9.
5. **The gaps are facts, not features.** Of 108 ranking pages read: 0 mention Kerala's rule to display fees in Malayalam and English, 3 mention Malayalam at all (two say Malayalam is "on the roadmap"), 0 explain UAE zero-rated healthcare VAT, 0 the Saudi rule that citizens' private healthcare is VAT-free to them, 0 that KWD, OMR and BHD use three decimals, 0 TRAI's 2026 rule for AI calls, 1 the UAE telemarketing rules, 0 say their AI tells callers it is an AI, 0 cite any study on reminders while 7 print no-show cuts of 30% to 70% with no published method, and 19 cite HIPAA, a US law. Two sample invoices tax treatment that is normally exempt or zero-rated.
6. **Architecture: one product page plus useful guides, no geo landing pages.** The product page lives at `/proposals/dental-clinic-management-software`. Country and state content goes out as buyer's guides (posts) that each carry rules only that place has: Kerala (with Kochi and Calicut in the title, not as pages), Dubai and the UAE, Saudi Arabia, Qatar, Kuwait, and one India and GCC rules table that also holds Oman and Bahrain. The site's own ledger caps commercial geo pages at 12, says "Dubai service pages on .in: never" and keeps the Kochi, Qatar and Riyadh agency pages noindex for want of local proof; a "dental software Kuwait" landing page with no Kuwaiti clinic is the doorway page the founder dislikes.
7. **Eight topic posts:** custom versus monthly plans (the founder's "importance of custom dental software"), a features checklist, cost in India and the Gulf, WhatsApp reminders, inventory with expiry and implant lots, part payments and advances, the AI receptionist for dental clinics, and recalls and follow-up automations. Each has a first-party element (our price model, a downloadable checklist or template, our SERP study, sample screens).
8. **The AI features are an SEO asset if they stay honest.** Section 7 sets out which rules apply to reminder and follow-up calls by country: in India an AI-dialled call is an "A2P call" to be declared to the telecom provider (from mid-November 2026 at the earliest), enquiry follow-ups within 7 days, DPDP notice and consent from 13 May 2027; in the UAE the telemarketing rules (9 am to 6 pm, ask before marketing, announce recording) and the health data law that keeps patient data, and so call transcripts, in the UAE. No clinical or diagnostic AI claims: Saudi Arabia's SFDA treats AI dental diagnosis as a medical device (it authorised "Dental IQ" on 10 Sep 2026).
9. **Release:** the product page with four posts first (custom versus monthly, cost, AI receptionist, Kerala), then the UAE, Saudi and rules-table guides with the checklist and WhatsApp posts, then Qatar, Kuwait, inventory, billing and recalls. Publish each when it passes checks; Google requests follow the daily indexing plan.
10. **Two Cowork runs before titles freeze:** Keyword Planner for 65 dental phrases in India, Kerala, the UAE, Qatar, Saudi Arabia, and Oman with Bahrain and Kuwait (section 8), and a 20-search Google read, signed out from Kozhikode and through Ad Preview for Dubai (section 9).

---

## 1. How this was done

| Pass | What | When (IST, 11 Oct 2026) | Result |
|---|---|---|---|
| Google autocomplete | `suggestqueries.google.com`, client=firefox, 3 to 4 s apart: 33 India seeds, 21 Gulf seeds (asked with gl=ae and gl=sa), 5 Arabic and Malayalam seeds | 02:09:39 to 02:15:22 | 80 requests, all HTTP 200. **The gl setting made no difference** (ae and sa returned identical lists), so suggestions reflect an Indian IP, not Gulf users. |
| DuckDuckGo html | 37 searches: 21 India (kl=in-en), 16 Gulf (kl=xa-en, "Arabia, English"); about 8 s apart | 02:10:17 to 02:15:11 | All HTTP 200, 10 results each, 370 results. |
| Bing | Same 37, cc=IN or the Gulf country, cookie jar, 12 to 16 s apart | 02:10:27 to 02:16:03 | The 21 India searches matched DuckDuckGo exactly (10 of 10 URLs, same order). Bing's UAE market returned a "no results" page twice, so the pass stopped; DuckDuckGo's Arabia region stands in for the Gulf. Count the two engines as **one Bing signal**. |
| Page reads | 120 ranking pages, once each with curl, 3 s or more per host | 02:16:06 to 02:22:11 | 108 readable (HTTP 200, over 150 words). 12 not: Cloudflare 403 (SourceForge), 404s (dento365.in/kochi, Exploracion's Kuwait page), timeouts (cliniify.in, dentalerp.in), JavaScript shells (dentalflow.co.in, oravue.in, dentflo.in, dentzee.com, sa.dentaltap.com, vuedent.com) and one expired domain (sourcetechbh.com). |
| WebFetch and WebSearch | Dentobees, SFDA, CMS (UAE health data), and about 25 searches for the country facts in section 6.3 | 02:10 to 02:35 | WebSearch is a US index; it was used for facts and a second view only. |
| Earlier data reused | Keyword Planner IT rounds 1 and 2 and AI round 2 (Sep 2025 to Aug 2026), `docs/research/ai-agents-2026-10-09/facts.md` (9 Oct 2026), the live clinic marketing post's Kerala rule, `src/content/prices.ts` (Saudi e-invoicing note) | read 11 Oct | Cited where used. |

**Page-type labels** (section 3) come from rules on URL and title, spot-checked by hand: vendor product page, vendor geo page (a city or country page of a vendor), list or comparison, guide or blog post, dev agency, login or portal, marketplace or social, official. Treat counts as approximate.

**Not possible here:** Google's own order (section 9 asks Cowork), search volumes for the new phrases (section 8), and several primary legal texts (section 10).

---

## 2. What people type

### 2.1 Phrase families

| Family | Phrases seen (Google suggestions or ranking titles) | Intent | Where |
|---|---|---|---|
| Heads | dental software · dental clinic software · dental clinic management software · dental practice management software · dental clinic management system · dental management software · dental software for clinic | product, comparison | India mostly; the same phrases in the Gulf with a place |
| India | dental software india · dental clinic software in india · dental clinic management software india · dental practice management software india · dental patient management software india · best dental software in india (never in our titles) · free dental software india · **offline dental software india** | product, price | India |
| Kerala | dental software kerala (suggested) · dental software in kerala · dental clinic software kerala · dental clinic software kochi · dental software calicut (no suggestions; ranking pages exist) · clinic management software kerala · hospital management software kerala | product, local | Kerala |
| Price | dental software price · dental practice management software price · dental clinic software price in india · how much does dental software cost · clinic management software price · clinic management software india cost · brand prices ("bestosys dental software price", "oryx", "curve", "dentrix", "exocad") | price | India and global |
| Custom | custom dental software · customizable dental ehr software · dental software development · "تصميم برنامج عيادة اسنان" (designing a dental clinic program) | build | India, Arabic markets |
| Modules | dental billing software (india, free, names) · dental clinic billing software · dental accounting software · dental appointment software · dental scheduling software · dental appointment reminder software · dental patient portal · dental emr software · dental charting software · tooth charting software · dental inventory management (list, spreadsheet, template, checklist) · dental lab management software (india) · dental clinic crm · dental practice crm | feature, template | India and global |
| AI and messaging | ai receptionist for dental clinics · ai receptionist for dental office · ai front desk for dental office · ai dental charting software · dental appointment reminder message (text sample, templates, email) · whatsapp appointment reminder for dental clinic (ranking guides) | product, how-to | India, UAE |
| Gulf, English | dental software dubai · dental practice management software dubai · dental software uae · clinic management software dubai · **nabidh approved clinic management software dubai** · medicoplus clinic management software dubai · dental software saudi arabia · clinic management software in saudi arabia · nphies integration (api, implementation guide) · clinic management software kuwait · clinic management system kuwait | product, compliance | UAE, Saudi, Kuwait |
| Gulf, Arabic | برنامج عيادة اسنان (dental clinic program) · برنامج ادارة عيادة اسنان · برنامج ادارة عيادات الاسنان · نظام ادارة عيادات الاسنان (dental clinics management system) · each also with مجاني (free) | product, free | Arabic markets (the suggestions also carry Jordanian hospital names, so part of this is Levant demand) |

### 2.2 Noise to keep out of our targets

Free and download searches ("dental clinic software 6.7 free download", "free download full version", "open source", "github", "codecanyon"), student projects ("dental clinic management system project pdf", "using php and mysql", "capstone project"), jobs and courses ("dental software jobs", "dental courses in uae"), patient searches ("dental clinic whatsapp number", "dentist in qatar", "teeth cleaning price in qatar", "dental price list qatar") and CAD tools ("exocad", "3shape"). Our cost post may answer "is free software enough?" in one section; nothing targets these.

### 2.3 What earlier Keyword Planner runs already measured (Google, Sep 2025 to Aug 2026, ranges)

| Phrase | India | Kerala | UAE | Qatar | Saudi | Oman, Bahrain, Kuwait | Source |
|---|---|---|---|---|---|---|---|
| hospital management software | 1K to 10K | 100 to 1K (+900% a year) | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | IT round 1, `docs/research/keyword-planner/2026-10-09-it/volumes-708.csv` |
| hospital management software in kerala | 10 to 100 | 10 to 100 | 10 to 100 | 0 to 10 | 0 to 10 | 0 to 10 | same |
| booking software for clinics | no data | no data | no data | no data | no data | no data | same |
| ai receptionist for clinics | 10 to 100 (top bid ₹108) | 10 to 100 | 10 to 100 | 10 to 100 | 10 to 100 | 0 to 10 | AI round 2; 3-month change +900% |
| ai receptionist | 1K to 10K (top bid ₹249; +900% a year) | 10 to 100 | 10 to 100 (₹709) | 10 to 100 | 10 to 100 (₹1,728) | 10 to 100 | AI round 2 (`docs/research/ai-agents-2026-10-09/demand.md`) |
| crm dental · crm for clinics | 10 to 100 · 10 to 100 | 10 to 100 · 10 to 100 | 10 to 100 · 10 to 100 | GCC5 10 to 100 | | | IT round 1 Discover ideas |
| dental web design · dental website design | 100 to 1K | 10 to 100 | 10 to 100 | GCC5 10 to 100 | | | same |

---

## 3. Who ranks today (web search, not Google's order)

### 3.1 Page types by search (DuckDuckGo; Bing identical for India)

| Market | Search | Page types in the top 10 | First three domains |
|---|---|---|---|
| in | dental clinic software | product 5; list 3; guide 2 | dentalflow.co.in, dentsoftware.com, softwareadvice.com |
| in | dental clinic management software | product 8; list 2 | dentee.com, worldmetrics.org, adrine.in |
| in | dental practice management software | product 6; list 4 | softwareadvice.com, adrine.in, dentalflow.co.in |
| in | dental software in kerala | geo 6; product 2; dev agency 1; guide 1 | dentsoft.in, drlogy.com, simpld.in |
| in | dental clinic software kochi | geo 6; product 4 | dento365.in (now a 404), simpld.in, objectdeveloper.com |
| in | dental software india | product 5; list 4; guide 1 | adrine.in, sourceforge.net, densmart.in |
| in | dental clinic management software india | product 7; list 2; guide 1 | cliniify.in, adrine.in, cliniify.com |
| in | dental software price in india | product 4; marketplace 3; list 2; guide 1 | adrine.in, dentisoft.in, aumai.co.in |
| in | custom dental software | dev agency 7; product 2; guide 1 | softprogrammer.com, webstrail.com, codingclave.com |
| in | dental billing software | product 8; list 2 | dentalflow.co.in, vyaparapp.in, dentobees.com |
| in | dental appointment software | product 7; list 3 | goodcall.com, dentalflow.co.in, worldmetrics.org |
| in | dental patient portal | login or portal 8; official 1; product 1 | dentalcrm.in, dentalintel.com, ors.gov.in |
| in | dental clinic software kerala | product 5; geo 4; dev agency 1 | drlogy.com, dentsoft.in, nextgenpro.in |
| in | dental software calicut | product 6; marketplace or social 3; list 1 | **dentobees.com**, rawkode.in, facebook.com (Dentobees, Calicut) |
| in | dental clinic management system | product 9; list 1 | dentosoft.net, mongid.com, dentalerp.in |
| in | dental inventory management software | list 5; product 5 | worldmetrics.org, sowingo.com, softwareworld.co |
| in | dental lab management software | list 5; product 5 | softsmile.com, worldmetrics.org, dentnode.com |
| in | whatsapp appointment reminder for dental clinic | guide 6; product 4 | dentospire.com, dentalreminder.in, dododentist.com |
| in | ai receptionist for dental clinic | product 10 | getviva.ai, dentalys.ai, aumai.co.in |
| in | clinic management software kerala | geo 7; product 3 | treatpatient.com, clinicsoftware.com, medochms.com |
| in | dental emr software india | product 6; guide 2; list 2 | siliconpractice.in, smartdentaldesk.com (two) |
| ae | dental software dubai | geo 5; product 3; list 2 | dentalsoftwaredubai.com, softwaresuggest.com, patientbridge360.com |
| ae | dental clinic management software dubai | product 5; geo 4; list 1 | dentalsoftwaredubai.com, remedico.app, toplineuae.com |
| ae | dental software uae | geo 4; product 4; list 2 | softwaresuggest.com, healthcluster.co, patientbridge360.com |
| ae | dental software abu dhabi | geo 7; product 3 | patientbridge360.com, miraaltech.com, hixdent.com |
| ae | nabidh integrated dental software | product 6; geo 3; official 1 | dentsoftware.com, toplineuae.com, healthcluster.co (nabidh.dha.gov.ae at 7) |
| ae | ai receptionist for dental clinic dubai | product 4; geo 3; guide 1; list 1; social 1 | majleads.com, huskyvoice.ai, heyanaya.ai |
| sa | dental software saudi arabia | geo 4; product 3; list 2; official 1 | healthcluster.co (two), patientbridge360.com (sfda.gov.sa at 8) |
| sa | dental software riyadh | geo 6; product 3; list 1 | dentalkingsoftware.com, miraaltech.com, healthcluster.co |
| sa | nphies integrated dental software | product 5; official 2; marketplace 2; geo 1 | medinous.com, portal.nphies.sa, youtube.com |
| sa | dental clinic software arabic | product 9; marketplace 1 | vuedent.com, 3iyadat.com, tabeebplus.com |
| qa | dental software qatar | geo 8; list 1; product 1 | dentsoftware.com, zoftwarehub.com, patientbridge360.com |
| qa | clinic management software qatar | geo 6; list 3; product 1 | tabeebplus.com, hayacorporate.com (two) |
| kw | dental software kuwait | geo 5; product 5 | dentsoftware.com, patientbridge360.com, modirify.com |
| kw | clinic management software kuwait | geo 4; list 2; product 2; guide 2 | tabeebplus.com, medochms.com, sehamax.com |
| om | dental software oman | geo 7; product 2; list 1 | dentsoftware.com, modirify.com, zoftwarehub.com |
| bh | dental software bahrain | geo 5; product 3; list 2 | patientbridge360.com, miraaltech.com, zoftwarehub.com |

Totals: India 210 results (product 112, list 36, geo 23, guide 15, dev agency 9, login 8, marketplace 6, official 1); Gulf 160 (geo 72, product 59, list 18, official 4, marketplace 4, guide 3). Most frequent domains: healthcluster.co 18, patientbridge360.com 14, dentalcrm.in 11, adrine.in 10, dentobees.com 10, dentalflow.co.in 9, dentsoftware.com 8, worldmetrics.org 8, smartdentaldesk.com 7. marketlube.in and xale.in appear nowhere.

### 3.2 India: young SaaS brands and "2026" lists

- **About 25 dental SaaS brands sell to Indian clinics** on these results, most with 2026 on the page: DentalFlow, Dentsoftware, DentalCRM, Dentobees, Cliniify, Dentee, Dentomate, Dento365, Oravue, Clinix, Smart Dental Desk, DentalPro, Densmart, MolarPlus, DentiSoft, Aumy, HelloDentistly, Smile Ledger, Qvickbill, DentalERP, DentalDesk, Dentospire, Dentflo, DentGrow (RawKode, Bengaluru), Dentze.
- **Published prices (read 11 Oct 2026):** MolarPlus from ₹399 a month (₹319 billed yearly); Dentomate ₹333 a month (₹3,990 a year); DentiSoft ₹799 to ₹1,799 a month (shown as discounts on ₹1,499 and ₹2,999); Densmart ₹1,499 and ₹2,999 a month; Dentospire free, ₹7,497 and ₹14,997 a year; Dentobees ₹12,000, ₹20,000 and ₹38,000 a year plus GST; Qvickbill ₹800 a month or ₹8,000 a year; D-Dental (Trichy) ₹6,999 and ₹8,999 a year; Smile Ledger ₹999 once (list ₹7,999), an Excel-based billing file; Aumy from ₹5,000 a month plus ₹50,000 to ₹1,00,000 setup, the AI receptionist and calls priced on top; Sphyx (custom "ERP for dental clinics") from ₹50,000, "you own the code".
- **Lists** take 2 to 4 places on every India head search: adrine.in, codingclave.com (5,329 words, "10 Tested + Pricing"), worldmetrics.org, molarplus.com's own list, dontin.app, technologycounter.com, softwaresuggest.com, medical365.in. 7 of 8 readable lists carry "2026" in the title.

### 3.3 Kerala and Kochi: template pages from outside Kerala, and one neighbour

- The Kerala and Kochi results are mostly city pages of vendors from elsewhere: DentSoft (dentsoft.in, kerala.php and kochi.php, 58.5% identical, AggregateRating markup), Drlogy (19 to 20 FAQs per state page), ObjectDeveloper (Kerala and Kochi pages 85.6% identical), Simpld (Coimbatore, Tamil Nadu, with a Kochi page naming MG Road, Edappally, Kakkanad and Panampilly Nagar), Codingclave (`/states/kerala/`, ₹29,999 plus ₹2,999 a month), Clinemo, Pappyjoe (Kochi), NextGenPro, Webovasoft.
- **Kerala-based dental software that ranks:** Dentobees, "Door No. 2328, 3rd Floor, Phase 2, Hilite Business Park, Kozhikode 673014" (our building complex), with testimonials from dentists in Calicut and Malappuram, WhatsApp credits per plan and "basic AI assistance" (WebFetch summary, 11 Oct 2026). Pappyjoe (Kochi) ranks for clinic software generally.
- **Malayalam:** Simpld: "Onboarding for your front-desk team is run in Malayalam or English. The product UI and patient WhatsApp messages are English today (regional language support is on the roadmap)." Clinemo: "Malayalam patient communication templates for WhatsApp are available. Full Malayalam UI is on our roadmap." No other ranking page mentions Malayalam.

### 3.4 The Gulf: geo templates, lists and local vendors

- **Geo templates:** patientbridge360.com (`/geo/<country>/<city>/`, 167 to 345 words, mentions HIPAA), Dentsoftware (`dental-clinic-management-software-<country>`), Modirify (`/ae/en/`, `/kw/en/`, `/sa/en/`, 91% to 93% identical), Exploracion Systems (`/<country>/volume-N/`, pages of about 520 words; the Kuwait page is now a 404), MiraalTech (`/dental-software/<country>/<city>`, Riyadh and Manama 50.5% identical), Zoftware and SoftwareSuggest directories, and Health Cluster (separately written country posts, but the Qatar page lists NABIDH, Malaffi, NPHIES and ZATCA, which are UAE and Saudi systems).
- **Local vendors:** Centaur Software (Dental4Windows, Dubai), Topline UAE, Remedico ("NABIDH Approved Dental Software"), ClinicGateway (names UAE Federal Law No. 2 of 2019), OraCare (AED, UAE), Yolo Clinic (5,535 words), Clinsyst (Doha), Haya (Qatar), SehaMax, Symbiotech (KNET), Meridian and OctoMediCare (Kuwait), CentrixPlus (Odoo dental, Kuwait), SBS, 3iyadat ("with ZATCA support"), VirtueNetz, Dental King and Dentaltap (Saudi), Muscat Software and Movo-X (Oman), Invent Medical (Bahrain).
- **Only 8 of 44 readable Gulf pages print a price.**

### 3.5 AI receptionist and WhatsApp reminders

- "ai receptionist for dental clinic" (India market) is 10 of 10 dedicated AI receptionist products: Viva AI ($899 a month shown), Dentalys ($300 to $480), Aumy (India), Dentilia, Dentiva, Dentina, DentAI, HuskyVoice, Pearla, AirClinic.
- In Dubai: MAJ Leads' blog, HuskyVoice's Dubai pages, heyAnaya ("three plans from AED 1,500 a month"; "Anaya never lets patient data leave the UAE"), Leverage AI, Ahsomatic's comparison, MedCareFlow and Mawidi ("from ~SAR 840/mo").
- "whatsapp appointment reminder for dental clinic" is 6 guides (Dentospire, Whautomate, GrowthScaleX, Keishal, MyClinicDesk, Simpld) and 4 product pages (DentalReminder, Dodo Dentist, Zepiva, GoUltra), one titled "Reduce Patient No-Shows by 70%" with no source.

### 3.6 Custom builds

"custom dental software" is dev agencies (Velvetech, Daffodil, Intellectsoft, BairesDev, Webstrail, SoftProgrammer), mostly written for US clinics (three mention HIPAA), plus Sphyx (India, from ₹50,000) and D-Dental (Trichy). **No Kerala builder ranks**, and no page pairs a custom dental system with a rupee and a dirham price, sample screens and a film.

### 3.7 What the ranking pages carry

| Group | Readable pages | Median words | Print a price | FAQPage markup | SoftwareApplication | AggregateRating |
|---|---|---|---|---|---|---|
| India product pages | 19 | 1,417 | 13 | 8 | 10 | 1 (2 more on unreadable pages) |
| India lists | 8 | 2,269 | 5 | 6 | 2 | 1 |
| Kerala and Kochi pages | 15 | 1,103 | 5 | 5 | 5 | 5 |
| Custom dev pages | 6 | 1,880 | 3 | 4 | 0 | 1 |
| Gulf pages | 44 | 938 | 8 | 13 | 6 | 3 |
| AI receptionist pages | 8 | 1,688 | 6 | 5 | 1 | 0 |
| WhatsApp reminder pages | 4 | 1,739 | 2 | 1 | 2 | 1 |

### 3.8 Near-duplicate geo pages still rank on Bing

Share of the smaller page's 8-word sequences found on the sibling (visible text, menus removed; our own lint fails anything over 20%):

| Pages | Shared |
|---|---|
| modirify.com `/ae/en/` vs `/kw/en/` vs `/sa/en/` | 92.5%, 91.4%, 92.5% |
| objectdeveloper.com Kerala vs Kochi | 85.6% |
| patientbridge360.com Qatar vs Kuwait | 74.8% |
| drlogy.com dental Kerala vs clinic Kerala | 63.3% |
| dentsoft.in Kerala vs Kochi | 58.5% |
| miraaltech.com Riyadh vs Manama | 50.5% |
| dentsoftware.com Qatar vs Kuwait vs Oman | 15.9%, 0%, 0% (written separately) |
| healthcluster.co Riyadh vs Qatar | 5.1% |

---

## 4. What wins, and what we copy or refuse

| What wins on these pages | Copy it? |
|---|---|
| The exact phrase in the title, often with the place: "Dental Clinic Management Software in India", "Dental Software Dubai" | **Yes**, within 60 characters, once per page, and only the place a page is about |
| A price on the page, a free demo, a short "how it works" | **Yes**: our price in rupees and each Gulf currency, a "talk to us" and the film |
| Question headings and FAQ blocks | **Yes**, written from the People also ask boxes (section 9); FAQ markup only where the site already uses it, never on our own prices |
| Lists titled "10 best ... 2026 (with pricing)" | **No** "best", "top" or "#1" in our titles. Our cost post carries a dated, sourced price table instead, which can win the same price searches |
| City and country templates with the name swapped | **No.** Every guide must carry facts only it has (section 6.7) |
| AggregateRating and SoftwareApplication markup on vendor home pages | **No ratings at all** (no users yet). The page uses Service with an Offer, BreadcrumbList and VideoObject, as the SafarDesk proposal does |
| Compliance acronyms in titles (NABIDH, NPHIES, ZATCA) | **Yes, where true and scoped**: "what your system must do for NABIDH" in a guide, never "NABIDH approved" until an integration is certified |
| HIPAA badges, "70% fewer no-shows", "AI diagnosis" | **No**: wrong law for India and the Gulf, unsourced, or a medical claim |

---

## 5. Content gaps an honest, local, detailed builder can fill

Counts are of the 108 readable ranking pages (section 1), matched on visible text, 11 Oct 2026.

| # | Gap | Evidence | Where we fill it |
|---|---|---|---|
| 1 | Kerala's fee display rule (Kerala Clinical Establishments Act 2018, s. 39: rates in Malayalam and English) | 0 of 108 | Kerala guide; billing post; the product's rate card |
| 2 | Malayalam for patients (messages, portal) and Arabic for the Gulf | Malayalam 3 of 108; two Kochi pages say Malayalam is "on the roadmap" | Product page, Kerala guide, WhatsApp post (if the product ships it; see section 10) |
| 3 | Tax by procedure: India's GST exemption for clinical care, UAE zero-rating, Saudi citizens' VAT, Oman's exemption, Bahrain's zero rate, no VAT in Qatar and Kuwait | UAE zero-rating 0; Saudi citizens 0; GST exemption 3; one Indian sample invoice adds 18% GST to a root canal and crown; one UAE sample adds 5% VAT to a crown | Billing post, rules table, each guide |
| 4 | Three-decimal currencies (KWD, OMR, BHD) and real local prices | 0 of 108; Modirify shows the same "1,200" labelled AED, KWD and SAR | Kuwait guide, rules table, billing post, product price table |
| 5 | Calling rules for AI receptionists | TRAI's A2P rule 0; UAE telemarketing rules 1; "the AI says it is an AI" 0; HIPAA cited 19 | AI receptionist post, product FAQ, section 7 |
| 6 | Evidence on reminders | Studies cited 0; 7 print no-show cuts of 30% to 70% ("reported by clinics", "in our data" or nothing) with no published method | WhatsApp post (Cochrane 2013) |
| 7 | WhatsApp prices from 1 Oct 2026 | 0 of 108 | WhatsApp post, cost post |
| 8 | Health data residency, especially for voice AI | UAE health data law named by 1 (ClinicGateway); 2 more mention UAE residency; heyAnaya alone says data never leaves the UAE | UAE guide, AI receptionist post |
| 9 | A Kerala custom builder with a published price, sample screens and a film | none ranks | Product page, custom post, cost post |
| 10 | Implant lot traceability and expiry tracking | implant lots 1; expiry or batch 16 | Inventory post with a free template |
| 11 | Explaining the patient portal to buyers | 8 of 10 results for "dental patient portal" are login pages | Product page section; a later post |
| 12 | Gulf prices at all | 8 of 44 Gulf pages print one | Product page and each guide |
| 13 | Gulf patients of Kerala clinics (UPI from Gulf numbers, WhatsApp to Gulf numbers, visits around leave) | 0 of 108 | Kerala guide |
| 14 | Visiting consultants' share and multi-stage treatment plans | 12 mention commissions or visiting dentists, usually in a feature list | Billing post, checklist |

---

## 6. The architecture: one product page, honest guides, no doorway pages

### 6.1 Decisions (each default runs unless the founder says otherwise)

| ID | Decision | Default and reason |
|---|---|---|
| DS1 | Where the product page lives | **`/proposals/dental-clinic-management-software`**: the founder asked for it "as a proposal", the proposals template, PDF and video sitemap exist, and the slug carries the head phrase. If a `/products` section is wanted later, move it once with a 301, never keep two copies |
| DS2 | Country and city pages | **Guides (blog posts), not commercial geo pages.** The page ledger (`docs/SEO-KEYWORDS.md` §1.5) caps indexed commercial city or market pages at 12, lists "Dubai service pages on .in: never", and keeps Kochi, Qatar and Riyadh agency pages noindex for want of local proof; we have no dental client anywhere. A guide that explains what a dental system must do in that country, priced in its currency, is useful and honest, and can still rank for "dental software <place>" (lists and blog posts already rank there). If the founder still wants them as pages: child pages under the hub with the same content and checks, each counted in the ledger's 12, Dubai excepted (the ledger says never) |
| DS3 | Kochi and Calicut | **No pages.** They go in the Kerala guide's title and a section, because no rule differs from the rest of Kerala and we have no clinic there yet. Revisit if a Kochi or Calicut clinic goes live on the product |
| DS4 | Qatar and Kuwait | **Own guides** (the founder named them; their tax, payment, currency and data rules differ). **Fold into the rules table post** if Keyword Planner shows no data for every Qatar or Kuwait phrase in section 8 |
| DS5 | Oman and Bahrain | **Sections of the rules table post**, not guides, until Keyword Planner shows 10 to 100 or more for "dental software oman" or "dental software bahrain" |
| DS6 | Arabic page | **Not now.** Measure the three Arabic phrases first; an Arabic page needs a native Arabic writer (as `prices.ts` already says for Saudi work) |
| DS7 | "Best" lists | **None.** The blog plan keeps buying guides to a pilot of two, and the house rules bar "best", "top" and "#1" in titles |
| DS8 | AI wording | **Administrative AI only**: answers from the clinic's own data, bookings, reminders and calls. Never "AI diagnosis", "detects caries" or X-ray reading, and the AI receptionist never gives clinical advice |
| DS9 | Proof | **One home per proof** (IT plan): Xale's AI and telecaller and the AI receptionist we have in place for Skymark Education are told on `/services/ai-automation`; dental pages name them in one plain sentence linking there. Xale is "built by the team behind Marketlube"; Skymark's receptionist is "reported by our team" and never "built for". **Brightbite Dental** (`src/content/projects/concepts-a.ts`) is a concept and is never cited |
| DS10 | Honesty line | Every page in the cluster says, near the top: a system we build for your clinic from a ready design and scope; no clinic runs it yet. Screens and the film say "Sample data" |

### 6.2 The product page: SEO spec

| Item | Spec |
|---|---|
| URL | `/proposals/dental-clinic-management-software` |
| Title (at most 60) | `<Name>: Dental Clinic Management Software` (about 42 with an 8-letter name). Lock after the Google read |
| H1 and line | "`<Name>`, dental clinic management software built around your clinic", then "Patients, calendar, billing, accounts, stock, a patient portal, reminders and an AI receptionist, for clinics in India and the Gulf" |
| Meta (at most 160) | "Appointments, patients, part payments, stock, WhatsApp reminders, an AI receptionist and a patient portal, built for your clinic from ₹1,00,000." (144) |
| Heading map (each H2 owns one phrase family) | 1 What `<Name>` runs (dental clinic management software) · 2 Calendar and today's chairs (dental appointment software, scheduling) · 3 Patients, charts and prescriptions (dental emr, charting, FDI tooth numbers) · 4 Billing: part payments, advances and dues (dental billing software) · 5 Revenue, expenses and pending payments (dental accounting software) · 6 Stock: medicines, consumables and implant lots (dental inventory) · 7 The patient portal (dental patient portal) · 8 Reminders on WhatsApp, SMS and email (dental appointment reminder software) · 9 Ask your clinic: the AI assistant (ai dental software) · 10 The AI receptionist: calls in and out (ai receptionist for dental clinic) · 11 Automations and today's follow-ups (dental clinic automation, recalls) · 12 Built for India and the Gulf (a country table linking each guide) · 13 Price in rupees and Gulf currencies (dental software price) · 14 Why custom, not another monthly plan (custom dental software) · 15 Sample screens and the film · 16 Work we have done · 17 Questions clinics ask |
| Questions (from SERP and PAA; refine after section 9) | What does it cost, in India and in the Gulf? · Who owns the code and the data? · Does it work when the internet drops? · Malayalam and Arabic? · NABIDH, Malaffi, Riayati, NPHIES, ZATCA: what is included and what is extra? · What do WhatsApp messages cost? · Does the AI receptionist say it is an AI, and when does a person take over? · Can patients see prescriptions, visits and bills? · Can we move our records from our current software or Excel? · How long does it take, and what support follows? · Where is the data hosted (India, UAE or Saudi regions)? · Is it a ready product? (honest answer: DS10) |
| Schema | Service with an Offer (INR 1,00,000; Gulf Offers once the currencies are added), BreadcrumbList, VideoObject for the tour (name, description, thumbnail, uploadDate as a full ISO date with time zone, duration, contentUrl), Organization as provider. **No** SoftwareApplication rating, no AggregateRating, no Review, no FAQ markup on prices |
| Video | The animated tour in the FilmPlayer, the same pipeline as SafarDesk; its title "`<Name>` tour: dental clinic software (sample data)"; listed in `sitemap-videos.xml`; the poster frame shows the dashboard, not a logo |
| Images | Each sample screen with alt text that names the screen and says sample data, for example "Sample screen: today's appointments in calendar view (sample data)" |
| Price lint | The site's price consistency lint fails any "from ₹" or "from AED" figure not in `src/content/prices.ts`: add a dental row (₹1,00,000; the Gulf figure by the file's own rule) and the KWD, OMR and BHD figures before any page prints them |
| Links in | `/services/custom-software-development`, `/services/crm-development`, `/services/erp-development`, `/services/ai-automation`, `/services/app-development` (one line each, no proof copied), `/pricing` (a dental row), `/proposals` (noindex until 3 proposals; this is the second), `/blog/clinic-marketing-kerala`, `/blog/whatsapp-crm-guide`, `/blog/whatsapp-ai-chatbot-business`, `/blog/dpdp-compliance-checklist`, `/blog/uae-e-invoicing`, `/blog/custom-software-development-cost-india`, `/blog/low-code-vs-custom-software`, `llms.txt`. `/industries/healthcare` is gated noindex (only concept projects), so it is not relied on |
| Links out | Every guide and topic post below, the AI page (proof home), `/pricing`, the PDF |

### 6.3 Country and state guides (posts): the facts only each one carries

Status tags: **[primary]** read on a regulator's or vendor's own page; **[secondary]** a law firm, news site or search summary; **[site]** already on marketlube.in; **[verify]** must be read at the source before printing. All read 11 Oct 2026 unless marked.

| # | Slug and title (at most 60) | Targets | Facts only this guide carries |
|---|---|---|---|
| G1 | `dental-clinic-software-kerala` · "Dental Clinic Software in Kerala: Kochi to Calicut" (50) | dental software in kerala · dental clinic software kerala · dental clinic software kochi · dental software calicut | Kerala Clinical Establishments Act 2018, s. 39: fee and package rates displayed in Malayalam and English, no charge above them; Kerala High Court upheld the Act in Nov 2025 and directed display at reception and on websites [site: clinic marketing post; Bar & Bench]. Malayalam patient messages and portal (competitors say "on the roadmap") [primary: simpld.in, clinemo.com]. Gulf patients: 2.2 million emigrants, 80.5% in the GCC (Kerala Migration Survey 2023) [secondary: IIMAD]; UPI for NRIs with international numbers from the UAE, Saudi Arabia, Qatar and Oman, not Kuwait or Bahrain (NPCI circular OC/161/2022-23, 10 Jan 2023) [secondary, verify for later additions]. GST: clinical care exempt (Notification 12/2017-CT(Rate), S.No. 74), cosmetic work taxable [secondary, verify]. Records kept at least 3 years and issued within 72 hours on request (Revised Dentists (Code of Ethics) Regulations, 2014) [secondary, verify]. Our Calicut office at HiLITE Business Park; Kerala proof pointers (Xale, ReelsBuddy, Skymark) [site]. Local options named only with public, dated facts (Dentobees, Pappyjoe, Simpld, Clinemo), with "when a monthly plan is the better choice". Links the clinic marketing post for marketing, never repeats it |
| G2 | `dental-software-dubai-uae` · "Dental Software in Dubai and the UAE: What It Must Do" (53) | dental software dubai · dental clinic management software dubai · dental practice management software dubai · dental software uae · dental software abu dhabi · nabidh approved clinic management software dubai | NABIDH (DHA): connection required for DHA-licensed facilities [secondary; DHA's NABIDH policy PDFs of Oct 2022 to read]. Malaffi (DoH Abu Dhabi): required; without it no licence renewal or Daman claims [secondary: Pabau, Al Tamimi; verify]. Riayati (MOHAP, northern emirates) [primary list pages; verify count]. eClaimLink (DHA) and Shafafiya (DoH) for claims [primary: eclaimlink.ae; verify Shafafiya]. Dubai's Essential Benefits Plan covers dental only in emergencies, 20% coinsurance [secondary: insurers' tables of benefits], so deposits and part payments matter. VAT: healthcare zero-rated, cosmetic work 5% (VAT law Art. 45, Cabinet Decision 52/2017) [secondary, verify]. Health data stays in the UAE (Federal Law No. 2 of 2019, Art. 13; exceptions in Ministerial Resolution 51/2021; fines AED 500,000 to 700,000) [secondary: CMS 22 Jun 2021, Latham], so hosting and the AI receptionist's speech processing should sit in the UAE unless an exception applies (ask counsel). The PDPL (Federal Decree-Law 45/2021) leaves health data with its own law to that law [secondary, verify]. E-invoicing: B2C out of scope for now; invoices to insurers are business-to-business [site: UAE e-invoicing post; verify for clinics]. Tabby lists Dubai dental clinics as merchants (pay in 4, up to 12 months) [primary: tabby.ai merchant pages]. Telemarketing rules for any marketing call (section 7). AED price |
| G3 | `dental-software-saudi-arabia` · "Dental Software in Saudi Arabia: NPHIES, ZATCA, Arabic" (54) | dental software saudi arabia · dental software riyadh · nphies integration · zatca dental clinic | NPHIES (CHI and NHIC): eligibility, prior authorisation and claims; NPHIES publishes a dental billing value set [primary: portal.nphies.sa IG pages]. ZATCA e-invoicing: Arabic tax invoices; businesses whose VAT revenue passed SAR 187,500 in any year from 2022 to 2025 connect to Fatoora by 1 Feb 2027 [site: `prices.ts`, ZATCA read 9 Oct 2026]; simplified invoices at the desk, standard invoices to insurers [secondary, verify]. VAT 15%, but the state bears it on private healthcare for Saudi citizens, who get VAT-free invoices [secondary: MOH statement 7 Jan 2018; ZATCA's healthcare guideline returned 404, verify]. SFDA authorised two AI medical software products on 10 Sep 2026, "Dental IQ" among them, and "cautions against relying solely on the outputs of AI-enabled medical software" [primary: sfda.gov.sa news 19462], which is why our AI stays administrative. PDPL, mada and Tabby or Tamara [verify]. SAR price |
| G4 | `dental-clinic-software-qatar` · "Dental Clinic Software in Qatar: Insurance, Data, Costs" (55) | dental software qatar · dental clinic software qatar · clinic management software qatar | No VAT in 2026; the Council of Ministers approved a draft e-invoicing law [secondary: VAT trackers, verify]. Law No. 22 of 2021: mandatory health insurance for expatriates and visitors, visitors first [secondary: Qatar Living 2026, verify phases]. PDPPL (Law No. 13 of 2016): health is "special nature" data needing a permit [secondary: Simmons & Simmons, Mondaq]. Fawran instant payments (Qatar Central Bank, March 2024; QR 50,000 a transaction) [secondary: QNA 7 Mar 2024]. QAR price; Arabic |
| G5 | `dental-clinic-software-kuwait` · "Dental Clinic Software in Kuwait: KNET, Arabic, Data" (52) | dental software kuwait · clinic management software kuwait · clinic management system kuwait | No VAT; the 2026 to 2030 fiscal plan leaves it out [secondary: VATupdate 24 Jul 2026]. KNET, the national debit network [secondary]. KWD has three decimals (1 dinar = 1,000 fils), so invoices, receipts and reports must show three [ISO 4217, verify wording]. CITRA's Data Privacy Protection Regulation (Resolution 26 of 2024, Gazette 18 Feb 2024) covers CITRA-licensed providers [secondary: Al Tamimi, Access Partnership]; whether a general law covers clinics [verify]. Dhaman insurance for expatriates [verify]. KWD price on its own ladder, never the AED number relabelled |
| G6 | `dental-software-rules-gcc-india` · "Dental Software Rules by Country: India and the GCC" (51) | dental software oman · dental software bahrain · long tails of every country | One table: tax, insurance and claims platform, health data, e-invoicing, payments, currency decimals, language, for India, the UAE, Saudi Arabia, Qatar, Kuwait, **Oman** (VAT 5% with healthcare exempt, Royal Decree 121/2020 and Decision 53/2021 [secondary]; Fawtara e-invoicing pilot from Aug 2026, large taxpayers Feb 2027, the rest Aug 2027 [secondary]; PDPL (Royal Decree 6/2022): processing health data needs a permit from the ministry (MTCIT) [secondary: Clyde & Co, Al Tamimi]; OMR has three decimals) and **Bahrain** (VAT 10% with qualifying healthcare zero-rated; NBR's VAT healthcare guide v1.2 of 31 Mar 2026 [secondary]; PDPL Law No. 30 of 2018 [verify]; BenefitPay and Fawri+, up to BD 1,000 a day [secondary]; BHD has three decimals). Each row links its guide; rows stay short so the 20% overlap check holds |

Every guide: author Althameem Ali with the provenance line, "not legal or tax advice" in the first section, a "checked on" date, the local price, one "how `<Name>` handles this" box linking the product page, and one honest line on what we have not yet built there.

### 6.4 Topic posts

| # | Slug and title (at most 60) | Target | First-party element | Watch for overlap with |
|---|---|---|---|---|
| T1 | `custom-dental-software` · "Custom Dental Software or a Monthly Plan? How to Decide" (55) | custom dental software · why custom dental software (the founder's "importance of custom dental software") | A 5-year cost model: monthly plans (₹333 to ₹2,999 a month and ₹6,999 to ₹38,000 a year, dated and sourced) against ₹1,00,000 plus care; when a monthly plan is the better buy; ownership and export; workflows plans miss (visiting consultants' share, staged treatment, Gulf patients) | `low-code-vs-custom-software`, `zoho-crm-vs-custom-crm` |
| T2 | `dental-clinic-software-features-checklist` · "Dental Clinic Software Features: A Buyer's Checklist" (52) | dental clinic management software features · what software do dentists use · dental software list | A downloadable checklist covering every area (front desk, clinical, lab, billing, insurance, accounts, stock, staff, portal, messaging, AI, automations, reports, compliance by country, export) | none in the blog today |
| T3 | `dental-software-cost-india` · "Dental Software Cost in India (2026): Plans and Custom" (54) | dental software price in india · dental clinic software price · how much does dental software cost · clinic management software price | The dated price table from section 3.2, our price, Gulf prices in AED, SAR, QAR and KWD, WhatsApp message costs; re-checked every 6 months (blog rule) | `custom-software-development-cost-india`, IT16 |
| T4 | `whatsapp-reminders-dental-clinic` · "WhatsApp Appointment Reminders for Dental Clinics" (49) | whatsapp appointment reminder for dental clinic · dental appointment reminder message · dental appointment reminder software | Templates in English, Malayalam and Arabic; timing; Meta's utility rates from 1 Oct 2026 (India ₹0.115 plus GST; UAE AED 0.0576 plus VAT) [secondary, from facts.md]; opt-in; SMS DLT in India; the evidence: Cochrane review 2013, 7 studies, 5,841 people, text reminders raised attendance (risk ratio 1.14, 95% CI 1.03 to 1.26; 67.8% without reminders, 78.6% with texts, 80.3% with calls) [primary: Cochrane CD007458] | `whatsapp-crm-guide`, `whatsapp-ai-chatbot-business` |
| T5 | `dental-inventory-management` · "Dental Inventory: Stock, Expiry Dates and Implant Lots" (54) | dental inventory management · dental inventory list · dental inventory software · dental inventory template | A free inventory template (categories, reorder levels, expiry, lot and serial for implants) | none |
| T6 | `dental-billing-part-payments` · "Dental Billing: Part Payments, Advances and Dues" (48) | dental billing software · dental clinic billing software · dental billing software india | A worked staged treatment (advance, stages, dues) and how advances sit until treatment is done [verify the accounting reference]; tax by country (gap 3); three-decimal currencies | T3 |
| T7 | `ai-receptionist-dental-clinic` · "AI Receptionist for Dental Clinics: What It Can Do" (50) | ai receptionist for dental clinic · dental ai receptionist · ai receptionist for clinics (10 to 100, rising) | Dental call flows (confirm, reschedule, recall, dues, post-visit check), the rules by country (section 7), a dated table of dental and Gulf AI receptionist prices only (heyAnaya, Mawidi, Dentalys, Viva AI, Aumy) | **IT16** "AI Receptionist in India" (keyed "ai receptionist india", 19 Nov) owns the Indian plan table; T7 stays dental and Gulf and passes the AI post family overlap check |
| T8 | `dental-recall-follow-up-automation` · "Dental Recalls and Follow-Ups: Automations That Work" (52) | dental recall system · dental patient recall · dental recall software · dental follow up | The automations list (trigger, condition, channel, timing, log) and the follow-up widget, with sample screens | T4 |
| Later | `dental-patient-portal` · "Dental Patient Portal: What Patients Should See" (47); `dental-lab-case-tracking` · "Dental Lab Cases: Tracking Crowns and Aligners" (46) | dental patient portal; dental lab management software (clinic side) | portal screens; a lab case sheet | after Keyword Planner shows demand |

Categories: G1 to G6, T1, T2, T3, T5 and T6 in "software-erp-and-apps"; T4, T7 and T8 in "crm-and-automation". Every post carries one first-party element (blog rule), a real author and a title of 60 characters or fewer.

### 6.5 What we will not build

Kochi, Calicut, Abu Dhabi, Riyadh, Doha, Muscat or Manama pages; "dental software <city>" templates; "best dental software" lists; free-download or open-source pages; an Arabic page (until DS6); anything about AI diagnosis or X-ray reading; a separate domain for the product (it would split authority; the founder asked for a page on marketlube.in).

### 6.6 Link map

```
                 /services/custom-software-development, crm, erp, ai-automation, app, /pricing
                                           |
                     /proposals/dental-clinic-management-software  (hub)
        ___________________________________|_____________________________________
       |            |              |            |             |           |       |
  G1 Kerala    G2 UAE      G3 Saudi    G4 Qatar   G5 Kuwait   G6 rules table (Oman, Bahrain)
       \____________\______________\______ all link G6 and the hub ______/
  T1 custom   T2 checklist   T3 cost   T4 WhatsApp   T5 inventory   T6 billing   T7 AI receptionist   T8 recalls
  (first link in every post goes to the hub; T7 also links /services/ai-automation and IT16; T4 links whatsapp-crm-guide)
```

### 6.7 Uniqueness and honesty rules for the cluster

1. Run the site's IT checks on the whole cluster: at most 20% shared 8-word sequences between any two pages, and at least 5 numbers, dates or names on each page that no sibling carries.
2. Each guide's facts section must hold at least 5 items from its row in section 6.3 that no other guide has.
3. Prices: one ladder per currency (KWD, OMR and BHD on their own figures), printed only from `prices.ts`.
4. Screens, film and PDF carry "Sample data"; no testimonials, ratings or client logos for this product.
5. Legal and tax lines carry a source and a "checked on" date; "not legal or tax advice" on every guide.
6. No em dashes, no "studio", no "best", "top" or "#1" in titles, plain English.

### 6.8 Release and indexing

| Wave | URLs | Why first |
|---|---|---|
| A | Product page, T1, T3, T7, G1 | The page needs its proof of thinking (custom, cost, AI) and its home market. T7 goes out before IT16 (19 Nov), so IT16 is checked against T7 for overlap |
| B | G2, G3, G6, T2, T4 | The two Gulf markets with the most facts, the hub table and two evergreen posts |
| C | G4, G5, T5, T6, T8 | After Keyword Planner (DS4) |

Publish each URL when it passes the checks (founder, 11 Oct: no future scheduling); request indexing through the daily plan; IndexNow on publish; add each to `llms.txt` and the right sitemap.

### 6.9 Measurement

- Rank tracker rows: dental clinic management software · dental clinic software india · dental software in kerala · dental clinic software kochi · dental software calicut · custom dental software · dental software price in india · dental software dubai · dental software saudi arabia · dental software qatar · dental software kuwait · ai receptionist for dental clinic · whatsapp appointment reminder for dental clinic · dental inventory management software.
- Search Console: page filter on the hub and posts; query regex `dental|dentist|clinic`; impressions by country (India, UAE, Saudi Arabia, Qatar, Kuwait).
- Monthly: re-run `seo-work/tools/serp.py` and `classify.py` on the same 37 searches and compare.
- Honest expectations: Bing and DuckDuckGo long tails (custom dental software, dental software calicut, the Gulf guides) within 1 to 3 months is possible; Google's Kerala long tails 3 to 6 months; India heads 12 months or more and uncertain; no guarantees.

### 6.10 Naming notes for SEO

The "Dent-", "Dental-", "Smile-", "Molar-" and "Ora-" names are taken many times over (section 3.2 lists about 25, plus Dentosoft, Dentnode, Dentolize, Dentalys, Dentilia, Dentiva, Dentina, DentAI, DentlFlow, Dentaltap, VueDent, Hixdent, OraCare, Oravue). Pick a name that: returns no software result on Google and Bing; has the .com or .in and .ae free or cheap; is free in IP India's public search (classes 9 and 42) and the UAE register; reads well in Malayalam and Arabic; is two syllables or three. The title always pairs it with "Dental Clinic Management Software", because nobody searches the name yet.

---

## 7. Rules for reminder and follow-up calls by country (the AI receptionist)

From `docs/research/ai-agents-2026-10-09/facts.md` (read 9 Oct 2026; primary where it says so) plus this run's searches. Our reading, not legal advice.

| Country | Reminder and confirmation calls (service) | Recall and next-visit follow-ups | Anything promotional | Messages | Recordings and transcripts |
|---|---|---|---|---|---|
| **India** | An AI-dialled call is an "A2P call" under TRAI's Third Amendment (18 Sep 2026): declare it and the number ranges to the telecom provider before use, from 60 days after Gazette publication, mid-November 2026 at the earliest; undeclared calls count as spam. Service calls move to 1601xx numbers as TRAI phases sectors in (utilities, logistics and courier first; health not yet), ordinary numbers until then (assumption). An AI answering incoming calls is not placing A2P calls (our reading) | A follow-up on a patient's enquiry is allowed for 7 days from a written or digital enquiry kept as proof; calls that help complete a transaction need explicit consent valid 7 days at a time. How a 6-month recall call is classed is **not settled** in the text: send recalls by WhatsApp or SMS and let the AI call only patients who agreed to reminder calls | 140-series numbers, consent, and respect for DND preferences; health is one of the DND categories | WhatsApp: opt-in, utility templates for reminders; SMS: DLT-registered header and template | DPDP Act: notice and consent duties from 13 May 2027; a recording is "processing"; logs kept at least one year. No statute found that requires announcing recording; courts treat secret recording as a privacy breach. Announce it |
| **UAE** | Reminders for a booked visit are not marketing (our reading); the telemarketing rules aim at marketing calls | Treat a recall that offers anything (whitening, packages) as marketing | Cabinet Resolutions 56 and 57 of 2024: 9 am to 6 pm, registered local numbers, no calls to the Do Not Call Register, ask whether the person wants to continue before marketing, announce recording at the start, say who is calling and why, no new call after a "no", unanswered at most once a day and twice a week; fines AED 10,000 to 150,000; calls the consumer asked for are not penalised [secondary]. The Central Bank's 2026 AI-agent rule binds financial institutions only | WhatsApp rules as above; marketing templates cost more (AED 0.2115 against 0.0576) [secondary] | Health data stays in the UAE (Federal Law No. 2 of 2019, Art. 13; exceptions in Resolution 51/2021; fines AED 500,000 to 700,000) [secondary]: the speech, model and storage of a clinic's calls should run in a UAE region unless an exception applies. **Ask counsel before launch** |
| **Saudi Arabia** | Telecom rules for automated calls **not researched**; ask the provider and check CST rules before enabling outbound AI calls | same | same | WhatsApp rules as above | PDPL: health data is sensitive; transfers abroad regulated [verify]; prefer a Saudi region |
| **Qatar** | **Not researched** | same | same | same | PDPPL (Law 13 of 2016): health data needs a permit before processing [secondary] |
| **Kuwait** | **Not researched** | same | same | same | CITRA Resolution 26 of 2024 covers licensed providers; general position [verify] |
| **Oman** | **Not researched** | same | same | same | PDPL (Royal Decree 6/2022): health data needs a ministry permit [secondary] |
| **Bahrain** | **Not researched** | same | same | same | PDPL (Law 30 of 2018) [verify] |
| **WhatsApp, everywhere** | A clinic's own assistant for its own patients is allowed; a general-purpose AI as the product is not (Meta's terms §4.7, last modified 23 Sep 2026) [primary]. Since 1 Oct 2026 Meta charges service messages after 1,000 free a month per number, and utility messages inside the 24-hour window [primary]; India ₹0.115 a utility or service message plus GST, ₹0.8631 marketing [secondary] | | | | |

**Safe defaults for the product (all countries), worth saying on the page and in T7:** consent captured at registration by channel (WhatsApp, SMS, email, calls) and kept; the AI gives the clinic's name and says it is an AI in its first sentence; recording announced; a person takes over when asked or when the AI is unsure; no clinical advice ever; calls only inside the clinic's call window (9 am to 6 pm by default in the UAE); no AI marketing calls by default; one opt-out word that stops every channel; every call logged with outcome; data hosted in the patient's country where the law asks.

---

## 8. Cowork prompt 1: Keyword Planner, 65 dental phrases, six locations

```
You are working in Althameem's signed-in Chrome for Marketlube (https://marketlube.in), a growth partner in Calicut (Kozhikode), Kerala. Job: Google Keyword Planner volumes for 65 dental clinic software phrases in six locations, with exactly the settings of the 8 and 9 Oct IT and AI runs, and report back. Read-only research for the dental clinic software page and its guides.

ACCOUNT: the same one as before: Google account 123althuy@gmail.com, Google Ads account "Marketlube | Digital Solutions" (ID 319-927-7100).

RULES (follow strictly)
- Read-only. Do NOT create, edit, pause or enable any campaign, ad, budget, conversion, audience or setting. Don't save a plan.
- Do NOT enter or change billing or payment details, accept new terms, or start any paid plan. If Keyword Planner asks you to create a campaign, switch modes or add billing: STOP and tell me.
- If a page asks for a password or a 2-step code, stop and ask Althameem.
- Never click phone, email or WhatsApp links.

STEPS
1. Keyword Planner > "Get search volume and forecasts". Paste ALL 65 phrases below in one go (leave out the "SET" header lines), click "Get started". If Keyword Planner merges near-twins, note which and run them on their own afterwards, as before; if it merges nothing, say so. Three phrases are in Arabic: keep them; if Keyword Planner rejects or changes any, note it.
2. Historical metrics, Google only (not search partners), all languages, date range September 2025 to August 2026 (set it in the date picker; if that range is not allowed, use the last 12 months available and write down the exact range). Download the .csv once per location, each run with only that location: RUN 1 India · RUN 2 Kerala, India (the state) · RUN 3 United Arab Emirates · RUN 4 Qatar · RUN 5 Saudi Arabia · RUN 6 Oman, Bahrain and Kuwait together. Write down each file name and its run.
3. OPTIONAL, only if runs 1 to 6 went smoothly: RUN 7 Kuwait alone, pasting only SET C and SET D. Then "Discover new keywords" with the seeds "dental software", "dental clinic software" and "برنامج عيادة اسنان", once for India and once for United Arab Emirates, same date range; download both.

THE PHRASES (65)
SET A (heads and product, India-wide)
dental software
dental clinic software
dental clinic management software
dental practice management software
dental clinic management system
dental management software
dental software india
dental clinic software india
dental clinic management software india
best dental software in india
cloud based dental software
offline dental software
SET B (Kerala and its cities)
dental software kerala
dental clinic software kerala
dental clinic software kochi
dental software calicut
dental software kozhikode
clinic management software kerala
SET C (Gulf, English)
dental software dubai
dental software uae
dental clinic management software dubai
dental practice management software dubai
dental software abu dhabi
clinic management software dubai
nabidh approved clinic management software dubai
dental software saudi arabia
dental software riyadh
nphies integration
dental software qatar
clinic management software qatar
dental software kuwait
clinic management software kuwait
dental software oman
dental software bahrain
SET D (Arabic)
برنامج عيادة اسنان
برنامج ادارة عيادات الاسنان
نظام ادارة عيادات الاسنان
SET E (modules and features)
dental billing software
dental billing software india
dental appointment software
dental appointment reminder software
dental patient portal
dental emr software
dental charting software
dental inventory management software
dental inventory list
dental lab management software
dental clinic crm
dental accounting software
dental recall software
dental clinic app
SET F (price, cost and build)
dental software price
dental software price in india
dental clinic software price
dental software cost
custom dental software
dental software development
SET G (AI, WhatsApp and automation)
ai receptionist for dental clinic
dental ai receptionist
ai dental software
ai for dental clinic
whatsapp appointment reminder
dental appointment reminder message
dental clinic automation
reduce no shows dental

REPORT BACK
1. The account used, the date range used, and that the numbers are ranges (or exact).
2. Every file name with its run.
3. Any merged, renamed or rejected phrases (the three Arabic ones especially), and any blocker.
4. End with a section titled "PROMPT FOR CLAUDE CODE" listing the files and their runs (Claude Code reads the files from Downloads and copies them into docs/research/keyword-planner/2026-10-dental/).
```

What each answer decides: SET B and SET C settle DS3, DS4 and DS5 and each guide's primary phrase; SET D settles DS6; SET F picks T3's keyword; SET G picks T7's keyword and whether T8 and the "later" posts go ahead; SET A's "best dental software in india" is measured only to size the list intent.

---

## 9. Cowork prompt 2: Google, signed out from Kozhikode, and Dubai through Ad Preview (20 searches)

```
You are working in Althameem's Chrome for Marketlube (https://marketlube.in), a growth partner in Calicut (Kozhikode), Kerala. Job: record what Google shows for 20 dental clinic software searches, 12 from Kozhikode signed out and 8 for Dubai through Google Ads' Ad Preview and Diagnosis tool, so Claude Code can lock the titles of the dental software page and its guides. Read-only. Report exact observations with the date and time.

ACCOUNTS: Part A uses no account. Part B: Google account 123althuy@gmail.com, Google Ads account "Marketlube | Digital Solutions" (ID 319-927-7100), Ad Preview only.

RULES (follow strictly)
- Read-only. Do NOT create, edit, pause or enable any campaign, ad, budget or setting. If anything asks you to create a campaign, switch modes or add billing: STOP and tell me.
- Never click a phone number, an email address, a WhatsApp or wa.me link, an ad, a map pack's Call or Directions button, or any form. Open a result only when you need to see what kind of page it is.
- About one search a minute, at most 15 in a sitting, then a break of at least an hour. At the first CAPTCHA or "unusual traffic", stop and note where you stopped.

PART A. GOOGLE INDIA, SIGNED OUT (Kozhikode)
- Use a Chrome window with no Google account signed in (Incognito if allowed, or a second profile with no sign-in) at https://www.google.co.in/. If neither is possible, use the "not personalised" view or add &pws=0, and say which method you used at the top of your report.
- Write down the location Google shows at the foot of the page (it should be Kozhikode or Calicut).
Searches:
1. dental clinic software
2. dental clinic management software
3. dental software in kerala
4. dental clinic software kochi
5. dental software calicut
6. dental software price in india
7. custom dental software
8. dental billing software
9. ai receptionist for dental clinic
10. whatsapp appointment reminder for dental clinic
11. dental inventory management software
12. dental patient portal

PART B. DUBAI, THROUGH AD PREVIEW AND DIAGNOSIS
- Google Ads > Tools > Ad Preview and Diagnosis. Location "Dubai, United Arab Emirates", language English, device mobile. If the tool shows no organic results, stop and say so.
- Controls first: C1 "dental clinic", C2 "dentist near me". The Dubai read counts only if 7 or more of the 9 organic places on each control are UAE pages or UAE clinics; say whether it passed.
Searches:
13. dental software dubai
14. dental clinic management software dubai
15. dental software uae
16. nabidh approved clinic management software dubai
17. ai receptionist for dental clinic dubai
18. برنامج عيادة اسنان   (for this one set the language to Arabic)

FOR EVERY SEARCH RECORD
a. date and time (IST); the method (signed out, not personalised, &pws=0, or Ad Preview);
b. map pack (yes or no; if yes, the three names), AI Overview (yes or no; if yes, the domains it lists as sources, reading the source list only), and the number of ads at the top;
c. each of the 10 organic results (9 in Ad Preview if that is all it shows): position, domain, full URL, page type (vendor product page; vendor city or country page; list or "top N" article; guide or blog post; directory or marketplace; dev agency; official or government; login page; social or video; other), whether the title names a place (which), and for Dubai whether the page shows a UAE address or a +971 number;
d. the positions of these domains if present: dentobees.com, dentsoft.in, drlogy.com, objectdeveloper.com, simpld.in, aumai.co.in, patientbridge360.com, modirify.com, healthcluster.co, dentsoftware.com, marketlube.in;
e. the first four "People also ask" questions, if the box shows.

REPORT BACK
1. The method and the location line for Part A; whether the Part B controls passed.
2. One table per search (position | domain | URL | page type | place in title | UAE address or +971), plus the map pack, AI Overview with sources, the ad count, the tracked domains' positions and the People also ask questions.
3. Anything that blocked you and anything unusual (a Malayalam or Arabic result, a result that is a 404).
4. Save the results to Downloads as dental-google-2026-10.csv and end with a section titled "PROMPT FOR CLAUDE CODE" that names the file and gives all results as CSV text: search, part, date, time_ist, method, location_line, map_pack, ai_overview, ai_overview_sources, ads_top, position, domain, url, page_type, place_in_title, uae_address_or_971, paa.
```

What the read decides: whether Google ranks the template city and country pages that Bing ranks (if not, the guides' titles can lead with the place); whether AI Overviews answer "dental software dubai" or "custom dental software" (and from which sources); the People also ask questions for the product page's FAQ; Dentobees' Google positions for Calicut and Kerala; and the final titles of the hub, G1, G2, T3 and T7.

---

## 10. What I could not verify, and open questions

| Item | Status | Default until answered |
|---|---|---|
| Search volumes for all new dental phrases | Unmeasured; Google's suggestions only (Indian IP) | Section 8 run; DS4 and DS5 fold rules |
| Google's order for any dental search | Not read | Section 9 run before titles lock |
| ZATCA's healthcare VAT guideline (the citizen rule) | PDF URL returned 404 | Quote the Ministry of Health statement of 7 Jan 2018 or find the current ZATCA guide |
| DHA's NABIDH policy text, DoH's Malaffi policy, Riayati's rules | Summaries only | Read the PDFs before G2 is written; never claim "NABIDH approved" without certification |
| UAE PDPL's health data exclusion; e-invoicing for clinic-to-insurer invoices | Secondary | Verify in the law text and the MoF FAQ before G2 |
| TRAI Third Amendment Gazette date | Not found (facts.md, 9 Oct) | "mid-November 2026 at the earliest" |
| How TRAI classes a 6-month recall call | Not settled in the text | Recalls by WhatsApp or SMS; AI calls only with reminder-call consent |
| Telecom rules for AI calls in Saudi Arabia, Qatar, Kuwait, Oman, Bahrain | Not researched | Outbound AI calls off in those countries until checked |
| Kuwait's data protection position for clinics; Bahrain PDPL details; Saudi PDPL transfer rules | Partly read | Verify before G5 and G6 |
| GST exemption wording; DCI record retention; the accounting reference for advances | Secondary summaries | Read the notification, the regulation and Ind AS 115 before T6 and G1 |
| heyAnaya's "AED 500 to 700k" fine | Matches law-firm summaries of Art. 13 penalties | Cite the law firms, not the vendor |
| Kolonell's "AED 70,000 to 180,000" for custom dental software in Dubai | Search snippet only (its site failed TLS) | Not cited |
| Whether the product will ship Malayalam and Arabic patient screens, a UAE region and offline mode | Product decision | The gaps in section 5 assume yes; if not, drop those claims |
| Gulf prices in KWD, OMR and BHD | The site's `Currency` type holds INR, AED, QAR and SAR only | The pricing plan sets them; guides print nothing until `prices.ts` has them |
| The product name | Open | Section 6.10 criteria |

---

## 11. Sources (read 11 Oct 2026 unless marked)

**Search data:** Google autocomplete (suggestqueries.google.com); DuckDuckGo html (html.duckduckgo.com); Bing (www.bing.com); raw files in `seo-work/`. Keyword Planner IT round 1 (8 Oct 2026) `docs/research/keyword-planner/2026-10-09-it/`; AI round 2 (9 Oct 2026) `docs/research/ai-agents-2026-10-09/demand.md`.

**Ranking pages read** (120 URLs, list in `seo-work/tools/urls.txt`, summaries in `seo-work/pages/pages.json`), including: [dentobees.com](https://www.dentobees.com/) · [aumai.co.in](https://www.aumai.co.in/) · [molarplus.com](https://www.molarplus.com/) · [dentisoft.in](https://dentisoft.in/) · [dentomate.in](https://dentomate.in/) · [dentospire.com](https://dentospire.com/) · [densmart.in](https://www.densmart.in/) · [smileledger.in](https://smileledger.in/) · [sphyx.in](https://sphyx.in/erp-for/dental-clinic/) · [simpld.in Kochi](https://simpld.in/dental-software-kochi.html) · [clinemo.com Kochi](https://www.clinemo.com/clinic-software/kochi) · [objectdeveloper.com Kerala](https://www.objectdeveloper.com/dental-clinic-software-in-kerala/) · [dentsoft.in Kerala](https://dentsoft.in/dental-software/kerala.php) · [modirify.com UAE](https://modirify.com/ae/en/) · [patientbridge360.com Dubai](https://www.patientbridge360.com/geo/uae/dubai/) · [clinicgateway.ae](https://clinicgateway.ae/software/dental/) · [remedico.app NABIDH](https://remedico.app/uae/nabidh-integration/) · [healthcluster.co UAE](https://healthcluster.co/best-dental-pms-in-uae/) · [heyanaya.ai](https://heyanaya.ai/) · [mawidi.com](https://mawidi.com/en/ai-receptionist-for-dental-clinics) · [portal.nphies.sa dental billing](https://portal.nphies.sa/ig/ValueSet-dental-billing.html) · [majleads.com](https://www.majleads.com/blog/ai-receptionist-dental-clinics-dubai).

**Rules and facts:**
- TRAI Third Amendment 2026, DPDP Act and Rules, UAE Cabinet Resolutions 56 and 57 of 2024, Meta's WhatsApp terms and prices: as cited in `docs/research/ai-agents-2026-10-09/facts.md` (read 9 Oct 2026).
- Kerala Clinical Establishments Act, s. 39, and the Kerala High Court, Nov 2025: `src/content/blog/clinic-marketing-kerala.md` and [Bar & Bench](https://www.barandbench.com/news/litigation/hospitals-must-display-services-rates-at-reception-website-kerala-high-court-upholds-clinical-establishments-act).
- [SFDA news 19462](https://www.sfda.gov.sa/en/news/19462) (10 Sep 2026: Dental IQ and SAARIA).
- [CMS, UAE health data transfer permissions](https://cms.law/en/are/legal-updates/uae-health-data-new-data-transfer-permissions) (22 Jun 2021); [Latham & Watkins](https://lw.com/thoughtLeadership/lw-new-uae-law-regulates-healthcare-data) and [Data Protection Report](https://www.dataprotectionreport.com/2019/04/uae-bans-exporting-health-data-and-restricts-domestic-use/) (Art. 13 fines, search summaries).
- [DHA NABIDH policies (Oct 2022 PDFs)](https://www.dha.gov.ae/uploads/102022/NABIDH%20Policies%20&%20Standards%20-%20Interoperability%20and%20Data%20Exchange%20Standards2022100429.pdf) (listed, not read); [Al Tamimi, Malaffi](https://tamimi.com/news/malaffi-emr-integration-required-for-all-abu-dhabi-healthcare-facilities); [MOHAP Riayati connected facilities](https://mohap.gov.ae/en/riayati/connected-facilities?page=7); [eClaimLink](https://eclaimlink.ae/about.aspx).
- UAE VAT on healthcare: [Gulf News](https://gulfnews.com/your-money/taxation/will-health-care-services-be-taxed-in-uae-1.2145772), [BCL](https://bcl.ae/blogs/zero-rated-vat-uae/) (summaries). Dubai Essential Benefits Plan dental cover: insurers' tables of benefits ([example PDF](https://www.insuranceuae.com/wp-content/uploads/sites/13/2021/11/TOB-DMed-10.2020.pdf)).
- Saudi VAT for citizens: [MOH statement, 7 Jan 2018](https://www.moh.gov.sa/en/ministry/mediacenter/news/pages/news-2018-01-07-007.aspx), [Argaam](https://www.argaam.com/en/article/articledetail/id/523426); ZATCA e-invoicing threshold: `src/content/prices.ts` (ZATCA read 9 Oct 2026).
- India GST: [TaxGuru](https://taxguru.in/goods-and-service-tax/gst-health-care-services.html) (summary of Notification 12/2017-CT(Rate)); DCI regulations: [Tamil Nadu Dental Council copy](https://tndentalcouncil.com/source/dentists_code_of_ethics_regulations_2014.pdf) (listed, not read); [Kerala Migration Survey 2023 report](https://iimad.org/wp-content/uploads/2024/06/KMS-2023-Report.pdf) (search summaries); NPCI UPI for NRIs: [TaxBuddy](https://www.taxbuddy.com/blog/npci-allows-nris-with-international-numbers-to-use-upi), [MediaNama](https://www.medianama.com/2023/01/223-nris-link-international-number-domestic-bank-accounts-upi/).
- Qatar and Kuwait VAT: [VATupdate, Kuwait 2026 to 2030 plan](https://www.vatupdate.com/2026/07/24/kuwait-keeps-vat-off-the-table-no-adoption-in-the-2026-2030-fiscal-plan/), [Fiscal Requirements, Qatar](https://www.fiscal-requirements.com/news/5769-qatar-vat-status); Qatar insurance: [Qatar Living](https://www.qatarliving.com/en/article/qatar-expat-health-insurance-coverage-costs-employer-obligations); Qatar PDPPL: [Simmons & Simmons](https://www.simmons-simmons.com/en/publications/ck0bhphy2o64h0b33fg2coqvd/14-data-protection-update-qatar-introduces-a-law-on-personal-data-protection); Fawran: [QNA, 7 Mar 2024](https://www.qna.org.qa/en/News-Area/News/2024-03/07/0036-qcb-launches-'fawran'-instant-payment-service).
- Kuwait CITRA regulation: [Al Tamimi](https://www.tamimi.com/news/kuwait-data-privacy-protection-regulations/), [Access Partnership](https://accesspartnership.com/opinion/access-alert-kuwaiti-regulator-introduces-new-data-protection-regulation/); KNET: [Juspay](https://juspay.io/en-ae/blog/local-card-networks-in-mena-why-merchants-can-t-afford-to-ignore-them).
- Oman: [Clyde & Co, PDPL](https://www.clydeco.com/en/insights/2022/2/data-protection-law-issued-in-oman), [Al Tamimi](https://www.tamimi.com/news/new-omani-personal-data-protection-law-comes-into-force/), [BDO VAT summary](https://om-www.bdo.global/getmedia/2a8b25a0-8d9c-4824-a173-34d46bc3a002/Oman-VAT-law_summary-of-key-provisions-_21_Oct_2020.pdf.aspx), [VATupdate, Fawtara](https://www.vatupdate.com/2026/06/27/oman-e-invoicing-requirements-challenges-and-solutions/).
- Bahrain: [KPMG, NBR healthcare guide](https://assets.kpmg.com/content/dam/kpmg/bh/pdf/2019/4/indirect-tax-update-healthcare-services-guide-by-nbr.pdf), [RegFollower, guide v1.2](https://regfollower.com/bahrain-nbr-revises-vat-healthcare-guide/); [BENEFIT, BenefitPay](https://www.benefit.bh/Personal/benefitpay/).
- Tabby merchants: [Al Bahri Dental](https://tabby.ai/en-AE/merchant/al-bahri-dental-&-orthodontic-center), [The Curve Dental Clinic](https://tabby.ai/en-AE/merchant/the-curve-dental-clinic).
- Reminders evidence: [Cochrane CD007458](https://www.cochrane.org/CD007458) (Gurol-Urganci et al., 2013).

---

## 12. Files

All under `seo-work/` beside this file:

| File | What |
|---|---|
| `serp.csv` | 370 results (37 searches × 10): market, query, time, position, domain, URL, title, page type |
| `serp-summary.md` | The per-search page-type table of section 3.1 |
| `raw-ddg/`, `raw-bing/` | Raw result pages and `parsed.json` per engine (untrusted downloads) |
| `pages/pages.json`, `pages/html/` | The 120 ranking pages: status, words, title, H1, schema, prices, flags (untrusted downloads) |
| `analysis.txt`, `gaps.txt` | Section 3.7, 3.8 and section 5 counts |
| `suggest/` | Google autocomplete for 59 seeds |
| `tools/` | `suggest.py`, `serp.py`, `pages.py`, `analyse.py`, `gaps.py`, `classify.py`, `report.py`, the seed, query and URL lists (rerun monthly, section 6.9) |
