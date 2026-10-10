# Critique: proof, compliance and build feasibility of the logistics plan (push 26)

**Reviewed 9 Oct 2026, 15:50 to 16:30 IST.** Read: `plan.md` in full; `buyers.md`, `demand.md`, `fit.md`, `serp.md` where the plan's printed facts come from; `buyers-raw/site-features.csv`, `buyers-raw/buyer-serp.csv`, `buyers-raw/mof-243.txt`, `buyers-raw/logixboard-fw-2024.txt`, `raw/suggest/`; the Keyword Planner run (`docs/research/keyword-planner/2026-10-09-logistics/`: README, `volumes-logistics.csv`, both Discover exports); CONSENT-REGISTER, SEO-PRACTICES, SEO-KEYWORDS §0, CONTENT-AUTHORING, TASKS; the ZAJEL, Drillshore and Clarix entries in `case-studies.ts`; Tagus Global in `brand-studies.ts`; `gates.ts`, `types.ts`, the industry route and its helpers, `app/layout.tsx`, `Footer.tsx`; push 25 at 3167d66 (`git diff redesign/midnight...content/it-services`, `prices.ts`, `price.ts`, `it-lint.mjs`, `services.ts`, IT1); the IT plan §2b, §5, §10; the SpiderWorks plan §2.3 (push 24b). Nothing in the repo was edited.

**Web requests (one each unless stated, minutes apart):** aircargoweek.com (the Freightos article), the FreightWaves PDF (a HEAD request), zajel.com's home page, marketlube.in/blog/uae-e-invoicing, icp.gov.ae (AEO), mediaoffice.ae (Green Corridor, read twice: once for the figures, once for the ports), dubai.ae (eSupply), and one web search on Decision 243. No mailto, tel, sms or WhatsApp link was requested.

## Verdict

The plan is sized to the demand (one page and one post for a vertical that measures 10 to 100 a month per phrase), says plainly what search can bring (about 3 to 4 enquiries in year one), keeps every UAE-named intent off marketlube.in, and labels Bing as Bing. Most ZAJEL lines match the case study word for word. Five things must change before anyone builds from it:

1. **C23's airway bill error is live today and the plan parks the fix in a release that ships around 9 November** (finding 1).
2. **The capsule, a template line, the two IT-page FAQs and LG1's disclosure turn one Dubai courier into a practice serving forwarders, cargo firms, India and Kerala** (findings 2 and 3).
3. **Push 24b's "held-out pages off site-wide lists" (D53k) rewrites the home grid, the /industries mosaic and the credits that push 26 also rewrites**, and the plan says only `seo-lint.mjs` and `services.ts` overlap (finding 4).
4. **Printed figures that don't match their sources:** "53 of 99" is 53 of 89; "all ten ... lane pages" includes two guides; "each take years" has no source for NAFL or IATA; the Green Corridor's declaration figures are for the Oman and Hatta route, not the east-coast ports the sentence folds in; "mostly of US shippers" isn't in the survey (findings 5, 7, 9).
5. **The page says "We handle ZAJEL's SEO" while zajel.com still declares `http://localhost:3000` as its canonical** (read 15:57 IST today), which the plan's own §1 item 8 says blocks any SEO line about zajel.com (finding 6).

---

## Findings (most severe first)

### 1. C23's airway bill error is live now, and the plan fixes it a month from now (High: compliance, sequencing)

- **Section:** §1 item 9; §4.5 (C23 row); §9.3; §10.1; §10.4 (C23); §10.10 (C23 check).
- **Problem:** The plan bundles the correction into push 26, which deploys "the week of 9 Nov at the latest". The wrong line is already public, in a compliance post whose first deadline (large businesses appoint a provider by 30 Oct 2026) falls before push 26 ships, and the readers it now targets (forwarders and couriers) are exactly the ones the wrong wording misleads.
- **Evidence:** `curl https://marketlube.in/blog/uae-e-invoicing` at 16:03 IST, 9 Oct: HTTP 200, `index, follow`, and the line "international air cargo under an airway bill, for 24 months". The post's `date` is 2026-10-07. Decision 243, Article 4(1)(d) (`buyers-raw/mof-243.txt`, lines 103 to 105): "International transportation services in respect of goods, provided by an Airline, where an Airway Bill is issued for such services, provided that this exclusion shall apply only for a period of twenty-four (24) months from the date on which the Electronic Invoicing System becomes effective." Article 1: "Airway Bill: An electronic document issued by an Airline". Push 25 already edits this file (its category becomes `software-erp-and-apps`, `git diff redesign/midnight...content/it-services`), and the IT plan's next push (§10.1, "C23 and C24 refreshes") touches it again: three releases, one file.
- **Fix:** Take C23 out of push 26 (§4.5, §9.3, §10.1, §10.4, §10.10, the §9.5 row). Ask push 25's reviewer to fold the correction into push 25 (same file, already in review); if push 25 won't be live before 18 Oct, ship it alone through `deploy-git.sh`. Replace `international air cargo under an airway bill, for 24 months;` with: `international transport of goods by an airline, where the airline issues an airway bill for it, for 24 months from the date the e-invoicing system becomes effective;` and add one sentence after the list: `The Decision defines an airway bill as "an electronic document issued by an Airline" and doesn't mention forwarders' house air waybills, so a forwarder should ask its tax adviser whether its own invoices fall under this exclusion.` Front matter `updated: "<deploy date>"`; changelog: `- <deploy date>: Corrected the air cargo exclusion to Decision 243's wording: Article 4(1)(d) excludes international transport of goods "provided by an Airline, where an Airway Bill is issued for such services", for 24 months from the date the system becomes effective.` (See finding 8 for why the plan's own parenthetical goes.)

### 2. The capsule and four other lines stretch one courier into a forwarder, cargo, India and Kerala practice (High: honesty)

- **Section:** §10.3 `summary` (plan.md:600), `short` (:591), the template lead the plan quotes "for the record" (:806), `buyerSections.label` and `h2` (:700 to :701), the websites section (:636), the new-business section (:688); §10.5 LG1's disclosure line (:875).
- **Problem:** Read alone, these lines claim clients we don't have. The capsule is the part search and AI engines quote and `short` rides into `llms.txt`, so they matter more than the honest "not yet" lines further down.
  - Capsule: "Marketlube is a logistics marketing agency and growth partner ... that builds websites, customer portals, apps, search, creative and campaigns for couriers, freight forwarders and cargo companies in the UAE, the wider Gulf and India." We have one logistics client, a UAE courier; no forwarder, cargo firm, Indian or Kerala logistics client; no logistics campaign.
  - Template (`src/app/industries/[slug]/page.tsx:197`), with the plan's `BRAND_MODIFIER`: "Each fix maps to a service we run in-house in Calicut for logistics and courier brands in Kerala, across India and in the GCC."
  - Label "Who we work for" and H2 "Which logistics companies do we work with?" over four blocks, three of which end "We haven't published work for ... yet".
  - "That is logistics lead generation as we run it" (the next paragraph says our published lead campaigns are in other sectors).
  - "As a web design agency for logistics companies, we start there."
  - LG1: "We build websites, portals and campaigns for logistics companies, so we have a stake in this answer".
- **Evidence:** G29a's default ("ZAJEL is the only one"); fit.md §1 item 1; the page's own new-business paragraph ("Our published lead campaigns are in other sectors"); PRACTICES §1.3 ("Nothing invented") and §8 (the first 100 words are what AI engines quote).
- **Fix (exact):**
  - `summary`: "Marketlube, a growth partner founded in Calicut, Kerala, in 2022, works as a logistics marketing agency for couriers, freight forwarders and cargo companies in the UAE, the wider Gulf and India, building websites, customer portals, apps, search, creative and campaigns. Our logistics client so far is ZAJEL, a Dubai courier since 2008: we designed the portal its clients use for customs documents with Dubai Customs and the ZAJEL app, supporting both builds, and designed and built its new website at zajel.com, as our team reports the work. We work UAE hours from Calicut, 90 minutes ahead of Dubai, and have no office in the UAE."
  - `short`: "Websites, portals, apps and marketing for logistics companies, from the team behind ZAJEL's portal, app and site."
  - Template: add `solutionsLead?: string` to `Industry` (`types.ts` is already in push 26's list) and render it when set; logistics: "Each fix maps to a service we run in-house in Calicut; for logistics, our published work so far is ZAJEL's portal, app, website and film." Optional, same field pattern: `playbookLead` "How we'd run a logistics engagement, from the first brief to quote requests you can trace back to a campaign." (the template's "revenue you can trace back to a campaign" implies a logistics result).
  - `buyerSections.label`: "Who it's for"; `h2`: "What does each kind of logistics business need?" (re-run `plan-tools/h2check.py`).
  - New-business, last sentence of paragraph 1: "That is how we'd run logistics lead generation, with every request traced to the campaign that brought it."
  - Websites, paragraph 1, second and third sentences: "That is where we start as a web design agency for logistics companies, and it is how we built ZAJEL's new site, our logistics site so far: AWB tracking is the first thing on the home screen, every service from same-day delivery to customs clearance and sea freight has a page of its own, and a bar along the bottom of a phone keeps rates, tracking, sending, business and branches one tap away." (the link text "ZAJEL's new site" still occurs).
  - LG1 disclosure: "We sell websites, portals and campaigns to logistics companies, and our logistics client so far is ZAJEL, a Dubai courier, so we have a stake in this answer; every outside figure is linked and dated."
  - §10.10 copy sweep, add: "every sentence that names forwarders, cargo firms, 3PLs, India or Kerala as customers either says 'not yet' or describes what we would do".

### 3. The two IT-page FAQs answer "Yes" for firms we haven't served and widen the portal's scope (Medium-High: proof)

- **Section:** §10.4 (plan.md:816 and :830); §4.5.
- **Problem:** App FAQ: "Yes, for logistics and courier firms: a customer app for booking and tracking, a rider or driver app on the same back end, and the admin dashboard behind both." No rider app or dashboard for a logistics firm is published; ZAJEL's app is a customer app whose interface we designed and whose build we supported. Software FAQ: "Yes, for logistics and freight firms: customer portals where accounts book, upload documents and follow shipments ... The Dubai Customs portal we designed for ZAJEL is one." The case study's portal is where clients "register, sign in and handle their customs documents in one place" (`case-studies.ts:5529`): nothing about booking or following shipments, so "is one" claims features we never published, and "The Dubai Customs portal" can read as Dubai Customs' own system.
- **Evidence:** ZAJEL case study, portal and app chapters; push 25's own careful wording on the software page: "We designed the customs portal ZAJEL's clients use with Dubai Customs and supported its development" (`services.ts:1068` at 3167d66).
- **Fix (exact):**
  - App answer: "We do. For a courier or logistics firm that usually means a customer app for booking and tracking, a rider or driver app on the same back end, and an admin dashboard behind both. Our logistics app work so far is the ZAJEL app: we designed its interface and supported its development. Our app cost guide prices a delivery app with a driver app and live tracking from our own effort model." Links: `{ text: "a courier or logistics firm", href: "/industries/logistics" }`, `{ text: "Our app cost guide", href: "/blog/app-development-cost-india" }`.
  - Software answer: "We do. For logistics and freight firms that usually means customer portals where accounts book, upload documents and follow shipments, and internal tools for quotes, rates and dispatch, connected to the systems you already run where they offer an API. Our logistics software work so far is ZAJEL's: we designed the portal its clients use for customs documents with Dubai Customs and supported its development. We scope each connection in writing before we quote." (link text "logistics and freight firms" still occurs).

### 4. Push 24b's D53k rewrites the same lists; the plan's mosaic, home-grid filter and credits guard collide with it (High: feasibility)

- **Section:** §6.1 D69 and D73; §9.1; §9.2; §9.3; §10.1 (`IndustriesProof.tsx`, `src/app/industries/page.tsx`, `gates.ts`, the three credits files); §10.2 (mosaic, `HELD_INDUSTRIES`); §10.10 ("the menus list 13 industries").
- **Problem:** §9.2 says push 24b and push 26 overlap only in `scripts/seo-lint.mjs` and `services.ts`, and lets either merge first. Push 24b-2 (default yes, D53k) filters "the home grids (... the industries tiles with `industryIndexable`); the `/industries` and `/services` hubs and their ItemList JSON-LD", makes held-out links plain text in `CaseCredits.tsx` and the Tagus brand study, and edits `industry-meta.ts` and `Header.tsx`; its check expects "the `/industries` ItemList holds 8 items". After 24b-2: the home grid shows indexable industries only (8 today), so D73's "keeps its 12 tiles ... a 13th tile breaks the home grid" no longer describes the grid, and the plan's `.filter((i) => ORDER.includes(i.slug))` fights 24b's filter; the four colour-block tiles the new mosaic is arranged around (healthcare, jewellery, fashion, beauty) are exactly the four held industries, so the plan's 13-tile `LAYOUT` lays out tiles that won't render; `HELD_INDUSTRIES` plus a credits guard in three components duplicates 24b-2's one rule ("a held-out page is never linked from a site-wide list"). Separately, push 25 overlaps about 15 of push 26's files (`types.ts`, `gates.ts`, `reading.ts`, `project-meta.ts`, `IndustryCases.tsx`, `uae-e-invoicing.md`, `seo-lint.mjs`, `validate-posts.mjs`, `routes.json` and six docs), not the four §9.2 names. And D69's "no" path ("off the sitemaps, menus and llms.txt") isn't what the code does: `app/layout.tsx:95` passes every industry to the header menus unfiltered; only `Footer.tsx:154` filters with `industryIndexable`.
- **Evidence:** SpiderWorks plan §2.3, 24b-2 (`docs/research/spiderworks-2026-10-08/actions/plan.md`, lines 306 to 312); TASKS N29 and D53k (lines 63, 318); the IT plan §10.1 ("Push 24b ... after push 25's cut 1"; its own next push "after 24b's first cut (both touch `scripts/seo-lint.mjs`)"); no 24b branch exists on 9 Oct (`git branch -a`).
- **Fix:** Order push 26 after 24b's first cut, as the IT plan orders its own next push, and say so in §9.1 and TASKS N29. Rewrite three §10.2 items against 24b-2: (a) home grid: drop the `ORDER` filter; D73 becomes "the home grid shows the indexable industries (24b-2); logistics joins it [or: is excluded by slug, with the reason]"; (b) `/industries`: lay out the indexable set (8 today, 9 with logistics) and re-measure spans at 1024 and 1440, instead of the 13-tile `LAYOUT`; keep K27 for that; (c) feed `HELD_INDUSTRIES` into 24b-2's gate-aware list filter (one helper) rather than adding a second guard to `CaseCredits.tsx`, `BrandCredits.tsx` and `AiVideoTile.tsx`, and filter the header's industries the same way so D69's "no" really removes the page from the menus. Add to §9.3: `IndustriesProof.tsx`, `src/app/industries/page.tsx`, `industry-meta.ts`, `CaseCredits.tsx`, `BrandCredits.tsx`, `brand-studies.ts`, `Header.tsx`, `Footer.tsx`, `app/layout.tsx` (all also edited by 24b-2). Start the docs-only commit (§9.5 row 1) now; it doesn't need push 25. If the founder wants logistics before 24b, write the inheritance into N29 instead.

### 5. Two printed Bing figures don't match the saved reads (Medium-High: accuracy)

- **Section:** §10.3 SEO section (plan.md:666), challenge 1 (:604), the cargo block (:735); §4.2 "Facts only it has"; LG1 H2 1.
- **Problem and evidence:** "53 of 99 places on nine generic searches": in `buyers-raw/buyer-serp.csv` the nine generic searches (B01 to B03, B05 to B10) have 89 places (B09 returned 9), 53 of them directories and lists; 99 is the ten English searches' total, the lane search B04 included (0 directories). "All ten places were cargo companies' own lane pages" (B04): all ten are on cargo companies' own sites, but two are guide posts ("UAE to India Cargo Shipping: Complete Guide 2026" on abccargo.ae; "Dubai to India Cargo Services: Complete Shipping Guide" on blog.altajcargo.com).
- **Fix (exact):** SEO paragraph: "held 53 of 89 places on nine generic searches like “freight forwarder in dubai”". Challenge 1: "all ten places were cargo companies' own pages, eight of them lane pages and two guides on their blogs; for “logistics company in dubai”, nine were directories and lists." Cargo block: "all ten places were cargo companies' own pages (eight lane pages, two guides), one with its rate per kilo in the title". The same in §4.2 ("generic searches 53 of 89 directory places") and LG1's H2 1 table. Save the recount script in `plan-tools/` beside the CSV.

### 6. "We handle ZAJEL's SEO" while zajel.com declares localhost (Medium-High: proof)

- **Section:** §10.3 SEO section, paragraph 2 (plan.md:667); §4.2; §10.0.
- **Problem:** The plan's own §1 item 8 says the zajel.com bug "blocks ... any SEO line about zajel.com", and §10.0 says "still localhost? then nothing on the page calls it built for search". The SEO section still ends "We handle ZAJEL's SEO; its new site has only just gone live, so we claim no rankings for it yet." A forwarder's marketing lead who opens zajel.com's source after reading that sentence finds a site we built that tells Google it lives on localhost. "Only just gone live" will also be a month stale by deploy day.
- **Evidence:** `curl https://zajel.com/` at 15:57 IST, 9 Oct: `<link rel="canonical" href="http://localhost:3000"/>`, `og:url` `http://localhost:3000`, JSON-LD `@id`s on `localhost:3000`.
- **Fix:** In `logistics.ts`, add `const ZAJEL_SITE_FIXED = false; // O1: zajel.com's canonical, robots.txt and sitemap read on <date>` and end paragraph 2 at "...where your lanes are Arabic-speaking." while it is false. When O1 is live and re-read, set it true and append: "We handle ZAJEL's SEO on the site we built; we'll publish its search results here, with dates, once there are some to show." Add to §10.10: "zajel.com still serves localhost on deploy day: ZAJEL_SITE_FIXED stays false". Note in G29g that the case study's own SEO chapter carries the same sentence today.

### 7. Three customs and procurement facts are wider than their sources, or undated (Medium: compliance)

- **Section:** §10.3 challenge 4 (plan.md:619), freight block (:721), brand section (:675).
- **Problem and evidence:**
  - (a) "NAFL membership, IATA cargo accreditation and the UAE's Authorised Economic Operator status each take years and paperwork". Only AEO has a duration in our sources. ICP (page last updated 22 Oct 2025, read 9 Oct): "Compliance with the required level of laws, regulations, and procedures for a period of no less than three (3) years." For NAFL, buyers.md §2.3 has a UAE licence, Chamber membership and AED 300,000 paid-up capital; for IATA, 26 listed requirements including DGR certificates: no years for either. The AEO line prints no date.
  - (b) "Dubai Customs' Green Corridor, which moved cargo landed at Omani and east-coast ports overland". The release (Dubai Media Office, 17 May 2026, read twice on 9 Oct) defines the corridor as "redirecting global shipments arriving through Oman and transporting them overland to Dubai via the Hatta Border Crossing", and gives the figures for it: "Customs declarations processed through the corridor rose from 12,000 in March 2026 to nearly 100,000 in April 2026." Fujairah and Khorfakkan appear separately, as facilitation measures that "also covered shipments to Jebel Ali Port and the Jebel Ali Free Zone via the ports of Fujairah and Khorfakkan". The sentence folds both into the corridor that the figures belong to. The figures themselves match.
  - (c) "Dubai's eSupply portal registers suppliers for government tenders with a trade licence and compliance documents" has no link and no date. It matches dubai.ae (page last modified 23 Oct 2025, read 9 Oct): registration involves "submitting company details, trade licenses, and compliance documents"; the portal shows tenders from "about 40 major Dubai Government entities".
- **Fix (exact):**
  - (a) "NAFL membership, IATA cargo accreditation and the UAE's Authorised Economic Operator status each take paperwork, and AEO asks for at least three years of compliance with customs laws and procedures (ICP, read <build day>)."
  - (b) "Dubai Customs' Green Corridor, which moved shipments arriving through Oman overland to Dubai via the Hatta crossing, handled nearly 100,000 declarations in April, up from 12,000 in March, while cargo routed through Fujairah and Khorfakkan got eased procedures too (Dubai Media Office, 17 May 2026)."
  - (c) "...tenders and RFQs ask for a current company profile: Dubai Government entities publish their tenders on eSupply, where suppliers register with company details, trade licences and compliance documents (dubai.ae, read <build day>), and ..." with `{ text: "eSupply", href: "https://www.dubai.ae/government-procurement" }` added to the section's `links`.

### 8. The proposed C23 parenthetical is an unsourced legal reading (Medium: compliance)

- **Section:** §10.4 (plan.md:847).
- **Problem:** "(freight forwarders' and couriers' own invoices are not among the exclusions as written: our reading, not tax advice)" tells forwarders and couriers, in a post they'll now reach from the logistics page, that their invoices are in scope. No Ministry or FTA text addresses forwarders or house air waybills, and "couriers" is too broad: a courier group's own airline can be an "Airline" under Article 1 (certified "to operate Aircrafts for commercial purposes").
- **Evidence:** Decision 243, Articles 1 and 4 (`mof-243.txt`); a web search on 9 Oct for the exclusion and forwarders returned only restatements of Article 4(1)(d) (Baker McKenzie, KPMG, Andersen, Crowe pages), nothing official on forwarders.
- **Fix:** Drop the parenthetical; use the definition-based sentence in finding 1, which states what the Decision says and sends the question to an adviser.

### 9. The two outside surveys lose their scope; one qualifier has no source (Medium-Low: sourcing)

- **Section:** §10.3 challenges 2 and 3 (plan.md:609, :614, :615); §10.5 LG1 sources ("mostly US respondents").
- **Problem and evidence:** "mostly of US shippers" isn't in the FreightWaves and Logixboard paper (`logixboard-fw-2024.txt`: no country stated; 34.97% shippers or importers, 24.59% forwarders, 40.44% "other" screened out), and buyers.md's "respondents mostly US" cites nothing. The PDF link answers 301 to `www.freightwaves.com` (HEAD request, 9 Oct). Freightos (Air Cargo Week, 27 Mar 2018, James Muir, read 9 Oct): Freightos posed as "a rapidly expanding US e-commerce company" asking the top 20 forwarders for air freight quotes; "72 per cent failed to quote" is 13 of the 18 that "did not quote instantly". The page drops "top 20", "air" and "US", and sets a 2018 US air test beside a 2026 UAE check.
- **Fix (exact):** Challenge 2: "In Freightos' 2018 mystery-shopper test, posing as a US e-commerce firm asking the top 20 forwarders for air freight quotes, those that quoted by hand took 57 hours on average, and 72% of those that couldn't quote instantly never quoted." Challenge 3: "In a 2024 survey by FreightWaves, a US freight publisher, and Logixboard, 80% of the shippers who answered called an online tracking portal important when choosing a provider, and 52% had stopped working with one over its tracking and visibility tools; the paper doesn't say where they are based." with `link: { text: "a 2024 survey by FreightWaves", href: "https://www.freightwaves.com/wp-content/uploads/2024/07/25/Logixboard-Changing-the-Freight-Forwarding-Landscape-WP.pdf" }`. LG1 brief: "respondents' countries not stated".

### 10. The Arabic lines promise what D21 still holds back (Medium: proof)

- **Section:** §10.3 `solutions[3]` (plan.md:627), SEO paragraph 2 (:667), FAQ "Do you build Arabic logistics websites?" (:793).
- **Problem:** "add Arabic pages written with a native writer" and an Arabic FAQ that never says we haven't built an Arabic site. TASKS D21 (line 113) is open: "No Arabic copy and no native-review claims". The live web page words this carefully, and the logistics page should match it.
- **Evidence:** `services.ts:625` (live): "Our Arabic work so far is design, such as Tea Today's bilingual identity, so if you need an Arabic version we'll scope the right-to-left layout and a native Arabic writer with you before we quote." CONTENT-AUTHORING §10; PRACTICES §4.
- **Fix (exact):** FAQ answer: "Not yet: our Arabic work so far is design, such as Tea Today's bilingual identity, and ZAJEL's new site is in English today. If your lanes need Arabic, we'll scope the right-to-left layout and a native Arabic writer with you before we quote, on pages of their own, never machine-translated. It matters by lane: of the 41 UAE logistics home pages we checked on 9 Oct 2026, 4 of the 33 firms ranking for English searches on Bing had an Arabic version, and all 10 ranking for two Arabic searches did." SEO paragraph 2: "...keep your directory profiles complete, and, where your lanes are Arabic-speaking, scope Arabic pages with a native writer before we quote." `solutions[3].body`: "...complete directory profiles where directories hold the first page, and Arabic pages scoped with a native writer before we quote, where your lanes need them."

### 11. The page's and LG1's dates aren't derived from the URL budget (Medium: sequencing)

- **Section:** §6.1 D69; §9.1 ("the week of 9 Nov at the latest under a 2-URL budget"); §4.3, §5 and §10.5 (LG1 "the page's week or the next").
- **Problem:** D68 gives IT "first claim on the shared weekly URL budget", and the IT ramp runs 1 to 2 IT posts a week from 6 Nov to 8 Jan under a site-wide budget the IT plan expects at 2 to 4 a week while indexing stays under 70% (IT plan §2b.4). The page is a non-IT money page and LG1 a non-IT post; both queue behind IT. "Week of 9 Nov at the latest" holds only if Google indexes more than the IT ramp uses, and LG1 "the page's week or the next" needs a second free slot the ramp rarely leaves.
- **Fix:** Add a week-by-week table (weeks of 19 Oct to 30 Nov: push 25's three pages, IT1 and the category, IT2 and IT3, the ramp's IT posts, the page, LG1) and make D69 ask for the slot outright: "The logistics page takes one slot in the week of 9 Nov ahead of an IT post (an exception to D68); LG1 takes the next non-IT slot." Then date LG1 with `scripts/reslot-posts.mjs` and print its likely week (late November or December) in TASKS T20 and §9.1. §2.4's forecast (posts at #10 from March) already allows for it.

### 12. The consent register misses surfaces, and the off-site items run ahead of ask 12 (Medium: consent)

- **Section:** §10.7 (ZAJEL row addition); §7 (Clutch portfolio, Dribbble, Behance); §10.2 (`LOOKS.logistics` picture).
- **Problem:** The ZAJEL row lists `/industries/logistics`, the IT FAQs and LG1, but not the other places ZAJEL's work will show once the study carries the logistics slug: the logistics tile on `/industries` (the 30 Sep capture of zajel.com's customs page), the Industries menu preview (its slides read tagged work), and `/work?industry=logistics`. §7 treats ZAJEL's written OK before Dribbble and Behance as "better", not required, and lists a Clutch portfolio item "as published". These put ZAJEL's screens on third-party sites with founder approval only, while fit.md §1.4 notes "DXB Apps shows ZAJEL's logo under 'UAE Government Projects'": a public dispute over who made what is the risk.
- **Fix:** ZAJEL row, add: "`/industries` (the logistics tile: the customs clearance page capture of 30 Sep 2026), the Industries menu preview and `/work?industry=logistics`". §7: Dribbble, Behance and the Clutch portfolio item wait for ask 12's written OK (status `client-written`), each logged on its own register line for off-site use.

### 13. W7's "full 41-site table" and the press pitch name 41 prospects without the house's safeguards (Medium-Low: honesty, business)

- **Section:** §4.4; §5 (W7 row); §7 (trade press).
- **Problem:** The wave-3 brief for W7 checked "about eight UAE courier and freight sites (public pages only, alphabetical, neutral ...)". The plan widens it to all 41 and pitches "What 41 UAE logistics websites show" to the trade press, without restating those safeguards or PRACTICES §2.5's for named firms (public, sourced, dated facts; no verdicts; a method box; an accuracy and legal check). The 41 are also the firms our outreach will write to.
- **Fix:** W7's brief and the pitch print aggregates (as the page does) and name a firm only for a neutral, dated feature, alphabetically, under a method box; or anonymise the table ("Site 1 to Site 41") and keep the named CSV in the research folder. Add PRACTICES §2.5's mention check to W7's brief.

### 14. The founder's four phrases were never measured as typed (Medium-Low: labels)

- **Section:** §1 items 1 and 2; §2.2; K169 and K170 notes (plan.md:991 to :992); the SEO-BLOG-PLAN paragraph (:960); TASKS T20 (:1001).
- **Problem:** None of the four phrases as typed is among the 184 rows of `volumes-logistics.csv` (checked). §2.2's column "Measured" and K170's "no data in any market (9 Oct 2026)" report results for phrases that weren't run. Their closest measured forms ("logistics marketing agency in uae", "logistics company website design in uae", "logistics web design agency in uae", "logistics creative agency") do have no data. "Google rewrites it" rests on autocomplete for "digital marketing for logistics" offering "digital marketing agency for logistics companies" (`suggest/suggest.json`), not on a rewrite of his phrase; and that phrase comes from Discover, not the 184, though §1 item 2 lists it among "28 of the 184". The SEO-BLOG-PLAN and TASKS lines say "the place-free ones are 10 to 100 a month each": 34 of the 70 place-free phrases have no data anywhere, and five India phrases are 100 to 1K.
- **Fix:** Rename §2.2's column "Closest measured form". §1 item 1: "None of his four phrases was measured as typed; their closest measured forms, and all 86 Dubai- or UAE-named phrases, show no data in any of six markets." Replace "as Google rewrites it" with "Google's autocomplete offers it for 'digital marketing for logistics' (gl=ae and gl=in, 9 Oct; Discover: 10 to 100 in India and the UAE)". K170: "not measured as typed; its closest forms have no data". SEO-BLOG-PLAN and T20: "36 of 70 place-free phrases have data somewhere, mostly 10 to 100; India has five at 100 to 1K".

### 15. Nothing asks the founder to waive PRACTICES §2.3's three proof points (Low-Medium: governance)

- **Section:** §4.2 gate status ("3 proof points (2 distinct subjects: the honest gap, recorded)"); §6.1.
- **Problem:** PRACTICES §2.3 justifies a new page only with "≥3 real proof points recorded in the content files"; the IT plan's rule since push 25 counts distinct subjects. The page launches with two (one if D71 is no). D69 waives the pace rule and D70 the title rule; this gap is only "recorded".
- **Fix:** Fold it into D72's question: "Launch below §2.3's three proof subjects (ZAJEL, and Tagus Global if D71), with D72's day-90 exit?", and write the exception into PRACTICES §2.3 beside D70's, with its date.

### 16. The quote-form FAQ doesn't qualify for FAQ markup (Low: rules)

- **Section:** §10.3 FAQs (plan.md:787 to :789); §4.2 Schema; §10.10 ("FAQPage with exactly two questions").
- **Problem:** CONTENT-AUTHORING §7: set `informational` "only on answers that give a range, a timeline, a regulation or a neutral comparison". A checklist of quote fields is none of these; untagged, only the timelines FAQ stays tagged, and "Markup appears only when at least two tagged items remain", so the live check would fail.
- **Fix:** Untag the quote-form FAQ and add one informational FAQ that carries a regulation with its source and date, for example "What does UAE AEO status require?": at least three years of compliance with customs laws and procedures, records and internal controls, and financial solvency shown by paying duties and taxes on time; more than 133 accredited UAE companies at the end of Q1 2025 (ICP, page updated 22 Oct 2025, read <build day>). That also gives finding 7(a)'s fact a dated home.

### 17. Clarix is named as if it were a college (Low: proof)

- **Section:** §10.3 new-business section, paragraph 2 and its link text "Clarix Education's admissions" (plan.md:689, :693).
- **Evidence:** Clarix's case study tagline: "360-degree support for a Kerala college-guidance brand" (`case-studies.ts:1110`); CONSENT-REGISTER E10: "never a college's own marketing".
- **Fix:** "...from Clarix Education's lead-form campaigns to Drillshore Academy's placement drives", link text "Clarix Education's lead-form campaigns".

### 18. Drillshore, in a transport block, reads as transport hiring proof (Low: proof)

- **Section:** §10.3 warehousing and transport block (plan.md:748); §6.2 G29i.
- **Evidence:** The fact is published ("hiring for roles from rig jobs and safety officers to electricians, drivers and office staff", `case-studies.ts:2623`), but the drives fill jobs for other employers, mostly in Abu Dhabi oil and gas, not for a haulier.
- **Fix:** "...and we run the Meta lead forms behind the placement drives of Drillshore Academy, a Kochi training institute, which hire drivers among other roles." For G29i: any driver figure is labelled as a training institute's placement drive, never as a transport company's hiring result.

### 19. The Clutch industry focus needs a ceiling (Low: honesty, off-site)

- **Section:** §7 (Clutch row).
- **Problem:** "add 'Logistics & Transportation' to the industry focus" sets no share; Clutch shows focus as a share of the client base.
- **Fix:** "...at a share no larger than ZAJEL's place in our client list (one logistics client)".

### 20. Effort is optimistic (Low: feasibility)

- **Section:** §9.5.
- **Problem:** 4.75 to 5 days leaves out the 24b-2 re-spec (finding 4, about 0.5 day), the build-day re-reads (§10.0 lists ten sources; LG1 adds about twelve more and the twelve Bing searches, at the house's request spacing) and copy changes from the founder's answers (D70, D71).
- **Fix:** Book 5.5 to 6 working days, and split the release: cut A (page, FAQs, plumbing, registers), cut B (LG1, dated by the budget in finding 11).

### 21. Small items (Low)

- `data-lint-question-sections` is said to be read by "the overlap check", but no lint in §10.6 reads it: add it to the overlap selector or drop the comment.
- LG1 H2 2: "WCA, JCtrans, GLA badges on 9 of 41 home pages"; `site-features.csv` gives 7 (agslog, zmcexpress, saglogistic, reliancefreightsystems, clarionshipping, ofsae, ttl-co). Print 7, or recount with a stated method.
- Benchmark `t("web-site")`, "from signed scope to a new logistics website, live": the price is for "a custom-designed business website, up to 8 pages", and the page's own FAQ says lanes, Arabic and connections add time. Label: "from signed scope to a business website (up to 8 pages), live".
- Cost FAQ: build the at-cost sentence from `AT_COST` in `prices.ts` (it also lists app fees, message fees and licences), so the list has one source.

---

## Could not verify

- Google's results for any logistics search (neither the plan nor this review read them; R1 to R5 stand).
- DataReportal's "Digital 2026: the UAE" publication date (5 Nov 2025) and its 10.0 million LinkedIn figure; Khaleej Times and The National of 8 Sep 2026; EZDubai and Euromonitor (AED 42.2 billion, 15.7%); NAFL's and IATA's requirement pages; FLOW, Global Logistics Forum and Breakbulk dates. All are LG1, LG2 or §7 inputs, re-read on the writing day per the plan.
- zajel.com's robots.txt and sitemap today (only the home page's canonical, `og:url` and JSON-LD were read).
- When push 24b will be cut, and what push 25's review will change.
- Whether Clutch's industry focus uses fixed steps.
- §2.4's buyer shares (demand.md §7.4) were not re-derived; the bands and counts behind them were.
- ZAJEL's scope beyond what the case study and the register publish (founder-reported; ZAJEL's written approval is not on file).

## Checked and holding

- Planner headline table (all six locations), the five India phrases at 100 to 1K, the 86 Dubai- or UAE-named, 12 Kerala-named and 12 India-named phrases with no data, and every band and bid the page and the tracker rows print (`volumes-logistics.csv`, both Discover exports).
- The 41-site counts the page prints: 38 phone, 31 WhatsApp, 26 tracking, 20 lane links, 12 Arabic, 32 quote, 3 instant, 6 logins, 13 any credential, AEO none, 4 of 33 and 10 of 10 for Arabic.
- Bing: B05 nine directories; Dubai Customs at #1 and #3 for B12; 15 of 20 company pages on the Arabic searches; the lane suggestions with "price per kg".
- FreightWaves' 80%, 52% and 3.82; Freightos' 57 hours and 72% (Air Cargo Week, 27 Mar 2018); Decision 243, Article 4(1)(d); ICP's three years; the Green Corridor figures; eSupply's registration documents.
- ZAJEL: portal and app "designed, development supported", website "designed and built", the film, 60,965 reviews at 4.3 as ZAJEL's dated count, no identity claim, no preview address anywhere in the plan or the files it would commit. Tagus Global's description and mockup labels; Drillshore's drivers. Panashi is kept off.
- Code: every helper `QuestionSections` imports exists; the three `Record<IndustrySlug, …>` maps are all covered; `fromLine`, `getPrice().timeline` and `TAX_LINE` exist in push 25; the price lint only matches "from" figures, so the "around ₹60,000" and retainer lines pass and match `company.ts`; IDs D69 to D73, G29, N37 to N40, K154 to K170, P04 and P05 and LG1 and LG2 are free.
