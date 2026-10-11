# Product SEO pages: the plan for SafarDesk, Odanta, Tailora and Lintora

## Founder summary (read this first)

1. Each product keeps one strong page. Near the top it now says who it is right for, what it does, who builds it and the price.
2. New pages come slowly and on proof. Google has listed under a third of our pages so far, so extra pages only wait in line.

**What we build for each product**

3. **Lintora (construction):** its page is your "custom construction ERP" page, and its title now says so.
4. **Odanta (dental):** its title now says "custom" too. Four posts are live. Qatar and Kuwait posts wait for the UAE post's numbers.
5. **Tailora (pets):** the page never says "veterinary". We add it, and aim the page at vet clinics if that is what people search.
6. **SafarDesk (school buses):** one page at a time. On 9 Nov the Kuwait quote closes and an open product page takes its place.

**What each page type is for**

7. **Product page:** sells one product. Why it, features, who builds it, price.
8. **/proposals:** the "why Marketlube builds it" page for all four. The footer links to it.
9. **"How to choose" post and "cost" post:** answer "which is best for me" and "what does it cost", with dated prices.
10. **Place guide (a post):** the rules and our price in one place, such as Kerala. This is the honest city or country page.
11. **Feature page:** one module people search for, such as RA bills. One trial page, mid November at the earliest.

**Place pages: A, B or C**

12. **A, my default:** no product page per place. Each guide gains "Buying this in Kerala" with our price. Risk: low to medium.
13. **B:** a Kerala guide that earns searches becomes the buying page, same address. A new "/kerala" page only if you ask. Risk: low to medium.
14. **C:** every product in every city, 52 to 260 pages. Not recommended. Risk: high. Google calls it spam, and it can sink pages that rank.
15. Plainly: no city page this year. No .in site showed in 170 Gulf results we read, so Dubai needs marketlube.ae.

**"Best"**

16. Never in a title or heading while no customer runs the product. One plain question on each page, and the posts, answer it.
17. This plan wins no "best" search. A first customer unlocks the word, so the plan now has steps to get one.

**Order and timing**

18. 12 to 14 Oct: fix what is live. Titles, buyers' words, links, the two "why" sections, the hub. No new page.
19. From about 15 Oct: a "choose" post and a "cost" post for each product, then at most 2 new product pages a week.
20. 9 Nov: the SafarDesk switch. Mid Nov: the trial feature page, if the numbers pass. 1 Dec: review.
21. By 1 Dec expect 8 to 11 new pages, no city page, and 0 or 1 feature page.

**Your decisions**

22. **PS15** What does a buyer get back if the first draft is late or rejected? Default: nothing new is said. I suggest a refund line.
23. **PS19** Why is a whole ERP INR 1.4 lakh when /pricing has one module at INR 4 lakh? Default: Lintora and Tailora stay off /pricing.
24. **PS17** Did the Kuwait buyer accept? Default: we assume no.
25. **PS18** Register marketlube.ae now? Default: no. I suggest yes.
26. **Need your yes first:** feature pages (PS2), a rule to replace "wait for 80% indexed" (PS21), city names in Kerala guide titles (PS22).
27. **Run unless you say stop:** places A, "best" never, 2 pages a week, Tailora keeps its name, no grooming-only or pet-shop page.

---

**Written 11 Oct 2026, 20:00 to 20:30 IST. Revised the same night, about 20:50 to 21:30 IST, from two critiques** (`critique-seo.md`, the search sceptic, and `critique-buyer.md`, the buyer and founder read). Planning only. Nothing in any repo, worktree, live page or account was changed, and nothing was published. The first version is kept as `plan-work/plan-v1-before-critiques.md`. What changed is listed at the end (Appendix C).

**The founder's ask (Althameem Ali, 11 Oct 2026, 19:10 IST):** "we built the safar, odanta, then construction erp, then pet management erp ... And our rules too, seo pages, explaining why our products are the best, ffeatures we have in it, why we are the best partners for construction erp custom build, etc based on industry, product and city based pages pricing or so."

**What this plan is built from.** Four research files written tonight, beside this one: `rules-and-inventory.md` (our 79 rules and what exists), `demand.md` (what people search and who ranks), `patterns.md` (what Google says and how 25 sellers build their page sets) and `strengths.md` (what we can honestly claim). The two critiques. And checks of my own:

- The repo's main line, `redesign/midnight` at `b31406a` (read only): the proposal registry, types and content files (module headings and screen ids), `src/lib/indexable.ts`, `scripts/seo-lint.mjs`, `scripts/lib/it-lint.mjs`, `src/content/prices.ts`, `package.json`, `scripts/agent-tools/deploy-git.sh`, the tracker, the runbook, the status file, `docs/SEO-PRACTICES.md`, and the front matter of the 18 product posts.
- The live site, 20:00 to 20:12 IST, one request every 2.5 seconds: the four proposal pages, the hub, `/pricing`, the home page, `/work`, `/services`, the ERP and software pages, the construction industry page and the sitemaps. Copies are in `plan-work/live/`. In this revision I read their H2 and H3 headings again by script (`plan-work/tools/h3s.py`) and the text around each trust and location line (`plan-work/tools/ctx.py`).
- Every title and meta description below was measured by script (`plan-work/tools/measure.py`, input `plan-work/titles-v2.json`). The site adds " | Marketlube" to a title of 47 characters or fewer, so "rendered" is the length Google sees.
- The branches, read only, about 21:00 IST (section 12).

**Where the two critiques disagreed, and what I chose.** They agree on most things. They pull apart in five places:

| Question | Search sceptic | Buyer read | This plan |
|---|---|---|---|
| When may the first feature page open? | After its parent has 28 days of Search Console data: mid November | 16 Oct, even without Cowork's Google read | Mid November, after the free test (buyers' words as headings on the parent). The fast route is your choice in PS2, rated medium |
| The demand line for that page | 100 to 1K a month, no bid branch | Any measured demand | 100 to 1K for the main phrase, or three measured phrases in its group. No bid branch. Reasons in 8.1 |
| How many trial pages | One in all | One for each product | One in all, called a bet |
| The open SafarDesk page | Do not build it beside the Kuwait page | Build it before 9 November | Build it before 9 November and hold it. One SafarDesk address is public at a time |
| A product page for Kerala | Never as a new address | His choice, as a 90-day test | The Kerala guide is upgraded in place by default (B1). A new address (B2) only on your word |

**Sections.** 0 the answer · 1 what changed tonight · 2 the tension, resolved · 3 the page set · 4 page by page · 5 places: options A, B and C · 6 "best" · 7 rules to change · 8 gates and lints · 9 rollout and pace · 10 measurement · 11 build effort · 12 merge, push and the build check · 13 your decisions · 14 not verified · 15 sources · appendices A (the Google read), B (measured titles), C (what changed in this revision).

---

## 0. The answer in one page

**You asked for five things. Four of them you get now, on the pages that are already live. The fifth, city and country pages, you get in an honest form now, and most likely not as product pages this year.**

### 0.1 What you get now, what you get later, and what you do not get

"Now" means the first release, 12 to 14 Oct: no new address and no rule change.

| You asked for | Now | Later, and on what evidence | What you do not get |
|---|---|---|---|
| 1. Why the product is the right choice | A section straight after "In short" on each page: "Who [product] is the right choice for", with a short part on when a monthly plan is the better buy. One "how to choose" question in the FAQ. Odanta's decision post is live (DN7) | Decision posts for Lintora (CN7), Tailora (P5) and SafarDesk (ST1), each when its sources are read | The word "best" in a title, heading or description. A win on any "best" search (section 6) |
| 2. Features | Each module block on the page gets a heading in the buyer's words and its own anchor, linked from the coverage table. Today those words are missing: "ra bill software", "dental billing software" and "veterinary" each appear 0 times on their pages | One trial feature page, mid November at the earliest, through the gate in 8.1. More only if it earns searches and an enquiry. Checklist posts (CN11, DN9) | A page for every feature. A grooming-only, pet-shop or school-bus-fee page: the person searching those wants a low-cost monthly app (4.5) |
| 3. Why Marketlube for a custom build | A table on each page, straight after the section above: "Built before" (what our team has already built once, and where to check it) and "New for you" (what we have never built). The `/proposals` hub rewritten as the long version. "Custom" in the title of Lintora and Odanta tonight: **Lintora's page is your custom construction ERP page** | A separate custom-build page for construction, as a test, on 1 Dec with the page's data (PS11) | A second "custom construction ERP development company" page now. It would compete with the first for the same search |
| 4. Prices | The price section on each page, in seven currencies. A plain answer to "why is this so low?", once you give it (PS19). A worked year-one total for each Gulf country, with every unpriced part marked "quoted". Odanta is on `/pricing` | Lintora and Tailora on `/pricing` after PS19. Cost posts: CN1, P4, ST2 | A price page per product or per country |
| 5a. Per product | Four pages are live | One open SafarDesk page takes over from the Kuwait quote on 9 November (4.1.5) | Two SafarDesk pages at once |
| 5b. Per industry | The product page is the industry page. Segments (vet clinic, grooming, boarding, shop; contractors, developers, fit-out firms) are headings on it | A vet clinic page only if Tailora's own page is not re-aimed at that search. A developers' page when Developer sales has screens | An industry-by-product grid |
| 5c. Per city or country | Option A, repaired: a "Buying this in [place]" block with our price in every place guide. A Kerala guide for each product. A true place page whenever a real buyer in a place asks for a quote (SafarDesk, Kuwait) | Option B1: a Kerala guide that earns searches on selling words becomes the buying page, at the same address | Any product page for a city. Most likely no product page for any place before 2027. Buyers in the Gulf: no `.in` site appears in 170 Gulf results (web search, 11 Oct 2026, not Google's order), so this plan is **India and Kerala first** |

**By 1 December, plainly:** about 8 to 11 new addresses (6 decision and cost posts, 2 to 4 guides, 0 or 1 feature page), against 26 to 34 in the first version of this plan. 0 city pages. The four product pages and the hub rewritten and linked. Whether Google has indexed them is the first thing to read.

### 0.2 Each page type: the rule it needs and the risk

| Page type | New addresses | Rule that changes | Needs your yes? | Risk |
|---|---|---|---|---|
| Product page: sections, titles, buyers' words | 0 | None | No | Low |
| Hub as the partner page; footer links | 0 | None | No | Low |
| Decision, cost and checklist posts | 6 first, then 2 a week at most | None for the posts. The pace is stricter than your "publish when ready" (PS23) | No, it is the slower choice. Say "publish when ready" to lift it | Low at this pace. Medium if all 24 go out in four weeks (9.1) |
| Place guides, with a buying block | 2 to 4 by 1 Dec | Principle 2, if city names stay in a title (7.8) | Yes, for the city names only (PS22) | Low to medium |
| Feature page (one trial) | 0 or 1 | "No feature sub-pages" becomes "only through the gate" (7.1, 7.2b, 7.3). The "80% indexed" line is replaced (7.5) | Yes (PS2, PS21) | Low to medium for one page |
| Segment page | 0 this year, most likely | "No industry-by-product pages" is narrowed (7.2) | Yes (PS3) | Low to medium |
| A real buyer's place page (SafarDesk, Kuwait) | 0 new | One line written down (7.4) | No | Low to medium |
| Kerala guide upgraded in place (B1) | 0 | None | No | Low |
| A new Kerala product page (B2) | 1 | Six passages (5.2) | Yes | Low to medium |
| City grid (C) | 52 to 260 | About a dozen passages and your own words of 8 Oct | Yes | High |

**The shape, in three words: deep, not wide.** Each product gets one strong page and posts that carry facts. A child page has to earn its place.

**Three things come before any new page:**

1. **The three new product pages are almost islands.** Lintora's page is linked from the hub and from nowhere else on the site. Tailora's is linked from the hub and from Lintora's page only. The hub is not in the footer, and the home page, `/work`, `/services`, the ERP page and the construction industry page carry no link to any proposal (live HTML, 20:12 IST). Google's own doorway test asks: "Do these pages exist as an 'island?' Are they difficult or impossible to navigate to from other parts of your site?" (An update on doorway pages, 16 Mar 2015; read 11 Oct 2026 by the patterns stage).
2. **The buyer's words are not on the pages.** Lintora's page says "construction ERP software" once, in the small line above the H1, and not in its title, H1, description or any H2. Tailora's page never says "veterinary". SafarDesk's H1 is "Student and Driver Management Platform" (the buyer critique's count of the saved pages, 20:00 to 20:12 IST; my read of the headings agrees).
3. **The hub went indexable tonight with 209 words.** Our own rule says the hub is "never a thin page".

**What needs your word** is in section 13. The tracker records your answer to this plan as "go with your plan, carefully" (`docs/TASKS.md`, T22). That row was committed at 19:40 IST, before this plan existed (`git log`, commit `b31406a`), so I do not read it as a yes to any rule change. Fixes run on their defaults. Anything that reverses a written "never" waits for your explicit yes.

---

## 1. What changed while the research ran

The four research files were written between 19:15 and 20:00 IST. At 19:35 IST the three open proposals went live. So some of their statements are already out of date. The corrections:

| The research files say | What is true at 20:12 IST, 11 Oct 2026 | Source |
|---|---|---|
| Odanta, Tailora and Lintora are "built, not live" | **All three are live** since 19:35 IST (deploy `885917d`). Each returns 200 with "index, follow" | `docs/CUTOVER-RUNBOOK.md` line 391; my live read, 20:00 IST |
| The hub is noindex with one proposal | **The hub lists four and is indexable.** It has 209 words in its main area | Live read, 20:04 IST |
| Odanta's four posts are "written, not live" | DN7, DN1, DN2 and DN8 are live, with Odanta's two rows on `/pricing`. 14 posts are still held (10 construction, 4 pet care) | Runbook; front matter of the post files |
| The proposals note and the product lints exist "only on the branches" | They are on the main line now (`redesign/midnight`, merged at `ee7a608`) | `git log` |
| No trademark search has run for the three names | Still true, and you waived the searches for now ("forget about trademark, you can go live now/tonight ... need not make it dont index either ... we can get it indexed slowly later") | `docs/TASKS.md`, section 7, 11 Oct 19:35 |
| A plain merge of the cloud branches would undo push 24b | The release handled it: merging `redesign/midnight` "restored push 24b (one conflict ...)". The risk returns with any later merge of a cloud branch (section 12) | Runbook line 391 |
| 179 pages in the sitemaps | **198** in the eight page sitemaps (blog 100, work 24, case studies 23, services 17, pages 16, industries 9, proposals 5, locations 4) | My count of the live sitemaps, 20:08 IST |

**Read from the live pages tonight:**

1. **Internal links.** Pages that link to a proposal, outside `/proposals`: `/services/custom-software-development` links Odanta and SafarDesk once each; `/pricing` links Odanta three times. That is all I found in the seven pages read outside `/proposals`. Inside it: Lintora's page links the other three, Tailora's links Odanta and SafarDesk, Odanta's links only SafarDesk, and SafarDesk's links none.
2. **Page size.** Lintora's page is 937,947 bytes and 10,916 words. Our lint warns at 1,000,000 bytes and fails at 1,500,000. Tailora is 794 KB, Odanta 727 KB, SafarDesk 805 KB. Google's crawler reads the first 2 MB of a page, uncompressed, and stops there (Googlebot page, last updated 3 Feb 2026; read 11 Oct 2026, 20:34 IST, by the search critique). The price, terms and questions are the last sections of each page, so they are what an overgrown page would lose. The fail line stays at 1.5 MB.
3. **A stray heading.** A sample screen's title is an H2 on two pages, twice each: "Good morning, Anil" on Lintora's and "Today at Sample Pet Care" on Tailora's.
4. **The "why" material that exists.** No H2 answers "why custom" or "why us". Lintora and Tailora carry a "Who builds it" paragraph inside "In short". Odanta and Tailora each have one FAQ answer of the kind "Why trust a team with no dental client yet?"; Lintora has none. All three already say where we are.
5. **Where the proof sits.** "Work we have done" starts 57% to 67% of the way down each page, the price at 63% to 71% and the questions at 82% to 87% (the buyer critique's count).
6. **What Lintora's page does not say.** The first version of this plan claimed the page states what we have never built. It does not. The saved copy says "No construction company uses it today" and nothing about a camera relay, a Gulf salary file or an offline-first app. It answers "Does it work on site with a weak signal?" with "Yes." Odanta's page does say "we have connected to none yet". (Lintora's review fixes were still running at 20:12, so the page may have changed since.)

---

## 2. The tension, resolved

You made the rules, and you now ask for pages some of those rules forbid. I sorted the rules into three kinds, because they are not equally strong.

| Kind of rule | Which rules | What the evidence says | What this plan does |
|---|---|---|---|
| **Honesty and Google's own policy** | Nothing invented (no clients, results, ratings). No "best" claim without evidence. No page whose only difference is the place name | Google asks for "first-hand supporting evidence" behind a "best" (Write high quality reviews, last updated 10 Dec 2025). It names "pages targeted at specific regions or cities that funnel users to one page" as doorway abuse (Spam policies, last updated 28 Aug 2026). Both read 11 Oct 2026 by the patterns stage | **Never changes.** No customer runs any product, and every page says so |
| **Cautious planning choices of ours** | "No feature sub-pages of the proposal". "No industry-by-product pages". "A new page needs 3 real proof points" | Sellers write their module pages one by one (0% to 13% shared text) and copy their place pages (58% to 98%) (`patterns.md` 3.1 and 5). But the same reads show a limit: for "ra bill software" all 10 results are sellers of software that runs today, and none is a design a builder would make (DuckDuckGo, India, 11 Oct 2026, 19:43 IST; web search, not Google's order) | **May change, narrowly, behind a gate in code, and only on your yes** (sections 7 and 8). First the test that costs no address: the buyer's words as headings on the page we have |
| **Rules that the data may one day outgrow** | "No product page for any place, ever" | Place demand is small or absent: every construction place phrase measured is 10 to 100 a month or has no data (Keyword Planner, run 8 Oct 2026). Copied place pages hold 44% of place results on web search (157 of 360; `demand.md` 4.1). Nobody has read Google's own order, and if Google does show them, that is evidence that doorway pages rank there today, in a year with four spam updates | **Stays.** A Kerala guide may be upgraded in place when it earns searches (5.2) |

Why your instinct is reasonable: xale.in has 26 city and country pages and reelsbuddy.co.in is built around a "best" phrase, and both rank (`strengths.md` 6.1: a sitemap read of 28 Sep 2026 and Google reads from Kerala on 2 Oct 2026). The difference is what stands behind the words. Xale has named customers and ReelsBuddy has made 3,000+ videos (reported by our team). Odanta, Tailora and Lintora each open with "No ... runs it yet". A page titled as the best in Dubai whose first line says nobody runs the product gives Google and the buyer a claim and its denial together. And marketlube.in has marketing rankings to protect: first for "education marketing agency kerala" and "study abroad marketing agency kerala" (Cowork's Google read, 9 Oct 2026).

**One more honest line.** The "wait for 80% indexed" rule has been waived for the ERP page, the app page and `/pricing` (D67), for the logistics page (D69), and in effect for the four proposals and the hub, which were classed as "not money pages" by a reading and not by any rule in code. They are this plan's main selling pages. A rule that is waived every time is not a rule. Section 7.5 retires it and puts one in its place that we will keep.

---

## 3. The page set at a glance

IDs are this plan's own. "Gate" means the child gate in 8.1. Post ids such as P4 and P6 are Tailora's posts; "set P1" and the like are sets of the Planner prompt.

| ID | Address | Type | State after this plan | Main phrase |
|---|---|---|---|---|
| PP1 | `/proposals/construction-erp-software` | Product page (Lintora) | Live. Retitled and rebuilt near the top in release 1 | construction erp software; custom construction erp |
| PP2 | `/proposals/dental-clinic-management-software` | Product page (Odanta) | Live. The same | dental clinic management software; custom dental software |
| PP3 | `/proposals/pet-care-management-software` | Product page (Tailora) | Live. Buyers' words added now. Re-aimed at "veterinary clinic software" if the Planner run says so (4.1.4) | pet care management software, or veterinary clinic software |
| PP4 | `/proposals/school-transport-management-system-kuwait` | Client proposal (SafarDesk, one Kuwait buyer) | Live. H1 fixed. On 9 November it becomes a customer story or redirects to PP5 | school transport management system kuwait |
| PP5 | `/proposals/school-transport-management-software` | Product page (SafarDesk, open) | Built and held before 9 November. Opens as the one SafarDesk address on the switch day | school transport management software |
| HUB | `/proposals` | Hub and partner page | Live, 209 words. Rewritten. It has no search of its own and is not counted as a ranking page | none |
| F-L1 | `/proposals/construction-erp-software/ra-bill-software` | Feature page | **The front-runner for the one trial page.** Gate, and your yes | ra bill software |
| F-O1 | `/proposals/dental-clinic-management-software/dental-billing-software` | Feature page | Second candidate. Its facts need one home first (4.7) | dental billing software |
| F-L2 | `.../construction-erp-software/boq-estimating-software` | Feature page | Later candidate. Has one screen of its own; needs two | boq software |
| F-L3 | `.../construction-erp-software/labour-management-software` | Feature page | Later candidate | labour management software for construction |
| F-O2 | `.../dental-clinic-management-software/dental-appointment-software` | Feature page | Later candidate | dental appointment software |
| S-T1 | `.../pet-care-management-software/veterinary-clinic-software` | Segment page | Only if PP3 is not re-aimed at the same search. Written for clinics with several vets or more than one service | veterinary clinic software |
| S-L1 | `.../construction-erp-software/real-estate-erp-software` | Segment page | **Held.** Developer sales has no sample screen yet; today it is one line of scope and a price row | real estate erp software |
| F-O3, S-L2, F-S1 | stock; interior fit-out; school bus fees | | **Headings on the parent, not pages.** One screen or none of their own, or the wrong buyer (4.5) | |
| S-T2, S-T3 | grooming salon; pet shop or boarding | | **Dropped as pages.** They aim at the one-service buyer whom the page itself sends to a monthly app | |
| Posts | 4 live, 14 held, 6 planned, 5 new, 1 re-aimed (4.6) | Decision, cost, checklist, place and feature guides | Allowed today. Released in the order and at the pace of 9.3 | see 4.6 |

**Counts.** Live tonight: 9 addresses (4 proposals, the hub, 4 dental posts). Staged: 14 held posts and 6 planned. New in this plan with no rule change: 5 posts (CN11, P5, P6, ST1, ST2) and PP5. Through the gate: 1 trial page, then at most 3 for each product and 8 across the site until 70% of our submitted addresses are indexed.

---

## 4. Page by page

### 4.1 The product pages

#### 4.1.1 What changes on the open pages in release 1 (no new address, no rule change)

The order on the page becomes: H1 · At a glance · **jump row** · In short · **Who it is right for** · **Built before, and new for you** · the module blocks · the rest as today.

| # | Change | Detail |
|---|---|---|
| A | Title, H1 and description | Phrase first, product name last. The description says three things: built to order, the "from" price, and that nobody runs it yet. Exact text in 4.1.2 |
| B | The buyer's main phrase, four times and no more | Once each in the title, the H1, the first paragraph of "In short" and one H2 |
| C | Buyers' words as headings on the module blocks | Each renamed H3 gets an anchor, a link from the coverage table and a tracker row. This is the free test that comes before any feature page (4.1.3) |
| D | New H2 straight after "In short": "Who [product] is the right choice for" | 300 to 450 words. First who it is for: three to five situations, each with a number from our own design or a sample screen. Then a short H3, "When a monthly plan is the better buy" (Lintora: "When a site app is the better buy"). Content in 4.2 |
| E | New H2 after D: "Who builds it: built before, and new for you" | A two-column table for this product, then the checks a buyer can make. It replaces the "Who builds it" paragraph in "In short" and shortens the FAQ answer "Why trust a team with no ... client yet?" to one line and a link. Content in 4.2 |
| F | A jump row under "At a glance" | Five links: Who it is for · Features · Screens · Price · Who builds it. Move, do not add: the page should get easier to cross, not longer |
| G | The location line, corrected | Tailora's page says "Gulf businesses work with us online, in their own hours", twice. Odanta's says "remotely, in their own hours". Our support runs Monday to Saturday, 9:30 am to 6:30 pm India time, and Sunday is a working day in four Gulf states. New line on all three: "We are in Calicut, Kerala. Gulf clients work with us online. Support runs Monday to Saturday, 9:30 am to 6:30 pm India time." Odanta's FAQ already explains the Sunday gap; the other two copy that answer |
| H | Lintora only: say what is new for us | The "New for you" column in E. And the FAQ "Does it work on site with a weak signal?" stops opening with "Yes." It opens: "That is how it is designed." It ends: "We have not built an offline-first app before, so this part is new work in your build, and your first draft is where you test it on your own site." The timeline's camera step gets the same half sentence |
| I | The country table's opening line | Stop leaning on the line "This is information, not a list of places we serve". It is on none of the three pages, and it would not be true: each page prints prices for seven countries and its markup lists them. The true line: "We are in Calicut, Kerala, with no office in the Gulf. No customer in any of these countries runs [product] yet. This is our reading of each country's rules in October 2026, not legal or tax advice." `areaServed` stays: we do offer the product in all seven |
| J | A worked year-one total for each Gulf country | Under the price table, one line per country for a typical firm, summed by code from `prices.ts`, with every unpriced part marked "quoted" (4.4) |
| K | The price heading, and two answers the buyer needs | The H2 "Price" becomes "[Product] price, in your currency". The price-gap answer prints after PS19. What protects the advance prints after PS15. Until then the page says only what is true today |
| L | "Next steps" gets a step before payment | Today step 2 is "Approve the written quote and pay the 50% advance". New step 2: "See the design on a 20-minute call, or at our office in HiLITE Business Park." Whether the call may also show software our team runs is PS20. It becomes the second call to action beside "Start this project" |
| M | One choosing question in the FAQ | It carries the buyer's "best" phrase in a neutral question that ranks nobody (section 6) |
| N | The stray H2 | A sample screen's title is not a page heading (lint L16) |
| O | Links in and out | 4.1.6 |

**Size.** Lintora's page has about 62 KB of room before the lint's warning. D, E and F together must stay under 40 KB, and E replaces text that is already there. The hero repeats the first sample screen, which is the place to save bytes if needed.

**In code.** The H3 of a module block is `needs[].module` in each content file (`src/content/proposals/types.ts`, line 89). Add two optional fields to that entry, `heading` (the search-worded H3) and `anchor`; the short `module` label stays for the coverage table and the screens. D and E are two new typed blocks on `OpenProposal` (`fit` and `builder`), so the three pages cannot drift into free text.

#### 4.1.2 Titles, H1s and descriptions (all measured)

The "custom" titles for Lintora and Odanta are not a trade: each contains the whole head phrase, which Lintora's live title does not. The pages went live at 19:35 tonight and are most likely not indexed, so this is the cheapest moment to change them. The three-condition, 28-day title test of the first version is dropped for these two. From here on the rule is one change per page, then hold for 28 days.

| Page | Now (live) | Release 1 |
|---|---|---|
| PP1 title | "Lintora: Construction ERP for Contractors and Builders" (54) | "Custom Construction ERP Software for Contractors: Lintora" (57, absolute) |
| PP1 H1 | "Lintora: construction ERP for contractors, builders and interior fit-out firms" | "Custom construction ERP software for contractors, builders and interior fit-out firms: Lintora" |
| PP1 description | "Lintora, construction ERP from INR 1,40,000: leads, BOQ estimates, team boards, purchases, labour, equipment, accounts, a client portal, WhatsApp updates." (154) | "Lintora, a custom construction ERP we build for your firm, from INR 1,40,000: BOQ, RA bills, labour, purchases, accounts. No firm runs it yet. See the screens." (159) |
| PP2 title | "Odanta: Dental Clinic Management Software" (41; 54 rendered) | "Custom Dental Clinic Management Software: Odanta" (48, absolute) |
| PP2 H1 | "Odanta: dental clinic management software, built for your clinic" | "Custom dental clinic management software, built for your clinic: Odanta" |
| PP2 description | "Odanta, custom dental clinic software from INR 1,00,000: calendar, billing, stock, reminders and a patient app; AI as add-ons. By the team behind Xale CRM." (155) | "Odanta, dental clinic software we build to order, from INR 1,00,000: calendar, billing, stock, reminders, a patient app. No clinic runs it yet. See the screens." (160) |
| PP3 title | "Tailora: Pet Care Management Software for Vets and Groomers" (59) | "Pet Care Management Software for Vets and Groomers: Tailora" (59, absolute) |
| PP3 H1 | "Tailora: pet care management software, built for your business" | "Pet care management software for vet clinics, groomers, boarding and pet shops: Tailora" |
| PP3 description | (155) | "Tailora, pet care software we build to order, from INR 1,00,000: one pet record and one bill across clinic, grooming, boarding and shop. Not in use yet." (152) |
| PP4 title | "School Transport Management System, Kuwait: Proposal" (52) | No change |
| PP4 H1 | "Student and Driver Management Platform" with the line "A transport management system for a student transport company in Kuwait" | "SafarDesk: a school transport management system for a student transport company in Kuwait". The old name moves to the small line above it |
| HUB title | "Software Proposals, Prices and Sample Screens" (45; 58 rendered) | "Software We Design and Build: Screens, Scope and Prices" (55, absolute) |
| HUB H1 | "Proposals. Software proposals with the scope, sample screens, timeline and price" | "Software we design and build: four ready designs, each with its screens, scope and price" |
| HUB description | (156) | "Four software designs from Marketlube, built to order: construction ERP, dental clinic, pet care and school transport. See the screens, scope and price of each." (160) |

Every price figure prints from `prices.ts`, never typed. No title, H1 or description states an unbuilt feature in the present tense.

**One owner for each "custom" search**, so our own pages do not trade places:

- "custom [trade] software" belongs to the product page. So the live post DN7 is retitled from "Custom Dental Software or a Monthly Plan? How to Decide" to **"Monthly Plan or Custom Dental Software? How to Decide"** (53), and the held post CN7 keeps its lead, "Construction ERP or a Site App?".
- "custom erp software" and "custom erp development company" belong to `/services/erp-development`. That page is on a 90-day exit test (fewer than 20 impressions in 28 days merges it). Two product titles with "custom" in them will take some of its impressions, so its test is judged on the query group across all our pages, not on the one address.

#### 4.1.3 The buyer's words as headings (the test that costs no address)

Today the module blocks are H3s with no anchor and no search wording, and the feature phrases this plan tracks appear 0 times on their parent pages. So the tracker would read "absent" for months and tell us nothing, and no feature page could ever be judged against its parent.

| Page | H3 today | H3 in release 1 | Anchor | Phrase it carries |
|---|---|---|---|---|
| PP1 | Subcontractors and RA bills | RA bill and contractor billing software | `#ra-bills` | ra bill software; contractor billing software |
| PP1 | Estimating and BOQ | BOQ and estimating software | `#boq-estimating` | boq software |
| PP1 | Workforce, attendance and payroll | Labour management, attendance and payroll | `#labour-management` | labour management software for construction |
| PP1 | Developer sales | Real estate ERP for builders and developers | `#developer-sales` | real estate erp software |
| PP2 | Billing | Dental billing software: sittings, advances and dues | `#dental-billing` | dental billing software |
| PP2 | Calendar and front desk | Dental appointment software: calendar and front desk | `#appointments` | dental appointment software |
| PP2 | Stock | Dental inventory and stock | `#dental-inventory` | dental inventory management software |
| PP3 | Clinical | Veterinary clinic software: visits, vaccines and prescriptions | `#veterinary-clinic` | veterinary clinic software |
| PP3 | Grooming | Pet grooming software: the board from booked to picked up | `#pet-grooming` | pet grooming software |
| PP3 | Boarding and daycare | Pet boarding and kennel software | `#boarding-kennel` | kennel management software |
| PP3 | Stock and shop | Pet shop billing and stock | `#pet-shop-billing` | pet shop billing software |

Rules for these headings: at most four renamed on a page; the wording must read as a plain label; the first sentence under each says it is part of the product ("part of Lintora Core" or "an add-on, from ..."). PP4 keeps its seven headings, because they are one buyer's own needs; it gains anchors only. PP5 carries buyer-worded headings from the start.

**How the test is read.** 28 days after a parent page is indexed, Search Console's query report for that page shows whether it appears for each phrase and at what position. A feature page is justified only if the phrase has demand and the parent is not already shown in positions 1 to 20 for it (gate test 6 in 8.1).

#### 4.1.4 The three open pages, one by one

| Field | PP1 Lintora | PP2 Odanta | PP3 Tailora |
|---|---|---|---|
| Address | `/proposals/construction-erp-software` (live since 11 Oct 2026, 19:35 IST) | `/proposals/dental-clinic-management-software` (live) | `/proposals/pet-care-management-software` (live) |
| Type | Open proposal. The product page, the industry page for construction software, and the custom construction ERP page | Open proposal: the product page and the industry page for dental software | Open proposal: the product page and the industry page for pet care software |
| Main phrase | "construction erp software": 1K to 10K a month in India, 10 to 100 in Kerala, the UAE and the five other Gulf states together (Keyword Planner, Google only, run 8 Oct 2026). The long aim, 12 months or more and uncertain: on web search the head holds lists and vendors and no custom builder. Near aim: "custom construction erp" (not measured; set C4). Builders hold the custom searches (39 of 50 results across five; `patterns.md` 3.2; 11 Oct 2026; web search, not Google's order), and 60% of those results sit on a top 1 million domain (`demand.md` 3.2), so "custom" goes in because it is true, not as a ranking promise | "dental clinic management software" (not measured; set DN-A). Near aim: "custom dental software" (tracker rows K187 and K207 move from DN7 to this page) | "pet care management software" (not measured). The weakest head of the four: 10 of 10 results are lists and directories, and Google completes it with "system project source code" (`demand.md` section 7). See the re-aim rule below |
| Only this page carries | The full scope: 380 features (279 core, 71 add-ons, 29 later, 1 rule). 16 sample screens. The seven-country table. Ten price rows in seven currencies. The timeline: a first draft in about 2 weeks, go-live within 8 weeks. New: D, E, the jump row | 282 features (199 core, 33 add-ons, 48 later, 2 rules). 10 sample screens. 26 areas in the coverage table. Seven price rows | 232 features (166 core, 42 add-ons, 23 later, 1 rule). 12 sample screens. Four kinds of business on one record and one bill |
| Proof | Xale CRM, and the ERP that ReelsBuddy runs on, in the published words, each linked to its case study. No construction client is named (decision SD1) | The same, plus ZAJEL as "designed the portal and the app and supported their development" | Xale CRM with its AI and ReelsBuddy's ERP only (its page has no ZAJEL card) |
| Markup | As live: a Service with seven `minPrice` Offers and a BreadcrumbList. A VideoObject the day the film exists | As live | As live |
| Links in | The hub. The footer. The ERP page (one sentence). The software page's proposals line. `/industries/construction-interiors` (one sentence). `/pricing` once its rows are listed. Each construction post as it goes public | The hub; the footer; the software page; `/pricing` (three links today); DN7, DN1, DN2 and DN8 (live); the ERP page's new sentence | The hub; the footer; Lintora's page today. To add: the ERP and software pages, Odanta's "other software" block, `/pricing` after PS19, and its posts as each goes public |
| Links out | CN7, CN1 and CN5 as each goes public. The guides, through the country table. The hub. A child page if one opens | DN7, DN8; the guides through the country table; the other three products | P5, P4, P6 as each goes public; the other three products |
| Rule or lint | None | None | None |

**Tailora: one decision before anything else is built for it (PS24).** Two questions sit under this page.

1. **Which search does the page own?** Set P1 of the Planner run answers it, most likely on 12 to 14 Oct (set P2 holds the segment words).
   - **If the vet phrases win** ("veterinary clinic software" or "veterinary practice management software" measures at least one band above "pet care management software" in India): the page is re-aimed in the next release. Title "Veterinary Clinic Software, Built to Order: Tailora" (51, absolute). H1 "Veterinary clinic software for clinics that also groom, board and sell: Tailora". Description "Tailora, veterinary clinic software we build to order, from INR 1,00,000: visits, vaccines, bills, grooming and boarding on one pet record. Not in use yet." (155). If the page is still not indexed that day, the address changes too, to `/proposals/veterinary-clinic-software`, with a 301 from the old one, done once. If it is indexed, the address stays. Grooming, boarding and the shop stay as sections. Then there is no S-T1: one strong page, not a weak parent and a child for the same search.
   - **If they do not:** the page stays as it is in release 1, and S-T1 remains a later candidate.
2. **The name.** Tailora's own research said "Do not use": a business app for tailors already uses the name and a pet goods brand appears to (`docs/research/pets-2026-10-11/seo.md`). To a buyer it also sounds like tailoring. You waived the trademark searches on 11 Oct, and that stands. Default: the name stays, every title puts it last so a change is cheap, and no Tailora child page, new Tailora post title or film carries the name until you confirm it. The fallback on file is Faunly.

#### 4.1.5 SafarDesk: one address at a time

SafarDesk is the one product with a real buyer, and the first version of this plan parked it. The search critique showed why two pages would be one page twice: the open page was specified as "the same nine modules" with new sample data, and 44% of the Kuwait page's main text is sample data (2,163 of 4,876 words, the critique's count). The buyer critique showed why waiting is wrong too: after 9 November a bus operator would find only a closed quote for someone else.

So: **build the open page before 9 November, hold it, and switch on the day.**

| Step | When | What |
|---|---|---|
| 1 | Now | Ask PS17: did the Kuwait buyer accept? It is the only real brief we have |
| 2 | Release 1 | PP4's H1 carries the product name and the phrase (4.1.2). Links in from `/industries/education` (one sentence), the hub and the footer. Nothing else on PP4 changes |
| 3 | By 5 Nov | PP5 is built and held (noindex, out of the sitemaps). It needs your price (below) |
| 4a | On your "yes, they accepted" | PP4 becomes the customer's story, only with their written consent: what they asked for, what was built, in their words. PP5 opens as the product page and links to it. Two addresses, two different jobs |
| 4b | On 9 Nov with no acceptance | PP5 opens. PP4 redirects to it with a 301. The Kuwait brief lives on as one section of PP5 with its own facts: the fleet size, the seven needs, the week, the currency |
| 4c | On 9 Nov with no price set for PP5 | PP5 cannot open. PP4 stays the only SafarDesk page, and its top line says the quote closed on 9 November |
| 5 | After the switch | The tracker rows K241 to K248 point at the address that is open |

**PP5, the open page.**

| Field | Spec |
|---|---|
| Address | `/proposals/school-transport-management-software` |
| Title | "School Transport Management Software: SafarDesk" (47; 60 rendered) |
| H1 | "School transport management software for the company that runs the buses: SafarDesk" |
| Description | "SafarDesk, school transport software we build to order for bus operators and schools: fees and dues, trips, drivers, payroll, vehicle costs. Not in use yet." (156) |
| Main phrase | "school transport management system" and "school transport management software" (not measured; set T1; the neighbour "school management software" is 1K to 10K in India). On web search 19 of 20 results are a school ERP's transport module page, written for schools. Almost nothing is written for the company that owns the buses (`demand.md` section 8, row 10) |
| What makes it more than PP4 with new sample data | Sections D and E, written for the bus company. India's rules for school vehicles, each read at its source first (today they are search extracts). A fee, payroll and vehicle-cost flow described in words, not only shown in screens. Its overlap and own-facts checks leave out sample-screen text (8.2), so new sample data alone cannot pass them |
| Proof | Xale, ReelsBuddy's ERP, ZAJEL, Skymark's first CRM, and "we wrote this design first for a transport company in Kuwait" |
| Markup | Service with one `minPrice` Offer for each currency that has a figure |
| **The price, for your yes or no** | **I propose: SafarDesk Core from INR 2,50,000, the figure and the nine modules of the Kuwait quote, with care from INR 2,000 a month from month 4.** Reason: it is the only price a real buyer has seen, and an open page must not undercut a live quote before 9 November. If you want a lower "from" for a smaller fleet, give me the fleet size and the figure. The Gulf figures are yours to set; I will not convert. Until you set them, PP5 prints rupees only |

#### 4.1.6 Links to add in release 1 (the island fix)

| From | To | Form |
|---|---|---|
| The footer, on every page | The four product pages and the hub | One heading, "Software we build", with four links in the buyer's words: "Construction ERP software", "Dental clinic software", "Pet care software", "School transport software", and "All designs" to `/proposals`. Our site-wide lists rule allows it: all five pass their gate (SEO-PRACTICES 5.2). No buyer looks for a "proposal", so that word is not the link. "Marketlube products" fails the `own-brand` lint, so it is never the heading |
| `/services/erp-development` | The four product pages | One short paragraph, one sentence each ("a construction ERP we have scoped, with a price"). Never an industry heading (construction plan, `seo.md` 5.8) |
| `/services/custom-software-development` | Tailora and Lintora | Add both to the line that already names SafarDesk and Odanta |
| `/industries/construction-interiors` | Lintora | One sentence: "Need software, not marketing? See Lintora" |
| `/industries/education` | SafarDesk | One sentence, the same pattern |
| Each open proposal's "other software" block | The other three | Today Odanta links only SafarDesk, and Tailora does not link Lintora |
| `/services` and the home page's services area | `/proposals` | One line where the software services are listed |
| Never | The held `/industries/healthcare` page | It is noindex (dental plan 7.7) |

`/pricing` links Tailora and Lintora only after PS19 (4.4).

### 4.2 "Why this product" and "why Marketlube": what the two new sections say

**Where it lives: four places, no new address.**

1. Section D on each product page: who it is right for, and when the other option wins.
2. Section E on each product page: built before, and new for you.
3. One decision post per product.
4. The hub, as the long version for all four, and one block on the ERP page.

**Your own example, "why we are the best partners for construction erp custom build".** Lintora's page is that page. Its small line already reads "Proposal · Custom construction ERP software", and from release 1 its title and H1 say so. The first version of this plan argued against a separate page by saying two of our addresses would answer one search, while also finding that the custom search and the head search share no result. Both cannot be true. The honest position is simpler: the custom search and the head search are different result pages, and one page, worded for both, is our best entry for each. The reasons that still hold against a second page:

- A new service page needs three real proof subjects. In construction software we have none, and decision SD1 forbids any line that suggests we built software for the two Calicut builders we market for.
- The ERP page that owns the hiring search is itself on a 90-day exit test.
- "custom erp development in" a city has no data in any of six locations (Keyword Planner, run 8 Oct 2026).

If you still want one, it is PS11: one test page for construction only, decided on 1 Dec with PP1's data, with an exit rule.

#### 4.2.1 Section D, "Who [product] is the right choice for"

Lead with who it is for. The part about the other option comes second and stays: it is what makes the first part believable.

| | Lintora | Odanta | Tailora | SafarDesk (on PP5) |
|---|---|---|---|---|
| **Right for (three to five, each with a number or a screen)** | A firm whose site, purchase and accounts teams each need their own board in every project (screen `boards`). A contractor who bills by RA bill with retention, advance recovery and TDS (screens `subcontractors`, `accounts`). A builder who wants clients to see where the money went, by contract type (screen `client-portal`). A group with companies in two countries. Any number of projects, sites and users in the core price: no fee per user (`construction-core`) | A clinic with visiting dentists paid by share (the sample clinic's 40%, 45% and 35%; screen `accounts`). Treatment billed across sittings on one ledger (screen `bills`). Patients served in Malayalam. A clinic that wants its own WhatsApp number. Any number of chairs and dentists in one price | A business with more than one service: clinic, salon, kennels, shop, on one pet record and one bill (screens `pet-profile`, `money`). A clinic with several vets: no fee per vet | The company that runs the buses, not the school: fees, payroll and vehicle costs in one system (screens `fees`, `payroll`, `vehicles`) |
| **Our own dated counts, where we have them** | None yet. Almost every construction vendor fact on file is a search extract, so this half says less until the vendor pages are read | "Of 108 ranking pages we read on 11 Oct 2026, 10 mention visiting dentists or a share, and 2 work an example. None mentions Kerala's rule on a fee list in two languages." Written as what we found on the pages we read, never "no other software does" | None yet. Every pet care vendor fact is a search extract | None yet |
| **"When the other option is the better buy" (the H3, second)** | "A small firm that only needs attendance, materials and petty cash pays less for a site app" (the pricing file's own finding) | For most clinics with one to five chairs, a monthly plan is cheaper. Over five years Odanta costs INR 2,14,000 before GST against about INR 19,000 to INR 1,08,000 for seven of the eight Indian plans read (vendors' own pages, re-read 11 Oct 2026 by the dental build). The page gives the range and links DN7, which names them | A business with one service (a salon only, a shop only) is well served by one app. No vendor price prints until it is read at the vendor's page | A school that only wants parents to see the bus needs a tracking app, not this |
| **Decision post it links** | CN7 (held) | DN7 (live) | P5 (new) | ST1 (new) |

The heading "Who Odanta is the right choice for" passes every lint. No "best", no ranking of anyone.

#### 4.2.2 Section E, "Who builds it: built before, and new for you"

This is the actual argument for "why us", and it differs by product, so it is not template text. The left column is the parts of this product our team has already built once, each with where to check it. The right column is what we have never built. Each cell uses the published words of the case study or of xale.in, and each sentence is checked against the consent register before it prints. Xale is made by Xale Private Limited: never "our product".

**What may go in the left column** (from `strengths.md` 2.1 and the live Xale case study, read 11 Oct 2026, 19:18 IST):

| Part | Built before by our team | Where a buyer can check |
|---|---|---|
| Leads, follow-ups and sales | ReelsBuddy's ERP: leads and sales (5,408 leads handled on its dashboard, read 28 Sep 2026). Xale CRM | `/case-studies/reelsbuddy` (screens from the live ERP, names blurred). `/case-studies/xale`. xale.in |
| A board that moves work between teams | ReelsBuddy's ERP: the production board (423 cards, read 28 Sep 2026) | The ReelsBuddy case study |
| Accounts | ReelsBuddy's ERP: accounts. On invoicing, the ERP page's own words: "the invoicing we've built so far runs in India" | The ReelsBuddy case study; `/services/erp-development` |
| HR and hiring | ReelsBuddy's ERP: HR and hiring (706 job applications, read 28 Sep 2026) | The ReelsBuddy case study |
| Reports | ReelsBuddy's ERP: reports. Xale: "Report builder where every number opens the leads behind it" | Both case studies |
| Roles and access | Xale: "Five-level access per stage, branch and field" | The Xale case study |
| A portal for the customer's customer | Xale: "A student portal to follow each application". ZAJEL: we designed the customs portal and the app and supported their development (Odanta and SafarDesk pages only) | The Xale and ZAJEL case studies |
| Reminders and rules with a log | Xale: "26 automation actions, retried and logged in plain English" | The Xale case study |
| An assistant on the business's own data (an add-on) | Xale AI, as xale.in describes it: by chat or live voice, Malayalam by default, each answer showing what it looked up | xale.in/ai-crm |
| A voice agent in Malayalam (an add-on) | Xale's telecaller, as xale.in describes it: a call a person starts, which says it is an AI | xale.in/ai-telecaller |

**The right column, per product** (from `strengths.md` 3.1 to 3.4):

| Product | New for you: we have not built this before |
|---|---|
| Lintora | Any construction module: BOQ and estimating, RA bills and retention, equipment, site reports. A camera relay. A Gulf salary file. An e-invoicing link outside India. An offline-first app. Arabic screens. Payroll (no past work of ours is published). The base itself is not built yet |
| Odanta | Any dental module: the chart, treatment plans, stock by batch and expiry. A connection to NABIDH, Malaffi, Riayati, NPHIES, eClaimLink or Shafafiya. Hosting inside the UAE or Saudi Arabia. An Arabic screen or voice. An AI call that a rule starts. The base is not built yet |
| Tailora | Any pet care module: clinical notes, the grooming board, the kennel map, the shop counter. Everything on Odanta's list that applies, and a lab machine link. A practising vet has not yet read the vaccine post. The base is not built yet |
| SafarDesk | Payroll as published past work. A KNET connection. Live vehicle tracking. Arabic screens. Hosting is in Mumbai, not Kuwait |

**Under the table, the checks a buyer can make**, in these words or closer to the source:

1. Open xale.in, and read the two case studies. ReelsBuddy's ERP is private: the case study shows its screens with names blurred, and the system itself is not open to visitors.
2. Click the sample screens on this page. They are a design with made-up data, not a running system.
3. Ask for a 20-minute walk-through before you pay anything (the new step in "Next steps").
4. Pay the second half only after your own team has tested your system and approved it.
5. What protects the first half: the sentence you choose in PS15. Until then, nothing is added here.

**Not printed:** "We sell both kinds, so we will tell you which one you need." Marketlube does not sell Xale; Xale Private Limited does, and "our own product" near "Xale" fails the build. What may print, after a consent register row (PS12), is xale.in's own sentence about its price ("Per workspace ... There is no per-user licence", from ₹499 a month; read 11 Oct 2026 by the strengths stage), as xale.in's words.

#### 4.2.3 HUB: the partner page

| Field | Spec |
|---|---|
| Address | `/proposals` (live, indexable since 11 Oct 2026, 19:35 IST, 209 words) |
| Title, H1, description | 4.1.2 |
| Main phrase | None. It is the browseable top of the set and the long answer to "why this team". It is not counted as a ranking page, and it must not compete with `/services/erp-development` for "custom erp" searches |
| Only this page carries | "Why we publish the design and the price before you pay." "How it works": the design, your changes, the walk-through, the build, your test, the second payment. A card for each product with its "from" price and what its core covers. The long "Built before" table for all four, and the shared "New for you" list (`strengths.md` 3.5). Target: 600 words or more of its own |
| Proof | Xale and ReelsBuddy's ERP, by link. The four designs themselves |
| Markup | As live: CollectionPage with an ItemList. No Offers |
| Links | In: the footer, `/services`, the ERP and software pages. Out: the four pages |
| Rule or lint | None. If it prints "from" figures, it joins the price lint's list (L13). The cards say "designs", never "Marketlube products" |

### 4.3 Features: headings first, then one trial page

**Step 1, now: the coverage table and the renamed headings.** The coverage table on each product page is the features hub, not a new address. Its anchor is `#coverage`, and each row links the module block it belongs to (4.1.3). A search such as "dental clinic software features" is answered by checklists and guides (8 of 10 results for "dental clinic software features checklist" are guides; `patterns.md` 3.1), so the "features" and "modules" searches belong to a checklist post: CN11 for construction (new), DN9 for dental (planned). Then the decision post keeps only its decision table, so three of our pages do not carry the same module list.

**Step 2, later: one trial feature page, called a bet.** The evidence for it, all from web search on 11 Oct 2026, not Google's order:

| Search | What holds the first 10 | Reading |
|---|---|---|
| ra bill software | 10 of 10 are sellers of software that runs today; 9 are that seller's page for the module | A page is the right kind of answer. But the searcher is shopping for a product he can sign up for, and we offer a design built to order from INR 1,40,000. That is the bet |
| construction labour management software | 5 of 10 are module pages | Possible |
| dental billing software | 8 of 10 are product pages (dental read, morning of 11 Oct) | Possible, once its facts have one home |
| dental appointment software | 7 of 10 are product pages | Possible, but two planned posts sit close to it (DN10, DN11) |
| school bus fee management software | 9 of 10 are a school ERP's transport page, written for schools | Not our buyer. SafarDesk is for the company that runs the buses (4.5) |
| ra bill format | Templates and how-to posts | A post (CN5 has it), never a page |

No volume is measured for any of these. The Planner prompt (`cowork-kp-product-pages.md`) covers them.

The first version planned three trial pages, one per product, from 17 Oct. This version plans **one in all**, at the earliest when its parent has 28 days of Search Console data, which is mid November. The reasons are in 8.1.

#### 4.3.1 What every child page must carry

1. **A search of its own**, and a buyer who would pay our price for it (gate tests 1 to 4 in 8.1).
2. **Two or more sample screens that no sibling child uses**, declared by id in the registry, shown in full, labelled "Sample data".
3. **The module's own substance:** how the work flows through it step by step, its fields, who does what and who approves, what it exports, and what a person still does by hand.
4. **One worked example**, in sample numbers. Sample numbers do not count as facts (8.2).
5. **What is in the core and what is an add-on** in this module, with the price line from `prices.ts`.
6. **Who it is not for, in the first screen**, and that the module comes inside the product's Core and is not sold alone.
7. **At least 700 words that are not on the parent**, and at most 20% shared text with the parent, each sibling and each post in the product's cluster. Both are measured with sample-screen text and worked-example numbers left out.
8. **Outside rules by link, not by copy.** Each outside rule or price has one home on our site (4.7). The child gives one sentence and a link to that home.
9. **The parent's honesty line in its first 150 words**, and a small line above the H1 that says what it is: "Part of Lintora · Custom construction ERP software, built to order".
10. **No unbuilt feature in the present tense** in the title, H1 or description. The body says "is designed to".
11. **A link up** to the parent's matching block and its price section, and across to at most two siblings.

**What the parent and the post give up when a child opens.** The parent's module block becomes a summary of at most 80 words with a link to the child, and its heading becomes that link's text. The matching post's product section becomes a two-line box with one link. Without this, the child is a third copy.

**Markup for every child page:** a WebPage that is `isPartOf` the parent page and `about` the parent's Service, and a BreadcrumbList of four levels (Home, Proposals, the product, the child). No new Offer, because the price has one home, the parent. Never Product, SoftwareApplication, AggregateRating, Review, FAQPage or LocalBusiness.

#### 4.3.2 F-L1 RA bills (the front-runner for the trial)

The first version gave this page a worked RA bill, retention, advance recovery, TDS, the 45-day rule and UAE VAT as things "only this page carries". All of them are already in the held post CN5 (3,958 words; its H2s include "A sample RA bill (a made-up example)", "Retention: how much is held, and when it comes back" and "Mobilisation advance and its recovery"). So the page is redefined. The rules and the sample bill stay in CN5. F-L1 is about the module.

| Field | Spec |
|---|---|
| Address | `/proposals/construction-erp-software/ra-bill-software` |
| Title | "RA Bill Software for Contractors, Built to Order: Lintora" (57, absolute) |
| H1 | "RA bill software for contractors: how Lintora is designed to take a bill from measurement to payment" |
| Description | "RA bills in Lintora, a construction ERP we build to order: retention, advance recovery, TDS and back-charges on one bill. A design, not in use yet. See price." (158) |
| Main phrase | "ra bill software". Also "contractor billing software", "subcontractor billing software", "construction billing software". None measured (set C2). Google suggests all four (autocomplete, 11 Oct 2026) |
| Who pays our price for this, and why (gate test 4) | A contractor's accounts team that already needs the rest of Lintora: bills that draw on the same measurements, purchases and labour as the site teams. A firm that wants only a billing tool pays less for one, and the first screen says so |
| Only this page carries | The flow: measurement book, bill, checks, certificate, payment, retention ledger. The fields on each step. Who raises, checks and approves, and the approval limits. What is locked after certification. What it exports (PDF, Excel, a hand-off to the company's e-invoicing provider: "it is not an e-invoicing engine of its own"). What is core (RA bills, the ledger, the TDS working) and what is an add-on (online payments, `construction-paylink`). The price line |
| Screens of its own | `subcontractors`, `accounts` |
| What it links instead of repeating | The rules and the sample bill: CN5. Kerala's cess: CN2. Costs: CN1 |
| Proof | The two screens. Xale and ReelsBuddy's ERP, one linked sentence each. The gap, said plainly: no contractor runs it, and "the invoicing we've built so far runs in India" (the ERP page's own words) |
| Reader before it opens (PS13) | A chartered accountant or a contractor's quantity surveyor reads the flow here and the sample bill in CN5. People in the trade judge a page like this in seconds by whether the paperwork looks like their own |
| What changes elsewhere on the day | PP1's `#ra-bills` block shrinks to a summary and a link. CN5's "How Lintora handles this" becomes a two-line box. "ra bill software" moves out of CN5's target list; CN5 keeps "ra bill format", "running account bill" and "retention money in construction" |
| Rule or lint | Rule changes 7.1, 7.2b, 7.3 and 7.5, each on your yes. The child checks in 8.2 |

#### 4.3.3 F-O1 Dental billing (second candidate)

Its planned "only this page" list also sits elsewhere today: on Odanta's own page (its content file mentions sittings 7 times and visiting dentists 5), in DN1 (the shares with 40%, section 39, the fee list), in DN2 (0% VAT) and in DN7 (the search critique's count). So no dental billing page opens until those facts have one home each (4.7). If the Planner run shows its phrase group well above Lintora's, it becomes the trial instead of F-L1.

| Field | Spec |
|---|---|
| Address | `/proposals/dental-clinic-management-software/dental-billing-software` |
| Title | "Dental Billing Software, Built to Order: Odanta" (47; 60 rendered) |
| H1 | "Dental billing software: how Odanta is designed to bill a treatment across sittings" |
| Description | "Billing in Odanta, dental clinic software we build to order: treatment in sittings, advances, part payments, dues by age. A design, not in use yet. See price." (158) |
| Main phrase | "dental billing software" (not measured; set DN-K). 8 of 10 results are product pages (dental read, 11 Oct 2026; web search) |
| Who pays our price for this, and why | A clinic with visiting dentists paid by share, or a group with branches: the cases where a monthly plan's billing falls short. A single-chair clinic is told to read DN7 first |
| Only this page carries | The flow of one treatment plan through sittings, bills, an advance, part payments and dues by age. The visiting dentist's share statement, step by step. Roles and approvals. Exports. What is quoted and not priced: insurance e-claims |
| Screens of its own | `bills`, `accounts` |
| What it links instead of repeating | Kerala's fee list rule: DN1. Tax by country: DN2 and the page's country table. Costs: DN8 |
| Reader before it opens | A practising dentist or a clinic manager |
| Write, never | "We found few pages that show this" (10 of 108 mention a share, 2 work an example), never "no other software does" |

#### 4.3.4 The other candidates

These are not specified in full, because none can open before the trial page has shown its numbers. Titles and descriptions are measured so they are ready.

| ID | Address under its product | Title | Description | Screens of its own | State |
|---|---|---|---|---|---|
| F-L2 | `boq-estimating-software` | "BOQ and Estimating Software, Built to Order: Lintora" (52) | "Estimates in Lintora, a construction ERP we build to order: BOQ rate analysis, a margin floor and a client quotation. A design, not in use yet. See the price." (158) | `estimate` only. It needs a second (the client quotation) before it qualifies | Later |
| F-L3 | `labour-management-software` | "Construction Labour Management Software: Lintora" (48) | "Labour in Lintora, a construction ERP we build to order: attendance gang by gang, wage slips and welfare numbers. A design, not in use yet. See the price." (154) | `workforce`, `site-report` | Later. Kerala's cess and guest worker facts stay in CN2. Wage slips in Malayalam and Hindi are drafts until a native speaker checks each |
| F-O2 | `dental-appointment-software` | "Dental Appointment Software with Reminders: Odanta" (50) | "Appointments in Odanta, dental clinic software we build to order: a calendar by chair and dentist, reminders as rules you can read. A design, not in use yet." (157) | `calendar`, `automations` | Later, and only if it does not overlap DN10 and DN11 |
| S-T1 | `veterinary-clinic-software` | "Veterinary Clinic Software for Multi-Vet Clinics: Tailora" (57) | "Tailora for vet clinics with several vets or branches, built to order: visits, vaccines, prescriptions and bills on one pet record. A design, not in use yet." (157) | `consultation`, `pet-profile` | Only if PP3 is not re-aimed (4.1.4), after Tailora's outside facts are read at source and a vet has read it |
| S-L1 | `real-estate-erp-software` | "Real Estate ERP for Builders and Developers: Lintora" (52) | "Lintora for builders and developers, built to order: unit grid, bookings, payment plans, demand letters and RERA reports. A design, not in use yet. See price." (158) | None today | Held until Developer sales has two sample screens. Its price is Lintora Core plus Developer sales, summed by code from the two rows (INR 1,40,000 and INR 2,00,000 today) |

Never a CRM module page: CRM product searches belong to xale.in (SEO-KEYWORDS section 0, rule 7).

### 4.4 Pricing

Every figure comes from `src/content/prices.ts`. Nothing is typed on a page.

| Where | What | State | To do |
|---|---|---|---|
| Each product page, `#price` | Core, care and each add-on in seven currencies; one `minPrice` Offer per currency; the 50/50 payment terms | Live | Rename the H2 to "[Product] price, in your currency". Add the price-gap answer (PS19), the advance sentence (PS15) and the Gulf year-one lines below |
| `/pricing` | Odanta Core and Odanta care | Live | Tailora and Lintora join **after PS19**, not before. One flag per row (`listedOn`) |
| Cost post, India | DN8 dental (live). CN1 construction (held). P4 pet care (held, re-aimed: 4.6). ST2 school transport (new) | Mixed | Each vendor price is re-read at the vendor's own page on the day it prints |
| Cost post, Gulf | CN10 construction, six countries (held). Dental's Gulf prices sit in DN2 and the planned DN3, DN4 and DN6 | Mixed | Waits with the other Gulf guides (5.6) |
| A price page per product, or per country | Not built, ever | | It would repeat the page's own price block, or be a place-swap set |

**Two questions a buyer will ask before he asks about features. Only you can answer them.**

1. **"Why is this so cheap?" (PS19)** `/pricing` prints, in one table, "ERP: first module" at INR 4 lakh in 8 to 12 weeks, "ERP: four to six modules" at INR 12 lakh in 5 to 8 months, and Odanta Core at INR 1 lakh within 6 weeks (saved copy, 20:04 IST). Lintora Core, a whole construction ERP with 279 core features, is INR 1,40,000 within 8 weeks: your own figure, "from USD 1,500" (`prices.ts`). The page explains it with "Lintora's design, screens and scope already exist." But the working base does not exist either, and its cost is "not estimated" (decisions C23, W2 and PD1). A buyer reads the gap one of two ways: the product price is bait, or the custom price is padded. A draft for you to correct, for one FAQ on each page and one line on `/pricing`:

   > "Why is [product] priced below a custom module on our price list? A custom module starts from a blank page: we study your process, design it and then build it. [Product]'s design is finished and is on this page. We build its base once, at our cost, and set it up for each company. You pay for the set-up around your business. The first companies to order get it while that base is being built, so your quote gives your own dates, and the second half is due only after your team has tested it."

   The same answer needs one thing from you in writing: that the first buyer of each product gets the printed price and the printed time. If that sentence cannot be written truthfully, the price is the problem and no page fixes it.

2. **"What happens to my advance?" (PS15)** The buyer pays 50% before any working system exists: INR 70,000 for Lintora Core, INR 50,000 for Odanta or Tailora Core (live pages, "Next steps"). The pages protect the second half and say nothing about the first, and our rule is never to invent a refund term. Your options: (a) the advance is returned in full if no working draft arrives within the stated days plus a grace period you set; (b) the advance is split, a small part to start and the rest when the buyer has clicked a working draft; (c) no change. Either (a) or (b) would be the strongest sentence these pages could carry, and it costs nothing unless we fail.

**The Gulf "from" figure is not a price a Gulf buyer can buy at, and the page should say so.** "From AED 5,500" is the core. Care in the Gulf is quoted until a shared server runs in that country, the payroll pack and Arabic are separate rows, and e-invoicing links and hosting inside the country are quoted. So each Gulf row gains one worked line. Lintora's exists already in the pricing file: a sample Dubai contractor with a branch, the UAE payroll pack, online payments and live view on three sites comes to **AED 24,000 in year one and AED 48,000 over three years, before VAT, with UAE e-invoicing and hosting inside the UAE quoted on top** (`docs/research/construction-2026-10-11/pricing.md` 6.2). The other countries and products are summed the same way, by code, from their rows. Where a part has no row, the line says "quoted" and gives no total.

**One risk that sits under every price.** INR 1,00,000 and INR 1,40,000 hold only if each product's base is built once at our cost. The first buyer of each product carries that risk with us. The pages say "from" and "your written quote fixes your price", and should keep saying so.

### 4.5 Segments: only where the segment changes the product and the buyer would pay

A new test in this revision: **who pays our price for this, instead of a monthly plan, and why?** If no honest sentence can be written, the phrase stays a heading on the parent. The sellers who hold these searches sell monthly tools: grooming apps start at INR 199 a month (PetBoard) and one vet tool is INR 10,999 a year (Petpriy) (vendors' pages as read by the demand stage on 11 Oct 2026; not re-read). Tailora is INR 2,14,000 over five years before GST (INR 1,00,000 plus INR 2,000 a month from month 4; the buyer critique's arithmetic).

| Product | Segment | Does it change the product? | Would that searcher pay our price? | Page or heading |
|---|---|---|---|---|
| Lintora | Contractors | No. This is the main page | Yes | The page itself |
| Lintora | Builders and developers | Yes. They need the Developer sales add-on (`construction-sales`, from INR 2,00,000): the unit grid, bookings, payment plans, demand letters, a buyer ledger, a buyer portal and RERA reports. "real estate erp software" is 100 to 1K a month in India (Keyword Planner, run 8 Oct 2026) | Yes | A block in section D now, which names the add-on and its price. **S-L1** when the add-on has two sample screens |
| Lintora | Interior fit-out firms | Partly: shorter jobs, an interior BOQ, client sign-offs | Unknown | A block in section D. No page: it has no screen of its own |
| Tailora | A vet clinic with several vets or branches, or one that also grooms, boards and sells | Yes | Yes: no fee per vet, one record across services | The page itself if it is re-aimed; otherwise **S-T1** |
| Tailora | A grooming salon only; a pet shop only; a kennel only | No more than a heading's worth | **No.** The page's own section D sends this buyer to a monthly app | Headings on PP3 (4.1.3). S-T2 and S-T3 are dropped |
| Odanta | One clinic, a group with branches, clinics with visiting dentists | No. A branch is one add-on row | | A short block in section D |
| SafarDesk | The company that runs the buses | This is the product | Yes | PP5 |
| SafarDesk | A school looking for a bus fee tool | No | **No**, unless set T6 shows bus companies search it too | A heading on PP5. F-S1 is held for set T6 |

### 4.6 The posts that support the pages

All are allowed today. What changes in this revision is the order, the pace and what each must fix before it goes public.

| Job | Lintora | Odanta | Tailora | SafarDesk |
|---|---|---|---|---|
| Decision ("which is right for me") | CN7, held | DN7, live | **P5, new** | **ST1, new** |
| Cost | CN1 (India), held; CN10 (the Gulf), held | DN8, live | P4, held, **re-aimed** | **ST2, new** |
| Kerala guide | CN2, held | DN1, live | **P6, new** | None: no Kerala fact on file |
| Features checklist | **CN11, new** | DN9, planned | Later, on evidence | Later, on evidence |
| Gulf guides | CN3 the UAE, CN4 Saudi Arabia, CN6 Gulf payroll, held | DN2 the UAE, live; DN4 Kuwait, DN3 Qatar, DN6 India and the Gulf, planned | P2 Dubai's pet registration, held | PP4 is the Kuwait page |
| Feature guides | CN5 RA bills, held; CN8 site cameras, held for a lawyer; CN9 construction CRM, held (PS26) | DN10 WhatsApp reminders and DN11 recalls, planned | P3 vaccine reminders, held for a vet; P1 Kerala's dog licence, held | None |

**The order.** The decision post and the cost post for each product go first: they are the most defensible posts we have (a cost model, dated prices, "when the other option wins"). Odanta's two are live. Then CN5, CN2 and P6. Everything else waits on readings (9.2 and 9.3). Among the Gulf guides, **one for each product** until that product's live Gulf post shows Gulf impressions over 28 days: DN2 is the test for dental and CN3 will be for construction. That holds back DN3 (Qatar) and DN4 (Kuwait), which you asked for by name on 11 Oct. Say "publish DN3 and DN4" and they go out as soon as their facts are read (PS25).

**The new or changed posts:**

| ID | Slug | Title (measured) | Description (measured) | Main phrase | Before it publishes |
|---|---|---|---|---|---|
| CN11 | `construction-erp-modules-checklist` | "Construction ERP Modules: A Buyer's Checklist" (45; 58 rendered) | (153) "A checklist of construction ERP modules, from estimates and RA bills to labour, equipment and accounts: what to ask any vendor, with a sheet to download." | "construction erp modules", "construction erp features" (set C5) | Its download exists. CN7 then keeps only its decision table |
| P5 | `pet-care-software-one-system-or-apps` | "One Pet Care System or Separate Apps? How to Decide" (51) | (157) "A vet clinic that also grooms, boards and sells can run one system or separate apps. What each costs over five years, what you own, and when apps are enough." | "veterinary software comparison" and the segment wordings (set P5) | Each vendor's own page is read. Today every pet care vendor fact is a search extract |
| P4, re-aimed | `veterinary-software-cost-india` (renamed from `pet-grooming-software-cost-india`, which was never public) | "Veterinary Clinic Software Cost in India (2026)" (47; 60 rendered) | (157) "What veterinary clinic software costs in India in 2026: monthly plans, yearly plans and a custom build, with each price dated and its source linked to check." | "veterinary software price in india" (Google suggests it). One post, one search: grooming prices become one table inside it | Each vendor price is read on its own page. Rewritten, not only checked: it is 1,357 words and our range for a post is 1,500 to 2,500 |
| P6 | `vet-clinic-software-kerala` | "Vet Clinic Software in Kerala: Rules, Records and Prices" (56) | (157) "What a vet clinic's software must do in Kerala in 2026: the dog licence certificate, vaccine records, GST on a bill and Malayalam, with what it costs to buy." | "vet clinic software kerala": a guide is first for it on web search (`demand.md` 4.4) | Every fact read at source; a practising vet reads it; the buying block (5.1) |
| ST1 | `school-transport-software-how-to-choose` | "School Bus Software: ERP Module, Tracking App or Your Own?" (58) | (154) "A school ERP's transport module, a GPS tracking app or your own system: what each does for a school transport company, what each costs, and how to choose." | "school bus tracking software comparison", the operator wordings (sets T5, T6) | Vendor pages read; the Planner run |
| ST2 | `school-transport-software-cost-india` | "School Transport Software Cost in India (2026)" (46; 59 rendered) | (160) "What school transport software costs in India in 2026: tracking apps by the bus, school ERP modules and a custom system, each price dated and its source linked." | "school bus tracking software price in india" (Google suggests it; set T3) | Each price re-read at the vendor's page. "Kuwait" stays out of the title until three Kuwait prices are read at source: today we hold our own quote, a template page and a search extract |

**What every product post must pass before it goes public.** The held posts are further from ready than the first version said.

1. **Sources read, and the page says so truthfully.** 8 of the 10 held construction posts still print that their sources were read as search summaries (32 such lines; CN5: "Most pages could not be opened that day, so we read them as search summaries"; the search critique's count). A post stays held while its front matter or its body carries "search summary", "search extract" or "could not be opened" (lint L17).
2. **A named reviewer with standing in the subject, printed on the post**, or the post quotes and links its sources and makes no statement of its own about the law (PS13). Today 96 of the 106 post files carry one byline, yours (the search critique's count), and the product posts cover dental law, veterinary vaccines, Gulf payroll, Saudi tax and site camera privacy. DN1 and DN2 are live with no named reviewer, so they get a "quotes and links only" pass in release 1.
3. **Its own outline.** All 10 construction posts end with the same three H2s: "How Lintora handles this", "Common questions", "Before you rely on this". The pet care posts share them too. Our rule for education pages is no more than two shared H2s. The product section becomes a short box, not an H2.
4. **One link to the product page, in that box.** 17 of the 18 written posts link their product page twice. Google's doorway examples include "Generating pages to funnel visitors into the actual usable or relevant portion of a site" (Spam policies, last updated 28 Aug 2026).
5. **For a place guide: the buying block** (5.1), and no city name in a title or heading unless PS22 allows it.
6. **The disclosure, as today:** "We build custom [trade] software ([product]), and monthly plans compete with it." Vendors in alphabetical order, dated public facts, no verdicts.
7. **Length:** 1,500 to 2,500 words. The four pet care posts are under 1,500 each (1,357 to 1,480 by my count of the files, front matter included) and are rewritten after their facts are read.

**Two corrections the held construction posts still need** (`demand.md` section 12). CN2 is not first to its ground: SiteSetu published a 3,700-word Kerala guide on 19 Aug 2026 (read 11 Oct 2026). CN1 is not first either: Wizix (30 Jul 2026) and Aasaan (figures "checked in July 2026") have cost guides. CN1 needs the five-year sum and vendor-page sourcing to stand out.

**Two housekeeping notes.** A title with "(2026)" published in November needs the January refresh our own rule sets. And vendor-price posts are capped at 12 with a quarterly re-read (IT plan, D59) by a lint that is not built; this plan adds up to five (CN1, CN10, P4, ST2, P5), and nobody has counted the live total. Count it before CN1 goes out.

Markup for every post: the blog's standard article markup and nothing else (no FAQPage: Google stopped showing FAQ rich results on 7 May 2026, as its documentation updates page says, read 11 Oct 2026 by the patterns stage).

### 4.7 One home for each fact, and one owner for each search

We already keep one home for each proof and each price. The same now holds for each outside rule. A small registry (a table in `docs/SEO-KEYWORDS.md`, and a field the lint can read) names the address that owns it. Every other page gives one sentence and a link.

| Outside fact | Its home | Pages that link instead of repeating |
|---|---|---|
| TDS on contractors, GST timing for works contracts, the 45-day payment rule, VAT on retention in the UAE, the sample RA bill | CN5 | PP1, F-L1 |
| Kerala's 1% workers' cess, guest worker registration, K-SMART permits, K-RERA's quarterly report | CN2 | PP1's country table (one line each), F-L3, S-L1 |
| The Gulf salary file rules and summer work hours | CN6 | PP1, CN3, CN4 |
| The fee list in Malayalam and English (Kerala Clinical Establishments Act, 2018, section 39, as LiveLaw quoted it on 24 Jun 2025; the Act's own text was not read) | DN1 | PP2, F-O1 |
| VAT on dental treatment in the UAE | DN2 | PP2's country table, F-O1 |
| The vet's rabies certificate for a Kerala dog licence | P1 for the pet owner's steps; P6 for what the clinic's system must do | PP3's country table, S-T1 |
| A vendor's price | The product's cost post | The decision post, the product page (a range only) |

**One owner for each search.** Google "generally won't show more than two web page listings from the same site in our top results" (A guide to Google Search ranking systems, last updated 10 Dec 2025; read 9 Oct 2026 by the IT plan). Three of these rows had four or more of our addresses.

| Search | Owner | The others |
|---|---|---|
| ra bill software; contractor billing software | PP1's `#ra-bills` block now; F-L1 only if it opens | CN5 keeps "ra bill format" and "retention" |
| dental billing software | PP2's `#dental-billing` block | No child until the facts have one home |
| custom dental software | PP2 | DN7 leads with the comparison |
| custom construction erp | PP1 | CN7 leads with "ERP or a site app" |
| custom erp software; custom erp development company | `/services/erp-development` | The product pages and the hub do not target it |
| veterinary clinic software | PP3 if re-aimed; otherwise S-T1. Never both | |
| pet grooming software and its price | PP3 for the product; P4 for prices | |
| school transport management system or software | One address: PP4 until the switch, then PP5 | |
| construction erp modules or features | CN11 | CN7 keeps its decision table only |
| construction crm; real estate crm | The live post A5 ("Real Estate CRM for Kerala Builders") | CN9 stays held (PS26) |
| construction software kerala, kochi, calicut | CN2, upgraded in place if it earns it (5.2) | PP1's country table links it |

### 4.8 The first customer: the track the first version left out

The plan said twice that one customer is worth more than any number of pages, and had no step toward one. A customer is also the only thing that unlocks "best", a real place page and a review.

| # | Step | Who | Adds an address? |
|---|---|---|---|
| 1 | **PS17: did the Kuwait buyer accept?** The quote closes on 9 November. If yes, and they consent, SafarDesk gets the one line no page here can otherwise print: a transport company runs it | You | No |
| 2 | **PS16: a first-customer offer for each open product, on terms you set.** It turns "No construction company runs Lintora yet" from an admission into an offer. In return: a case study and a review, by written consent. I suggest no terms; they are yours | You | No |
| 3 | **The walk-through** as the second call to action on every product page (4.1.1, L). Asking a stranger to "start this project" from a search result is a large first step | Release 1 | No |
| 4 | **Trade readers who may become buyers** (PS13). An accountant or quantity surveyor for the RA bill, a dentist for the worked dental bill, a vet for the vet pages. Nobody on a page is named or implied to be a client | You name them | No |
| 5 | **A credit link** from xale.in and from reelsbuddy.co.in to their case studies on marketlube.in (PS27). The four xale.in pages saved tonight do not contain the word "Marketlube" (read 19:19 IST by the strengths stage). You control both sites. I could not read reelsbuddy.co.in's links | You | No |
| 6 | **Films.** SafarDesk has a 58-second tour. Odanta's is being voiced. Tailora and Lintora have stages and no film. A busy builder judges from a one-minute film sooner than from 10,700 words (section 11, lane 10) | Us | No |
| 7 | **A sales line with a decision attached** (10.3) | Us | No |

---

## 5. Places: three options, with numbers

**Said plainly first.** On this plan there is most likely no product page for any city or country before 2027, unless a real buyer in a place asks for a quote. And from marketlube.in the Gulf pages are proof and groundwork, not a route to Gulf buyers (5.6).

### 5.1 Option A, repaired: the rule as it stands (recommended now)

No product page for any place. Places appear in four forms:

| Form | How many today | What makes it honest | What the critiques found, and the fix |
|---|---|---|---|
| A country table on each product page | 3 tables of 7 rows (India and the six Gulf states) | Each row is a rule, a tax line or a hosting fact for that country, with "not legal or tax advice" | The line "not a list of places we serve" is on none of the pages and is dropped (4.1.1, I). Each Gulf row gains a worked year-one line (4.4) |
| Place guides, as posts | 2 live (DN1 Kerala, DN2 the UAE), 7 held, 3 planned, 1 new (P6) | Each carries rules that differ by place, read at source, with a "checked on" date | Three gaps, fixed below |
| City names inside a Kerala guide | DN1 (live) and CN2 (held) are titled "... in Kerala: Kochi to Calicut" | Nothing, today. DN1's own section opens "The rules stay the same" | PS22, below |
| A place in a proposal's own address | 1 (SafarDesk, Kuwait) | A real buyer there asked for that quote. Each further one needs a real, dated brief | Written down as rule 7.4 |

**The three gaps in the guides, and the fixes.**

1. **Six guides print no price of ours.** The held Kerala, UAE and Saudi Arabia construction guides, the Gulf payroll guide and both pet care guides carry none of the product's price figures. The Kerala construction guide names five rival sellers in its "Kochi to Calicut" section and gives one line about us (the buyer critique's read of the files). So a Kochi builder gets the rules and a list of other firms to call. **Fix: every place guide gets a "Buying this in [place]" block:** the product's price in that place's currency from `prices.ts`, the tax line on a bill, what is in the core for that place and what is quoted, where we are and how we work with a buyer there, and the walk-through. This is the rule as written (dental C11: "the local price"), and it is what makes a guide answer "construction software kochi" for someone who wants to buy.
2. **Tailora has no place guide for the buyer.** P1 is a pet owner's search (the dog licence). The clinic owner's search, "vet clinic software kerala", was mapped to a page that never says "veterinary". **Fix: P6** (4.6).
3. **The guides are titled the product and the place** ("Dental Software in Dubai and the UAE", "Construction Software in Saudi Arabia"). The first version said none is titled "[product] company in [place]". True, and it is still a product-and-place title. What keeps a guide from being a doorway is not its title but its substance: rules that change what the software must do in that place, read at source. A guide with no such rule is not written.

**PS22: city names in a Kerala guide.** Principle 2 of our practices bars "city sub-sections without a named local project". DN1 is live with the H2 "Kochi or Calicut: what changes, and what can we do in person?", and its first sentence is "The rules stay the same." So a live post bends a written principle, and the first version did not say so. Two honest ways out:

- **The exception, if you say yes (my suggestion, for Kerala only):** a guide may name Kerala cities in its title and in one section when that section carries at least one fact that truly differs by city. We have one: what we can do in person. Our office is in Calicut; a Kochi firm can be visited by arrangement; a walk-through at HiLITE Business Park is open to anyone who comes. A city body's own rule would be another. Never for a Gulf city, and never a city list.
- **Without your yes:** the rule as written wins. In release 1, DN1 becomes "Dental Clinic Software in Kerala: Rules, Fees and Prices" (56) and CN2 "Construction Software in Kerala: Cess, Permits and Prices" (57), and the city H2 becomes a paragraph. The names come back the day you say yes.

**Option A in numbers.**

- **New addresses:** none for products. Guides at the pace of 9.2.
- **Rules to change:** one line to write down the fourth form (7.4), and principle 2 if the city names stay (7.8).
- **Risk:** low to medium, not "low" as the first version said. The medium part is the block of guides as a whole (9.1), not any one guide.
- **What it gives up:** the exact "[product] software [city]" page, on searches measured at 10 to 100 a month or less.
- **How much to expect from it.** A regional post from an 18-page vet site is first for "vet clinic software kerala"; a Kuwait post is first for "school bus tracking software kuwait"; SiteSetu's Kerala guide is ninth for "construction erp software kerala" (`demand.md` 4.4; web search, 11 Oct 2026, not Google's order). But each of those is a vendor's own guide: Vetmonk sells vet software, QcoTrack sells tracking, SiteSetu sells a site app. Ours come from a growth partner's blog with no customer in the trade. So Kerala guides are a fair bet, and Gulf guides from `.in` are not (5.6).

### 5.2 Option B: one Kerala test, in two forms

The first version defined B as a new page under the product, up to 2 per product and 6 in all. The search critique showed that it could not work as written:

- Its demand test asked for 100 to 1K searches a month in the place, and every place phrase measured is 10 to 100 or has no data (Keyword Planner, run 8 Oct 2026).
- Its other route ("our own guide shows 20 impressions on selling wordings") means Google has already chosen the guide for that search. A new page for the same search would be a second address.
- Its "8 facts no guide carries" would have to be taken out of CN2, which exists to carry Kerala's facts.
- The UAE was allowed only on marketlube.ae, which has no DNS. On `.in` that left Kerala alone.
- Six place editions would take the ledger of 12 city and market slots to 17. It holds 4 indexed pages, 2 planned Calicut pages and 4 waiting for proof today; with SafarDesk's Kuwait page that is 11 (`SEO-KEYWORDS.md` 1.5, as the critique read it).

So "2 per product and 6 in all" is deleted, and B becomes one test, in Kerala, for one product.

**B1, the default when the evidence arrives: upgrade the guide in place. No new address.**

| # | Condition | Number |
|---|---|---|
| 1 | The product's Kerala guide is indexed and shows 20 or more impressions in 28 days on selling wordings ("[trade] software kerala", "... kochi", "... calicut", with "price", "company" or "buy"), at positions 8 to 30 | Search Console, by query |
| 2 | Cowork's Google read shows what holds that search: guides, or sellers' pages | Appendix A, the searches in bold |
| 3 | Then the guide gains: the buying block moved up under the first section, the product's India price column from `prices.ts`, two sample screens, and a title that leads with the selling wording | One change, then hold 28 days |
| 4 | It stays at its address. It keeps every rule it carries | |
| 5 | Exit | If its impressions on the rule searches fall by half in the next 28 days, the title goes back |

One test in all: whichever product's Kerala guide meets condition 1 first. DN1 went live today, so the earliest reading is about 9 to 15 November. No rule changes. Risk: low.

**B2, only on your word: a new address, `/proposals/construction-erp-software/kerala`.**

This is the page you may be picturing. The honest description is that it is B1 at a new address:

- Kerala's facts can live in one place only (4.7). So CN2's substance moves to the new page and CN2 redirects to it, or the new page has nothing of its own.
- It opens only if Cowork's Google read shows sellers' place pages in 3 or more of Google's first 5 for the Kerala searches, with no guide above them. If Google's first five are sellers' copied place pages, that is also evidence that doorway pages rank there today, in a year with four spam updates, so it is a weak thing to build on.
- Demand floor: 10 to 100 a month in Kerala, which "construction erp software" already shows.
- It takes the last free slot of the 12 (11 are used or promised today).
- One page. Never a city. No second page before the first has 28 days of data. It exits at 90 days: not indexed, or under 20 impressions in 28 days, and it redirects back.
- **Rules to change:** six passages (dental C11 and its twins in the pet care and construction plans; the proposals note in SEO-KEYWORDS section 3; a new "place edition" gate beside the three-local-projects gate in SEO-PRACTICES 2.4; the IT plan's "no custom X in a place" line), and a gate in code.
- **Risk:** low to medium. It is one page with Kerala-only facts, in a state where we have an office.

I do not recommend B2 over B1: it changes six rule passages to buy the shape of an address, and I have no evidence that the shape ranks better on Google. It is your call.

### 5.3 Option C: the full grid (not recommended)

A page for each product in each place.

| | Number |
|---|---|
| Places our own never-lists name | 13: Kerala, Kochi, Calicut, Dubai, the UAE, Abu Dhabi, Qatar, Doha, Kuwait, Saudi Arabia, Riyadh, Oman, Bahrain |
| Product by place | 4 by 13 = **52 pages** |
| With feature and price pages by place (3 features and 1 price page each) | 4 by 13 by 5 = **260 pages** |
| What sellers who do this have | Inniti 124 place pages (43% of its site). XR Softwares about 2,000. Codingclave 974 across 55 cities (sitemaps read 11 Oct 2026) |
| How alike their pages are | 58% to 98% shared text across 13 measured sets. Inniti's Chennai and Mumbai pages 94.7%; In4Velocity's Qatar and Kuwait pages 97.6% (`patterns.md` section 5) |
| Our site today | 198 addresses in the sitemaps; 34 indexed on the last reading (Search Console, data of 4 Oct 2026) |
| Demand for the phrases | 10 to 100 a month or no data. Google suggests nothing at all for "construction erp kochi" or "construction erp oman" (autocomplete, 11 Oct 2026) |

**The risk, plainly.**

1. **It is the example Google names.** Doorway abuse includes "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page" and "Creating substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy". Scaled content abuse applies "no matter how it's created". The consequence: "Sites that violate our policies may rank lower in results or not appear in results at all." (Spam policies for Google web search, last updated 28 Aug 2026; read 11 Oct 2026.)
2. **Google is acting on spam this year.** Four spam updates in 2026 so far: 24 March, 24 June, 18 August and 24 September (Search Status Dashboard, read 11 Oct 2026).
3. **Even without a penalty the copies would not count.** "If Google finds multiple pages that seem to be the same or the primary content very similar, it clusters them together" and picks one (What is canonicalization, last updated 20 Aug 2026).
4. **We have nothing a city page could say.** No client in any of these cities, and no rule differs between Kochi and Calicut. Your own words of 8 Oct: "Near-duplicate city pages can be treated by Google as doorway pages and hurt the site."
5. **The cost lands on the whole domain.** "Site-wide signals and classifiers are also used" (ranking systems guide, last updated 10 Dec 2025). And "Google generally applies a presumption that individual pages (including new pages) match the overall quality of other pages on the domain" (Spam policies). That includes the pages that already rank first.
6. **Where copies do rank, we would not.** They rank on Bing and DuckDuckGo. Bing has indexed our home page and nothing else (`patterns.md` 3.4, 19:47 IST). Bing is about 2% of searches in India and 4% in the UAE (StatCounter, September 2026, as the IT plan quotes it; not re-read).
7. **It would add 26% to 131% more addresses** to a site where indexing is the limit.

**The honest unknown:** nobody has read Google's own order for these searches.

**Rules it would drop:** about a dozen passages, both geo gates, the cap of 12 and your own instruction of 8 Oct. **Risk: high.**

### 5.4 Recommendation

**A now, repaired. B1 when a Kerala guide earns it. B2 only on your word. Never C.**

### 5.5 What moves faster than any of this

**A real brief from a place** makes a true place page at once, under rule 7.4. **A first customer** in a place gives a case study, a real place page, directory listings and reviews. Section 4.8 is the track for both.

### 5.6 The Gulf, said plainly

Your main objective since 8 Oct names the UAE, Qatar and the GCC beside Kerala and India (`docs/TASKS.md`, T18). This plan does not reach a contractor in Dubai, and the first version did not say so.

- Not one `.in` site appears in 170 Gulf result places (`patterns.md` 3.4; web search, 11 Oct 2026, not Google's order; the IT plan found the same in 200 slots on 8 Oct). 8 of the 12 place guides aim at the Gulf, and a ninth is half Gulf.
- Our own rule 4 sends Dubai service searches to marketlube.ae, and our keyword map says the deciding thing in every ranking Dubai result is "a verifiable UAE entity and address" (SEO-KEYWORDS section 2, as `rules-and-inventory.md` row 57 quotes it).
- marketlube.ae showed no DNS on 11 Oct 2026, so most likely anyone can still take it (tracker item D42). None of the first version's 15 decisions mentioned it.

So:

1. **PS18 (the tracker's D42): register marketlube.ae now**, whatever is built on it later. It is the only decision in reach that moves the Gulf half of your ask. It is a purchase, not a page.
2. **One Gulf guide for each product** on `.in` until that product's live Gulf guide shows Gulf impressions over 28 days in Search Console. DN2 (live) is the test for dental; CN3 for construction when it goes out. The others wait for that reading, not for a date.
3. **A Gulf row never promises a price it cannot keep** (4.4): the worked year-one line, with "quoted" on every unpriced part.
4. The Gulf rank-tracker rows stay as watch rows only. Rule 4 says Dubai intents on `.in` "are not tracked"; these are read monthly to see if anything changes, and never used to justify a page.

---

## 6. How "best" is handled

**The rule as it stands, kept:** "best", "top" and "#1" never appear in our own titles or H1s. This plan widens the check to H2s, H3s and descriptions on proposal pages, and adds "leading", "No. 1", "award-winning", "trusted by" and "used by" (lint L11). Our files scope the rule three different ways today; this makes it one.

**Said plainly: this plan wins no "best" search, and only tracks them.** "best erp software for construction industry" is 100 to 1K a month in India (Keyword Planner, run 8 Oct 2026). Its results are 10 of 10 lists and directories on big sites (web search, 11 Oct 2026). One FAQ question, about 85% of the way down a page, does not win that. And seven SaaS sites that mass-published lists ranking themselves first lost visibility from mid January 2026, six of them 29% to 49% on Sistrix's US index, by one analyst's count (Lily Ray, 3 Feb 2026; Google has confirmed nothing; she adds that the approach still works for some).

**What stands in for the word, honestly:**

| Where | How |
|---|---|
| Section D on each product page | "Who [product] is the right choice for", with reasons, numbers and screens, and "when a monthly plan is the better buy" |
| Our own dated counts | "Of 108 ranking pages we read on 11 Oct 2026, 10 mention visiting dentists or a share, and 2 work an example." A finding, never "no other software does" |
| The decision post and the cost post | The cost model, dated prices, what you own, how you leave each option. DN7 and DN8 are live |
| The product page's FAQ | One neutral question that carries the buyer's phrase and ranks nobody: "How do you choose the best construction ERP for a contracting company?" The answer is a short checklist, and it says when a site app is the better buy. A live page already does this ("How do you choose the best AI video production company in Kerala?") |
| The rank tracker | The "best" phrases are tracked "to show" against the product page (rows K211, K240 and K251) |

**If you want the word, this is the exact change** (PS5b; default: no). Add one sentence to SEO-PRACTICES 2.5:

> "A decision post may carry the buyer's 'best' phrase in one question heading (for example 'What is the best dental software for a clinic with visiting dentists?') when the answer names the conditions and not a winner, has a method box, and says in its first paragraph that we sell the custom option. Never in a title, an H1, a meta description or markup, and never on a product page or its child pages."

Risk: medium. Google's reviews system covers a seller's own "ranked-lists of recommendations", and it asks for first-hand evidence we do not have. Naming rivals also needs an accuracy check every quarter.

**"Best" in a title, H1 or description of a product page:** high risk, and not offered. It is a claim printed beside its own denial ("No clinic runs it yet").

**What truly unlocks "best":** a customer running the product, a case study they have agreed to, and reviews on a site we do not control. Then "best for clinics with visiting dentists" has something under it. Section 4.8 is how we get there.

---

## 7. Rules to change, word for word

**Release 1 changes no rule text.** It ships fixes only. Each row below marked "your yes" waits for your explicit answer: the rule as written stays until then, and nothing that depends on it is built.

| # | Rule today | Where | The change | Needed for | Your yes? | Risk |
|---|---|---|---|---|---|---|
| 7.1 | "Never: ... wording variants as pages, feature sub-pages of the proposal" | Dental plan 7.7; pet care `seo.md` section 7; construction `seo.md` section 7; the "Never" lines of waves 5, 6 and 7 in SEO-BLOG-PLAN | "A feature gets a page only through the child gate (product SEO plan, 8.1). A wording variant is still never a page: a feature is not a variant when Google's first page for it shares 2 or fewer URLs with the product's." | A feature page | **Yes** (PS2) | Low to medium, behind the gate |
| 7.2 | "Never as pages: industry-by-product pages" | IT plan 2b.3 | "... except a segment page under a product we have designed and priced, through the child gate, for a buyer who would pay that product's price. Never for a trade where we have no design, and never for a one-service buyer." | A segment page | **Yes** (PS3) | Low to medium |
| 7.2b | "a proposal never gets a page per place or per wording" | SEO-KEYWORDS section 3, the proposals note | "... never a page per place (see 7.4 for a real buyer's brief) or per wording. A feature or segment page only through the child gate." | Both | **Yes** (with PS2) | Low |
| 7.3 | A new page needs "≥3 real proof points recorded in the content files" | SEO-PRACTICES 2.3, test 3 | One line added: "A child page of a proposal is part of that proposal. It needs no client proof, carries the same 'no customer yet' line, and counts toward no gate." | Both | **Yes** (with PS2). It removes the proof test for a whole page type, so it is not housekeeping | None for honesty: nothing is claimed. Medium if the gate is ever loosened |
| 7.4 | Nothing written. SafarDesk's Kuwait address is allowed only by a code comment | SEO-KEYWORDS section 3 | "A client proposal written for a real, dated brief may carry the buyer's country in its address (a city only if the brief is for that city). One per product per country. The buyer is never named. It counts inside the cap of 12, and the proposal-family lint applies." | True place pages, one at a time | No: it writes down what is live. It ships in release 2 | Low to medium: it becomes a doorway only if briefs are invented or copied, which lint L5 guards |
| 7.5 | "New money pages (service, city, market) wait for 80% indexed" | SEO-PRACTICES section 4; the scorecard | **Retire it, and say why:** it has been waived three times (D67, D69, and the proposals and hub) and has never held a page back. **Replace it with:** "A new selling page type (service, city, market, proposal child or place page) opens only when (a) its parent, if it has one, has 28 days of Search Console data, and (b) at least half of the addresses older than 14 days in its sitemap group are indexed. No waiver without a dated line in the tracker." | The trial page; honesty about our own rule | **Yes** (PS21) | Low. It is stricter where it matters and it can be met |
| 7.6 | "'Best' does not go in our own titles or H1s" | SEO-PRACTICES 2.5 | Default: no change, and the lint is widened (L11). Optional: the sentence in section 6 | Only if you want the word | **Yes**, for the optional sentence (PS5b) | Medium |
| 7.7 | "No product page for any place, ever" | Dental C11 and its twins | **No change.** B1 needs none. B2 needs the six passages in 5.2 | B2 only | **Yes**, for B2 | Low to medium |
| 7.8 | Principle 2: "no place-name lists, neighbourhood chips or city sub-sections without a named local project" | SEO-PRACTICES section 1 | One line added: "A Kerala place guide may name cities in its title and in one section when that section carries a fact that differs by city (what we do in person from Calicut, or a city body's own rule). Never a city list, and never for a city outside Kerala." | DN1 as it stands today; CN2 | **Yes** (PS22). Without it the city names come out in release 1 | Low |
| 7.9 | The pace rule, still printed: below 70% indexed, new URLs next week are at most max(2, half of those newly indexed) | SEO-PRACTICES section 4 | You set the weekly budget aside on 11 Oct ("publish all"), and the file still prints it. Either the product stream's pace in 9.2 is written in (my default), or the line is struck. One of the two, so the file and the practice agree | Posts | No: 9.2 is the slower choice. Say "publish when ready" to strike it (PS23) | Low at 9.2's pace |

**Never changes:** nothing invented; no ratings, reviews, Product or SoftwareApplication markup; no partner-status wording; no Arabic or Malayalam page without a named native writer; prices only from `prices.ts`.

**Housekeeping found on the way.** The blog plan's wave 7 says "No construction CRM post" and lists CN9, a construction CRM post, in the same section; rule 7 gives CRM product searches to xale.in, and the live post A5 serves the same builders. That is a decision, not housekeeping: PS26, default CN9 stays held. The construction SEO file's summary says eight posts; ten are written.

---

## 8. Gates and lints, so the set cannot rot into doorways

Our own practices file says it best: "A rule that is not enforced by a checklist or by code is not a rule."

### 8.1 The child gate (feature and segment pages)

**Step 0, before any test: the free experiment.** The buyer's words go on the parent as headings with anchors (4.1.3), and Search Console is read by query 28 days after the parent is indexed. A child page is considered only after that reading exists.

Then a child page is indexable only when every test holds. The evidence is recorded in a typed registry and read by the lint.

| # | Test | Where the evidence comes from |
|---|---|---|
| 1 | **Demand.** Its main phrase is at 100 to 1K a month or more in India. Or, for the one trial page only: its main phrase is at 10 to 100 and at least two more phrases of its group are measured at 10 to 100 or more. No bid branch | The Planner run in `cowork-kp-product-pages.md`, dated |
| 2 | **Its own search.** Google's first page for its phrase shares 2 or fewer addresses with the first page for the parent's phrase | Cowork's Google read (Appendix A), signed out, from Kozhikode, dated |
| 3 | **The right kind of results.** 5 or more of the first 10 are a seller's page for that feature or segment (if guides and templates hold it, it is a post). **And at least one of the 10 is not a running product**: a builder's page or a guide. If all 10 are products a searcher can sign up for today, the search is product shopping and the default is no page | The same read |
| 4 | **Price fit.** The registry entry carries one sentence: who pays INR X for this instead of a monthly plan, and why. The page's first screen says who it is not for and that the module comes inside the Core | The registry; the page |
| 5 | **Substance.** Everything in 4.3.1, including two screens of its own and one home for each outside fact | The child checks in 8.2 |
| 6 | **The parent first.** The parent is indexed, has 28 days of Search Console data, and is not already shown at positions 1 to 20 for the child's phrase. For a product's second and third child: its first child is indexed, shows 20 or more impressions in 28 days, and has passed the selling test below | Search Console |
| 7 | **Room, read per address.** No new address in the proposals sitemap group until at least half of that group's addresses older than 14 days are indexed. At most one new child a week. None during a freeze | The weekly reading (10.2) |
| 8 | **Caps.** The trial is 1 page in all. After it: 3 per product, and 8 across the site until 70% of our submitted addresses are indexed | Constants in code |
| 9 | **Never.** By place. A CRM module. A child of a client proposal. A typed price. A page for a one-service buyer | Lints L3 and L13; the registry's `kind` |

**Exit and selling test.** 90 days after it is indexed:

- Fewer than 20 impressions in the last 28 days: it merges back into its parent with a 301 to the matching block.
- 20 or more impressions, but no enquiry and fewer than 10 clicks in those 28 days: it stays as support, and no further child is built for that product until one earns an enquiry. (The 20 is our existing exit line. The 10 clicks is my figure. Change it if you wish; what matters is that a page cannot pass on impressions alone.)
- Two of our pages trading places for one query merge at once.

**Why the gate looks like this. The first version was looser in six places, and the two critiques pulled in different directions on two of them.**

| Point | First version | Now | Why |
|---|---|---|---|
| The parent's 28 days | "The parent is indexed". Trial "earliest 17 Oct", six days after the parents went live | Restored, as both research files asked (`patterns.md` 7.3, `demand.md` 9.3) | A child of a page Google has not yet read cannot be judged against it. Earliest honest date: the parent's indexing day plus 28 days, so mid November |
| The demand floor | 100 to 1K, or 10 to 100 with a bid of INR 200 or more | 100 to 1K; or, for the trial only, three measured phrases in the group. No bid branch | The bid branch was wrong both ways. It let in the lowest volume band for construction, where almost every bid is over INR 200 (INR 240 to 445; Keyword Planner, run 8 Oct 2026), and the exit test would then remove those pages. And it shut out dental, pet care and school transport, whose nearest measured neighbours bid INR 58 and INR 94. The search critique wanted 100 to 1K alone; the buyer critique wanted "any measured demand". Three measured phrases is my middle: it needs more than one thin phrase, and it can supply 20 impressions in 28 days |
| Tests 2 and 3 would pass a city page | True: "construction erp software kochi" has 8 seller place pages in 10 and shares almost nothing with the head search | Unchanged tests, and the reason is now written: tests 2 and 3 show that sellers made pages, not that a page of ours deserves to exist. Only test 9 and lint L3 stop a place page, so both are hard fails that no evidence overrides | |
| Product shopping | Not tested. Test 3 even selected for it | The second half of test 3 | The first version used this reading against the head phrase ("no custom builder in the 10") and not against module searches |
| The stop rule | "None while the proposals group is under half indexed 28 days after its last addition": every new page restarted the clock | Per address: half of the group's addresses older than 14 days | It can now bind |
| The pace table against phase 6 | They disagreed | A product's next child opens on its own first child's data (test 6), plus test 7. The whole site's indexed share no longer blocks it | The buyer critique's point: on the plan's own figures half the site indexed was 10 to 20 weeks away (its arithmetic, on an assumed rate) |

**Honest consequence.** On today's web search reading, "ra bill software" fails the second half of test 3: 10 of 10 are running products. If Google's own first page shows the same, the default is no feature page this year, and the heading on Lintora's page is the answer. I will bring you that reading before anything is built. You can then say "build it as a bet": one page, with the first screen saying it is built to order and not a ready app.

**The route not taken.** The buyer critique proposed a fallback: if Cowork's reads are not in by 16 Oct, build the RA bills page anyway. I have not made that the default. The parent would not be indexed, the page could not be read against Google, and it would join 164 addresses that Google has not indexed. The heading test puts the phrase on a live page this week at no cost. If you want the fast route, it is the second option in PS2: the trial opens as soon as the Planner run and the Google read are in and the parent is indexed, with no 28-day wait. Earliest about 20 Oct. Risk: medium, bounded by the exit test.

### 8.2 The lints: fewer, in stages, and never on a calendar day

The first version added 19 lints, most of them in two releases, and two of them would have failed the build because a date had passed. The SEO lint runs inside the production build (`"build": "... next build && node --experimental-strip-types scripts/seo-lint.mjs"` in `package.json`), so a failing lint is a failed deploy, and you have already had build errors at Vercel. Four rules for every check from now on:

1. **Nothing in the build depends on today's date.** Dated duties go to a report, `scripts/seo-due.mjs`, run by hand every Monday and before each release. It lists: a quote whose `validUntil` has passed, an exit test whose review day has come, a "checked on" date older than 180 days, a "(2026)" title after 1 January. It prints and never fails anything.
2. **Each new check lands as a warning for one release, then fails.**
3. **A check lands in the same commit as the thing it checks.**
4. **The six checks run on the Mac before every push** (section 12), so Vercel only confirms.

"Gap" refers to the four lint gaps listed in `rules-and-inventory.md`, section C8.

**Release 1: two warnings only.**

| ID | Check | What it does |
|---|---|---|
| L10 | `proposal-reach` | Every indexable proposal, and the hub, has at least 3 links from indexable pages outside `/proposals`. Tonight Lintora and Tailora have none. Lands with the links of 4.1.6 |
| L16 | `screen-heading` | No H1 or H2 inside a sample screen. Lands with the fix |

**Release 2, the guards: each as a warning first.**

| ID | Check | What it does | Closes |
|---|---|---|---|
| L3 | `place-slug` | Any indexable address outside the blog, the case studies and the work pages that holds a place word (kerala, kochi, cochin, calicut, kozhikode, thrissur, trivandrum, dubai, abu-dhabi, sharjah, uae, qatar, doha, saudi, riyadh, jeddah, kuwait, oman, muscat, bahrain, manama, gcc, gulf and more) must be on an allow list with its reason. Today: the four market pages and SafarDesk's Kuwait proposal | Gaps 1 and 2 |
| L4 | `geo-cap`, widened | Counts every allowed place address toward the 12, not only addresses with "-company-" or "-agency-" in them | Gap 1 |
| L5 | `client-brief` | A client proposal carries `brief`: the day it was received, the country, the kind of buyer and its consent register row. A place in its address must match the brief. One per product per country. The "quote closed" line is content, changed by hand on the day the due report says so | Invented briefs |
| L7 | `product-cluster` | One registry maps each product to its page, children and posts, and one function replaces the three hand-written cluster blocks. A post that names a product in its front matter must be in that product's cluster. SafarDesk gets a cluster | Gap 4 |
| L8 | `cluster-outline` | Across the posts of a product cluster, and later its child pages: no more than two shared H2s once the product and trade nouns are stripped, and at most one link to the product page per post | The shared skeleton; the funnel |
| L11 | `rank-words` | On `/proposals` and everything under it: "best", "top", "#1", "No. 1", "leading", "award-winning", "trusted by" and "used by" fail in a title, H1, H2, H3, description or the markup's name and description. Whole words only, so "stop" and "laptop" pass, and it does not read body sentences. "Best" is allowed once per page inside an FAQ question. Its tests carry those false-hit cases | Section 6 |
| L13 | `price-consistency` | The hub joins the list of price pages if it prints "from" figures | Typed prices |
| L17 | `facts-checked` | A product post cannot leave "held" while its front matter lists facts still marked as search extracts, **or while its body contains "search summary", "search extract" or "could not be opened"** | Unread facts |

**The child release: only after your yes to PS2 and a candidate that passes. A registry and six checks. No more.**

| ID | Check | What it does |
|---|---|---|
| L1 | `proposal-child-gate` | A registry (`src/content/proposals/children.ts`) holds each child's parent, kind, the ids of its own screens, its price rows, its price-fit sentence and its evidence (the Planner run's date and bands for the phrase group, the Google read's date, addresses shared with the parent, how many of the first 10 are running products, the parent's indexing day and 28-day reading). `proposalChildIndexable()` in `gates.ts` reads it. A child with a missing field is noindex and out of every sitemap; a rendered child with no entry fails the build |
| L2 | `child-cap` | 1 in all for the trial; then 3 per parent and 8 across the site. Raising any of them means editing a named constant |
| L6 | `proposal-family`, corrected | Children join the family: each is compared with its parent, its siblings and the posts of its cluster (20% shared text at most; 5 facts of its own at least). **Text inside sample screens and worked examples is left out of both counts, and a fact counts only when it carries a source link.** Today the check counts any number of two digits or more, so a made-up sample bill yields dozens of "facts", and new sample data alone changes close to half of a page's word sequences (44% of SafarDesk's main text sits inside sample screens). Text marked as template may be at most 25% of a child's main text |
| L9 | `child-links` | The parent links every open child from its matching block. Each child links its parent and at most two siblings |
| L15 | `honesty`, on children | The parent's "No ... runs it yet" line in the first 150 words; "Sample data" on every screen; no present-tense feature verb in the title, H1 or description (a short word list) |
| L20 | `child-screens` | At least two screen ids declared, none of them declared by a sibling child |

The child's markup follows 4.3.1 and is checked by the existing `proposal-ld` lint.

**Built only when a second child is proposed:** a keyword-row check for child pages, and the exit-test register as more than a CSV. From day one the register is a file, `docs/launch/exit-tests.csv` (each child's address, the day it was indexed, its review day), and the due report reads it.

**Only if you choose B2:** a `place-edition-gate` with the conditions of 5.2 as fields.

**How each page type answers Google's doorway questions.** A feature page is a destination only if its flow, fields and screens are on no other page; L6 and L20 are what test that, and they now test substance and not wording. It sits in a browseable hierarchy, hub to product to child. It is not an island (L9, L10). A place page for a city can meet none of these without a client there, which is why none is planned.

---

## 9. Rollout order, and pace against our indexing rate

### 9.1 What we know about indexing, and the risk the first version did not rate

| Fact | Figure | Source |
|---|---|---|
| Indexed at the last reading | 34 of 118 known addresses, 29% | Search Console, data of 4 Oct 2026. The site went live on 2 Oct, so that is its first two days. Your screenshot of 11 Oct, 01:40, showed the same counts (`docs/TASKS.md`, O7) |
| Addresses in the sitemaps tonight | 198. If nothing has been indexed since 4 Oct, 34 of 198 is 17% | My count of the live sitemaps |
| Posts already public | 92 (the blog sitemap lists 100: 92 posts and 8 category pages). 24 are dated 29 Sep and 68 between 5 and 11 Oct | The search critique's count of the sitemap and the post files |
| Bylines | 96 of the 106 post files carry one name. Each post prints "Drafted with AI tools; researched, edited and approved by" its author | The same; `src/components/blog/meta.ts` |
| What the first version would have added | About 28 new product addresses between 14 Oct and 8 Nov, 24 of them posts: 7 to 8 a week | Its sections 3, 4.6 and 9.3 |
| The weekly indexing rate | Unmeasured. The IT plan assumed 4 to 8 newly indexed a week. At that rate the 164 addresses not yet indexed are 20 to 40 weeks of queue | An assumption, and the critique's arithmetic on it |
| Requests | About 10 addresses a day through the daily indexing plan (tracker item G32) | The tracker |

**Why the posts, not the three child pages, were the larger exposure.** Google's words (saved copies, read 11 Oct 2026 by the patterns stage and checked by the search critique):

- Scaled content abuse is "when many pages are generated for the primary purpose of manipulating search rankings and not helping users", "no matter how it's created" (Spam policies, last updated 28 Aug 2026).
- "Did you decide to enter some niche topic area without any real expertise, but instead mainly because you thought you'd get search traffic?" (Creating helpful, reliable, people-first content, last updated 5 Oct 2026).
- "Google generally applies a presumption that individual pages (including new pages) match the overall quality of other pages on the domain." (Spam policies.)
- "if crawl demand is low, Google will crawl your site less" (Optimize your crawl budget, last updated 22 Jul 2026).

The 24 posts are in four trades where we have no customer: dental law, veterinary vaccines, Gulf payroll, Saudi tax, site camera privacy. Publishing is not the limit. Indexing is, and each extra address joins the same queue as the pages that sell. Google has said nothing about this site; this is a judgement from its published wording and our own counts.

**Your word.** "need not schedule anything for future, just publish all" (11 Oct, 01:44) and "we can get it indexed slowly later" (11 Oct, between 19:30 and 19:40). The pace below is stricter than that, for the product posts only, and it is your choice (PS23). It holds back nothing that is ready this week, because no held product post has passed its checks yet.

**One definition, used everywhere below.** "Indexed share" is indexed over submitted, by sitemap group, from Search Console's Pages report filtered to that sitemap. Not "known addresses", which has a different denominator (118 on 4 Oct against 198 in the sitemaps).

### 9.2 The pace rule for product addresses

| Reading | Product posts | Child pages |
|---|---|---|
| Before check-up 4 is read (12 to 14 Oct) | None | None |
| Whole-site indexed share under 50% | First the decision post and the cost post of each product. After those, at most 2 new product addresses a week, and only when the share rose across the last two readings and the post's own product page is indexed. These 2 are part of the site's week, not extra to it | The one trial page, only through 8.1 |
| 50% to 70%, and rising | Up to 4 a week | Up to 1 a week, inside the caps |
| Over 70% | When ready | The site cap lifts from 8 to 12. The cap of 3 per product stays |
| Freeze: the indexed count falls two readings running, or "Crawled, currently not indexed" passes a quarter of all crawled addresses in a group for two readings | No new address of any type, for two weeks | The same |

The freeze trigger was "Crawled, currently not indexed doubling in a month". That count starts from 7, so it would fire the moment Google crawled the backlog. A share does not. The quarter is my figure; move it if a reading shows it is wrong.

This plan can set the pace of the product stream only. The same reasoning applies to every stream on the site, and SEO-PRACTICES section 4 still prints a weekly budget for all of them that you set aside on 11 Oct (rule 7.9).

### 9.3 The order

| Phase | When | What | New addresses |
|---|---|---|---|
| 0. Measure and ask | 12 to 14 Oct | Cowork runs the Planner prompt, the Google read in three sittings (Appendix A) and check-up 4: the indexed count against 198, by sitemap group, and whether the four product pages and the hub are indexed at all. The 9 live product addresses go to the top of the daily indexing list, and into Bing Webmaster Tools. You answer the four questions (PS15, PS19, PS17, PS18) | 0 |
| 1. Release 1: fixes only | 12 to 14 Oct | Everything in 4.1.1: titles, H1s and descriptions; the buyer's words and anchors; sections D and E; the jump row; the truth fixes (hours, the weak-signal answer, the country table's line); PP4's H1; the hub; the island links; DN7's retitle; the city names, by PS22. Two warnings (L10, L16). **No rule text. No check that can fail the build** | 0 |
| 2. Release 2: guards | About 15 to 17 Oct | The guard lints as warnings. The due report. The rule text for whatever you said yes to. The Gulf year-one lines. Lintora and Tailora on `/pricing`, if PS19 is answered | 0 |
| 3. First posts | From the day check-up 4 is read, 2 a week | CN7 and CN1. Then P5 and P4. Then ST1 and ST2. Each on the day it passes the seven checks of 4.6 | 6, by about 8 Nov |
| 4. Tailora's aim | The release after the Planner run | Re-aim PP3, or leave it (4.1.4) | 0 |
| 5. The SafarDesk switch | On your answer to PS17, or on 9 Nov | 4.1.5. PP5 is built and held by 5 Nov | 0 or 1 |
| 6. Guides | From about 2 Nov, on readings, inside the 2 a week | CN5, CN2 and P6 first. Then CN11, DN9, CN3. The other Gulf guides wait for DN2's or CN3's Gulf reading (5.6). CN8 waits for a lawyer and P3 for a vet. CN9 stays held | 2 to 4 by 1 Dec |
| 7. The trial child page | Mid November at the earliest | One page, if it passes 8.1 and you have said yes to PS2 | 0 or 1 |
| 8. Review | 1 Dec, with D67 | The trial page or the reason there is none. The retitled pages' first 28 days. Each Kerala guide against B1. PS11. The sales line (10.3) | |
| 9. Exit tests | 90 days after the trial page is indexed: mid February 2027 at the earliest | The due report names the day | |

**What sets the pace in phases 3 and 6 is checking as much as the cap.** Twelve outside facts in the construction posts must be re-read at their sources (`critic.md`, section 3). Every outside fact in the pet care posts is a search extract. One post needs a lawyer, one a practising vet, and the Malayalam and Hindi lines need native speakers.

**Honest expectations** (from the dental plan, 10.5): long-tail places on Bing and DuckDuckGo within 1 to 3 months is possible; Google's Kerala long tails in 3 to 6 months; India's head phrases in 12 months or more, and uncertain. No guarantees, and no figure on any page.

---

## 10. Measurement

### 10.1 Rank-tracker rows to add (`docs/launch/rank-tracker.csv`)

The last row in use is K207. These take K208 to K252 and B15 to B17. Location is Kozhikode unless a place is named. Rows K187 and K207 ("custom dental software") move from DN7 to PP2. Gulf rows on `.in` are **watch** rows: read monthly, never used to justify a page (rule 4 says Dubai intents on `.in` are not tracked; this is the one stated exception).

| ID | Query | Group | Pri. | Our address | Note |
|---|---|---|---|---|---|
| K208 | construction erp software | construction | P3 | PP1 | The long aim: 1K to 10K in India (Planner, 8 Oct 2026). Now in PP1's title |
| K209 | custom construction erp | construction | P2 | PP1 | Your phrase. PP1 owns it; CN7 leads with the comparison |
| K210 | construction erp software development | construction | P3 | PP1 | Google suggests it (11 Oct) |
| K211 | best erp software for construction industry | construction-watch | P3 | PP1 | To show. 100 to 1K in India. Never in our titles |
| K212 | ra bill software | construction-feature | P2 | PP1 `#ra-bills`; F-L1 if it opens | 10 of 10 running products on web search |
| K213 | contractor billing software | construction-feature | P3 | PP1 `#ra-bills` | |
| K214 | boq software | construction-feature | P3 | PP1 `#boq-estimating` | |
| K215 | labour management software for construction | construction-feature | P3 | PP1 `#labour-management` | |
| K216 | real estate erp software | construction-segment | P3 | PP1 `#developer-sales` | 100 to 1K in India |
| K217 | construction erp price india | construction-cost | P2 | CN1 | |
| K218 | construction erp vs construction management software | construction-post | P3 | CN7 | |
| K219 | ra bill format | construction-post | P2 | CN5 | |
| K220 | construction software kerala | construction-place | P2 | CN2 | SiteSetu's guide is ninth for the ERP wording. The B1 row |
| K221 | construction erp software kochi (from Kochi) | construction-place | P3 | CN2 | 8 of 10 place pages on web search |
| K222 | construction software calicut | construction-place | P2 | CN2 | Acube first on web search |
| K223 | construction erp uae (from Dubai) | construction-place | watch | CN3 | |
| K224 | construction erp software dubai (from Dubai) | construction-place | watch | CN3 | |
| K225 | construction erp saudi arabia (from Riyadh) | construction-place | watch | CN4 | |
| K226 | construction erp kuwait (from Kuwait City) | construction-place | watch | CN10 | |
| K227 | construction crm | construction-post | watch | A5 | CN9 is held (PS26) |
| K228 | pet care management software | pets | P3 | PP3 | The weakest head: 10 of 10 lists and directories |
| K229 | veterinary clinic software | pets-segment | P2 | PP3 (`#veterinary-clinic`, or the whole page if re-aimed) | The re-aim row |
| K230 | vet clinic software india | pets-segment | P2 | PP3 | |
| K231 | pet grooming software india | pets-segment | P3 | PP3 `#pet-grooming` | A heading, not a page |
| K232 | pet shop billing software | pets-segment | P3 | PP3 `#pet-shop-billing` | A heading, not a page |
| K233 | kennel management software india | pets-segment | P3 | PP3 `#boarding-kennel` | |
| K234 | custom veterinary software development | pets | P3 | PP3 | 9 of 10 builders' industry pages |
| K235 | veterinary software price in india | pets-cost | P2 | P4 | |
| K236 | vet clinic software kerala | pets-place | P2 | P6 | A guide is first today on web search |
| K237 | veterinary software dubai (from Dubai) | pets-place | watch | PP3 | A 410-word template is first on web search |
| K238 | dog licence kerala | pets-post | P3 | P1 | A pet owner's search |
| K239 | pet registration dubai (from Dubai) | pets-post | watch | P2 | |
| K240 | best veterinary software in india | pets-watch | P3 | PP3 | To show |
| K241 | school transport management system kuwait (from Kuwait City) | transport-place | P1 | PP4 | A real brief's page. Absent one day after launch |
| K242 | school transport management system | transport | P2 | PP4 until the switch, then PP5 | |
| K243 | school transport management software | transport | P3 | The same | |
| K244 | school bus fee management software | transport-feature | P3 | The same, as a heading | F-S1 is held |
| K245 | school bus tracking software kuwait (from Kuwait City) | transport-place | watch | PP4 | A Kuwait post is first on web search |
| K246 | school transport company software | transport | P3 | PP4 until the switch, then PP5 | The open field; volume from set T6 |
| K247 | school bus tracking software price in india | transport-cost | P3 | ST2 | |
| K248 | transport management system kuwait (from Kuwait City) | transport-place | watch | PP4 | |
| K249 | dental billing software | dental-feature | P3 | PP2 `#dental-billing` | |
| K250 | dental appointment software | dental-feature | P3 | PP2 `#appointments` | |
| K251 | best dental software in india | dental-watch | P3 | PP2 | To show |
| K252 | custom erp software | erp-group | P3 | `/services/erp-development` | Read with K209, K187 and K207 as one group, for the ERP page's exit test (4.1.2) |
| B15 | lintora | brand | P3 | PP1 | No register search has run |
| B16 | tailora | brand | P3 | PP3 | Its own SEO stage found a tailoring app and a pet goods brand using the name |
| B17 | safardesk | brand | P3 | PP4 | A working name; the obvious web addresses belong to others |

Google stops Cowork after 20 to 40 searches, and no rank tracker has been bought (decision D41). So the rows marked P1 or P2 are read weekly and the rest monthly, until D41 is settled.

### 10.2 Search Console and Bing checks

| When | Check | What it decides |
|---|---|---|
| The day an address goes public | IndexNow, and the address at the top of the daily request list | |
| Days 3, 7 and 14 | URL Inspection for each product address | "Crawled, currently not indexed" at day 14 is a quality signal: review the page, do not just ask again |
| Every Monday | The Pages report, filtered to each sitemap in turn: indexed over submitted. The proposals group and the blog group are read separately | The pace rule in 9.2; gate test 7; the freeze |
| Every Monday | `node scripts/seo-due.mjs` | Dated duties, with no build depending on them |
| Weekly | Bing Webmaster Tools: indexed pages. Bing had 2 of our addresses on 9 Oct | Whether Bing's long tails are even open to us |
| Day 28 after a parent is indexed | The Performance report filtered to the page, by query: which heading phrases it shows for, and at what position | The heading test (4.1.3); gate test 6 |
| Day 28 after a guide is indexed | The same, for selling wordings and, for a Gulf guide, by country | B1 (5.2); the one-Gulf-guide rule (5.6) |
| Day 28, and monthly | For each main phrase, the Pages tab: do two of our addresses show for one query and swap places? | The merge rule; the ERP page's group test |
| Day 90 | Each child's impressions, clicks and enquiries in the last 28 days | The exit and selling test (8.1) |
| Monthly | Enquiries by landing page for everything under `/proposals` (GA4), with PDF downloads, tour plays and walk-through requests | 10.3 |
| 1 Dec | The joint review with D67 | Phase 8 |

One line goes on the launch scorecard for the product pages: addresses live, addresses indexed, impressions in 28 days, enquiries.

### 10.3 The sales line, with a decision attached

Ranking is not the goal. An enquiry is.

- **What to expect from search by 1 December: 0 to 2 enquiries across all four products.** This is my estimate, not a measurement. The pages are days old, most likely unindexed, and the head phrases are 12 months away. For scale: the logistics plan estimated about 2 enquiries from search in a first year for its one page and one post (range 0.2 to 7; `docs/TASKS.md`, T20).
- **So the first customer has to come from outreach, not from search.** The pages' first job is to convince someone you send to them: section D, section E, the walk-through and the price answers do that work whether or not Google has indexed the page.
- **The decision.** On 9 January 2027, the day of the price review: a product with no enquiry from any source in its first 90 days gets no further page or post. Its effort goes to outreach, a first-customer offer (PS16) or a new price. A product with an enquiry keeps its place in the queue.

---

## 11. Build effort, for parallel agents

An "agent day" is one agent's working session of a few hours. The Mac has 8 GB of memory: text lanes can run four or five at once, but at most two browsers at a time, muted, and no test clicks a mail, phone or WhatsApp link.

The first version spent 2.5 agent days on gates and lints for pages that might not exist. This version builds the registry and six checks only when a child page is approved, and puts the saved time into the pages a buyer reads.

| Lane | Work | Agent days | Runs with |
|---|---|---|---|
| 0 | Keyword rows, blog plan rows, tracker rows, the decisions filed in `docs/TASKS.md` (D87 onward). Rule text only for what you said yes to, in release 2 | 0.5 | Anything |
| 1 | Release 1, shared: the `heading`, `anchor`, `fit` and `builder` types; the footer block and the island links; the hub rewrite; the ERP page's sentences; the stray H2; PP4's H1; DN7's retitle; the city names by PS22; warnings L10 and L16 | 1 | Lane 2 |
| 2 | Release 1, per product: title, H1, description, renamed headings, sections D and E, the jump row, the truth fixes. One agent per product, then one reviewer who reads all three against `strengths.md` and the consent register | 3 at 0.5, then 0.5 | Each other |
| 3 | Release 2: the guard lints as warnings, with tests (L3, L4, L5, L7, L8, L11, L13, L17); `scripts/seo-due.mjs` | 1.25 | Lane 4 |
| 4 | The Gulf year-one lines, summed by code; `/pricing` rows after PS19; the price-gap answer and the advance sentence in your words | 0.5 | Lane 3 |
| 5 | Held posts made ready: construction (10 posts: sources read, the outline, the box, the buying block) and pet care (4 posts: every fact read, each rewritten to 1,500 words or more) | 2 and 1.5 | Each other |
| 6 | New posts: CN11, P5, P6, ST1, ST2 | 0.5 to 0.75 each | Each other |
| 7 | PP5, built and held: its own D and E, India's rules read at source, price rows on your yes, the PDF | 1.5 to 2 | After your price |
| 8 | Only on your yes to PS2 and a candidate that passes: the child template (registry, route, gate, six checks) and the one trial page | 1 and 0.75 | After lane 3 |
| 9 | Each release: the six checks, the production build, the browser check at 390 and 1440 wide, the cutover check, IndexNow | 0.5 | One at a time |
| 10 | Films for Tailora and Lintora, on SafarDesk's model. Their stages exist; voice and music are made on the Mac. Odanta's is in progress | Not estimated here | The film lane |

**Elapsed time.** Release 1 (lanes 1 and 2): about 3 agent days, one day elapsed with four agents. Release 2 (lanes 0, 3 and 4): about 2 agent days. Posts: 7 to 9 agent days spread over six weeks, paced by the checking and the cap.

---

## 12. Merge, push and the build check

Your request with this task was: "once done, push everything, merge the other branches, verify the build (we had many build errors or so at vercel)". This plan changes nothing in the repo. This section is what the release step should do, from what I read on the Mac and on GitHub at about 21:00 IST, without fetching or writing anything.

### 12.1 What there is to merge

| Branch | State against `redesign/midnight` (`b31406a`) | What to do |
|---|---|---|
| Every other local branch on the Mac (39 of them) | 0 commits ahead. All of it is already in the main line | Nothing to merge |
| `main` on GitHub (`885917d`), the live site | Its tree differs from `redesign/midnight` in two files only, both documents: `docs/CUTOVER-RUNBOOK.md` and `docs/TASKS.md` | Nothing for the site. The next deploy carries them |
| `claude/elegant-cori-gc85vl`, `claude/construction-erp`, `claude/wagly-pet-software`, `odanta-base` on GitHub | 0 commits ahead: the proposals release already merged them. But their trees are older: `git diff redesign/midnight review/lintora` shows 18 lines changed in `src/lib/gates.ts` (15 removed, 3 added), among them the rule that our own ventures never count toward a city gate, and one line in `docs/SEO-PRACTICES.md` | Do not merge them again. If one is ever merged, merge it into a branch cut from `redesign/midnight`, never the other way |
| `preview` on GitHub (`38255db`) | 4 commits ahead, older: "SEO content wave 1 for the founder's approval". Not part of this work | Leave it |
| **`claude/xale-pitchdeck` on GitHub (`a19568e`, committed 11 Oct 2026, 20:14 IST)** | **New, and not on the Mac.** Its last commit changes `src/app/xale/pitchdeck/page.tsx` and `deck.module.css`: "Xale investor deck: the founders' numbers (200+ paying users ..., why ₹10 Cr, a draft use of funds and targets". That route does not exist on the main line | **Do not merge or deploy it without your word (PS28).** Merged, it would put an investor deck at a public address on marketlube.in. I read its last commit's message and file list only, not the page, its base or its robots setting |

### 12.2 How a push works here, and what "push everything" must not mean

Deploys go through `scripts/agent-tools/deploy-git.sh`, which pushes one snapshot commit of a tree to GitHub. `main` is production and needs `CONFIRM_LIVE=1`. The script's own header says why: "The local working history (checkpoints, some of which hold private material) is never pushed." So "push everything" means one snapshot deploy of the release tree. It never means `git push` of the local branches.

### 12.3 The order for release 1

1. Cut the release branch from `redesign/midnight`. Build lanes 1 and 2 on it.
2. Run the six checks on the Mac, from the repo root (`docs/PROPOSALS-STATUS-2026-10-11.md`):

   ```sh
   npm ci
   node scripts/validate-posts.mjs
   node scripts/check-dashes.mjs
   npx tsc --noEmit -p .
   npm test
   VERCEL_ENV=production npm run build   # must end: seo-lint: all checks passed
   ```

3. Three checks that are specific to tonight:
   - `git diff b31406a -- src/lib/gates.ts docs/SEO-PRACTICES.md` is empty, unless this release changes them on purpose. If an older copy of `gates.ts` ever wins a merge, a held city page could turn indexable.
   - The sitemap count is explained: 198 tonight, and release 1 adds none.
   - The 14 held posts are still held (dated 2099-01-01) and absent from the blog sitemap.
4. Muted browser check at 390 and 1440 wide on the four product pages, the hub and `/pricing`. No test clicks a mail, phone or WhatsApp link.
5. `CONFIRM_LIVE=1 scripts/agent-tools/deploy-git.sh main HEAD "<message>"`, then the cutover check, the live markers and IndexNow for the changed addresses.
6. Merge the release branch into `redesign/midnight`, and add the runbook row.

### 12.4 The Vercel build errors

What I can say from the files, and what I cannot:

- **Two known failures are branch previews, not the live site.** `odanta-base` (a snapshot marked "not for production") and `claude/construction-erp` (a stylesheet, `sales.module.css`, that was never committed there and was fixed on the next branch) (`docs/PROPOSALS-STATUS-2026-10-11.md`). Every push to a cloud branch asks Vercel for a preview build, so a branch that is known to be broken shows a red build each time anyone looks. If these are the errors you saw, nothing is wrong with production. Deleting those two merged branches on GitHub would stop the noise; that is your call, and I have deleted nothing.
- **The deploy script notes a second possible cause.** It says Vercel's Hobby plan builds only commits whose author is linked to the Vercel account, which is why deploy commits are authored as you. Commits pushed by cloud sessions are authored as "Claude". I could not check which plan the project is on today or whether this has blocked a build.
- **Production tonight.** The live pages returned 200 at 20:00 to 20:12 IST and again at 20:54 IST (one request), so the last production build, `885917d`, is serving.
- **Not verified: Vercel's build list itself.** The Vercel connector is not authorised in this session, and it cannot be authorised from a session like this one: it needs you, in an interactive session (`/mcp`) or in the connector settings. The GitHub repo is private. Until then, someone signed in to Vercel should read the last ten deployments and confirm which failed and on which branch.
- **What this plan does about it:** no check that depends on a date, every new check as a warning first, and the six checks on the Mac before every push (8.2).

---

## 13. Your decisions

When filed in `docs/TASKS.md` these take D87 onward. Three groups.

### 13.1 Four questions only you can answer. Please answer these first

| ID | Question | What runs until you answer | What I suggest |
|---|---|---|---|
| PS15 | **The advance.** What does a buyer get if the first working draft is late or is not accepted? (a) The advance back in full after the stated days plus a grace period you set. (b) A split advance: a small part to start, the rest when the buyer has clicked a working draft. (c) No change | (c). The pages say only what is true today | (a) or (b). It is the strongest sentence these pages could carry |
| PS19 | **The price gap.** Your words for why a whole product is INR 1,00,000 to INR 1,40,000 when `/pricing` lists one ERP module at INR 4 lakh (draft in 4.4). And one line in writing: the first buyer of each product gets the printed price and the printed time | Lintora and Tailora stay off `/pricing`. The pages keep today's one-line explanation | Correct my draft. If it cannot be said truthfully, the price is the problem |
| PS17 | **Did the Kuwait buyer accept?** The quote closes on 9 November | We assume no. On 9 November the open page takes over (4.1.5) | Tell us either way. A yes, with their consent, is the first customer line on the site |
| PS18 | **Register marketlube.ae now?** This is D42 in the tracker. It showed no DNS on 11 Oct, so most likely anyone can take it. I did not look it up again | Not registered | Yes, today, whatever is built on it later |

### 13.2 Rule changes that need your explicit yes. Until then the rule as written stays, and nothing that depends on it is built

| ID | Question | Rule | What I suggest | Risk |
|---|---|---|---|---|
| PS2 | **Feature pages through the gate.** Three answers: **no**; **yes, careful** (one trial page in all, after its parent's 28 days of data, mid November at the earliest); **yes, fast** (one trial page as soon as the Planner run and the Google read are in and the parent is indexed, about 20 Oct) | 7.1, 7.2b, 7.3 | Yes, careful | Low to medium. Fast: medium |
| PS3 | **Segment pages through the same gate**, only for a buyer who would pay the product's price. In practice this year: the vet clinic page, or none | 7.2 | Yes | Low to medium |
| PS21 | **Retire "new money pages wait for 80% indexed"** and replace it with the line in 7.5 | 7.5 | Yes. It has been waived every time it applied | Low |
| PS22 | **City names in a Kerala guide's title and one section**, when that section carries a fact that differs by city. Without your yes, "Kochi to Calicut" comes out of DN1 (live) and CN2 in release 1 | 7.8 | Yes, for Kerala only | Low |
| PS5b | "Best" in one question heading of a decision post (the sentence in section 6) | 7.6 | No, until a first customer | Medium |
| PS1-B2 | A new Kerala product address for Lintora (5.2, B2) | 7.7 and five more passages | No. B1 does the same job at the guide's own address | Low to medium |
| PS11 | One custom-build test page for construction only, your own example | IT plan 2b.3; SEO-PRACTICES 2.3 | Not now. Lintora's page is that page. Look again on 1 Dec with its data | Medium |
| PS28 | Merge and deploy `claude/xale-pitchdeck`, the investor deck route (12.1) | None of ours | Not without your word, and never indexable | Not rated: I have not read it |

### 13.3 Defaults that run unless you say stop

| ID | Question | Default |
|---|---|---|
| PS1 | Places: A, B or C? | **A, repaired.** B1 (a Kerala guide upgraded in place) when a guide earns it. Never C |
| PS4 | A place in a proposal's address only for a real, dated brief from a buyer there, never named (7.4)? | **Yes.** SafarDesk's pattern, written down in release 2, with a lint |
| PS5 | "Best" never in a title, H1, H2, H3 or description; one neutral FAQ question per product page? | **Yes** |
| PS6 | The hub rewritten as the partner page, the footer block in buyers' words, the ERP page's four sentences? | **Yes**, in release 1 |
| PS7 | SafarDesk: one address at a time, and the open page built and held before 9 November? | **Yes.** Its price, for your yes or no: **Core from INR 2,50,000, as quoted to Kuwait, care from INR 2,000 a month.** With no answer by 5 Nov, the page cannot be finished, and on 9 Nov the Kuwait page says its quote has closed |
| PS8 | Run the Planner prompt and the Google read before any new page type? | **Yes** |
| PS9 | Retitle Lintora and Odanta with "custom" now, phrase first and name last, with no 28-day test? | **Yes**, in release 1. One change per page from then on |
| PS10 | List Tailora and Lintora on `/pricing`? | **After PS19** |
| PS12 | A consent register row so the pages may quote xale.in's price page in xale.in's words? | **Yes.** "We sell both kinds" is dropped: Marketlube does not sell Xale |
| PS13 | Named reviewers and trade readers: an accountant or quantity surveyor (CN5, F-L1, CN2), a Gulf payroll or tax practitioner (CN3, CN4, CN6, CN10), a lawyer (CN8), a dentist (DN1, DN2, F-O1), a vet (P3, P6, S-T1), native speakers for the Malayalam and Hindi lines | **Please name them.** Until a post has its reviewer it stays held, or goes out quoting and linking its sources with no statement of its own about the law |
| PS14 | Count real-brief place proposals inside the cap of 12 (11 used or promised today)? | **Yes** |
| PS16 | A first-customer offer for each open product, on your terms, in return for a case study and a review by written consent? | **None printed** until you set the terms |
| PS20 | The walk-through before payment: may it show ReelsBuddy's live ERP on a call, or only the design? | **The design only**, on a call or at our office |
| PS23 | The pace for product posts (9.2): decision and cost posts first, then at most 2 new product addresses a week while under half the site is indexed? | **Yes.** It is stricter than your word of 11 Oct. Say "publish when ready" and each post goes out the day it passes its checks; I rate that medium |
| PS24 | Tailora: follow the Planner numbers on whether the page is re-aimed at vet clinics; keep the name for now | **Yes to both.** No Tailora child page, new title or film carries the name until you confirm it |
| PS25 | The Qatar and Kuwait dental posts (DN3, DN4) wait for the UAE post's first 28 days of Gulf readings | **Yes.** You asked for both by name; say "publish" and they go out when their facts are read |
| PS26 | CN9, the construction CRM post | **Stays held.** Its useful parts go into the live post A5 and CN7 |
| PS27 | A credit link from xale.in and reelsbuddy.co.in to their case studies on marketlube.in | **Not done** until you say; only you can. I suggest yes |

---

## 14. What I could not verify, and the risks that remain

1. **Google's own order** for any product search. Every ranking in this plan is DuckDuckGo, Bing or Brave: web search, not Google's order. Three attempts to read Google were refused (`patterns.md` section 1). Appendix A is the read that settles it.
2. **Volumes.** Only a handful of construction phrases are measured. Every dental, pet care and school transport phrase, and every feature phrase, is "not measured" until the Planner run.
3. **Today's indexed count, and the weekly rate.** The last reading is on 4 Oct data. The rate of 4 to 8 a week is the IT plan's assumption.
4. **Any buyer's real reaction.** Nobody in any of the four trades was asked. Sections D and E are written from the buyer's seat, not from buyer research.
5. **Whether SafarDesk's buyer accepted.** Nothing on file says so (PS17).
6. **What you said beyond the tracker.** I read `docs/TASKS.md`, not the chat.
7. **The outside facts in the pet care and construction research.** They came from search summaries, not opened pages. The pet care vendor prices quoted in 4.5 were read by the demand stage and not by me.
8. **The live pages as measured may have changed.** Review fixes for Odanta and Lintora were still running at deploy (workflows wf8dvnsme and wzz5sn6g5). Headings, counts and sizes are from the copies saved at 20:00 to 20:12 IST.
9. **Links in menus.** I searched the full HTML of the seven live pages I read outside `/proposals`. I did not open the pages in a browser, and I did not read every page of the site.
10. **Vercel's build state** (12.4), and which plan the project is on.
11. **The `claude/xale-pitchdeck` branch** beyond its last commit's message and file list.
12. **The posts in full.** I read their front matter, titles and word counts. The counts of shared H2s, double links, missing prices and "search summary" lines are the two critiques' reads, which I did not repeat.
13. **Whether Google would show a title as written,** how it weighs a phrase in an H3, and how it will treat the blog as a whole.
14. **Gulf advertising rules** on superlatives and comparisons were not read. The ASCI Code is India's and is self-regulatory.
15. **StatCounter's Bing shares** are quoted from the IT plan.
16. **Whether reelsbuddy.co.in links to marketlube.in,** and xale.in beyond the four pages saved tonight.
17. **Names.** No trademark search has run for Odanta, Tailora or Lintora, and you have waived them for now. If a name changes, the titles, the brand tracker rows and any links earned by then change with it; only the Tailora re-aim changes an address.
18. **The base.** No working system exists for any product, and the cost of building each base once is not estimated. This is the largest risk under the prices, and no SEO page fixes it.

---

## 15. Sources

**This folder (all written 11 Oct 2026):** `rules-and-inventory.md`, `demand.md`, `patterns.md`, `strengths.md`, with their raw copies in `raw/`, `demand-work/` and `strengths-work/`. `critique-seo.md` and `critique-buyer.md`, with `critique-seo-work/` and `critique-work/`. `cowork-kp-product-pages.md` (the Planner prompt; it already holds every phrase this revision adds). My own: `plan-work/live/` (the pages and sitemaps read at 20:00 to 20:12 IST), `plan-work/titles-v2.json` and `plan-work/tools/measure.py` (the measured titles), `plan-work/tools/h3s.py` and `ctx.py` (headings and text around a phrase), `plan-work/phrases.txt` (the 404 Planner phrases), `plan-work/plan-v1-before-critiques.md` (the first version).

**The repo, read only, `redesign/midnight` at `b31406a`:** `docs/TASKS.md` (the top, T18, T20, T22, section 7), `docs/CUTOVER-RUNBOOK.md` (lines 27 and 385 to 391), `docs/PROPOSALS-STATUS-2026-10-11.md`, `docs/SEO-PRACTICES.md` (sections 1, 2.2 to 2.5, 4 and 5.2), `docs/SEO-BLOG-PLAN.md` (waves 5 to 7), `docs/SEO-KEYWORDS.md` (section 3), `docs/launch/rank-tracker.csv`, `docs/research/construction-2026-10-11/pricing.md` (section 6), `src/content/proposals/` (the registry, the types and the four content files), `src/content/prices.ts`, `src/content/blog/` (front matter of the 18 product posts), `src/lib/indexable.ts`, `scripts/seo-lint.mjs`, `scripts/lib/it-lint.mjs`, `scripts/lib/buyer-lint.mjs`, `scripts/agent-tools/deploy-git.sh`, `package.json`, `vercel.json`. Git, read only: the branch list, each branch's commits ahead of `redesign/midnight`, and two diffs.

**GitHub, read only, 11 Oct 2026, about 21:00 IST:** the branch list of `althameem99RB/marketlube-website` and the last commit of `claude/xale-pitchdeck`. No pull requests exist.

**Google, as read on 11 Oct 2026 by the patterns stage** (17 pages, saved in `raw/google/`; each quote in section 9.1 was checked against the copy by the search critique): Spam policies for Google web search (last updated 28 Aug 2026); Creating helpful, reliable, people-first content (5 Oct 2026); Write high quality reviews and Google Search's reviews system (10 Dec 2025); A guide to Google Search ranking systems (10 Dec 2025); What is canonicalization (20 Aug 2026); Optimize your crawl budget (22 Jul 2026); Managing multi-regional and multilingual sites (10 Dec 2025); An update on doorway pages (16 Mar 2015); the Search Status Dashboard. **By the search critique:** Googlebot (last updated 3 Feb 2026; read 11 Oct 2026, 20:34 IST).

**Analysis that is not Google's:** Lily Ray, "Is Google Finally Cracking Down on Self-Promotional Listicles?" (3 Feb 2026; read 11 Oct 2026).

**Measured data:** Keyword Planner, Google only, 1 Sep 2025 to 31 Aug 2026, run 8 and 9 Oct 2026 (`docs/research/keyword-planner/2026-10-09-it/` and `-it-round2/`). Search Console, data of 4 Oct 2026, as read by Cowork on 7 and 9 Oct. Web search reads of 11 Oct 2026 (DuckDuckGo, Bing, Brave), in the demand and patterns files.

**The live site, by me in this revision:** one request to `/proposals/construction-erp-software` at 20:54 IST (200).

---

## Appendix A. The Google read that the gates wait on (for Cowork)

Format as `docs/prompts/cowork-google-dental-signed-out-2026-10-11.md`: signed out from Kozhikode for India, Ad Preview and Diagnosis for the Gulf, about one search a minute, stop at the first captcha. For each search record the first 10 results with their page type, the map pack, AI Overview sources, ads and the first four "People also ask" questions. **For each result, also mark whether it is a product a visitor can sign up for today, a builder's page, a guide or a list** (gate test 3). For each place page seen, open its sibling and note whether both are indexed.

Google stops Cowork after 20 to 40 searches, so this is **three sittings of 20 or fewer**, not two. The first version had no search for Tailora's own phrase, none for "veterinary clinic software" and none for the dental head, so three of its decisions could not be read. Each child's phrase now sits beside its parent's.

| Sitting | Searches |
|---|---|
| 1. Kozhikode, signed out: construction and dental (19) | construction erp software · custom construction erp · custom construction erp development · construction erp software price in india · best erp software for construction industry · ra bill software · contractor billing software · boq software · labour management software for construction · real estate erp software · **construction software kerala** · **construction erp software kerala** · **construction erp software kochi** · **construction software calicut** · dental clinic management software · custom dental software · dental billing software · dental appointment software · **dental software kerala** |
| 2. Kozhikode, signed out: pet care and school transport (15) | pet care management software · veterinary clinic software · veterinary practice management software india · vet clinic software india · custom veterinary software development · pet grooming software india · pet shop billing software · kennel management software india · **vet clinic software kerala** · school transport management system · school transport management software · school transport company software · school bus fee management software · school bus tracking software price in india · school bus tracking app kerala |
| 3. Dubai (5), Doha (1) and Kuwait City (3), Ad Preview (9) | construction erp software dubai · construction erp uae · veterinary software dubai · school bus tracking app dubai · dental software dubai · construction erp software qatar · **school transport management system kuwait** · construction erp kuwait · school bus tracking software kuwait |

Domains to track: innitisoftware.com, xrsoftwares.com, biddaro.com, acubeinnovations.com, midassys.com, sitesetu.app, codingclave.com, tolgaege.com, vedmint.com, exploracionsystems.com, vetmonk.com, qcotrack.com, cloudhousetechnologies.com, marketlube.in.

What it decides:

- Gate tests 2 and 3 for each child candidate, including whether all 10 results are running products.
- Tailora's aim: what holds "pet care management software" against "veterinary clinic software".
- From the Kerala searches in bold: whether a guide can hold them on Google (then B1 is the route), or sellers' place pages do (the evidence B2 would need).
- Whether any `.in` site shows in the Gulf on Google itself (sitting 3). These rows are watch rows; nothing is built on them.

## Appendix B. Every title and description in this plan, measured

"Rendered" includes " | Marketlube" where the title is 47 characters or fewer. The limits are 60 for a rendered title and 140 to 160 for a description. All 23 pass, and none carries "best", "top", "#1" or "leading" (`plan-work/titles-v2.json`, measured 11 Oct 2026, about 21:00 IST).

| ID | Title length | Rendered | Description length |
|---|---|---|---|
| PP1 | 57 | 57 | 159 |
| PP2 | 48 | 48 | 160 |
| PP3 | 59 | 59 | 152 |
| PP3, re-aimed | 51 | 51 | 155 |
| PP4 | 52 | 52 | 157 (no change) |
| PP5 | 47 | 60 | 156 |
| HUB | 55 | 55 | 160 |
| F-L1 | 57 | 57 | 158 |
| F-O1 | 47 | 60 | 158 |
| F-L2 | 52 | 52 | 158 |
| F-L3 | 48 | 48 | 154 |
| F-O2 | 50 | 50 | 157 |
| S-T1 | 57 | 57 | 157 |
| S-L1 | 52 | 52 | 158 |
| DN7, retitled | 53 | 53 | as live |
| DN1, without PS22 | 56 | 56 | as live |
| CN2, without PS22 | 57 | 57 | as held |
| CN11 | 45 | 58 | 153 |
| P5 | 51 | 51 | 157 |
| P4, re-aimed | 47 | 60 | 157 |
| P6 | 56 | 56 | 157 |
| ST1 | 58 | 58 | 154 |
| ST2 | 46 | 59 | 160 |

## Appendix C. What changed in this revision

Each must-fix from the two critiques, what I did with it, and where I did not follow it, why.

### C.1 The search critique (`critique-seo.md`)

| # | Must-fix | What changed | Where |
|---|---|---|---|
| M1 | The pace covered 3 child pages and ignored 24 posts | **Fixed.** No new product address before check-up 4 is read. Then the decision and cost post of each product. Then at most 2 a week while under half the site is indexed. Put to you as PS23. The exposure is now rated. By 1 Dec: 8 to 11 new addresses, not 26 to 34 | 0.1, 9.1 to 9.3, PS23 |
| M2 | The child gate was weaker than the research asked | **Fixed, with one middle choice.** The parent's 28 days restored. The bid branch removed. The stop rule runs per address. Appendix A gains the missing searches and a third sitting. The free heading test runs first. Earliest date is mid November. **Not followed in full:** the floor is "100 to 1K, or three measured phrases for the trial", not 100 to 1K alone, because that line could pass nothing outside construction; the reasoning is in 8.1 | 4.1.3, 8.1, Appendix A |
| M3 | The "only this page carries" lists were false, and the lints could not tell | **Fixed.** One home for each outside fact. F-L1 and F-O1 redefined around the module's flow. The overlap and own-facts checks leave out sample screens and count only sourced facts. Each child declares two screens no sibling uses. What the parent and the post give up is written. S-L1 is held | 4.3.1 to 4.3.4, 4.7, 8.2 |
| M4 | Module searches are product shopping; two Tailora segments aimed at the wrong buyer | **Fixed.** One trial page, called a bet. A new test: at least one of Google's first 10 is not a running product. S-T2 and S-T3 dropped. Tailora's aim is decided on the Planner numbers | 4.1.4, 4.3, 4.5, 8.1 |
| M5 | Titles presented unbuilt software as buyable; the "custom" title was a false test | **Fixed.** Lintora and Odanta retitled now, phrase first, name last. Every description says built to order, the "from" price and that nobody runs it. No unbuilt feature in the present tense. One owner per "custom" search; DN7 retitled. Tailora's name is a standing question (PS24) | 4.1.2, 4.1.4, Appendix B |
| M6 | Claims that could not be proved | **Fixed.** The price gap is PS19 and `/pricing` waits for it. The "own hours" line is replaced with the support hours. "We sell both kinds" is dropped. The "not a list of places we serve" line is dropped as a guard and a true line replaces it. "See the team's other software" is reworded. L17 reads the post's body. **One choice:** `areaServed` stays at seven countries, because we do offer the product in all seven | 4.1.1, 4.2.2, 4.4, 4.6, 8.2 |
| M7 | Option B was not safe at the stated cap | **Fixed.** B is now B1: a Kerala guide upgraded in place, no new address, one test in all. "2 per product and 6 in all" is deleted. A new address (B2) is kept only as your explicit choice, described as what it is, because the buyer critique asked that you be given it | 5.2 |
| M8 | Option A was not "low risk, one line" | **Fixed.** Rated low to medium. Principle 2 is named, with PS22 or the city names come out. The shared-H2 check covers posts; one product link per post. One Gulf guide per product until a Gulf reading. A named reviewer on every rule post | 4.6, 5.1, 5.6, 7.8, 8.2 |
| M9 | SafarDesk's open page was the Kuwait page again | **Fixed.** One SafarDesk address at a time, switched on 9 November or on your answer | 4.1.5 |
| M10 | Rule changes would run on silence | **Fixed.** Each rule change needs your explicit yes (13.2). Release 1 ships fixes only. The 80% line is retired and replaced | 0.2, 7, 13 |
| M11 | Two lints would fail the build on a calendar day | **Fixed.** Nothing in the build depends on a date; a report does that job. Each new check warns for one release. The six checks run before every push | 8.2, 12.3 |
| | The merge note | **Added** as section 12, with one finding of my own: a new cloud branch, `claude/xale-pitchdeck` | 12 |

Its should-fix items: the owner of each search (S1, 4.1.2 and 4.7), CN9 as a decision (S2, PS26), the checklist owns "modules" (S3), P4 renamed and aimed at one search (S4), "Kuwait" out of ST2's title (S5), PP4's H1 (S6), a selling test at day 90 (S7), the freeze trigger as a share (S8), one definition of indexed share (S9), the pet care posts rewritten (S10), the page weight line (S11), Dubai rows as watch rows (S12) and the merge checks (S13) are all taken.

### C.2 The buyer critique (`critique-buyer.md`)

| # | Must-fix | What changed | Where |
|---|---|---|---|
| M1 | Put the buyer's words on the pages now, including "custom" | **Fixed.** Retitled in release 1. The main phrase four times per page. Eleven module headings renamed with anchors. Lintora's page is named as the custom construction ERP page, and the contradictory reason against it is removed | 4.1.1 to 4.1.3, 4.2 |
| M2 | Section 0 must say what he does not get, and when | **Fixed.** Three columns: now, later, not. The 1 Dec count is stated. The pace table and the phase list no longer disagree: a product's next child opens on its own first child's data. **Not followed:** the 16 Oct fallback is not the default; it is the "fast" answer in PS2, with its risk. The demand line is not "any measured demand" but three measured phrases | 0.1, 8.1, PS2 |
| M3 | The "why" sections would not convince, and nobody would reach them | **Fixed.** They sit straight after "In short". The first leads with who it is for. It uses our own dated counts where we have them. The second is a "Built before / New for you" table for each product. The hub carries the long version. A walk-through step comes before payment. Lintora's missing disclosure and its "Yes." on weak signals are corrected | 4.1.1, 4.2 |
| M4 | The buyer's two first questions were unanswered | **Fixed** as far as I can: PS15 and PS19 are asked first, with options and a draft. The answers are yours | 4.4, 13.1 |
| M5 | Add the track that gets a first customer | **Added:** seven steps, and a sales line with a decision on 9 January | 4.8, 10.3 |
| M6 | A price-fit test in the child gate | **Added** as gate test 4. The pet shop, grooming-only and school bus fee pages are dropped or held on it | 4.5, 8.1 |
| M7 | Option A was thinner than described; option B unlikely to open | **Fixed.** A buying block in every place guide. A buyer-facing Kerala guide for Tailora (P6). "No place page this year" said plainly. One Kerala page is offered as your choice (B2). **Not followed:** B2 is not opened on Google's read alone in October, because its facts would have to be taken out of CN2; B1 is the default | 4.6, 5.1, 5.2 |
| M8 | Say plainly that the plan does not reach the Dubai contractor | **Fixed.** "India and Kerala first" in section 0. PS18 asks for marketlube.ae. A worked year-one total for each Gulf row | 0.1, 4.4, 5.6 |
| M9 | SafarDesk was parked | **Fixed.** PS17 asked first. PP4's H1 changed. A "from" row proposed for your yes or no. PP5 is built before 9 November. **Not followed:** PP5 is held, not published beside PP4, because two pages would be one page twice | 4.1.5, PS7 |

Its should-fix items: phrase first and name last (S1), the hub and footer in the buyer's words (S2), "this plan wins no best search" said plainly (S3), films (S4), credit links (S5, PS27), two releases with lints as warnings (S6), less machinery (S7, 8.2 and section 11), a jump row (S8) and four questions first (S9) are all taken. Its seven small errors are corrected: the post count (5 new and 1 re-aimed), "the local price" (six guides had none), "where we are" (already live), the "why" material that already exists, the pace table against phase 6, the reason against a custom-build page, and what Lintora's page says about what we have never built.

### C.3 Other changes

- A founder summary of 34 short lines is at the very top.
- Every title and description was written again and measured again (Appendix B).
- New decisions PS15 to PS28. The first version's "each default runs unless you say otherwise" now applies to fixes only.
- The Planner prompt's note for us (`cowork-kp-product-pages.md`, the table above the paste line) now states the revised gate. The part Cowork pastes is unchanged. Its first version is `plan-work/cowork-kp-product-pages-v1.md`.
- The first version of this plan is kept, unchanged, as `plan-work/plan-v1-before-critiques.md`.
