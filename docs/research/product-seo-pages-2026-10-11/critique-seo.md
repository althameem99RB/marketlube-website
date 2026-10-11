# Critique of the product SEO plan: the search sceptic's read

**Written 11 Oct 2026, about 20:25 to 20:50 IST.** Planning only. Nothing in any repo, worktree, live page or account was changed, and nothing was published. My working files are in `critique-seo-work/` beside this file.

**What I read and checked.**

- `plan.md` in full, and the four research files beside it (`rules-and-inventory.md`, `demand.md`, `patterns.md`, `strengths.md`).
- The repo's main line, read only, `redesign/midnight` at `b31406a`: `docs/SEO-PRACTICES.md`, `docs/SEO-KEYWORDS.md` (sections 0, 1.5 and 3), `docs/TASKS.md` (the T22 row), the 106 post files in `src/content/blog/` (front matter, outlines, word counts), the four proposal content files (their screen ids), `src/content/prices.ts`, the overlap and unique-facts code in `scripts/lib/it-lint.mjs` and `scripts/lib/buyer-lint.mjs`, and the build script in `package.json`.
- The live pages the plan stage saved at 20:00 to 20:12 IST (`plan-work/live/`), measured again with my own script: titles, robots, headings, word counts, links to `/proposals`, markup.
- Google's pages as saved by the patterns stage on 11 Oct 2026, 19:17 to 19:19 IST (`raw/google/`). I checked every Google quote below against those copies. One page I read myself: Google's Googlebot page (read 11 Oct 2026, 20:34 IST; last updated 3 Feb 2026).
- The saved search results (`raw/serp/`). Every ranking in this file is DuckDuckGo or Bing: **web search, not Google's order**.

**The verdict in six lines.**

1. The plan is safer than what the founder asked for, and less safe than it says it is.
2. It is right on the big calls: option A now, never the city grid, no "best" in a title, the island fix first, a few deep pages and not many thin ones.
3. Its largest risk is one it does not rate: about 28 new URLs in under four weeks, 24 of them posts, on a site where Google had indexed 34 URLs at the last reading.
4. Its child pages are specified with substance that already sits on other pages of ours. The lints that are meant to stop copies can be passed with new wording and made-up sample numbers.
5. Its gate for child pages is weaker than the gate both research files asked for, and two of its evidence tests would let a Kochi page through.
6. Option B is not safe at the stated cap. It is either out of reach or it puts a second URL on a search our own guide already holds.

Each risk rating below is my judgement, not a measurement. Nobody has read Google's order for any of these searches, and nobody can read Google's index decisions in advance.

---

## 1. Must fix (M1 to M11), most serious first

### M1. The pace is set for 3 child pages and not for the 24 posts beside them

**The plan says** (9.1): "This plan sets a pace only for the new page type, child pages." Posts "publish when they pass their checks".

**What I found.**

| Fact | Figure | Source |
|---|---|---|
| New product URLs the plan releases between 14 Oct and 8 Nov | About 28: 14 held posts, 6 planned dental posts, 4 new posts, PP5, up to 3 pilot pages. That is 7 to 8 a week | Plan sections 3, 4.6 and 9.3 |
| What our written rule allows while under 70% indexed | max(2, half of the URLs newly indexed that week) for the whole site | `SEO-PRACTICES.md` section 4, still printed |
| Indexed at the last reading | 34 of 118 known URLs | Search Console, data of 4 Oct 2026, as the plan quotes it |
| URLs in the sitemaps tonight | 198. If nothing moved since 4 Oct, 34 of 198 is 17%, not 30% | My count of the saved sitemaps; the plan says the same in 9.1 |
| Posts already public | 92 (the blog sitemap lists 100 URLs: 92 posts and 8 category pages) | My count, saved sitemap of 20:08 IST |
| When they were dated | 24 on 29 Sep; 68 between 5 and 11 Oct | Front matter of the post files |
| Bylines | 96 of the 106 post files carry one name, the founder's | Front matter |
| What each post prints | "Drafted with AI tools; researched, edited and approved by" the author | `src/components/blog/meta.ts` |

**Why it matters.** Google's words, from the saved copies:

- Scaled content abuse is "when many pages are generated for the primary purpose of manipulating search rankings and not helping users", "no matter how it's created" (Spam policies, last updated 28 Aug 2026).
- "Are you using extensive automation to produce content on many topics?" and "Did you decide to enter some niche topic area without any real expertise, but instead mainly because you thought you'd get search traffic?" (Creating helpful, reliable, people-first content, last updated 5 Oct 2026).
- "Google generally applies a presumption that individual pages (including new pages) match the overall quality of other pages on the domain." (Spam policies.)
- The crawl budget page is written for "Sites with a large portion of their total URLs classified by Search Console as Discovered - currently not indexed", which is our case (74 URLs on the 4 Oct data).

The 24 posts are in four trades where we have no customer: dental law, veterinary vaccines, Gulf payroll, Saudi tax, site camera privacy. The 18 already written all carry one byline. In my judgement this block, not the 3 child pages, is the plan's largest exposure, and the plan gives it no risk rating at all.

**Fix.**

1. No new product URL of any kind before check-up 4 (12 to 14 Oct) reads the indexed count against 198, and reads the blog and proposals sitemap groups one by one.
2. Order by value. The four product pages and the hub are live, and nobody has yet read whether Google has indexed them: they come first. Then two posts for each product, the decision post and the cost post (Odanta's two are live; CN7 and CN1 next; Tailora's and SafarDesk's only after the vendor pages are read).
3. Every other post (place guides, feature guides, checklists) waits until its product page is indexed and the indexed share has risen across two readings.
4. A cap for the product stream while under 50% indexed: 2 new URLs a week, counted with every other stream.
5. Put this to the founder as his choice. His word was "publish when ready". The honest answer is that publishing is not the limit, indexing is, and each extra URL joins the same queue as the pages that sell.

### M2. The child gate is weaker than the research asked for, and two of its tests would pass a city page

**What I found.**

| # | Problem | Evidence |
|---|---|---|
| a | The parent's 28 days of data were dropped. Both research files ask for them: "The product page is indexed and has 28 days of Search Console data" (`patterns.md` 7.3) and "indexed and shows 20 or more impressions in 28 days" (`demand.md` 9.3). The plan's test 5 says only "The parent is indexed", and sets the pilot for "Earliest 17 Oct", six days after the parents went live | Plan 8.1 and 9.3 |
| b | Test 1's second branch is soft: 10 to 100 a month with a bid of INR 200 or more. Almost every measured construction phrase has a bid over INR 200 (INR 240 to 445; Keyword Planner, run 8 Oct 2026, `demand.md` section 1). So it admits the lowest volume band. The exit test then asks for 20 impressions in 28 days. The gate lets in pages the exit test will remove 90 days later | Plan 8.1 |
| c | Tests 2 and 3 do not tell a feature from a place. "construction erp software kochi" has 8 seller place pages in 10 and shares almost nothing with the head search (`demand.md` 4.1; web search, 11 Oct 2026). A Kochi page would pass both tests. Only test 8, a rule, stops it. The two tests show that sellers made pages, not that a page of ours deserves to exist | Plan 8.1 |
| d | The stop rule cannot bind. "None while the proposals group is under half indexed 28 days after its last addition": every new page restarts the 28 days | Plan 8.1 test 6, 9.2 |
| e | The pilot runs at the worst indexing level: "Under 50%: the pilot only" | Plan 9.2 |
| f | Appendix A cannot decide what it is meant to decide. It has no search for "pet care management software" (Tailora's parent phrase), none for "veterinary clinic software" (S-T1's phrase), and no custom phrase for pet care, so test 2 and the title test cannot be read for Tailora. The dental parent phrase is only in the separate dental read. The two reads together are 55 searches, and the plan says Google stops Cowork after 20 to 40 | Plan appendix A; `docs/prompts/cowork-google-dental-signed-out-2026-10-11.md` |

**Fix.**

1. Test 5 becomes: the parent is indexed, has 28 days of Search Console data, and is not already shown at positions 1 to 20 for the child's phrase.
2. Test 1 becomes: 100 to 1K a month in India for the main phrase. No bid branch for the pilot.
3. Test 6 runs per URL: no new URL in a sitemap group until half of that group's URLs older than 14 days are indexed.
4. Add the missing searches to Appendix A, each child's phrase beside its parent's, and plan three sittings.
5. Before any child page, run the experiment that costs no URL. On the live pages the modules are H3s with no anchors and no search wording ("Subcontractors and RA bills", "Billing", "Stock"; my read of the saved pages). Give each module block the buyer's wording as its heading and an anchor, link it from the coverage table, and read Search Console by query for 28 days. A child page is justified only if the parent then fails to show for the phrase.
6. So the honest earliest date for a first child page is the parent's indexing day plus 28 days: mid November at best.

### M3. The child pages' "only this page carries" lists are not true today, and the lints cannot tell

**What I found.** I checked each child's list against the files on the main line.

| Child | The plan says only it carries | Where it already is |
|---|---|---|
| F-L1, RA bills | A worked RA bill with retention, advance recovery, TDS and back-charges; TDS under the Income-tax Act, 2025; the 45-day rule; GST timing; VAT on retention in the UAE | All of it is in the held post CN5 (3,958 words): its H2s are "A sample RA bill (a made-up example)", "Retention: how much is held, and when it comes back", "Mobilisation advance and its recovery", and "How Lintora handles this", which describes the module |
| F-O1, dental billing | Treatment in sittings, visiting dentists' shares, the fee list in two languages, tax by country, section 39 | The product page (its content file mentions sittings 7 times, visiting dentists 5, the fee list 3, three decimals 3); DN1 (the shares with 40%, section 39, the fee list); DN2 (0% VAT, 4 times); DN7 |
| F-L3, labour | The 1% cess, guest worker IDs | Lintora's own country table; CN2's H2s "The 1% workers' cess, project by project" and "Guest workers: IDs, languages and trips home" |
| S-L1, developers | K-RERA's quarterly report | Lintora's country table. And the page has no screen: Lintora's 16 screens include none for Developer sales |
| S-T1, S-T3 | The rabies certificate for a dog licence, GST-exempt treatment, the Pet Shop Rules record | Tailora's country table carries all three |

**Screens of their own**, against the plan's own rule of two or more (4.2.1): F-L1 two, F-O1 two, F-L3 two, F-L2 one (`estimate`), F-O3 one (`stock`), each Tailora segment one (`consultation`, `grooming`, `shop`, `boarding`), S-L1 none, S-L2 none.

**The lints measure wording and numerals, not substance.**

- `unique-facts` counts any number of two digits or more, any money figure, any date and any capitalised name that no sibling has (`scripts/lib/it-lint.mjs`). Made-up sample figures count. A worked example with invented numbers yields dozens of "facts no sibling carries".
- `overlap` compares 8-word sequences. Rewording passes it.
- On SafarDesk's live page, 44% of the main text sits inside the sample screens (2,163 of 4,876 words, my count). Swapping the sample data alone would change close to half of the page's word sequences.

**Why it matters.** Google folds near-copies together ("If Google finds multiple pages that seem to be the same or the primary content very similar, it clusters them together", What is canonicalization, last updated 20 Aug 2026), and "Does the content provide substantial value when compared to other pages in search results?" is asked of the substance, not of the wording.

**Fix.**

1. One home for each outside fact, as we already have one home for each proof. A small registry names the URL that owns each rule or price. Other pages give one sentence and a link.
2. `unique-facts` and `overlap`, for proposals and their children, leave out text inside sample screens and worked examples, and count a fact only when it carries a source link.
3. Each child declares its screen ids. At least two must be used by no sibling child.
4. Write into 4.2.1 what the parent and the post lose when a child opens: the parent's block becomes a summary of a fixed length with a link, and the post's product H2 becomes one line.
5. Redefine F-L1 so it does not repeat CN5: the module's flow from measurement book to certificate to payment, its fields, roles and approvals, exports, what is core and what is an add-on, the price. The rules and the sample bill stay in CN5.
6. S-L1 leaves the candidate list until Developer sales has screens. Today it is one line of scope and a price row.

### M4. Module and segment searches are product shopping, and two Tailora segments aim at buyers the plan itself sends elsewhere

**What I found.**

- For "ra bill software" all 10 results are sellers of software that runs today: ACGIL, SiteSetu, Quantbit (twice), TrueSiteSync, TechSlide, Wizix, KaptIQ, Sotyn, constructionerp.in (DuckDuckGo, India, read by the patterns stage on 11 Oct 2026 at 19:43 IST; web search, not Google's order). None is a design that a builder would build.
- The plan uses exactly this reading for the head phrase: no custom builder in the 10, so "12 months or more and uncertain" (4.1.2). It does not apply it to the module searches. Gate test 3 even selects for it: "5 or more of the first 10 results are a seller's page".
- "pet shop billing software": 8 of 10 are billing vendors' pages. Grooming apps start at INR 199 a month (PetBoard, `demand.md` section 7; vendor's page read 11 Oct 2026). Tailora starts at INR 1,00,000.
- The plan's own section B for Tailora says: "A business with one service (a salon only) is well served by one app." S-T2 (grooming salons) and S-T3 (pet shops) target that buyer.

**Why it matters.** A searcher who wants an app to sign up for lands on a design that nobody runs, priced from INR 1,00,000 against apps from INR 199 a month. That is a short visit, and a page whose honest "who it is not for" line names its own target searcher.

**Fix.**

1. The pilot is one page, not three. Call it a bet, not a finding.
2. Add a test: Google's first page shows at least one result that is not a running product (a builder's page or a guide). If none, the search is product shopping and the answer is a post or nothing.
3. Drop S-T2 and S-T3 as written. A segment page is coherent only for the business with more than one service.
4. For Tailora, decide the larger question first. The parent's own phrase is "the weakest head of the four" (plan 4.1.3). If the Planner run shows the vet clinic phrases well above it, re-aim the parent at the vet clinic phrase now, with a redirect from a slug that is one day old and not yet indexed, and keep grooming, boarding and the shop as sections. That is one strong page, not one weak parent and three children.

### M5. Titles and metas present unbuilt software as software you can buy, and the "custom" title is treated as a test when it costs nothing

All 27 titles and metas pass the length limits (I measured them again). The problems are in what they say.

| # | Problem | Evidence |
|---|---|---|
| a | Lintora's live title, H1 and meta do not contain its own main phrase. The plan's main phrase is "construction erp software"; the title is "Lintora: Construction ERP for Contractors and Builders" | Saved live page; plan 4.1.2. House rule: the H1 contains the keyword (`SEO-PRACTICES.md` section 3) |
| b | The "custom" titles for Lintora and Odanta contain the head phrase whole ("Custom Construction ERP Software", "Custom Dental Clinic Management Software"). Nothing is traded, so there is nothing to test. The pages are a few hours old and not indexed, which is the cheapest moment to change a title. The plan waits 28 days and three conditions, one of which cannot be read for Tailora (M2 f) | Plan 4.1.5 |
| c | The product name leads every product title. No name is cleared, and Tailora's own research says "Do not use" (`docs/research/pets-2026-10-11/seo.md`: a small-business app and a pet goods brand use it). Each child and each post puts the name into more titles and headings | Plan section 13, item 12 |
| d | Child titles, H1s and metas read as running products, in the present tense: "RA bill software for contractors: retention, advance recovery and TDS on every bill"; "Tailora for pet shops: a billing counter with a UPI QR on every bill"; "wage slips on WhatsApp in Malayalam, Hindi or English" (those lines are drafts, and no offline app has been built, per `strengths.md`) | Plan 4.2.2, 4.2.4, 4.5.1 |
| e | Our own rule says a proposal "never reads as a vendor's product page" (`SEO-KEYWORDS.md` section 3). Google asks: "Does the main heading or page title avoid exaggerating or being shocking in nature?" | Saved copy, helpful content page |
| f | Title collisions the plan sets up itself. Tailora's test title leads with vet clinics on the same evidence that opens S-T1, the vet clinic page. Odanta's test title begins "Odanta: Custom Dental ..." while the live post DN7 is titled "Custom Dental Software or a Monthly Plan?". Lintora's test title and CN7 both target "custom construction erp" | Plan 4.1.3, section 10 (K209), `SEO-KEYWORDS.md` (K187, K207) |

**Fix.**

1. Switch Lintora and Odanta to the custom titles now, phrase first, name last. Measured: "Custom Construction ERP Software for Contractors: Lintora" (57) and "Custom Dental Clinic Management Software: Odanta" (48). Use "custom" because it is true, not as a ranking bet: the custom searches have little measured demand and strong builders (60% of results on a top 1 million domain, `demand.md` 3.2).
2. Every product and child snippet says three things: it is built to order, its "from" price, and that nobody runs it yet. Measured examples: "Lintora, a custom construction ERP we build for your firm, from INR 1,40,000: BOQ, RA bills, labour, purchases, accounts. No firm runs it yet. See the screens." (159). "RA bills in Lintora, a construction ERP we build to order: retention, advance recovery, TDS and back-charges on one bill. A design, not in use yet. See price." (158).
3. No unbuilt feature in the present tense in a title, H1 or meta.
4. One owner for each "custom" phrase: the product page owns "custom [trade] software"; the decision post leads with the comparison. If Odanta takes the custom title, DN7 becomes "Monthly Plan or Custom Dental Software? How to Decide" (53, measured).
5. Settle Tailora's name before any Tailora child page or new Tailora post goes out.

### M6. Claims that cannot be proved, some of them contradicted by our own pages

| # | Claim | Why it fails |
|---|---|---|
| 1 | The price and the time: Lintora Core from INR 1,40,000, live "within 8 weeks", with 279 core features; Odanta Core from INR 1,00,000 within 6 weeks | Our live `/pricing` table, in the same section, prints "ERP: first module" at INR 4 lakh in 8 to 12 weeks, "ERP: four to six modules" at INR 12 lakh in 5 to 8 months, and one quotations and invoices module at INR 1 lakh in 3 to 5 weeks (saved page, 20:04 IST). The base for each product is not built and its cost is "not estimated" (plan 4.4). The figure is in the meta description and in seven Offers on each page, valid until 9 Jan 2027. Decision PS10 would put Lintora's row beside the ERP rows |
| 2 | "Gulf businesses work with us online, in their own hours" (addition A; already printed on Tailora's live page) | Support is Monday to Saturday, 9:30 am to 6:30 pm India time, and Sunday, a working day in four Gulf states, is not a support day (`strengths.md`, P13) |
| 3 | "We sell both kinds, so we will tell you which one you need" (4.3.1, PS12) | Xale is made by Xale Private Limited. "Our own product" near "Xale" fails the build (`own-brand` lint). Marketlube does not sell Xale |
| 4 | The country table is honest because it says "This is information, not a list of places we serve" (5.1) | That line is on none of the three live pages (my search of the saved copies). Each page's Service markup lists seven countries under `areaServed`, and each hero line ends with "India and the Gulf" |
| 5 | "See the team's other software" as a check a buyer can make | True for Xale, which is public. ReelsBuddy's ERP is private; a buyer can read its case study, not see the system |
| 6 | The held posts are near ready | 8 of the 10 held construction posts still print that their sources were read as search summaries (32 such lines by my search; CN10 has 12). CN5 says: "Most pages could not be opened that day, so we read them as search summaries." Lint L17 reads front matter only |

**Fix.**

1. The founder confirms in writing that the first buyer of each product gets the printed price and time. Until the base cost is estimated, PS10 waits for Lintora and Tailora, and `/pricing` gains one plain line on why a whole system costs less than one ERP module. If that line cannot be written truthfully, the price is the problem, not the page.
2. Replace claim 2 with the dental page's wording plus the hours: "We are in Calicut, Kerala. Gulf clients work with us online; support runs Monday to Saturday, 9:30 am to 6:30 pm India time."
3. Drop "we sell both kinds". Quote xale.in's price page as xale.in's words, after the register row.
4. Either print the "not a list of places we serve" line and cut `areaServed` to the countries we will truly contract in, or stop citing the line as a guard.
5. L17 also fails on the phrases "search summary", "search extract" and "could not be opened" in a post's body.

### M7. Option B is not safe at the stated cap

**What I found.**

1. **Test 1 cannot pass through Keyword Planner.** It asks for 100 to 1K a month in the place. Every construction place phrase measured is 10 to 100 or has no data (Keyword Planner, run 8 Oct 2026).
2. **The other branch of test 1 creates the conflict it forbids.** "Our own guide shows 20 or more impressions in 28 days on selling wordings, at positions 8 to 30" means Google has already chosen the guide for that search. A new page for the same search is a second URL, which test 10 then has to undo by a merge.
3. **Test 3 cannot be met without emptying the guide.** A Lintora page for Kerala needs 8 facts that "no sibling, parent or guide carries". CN2 exists to carry Kerala's facts (the cess, K-RERA, K-SMART, guest workers), and Lintora's country table repeats them.
4. **Test 7 leaves almost no places.** The UAE only on marketlube.ae, which showed no DNS on 11 Oct 2026. Other Gulf countries only with a real brief, which option A already allows. On `.in` that leaves Kerala. So "2 per product and 6 in all" can only be reached by waiving tests.
5. **The cap does not fit the ledger.** The 12 slots hold 4 indexed pages today, 2 planned Calicut pages, and 4 pages waiting for proof (Kochi, Qatar, Riyadh, Malappuram), which are pages for work with real local clients (`SEO-KEYWORDS.md` section 1.5). With SafarDesk's Kuwait page that is 11. Six place editions make 17.
6. **Test 2 builds on what Google says it is removing.** If Google's first five are sellers' copied place pages, the evidence is that doorway pages rank there today, in a year with four spam updates (Search Status Dashboard, read 11 Oct 2026 by the patterns stage).

**Fix.** Redefine B as an upgrade in place, with no new URL. When a Kerala guide earns impressions on selling wordings, it gains the price column, the screens and a clearer title, and stays at its address. Cap: one test, for one product, in Kerala. Delete "2 per product and 6 in all". Anything beyond that waits for a customer in the place.

### M8. Option A is rated "low risk, one line to change", and it is neither

**What I found.**

1. **The titles are the product and the place.** "Dental Clinic Software in Kerala: Kochi to Calicut", "Dental Software in Dubai and the UAE", "Construction Software in Kerala: Kochi to Calicut", "Construction Software in the UAE", "Construction Software in Saudi Arabia", "Dental Clinic Software in Kuwait", "Dental Clinic Software in Qatar". The plan says none is titled "[product] company in [place]". True, and they are titled "[product] software in [place]".
2. **Cities are named where nothing differs.** Principle 2 bars "city sub-sections without a named local project" (`SEO-PRACTICES.md` section 1). The live post DN1 has the H2 "Kochi or Calicut: what changes, and what can we do in person?" and its first sentence is "The rules stay the same." CN2 has "Kochi to Calicut: what changes across the state". So option A already bends a written principle, and 5.1 does not say so.
3. **One skeleton ends every construction post.** All 10 share three H2s: "How Lintora handles this", "Common questions", "Before you rely on this". The pet care posts share them too (4, 3 and 3 of the four posts). Our own rule for education pages is no more than two shared H2s. The dental plan's defence of place guides was "its own outline (no shared skeleton)".
4. **Every post funnels to one page.** 17 of the 18 written posts link their product page twice (my count of the files). Google's doorway examples include "Generating pages to funnel visitors into the actual usable or relevant portion of a site" (Spam policies).
5. **Most of the guides aim where `.in` has not appeared.** 8 of the 12 place guides target Gulf searches and a ninth is half Gulf. Not one `.in` site is in 170 Gulf results (`patterns.md` 3.4; web search, 11 Oct 2026). CN6's own phrase, "wps payroll software uae", has no data in any location (`demand.md` section 1).
6. **The guides that rank in the research are vendors' guides.** Vetmonk sells vet software, QcoTrack sells tracking, SiteSetu sells a site app. Ours come from a growth partner's blog with no customer in the trade. The plan's "place guides already win thin fields" rests on that comparison.
7. **Who checked the rules.** `SEO-PRACTICES.md` section 4: "The byline belongs to the person who supplied the data and approved the post." Google asks: "Is this content written or reviewed by an expert or enthusiast who demonstrably knows the topic well?" The plan names a reader for two posts only (a vet for P3, a lawyer for CN8).

**Fix.**

1. Write the exception to principle 2 down, or take the city names out of the titles and headings. Do not leave a live post in breach of a written rule.
2. Extend lint L8 from child pages to every post in a product cluster. The product section becomes a short box, not an H2, with one link.
3. One Gulf guide for each product until the product's live Gulf post shows Gulf impressions in Search Console over 28 days. For dental that means DN2 (live) is the test; Qatar and Kuwait, which the founder asked for by name, wait for its reading and not for a date.
4. Each rule post names a reviewer with standing in its subject (tax, payroll, clinic practice, veterinary practice), printed on the post. A post with no reviewer quotes and links its sources and makes no statement of its own about the law.
5. Rate option A "low to medium" in the plan, and list principle 2 among the rules it touches.

### M9. SafarDesk: PP5 is PP4 again, made "its own" by new sample data

**The plan says** PP5 carries "the same nine modules", with "sample data re-made for an Indian operator in rupees, so its words are its own", and must share at most 20% of its text with PP4.

**What I found.** 44% of PP4's main text is sample-screen data (M3). New sample data alone changes that 44% and passes the unique-facts test outright. Rewording the rest passes the 20% test. Neither adds substance. The two pages would be a place page and its place-free twin for one product, with two wordings ("system" and "software") of one search. After 9 November PP4 becomes a closed quote that stays indexable.

**Fix.** One SafarDesk address after 9 November.

- If the buyer accepts: PP4 becomes the customer's story, with consent, and the open page is the product page.
- If not: the open page takes over, PP4 redirects to it, and the Kuwait brief lives on as a section with its own facts.
- Until then PP4 stays as it is, and PP5 is not built.

### M10. The rule changes would run on silence, and the "go" on file was given before the plan existed

**What I found.**

- The tracker's T22 row records "you chose 'go with your plan, carefully'". That row was committed at 19:40 IST (`git log`, commit `b31406a`). The plan was written from 20:00 to 20:30. So the founder cannot have seen changes 7.1 to 7.5 when he said it. I read the tracker, not the chat.
- Changes 7.1 and 7.2 reverse written "never" lines. Change 7.3 removes the proof test for a whole page type. 7.5 is the third waiver of the 80% line (after D67 and D69).
- His standing words: "plan all this thoroughly first, okay? then only implement" (7 Oct), and decision D54 was "a rule change the founder sees first".
- The four product pages were classed as "not money pages" for the 80% line. That is a reading, not a rule in code (`rules-and-inventory.md`, rule 72), and they are the plan's main selling pages. Counted plainly, about 12 selling pages have gone or would go past a line that says wait for 80%, at 29% or less: the ERP page, the app page and `/pricing` (D67), the logistics page (D69), four proposals, the hub and three pilot pages.

**Fix.**

1. Each of 7.1, 7.2, 7.3 and 7.5 needs his explicit yes. "Each default runs unless you say otherwise" is fine for fixes and wrong for reversing a "never".
2. Phase 1 ships fixes only: links, the hub, titles, sections. No rule text changes in that release.
3. Retire the 80% line honestly and replace it with one that binds: no new selling page type while the proposals group is under half indexed (per URL, M2), and none until the parent has 28 days of data.

### M11. Checks that fail the build on a calendar day, on a site with Vercel build trouble

**What I found.**

- The SEO lint runs inside the production build: `"build": "... next build && node --experimental-strip-types scripts/seo-lint.mjs"` (`package.json`). A failing lint is a failed deploy.
- No check reads today's date at present (my search of `scripts/seo-lint.mjs` and `scripts/lib/`). The plan adds two that do: L18, "A test fails once a review day has passed with no reading recorded", and L5, the "quote closed" line once `validUntil` has passed (9 November).
- So an unrelated push on 10 November, or about 23 January, fails for a reason that is not in the push.
- The founder's request that came with this task says: "we had many build errors or so at vercel".
- The plan adds 19 lints, most of them in two releases.

**Fix.**

1. Nothing in the build depends on the date. L18 and the date half of L5 become a daily report or a tracker row.
2. Each new lint lands as a warning for one release, then fails.
3. L10 lands in the same commit as the links it checks.
4. The six checks run locally before every push, so Vercel only confirms.

---

## 2. Should fix (S1 to S13)

| # | Issue | Fix |
|---|---|---|
| S1 | The ERP service page is on a 90-day exit test (fewer than 20 impressions in 28 days merges it). Custom titles on three product pages and a hub called "the partner page" will take custom-ERP impressions from it | Name the owner of each search: "custom erp development company" and "custom erp software" belong to `/services/erp-development`; "custom [trade] software" belongs to the product page. Judge the exit test on the query group across all our pages |
| S2 | CN9 targets "construction crm". Rule 7 gives CRM product searches to xale.in, the blog plan says "No construction CRM post", and the live post A5 ("Real Estate CRM for Kerala Builders") serves the same builders. The plan files this under housekeeping | A decision: hold CN9, or fold it into A5 and CN7 |
| S3 | Three pages carry the module list: Lintora's coverage table, CN7's 13-area table and the new CN11 checklist. The same for dental with DN9 | The checklist owns "modules" and "features"; CN7 keeps its decision table only |
| S4 | P4 is widened to two searches (vet clinic price and grooming price) and keeps the slug `pet-grooming-software-cost-india` | The slug has never been public, so rename it now. One post, one search: split or choose |
| S5 | ST2's title promises India and Kuwait. The only Kuwait figures on file are our own quote, a template page and a search extract | "Kuwait" leaves the title until three Kuwait prices are read at source |
| S6 | PP4's visible H1 is "Student and Driver Management Platform"; its tracked phrase is "school transport management system kuwait" (K241, the only P1 row) | Put the phrase in the H1's own line |
| S7 | Success is 20 impressions in 28 days. A page can pass with no click and no enquiry | Add a selling test at day 90: at least one enquiry or a set number of clicks, or the page is kept as support and no more like it are built |
| S8 | The freeze trigger "Crawled, currently not indexed doubling in a month" starts from 7. It will fire as soon as Google crawls the backlog | Use a share of crawled URLs, not a doubling |
| S9 | "Share of known URLs indexed" has two denominators: Google's known URLs (118 on 4 Oct) and the sitemaps (198) | Define it once: indexed over submitted, by sitemap group, from the Pages report |
| S10 | The four pet care posts are 1,261 to 1,385 words. The house range for a post is 1,500 to 2,500 (`SEO-PRACTICES.md` section 3). The four dental posts are 2,468 to 2,498, all within 32 words of the top | Pet care posts are rewritten after their facts are read, not only checked |
| S11 | Page weight. Lintora's page is 938 KB. Google's crawler "crawls the first 2MB of a supported file type", "applied on the uncompressed data", and "stops the fetch" at the limit (Googlebot page, read 11 Oct 2026, 20:34 IST; last updated 3 Feb 2026). Our lint fails at 1.5 MB | Keep the fail line. The price, terms, questions and related links are the last sections, so they are what a larger page would lose |
| S12 | Dubai rows on `.in`. Rule 4 says Dubai intents on `.in` "are not tracked". The plan adds K223, K224, K237 and K239 | Say in the rule that product guides are an exception, or track them as watch rows only |
| S13 | The founder's request with this task asks to "merge the other branches". Every local branch is already inside `redesign/midnight` (my check: 0 commits ahead on each). The cloud branches' trees still hold the older `src/lib/gates.ts` and `docs/SEO-PRACTICES.md`: `git diff redesign/midnight review/lintora` shows 15 lines removed from `gates.ts`, among them the rule that our own ventures never count toward a city gate. If that older copy ever wins a merge, a held city page could turn indexable | After any merge, those two files must match `b31406a` unless changed on purpose, the production build must end "seo-lint: all checks passed", and the sitemap count must be explained (198 tonight) |

Two smaller notes. Titles with "(2026)" published in November need the January refresh our own rule sets. And the vendor-price posts are capped at 12 with a quarterly re-read (IT plan, D59) by a lint that is not built; this plan adds about seven, and I did not count the live total.

---

## 3. Page by page: would Google index it, and keep it?

My judgement, with the reason. "Index" means within about two months of the links being fixed.

| Page | Index? | Keep, and for what | Main reason | Do first |
|---|---|---|---|---|
| PP2 Odanta | Likely | Yes. Long-tail and custom wordings; the head is unlikely | The best supported page: four live posts and `/pricing` link it | Title (M5), the price line (M6) |
| PP1 Lintora | Likely, slowly | Yes. Not for the head | Linked only from the hub today; its title lacks the main phrase | Links, title |
| PP3 Tailora | Likely | Indexed, and aimed at a search with no buyers | The parent phrase is lists and student projects; the name is advised against | Decide the re-aim and the name (M4) |
| PP4 SafarDesk, Kuwait | Uncertain. It was not in Bing a day after launch (`patterns.md` 3.4) | Until 9 Nov. After that it is a closed quote | 44% sample data; a dated offer | One address after 9 Nov (M9) |
| PP5 SafarDesk, open | Not as a second page | Google may fold it with PP4 | The same nine modules with new sample data | Do not build beside PP4 |
| HUB | Likely once in the footer | As a hub. It has no search of its own | 209 words tonight and indexable | Rewrite in phase 1; do not count it as a ranking page |
| F-L1 RA bills | Uncertain | Only if it stops repeating CN5 | Its content exists already; the search is product shopping | M2, M3, M4 |
| F-O1 dental billing | Uncertain | Weak as specified | Its facts sit on four pages | M3 |
| S-T1 vet clinics | Uncertain | Coherent only if the parent is not re-aimed at the same search | One screen of its own | M4 |
| S-T2, S-T3 | Should not be built | No | They target buyers the plan sends to an app | Drop |
| S-L1 developers | Not ready | No | No screens; one line of scope | Hold |
| F-L2, F-L3, F-O2, F-O3, S-L2, F-S1 | Not now | Unknown | One screen each for two of them; facts borrowed | After a first child proves itself |
| Decision and cost posts (DN7 and DN8 live; CN7, CN1, P4, P5, ST1, ST2) | Likely over time | The most defensible posts: a model, dated prices, "when the other option wins" | They need vendor pages read at source | Two for each product first |
| Kerala guides (DN1 live; CN2, P1) | Likely | Defensible: we are in Kerala. CN2 is second to SiteSetu's guide of 19 Aug 2026 | City names with nothing local | M8 |
| Gulf guides (DN2 live; DN3, DN4, DN6, CN3, CN4, CN6, CN10, P2) | Maybe indexed | Unlikely to show in the Gulf from `.in` | 0 of 170 Gulf results on `.in`; no expert reviewer | One for each product until DN2 is read |
| Feature guides (CN5, CN9, CN8, DN10, DN11, P3) | CN5 likely | CN5 is the strongest post in the set. CN9 has no clear owner. CN8 and P3 need their readers | See S2 | CN5 after its sources are read |
| Checklists (CN11, DN9) | Likely | Overlap with the coverage tables | See S3 | After the split |

---

## 4. Who competes with whom

| Search | Our URLs that would answer it | Owner I would name |
|---|---|---|
| ra bill software; contractor billing software | Lintora's block, CN5, F-L1 | Lintora's block until M2's test; F-L1 only after. CN5 keeps "ra bill format" and "retention" |
| dental billing software | Odanta's block, F-O1; its facts also in DN1, DN2, DN7 | Odanta's block. No child until the facts have one home |
| custom dental software | Odanta, DN7 | Odanta. DN7 leads with the comparison |
| custom construction erp | Lintora, CN7, the ERP service page | Lintora. CN7 leads with "ERP or a site app" |
| custom erp software; custom erp development company | The ERP service page, three product pages, the hub | The ERP service page |
| veterinary clinic software | Tailora (test title), S-T1 | One of them, never both |
| pet grooming software and its price | Tailora, S-T2, P4, P5 | Tailora for the product; P4 for the price |
| school transport management system or software | PP4, PP5 | One address after 9 Nov |
| construction erp modules or features | Lintora, CN7, CN11 | CN11 |
| construction crm; real estate crm | CN9, A5, S-L1, Lintora | A5 for builders' sales; nothing new |
| construction software kerala, kochi, calicut | CN2, Lintora (country table), a Kerala edition under option B | CN2, upgraded in place |
| Kerala cess, guest workers, K-RERA | CN2, Lintora's table, F-L3, S-L1 | CN2 |

Google "generally won't show more than two web page listings from the same site in our top results" (A guide to Google Search ranking systems, last updated 10 Dec 2025; saved copy). Three of the rows above have four or more of our URLs.

---

## 5. Is the pace right for a site at about 30% indexed?

No, and the figure is probably worse than 30%.

- 34 indexed on the 4 Oct data. 198 URLs in the sitemaps tonight. If nothing moved, 17%.
- The weekly indexing rate has never been measured. The 4 to 8 a week in the IT plan is an assumption.
- At that assumed rate the 164 URLs not yet indexed are 20 to 40 weeks of queue before any new page. Google does not work a queue in order, so the real effect is that weaker URLs slow the stronger ones: "if crawl demand is low, Google will crawl your site less" (Optimize your crawl budget, last updated 22 Jul 2026; saved copy).
- The plan would add about 28 URLs to that in under four weeks.

What fits: fix and link the nine live product URLs; two posts for each product; read check-up 4; then decide each next batch on a reading, not a date. That is 8 to 10 new URLs by 1 December, against 26 to 34 in the plan (its 35 to 43, less the 9 already live).

---

## 6. What I would change in the founder's decisions

The plan's direction stands. These are the defaults I would move.

| ID | Plan's default | My default | What he gives up |
|---|---|---|---|
| PS1 | A now, B as one test, never C | The same, with B redefined as an upgrade of a Kerala guide in place, one test in all | The "/product/place" address |
| PS2 | A pilot of one feature page for each open product, earliest 17 Oct | One page in all, after its parent has 28 days of data and the no-URL heading test has run. With his explicit yes to 7.1, 7.3 and 7.5 | About a month |
| PS3 | Up to 3 segment pages for Tailora, one for Lintora | Re-aim Tailora's parent if the numbers say so; S-T1 only otherwise; S-L1 held until it has screens | Grooming and pet shop pages |
| PS7 | An open SafarDesk page after the Planner run | One SafarDesk address, decided on 9 November | Two SafarDesk pages at once |
| PS9 | The custom title as a 28-day test | Switch Lintora and Odanta now, phrase first | Nothing: the head phrase stays in the title |
| PS10 | List Tailora and Lintora on `/pricing` now | After the price line is explained and the first-buyer price is confirmed | A week or two |
| PS12 | Quote xale.in under "our team sells both kinds" | Quote xale.in's words; drop "we sell both kinds" | The slogan |
| PS13 | Readers for P3, CN8 and the language lines | A named reviewer for every rule post | Speed on the posts |
| New | None: posts publish when checked | The product posts' order and cap in M1 | 15 to 20 posts wait for readings |

**What this still gives him.** Why the product, the features, why Marketlube and the price on every product page. A decision post and a cost post for each product. A Kerala guide for each product that has Kerala facts. A true place page whenever a real buyer in a place asks. A first feature page in November if the numbers earn it. What it holds back is the part of the plan that the evidence does not yet support.

---

## 7. What I could not verify

1. **Google's order** for any search here. Every ranking is DuckDuckGo or Bing.
2. **Today's indexed count.** No Search Console access. The last reading is on 4 Oct data.
3. **Whether the live pages changed after 20:04 IST.** Review fixes were running. My measurements are of the saved copies.
4. **What the founder said** beyond the tracker's record. I read `docs/TASKS.md`, not the chat.
5. **How Google will treat the blog as a whole.** M1 is my judgement from Google's published wording and our own counts. Google has said nothing about this site.
6. **The posts in full.** I read front matter, outlines and searched for set phrases across the 18 product posts. I read CN5 closely and the others in part.
7. **xale.in beyond the four pages** the strengths stage saved. Their links show no construction or property page; I did not read its sitemap.
8. **The total of posts that quote vendor prices** against the cap of 12.
9. **Vercel's build state.** The connector is not authorised in this session. M11 rests on `package.json` and the plan's own lint list.
10. **The sample screens in a browser.** I counted their text in the HTML only.
11. **Search volumes** for every dental, pet care and school transport phrase. Not measured until the Planner run.

---

## 8. Sources

**Google, saved copies read 11 Oct 2026, 19:17 to 19:19 IST by the patterns stage (`raw/google/`), each quote checked by me against the copy:** Spam policies for Google web search (last updated 28 Aug 2026); Creating helpful, reliable, people-first content (5 Oct 2026); A guide to Google Search ranking systems (10 Dec 2025); What is canonicalization (20 Aug 2026); Optimize your crawl budget (22 Jul 2026).

**Google, read by me:** Googlebot, developers.google.com/search/docs/crawling-indexing/googlebot, read 11 Oct 2026, 20:34 IST (last updated 3 Feb 2026). Copy in `critique-seo-work/dl/googlebot.html`.

**Web search, not Google's order:** DuckDuckGo, region India, "ra bill software" and five more module searches, read 11 Oct 2026, 19:43 IST by the patterns stage (`raw/serp/_batch-modules.txt`). Place and Gulf counts from `demand.md` 4.1 and `patterns.md` 3.4, same day.

**Measured data quoted from the research files:** Keyword Planner, Google only, run 8 Oct 2026. Search Console, data of 4 Oct 2026, as read by Cowork on 7 and 9 Oct.

**The repo, read only, `redesign/midnight` at `b31406a`:** the files named at the top of this file.

**The live site, as saved by the plan stage 11 Oct 2026, 20:00 to 20:12 IST (`plan-work/live/`):** the four proposal pages, the hub, `/pricing`, the home page, `/services`, the ERP and software pages, the construction industry page and the eight page sitemaps.

**My tools** (`critique-seo-work/tools/`): `pagefacts.py` (title, robots, headings, words, links, markup), `ld.py` (the Service markup), `figwords.py` (words inside sample screens).
