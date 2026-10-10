# Logistics plan (T20): SEO critique

**Written 9 Oct 2026, about 16:00 to 17:00 IST. Research only:** nothing in the repo, its worktrees, the live site or any account was changed, and `plan.md` was not edited. Everything new is in this folder: `critique-seo.md`, `critique-tools/` and `critique-raw/`.

**Read:** `plan.md` (all 1,063 lines); `demand.md`, `serp.md`, `serp.csv`, `buyers.md`, `buyers-raw/buyer-serp.csv`, `fit.md`, `data/forecast-rows.csv`, `data/forecast-year1.txt`; the Keyword Planner run of 9 Oct (README, `volumes-logistics.csv`, and the raw UTF-16 exports re-parsed by `critique-tools/rawread.py` for the change flags); the IT run's `volumes-708.csv`; the IT plan (§2b, §3.2 to §3.4, §5.12, §5.13, §12.2, §17.4); the Cowork Google read of 26 IT searches (`docs/research/it-services-2026-10-09/google-serp-2026-10-09/`, 9 Oct); `content-wave-3-plan.md` (W7); SEO-KEYWORDS (§0, §1.1, §1.4, §1.4a, §1.5, §2 to §4), SEO-PRACTICES, CONTENT-AUTHORING (§1 to §7), CONSENT-REGISTER (ZAJEL, §5, §7), TASKS (D21, O1, O7, K10, T20); `src/app/industries/[slug]/page.tsx`, `src/content/industries/part-2.ts`, `src/lib/gates.ts`, `scripts/seo-lint.mjs` (overlap and h2-family blocks), `src/content/blog/uae-e-invoicing.md`; `buyers-raw/mof-243.txt`.

**New web requests (7):** four DuckDuckGo html reads with the SERP step's own script (`tools/fetch_ddg.py`), 16:07:32 to 16:07:51 IST, 6 to 7 seconds apart, all HTTP 200, no block (`critique-raw/ddg/`); three GETs of live marketlube.in industry pages, 3 seconds apart, for the template test (`critique-raw/ind-*.html`). Google was not read (no browser automation; Google's result pages are not fetched by script).

**Labels:** "(assumption)" marks a judgement; every number names its file.

---

## What holds

- **The page set is sized to the demand.** One industry page and one post now, W7 later, no buyer, UAE, city, logo or template pages, and logistics FAQs on the app and software pages instead of industry-by-product pages. That is right for a vertical whose biggest marketing wording is 10 to 100 a month.
- **The title is a sound choice on the evidence we have.** "Digital Marketing Agency for Logistics Companies" (48) is the founder's third phrase as Google rewrites it, it holds the words of "digital marketing for logistics companies" and "logistics marketing agency", and Bing's page 1 for it is agency and directory pages in both regions. R2 is the right check on Google.
- **The page passes the founder's "template with logistics swapped in" test by a wide margin.** With industry nouns masked, the planned copy shares 2.7% of its 8-word sequences with the live education page, 6.1% with construction and interiors and 5.2% with real estate, and every shared sequence is the template's own wrapper (147 words: section heads, leads, CTA). Method and output: `critique-tools/overlap.py`, `critique-raw/overlap-test.txt`.
- **Proof is handled honestly:** ZAJEL's scope "as our team reports", its counts labelled as ZAJEL's with dates, Tagus as mockups, Drillshore never a logistics client, Panashi kept off, no preview address, D72's day-90 exit.

## The answers in brief

1. **Demand is smaller than the plan's own numbers say.** The UAE's 10 to 100 rows sit at the floor (14 of 28 show a month with no searches). Counted once per pool, the page's buyer searches are about 150 to 490 a month in India and about 100 to 330 in the UAE (plan: 250 to 800 and 165 to 540). Finding 3.
2. **What it can bring from search: about 1 to 2 enquiries in the first 12 months (range about 0.5 to 6), from India, and most likely no client from search in year one.** The plan says 3 to 4. The page is still worth building, for the plan's own reasons: outreach needs a landing page, a logistics client buys a bundle, and the field's proof is thin.
3. **Ranking in 3 to 6 months:** in India, possible for the title wording and its close variants if the page is indexed in November and the site starts ranking for its own Kerala searches; not likely by month 3. In the UAE, unknown and unlikely. The founder's two UAE-named phrases: no, by design. His website phrase: no owner page will rank for it in that window (W7 waits on zajel.com). Finding 4.
4. **The plan's UAE conclusion has no UAE evidence behind it.** The "Arabia" reads were placed in India by the connection: the same method returns Coimbatore couriers for "courier service". "marketlube.ae is not needed for logistics" must come out. Findings 1 and 2.
5. **Cannibalisation:** the page's website section answers W7's own question, the page's new-business section answers LG1's, and the forecast gives W7's and LG1's wordings to the page. Findings 3, 5 and 6.
6. **Doorway risk is low** for the page and the posts; the only doorway-shaped item is the future `.ae` twin (finding 17), and the wrapper prints a Kerala claim the page can't back (finding 8).

---

## Findings (most severe first)

### 1. The UAE conclusion rests on reads that were located in India, not the UAE (critical)

**Plan section:** §1 item 6; §3.1 row 1 and the UAE parts of "What almost nobody has"; §3.2; §3.3 row 4; §2.4's UAE and Gulf rows; sources serp.md §5 and demand.md §8.

**Problem:** The plan concludes that logistics differs from IT "in our favour", that "a marketlube.in page can compete for the UAE's logistics searches without a UAE office" and that "marketlube.ae is not needed for logistics". All of it rests on DuckDuckGo html reads with `kl=xa-en` ("Arabia, English") made from an Indian connection. For searches that don't name a place, those reads are placed by the connection, so they show what a searcher in South India sees with an Arabia hint, not what a UAE searcher sees.

**Evidence:**
- **Control reads, same script and settings, 9 Oct 16:07 IST, `kl=xa-en`** (`critique-raw/ddg/control-reads.txt`):
  - "courier service": Justdial's Coimbatore list, Delhivery, threebestrated.in (Coimbatore), DataGemba (Coimbatore), DTDC, FedEx India, bdir.in, Shiprocket, IndiaMART, coimbatorelive.com. No UAE result in ten.
  - "freight forwarder": Wikipedia, IndiaMART (Coimbatore), Freightos, UPS, Freightnet, Sarvam Logistics (Coimbatore), Shara Logistics (India), Freightos, FreightCenter, Aakarsh (India). No UAE result.
  - "customs clearance": US CBP, Inbound Logistics, Easyship, Chennai Customs, FedEx, UPS, Justdial (Coimbatore), DHL US, ShipBob, ICEGATE. No UAE result.
- **The plan's own read 50, "logistics website", `kl=xa-en`:** APL, Mahindra Logistics, XPO, FedEx, UPS, CEVA, Allcargo, Ekart, Ryder, SEKO. Three Indian firms, no UAE firm (`serp.csv`).
- **No check of localisation exists in the research.** All 12 buyer reads (B01 to B12) name Dubai, the UAE, Jebel Ali or Sharjah (`buyers-raw/buyer-serp.csv`), so they return UAE firms on any index.
- **What the place-free "Arabia" reads do show is against `.in`:** across 22 place-free `xa-en` reads (220 places), `.in` domains appear three times: a guide (tring.co.in), Ekart's home page and our own home page for "marketlube zajel". No Indian agency page on a `.in` domain appears. The three Indian agencies on the title phrase's read (quadrilite.com, noseberry.com, aqlix.com, `serp.csv` query D13) use `.com` domains and list UAE contacts or a UAE country switcher. fit.md §4.3 already said "every ranking Indian page there is a .com, not a .in"; the plan dropped it.
- **The IT plan's finding stands against it:** "Kerala firms win in Dubai with a UAE entity and address"; "Indian sites with no UAE office rank only where the search says India" (IT plan §3.2).

**Fix:**
- Replace §1 item 6 with: "**The UAE test the IT plan asked for: not answered yet.** Every UAE reading in this plan came through DuckDuckGo from an Indian connection, and for searches without a place in them those reads were placed by the connection, not by the region setting: the same method returned Coimbatore couriers for 'courier service' and Indian logistics firms for 'logistics website'. So we don't know what UAE searchers see for the place-free logistics searches. Until a Google read located in Dubai says otherwise (R1), the forecast counts no UAE or Gulf searches, the page keeps its UAE FAQ and AED prices because outreach needs them, and logistics adds no evidence either way to D42 or D48."
- §3.2: row 3 ("Can a .in page compete?") becomes "unknown: no UAE-located read exists; on the India-placed 'Arabia' reads, the Indian agencies that appear use .com domains and list UAE contacts"; row 4 becomes "unknown; logistics adds no evidence to D42". Row 2's logistics cell gains "(reads placed in India; see §2.5 R1)".
- §3.3 row 4: "Not forecast until R1."
- §3.1 row 1, "What it means": "Bing's results as placed in India; the UAE is unread."
- Remove "marketlube.ae is not needed for logistics" from §1, §3.2 and §4.1, and do not cite logistics in D42 or D48.

### 2. R1 can't be run as written, and its threshold would pass with UAE agencies holding the page (high)

**Plan section:** §2.5 R1 and R5; §8.3 row 1; §10.11 Part 1; §8.1 rows K155, K157, K159; §6.2 G29k.

**Problem:** (a) "Signed out, location Dubai" is not something Cowork can do. (b) "3+ of each top 10 without a UAE address (Indian, US, global, guides)" counts guides and directories, which an agency page doesn't displace, so the test passes with seven UAE agencies on page 1. (c) R5's control names Dubai, so it returns UAE agencies on any index and can't tell a located read from an unlocated one (finding 1). (d) Google's page 1 holds nine organic results, not ten. (e) G29k's default is "not run; the page ships on Bing's evidence", so the title and H2s can freeze with no Google read at all.

**Evidence:** The Cowork Google read of 26 IT searches, 9 Oct (`google-serp-2026-10-09/report.txt` §1, §4): "NOT signed out. The agent could only use the normal Chrome window, signed in"; the location at the foot of every page was "India - Poovangal, Kozhikode, Kerala - From your device"; page 1 held 9 organic results on 25 of 26 searches (8 on one); a map pack on 22 of 26 and an AI Overview on 17 of 26.

**Fix:**
- Replace R1's row with: "**R1 (blocking for any UAE or Gulf number in the forecast; not for the build).** Google located in Dubai: Google Ads' Ad Preview and Diagnosis tool in the Planner account (location 'Dubai, United Arab Emirates', English, mobile), or a results API set to Dubai; record the location each page states. Controls first: 'courier service' and 'freight forwarder'; the read counts only if 7 or more of the 9 organic places on each control are UAE firms or UAE pages, else it is discarded. Then 'digital marketing agency for logistics companies', 'logistics marketing agency' and 'digital marketing for logistics companies'. Per search: map pack (yes or no), AI Overview (yes or no), and each organic place with its type (agency or industry page, guide, directory or list, other), its domain, and whether it shows a UAE address or +971. **Threshold:** 2 or more agency or industry pages of firms with no UAE address on page 1 for at least two of the three searches: the UAE returns to the forecast (beyond page 1 to month 6, #8 after). 0 or 1 on every search: the UAE is an outreach market for logistics on `.in`; the page keeps its UAE FAQ and AED prices, and the read goes to D42 and D48."
- R5 becomes the two place-free controls above.
- §10.11 Part 1: "Google, located". India: Cowork's "not personalised" view from Kozhikode (it worked for the 26 IT reads). Dubai: the Ad Preview method above. (Assumption: the tool shows the organic results for the chosen location; confirm on the first control search.)
- G29k's default changes from "not run" to "the India half (six searches, about 10 minutes) runs before push 26 freezes the title and H2s". The Dubai half stays optional but blocks any UAE number.
- K155, K157 and K159 are read only by the Dubai method or by D41's tracker set to Dubai; until then they are marked "not read".

### 3. The year-one forecast is about twice what the evidence supports (high)

**Plan section:** §1 item 3; §2.4 (both tables and "The likely first 12 months"); §10.9's T20 status; demand.md §7.

**Problem:** Four things push the likely case up. (a) The Gulf outside the UAE is placed at #10, better than the UAE, with no read of Qatar, Saudi Arabia or Oman, Bahrain and Kuwait at all; it supplies 1.1 of the 3.7 enquiries. (b) Volumes are taken at the geometric midpoint (32 a month per 10 to 100 row) where the flags put them near the floor. (c) Close variants, a service we don't sell and other owners' wordings sit in the page's rows. (d) No commercial click-through factor, and "#10", which is page 2 on Google's nine-result page.

**Evidence:**
- (b) In the UAE, 14 of the 28 rows at 10 to 100 show a month with no searches, 10 of them in August 2026 itself: "logistics marketing agency", "seo for logistics companies", "logistics company branding", "logistics company website design", "logistics lead generation", "logistics marketing ideas" among them; "digital marketing for logistics companies" rose from zero year on year (`raw/vol-uae-13_22_41.csv`, the three-month and year-on-year change columns: -100% means none in August 2026, "∞" means none in the month compared). In India, 8 of the 36 rows with data show a zero month. Kerala shows the same 10 to 100 band as all of India on 24 of the 31 phrases India has at 10 to 100, and the IT run of 8 Oct shows the same on 170 of 176 place-free phrases at 10 to 100 (`volumes-708.csv`). For a state with about 3% of India's people, that means the band is acting as a reporting floor at this level (assumption: either Planner floors small sub-national values, or Kerala supplies much of India's searches; neither is national buyer demand).
- (c) In `data/forecast-rows.csv`: "marketing for logistics company" and "... companies", "digital marketing for logistics" and "... companies", "freight forwarding marketing" and "marketing freight forwarding" each counted as two searches (Planner pools singular, plural and reordered forms; the pairing is a judgement, marked assumption); in the post's row, three freight-forwarding strategy wordings and three target-market wordings. "logistics pr agency" counted at 100% (we don't sell PR). "logistics marketing" is in the page's row although §10.7's KEYWORDS row gives it to LG1. Five web wordings ("logistics company website design", "website for logistics company", "transport", "courier" and "cargo website design") are in the page's row although §10.7's SEO-BLOG-PLAN row gives them to W7.
- (d) serp.md §6.3 applied the IT plan's 0.595 factor for commercial searches; demand.md §7 did not. Google's page 1 held 9 organic results on 25 of 26 IT reads (finding 2).

**Recomputed** (`critique-tools`; the plan's own months active, February to October 2027, and the IT plan's 3.5% enquiry rate on page visits; posts unchanged at 47 clicks and 0.6%):

| | India | UAE | Qatar, Saudi Arabia, O+B+K | Year one |
|---|---|---|---|---|
| Page's buyer searches a month, plan (floor / mid) | 250 / 798 | 165 / 539 | 118 / 440 | |
| Same, once per pool, owners fixed (floor / mid) | 152 / 487 | 100 / 328 | 73 / 279 | |
| Plan's likely case | #10 (0.8%) | beyond page 1 (0.2%) | #10 (0.8%) | 99 page clicks, 3.7 enquiries |
| Plan's case with the Gulf treated like the UAE | #10 | beyond page 1 | beyond page 1 | 75 clicks, 2.9 enquiries |
| **Critique's likely case (mid volumes)** | #8 (1.10% × 0.595) | beyond page 1 | beyond page 1 | **40 clicks, 1.7 enquiries** |
| Critique's low case (floor volumes) | #8 | beyond page 1 | beyond page 1 | 12 clicks, 0.5 enquiries |
| Critique's good case (India #3 from February) | #3 (6.0% × 0.595) | beyond page 1 | beyond page 1 | 167 clicks, 6.1 enquiries |

At 1 in 10 to 3 in 10 enquiries becoming clients (the plan's rate), the likely case is 0.2 to 0.5 clients: most likely no client from search in year one, one or two in a good year.

**Fix:**
- §1 item 3, replace the first sentence with: "**What it can bring, plainly: about 1 to 2 enquiries from search in the first 12 months (range about 0.5 to 6), from India, and most likely no client from search in year one.** None is counted from the UAE or the rest of the Gulf until a Google read located there shows a `.in` agency page on page 1 (R1)." Keep the rest of item 3 (the three reasons to build).
- §2.4: rebuild both tables from one row per Planner pool; move "logistics marketing" to LG1's row and the five web wordings to W7's; drop "logistics pr agency"; apply the 0.595 factor to the page; replace "about #10" with "#8, the foot of Google's nine-result page"; Qatar, Saudi Arabia and Oman, Bahrain and Kuwait "beyond page 1" like the UAE.
- §10.9, T20 status: "Likely first year from search: 1 to 2 enquiries, from India."
- demand.md §7.4: add "the 10 to 100 band reads as a floor (14 of 28 UAE rows show a zero month; Kerala mirrors India on 24 of 31)".

### 4. "Top 10 in 3 to 6 months" depends on indexing and a URL slot the plan doesn't secure (high)

**Plan section:** §3.3; §4.0 ("Indexable now?"); §6.1 D69; §9.1 (deploy row); §2.5 S1; §8.3.

**Problem:** The 3 to 6 months start when Google indexes the page. Today Google has indexed about 29% of the site and Bing two URLs, and on 9 Oct marketlube.in was on page 1 for none of 26 of its own home-market IT searches. Under D68's order (IT money pages, then IT posts, then other streams), the logistics page and LG1 queue behind IT posts that run at 1 to 2 a week through 8 January under a weekly budget of max(2, half of the URLs newly indexed). So "the week of 9 Nov at the latest" is not secured, and LG1's "the page's week or the next" even less.

**Evidence:** TASKS O7 (34 of 118 known URLs indexed on 4 Oct), K10 (Bing: 2 pages); the IT Google read's README ("marketlube.in is on page 1 for none of the 26 and in no map pack", one week after the 2 Oct relaunch); IT plan §2b.4 item 2 (D68) and its ramp ("Months 2 to 3 (6 Nov to 8 Jan 2027): 1 to 2 IT posts a week").

**Verdict, phrase by phrase (assumptions; counted from indexing):**

| Search | Owner | In 3 to 6 months | Why |
|---|---|---|---|
| logistics company marketing agency in uae (the founder's) | none on `.in` (rule 4) | No | no data in any market; a Dubai service intent; not targeted on `.in` by design |
| logistics company website designing and development agency in UAE (the founder's) | none on `.in` | No | the same |
| digital marketing service for logisitcs company, as Google rewrites it: "digital marketing agency for logistics companies" (the founder's) | the page's title | India: possible, not likely by month 3; plausible by month 6 if the site's own Kerala pages are ranking by January. UAE: unknown, unlikely | Google unread; the site's Google visibility on 9 Oct; Bing indexes 2 URLs |
| designing and creative agency for logistics company (the founder's) | the brand section | long tail at most | no data; the brand H2 doesn't carry the words (finding 7) |
| logistics marketing agency, digital marketing for logistics companies (India) | the page | as the title row | Bing's India field is Clutch, a 99% template and guides |
| logistics website design | W7 | No | W7 waits on zajel.com's fixes (D14, unanswered since 7 Oct) |
| logistics marketing strategy | LG1 | 6 to 12 months (the plan's own estimate) | posts queue behind IT posts |

**Fix:**
- D69, replace the question and default with: "Ship `/industries/logistics` in push 26 as soon as it is built, held noindex (`HELD_INDUSTRIES`), so it serves FLOW (4 to 5 Nov) and outreach without using a URL slot. It turns indexable in the first budget slot of the week of 9 Nov, ahead of that week's IT posts (an exception to D68's order for this one page), with indexing requested in Search Console and a Bing submission that day. LG1 takes the next free slot after it. **Default: yes.**" (A held page is already unlinked from the service rows and credits: `ServiceWork.tsx` filters by `industryIndexable`, and §10.1 does the same for the credits.)
- S1, add: "and an average position of 30 or better on at least two of the five head wordings: page 1 in India is realistic by month 3 to 6. No head wording better than 50: plan for 6 to 12 months, build nothing new for logistics, and check indexing and internal links first."
- §8.3, add a day-14 row: "not indexed: request again and read URL Inspection; 'Crawled, currently not indexed' at day 28: one more internal link from an indexed page with logistics in its text (the ZAJEL case study's body, not only its credits)".
- The founder's two UAE-named phrases: add them as founder watch rows to SEO-KEYWORDS §4's Dubai and UAE set (read when `.ae` v0 is live), so his ask has a measurement home without breaking rule 4 on `.in`.

### 5. The page's website section answers W7's question; give the page the hire question (medium to high)

**Plan section:** §4.2 (H2 outline); §10.3 `sections[0]` ("websites"); §4.4; §10.7 (the KEYWORDS and SEO-BLOG-PLAN rows).

**Problem:** The page's H2 "What should a logistics website do in its first screen?" and its opening ("Answer what people come to do") are W7's planned outline: "What do people come to a logistics website to do? · What belongs in the first screen?" (`content-wave-3-plan.md`, W7). Both use zajel.com's first screen as the example. When W7 ships, two URLs answer one question. Meanwhile the hire wording the page is meant to own, "logistics web design agency" (10 to 100 in India, Kerala and the UAE), appears only in body text.

**Evidence:** wave 3 plan, W7 outline; plan §10.7 KEYWORDS row ("logistics web design agency (website section)"); Bing for "logistics company website design" (India) and "website design for logistics companies" (both galleries: 99designs, Dribbble, freshdesignweb, Webflow), which is W7's kind of page, not the page's (`serp.md` §2).

**Fix:**
- `sections[0].h2`: "What should you expect from a logistics web design agency?" (58).
- Its first paragraph's first sentence: "A site built around what people come to do: track a shipment, get a price and send one." Keep the ZAJEL sentence, the 41-site paragraph and the price line.
- Its `readNext` label: "Logistics website design: the page-by-page checklist" (W7).
- The forecast moves the five web wordings to W7 (finding 3). W7 keeps "What belongs in the first screen?".

### 6. The new-business section repeats LG1's intent, with no proof behind it (medium)

**Plan section:** §2.3 ("Lead generation deserves a section": "rule failed"); §4.2 H2 outline; §10.3 `sections[4]` ("new-business"); §10.5 LG1 H2s 2, 3 and 6.

**Problem:** The plan's own test failed ("one pool ... a paragraph in the new-business section"), yet the page carries a full H2 section, "How do logistics companies win new business online?". It is LG1's question ("Which channels win a forwarder or courier new accounts?", "How does a courier win its first business accounts?", target "how to market a logistics company"), and the section admits "our published lead campaigns are in other sectors". Two URLs on one intent, the money page with the weaker answer.

**Fix:**
- Delete `sections[4]`. Add this FAQ to `faqs`, after the cost FAQ (a pitch answer, no `informational`):
  - Q: "Do you run lead generation for logistics companies?"
  - A: "Not for a logistics client yet. Our logistics work so far is websites, portals, apps, search, film and creative, and our published lead campaigns are in other sectors, from Clarix Education's admissions to Drillshore Academy's placement drives. For a forwarder or courier we start with the quote path, then Google Ads on quote searches, LinkedIn for the people who buy freight and Click-to-WhatsApp ads for cargo senders, with every request traced to the campaign that brought it."
  - `link`: { text: "Clarix Education's admissions", href: "/case-studies/clarix" }.
- LG1 keeps the channel list, the FreightWaves "winning new business" figure and the 95:5 rule. The page's `readNext` to LG1 moves to the SEO section.
- Update §4.2's outline (four question H2s, seven FAQs) and `plan-tools/h2check.py`'s input. Drillshore stays named twice (this FAQ and the warehousing block), as §10.7's register line says.

### 7. The buyer H2 claims more than we have, and the brand H2 misses its measured words (medium)

**Plan section:** §4.2; §10.3 `buyerSections.h2` and `sections[3].h2` ("brand").

**Problem:** "Which logistics companies do we work with?" heads four blocks, three of which say "We haven't published work for ... yet": the heading implies four kinds of client where we have one. The brand H2 "Where do a company profile, livery and film come in?" is assigned "logistics company branding" (10 to 100 in five markets) and the founder's "designing and creative agency" phrase, but carries neither "branding" nor "creative". The brand paragraph also prints our own Planner data ("'logistics company profile design' shows 10 to 100 searches a month in each of the six markets we measured"), which is a fact for us, not for a logistics buyer.

**Fix:**
- `buyerSections.label`: "Who it's for". `buyerSections.h2`: "How does marketing differ for couriers, forwarders, cargo firms and 3PLs?" (73; run it through `plan-tools/h2check.py`). The lead stays.
- `sections[3].h2`: "What should logistics company branding and creatives cover?" (59).
- In `sections[3].paragraphs[0]`, cut the clause from "and “logistics company profile design” shows" to "(Google Keyword Planner, 12 months to August 2026, read 9 Oct 2026)"; keep the eSupply fact. The Planner fact goes to LG2's brief.

### 8. The template wrapper prints a Kerala claim the page can't back; make the doorway test a lint (medium)

**Plan section:** §10.3, the closing paragraph ("What the template wraps around it"); §10.2; §10.6.

**Problem:** `page.tsx` prints, for every industry, the eyebrow "Logistics marketing · Kerala & the Gulf" above the H1 and the solutions lead "Each fix maps to a service we run in-house in Calicut for logistics and courier brands in Kerala, across India and in the GCC." No logistics client exists in Kerala or India (fit.md §2.8), and D70's own reason is that in Kerala "logistics" means jobs and courses. Separately, the plan's lints check the page against the ZAJEL study and the Dubai page but not against its 12 sibling industry pages, which is the founder's doorway test.

**Evidence:** `src/app/industries/[slug]/page.tsx` (the `PageHero` eyebrow, built as the industry's name plus " marketing · Kerala & the Gulf", and the `SolutionGrid` lead); `scripts/seo-lint.mjs` lines 990 to 1022 (overlap pairs cover buyer pages, their hubs and posts only); the masked test in "What holds" (2.7% to 6.1%, all wrapper).

**Fix:**
- `src/content/types.ts`, `Industry`: add `eyebrow?: string` and `solutionsLead?: string`; `page.tsx` uses them when present. Logistics values: eyebrow "Logistics marketing · UAE, the Gulf & India"; solutionsLead "Each fix maps to a service we run in-house in Calicut, on UAE hours for Gulf clients."
- §10.6, add a lint: "industry-overlap: every indexable industry page against every indexable sibling, 8-word sequences of visible main text with each industry's own nouns masked (`critique-tools/overlap.py` is the method), fail over 20% of the smaller side". Today's planned page: 2.7% to 6.1%.
- Optional (the fit step's idea, §5.2): the targets band ("< 1 hour", "1 tap", the website timeline) follows the same slot every industry page fills; dated first-party figures (6 of 41 with a customer login; 3 of 41 with an instant quote; 0 of 41 naming AEO) would be stronger, but need a heading override in `Benchmarks.tsx`, whose label says "Targets we plan against".

### 9. LG2 is a guide for a template search, and it lost the fit step's proof gate (medium)

**Plan section:** §5 row 3; §9.1 "Month 2"; §6.2 (N38 in §10.9).

**Problem:** "logistics company profile design" returns templates and galleries, 10 of 10 on Bing (sampletemplates, template.net, vecteezy); a "what to include" guide doesn't match that intent. The fit step gated it "only once we can show a company profile or brochure we made" (fit.md §5.1 item 7); the plan schedules it for month 2 by default with Tagus mockups as the example. In a two-URL weekly budget, a post that can't match its search uses a slot a measured intent could have.

**Fix:** N38 becomes: "LG2 opens only when (a) N37's Google read of 'logistics company profile design', from Kozhikode and Dubai, shows 3 or more guides or agency pages in the nine organic places, and (b) G29e or G29h supplies a real company profile or brochure we made. Otherwise the page's one sentence on profiles stays and LG2 is dropped." Add the search to N37's India and Dubai lists.

### 10. The 41-site study has no citable home until W7, which is blocked indefinitely (medium)

**Plan section:** §4.3, §4.4, §5 rows 1 and 2, §7 (trade press row), §10.3 (`sections[0]` paragraph 2).

**Problem:** The study is the vertical's best first-party asset. The page prints about a dozen of its numbers, LG1 four, LG2 the credentials, and "the full table" and the trade-press pitch wait for W7, whose gate is zajel.com's fixes (D14 unanswered since 7 Oct; O1 still localhost on 9 Oct). Meanwhile the sample is "the company pages that ranked on Bing's first page for the 12 searches ... biased towards SEO-active small and mid-sized firms" (buyers.md §4.1), yet the page says "Most of the market isn't there yet."

**Fix:**
- LG1 carries the study's aggregate table (feature, count of 41, share) and a method box (sample; date; one GET per home page; a home page is not the whole site; the bias), naming no firm. W7 cites LG1's table and adds zajel.com as the worked example when O1 lands. §7's trade-press pitch uses LG1.
- The page keeps its numbers, each beside "our check, 9 Oct 2026", with LG1 in the section's `readNext`.
- `sections[0].paragraphs[1]`: "Most of the market isn't there yet." becomes "Most of the firms we checked aren't there yet."

### 11. A cheap way to measure real UAE demand was dropped (medium)

**Plan section:** §2.5 (no test of real UAE volume); §6.2.

**Problem:** The founder's priority is the UAE; Planner's bands for it sit at the floor (finding 3) and the reads aren't located there (finding 1). demand.md §9 proposed a small Google Ads test (phrase match, the five place-free wordings, about Rs 5,000 to 10,000) that shows real impressions and the search terms UAE buyers type. The plan doesn't carry it.

**Fix:** Add G29l: "A 30-day UAE Google Ads test, phrase match on 'digital marketing agency for logistics companies', 'digital marketing for logistics companies', 'logistics marketing agency', 'logistics web design agency' and 'logistics company branding', English, capped at Rs 10,000, landing on `/industries/logistics` (held or indexable). Fewer than 100 impressions in 30 days across the five: the UAE is an outreach market for logistics, closed for search. 300 or more, with hire wordings in the search-terms report: the UAE stays in the page's scope and ads become its UAE channel. Default: not run." (Assumption: the thresholds are judgements from Planner's bands, not from a measured click rate.)

### 12. The page prints Bing's counts for buyer searches where buyers use Google (medium to low)

**Plan section:** §10.3 `challenges[0]`, `sections[2]` ("seo"), the freight and cargo buyer blocks; §10.5 LG1 H2 1.

**Problem:** The page's sharpest facts ("all ten places were cargo companies' own lane pages", "directories and lists ... held 53 of 99 places", "15 of 20 on two Arabic searches", "Dubai Customs itself held two of the first three places") are Bing's, labelled as Bing's. These reads name the place, so they are valid Bing reads; but Bing is about 4% of UAE searches, and a logistics owner will ask why we read Bing.

**Fix:** Add B01 "freight forwarder in dubai", B04 "door to door cargo from dubai to india", B05 "logistics company in dubai" and B12 "تخليص جمركي دبي" to N37's Dubai read (finding 2's method). Print Google's counts with their date on the page and in LG1; keep Bing's only as a second source where the two agree. Until the read lands, the Bing labels stay as written.

### 13. ZAJEL is a single point of failure for the gate and for outreach (medium to low)

**Plan section:** §4.2 (gate status); §6.2 G29c; §1 item 3 (outreach to UAE couriers).

**Problem:** The code gate passes on ZAJEL's case study alone (`industryStudies(slug) >= 1` in `gates.ts`), ZAJEL's written approval is not on file (ask 12 unsent), another vendor shows ZAJEL's logo under its own "UAE Government Projects" (IT plan §3.2), and the page's main job is outreach to ZAJEL's competitors.

**Fix:** G29c's default changes from "published on your approval (founder)" to "send ask 12 before push 26 deploys". Its ZAJEL message gains: "and on our page for logistics companies, which we will show to other logistics firms". Record the answer in CONSENT-REGISTER §1. If ZAJEL withdraws, `HELD_INDUSTRIES` gains "logistics" the same day.

### 14. The Arabic offer is stronger than D64's model wording (low)

**Plan section:** §10.3 `solutions[3]`, `sections[2].paragraphs[1]`, `playbook[2]`, FAQ 5.

**Problem:** D21's default is "No Arabic copy and no native-review claims"; push 25's D64 allows only "an Arabic version is scoped with a native Arabic writer before we quote", beside "Our Arabic work so far is design, such as Tea Today's bilingual identity" (IT plan §12.2, §17.4.1). The page sells "Search for services, lanes and Arabic" and "Arabic pages written with a native writer".

**Fix (exact):**
- `solutions[3]`: title "Search for services and lanes"; body "Titles, facts and FAQs for each service and lane page, and complete directory profiles where directories hold the first page. Where a lane needs Arabic, an Arabic version is scoped with a native Arabic writer before we quote."
- `sections[2].paragraphs[1]`, replace "and add Arabic pages written with a native writer where your lanes are Arabic-speaking" with "and, where your lanes are Arabic-speaking, scope an Arabic version with a native Arabic writer before we quote".
- `playbook[2].body`: "... credentials with their numbers and dates, and an Arabic version scoped with a native writer where the lane needs it."
- FAQ 5 answer: "Where your lanes need it, an Arabic version is scoped with a native Arabic writer before we quote, on pages of its own and never machine-translated. Our Arabic work so far is design, such as Tea Today's bilingual identity, and ZAJEL's new site is in English today. It matters by lane: of the 41 UAE logistics home pages we checked on 9 Oct 2026, 4 of the 33 firms ranking for English searches had an Arabic version, and all 10 ranking for two Arabic searches did."
- D64 gains one line: "also `/industries/logistics` (push 26)". CONSENT-REGISTER gains a line for Tea Today on this page (named for its bilingual identity only, as push 25's web FAQ does).

### 15. The C23 correction shouldn't wait about four weeks for push 26 (low)

**Plan section:** §1 item 9; §4.5 (C23 row); §10.4; §9.3 and §10.1.

**Problem:** C23 is live (`date: "2026-10-07"`) with "international air cargo under an airway bill, for 24 months", and the plan's correct reading (Decision 243, Article 4(1)(d): "International transportation services in respect of goods, provided by an Airline, where an Airway Bill is issued", `buyers-raw/mof-243.txt` lines 103 to 105) waits for push 26's deploy in November.

**Fix:** Ship §10.4's C23 correction this week as its own one-file fix (the line, `updated`, the changelog; re-read the Decision's PDF that day), and take C23 out of push 26's scope (§4.5, §9.3, §10.1, §10.10).

### 16. Person and author don't line up with KEYWORDS rule 3 (low)

**Plan section:** §4.2 (Person); §10.5 (LG1's author and closing paragraph).

**Problem:** Rule 3 gives "marketing, digital marketing, performance and Meta ads, social media and brand" to `/people/fidal-p`. The page (titled "Digital Marketing Agency ...") introduces Althameem Ali, and LG1, a marketing strategy post bylined `althameem-ali`, closes with Fidal's consultation link (`/people/fidal-p#topic-marketing`).

**Fix:** Pick one and record it in LG1's brief. Default: keep `INDUSTRY_PERSON` as Althameem Ali (the page's proof is systems, his under rule 3) and change LG1's closing link to `/people/althameem-ali#topic-leads`. Alternative: byline LG1 to `fidal-p` with the founder's OK for Fidal's byline, as for CP6 and CP7.

### 17. The future `.ae` logistics page would be a regional twin of the `.in` page (low)

**Plan section:** §4.1 row 2; §10.7 (SEO-KEYWORDS §2 paragraph).

**Problem:** "Marketing and Websites for UAE Logistics Companies" on `.ae`, with under 20% shared sentences, would serve the same place-free intent as `/industries/logistics` for UAE searchers, with no UAE-named demand to justify it: two owners for one intent across the domains (KEYWORDS §0 rule 4), and the shape of Google's "pages targeted at specific regions" doorway example.

**Fix:** Add to §4.1 row 2 and the KEYWORDS §2 paragraph: "If it is built, it owns the place-free logistics intent for UAE searchers and the `.in` page's UAE FAQ links to it; while UAE-named wordings show no data, it ships noindex as a sales page."

### 18. Small corrections (low)

- §2.3 row 2: "all 10 marketing and 28 web forms" are cluster counts (MKT-UAE; WEB-UAE, -IN, -GCC). The 184 hold 30 UAE-named marketing wordings and 20 UAE-named web wordings, all with no data. Say which.
- §7, Clutch row: add "one review makes the profile credible; it won't place us on page 1 of a Clutch logistics list, which orders firms by reviews and paid placement (assumption, Clutch's method not re-read)", so nobody expects traffic from it.
- §2.4: once finding 3 lands, print the page and posts ceiling apart from the app and software FAQ rows, which the plan itself calls "rarely won by an FAQ".

---

## Could not verify, and assumptions

- **Google** was not read for any logistics search. Every ranking in the plan and here is Bing's (through DuckDuckGo) or the IT read's Google evidence for IT searches; all positions and timings in findings 3 and 4 are assumptions.
- **Where the DuckDuckGo reads were placed:** the four control reads show Indian results (Coimbatore, Chennai) for place-free local searches; whether DuckDuckGo placed them by its own server or by our connection is unknown. Either way they are not UAE reads.
- **Google Ads' Ad Preview and Diagnosis** showing organic results for a chosen location is from how the tool is documented to work, not tested here; finding 2 asks to confirm it on the first search.
- **Planner pools and floors:** which wordings Planner pools is not published row by row; the pairs merged in finding 3 are judgements. The reading of the 10 to 100 band as a floor is an inference from the change flags and from two runs' Kerala and India bands.
- **The recomputed forecast** keeps the plan's own click-through curve, enquiry rates, client rate and months active; it changes only what finding 3 names. The 0.595 factor is the IT plan's.
- **The template test** approximates the rendered logistics page from the plan's string literals plus the template's own strings, against the live `<main>` text of three industry pages (case cards, neighbour lists and reading lists differ by page). Masked nouns are listed in `overlap.py`.
- **Clutch's list order** (finding 18) was not re-read.
- **ZAJEL's view of outreach to its competitors** is unknown; finding 13 asks.

## Files (this folder)

- `critique-seo.md`: this file.
- `critique-tools/rawread.py`: reads the Planner's UTF-16 exports with their change flags. `critique-tools/overlap.py`: the masked 8-word template test. `critique-tools/ctrl_queries.csv`: the four control searches.
- `critique-raw/ddg/91-*.html` to `94-*.html`, `log.tsv`, `control-reads.txt`: the control reads (9 Oct 2026, 16:07 IST). `critique-raw/ind-education.html`, `ind-construction-interiors.html`, `ind-real-estate.html`: the live pages compared. `critique-raw/overlap-test.txt`: the test's output.
