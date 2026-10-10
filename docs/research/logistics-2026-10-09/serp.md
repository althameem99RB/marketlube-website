# Logistics agency searches: who ranks and why (T20, SERP study)

**Written:** 9 Oct 2026, 14:15 to 15:00 IST, resuming the run that died at about 14:00 IST when the internet dropped. **Research only:** nothing in the repo, its worktrees, the live site or any account was changed. **Engines:** Bing's index through DuckDuckGo's html endpoint (60 top-10 reads, 55 distinct search and region pairs) and the session's WebSearch tool (10 lists, a US index, titles only). **Google was not read** for any market; the Keyword Planner volumes (9 Oct, 13:18 to 13:37 IST) are Google's. **Pages:** 303 ranking pages requested: 269 returned the page (HTTP 200; 5 of those render only with JavaScript) and 34 refused scripts or failed; 85 sibling and home pages read for the template test. **Data:** `serp.csv` (670 rows, one per search result, every column the brief asked for) beside this file.

What this run reused and what it added: the first run's 29 DuckDuckGo reads (13:09 to 13:12 IST), 219 page reads, manual classification and template test were sound and are kept as written. A parallel step had read 17 more searches on DuckDuckGo between 13:17 and 13:29 IST (`raw/serp/ddg/results.jsonl`, D1 to D17); they are merged with their own source label. This run added 14 searches (14:14 to 14:16 IST: the India-region reads of the Planner's 100 to 1K phrases, two bare UAE heads, one creative phrase and a brand check), read the 82 new ranking pages, ran the template test on 10 of them, added 4 WebSearch lists and wrote this report.

---

## 0. The answer in brief

1. **Demand is small and mostly placeless.** Google's Planner gives every Dubai and UAE agency phrasing "no data", including the founder's own ("logistics company marketing agency in uae", "logistics company website designing and development agency in UAE"). The UAE's measurable demand sits in placeless phrasings at 10 to 100 a month each: "digital marketing for logistics companies", "logistics marketing agency", "seo for logistics companies", "logistics website design" and a few more.
2. **India's five phrases at 100 to 1K a month are not what they look like.** "logistics website" is navigational: all 20 places (India and UAE reads) are logistics firms' own home pages (Mahindra Logistics, Delhivery, XPO, FedEx). "logistics logo design" is do-it-yourself: 10 of 10 are logo makers and galleries. "logistics marketing" is a guide search: 16 of 20 places are long guides. "logistics app development company" and "logistics software development company" belong to the IT vertical: 17 of 20 places are app and software firms' service pages. None of the five is an agency-hire search Marketlube can own with a marketing page.
3. **The field is thin on proof.** Of 371 distinct ranking URLs, 13 (4%) name a real logistics client. On the seven UAE marketing-agency reads, 1 of 17 agency pages does (bird.ae, an Aramex case study, seen in search snippets; the page refuses scripts), 2 show prices, 2 are written with real logistics depth. A page that names a Dubai courier and shows its live website, portal and app would already be in the top few percent on proof.
4. **The UAE test the IT plan asked for:** the logistics vertical does differ, in one useful way. On the Dubai and UAE phrasings (no measurable demand), UAE-addressed agencies hold the places, as in IT. But on the placeless phrasings read from the UAE region, where all of the UAE's measured demand sits, **only 5 of 100 places go to a page with any UAE address**, 3 of them Indian agencies that list a UAE contact and none a UAE agency; the rest are US specialists and global guides. A strong page on marketlube.in can compete there without a UAE office (on Bing; Google unread). No `.in` domain appears in any of the 200 UAE-intent places, as in IT.
5. **What wins, by page type:** agency industry pages win the agency searches (42 of 62 places on the UAE marketing reads, 24 of 58 on the India ones); guides win the "marketing for X" and "logistics marketing" searches (66 of 120 places on the placeless marketing reads, 16 of 20 on "logistics marketing"); galleries win placeless web design searches; niche service pages win place-qualified web and app searches. Clutch's transportation-industry lists are #1 on 5 of 7 UAE marketing reads and 4 of 6 India marketing reads.
6. **Templates rank on Bing here.** brandstorydigital.in's logistics page is 99.2% the same text as its construction page and is #1 for "logistics marketing agency" read from India. Our rules (and Google's doorway policy) forbid copying that; the point is that the bar for substance is low, not that templates are safe.
7. **What a Kerala agency with one Dubai courier case study can realistically win:** in India, "digital marketing for logistics companies" and "logistics marketing agency" (10 to 100 each, with their close variants) with one industry hub, likely top 10 within 3 to 6 months of indexing (assumption); in the UAE, the same placeless phrases, 6 to 12 months (assumption); "logistics marketing" (India 100 to 1K) and "logistics website design" with two guides, 6 to 12 months (assumption). Not on marketlube.in: any Dubai or UAE-qualified service page (no demand, and SEO-KEYWORDS §0 rule 4), city pages, sub-sector pages (courier, forwarder, 3PL), logo or company-profile pages.
8. **What the vertical can bring, plainly:** at month 12, a middle case of about **10 search visits a month and about 3 enquiries a year**; a high case of about **150 visits and 3 to 4 enquiries a month**; a low case near zero (method in §6.3). Its real value is a credible page to send logistics prospects to and a citable page for AI answers, not traffic.
9. **Page set sized to that demand:** 1 industry hub (`/industries/logistics`, gate passes on the ZAJEL case study) and 2 guides, 3 new URLs in all; the app and software phrases go to the IT plan's pages as sections; plus 3 no-URL fixes (§7.3), the first of which is urgent: **zajel.com, the site we built, tells search engines its address is `http://localhost:3000`** (robots.txt and all 26 sitemap URLs, re-checked live at 14:30 IST).

---

## 1. Demand first: what the Keyword Planner allows (9 Oct, Google)

Monthly searches as Planner ranges, summed over the phrases with data (Kerala is inside India; Gulf = Qatar, Saudi Arabia and Oman + Bahrain + Kuwait). Google pools close variants, so the true unique demand is lower than the sums (assumption).

| Intent (phrases with data) | India | Kerala | UAE | Gulf (three locations) | What the result page shows (Bing) | Owner |
|---|---|---|---|---|---|---|
| Hire a marketing agency (11: logistics marketing agency, logistics digital marketing agency, digital marketing for logistics companies, marketing for logistics companies, seo for logistics companies, logistics seo, logistics lead generation, 3pl marketing, social media marketing for logistics companies, seo for courier companies, freight forwarding marketing) | 110 to 1,100 | 80 to 830 | 80 to 830 | 60 to 750 | agency industry pages (India), US specialists and guides (UAE region) | the hub |
| Hire for a website (7: logistics website design, logistics company website design, website for logistics company, logistics web design agency, cargo, courier and transport company website design) | 70 to 700 | 60 to 610 | 70 to 700 | 90 to 990 | galleries and templates for the placeless phrasings; service pages when a place is named | hub section + guide 2 |
| Hire for an app or software (5: logistics app development company, logistics software development company, courier app development, delivery app development, freight forwarding software development) | 230 to 2,300 | 40 to 400 | 40 to 410 | 70 to 760 | app and software firms' service pages, 9 or 10 of 10 | the IT plan's app and software pages |
| Brand, print and video (4: logistics company branding, brochure design, company profile design, corporate video) | 40 to 400 | 40 to 400 | 30 to 310 | 70 to 740 | templates (profile design), generic video agencies (Dubai video) | a hub section, no page |
| Logo (logistics logo design) | 100 to 1,000 | 10 to 100 | 10 to 100 | 30 to 300 | logo makers and galleries, 10 of 10 | skip |
| Learn (5: logistics marketing, logistics marketing strategy, logistics marketing ideas, how to market a logistics company, how to get customers for courier business) | 140 to 1,400 | 40 to 410 | 30 to 320 | 80 to 850 | long guides, mostly US | guide 1 |
| Navigational (logistics website) | 100 to 1,000 | 10 to 100 | 10 to 100 (the only UAE bid, Rs 170) | 30 to 300 | logistics firms' home pages, 20 of 20 | skip |

Highest top-of-page bids in India: logistics lead generation Rs 599, logistics software development company Rs 415, digital marketing for logistics companies Rs 300, courier app development Rs 167, logistics marketing agency Rs 150 (Medium competition, the only "Medium" among the marketing phrasings). Discover adds two India ideas at 100 to 1K that matter here, "logistics branding" and "website for logistics"; both read as galleries (§2). Every "... in dubai", "... in uae", "... in india" and "... in kerala" agency phrasing in the 184 has no data anywhere.

---

## 2. Who ranks, search by search

Bing through DuckDuckGo, 9 Oct 2026. Region XA = Arabia (English), IN = India. Places: AE = a UAE address or +971 on the page, IN = India only, IN+AE = an India-rooted firm with a UAE entity, US, CA = Canada. "Deep" = pages scored 3 of 3 for logistics specificity (real logistics detail: RFQs, lanes, customs, forwarders, tracking, free zones); "Prices" = pages showing any price. Full rows, with titles, H1s, word counts, schema, proof and the template test for every result, are in `serp.csv`.

| Search | Region | Planner India / UAE | #1 · #2 · #3 | Deep | Prices | Reading |
|---|---|---|---|---|---|---|
| logistics marketing agency dubai | XA | none / none | gcctechgroup.com (industry, AE) · temsme.com (specialist, AE) · enhmedia.com (industry, AE) | 1 | 0 | no demand; UAE agencies; read twice 8 minutes apart, identical |
| logistics company marketing agency in uae | XA | none / none | clutch.co (directory) · clutch.co (directory) · brandstory.ae (industry, AE) | 1 | 1 | the founder's phrasing; no demand |
| digital marketing for logistics companies uae | XA | none / none | clutch.co · nrdigitalagency.com (guide, IN) · daavin.ae (industry, AE) | 2 | 0 | an India-only guide at #2 |
| logistics digital marketing agency dubai | XA | none / none | clutch.co · enhmedia.com (industry, AE) · shaazseoagency.ae (industry, AE) | 1 | 0 | no demand |
| logistics marketing agency in uae | XA | none / none | shaazseoagency.ae (industry, AE) · bird.ae (industry, AE) · clutch.co | 1 | 0 | bird.ae: the one UAE page with a named logistics client (Aramex), unreadable to scripts |
| logistics branding agency dubai | XA | none / none | brandstory.ae (service, AE) · jpd.agency (service, AE) · porvenir.agency (programmatic) | 0 | 1 | no demand; jpd shows a maritime client (Seven Seas Group) |
| logistics website design dubai | XA | none / none | startdesigns.com (guide, IN) · graphikrafts.com (programmatic, IN) · dubaiwebsitedesign.ae (service, AE) | 4 | 6 | no demand; Indian pages hold #1 and #2 |
| logistics company website development uae | XA | none / none | go-globe.com (service, AE) · brandsurge.ae (service, AE) · startdesigns.com (guide, IN) | 1 | 3 | #9 is a Calicut firm's 660-word project page naming its Dubai client (pixbitsolutions.com, Relybond Logistics) |
| logistics company website designing and development agency in uae | XA | none / none | bird.ae (service, AE) · go-globe.com (service, AE) · ishraq.agency (programmatic, AE) | 0 | 4 | the founder's phrasing; no demand |
| courier website design dubai | XA | none / none | designerselim.com (service) · bdazzil.design (service, AE) · vedmint.com (programmatic, IN) | 0 | 5 | no demand; 8 of 10 score 0 or 1 on specificity, 2 unread |
| logistics app development company dubai | XA | none / none | apptunix.ae (service, IN+AE) · xchange.avixa.org (list) · atsolutionsuae.com (service, AE) | 1 | 4 | IT vertical; no demand for the Dubai wording |
| logistics corporate video production dubai | XA | none / none | dotmotions.ae · corporatevideodubai.com · bmmarketing.ae (all generic video pages, AE) | 0 | 4 | no logistics page in the ten |
| logistics company profile design | XA | 10 to 100 / 10 to 100 | sampletemplates.com · template.net · vecteezy.com | 0 | 0 | templates, 10 of 10 |
| logistics marketing agency | XA | 10 to 100 / 10 to 100 | logisticsmarketing.com (specialist, US) · logisticsbyspiral.com (specialist, US) · krausgroupmarketing.com (industry, US) | 2 | 1 | 8 of 10 are US firms |
| digital marketing for logistics companies | XA | 10 to 100 / 10 to 100 | webfx.com (industry, US) · windmillstrategy.com (guide, US) · konstructdigital.com (guide, CA) | 1 | 5 | 8 of 10 guides; no UAE page |
| digital marketing service for logistics company | XA | (pools with the above) | logistixmarketing.com (specialist, US) · marceldigital.com (industry, US) · logistixmarketing.com | 1 | 4 | the founder's phrasing; US pages |
| digital marketing agency for logistics companies | XA | (pools with the above) | stramasa.com (industry, global office list) · logistixmarketing.com (specialist, US) · goodfirms.co (directory) | 1 | 2 | 3 Indian agencies list a UAE contact; no UAE agency |
| seo for logistics companies | XA | 10 to 100 / 10 to 100 | seo.com (industry, US) · fronetics.com (guide, US) · webfx.com (industry, US) | 3 | 4 | guides and US agencies |
| freight forwarding marketing | XA | 10 to 100 / 0 to 10 | jci-marketing.com · hashmeta.com · blog.globalialogisticsnetwork.com (all guides) | 1 | 2 | 9 of 10 guides |
| marketing for freight forwarders | XA | none / none | gofreight.com · globalialogisticsnetwork · jci-marketing.com (all guides) | 3 | 4 | 10 of 10 guides |
| courier company marketing | XA | none / none | cigotracker.com · blog.osum.com · dojobusiness.com (all guides) | 0 | 6 | guides; no demand |
| social media marketing for logistics companies | XA | 10 to 100 / 0 to 10 | postiz.com (guide) · a LinkedIn post · stratedia.com (industry, US) | 0 | 3 | guides |
| logistics website design | XA | 10 to 100 / 10 to 100 | 99designs.com · dribbble.com · webflow.com (galleries) | 0 | 2 | 6 of 10 galleries or templates |
| website design for logistics companies | XA | 10 to 100 / 10 to 100 | 99designs.com · dribbble.com · pravaahconsulting.com (list) | 1 | 2 | galleries |
| logistics branding agency | XA | none / none | brandhaul.agency (specialist, US) · clutch.co · topbrandagencies.com (list) | 1 | 3 | no demand |
| courier app development | XA | 10 to 100 / 10 to 100 | developers.dev · octalsoftware.com · codingworkx.com (all guides, India app firms) | 0 | 9 | IT vertical; 10 of 10 guides |
| logistics marketing | IN | 100 to 1K / 10 to 100 | konstructdigital.com · b2bmarketingworld.com · logisticsmaterial.com (all guides) | 2 | 4 | 9 of 10 guides; the UAE read is the same field plus a Kochi jobs page |
| logistics website | IN | 100 to 1K / 10 to 100 | mahindralogistics.com · omlogisticssupplychain.com · atlaslogistics.co.in | 0 | 0 | navigational, 10 of 10 (the UAE read: APL, Mahindra, XPO, FedEx, UPS) |
| logistics app development company | IN | 100 to 1K / 10 to 100 | appdeveloperindia.com · ripenapps.com · clonifynow.com (service pages, IN) | 1 | 3 | ripenapps' logistics page carries a "Why Choose RipenApps for Healthcare App Development" section |
| logistics software development company | IN | 100 to 1K / 10 to 100 | onedatasoftware.com · appinventiv.com · apptunix.com (service pages, IN) | 3 | 5 | USD price tiers, 2,000 to 5,000 words |
| logistics logo design | IN | 100 to 1K / 10 to 100 | designevo.com · 99designs.com · magnific.com | 0 | 1 | logo makers, 10 of 10 |
| logistics branding | IN | 100 to 1K (Discover) | 99designs.com · behance.net · dribbble.com | 1 | 2 | 7 of 10 galleries |
| website for logistics | IN | 100 to 1K (Discover) | 99designs.com · freshdesignweb.com (list) · atlaslogistics.co.in | 0 | 2 | galleries and logistics firms |
| logistics marketing agency | IN | 10 to 100 / 10 to 100 | brandstorydigital.in (industry, IN) · lapaone.com (industry, IN+AE) · webzenia.com (industry, IN) | 2 | 4 | #1 is a 99.2% template; #6 is a Trivandrum agency's buyer's guide (adsomia.com) |
| logistics marketing agency in india | IN | none / none | clutch.co · brandstorydigital.in · adsomia.com (guide, Kerala) | 1 | 3 | no demand for the "in india" wording |
| digital marketing for logistics companies | IN | 10 to 100 / 10 to 100 | clutch.co · plerdy.com (guide) · windmillstrategy.com (guide, US) | 1 | 2 | 8 of 10 guides |
| digital marketing agency for logistics companies | IN | (pools) | clutch.co · brandstorydigital.in · digiadsolution.com (list) | 0 | 1 | Indian industry pages |
| logistics website design india | IN | none / none | invoidea.com · anuitsolution.com · rynow.in (service pages, IN) | 0 | 7 | no demand; anuitsolution's page is 64% its lawyers page |
| logistics company website design | IN | 10 to 100 / 10 to 100 | 99designs.com · dribbble.com · freshdesignweb.com | 2 | 3 | galleries; phenomenonstudio.com (#9) names a logistics client (Saifast LLC) |
| seo for logistics companies | IN | 10 to 100 / 10 to 100 | seo.com (industry, US) · fronetics.com (guide, US) · modifyed.in (guide, IN) | 4 | 5 | 5 Indian pages in the ten |

Brand check, 14:16 IST: "marketlube zajel" (XA) returns marketlube.in's home page at #1 and zajel.com at #2; `/case-studies/zajel` is not in the ten. With the IT plan's 9 Oct reading (`site:marketlube.in` on Bing returns only the home page), Bing has not indexed the case study.

WebSearch (US index, titles only, about 14:20 IST) shows a different field again: for "digital marketing for logistics companies uae" its nine are a Ukrainian agency page, two Semrush directory lists, a UAE ad-platform blog, US guides, a job advert and an auto-generated list; no UAE agency page. For "logistics marketing agency" and "digital marketing for logistics companies" it shows US guides and lists. These rows are in `serp.csv` (query ids W1 to W4).

---

## 3. What the winners have, and what nobody has

**On the Dubai and UAE-qualified marketing searches** (7 reads, 62 places, 17 distinct agency or guide pages plus Clutch): the place and "logistics" in the title (gcctechgroup "Transport & Logistics Marketing Agency in Dubai", enhmedia "Logistics Digital Marketing in Dubai"); a stated UAE location (7 of the 8 results on "logistics marketing agency dubai", the eighth being Clutch); long pages (median about 2,100 words, enhmedia 4,688, brandstory.ae 5,686); FAQ blocks with FAQPage markup on 9 of the 16 readable pages. Proof is mostly absent: enhmedia shows 23 case studies with figures, none a logistics company; daavin.ae prints an unnamed "100% increase in leads"; titandigitaluae.com (established in Ras Al Khaimah in 2025, per the page) has three anonymised "case studies" and the deepest vocabulary. Template families are common: brandsurge.ae's logistics page shares 32% of its text with its real estate page, shaazseoagency.ae 21% with automotive, webnicdigital.com (Dubai and Kerala) 14% with healthcare, and hawkglide.com publishes one page per industry per emirate.

**On the placeless searches, where the UAE's measured demand sits** (10 reads in the UAE region, 100 places): US logistics specialists (Logistics Marketing, Spiral, Fronetics, F5, Fuse, Logistix Marketing, Position Global, BrandHaul), US generalists' industry pages (WebFX, SEO.com, Marcel Digital) and long guides. The best guides (f5-out.io, gofreight.com, fronetics.com, logisticsmaterial.com, nicodigital.com) are 1,500 to 6,000 words, written in the buyer's language (RFQs, lanes, shippers, procurement, IndiaMART, compliance content) and carry FAQ markup. Only 5 of the 100 places show any UAE address.

**On the India searches:** Clutch's India transportation list at #1 on 4 of 6 marketing reads, then Indian agencies' industry pages: brandstorydigital.in (6,420 words, 50 FAQ questions in markup, 99.2% shared with its construction page), lapaone.com, webzenia.com (Thane: an anonymised logistics case study with figures, "a logistics firm turns its site into 38 leads a month", "Rs 2.1 Cr new pipeline in 6 months"), omrdigital.com, digitechsolution.in, quadrilite.com. One Kerala agency already competes: adsomia.com (Trivandrum) ranks #3 for "logistics marketing agency in india" and #6 for "logistics marketing agency" with a 1,080-word buyer's guide that prints India price bands (Rs 30,000 to 75,000 a month for a small fleet, Rs 75,000 to 3 lakh for a mid-market 3PL, Rs 5 lakh or more for an enterprise) and names no client.

**On the web and app searches:** placeless web phrasings are inspiration searches (99designs, Dribbble, Webflow, ThemeForest, template lists); place-qualified ones go to niche service pages (bdazzil, go-globe, brandsurge, colabz.net with AED 5,000 to 40,000+ tiers and timelines, ronstudios.com) and India-made guides (startdesigns.com, #1 for "logistics website design dubai" with 4,330 words and an AED 15,000 to 80,000 band for a logistics site). App and software searches go to app firms' service pages with USD price tiers (ripenapps USD 15K to 150K, invoidea USD 10K to 100K+, appinventiv USD 30,000 to 300,000), 2,000 to 7,000 words, FAQ markup and AggregateRating markup (invoidea 4.9 from 222, apptunix 4.8 from 420, code-brew.ae 4.8 from 398).

**What almost nobody has:**
- **A named logistics client with live work:** 13 of 371 distinct ranking URLs (bird.ae: Aramex and Howe Robinson Partners; jpd.agency: Seven Seas Group; digitalgravity.ae: DP World among clients, an Emirates Logistics case study; pixbitsolutions.com: Relybond Logistics, Dubai; freightbing.com: three forwarders' logos; logisticsbyspiral.com: CEVA, DHL, Schneider, Schenker logos; position.global; everything.design: Turno, Transitry; phenomenonstudio.com: Saifast LLC; mediapartners.ae: Maersk Line among video clients; apptunix.com: a Logibids testimonial; blendb2b.com: Firstpoint Logistics; ronstudios.com: LogiStrike, Canada). Seven of them rank on UAE searches; one on a UAE marketing search.
- **A dated result from a logistics engagement:** none. The figures that exist are unnamed and undated ("312% increase in qualified leads", "inquiries grew by 220% in just 90 days").
- **AED prices on a marketing page:** 2 of 17 UAE marketing pages (brandstory.ae's budget picker, hawkglide.com's plans from AED 399 a month).
- **Screens of a real logistics system** (tracking, customs submission, a courier app): none outside app firms' mock-ups.
- **Arabic:** none of the 16 readable UAE marketing pages links an Arabic version (no `hreflang` or `lang` "ar", no `/ar/` path, no Arabic language label in the HTML).

---

## 4. How thin the field is

- **371 distinct ranking URLs on 288 domains** across the 60 Bing reads. By type: guides 94, niche service pages 69, industry pages 41, galleries 31 and do-it-yourself tools 9, generic agency pages 26, lists 18, logistics firms' own sites 18, directories 17, logistics-only specialists 17, programmatic pages 11, other 20.
- **Logistics specificity** (manual, 0 to 3): 3 on 42 pages (11%), 2 on 131, 0 or 1 on 144, unknown or not applicable on 54. Most agency pages are general agency copy with "logistics" written in.
- **Template test** (52 tests on 44 pages: the same site's page for another industry, or its other-city copy, compared in 8-word runs after industry and place words are masked and the home page's boilerplate removed): 15 tests on 11 pages show 20% or more shared, 6 tests on 5 pages 50% or more (brandstorydigital.in 99.2%, codingclave.com's Dubai and Abu Dhabi copies 98.7%, ztabs.co 82%, anuitsolution.com 64%, vedmint.com 56 to 62%). 23 tests show under 5%: the newer India pages (webzenia, quadrilite, goadsindia, noseberry, kinfotech, crenosoft) are rewritten per industry, so their weakness is generic substance rather than copied text.
- **Unreadable winners:** 34 pages refused scripts or failed (HTTP 403, 202, 307, 429, timeouts: Clutch's lists, bird.ae, hashmeta.com, two MAQ pages, b2bmarketingworld.com and others) and 5 more render only with JavaScript; all are classified from title and URL and marked so.
- **Stability:** "logistics marketing agency dubai" read twice 8 minutes apart returned the same 8 URLs in the same order; "courier company marketing" read twice, the same 10 in the same order; "logistics website design dubai", the same 10 URLs with #1 and #2 unchanged and five middle places reshuffled.

---

## 5. The UAE test: does the logistics vertical differ from the IT finding?

The IT plan (§3.2) found no `.in` site in 200 UAE slots, 77% of agency pages with a UAE street address, and concluded that UAE heads need a UAE presence. For logistics:

| Measure | Result |
|---|---|
| UAE-intent places read (21 reads with Dubai or UAE in the search) | 200 |
| `.in` domains among them | 0 |
| Places held by India-based sites with no UAE address | 16: nrdigitalagency.com's two guides (#2 and #9 for "digital marketing for logistics companies uae", #6 for "logistics company marketing agency in uae", #4 for "creative agency for logistics company dubai"), startdesigns.com's guide (#1 for "logistics website design dubai", #3 on two more), graphikrafts.com's $200 programmatic page (#2), codingclave.com's Dubai page that "serves Dubai remotely" (#6 and #8; testimonials credited to Dubai logistics firms, unverifiable), vedmint.com's programmatic page (#3 for "courier website design dubai"); repeats in the parallel step's reads included. All guides or programmatic pages; none an agency service page. |
| Places held by India-rooted firms with a UAE entity | 14 (apptunix.ae, sisgain.ae, suffescom.ae and ackrolix.com on the app searches; webnicdigital.com, Dubai and Kerala; pixbitsolutions.com, Calicut Cyberpark and an IFZA FZCO) |
| Placeless searches read from the UAE region, places with any UAE address | 5 of 100: 3 Indian agencies that list a UAE contact (quadrilite.com, noseberry.com, aqlix.com), a global agency's office list that includes Dubai (stramasa.com) and a firm with US, UK and UAE phones (seocircular.com); no UAE agency |

**Verdict.** The Dubai-qualified searches behave like IT: UAE-addressed agencies hold them, India-based pages get in only as guides or city-matrix pages, and Google measures no demand for them. The placeless searches are where logistics differs: the UAE result pages for them are global content, not local agencies, and that is where the UAE's 80 to 830 monthly marketing searches and 70 to 700 web searches sit. A strong hub and guides on marketlube.in can compete for them without a UAE office, and rule 4 doesn't stand in the way because they are not Dubai service intents. Two cautions: this is Bing's field (Google localises more for UAE searchers; unread), and the UAE share of these placeless searches is small in absolute terms.

---

## 6. What Marketlube can realistically win, and how fast

### 6.1 Where we start

- **Proof:** one published, indexable case study (ZAJEL, a Dubai courier since 2008, per ZAJEL): the customs portal and the app we designed (development supported), the new zajel.com we designed and built (live, English only), its AI film, creatives, SEO and IT support (reported); ZAJEL's 60,965 Google reviews at 4.3 are ZAJEL's dated count (30 Sep 2026), never ours. Written client approval is not on file (consent register ask 12). No other logistics client. Panashi may be named, its work never described. Drillshore's placement drives (drivers and logistics roles) are recruitment work for a training academy, not logistics-client proof, and never count toward a logistics gate.
- **Gates:** an industry page is indexable on one published case study and needs 3 proof points by day 90 (SEO-PRACTICES §2.4); whether ZAJEL's portal, app and website count as three is a founder decision. Buyer pages (couriers, forwarders, 3PLs) need 2 client case studies per buyer: none qualify. A niche service page ("logistics website design") needs 3 proof points of its own (§2.3): we have one logistics website.
- **Indexing:** Bing has indexed only marketlube.in's home page; Google had 34 of 118 known URLs indexed on 4 Oct (IT plan §2b). Nothing ranks until it is indexed, and the site-wide pace rule (2 to 4 new URLs a week; new money pages at 80% indexed, IT plan §2b.4) applies to the hub.
- **Our edge:** the field's proof is thin (§3), and ours is a named Dubai courier with a live website, portal and app. **Our gaps:** no marketing results figures for ZAJEL (the scope is published, numbers are not), no reviews on Clutch, no UAE address, and zajel.com's own technical state (§7.3).

### 6.2 Search by search (timings are assumptions, counted from the day the page is indexed)

| Search (Planner, Google) | Page that should own it | Odds | Earliest top 10 | What decides it |
|---|---|---|---|---|
| digital marketing for logistics companies (10 to 100 India, Kerala, UAE; Rs 300 bid), with "digital marketing agency for logistics companies" and "digital marketing service for logistics company" | the hub (title) | good in India, fair in the UAE | India 3 to 6 months; UAE 6 to 12 months | India's field is Clutch, guides and generic industry pages; the UAE's is US guides. Needs guide-depth content on the hub, the ZAJEL proof up top, and indexing on both engines |
| logistics marketing agency (10 to 100 India, Medium, Rs 150; Kerala, UAE, Saudi), with "logistics digital marketing agency" | the hub (H1 kicker, first H2) | good in India, fair in the UAE | India 3 to 6 months; UAE 6 to 12 months | India's #1 is a 99% template and #6 a Kerala buyer's guide; US specialists hold the UAE read |
| seo for logistics companies, logistics seo (10 to 100 India, Kerala, UAE) | a hub H2 | weak | 6 to 12 months | ZAJEL's SEO is "reported" scope with no figures; guides and US agencies hold it. Don't build a page |
| logistics lead generation (10 to 100 India, Rs 599 bid; UAE) | a hub FAQ | weak | not forecast | no lead figures for any logistics client |
| logistics website design, logistics company website design, website for logistics company, logistics web design agency (10 to 100 each, India and UAE) | guide 2, plus a hub section | fair | 4 to 8 months | placeless results are galleries; guides and examples posts get in (pravaahconsulting, blendb2b, startdesigns); ours shows a real courier site |
| logistics marketing (100 to 1K India; 10 to 100 elsewhere), logistics marketing strategy and ideas, how to market a logistics company | guide 1 | fair | 6 to 12 months | strong US guides (f5-out.io, konstructdigital, logisticsmaterial); needs a first-party element no one has (§7.2). Part of the India demand may be students of "marketing logistics" (unverified) |
| how to get customers for courier business (10 to 100 India, High) | a section of guide 1 | fair | 6 to 12 months | guides only |
| social media marketing for logistics companies (10 to 100 India, Kerala) | a section of guide 1 | fair | 6 to 12 months | guides only |
| logistics app development company, logistics software development company (100 to 1K India each), courier and delivery app development (10 to 100) | the IT plan's app and software pages: a "logistics and courier" section with ZAJEL's app and portal | weak for the heads | not in 12 months for the heads (assumption) | 9 or 10 of 10 places are established app firms; IT plan rule: no industry-by-product pages |
| logistics company branding, brochure design, company profile design, corporate video (10 to 100) | a hub section ("brand, film and creatives") with ZAJEL's AI film | n/a | n/a | template and generic-agency results; no logistics brand work of ours is claimed |
| every Dubai and UAE-qualified agency phrasing (no data) | none on marketlube.in (rule 4); marketlube.ae later (D42, D48) | n/a | n/a | the ZAJEL case study may still catch Bing long tail (§7.3) |
| logistics website, logistics logo design, logistics branding (100 to 1K India) | none | n/a | n/a | navigational, do-it-yourself and gallery searches |

**Off-site, fastest in the UAE:** Clutch's transportation-industry lists are #1 on 5 of 7 UAE marketing reads and 4 of 6 India ones (Bing). A Clutch profile with a transportation and logistics focus and a ZAJEL review (already part of ask 12) puts the firm on the page that ranks first, without any UAE page on marketlube.in. GoodFirms' transportation list ranks on two of the placeless reads too.

### 6.3 What the vertical can bring (month 12)

Method, matching the IT plan's forecast so the two compare: Planner ranges for the phrases each page owns, a middle value of about 32 a month per 10 to 100 phrase and 316 per 100 to 1K phrase, halved for Google's pooling of variants (assumption); Advanced Web Ranking's unbranded all-device click-through curve (July 2026: #3 6.02%, #5 2.68%, #8 1.10%, #10 0.81%) with the IT plan's 0.595 factor for commercial searches on the hub; enquiries at 3.5% of hub clicks (the IT plan's rate) and 1% of guide clicks (assumption).

| Case | Hub, India | Hub, UAE | Guides, India | Guides, UAE | Visits a month | Enquiries |
|---|---|---|---|---|---|---|
| Low (hub #10 in India, nothing else in the ten) | 1 | 0 | 0 | 0 | about 1 | none |
| Middle (hub #5 India, #10 UAE; guide #8 India) | 4.5 | 1.1 | 4.2 | 0.5 | **about 10** | **about 3 a year** |
| High (hub #3 India, #5 UAE; guide #4 India) | 65 | 24 | 54 | 6 | **about 150** | **3 to 4 a month** |

Said plainly: the logistics vertical is not a traffic channel. In the likely case it brings a handful of search visits a week and a few enquiries a year; each enquiry is a B2B logistics firm, so one won client can pay for the whole effort. The app and software phrases (India 230 to 2,300 a month) are worth more, but they belong to the IT plan's pages and are hard to win.

---

## 7. Which page types win, and the page set sized to the demand

### 7.1 The pattern

| Search family | What holds the top 3 | What holds the top 10 | Our page type |
|---|---|---|---|
| Agency searches, UAE-qualified (7 reads) | industry pages 9 of 21, Clutch and lists 8, guides 2 | industry pages 42 of 62 | none on .in (rule 4, no demand) |
| Agency searches, India (6 reads) | industry pages 8 of 18, lists and Clutch 5, guides 5 | industry pages 24 of 58, guides 17 | **industry hub** |
| "Marketing for X" and placeless agency searches, UAE region (12 reads) | guides 21 of 36, industry pages 7, specialists 5 | guides 66 of 120 | **hub with guide depth, plus guides** |
| "logistics marketing" (2 reads) | guides 5 of 6 | guides 16 of 20 | **guide 1** |
| Web searches, placeless (India and UAE, 6 reads) | galleries and tools 14 of 18 | galleries and tools 32 of 60, lists 9, service pages 9 | **guide 2** (examples and features) |
| Web searches, place-qualified (5 UAE, 1 India) | service pages 12 of 18 | service pages 27 of 60, guides 9, city matrices 7 | none (one logistics site is not 3 proof points) |
| App and software searches (5 reads) | app firms' service pages 12 of 15 | service pages 37 of 50 | the IT plan's pages |

### 7.2 Three new URLs, each with facts no other page has

1. **`/industries/logistics` (hub; indexable on the ZAJEL case study).** Owns "digital marketing for logistics companies" and "logistics marketing agency" with their variants; carries the web, app, SEO, lead and creative wordings as H2s and FAQs. What only it can show: ZAJEL's portal, app and website screens as published, the scope with its labels, the courier's own context (documents, parcels, freight and customs since 2008, per ZAJEL), how we would market a courier or forwarder in India and the Gulf (buyers, RFQs, WhatsApp, tracking pages, Google reviews), and prices from push 25's `/pricing` where they apply. Title and H1 are placeless, because the measured demand is; a Kerala line sits in the copy. This departs from the "... kerala" pattern of the other industry pages (founder decision).
   - Title (54): `Digital Marketing for Logistics Companies | Marketlube`
   - H1 kicker (26): `Logistics marketing agency`; H1 (60): `Marketing, websites and apps for logistics and courier firms`
   - Meta (160): `Marketing, websites and apps for logistics and courier firms in India and the Gulf. See the customs portal, app and site we designed for ZAJEL, a Dubai courier.`
2. **Guide 1: logistics marketing** (owns "logistics marketing" and its learn variants). The first-party element that would beat the US guides: a dated audit of logistics company websites in Kerala and the UAE (tracking, quote forms, WhatsApp, Arabic, prices, speed, review counts), done by us before publishing; the count is not chosen here. Never print a figure we haven't measured.
   - Title (59): `Logistics Marketing: How Courier and Freight Firms Win Work`
   - Meta (155): `How logistics, courier and freight firms in India and the Gulf win clients online, with lessons from the website we built for ZAJEL, Dubai. Read the guide.`
3. **Guide 2: logistics website design** (owns the placeless web phrasings, which are inspiration searches). zajel.com as the worked example (pages, tracking, service pages, quote flow), with our published screens; features a courier, forwarder or 3PL site needs; cost from `/pricing`. Publish only after zajel.com's technical fixes (§7.3).
   - Title (51): `Logistics Website Design: What a Courier Site Needs`
   - Meta (159): `What a logistics or courier website needs, from tracking to quote forms, shown on zajel.com, the site we designed and built for a Dubai courier. See the build.`

All drafts: no em dashes, "growth partner" where the firm is described, no best, top or #1, titles measured, one proof point and a soft call to action in each meta.

**Not built, and why:** Dubai or UAE pages on marketlube.in (no demand; rule 4; `.ae` later); city pages (no logistics demand in any city wording; doorway risk); courier, forwarder and 3PL buyer pages (one client, the gate needs two per buyer); a logistics web design or logistics app page (one proof point each, not three; IT plan: no industry-by-product pages); logo, branding, company-profile and brochure pages (do-it-yourself and gallery results, no logistics brand work claimed); a corporate video page (generic video agencies, no data for the logistics wording).

**Expand only on evidence** (Search Console, 28-day windows, outside a confirmed Google update): guide 2 waits until the hub has 100 or more impressions from logistics queries at an average position of 20 or better; a sub-sector section (courier or forwarder) becomes a candidate page only at 2 client case studies for that buyer and 30 or more impressions a month for its wording; 50 or more UAE impressions a month on logistics queries goes into the marketlube.ae decision (D48).

### 7.3 Three fixes that need no new URL

1. **zajel.com tells search engines it lives at localhost.** Its robots.txt reads `Host: http://localhost:3000` and `Sitemap: http://localhost:3000/sitemap.xml`, and all 26 URLs in its sitemap are `http://localhost:3000/...` (read at 13:12 and again at 14:30 IST). That hurts ZAJEL's own indexing and is the first thing a logistics buyer's agency would find if they checked our flagship build. It is a site-URL setting in the build; fix it before any logistics page points to zajel.com as proof.
2. **The ZAJEL case study is invisible on Bing for its own brand pair** ("marketlube zajel" shows our home page). IndexNow and a Bing URL submission (already in the IT plan's CW2) fix that. A small title change would also help the courier long tail: `ZAJEL, Dubai courier: portal, app & website` (43) against today's `ZAJEL, Dubai: customs portal, app & website`; the H1 already says "for a Dubai courier". A Calicut firm's 660-word project page titled "Website design and development of a logistics company in Dubai, UAE" ranks #9 for "logistics company website development uae", which is what a case study page can do on its own.
3. **No credit link on zajel.com:** its home page never mentions Marketlube. A footer credit linking the case study (part of ask 12) would be the vertical's most relevant link.

---

## 8. Not verified, and every assumption

- **Google's results were not read** for any search or market. Every ranking here is Bing's (through DuckDuckGo) or a US index (WebSearch). Bing is about 2% of searches in India and 4% in the UAE (IT plan, StatCounter September 2026). Before the hub's title and H2s are frozen, a signed-out Google read from Dubai and from Kerala of the 8 searches in §6.2's first six rows is needed (Cowork or a results API).
- **Timings in §6.2 and the forecast in §6.3 are assumptions:** positions by month 12, the pooling haircut, US click-through data applied to India and the UAE, and the enquiry rates.
- **Proof is as each page shows it.** Testimonials such as codingclave.com's "Gulf Express Logistics, Dubai" and webnicdigital.com's "International Freight Forwarder" could not be verified; bird.ae's Aramex case study was seen in search snippets only (the page refuses scripts and WebFetch).
- **Countries are as each page states them** (address, phone, licence text), not checked against registries.
- **Specificity (0 to 3) is a manual judgement** from a count of logistics terms and a read of the page.
- **39 ranking pages could not be read in full** (34 refused or failed: HTTP 403, 202, 307, 429, timeouts; 5 render only with JavaScript); they are classified from title and URL and marked in `serp.csv`.
- **The academic share of "logistics marketing"** in India is unknown; Discover's "marketing and logistics" (100 to 1K) and "marketing logistics ppt" suggest students search nearby wordings.
- **Whether `/case-studies/zajel` is indexed on Google** is unknown; Search Console's URL Inspection answers it.
- **The parallel step's 17 reads** were made by another process sharing this folder; they are labelled as such and agree with this run's reads where the two overlap (§4).

---

## 9. Files

All in `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/logistics-plan/`.

- `serp.csv`: 670 rows (the first run's 329 kept as written, 341 added). Columns: query_id, query, region, source, checked_ist, position, url, domain, country_as_stated, page_type, serp_title, page_title, h1, words, logistics_terms, logistics_specificity_0_3, template_test, named_logistics_proof, figures_on_page, prices_on_page, schema_types, faq_schema_questions, fetch_status, note, page_id. Query ids: 1 to 37 first run, 40 to 53 this run, D1 to D17 the parallel step, W1 to W4 this run's WebSearch lists.
- `data/`: `queries-3.csv`, `ddg-results-3.csv`, `serp-3.json`, `urls-3.tsv`, `pages-signals-3.csv` and `.json`, `classify-3.tsv`, `overlap-3.tsv`, `serp-stats.json`, `new-pages-evidence.txt`, `serp-v1-backup.csv` (the first run's file, untouched copy); the first run's files kept as they were.
- `raw-ddg/40-*.html` to `53-*.html`; `pages/p301.html` to `p382.html`; `siblings/s-` and `h-` files for 10 new pages; `raw/zajel-sitemap-recheck.xml` (14:30 IST).
- `tools/`: `new_urls.py`, `build_csv_v2.py`, `serp_stats.py`, `snip.py` (new); the first run's `fetch_ddg.py`, `parse_ddg.py`, `fetch_pages.py`, `analyze.py`, `overlap.py` reused unchanged.
- `clusters.csv`, `cluster-summary.csv` and `data/cluster-tables.md` belong to another step and were not touched.
