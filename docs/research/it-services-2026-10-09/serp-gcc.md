# GCC IT-services search: Qatar, Saudi Arabia, Oman, Bahrain and Kuwait

**Research only, 8 Oct 2026, about 22:38 to 23:35 IST.** Nothing in the repo, its worktrees, the live site or any account was changed. Files written: this report and the folders `gcc-tools/` (scripts) and `gcc-data/` (raw results, fetched pages, analysis) beside it. The UAE is covered by the sibling UAE study and appears here only where it explains the GCC picture.

**Read this first**
- Every position below is **Bing's, seen through DuckDuckGo's html endpoint with the region "Arabia, English" (`kl=xa-en`)**, page 1, fetched 8 Oct 2026 from 22:45:23 to 22:48:53 IST. It is not Google, it is not located in Doha or Riyadh, and the searches are English only. Google was not measured (no browser automation; Google refuses scripted requests). Section 9.3 gives Cowork a short Google check.
- Search volumes are not back yet (Cowork's IT Keyword Planner run, `docs/prompts/cowork-keyword-planner-it-2026-10-09.md`). Wherever volume matters, section 8.2 states the hypothesis and the threshold that decides it.
- Facts about rules and tax systems are each tied to an official or reliable source with the date read (section 11). Where only a secondary source was available, it says so.

---

## 0. In one minute

1. **Directories own the Gulf IT head terms.** A directory or platform holds #1 on 21 of the 32 searches and 51 of the 96 top-3 places. On the 15 web and software head searches, 67 of 150 top-10 places are directories (GoodFirms, Clutch, TechBehemoths, Sortlist, F6S, DesignRush, TopDevelopers) and 21 more are "top/best" lists. The rest are local firms with local phones and addresses, and Indian or Dubai firms' country pages.
2. **Kerala firms already compete in these results, almost always with a Gulf office.** Zayn (Perinthalmanna office, plus Doha, Muscat and Riyadh, on zayn.qa) is #3 and #7 for Qatar web development; Zartek (Kerala and Doha, zartek.qa) is #1 for "mobile app development company in qatar"; AGM Global (Calicut and Doha, Odoo Silver Partner) and Veuz Concepts (head office Jeddah, regional office in Govt CyberPark, Kozhikode) rank for Qatar and Saudi ERP and CRM; TABSYST (HiLITE Business Park, Calicut, and Dubai Airport Freezone) ranks for "erp software oman". The Indian firms that rank with **no** Gulf office do it with templated city pages (Creuto holds #1 and #2 for "crm development company in qatar" with two near-identical pages), the pattern Google's spam policy calls doorways and our rules ban.
3. **Saudi Arabia expects Arabic; Qatar mostly reads English.** Half the Saudi ranking pages (15 of 30) offer an Arabic version against 4 of 42 in Qatar. Saudi Arabia's Ministry of Commerce requires e-stores to display products and take complaints in Arabic, and Saudi tax invoices must be in Arabic. We have no live Arabic build and no native Arabic reviewer (TASKS D16, D21).
4. **Compliance is the demand driver, but it is a product market.** ZATCA's Phase 2 waves now reach businesses above SAR 375,000 (deadline 30 Jun 2026) and the next wave, above SAR 187,500, integrates by 1 Feb 2027. Oman's Fawtara started in August 2026 (as reported from the Oman Tax Authority's FAQ); the UAE's large businesses go live on 1 Jan 2027; Qatar has only a draft law (approved by the Cabinet on 6 May 2026, no official date). The searches this creates ("zatca e-invoicing software", "erp software saudi arabia") are owned by ZATCA's own directory, accounting and ERP vendors and lists: product intent, which our skip list already excludes.
5. **Verdict.** No Gulf country IT page is realistic on marketlube.in now: we have zero Gulf IT projects outside the UAE (ZAJEL), zero verified Gulf client locations, and no Arabic. **Qatar is the first Gulf IT market to earn** (English results, a weaker long tail, and Kerala firms with Doha offices already show the route), gated on 3 verified Qatar projects, at least 2 of them IT. **Saudi Arabia is gated on Arabic as well.** **Oman, Bahrain and Kuwait: skip** as targeted markets. **Skip every ERP, CRM, ZATCA and Odoo software-product search.** What works now: directories (CW1), the GCC hub and the pillars' honest Gulf FAQs, and English long tail for Gulf buyers who want an Indian team, each decided by the thresholds in section 8.2.

---

## 1. How this was read

| Step | What | Result |
|---|---|---|
| Searches | 32 English searches (12 Qatar, 10 Saudi, 3 Oman, 2 Bahrain, 2 Kuwait, 3 GCC-wide), `gcc-tools/queries.csv` | all 32 fetched, 5.5 to 8 seconds apart; no HTTP 202 or block |
| Engine | DuckDuckGo html, `kl=xa-en` (Bing-backed), page 1 (10 organic results; ads dropped) | `gcc-data/ddg/`, parsed to `gcc-data/ddg-gcc-results.csv` |
| Ranking pages | every non-directory result in the 32 top 10s: 208 URLs, at least 2.5 s between requests to one host | 187 answered 200; 8 refused (403), 4 throttled (429), 7 failed, 1 404, 1 402 (`gcc-data/pages/index.tsv`) |
| Directory pages | Clutch, GoodFirms, TechBehemoths, Sortlist and DesignRush Qatar list pages | all five refused curl (403), and TechBehemoths refused WebFetch too: **their contents are unread** |
| Signals | per page: phone country codes, Gulf place names, Arabic characters and language switch, currency amounts, `aggregateRating` in JSON-LD, proof words (`gcc-tools/analyze_pages.py`) | `gcc-data/analysis/page-signals.csv`, `serp-digest.md`, `oneline.md` |
| Spot reads | the visible text of about 35 pages read by hand for offices, prices and wording (`gcc-tools/inspect_domains.py`) | quoted in sections 4 and 5 |
| Cross-check | WebSearch (a US index) for 4 searches | section 2.6 |
| Official sources | ZATCA, Qatar GTA, Saudi Ministry of Commerce, CST, Google, law firms and Big Four alerts | section 6 and 11 |

The signals are mechanical and can over-count: a country-code list in a phone field, or "India" in a country drop-down, counts as a mention. Section 4 relies on the hand reads, not the counts.

---

## 2. What ranks: the 32 searches

**Legend.** `dir` directory or platform; `list` a "top/best" list article (vendors whose titles say "best" are counted here too); `.qa` and so on a local country domain; `+974`, `+966`, `+968`, `+973`, `+965`, `+971` a phone with that country code anywhere on the page; `+91` an Indian phone on the page; `AR` an Arabic language switch or 200+ Arabic characters; `$` a currency amount on the page (not always a service price); `★` an `aggregateRating` in the page's own JSON-LD (a self-rating); `x` the page refused or failed.

### 2.1 Qatar

| # | Search | Top 10 (Bing via DuckDuckGo, Arabia English, 8 Oct 2026) |
|---|---|---|
| 01 | web design company in qatar | 1 goodfirms.co [dir] · 2 clutch.co [dir] · 3 designrush.com [dir] · 4 clutch.co [dir] · 5 ensun.io [list x] · 6 qatarwebagency.com [+974] · 7 vibestechnologies.com [★] · 8 designknob.com [+974 $] · 9 techbehemoths.com [dir] · 10 sitemap.qa [.qa +974] |
| 02 | web development company in doha | 1 goodfirms.co [dir] · 2 techbehemoths.com [dir] · 3 topdevelopers.co [dir] · 4 techbehemoths.com [dir] · 5 sortlist.com [dir] · 6 clutch.co [dir] · 7 zayn.qa [.qa +966 +968 +974 +91] · 8 adonaisolutions.org [+974] · 9 mydreamit.dev [x] · 10 eyriedigital.com [AR] |
| 03 | website development company in qatar | 1 clutch.co [dir] · 2 xpertsolutions.qa [.qa AR] · 3 zayn.qa [.qa +966 +968 +974 +91] · 4 odysense.com · 5 qatarwebagency.com [+974] · 6 multiflow.qa [.qa +974] · 7 artisans.qa [.qa +974] · 8 theiboost.com [+971 +966] · 9 kamrio.com [+974] · 10 arcitech.ai [list +971 +91] |
| 04 | software company in qatar | 1 f6s.com [dir] · 2 f6s.com [dir] · 3 clutch.co [dir] · 4 themanifest.com [dir] · 5 doha.place [list $] · 6 inspiretechs.co [$] · 7 xiomtech.net [list $] · 8 techbehemoths.com [dir] · 9 icreativez.com [list] · 10 sortlist.com [dir] |
| 05 | software development company in qatar | 1 f6s.com [dir] · 2 clutch.co [dir] · 3 techbehemoths.com [dir] · 4 goodfirms.co [dir] · 5 themanifest.com [dir] · 6 linkedin.com [dir] · 7 f6s.com [dir] · 8 companiesinqatar.com [+974 $] · 9 topsoftwarecompanies.co [list +974 +91 $] · 10 lumitech.co [+971 $] |
| 30 | custom software development company in qatar | 1 techbehemoths.com [dir] · 2 linkedin.com [dir] · 3 designrush.com [dir] · 4 techbehemoths.com [dir] · 5 a2zdevcenter.com [$] · 6 apptunix.com [+971 +91 $ ★] · 7 techvendorindex.com [$] · 8 brq.qa [.qa +974 ★] · 9 mobcoder.com [AR] · 10 lumitech.co [+971 $] |
| 32 | crm development company in qatar | 1 creuto.com [+91 $] · 2 creuto.com [+91 $] · 3 codazz.com [$] · 4 ztabs.co [$] · 5 adnify.com [list] · 6 sortlist.com [dir] · 7 vedmint.com [+91 $] · 8 techbehemoths.com [dir] · 9 sortlist.com [dir] · 10 clutch.co [dir] |
| 09 | ecommerce website development company in qatar | 1 qacqatar.com [+974] · 2 topdevelopers.co [dir] · 3 clutch.co [dir] · 4 goodfirms.co [dir] · 5 artisans.qa [.qa +974] · 6 sortlist.com [dir] · 7 techbehemoths.com [dir] · 8 odysense.com [$] · 9 artisans.qa [.qa +974] · 10 carmatec.com [list +91] |
| 10 | mobile app development company in qatar | 1 zartek.qa [.qa ★] · 2 locations.trangotech.com [+971 $] · 3 apptunix.com [+971 +91 $ ★] · 4 goodfirms.co [dir] · 5 topdevelopers.co [dir] · 6 linkedin.com [dir] · 7 clutch.co [dir] · 8 tekrevol.com [+974 $] · 9 appdevelopmentcompanies.co [list +974 AR $] · 10 locations.techgropse.com [x] |
| 06 | erp software qatar | 1 softwaresuggest.com [dir] · 2 qacqatar.com [+974] · 3 erpqatar.net [list +974] · 4 preciseerp.com [+965] · 5 axolonerp.com [+971] · 6 lumen-path.com · 7 skynetqatar.com [list +974 $] · 8 agmglobal.co [+974 +91 AR] · 9 zingersticksoftware.com [+974] · 10 technologycounter.com [list x] |
| 07 | crm software qatar | 1 softwaresuggest.com [dir] · 2 technologycounter.com [list x] · 3 inforiseit.com [★] · 4 wmtips.com [list x] · 5 managely.cloud [list AR ★] · 6 zayn.qa [.qa +966 +968 +974 +91] · 7 veuzconcepts.com [+966 +91] · 8 focussoftnet.com [+974 AR] · 9 techimply.com [list x] · 10 zmakan.com [AR] |
| 08 | odoo partner qatar | 1 odoo.com [dir] · 2 odoo.com [dir] · 3 odooerp.qa [.qa AR] · 4 agmglobal.co [+974 +91 AR] · 5 techultrasolutions.com [+91 $] · 6 agmglobal.co [+974 +91 AR] · 7 fsqatar.com [+974 $] · 8 desentralqatar.com [+974] · 9 odoodeveloper.com [$] · 10 techultrasolutions.com [+91 $] |

**What it says about Qatar.** The head terms (01 to 05) are directory pages plus local Doha firms, several on `.qa` domains and many with +974 numbers; the one Kerala firm in them (Zayn) shows a Doha address. The long tail is weaker: for "crm development company in qatar" (32), India- and Canada-based firms' templated city pages hold #1 to #4 and #7; for "custom software development company in qatar" (30), directories hold four places and Indian firms' country pages two. Results are English: 4 of the 42 ranking pages in the web and software searches offer Arabic.

### 2.2 Saudi Arabia

| # | Search | Top 10 |
|---|---|---|
| 11 | web design company in riyadh | 1 webdesignksa.com [+966 AR] · 2 elryad.com [AR ★] · 3 goodfirms.co [dir] · 4 clickysoft.com [$] · 5 consult-one.com [AR] · 6 webmakerksa.com [+966] · 7 element8.sa [.sa +966 AR $] · 8 musemind.agency [+971 +966 $] · 9 yallawebdesigncompany.com [+971 $] · 10 theiboost.com [x] |
| 12 | web development company in saudi arabia | 1 clutch.co [dir] · 2 goodfirms.co [dir] · 3 sortlist.com [dir] · 4 topdevelopers.co [dir] · 5 designrush.com [dir] · 6 techbehemoths.com [dir] · 7 digitalgravityksa.com [+971 AR $] · 8 standardtouch.com [+971 +966 AR] · 9 apptunix.ae [list .ae AR $ ★] · 10 bluelinks.agency [list $] |
| 13 | website development company in jeddah | 1 marqetrix.com [+971 +966 +91] · 2 digitalgravityksa.com [list +971 AR $] · 3 goodfirms.co [dir] · 4 techbehemoths.com [dir] · 5 linkedin.com [dir] · 6 vebtual.com [+966] · 7 codazz.com [$] · 8 sortlist.com [dir] · 9 techbehemoths.com [dir] · 10 arcitech.ai [+971 +91] |
| 14 | software company in saudi arabia | 1 f6s.com [dir] · 2 goodfirms.co [dir] · 3 f6s.com [dir] · 4 apptunix.com [list +971 +91 $ ★] · 5 witanworld.com [list] · 6 techbehemoths.com [dir] · 7 themanifest.com [dir] · 8 clutch.co [dir] · 9 rasmal.com [list AR $] · 10 ensun.io [list x] |
| 18 | custom software development company in saudi arabia | 1 creolestudios.com [AR] · 2 techbehemoths.com [dir] · 3 goodfirms.co [dir] · 4 intelytics.co [AR ★] · 5 designrush.com [dir] · 6 techgropse.ae [.ae +971 AR $] · 7 techbitsolutions.com [+91] · 8 appinventiv.com [AR $ ★] · 9 octalsoftware.com [x] · 10 virtuenetz.com [+966 AR ★] |
| 31 | ai development company in saudi arabia | 1 designrush.com [dir] · 2 f6s.com [dir] · 3 apptunix.com [+971 +91 $ ★] · 4 techbehemoths.com [dir] · 5 goodfirms.co [dir] · 6 appinventiv.com [$] · 7 topdevelopers.co [dir] · 8 solulab.com [+91 ★] · 9 clutch.co [dir] · 10 techgropse.ae [.ae +971 AR $ ★] |
| 15 | erp software saudi arabia | 1 goodfirms.co [dir] · 2 sowaanerp.sa [.sa +966 AR ★] · 3 softwaresuggest.com [dir] · 4 hamlyerp.com [+966 $] · 5 daftra.com [list AR $] · 6 maasconsult.co [+966 $] · 7 erpforce.ai [+971 +966 +91 $] · 8 azdan.com [list $] · 9 halsimplify.com [list +966 AR $] · 10 qeemahcloud.com [list +966 AR $] |
| 16 | zatca e-invoicing software | 1 zatca.gov.sa (E-Invoicing) · 2 zatca.gov.sa (Solution Providers Directory) · 3 refrens.com [list +91 AR $] · 4 zatcahub.com [list AR] · 5 refrens.com [list $] · 6 cleartax.com [list +966 AR $ ★] · 7 switchertechno.com [$] · 8 amalerp.com [$] · 9 fastfatoora.com [+966 $] · 10 ta3meed.com [+966] |
| 17 | crm software saudi arabia | 1 softwaresuggest.com [dir] · 2 technologycounter.com [list x] · 3 experiaapp.com [list AR $] · 4 zeyora.com · 5 hellogrowthcrm.com [+91 $] · 6 erplax.com [+91 ★] · 7 anushtech.com [+91] · 8 lkwjd.com [list $] · 9 idaratech.sa [.sa AR] · 10 veuzconcepts.com [+966 +91 ★] |
| 19 | odoo partner saudi arabia | 1 odoo.com [dir] · 2 oec.sh [$] · 3 odoo.com [dir] · 4 odoopartner.com [$] · 5 azdan.com [list AR] · 6 erpsaudi.com [+966 AR] · 7 odoostation.com [+966 AR] · 8 odooguide.com · 9 elioplus.com [list x] · 10 amanalbiladsystems.com [+966 AR] |

**What it says about Saudi Arabia.** Even for English searches, half the ranking pages (15 of 30 in the web and software searches) carry an Arabic version, and the Riyadh leaders (webdesignksa.com, elryad.com) are bilingual or Arabic-first. Element8's Saudi page sells "bilingual Arabic-English UX", "PDPL-aware forms" and "SAR invoicing" (Saudi commercial terms and VAT handling). The custom software results are big Indian firms' `/sa/` or `/ksa/` pages with SAR price tables. The software-product searches (15, 16, 17, 19) are vendors, ZATCA itself and lists.

### 2.3 Oman

| # | Search | Top 10 |
|---|---|---|
| 20 | web design company in oman | 1 clutch.co [dir] · 2 gulfwebdesigns.com [+968 AR] · 3 mercuryoman.com · 4 intrazero.com [x] · 5 sortlist.com [dir] · 6 gulfwebdesigns.com [+968] · 7 alphaweb.agency [+968 AR] · 8 fidosofts.com [$] · 9 ampleoman.com · 10 clutch.co [dir] |
| 21 | web design muscat | 1 go-globe.com [AR] · 2 gulfwebdesigns.com [+968 AR] · 3 mercuryoman.com · 4 pinkybellgroup.com [+968] · 5 alphaweb.agency [+968 AR] · 6 webendly.com [$ ★] · 7 mesdac.com [+971 +968] · 8 simahum.com [+968 AR] · 9 mercuryoman.com · 10 digitalalta.com [+971] |
| 22 | erp software oman | 1 softwaresuggest.com [dir] · 2 omanerp.com [+968 AR ★] · 3 technologycounter.com [list x] · 4 oman.inventerp.com [AR $] · 5 matiyas.com [+91 ★] · 6 tabsyst.com [list +91 $] · 7 ggmsglobal.com [list +968 $] · 8 erplax.com [+91 ★] · 9 matiyas.com [+91 ★] · 10 ampleoman.com [list] |

**What it says about Oman.** Fewer directories, more Muscat agencies with +968 numbers. Mesdac (head office Madinat Qaboos, Muscat; branches in Dubai and Kakkanad, Kochi) is the Kerala firm in the web results; TABSYST (Calicut, HiLITE Business Park; Dubai Airport Freezone) ranks for ERP with a buyer's guide.

### 2.4 Bahrain and Kuwait

| # | Search | Top 10 |
|---|---|---|
| 23 | software company in bahrain | 1 techbehemoths.com [dir] · 2 f6s.com [dir] · 3 syskode.com [x] · 4 icreativez.com [list $] · 5 aeroleads.com [list x] · 6 infobelpro.com [x] · 7 appdevelopmentcompanies.co [list +973 AR $] · 8 linkedin.com [dir] · 9 penielcomputer.com [list +966 +968 +971 +973 +91] · 10 lumitech.co [+971 $] |
| 24 | web design company in bahrain | 1 sortlist.com [dir] · 2 goodfirms.co [dir] · 3 delemonstudio.com [+971 +973 +91 $] · 4 goodfirms.co [dir] · 5 sortlist.com [dir] · 6 websitedesignbahrain.com [+973] · 7 beedesign.co [+973] · 8 webdesignbahrain.com [x] · 9 clutch.co [dir] · 10 webdesigncompaniesbahrain.com [+973 $] |
| 25 | web design company in kuwait | 1 sortlist.com [dir] · 2 clutch.co [dir] · 3 goodfirms.co [dir] · 4 clutch.co [dir] · 5 sanishsoft.com [+91 ★] · 6 techbehemoths.com [dir] · 7 ensun.io [list x] · 8 gavan-tech.com [+965 AR $] · 9 method.com.kw [.kw +965] · 10 icreativez.com [list $] |
| 26 | software company in kuwait | 1 f6s.com [dir] · 2 techbehemoths.com [dir] · 3 apptunix.com [list +971 +91 $ ★] · 4 icreativez.com [list $] · 5 sortlist.com [dir] · 6 aeroleads.com [list x] · 7 ensun.io [list x] · 8 zoominfo.com [list $] · 9 edvido.com [list $] · 10 goodfirms.co [dir] |

**What it says.** Small markets, directory-led. In Bahrain 6 of the 8 ranking pages show a +973 number. Kuwait's one India-based result (Sanishsoft, Chennai) runs a Kuwait page with a "Kuwait Desk" on a +91 number.

### 2.5 GCC-wide

| # | Search | Top 10 |
|---|---|---|
| 27 | erp software gcc | 1 inventexa.co [list +973 $ ★] · 2 inventexa.co [+973 ★] · 3 maxerps.com [+973 AR] · 4 raaderp.com [list AR] · 5 marketresearchfuture.com [$] · 6 bytescripts.com [list +91 $] · 7 mentorperformance.com [+91] · 8 falconerp.com [list +971 $ ★] · 9 sagesoftware.co.in [list +91 $] · 10 gccerp.com [+973 AR] |
| 28 | web development company in gcc | 1 gcc.attariwebdevelopers.com [$] · 2 nexarabiatech.com [+966 +91] · 3 gcc-marketing.com [+971 AR] · 4 theiboost.com [+971 +966] · 5 gccexplorer.com · 6 goodfirms.co [dir] · 7 clutch.co [dir] · 8 avmdevs.com [AR $] · 9 goodfirms.co [dir] · 10 gcc-marketing.com [+971 AR] |
| 29 | software company in middle east | 1 apptunix.com [list +971 +91 $ ★] · 2 suffescom.com [list +971 +91 $] · 3 f6s.com [dir] · 4 crunchbase.com [dir] · 5 analyticsinsight.net [list $] · 6 f6s.com [dir] · 7 isvworld.com [$] · 8 lumitech.co [list +971 $] · 9 goodfirms.co [dir] · 10 out2sol.global [+971 +966 AR] |

**What it says.** "GCC" searches are thin: no directory in the top 5 for "web development company in gcc", and Mentor Performance (Cyberpark, Kozhikode, Indian phone only) is #7 for "erp software gcc" with its home page. "GCC" also means Global Capability Centres in India: gccexplorer.com (#5) and sagesoftware.co.in's "Best ERP for GCC (Global Capability Centers) in India" (#9) are in the Gulf results already, so India-location volumes for "gcc" phrases will mix two meanings.

### 2.6 Cross-check on a US index (WebSearch, 8 Oct 2026)

For "web development company in qatar", "software company in qatar", "web design company in riyadh" and "custom software development company in saudi arabia", the US index showed Indian firms' location pages (Apptunix, AppSierra, Sapphire Software Solutions, PerfectionGeeks), TechBehemoths and The Manifest, and parasite pages on unrelated hosts (posts on xchange.avixa.org, a forum on my.usaflag.org, pages on ddg.wcroc.umn.edu, dealeaphotography.com, docs.genny.lovo.ai and support.billsby.com). Read it as a second engine where the same Indian location pages surface, and as a sign that these searches attract spam and will be volatile.

---

## 3. The numbers behind the pattern

**Who holds the places (all 32 searches, top 10, 320 places).** Directories and platforms 106, list articles 61, vendors' inner pages 119, home pages 33, other 1. Directory or platform at #1: 21 of 32. In the top 3: 51 of 96. Most frequent domains: GoodFirms 19 places, Clutch 18, TechBehemoths 18, Sortlist 12, F6S 11, Apptunix 6, DesignRush 5, TopDevelopers 5, LinkedIn articles 5, SoftwareSuggest 5.

**Local signals on the ranking vendor pages** (web and software searches only; directories and failed fetches excluded; one row per unique page per market):

| Market | Pages read | Local phone (+974, +966, +968, +973, +965) | Local place named | Arabic version or 200+ Arabic characters | Indian phone (+91) | A currency amount shown | Case study or portfolio | Self-rating in JSON-LD |
|---|---|---|---|---|---|---|---|---|
| Qatar | 42 | 16 | 34 | 4 | 9 | 20 | 26 | 5 |
| Saudi Arabia | 30 | 8 | 28 | 15 | 6 | 16 | 22 | 9 |
| Oman | 13 | 6 | 11 | 4 | 0 | 2 | 7 | 1 |
| Bahrain | 8 | 6 | 7 | 1 | 2 | 5 | 5 | 0 |
| Kuwait | 8 | 2 | 5 | 1 | 2 | 6 | 4 | 2 |
| GCC-wide | 13 | n/a | n/a | 4 | 3 | 7 | 9 | 1 |

"Local place named" includes copy that only targets the city ("Web Design Company in Doha"), so the phone column is the better presence signal. The 18 self-rated pages in this table would not get review stars from Google: its review-snippet guidance excludes ratings an organisation controls about itself (quoted in the SpiderWorks plan, 24a-13).

---

## 4. India-based and Kerala firms in these results, and how they present

| Firm (base) | Gulf presence on its pages (read 8 Oct 2026) | How the country page presents | Where it ranked |
|---|---|---|---|
| **Zayn** (Vavas Mall, Perinthalmanna, Kerala) | Al Sadd, Doha; Ghala, Muscat; Riyadh; UK. Domains zayn.qa, zaynit.om, aynnet.sa, zayntec.in | Short service pages ("Website Development Company in Doha, Qatar"), 460 to 650 words, no prices | #3 website development company in qatar; #7 web development company in doha; #6 crm software qatar |
| **Zartek** (Kerala) | lists locations in Doha, Kerala and Ontario on zartek.qa | "Qatar's leading mobile app development company" (its meta description); counters of 80+ products and 60+ clients across the UAE, India and other markets | #1 mobile app development company in qatar |
| **AGM Global Services LLP** (Calicut, Kerala) | Al Rifaa Tower, Old Salata, Doha; +974 and +91 numbers | "Official Odoo Silver Partner in Qatar"; one H1 says "The #1 Odoo Partner in Qatar" | #4 and #6 odoo partner qatar; #8 erp software qatar |
| **Veuz Concepts** (regional office Govt CyberPark, Kozhikode) | Head office 60th Plaza, Jeddah; offices in Dubai, Doha and Seef, Bahrain; ISO 9001, 27001 and 20000-1 and CMMI Level 3 claims; a ZATCA e-invoicing product | Country folders (`/qa/crm-software-qatar`) selling its own CRM | #7 crm software qatar; #10 crm software saudi arabia |
| **TABSYST** (HiLITE Business Park, Calicut) | Dubai Airport Freezone office | "an official ERPNext (Frappe) implementation partner ... We serve Oman remotely and on site, travelling for discovery, training and go-live", inside a page titled "Best ERP Software in Oman (2026): An Honest Buyer's Guide" | #6 erp software oman |
| **Mentor Performance** (Cyberpark, Kozhikode) | none shown; Indian phone only | Home page titled "ERP Software in GCC" | #7 erp software gcc |
| **Mesdac** (Kakkanad, Kochi) | Head office Madinat Qaboos, Muscat; Dubai Silicon Oasis | a web designing and development page titled for Oman, naming its Muscat team | #7 web design muscat |
| **Peniel** (Trivandrum) | Head office Bur Dubai; Muscat branch | A "Top 10 IT Companies in Bahrain" list on its own site | #9 software company in bahrain |
| **Carmatec** (Bangalore) | Al Ezz Tower, Old Salata, Doha; Dubai | "Best eCommerce Development Company in Qatar", with copy still saying "services in Bangalore" and "in Dubai": a template | #10 ecommerce website development company in qatar |
| **Apptunix** (Mohali, Punjab) | no Qatar address (Dubai, US, UK and India addresses) | `/mobile-app-development-qatar/`, "Award-Winning"; app cost "QAR 20,000 to QAR 30,000", software "QAR 73,000 to over QAR 730,000" | in 7 of the 32 top 10s |
| **Appinventiv** (Noida) | Dubai address | `/sa/software-development-company-in-saudi-arabia/`, "one of the best"; custom software at $40,000 to $300,000, shown as SAR 150,000 to 375,000 (their own, inconsistent conversion) | #8 custom software development company in saudi arabia; #6 ai development |
| **TechGropse** (India and UAE) | Dubai; a named sales director | `techgropse.ae/sa/...`, "aligned with Vision 2030"; "SAR 75,000 and SAR 450,000+" | #6 custom software, #10 ai development, Saudi |
| **Creole Studios** (Ahmedabad) | none shown | `/ksa/` page with testimonials signed with Saudi-sounding names and cities, which can't be checked | #1 custom software development company in saudi arabia |
| **Creuto** (Bhubaneswar) | none (India and Sydney addresses); form defaults to +974 | Two near-identical pages, "in Qatar" and "in Doha", "built to Qatari regulations" | #1 and #2 crm development company in qatar |
| **Codazz** (Edmonton and Chandigarh) | none; "Delivered from Edmonton + Chandigarh" | A city-by-service matrix (`/locations/doha/crm-development`, `/locations/jeddah/web-development`) with local colour (Hajj, Savola) | #3 crm development company in qatar; #7 jeddah |
| **ZTABS** (remote-first) | "we do not have a local office, and we are explicit about that with every client" | The same sentence on Doha, Houston and New York pages | #4 crm development company in qatar |
| **TechUltra** (Ahmedabad) | none; says it delivers from its India head office in Ahmedabad, naming the flight time and the 2.5-hour time difference | An Odoo Gold Partner's Qatar page with QAR price examples | #5 and #10 odoo partner qatar |
| **Sanishsoft** (Chennai) | "Call Us (Kuwait Desk) +91 ..." | "Why Kuwaiti Businesses Outsource Web Layout Designs to India" | #5 web design company in kuwait |

**Three ways Indian firms show up, and what that means for us**
1. **A Gulf office or entity plus a local domain** (Zayn, Zartek, AGM, Veuz, Mesdac, Carmatec). These rank for the head terms. Our rules allow this only when it is real: a licence, a private office, a local line (PRACTICES §6.4). That is a business decision, not an SEO task.
2. **Templated country or city pages from India with no office** (Apptunix, Appinventiv, TechGropse, Creole, Creuto, Codazz, Mobcoder, Arcitech, The iBoost). They rank on Bing for long-tail "X development company in Qatar/Saudi" searches, often with "award-winning", "#1" or "best" in the copy, local-currency price tables and testimonials that cannot be checked. Google's spam policies (updated 28 Aug 2026) list "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page" as doorway abuse, and PRACTICES §12 bans doorways. We do not copy this.
3. **Honest remote, one strong niche** (TechUltra for Odoo, TABSYST for ERPNext in Oman, Mentor Performance for ERP in the GCC, ZTABS for CRM). Closest to our own "say where we are" rule. Each leans on something we don't have for the Gulf: a vendor partnership (Odoo Gold, ERPNext) or a single product. Our honest-remote equivalent already exists: the GCC hub and the pillars' Gulf FAQs.

**The local lesson.** Two Calicut firms (AGM, and TABSYST in HiLITE Business Park, where our office is) and one Kozhikode CyberPark firm (Veuz) already sell IT into Qatar, Saudi Arabia and Oman, and the ones that rank for head terms have Gulf offices. That is the competition a Gulf IT page from Calicut would meet.

---

## 5. Prices seen on ranking pages (their published figures, 8 Oct 2026)

| Market | Firm and page | Published figure |
|---|---|---|
| Qatar | Design Knob (home) | "Basic websites starts from QAR 999, while more advanced e-commerce sites can range from QAR 2500 to QAR 10,000 or more" |
| Qatar | Odysense (e-commerce page) | a launch-ready store with custom design, a year of domain and hosting included, typically QAR 8,000 to 10,000 (their figure, paraphrased) |
| Qatar | Vedmint (CRM page; an Indian firm) | CRM packages "Starter QAR 38,298", "Professional QAR 63,830", "Enterprise QAR 140,426", beside rupee prices |
| Qatar | Apptunix | apps "QAR 20,000 to QAR 30,000"; custom software "QAR 73,000 to over QAR 730,000" |
| Saudi Arabia | TechGropse | custom software "SAR 75,000 and SAR 450,000+" |
| Saudi Arabia | Digital Gravity KSA | budget slider "SAR 5K" to "SAR 100K+" |
| GCC | gcc.attariwebdevelopers.com | website packages "450 SAR / year", "800 SAR / year", "1400 SAR / year" |
| Oman | Fidosofts | basic websites from OMR 200 to 400 (their figure, paraphrased) |
| Oman | Webendly | "average cost for Web Design in Muscat is around OMR 3,800" (its own claim) |
| Kuwait | Gavan-tech | "Company websites start from KWD 199"; a published planning range of KWD 199 to 1,500 for a company website |

**Against what marketlube.in already prints** (home FAQ and pillars, still awaiting the founder's confirmation in D36): GCC websites from AED 8,000 (about QAR 7,930, SAR 8,170, OMR 838, BHD 819 at the dollar pegs; about KWD 670, approximate, as the Kuwaiti dinar tracks a currency basket); Gulf web projects AED 8,000 to AED 30,000; GCC CRM builds AED 10,000 to AED 50,000; GCC stores AED 12,000 to AED 40,000. So we sit above the Gulf entry packages (QAR 999, OMR 200, KWD 199, SAR 450 a year) and below the Indian enterprise firms' software ranges. We cannot win a "cheap website" race in Doha or Kuwait, and we shouldn't try (SEO-KEYWORDS §3 skips "cheap / affordable").

---

## 6. Demand drivers and rules (checked, with dates)

### 6.1 E-invoicing and VAT, country by country

| Country | Status on 8 Oct 2026 | Source (date read) |
|---|---|---|
| **Saudi Arabia** | VAT 15% (not re-checked). E-invoicing Phase 1 since 4 Dec 2021; Phase 2 integration with ZATCA's Fatoora platform in waves since 1 Jan 2023. ZATCA's wave table (column heading "Annual Revenues Subject to Value Added Tax (VAT) (Highest in 2022 or 2023 and 2024)", then "Integration Deadline"): waves 1 to 9, above SAR 30 million, deadline passed; wave 10 above SAR 25 million, 31 Dec 2024; 11 above 15 million, 31 Jan 2025; 12 above 10 million, 28 Feb 2025; 13 above 7 million, 31 Mar 2025; 14 above 5 million, 30 Apr 2025; 15 above 4 million, 31 May 2025; 16 above 3 million, 30 Jun 2025; 17 above 2.5 million, 31 Jul 2025; 18 above 2 million, 31 Aug 2025; 19 above 1.75 million, 30 Sep 2025; 20 above 1.5 million, 31 Oct 2025; 21 above 1.25 million, 30 Nov 2025; 22 above 1 million, 31 Dec 2025; **23 above SAR 750,000, 31 Mar 2026; 24 above SAR 375,000, 30 Jun 2026; 25 above SAR 187,500, 1 Feb 2027**; "Additional Waves to be Announced". ZATCA "will notify taxpayers of their Phase 2 wave at least six months in advance". | ZATCA, Roll-out phases page, last updated 1 Sep 2026; the table is an image (`E-invoicingEN.webp`), read by eye on 8 Oct 2026. Phase 1 date as cited in our post C23 `uae-e-invoicing` |
| **UAE** (for context) | Businesses with revenue of AED 50 million or more appoint an Accredited Service Provider by 30 Oct 2026 and go live on 1 Jan 2027; the rest appoint by 31 Mar 2027 and go live on 1 Jul 2027 (Ministerial Resolution No. 66 of 2026 moved the first appointment date from 31 Jul 2026). Government entities go live on 1 Oct 2027 according to secondary summaries (not checked against the resolution). | Ministry of Finance documents as cited in C23 (read 4 Oct 2026); FTA e-invoicing page last updated 28 Sep 2026 (it names the MoF portal as the only official source); WebSearch summaries 8 Oct 2026 |
| **Qatar** | **No VAT in force**: the General Tax Authority's taxes page lists capital gains, excise, global minimum tax, income tax and withholding tax, and no VAT. **E-invoicing: a draft law only.** The Council of Ministers approved a draft e-invoicing law and its implementing regulations on 6 May 2026; it still goes to the Shura Council and the Amir. EY: "Although no dates have been confirmed, e-invoicing is anticipated to be implemented from 1 January 2027", phased, large businesses first. The GTA's news pages (16 Aug to 6 Oct 2026) carry no e-invoicing announcement. | gta.gov.qa home, taxes and news pages (read 8 Oct 2026); EY Global Tax News, 7 May 2026 |
| **Oman** | VAT 5% since 16 Apr 2021 (Royal Decree 121/2020). **Fawtara** e-invoicing in four phases: Phase 1 from August 2026, about 100 large VAT-registered companies selected by the Oman Tax Authority; Phase 2 from February 2027, all large VAT-registered companies; Phase 3 from August 2027, all remaining VAT-registered taxpayers including SMEs; Phase 4, government entities, date to be announced. The OTA's Fawtara portal exists (fawtara.taxoman.gov.om, title "Fawtara Portal - Oman Tax Authority"), but its content is a script app curl can't read. | VATupdate, 27 Jul 2026, citing the OTA's e-invoicing FAQ; KPMG Tax News Flash, Oct 2025 (August 2026 start); PwC and CMS on VAT. **Not read on the OTA site itself** |
| **Bahrain** | VAT 10% since 1 Jan 2022 (Law No. 33 of 2021). E-invoicing: no law, format or go-live date published; voluntary structured e-invoices allowed. | KPMG Bahrain alerts, Dec 2021 (VAT); Flick Network and ClearTax pages, mid-2026 (e-invoicing). **Not read on nbr.gov.bh** |
| **Kuwait** | No VAT and no e-invoicing mandate; Kuwait signed the GCC VAT framework in 2017 but set no date. | Secondary summaries (Kintsugi, InnovateTax), July 2026. **No official confirmation found** |

**What it means for search demand (interpretation).** Saudi Arabia's mandate is mature: by now nearly every VAT-registered Saudi business above SAR 375,000 should be integrated, and the next wave is small businesses above SAR 187,500, due 1 Feb 2027. The searches it creates name a product ("zatca e-invoicing software", "e-invoicing software in saudi arabia") and the results are ZATCA's own pages, its Solution Providers Directory, accounting software vendors and lists (search 16). Oman's and the UAE's waves will add similar demand in 2027. Qatar has none yet. A custom-software firm's angle is narrow: connecting a client's own ERP or billing system to an e-invoicing provider. We have done no such integration, and our ZAJEL portal is government-facing work that CONSENT-REGISTER says is never described as e-invoicing work.

### 6.2 Digital transformation spending

| Fact | Source (date) |
|---|---|
| Saudi Arabia's communications and technology market was SAR 180 billion in 2024, growing 7.5% a year (compound) over five years. | CST news N2025051201, 12 May 2025 (ICT Indicators Forum 2025) |
| A CST deputy governor put the market at SAR 199 billion in an interview (year not stated in the article). | Ajel, about late August 2026 (read 8 Oct 2026). **Not on CST's site; year unclear** |
| Qatar's Digital Agenda 2030 (MCIT, launched 27 Feb 2024): QAR 40 billion of expected value, 26,000 jobs and the ICT sector at up to 3.5% of non-oil GDP by 2030; 6 pillars, 23 programmes. | MCIT news page (mcit.gov.qa/en/node/21057, 28 Feb 2024) as shown in search results; Gulf Times. **The MCIT page itself was not opened** |
| Oman, Bahrain and Kuwait | not checked |

These show spending, not who wins it. Government and enterprise budgets in Saudi Arabia run through procurement rules a Calicut firm can't meet (6.4).

### 6.3 Is Arabic expected?

| Evidence | What it says | Source (date) |
|---|---|---|
| Saudi Ministry of Commerce, e-store standards | 13 "e-commerce credibility and reliability standards", including "10. The store supports the Arabic language as a means for filing a complaint; 11. Use Arabic in chat; 12. Display products in Arabic". Penalties "up to one million riyals in fines, blocking and closing the website". | mc.gov.sa news, 1 Jun 2022 (read 8 Oct 2026) |
| Saudi VAT Implementing Regulations, Article 53 | Tax invoices must be in Arabic; another language may be added. | ZATCA's developer forum and PwC, as quoted in search results. **The regulation text was not re-read** |
| Qatar Law No. 7 of 2019 on the Arabic language | Article 2 requires government bodies to use Arabic in documents, contracts, publications and advertisements, and extends it to private associations and institutions; Article 8, company names in Arabic (internationally known names may keep the foreign name with Arabic beside it); Article 10, trademarks with Arabic in the more prominent place; Article 11, fines up to QAR 50,000 for Articles 8 to 10. Websites are not named. | The law's French translation reproduced by Université Laval (CEFAN), read 8 Oct 2026. **Not read in the official Arabic text** |
| Results pages (section 3) | Saudi: 15 of 30 ranking pages offer Arabic, even for English searches. Qatar: 4 of 42. Oman: 4 of 13. Bahrain and Kuwait: 1 of 8 each. | This study |

**Reading.** In Saudi Arabia Arabic is expected by buyers and, for online stores, by the Ministry of Commerce. In Qatar, English B2B search works, though company names, trademarks and advertising carry Arabic duties. On our side: zajel.com is English only, our published Arabic work is design (Tea Today), D21's default is "no Arabic copy and no native-review claims", and SEO-KEYWORDS §3 skips Arabic SEO until a native specialist exists.

### 6.4 Data and procurement rules that matter to a foreign vendor

| Rule | What it means for Marketlube | Source (date) |
|---|---|---|
| Saudi Personal Data Protection Law, enforceable since 14 Sep 2024; the Regulation on Personal Data Transfer outside the Kingdom amended on 1 Sep 2024; standard contractual clauses published | A Saudi client's customer data handled in our builds (CRMs, forms) needs a lawful transfer basis or Saudi hosting. Plan hosting in the region on day one, as the CRM page's Dubai FAQ already offers ("hosting in the region where data rules require it") | CMS legal update (2024); SDAIA materials as summarised there |
| Saudi NCA Cloud Cybersecurity Controls (CCC 2:2024) | For government and critical-infrastructure clients, sensitive data stays inside Saudi Arabia | NCA controls page (in search results) and secondary summaries. **Not read in full** |
| Saudi Regional Headquarters rule, in force since 1 Jan 2024 | Government bodies (ministries, PIF, Aramco among them) contract only with foreign firms that have a Saudi regional HQ, with exceptions (contracts under SAR 1 million, a bid at least 25% cheaper, sole providers, emergencies) | Clyde & Co, Jan 2023; Mubasher, 2025 |
| Etimad, Saudi government e-procurement | Supplier registration expects a Saudi commercial registration, a MISA licence for foreign owners, ZATCA, GOSI and a national address | Consultancies' guides (Motaded, Noblecore). **Not read on Etimad** |
| Qatar Personal Data Privacy Protection Law (Law No. 13 of 2016), Article 15 | No blanket bar on cross-border transfers; the regulator can intervene where a transfer breaks the law | Securiti, InCountry summaries. **Not read in the law** |
| Saudi withholding tax on payments to non-residents | 5% on technical and consulting services, 15% on royalties, 20% on management fees; a tax treaty can reduce it. A Saudi client may deduct it from our invoice, so quotes should say who bears it | Wafeq, Qoyod guides. **Not read on ZATCA; ask our accountant about the India and Saudi treaty** |
| Oman, Bahrain and Kuwait privacy and procurement rules | not checked | |

**Reading.** Private-sector websites, CRMs and portals are open to a foreign vendor in all five countries. Saudi government work is closed to us (RHQ, Etimad, NCA hosting). The practical duties for private clients are hosting choices and Arabic.

---

## 7. What our own rules already decide

- **Proof before page** (SEO-KEYWORDS §0 rule 5; PRACTICES §1.2, §2.3, §2.4): a Gulf market page needs at least 3 real projects with a verified location in that market (`gates.ts`, `localProof`). Today no project has `locationVerified: true`. Candidates: Qatar 1 (Blaze Electromechanical, a social launch in Doha), Saudi Arabia 0 projects (Tagus Global is a brand study), Oman, Bahrain and Kuwait 0. Gulf IT proof: ZAJEL only, in Dubai.
- **One owner per intent; Dubai service intents belong to marketlube.ae** (rule 4). The GCC hub on .in owns "digital marketing agency gcc", with the five other countries as sections (§1.5).
- **Cap of 12 indexed city and market pages on .in** (§1.5, `MAX_INDEXED_GEO_PAGES`); four are indexed today.
- **Skip list** (§3): software-product queries ("erp software", "best crm software", "lead management software"), national head terms, "cheap / affordable", Arabic SEO until a native specialist exists, hyperlocal Dubai without an address.
- **No country subdomains, no doorways, no place-name lists, no fake addresses** (PRACTICES §5.3, §12; KEYWORDS §2's "Why not country subdomains").
- **Titles before a local address say "for [place] Businesses", not "company in [place]"** (KEYWORDS §2, written for .ae). The same logic applies to any future Qatar page.
- **The app development page is held out** until 2 shipped apps are documented (D22), so "mobile app development company in qatar" is out regardless.
- **Already decided in the SpiderWorks plan:** 24b-2 takes the held-out Qatar and Riyadh pages off site-wide lists; 24a-12 moves A14's and A16's Riyadh links to the GCC hub; 24a-9 gives the GCC hub the meta "GCC digital marketing agency for brands in all six Gulf markets: ads, social, branding and video, with work for ZAJEL and Tagus Global. Let's talk." (147). This study supports all three.

---

## 8. Verdict

### 8.1 Country by country

| Market and search family | Verdict | Why (evidence above) | What would change it |
|---|---|---|---|
| **Qatar head terms** (web design / web development / website development company in qatar or doha; software (development) company in qatar) | **Gated**, and the first Gulf IT market to earn | Directories hold 5 to 7 of the top 10 on four of the five head searches (only 1 on "website development company in qatar", where `.qa` firms fill the page); the rest are mostly Doha firms with +974 numbers and `.qa` domains; the one Kerala firm (Zayn) has a Doha office. English works (4 of 42 pages offer Arabic). We have 1 Qatar candidate project (social, location unverified), 0 Qatar IT projects | 3 Qatar projects with verified locations, at least 2 of them IT (site, portal, CRM or software), one published as a case study. Then the **existing** `/digital-marketing-agency-qatar` page opens with an IT section and an honest "no Doha office" line, not a second Qatar URL. A Doha entity and office would be a founder decision (PRACTICES §6.4) |
| **Qatar long tail** (custom software, CRM development, e-commerce development company in qatar) | **Gated** (same gate); never a separate page per service | Weaker results: India- and Canada-based templated pages hold #1 to #4 for CRM development; we will not build that pattern | Same as above; volumes from Cowork decide which phrase the Qatar section names (8.2, H1) |
| **Saudi head terms** (web design company in riyadh, web development company in saudi arabia, website development company in jeddah, custom software development company in saudi arabia) | **Gated, higher bar** | Directories plus Saudi and Dubai firms, half with Arabic versions; Ministry of Commerce Arabic standards for stores; Arabic invoices; PDPL; big Indian firms' SAR price tables. 0 Saudi IT projects | 3 verified Saudi projects (2 IT) **and** a native Arabic reviewer (D21) **and** one live bilingual build (D16). Not before 2027 on current proof |
| **Oman, Bahrain, Kuwait** (web design company in oman / bahrain / kuwait, web design muscat, software company in bahrain / kuwait) | **Skip** as targeted markets; keep as GCC hub sections | Small markets, directory-led, local firms with local phones (Bahrain 6 of 8); Kerala firms that rank there have Muscat or Dubai offices | A real client in that country; even then, a GCC hub mention first |
| **GCC-wide** (web development company in gcc, erp software gcc, software company in middle east) | **Realistic only on the GCC hub, and only if volume shows** | Thin results (no directory in the top 5 for "web development company in gcc"); a Kozhikode ERP firm ranks #7 for "erp software gcc" with no Gulf office shown; but "GCC" also means Global Capability Centres in India | H5 in 8.2 |
| **ERP and CRM software products** (erp software qatar / saudi arabia / oman / gcc, crm software qatar / saudi arabia) | **Skip** | Product intent: vendors (Sowaan, Hamly, Daftra, Qeemah, Focus Softnet), SoftwareSuggest and lists; SEO-KEYWORDS §3 already skips it | Never, unless we sell a product |
| **ZATCA and e-invoicing software** | **Skip** as a money term | ZATCA's own pages #1 and #2, then vendors and lists | One real e-invoicing integration we can show; then an informational post at most (8.2, H6) |
| **Odoo partner qatar / saudi arabia** | **Skip** | Navigational to Odoo's partner directory and official partners; we are not one | Becoming an Odoo partner (a business decision) |
| **Mobile app development company in qatar** | **Skip** | The app page is held out (D22); Zartek and big firms hold it | 2 shipped apps (D22), then Kerala first |
| **AI development company in saudi arabia** | **Skip** | 6 of 10 directories; Apptunix, Appinventiv, SoluLab, TechGropse | none soon |
| **English India-bridge long tail** (offshore software development company in india, software outsourcing company in india, it outsourcing company in india, dedicated development team india, measured from Gulf locations) | **Realistic now, small** | Gulf buyers who want an Indian team; the owner already exists: post C24 `outsource-software-development-india-uae` (public 2 Nov 2026) and the custom software pillar | H4 in 8.2 |

### 8.2 What the Keyword Planner run decides (hypotheses and thresholds)

Ranges as Keyword Planner shows them (10 to 100, 100 to 1K, 1K to 10K). RUN 4 = Qatar, RUN 5 = Saudi Arabia, RUN 6 = Oman, Bahrain and Kuwait together, RUN 3 = UAE.

| ID | Phrases (all in `keyword-list.csv`) | Hypothesis | Threshold | If met | If not |
|---|---|---|---|---|---|
| H1 | website development company in qatar, web development company in qatar / doha, web design company in qatar / doha, web design qatar, website design qatar, custom website development company in qatar | 10 to 100 each; "web design qatar" may reach 100 to 1K | any of them at 100 to 1K or more in RUN 4 | Qatar stays the first Gulf IT market; start the proof hunt (9.1, item 6); the volume decides which phrase the future Qatar IT section uses | Qatar IT is a GCC hub mention only; no Qatar IT section even after the gate |
| H2 | web design company in riyadh, web design riyadh, web development company in saudi arabia, website development company in jeddah, custom software development company in saudi arabia, plus the optional Arabic run (Step 3: تصميم مواقع, شركة برمجة, برمجة مواقع and others) | English 100 to 1K for the Riyadh web terms; Arabic at least 10 times the English | Arabic at 10 times English or more | Saudi Arabia is an Arabic-first IT market: skip until a native Arabic team exists (D21) | If English matches Arabic, Saudi stays gated as in 8.1, no change in priority |
| H3 | web design company in oman / bahrain / kuwait, web design muscat / bahrain / kuwait, software company in bahrain / kuwait | 10 to 100 or no data | any at 100 to 1K in RUN 6 | one FAQ line on the GCC hub naming that country's web work, only with a real client there | nothing |
| H4 | offshore software development company in india, software outsourcing company in india, it outsourcing company in india, dedicated development team india | no data or 10 to 100 in the Gulf runs | 10 to 100 or more in at least two of RUN 3 to RUN 6, or 100 to 1K in any | add one FAQ to `/services/custom-software-development` ("Can you build software for a company in Saudi Arabia or Qatar?", 9.2) and re-read C24's opening for the phrase | C24 stays as is |
| H5 | web development company in gcc, erp software in gcc, software company in middle east, web development company in middle east | 10 to 100 or no data in the Gulf runs; inflated in India by "Global Capability Centres" | 10 to 100 or more in RUN 3 to RUN 6 (ignore the India and Kerala runs) | the GCC hub's meta and capsule add "websites" (9.2 draft, 157 characters), superseding 24a-9's meta, and one FAQ on websites and software for Gulf businesses with ZAJEL as the proof | 24a-9's meta stands |
| H6 | zatca e-invoicing software, e-invoicing software in saudi arabia | 1K to 10K in RUN 5 | none: product intent, skipped whatever the volume | an informational post only after one real integration and a first-party element (PRACTICES §4) | nothing |
| H7 | erp software in qatar / saudi arabia / oman / bahrain / kuwait, crm software in the same, odoo implementation partner in qatar / saudi arabia, zoho crm partner in qatar / saudi arabia | 100 to 1K and up | none: skipped (SEO-KEYWORDS §3) | none | none |
| H8 | crm development company in qatar, custom crm development in qatar / saudi arabia, custom erp development in qatar / saudi arabia, web application development company in qatar / saudi arabia | no data or 10 to 100 | 100 to 1K or more in RUN 4 or RUN 5 | the phrase joins the Qatar (or Saudi) gate's target list; no page before the gate | nothing |

Keyword Planner under-reports small phrases (README of 7 Oct: our packaging page ranks #6 for a phrase Planner can't measure), so a "no data" here does not prove zero demand; it only means no page is justified on volume.

---

## 9. What to do

### 9.1 Now (no new pages; fits pushes 22 to 24)

1. **Directories are the Gulf lever we can pull honestly** (TASKS D4, G5; SpiderWorks plan CW1). The five sites CW1 already targets (TechBehemoths, Sortlist, GoodFirms, Clutch, DesignRush) hold 72 of the 320 Gulf places read here (23%); with F6S (11 places; already in 24a-14's citations list), TopDevelopers, The Manifest and the software lists, directories and platforms hold 106 (33%). Add one line to CW1: on each site, report whether the profile can list served markets (UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait) **without** adding an office, and whether one Qatar list page shows any firm whose only office is in India. **Never add a Gulf office or address we don't have** (PRACTICES §1.3, §12). Unverified: whether a Kozhikode-only profile can appear on a Qatar or Saudi list (the directories refused our reads).
2. **Fix the Arabic over-claims before any Gulf IT push** (TASKS D16, D21; recommend answering D16 "yes, say English today"). These pages promise Arabic builds that no live site shows, and Saudi buyers check: e-commerce ("Arabic storefronts"; "GCC stores with Arabic storefronts typically fall between AED 12,000 and AED 40,000"), custom software ("Will it work in Arabic ...? Yes. We design English and Arabic interfaces together"), CRM ("a UAE or GCC team gets Arabic support"), UI/UX ("We design and test both directions for Gulf products"), and the held-out Riyadh page (why-us "Websites, apps and storefronts are designed for Arabic and right-to-left from the first wireframe"; FAQ "Can you build Arabic websites and online stores? Yes.") and Qatar page ("pairs Arabic creative for Qatari and Arab audiences"). The web pillar's FAQ already shows the honest wording ("The site is in English today. Our Arabic work so far is design ... we'll scope the right-to-left layout and a native Arabic writer with you before we quote"). Riyadh and Qatar are noindex, so they can wait, but must be fixed before either opens.
3. **Keep 24a-9's GCC meta as written**; supersede it only if H5 passes (draft in 9.2).
4. **Keep 24b-2** (Qatar and Riyadh off site-wide lists). This study finds no Gulf IT gate anywhere near passing.
5. **No Gulf IT page, section or H2 on .in now**, and no country subfolder or subdomain. The pillars' existing Gulf FAQs (web, CRM, custom software, SaaS videos) are the honest one-sentence answers rule 4 allows.
6. **Proof hunt (founder, 15 minutes).** List any website, portal, CRM or software we have built for a business in Qatar, Saudi Arabia, Oman, Bahrain or Kuwait that isn't on the site, with the client's city. Ask specifically: did we build anything beyond social for Blaze Electromechanical (Doha), and anything beyond the brand guidelines for Tagus Global (Saudi)? Each confirmed one gets `locationVerified` only after the founder confirms the city (`gates.ts`).
7. **Quotes for Saudi clients**: name who bears Saudi withholding tax (5% on technical services, per secondary sources) and plan Saudi or in-region hosting for personal data (PDPL). Ask our accountant; no copy change.

### 9.2 Copy drafts (measured; use only when the condition is met)

- **GCC hub meta, if H5 passes** (157 characters; supersedes 24a-9's 147-character version): "GCC digital marketing agency for brands in all six Gulf markets: ads, social, branding, video and websites, with work for ZAJEL and Tagus Global. Let's talk." Its facts are on the page today (ZAJEL's portal, app and website; Tagus Global's brand guidelines).
- **Custom software FAQ, if H4 passes, replacing the Arabic over-claim as part of D16** (question 62 characters): Q: "Can you build software for a company in Saudi Arabia or Qatar?" A: "Yes, from our office in Calicut, on Gulf working hours. Our Gulf software work so far is for ZAJEL, a Dubai courier: we designed its customs portal and app and supported their development. Our builds are in English today; if you need Arabic screens, we agree a native Arabic writer with you before we quote, and we plan hosting in the region when your data rules require it." Link: "we designed its customs portal and app" → `/case-studies/zajel`. Facts as the ZAJEL case study prints them; no Saudi or Qatar client implied.
- **A future Qatar page, only after its gate** (pattern, not copy): title "Web Development for Qatar Businesses | Marketlube" (49), H1 kicker "Web development for Qatar businesses, from Calicut" (50), the capsule naming the Calicut office and the 2.5-hour time difference, and a meta that names a Qatar client, which doesn't exist yet. It reuses `/digital-marketing-agency-qatar` (one Qatar URL) unless the founder decides otherwise.

None of these use "best", "top" or "#1", em dashes or "studio".

### 9.3 For Cowork

**A. Add to CW1 (directories run)**, after its categories block:

```text
GULF MARKETS (read only, don't add anything): on TechBehemoths, Sortlist, GoodFirms, Clutch and DesignRush, report (1) whether a profile can list markets it serves (UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait) without adding an office or address, and (2) on that site's Qatar web development list, the first 10 companies and the city each one shows. Never add a Gulf office, address or phone number to our profiles.
```

**B. A Google read of the Gulf results** (10 searches, signed out, about one a minute; add to CW3's sittings):

```text
GULF CHECK (Google, signed out). Open each address exactly as written, read page 1 (ignore ads), and record: the top 10 domains in order, whether any is a directory (Clutch, GoodFirms, TechBehemoths, Sortlist, DesignRush, F6S, TopDevelopers), and whether marketlube.in appears. Stop at any CAPTCHA and resume the next day.
https://www.google.com/search?q=web+design+company+in+qatar&gl=qa&hl=en
https://www.google.com/search?q=website+development+company+in+qatar&gl=qa&hl=en
https://www.google.com/search?q=custom+software+development+company+in+qatar&gl=qa&hl=en
https://www.google.com/search?q=crm+development+company+in+qatar&gl=qa&hl=en
https://www.google.com/search?q=web+design+company+in+riyadh&gl=sa&hl=en
https://www.google.com/search?q=web+development+company+in+saudi+arabia&gl=sa&hl=en
https://www.google.com/search?q=custom+software+development+company+in+saudi+arabia&gl=sa&hl=en
https://www.google.com/search?q=web+design+company+in+oman&gl=om&hl=en
https://www.google.com/search?q=web+development+company+in+gcc&gl=qa&hl=en
https://www.google.com/search?q=erp+software+gcc&gl=sa&hl=en
```

(`gl` sets Google's country; it is not a located search, so local map packs and city-level results may differ.)

**C. Phrases for a later Keyword Planner run** (not in the 708; Qatar, Saudi Arabia and Oman + Bahrain + Kuwait): zatca phase 2 integration; zatca integration with erp; fatoora integration; qatar e-invoicing; oman e-invoicing; fawtara; bahrain e-invoicing; arabic website design; bilingual website design; website design cost in qatar; website cost in saudi arabia; salla store design; zid store design; indian software company in qatar; indian web design company in saudi arabia; kerala software company. Plus, Arabic language, UAE + Qatar + Saudi Arabia: شركة تصميم مواقع في قطر, شركة برمجة في الرياض, تصميم متجر سلة, ربط الفوترة الإلكترونية, المرحلة الثانية من الفوترة الإلكترونية (measuring only; Arabic SEO stays on the skip list until D21).

---

## 10. Could not verify, and assumptions

- **Google positions**: not measured. All positions are Bing's via DuckDuckGo, region "Arabia, English", not located in any city, English only, one reading (8 Oct 2026, 22:45 to 22:49 IST). Bing tolerates near-duplicate city pages (Creuto at #1 and #2); Google may rank these searches differently (9.3 B).
- **Directory list contents and listing rules**: all five refused curl and WebFetch (403). Whether India-only profiles appear on Gulf lists is unknown (assumption: lists are by office location).
- **Search volumes**: none yet; section 8.2 is hypothesis and threshold only.
- **Signals are automated** (phones, places, Arabic, prices, self-ratings) and can over-count; the firm-by-firm facts in section 4 come from reading the pages' text on 8 Oct 2026, not from the counts. Firms' own claims (client counts, "leading", "#1", prices, testimonials) are quoted as theirs and not checked.
- **Official texts not read directly**: Oman's Fawtara phases (from VATupdate citing the OTA FAQ, and KPMG); Bahrain's and Kuwait's e-invoicing and VAT status (secondary); Saudi VAT Article 53 (forum and PwC quotes); Qatar Law No. 7 of 2019 (French translation); Qatar PDPPL Article 15, Saudi PDPL transfer rules, NCA CCC, the RHQ rule, Etimad and Saudi withholding rates (law-firm, consultancy and software-vendor summaries); the UAE's government go-live date; the MCIT Digital Agenda page (seen in search results only); CST's SAR 199 billion figure (interview, year unclear).
- **ZATCA's wave table** is an image; the figures were read by eye from the 4000 × 13867 px file (`gcc-data/official/zatca-waves.png`, crops in `zcrops/`).
- **Saudi VAT at 15%** was not re-checked today.
- **Qatar's e-invoicing law since May 2026**: the GTA's news from 16 Aug to 6 Oct 2026 shows nothing, but June and July were not read, and one secondary site (not named above, unsourced) mentions Phase 1 notifications in October 2026. Treat "draft law, no official date" as the status until Cowork or a GTA notice says otherwise.
- **Firm descriptions** ("Official Odoo Silver Partner", ISO and CMMI claims, office addresses) are as each firm's own page states them; none was checked with Odoo, the certifying bodies or the Gulf registries.
- **Assumption**: "Malayali-owned Gulf businesses are a natural first audience" is not used anywhere above as a fact; the only evidence here is that Kerala firms with Gulf offices rank.

---

## 11. Sources (all read 8 Oct 2026 unless stated)

- ZATCA, E-Invoicing roll-out phases (last updated 1 Sep 2026): https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/Roll-out-phases.aspx and its image https://zatca.gov.sa/en/E-Invoicing/Introduction/PublishingImages/E-invoicingEN.webp
- UAE: FTA e-invoicing page (last updated 28 Sep 2026): https://tax.gov.ae/en/taxes/Vat/uae.einvoicing.aspx ; MoF e-invoicing initiative: https://mof.gov.ae/en/about-us/initiatives/einvoicing/ ; our post `src/content/blog/uae-e-invoicing.md` (its sources read 4 Oct 2026)
- Qatar General Tax Authority: https://gta.gov.qa/en/ , https://gta.gov.qa/en/taxes-info , https://gta.gov.qa/en/media-center/news
- EY, "Qatar approves draft e-invoicing law and implementing regulations", 7 May 2026: https://taxnews.ey.com/news/2026-1020-qatar-approves-draft-e-invoicing-law-and-implementing-regulations
- Oman: VATupdate, 27 Jul 2026: https://www.vatupdate.com/2026/07/27/oman-launches-fawtara-e-invoicing-four-phase-rollout-begins-august-2026-e-invoicing-faqs/ ; KPMG, Oct 2025: https://kpmg.com/us/en/taxnewsflash/news/2025/10/oman-implementation-e-invoicing-august-2026.html ; Fawtara portal: https://fawtara.taxoman.gov.om/ ; Oman VAT: https://taxsummaries.pwc.com/oman/corporate/other-taxes
- Bahrain VAT 10%: https://www.vatcalc.com/bahrain/bahrain-doubles-vat-rate-to-10-january-2022/ and KPMG Bahrain alerts (Dec 2021); Bahrain e-invoicing status: https://www.flick.network/en-bh/e-invoicing-bahrain
- Kuwait: https://trykintsugi.com/sales-tax-guides/middle-east/kuwait ; https://innovatetax.com/blog/einvoicing-updates-gcc/
- CST, ICT market SAR 180 billion in 2024 (12 May 2025): https://www.cst.gov.sa/en/media-center/news/N2025051201 ; Ajel interview: https://english.ajel.sa/saudi-arabia/w648hutjw
- Qatar Digital Agenda 2030: https://mcit.gov.qa/en/node/21057 (search result) ; https://www.gulf-times.com/article/678406/qatar/digital-agenda-2030-aims-to-attract-global-talent-and-investments-to-qatar
- Saudi Ministry of Commerce, e-store standards (1 Jun 2022): https://mc.gov.sa/en/mediacenter/News/Pages/01-06-22-01.aspx
- Saudi VAT invoice language: https://zatca1.discourse.group/t/what-should-be-the-language-of-the-invoice-shared-with-zatca/206
- Qatar Law No. 7 of 2019 (French translation): https://www.axl.cefan.ulaval.ca/asie/qatar-loi-2019arabe.htm
- Saudi PDPL: https://cms.law/en/omn/legal-updates/new-sdaia-rules-and-guidelines-published-as-ksa-s-personal-data-protection-framework-is-now-enforceable
- NCA CCC: https://nca.gov.sa/en/regulatory-documents/controls-list/ccc/ (search result)
- Saudi RHQ rule: https://www.clydeco.com/en/insights/2023/01/saudi-arabia-regional-headquarters-programme ; https://sharikatmubasher.com/news/article/21535691/saudi-arabia-allows-limited-exemptions-to-regional-hq-rule?lang=en
- Etimad registration (consultancy guide): https://motaded.com.sa/blog/saudi-public-tender-bidding-etimad-foreign-companys-guide-motaded
- Qatar PDPPL: https://securiti.ai/qatar-personal-data-protection-law/
- Saudi withholding tax: https://www.wafeq.com/en-sa/business-hub/for-business/withholding-tax-in-saudi-arabia
- Google, spam policies, doorway abuse (last updated 28 Aug 2026): https://developers.google.com/search/docs/essentials/spam-policies
- Ranking pages: every URL and its fetch status is in `gcc-data/pages/index.tsv`; results in `gcc-data/ddg-gcc-results.csv`.

## 12. Files

- `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/it-plan/serp-gcc.md` (this report)
- `gcc-tools/`: `queries.csv`, `fetch_ddg_gcc.py`, `parse_ddg_gcc.py`, `fetch_pages.py`, `analyze_pages.py`, `inspect_domains.py`, `stats.py`, `oneline.py`
- `gcc-data/`: `ddg/` (32 saved result pages and `fetch-log.tsv`), `ddg-gcc-results.csv`, `ddg-gcc-summary.json`, `pages/` (208 fetched pages and `index.tsv`), `analysis/` (`page-signals.csv`, `serp-digest.md`, `oneline.md`), `official/` (ZATCA page and wave image, GTA pages, Saudi MoC page), `dirs/` (the five refused directory responses)
