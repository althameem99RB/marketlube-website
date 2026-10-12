# Release 1 report: what changed on the product pages

**Written 12 Oct 2026, about 11:40 IST.** Branch `seo/release-1`, 20 commits on top of `ab2a87c`. Nothing is pushed, merged or deployed. The plan is `plan.md` in this folder; release 1 is its phase 1, "fix what is live" (section 4.1.1, changes A to M, with 4.1.2, 4.1.3, 4.1.6 and 4.2).

## 1. In short

- No new address. The four product pages and `/proposals` are the same addresses as before.
- The three open pages (Lintora, Odanta, Tailora) each gained a new title and H1, the buyers' words as headings, a section "Who it is the right choice for", a section "Who builds it: built before, and new for you", a jump row, a walk-through step before payment and one neutral "how do you choose" question.
- `/proposals` went from a list of four cards (242 words) to the partner page (about 1,490 words).
- Every page still says that no customer runs the product. No price, product name, tagline, sample screen or sample figure changed.
- Nothing prints that waits on a founder answer. Section 6 lists what is held and which answer opens it.
- All checks pass, and a LIVE build ends "seo-lint: all checks passed" (section 9).

## 2. What changed, page by page

### Lintora, `/proposals/construction-erp-software`

| Plan | What changed |
|---|---|
| A | New title, H1 and description (section 3). |
| B | "Construction ERP software" is on the page four times and no more: the title, the H1, the first paragraph of "In short" and one H2. The small line above the H1 reads "Proposal · Custom construction ERP". |
| C | Four module blocks carry the buyers' words as their H3, each with an anchor and a link from its coverage row: "RA bill and contractor billing software" (`#ra-bills`), "BOQ and estimating software" (`#boq-estimating`), "Labour management, attendance and payroll" (`#labour-management`), "Real estate ERP for builders and developers" (`#developer-sales`). |
| D | "Who Lintora is the right choice for": five situations, each with a number and its sample screen. Then "When a site app is the better buy". 360 words. |
| E | "Who builds it: built before, and new for you": five parts our team has built once, each with where to check it. Four lines of what is new for us. Four checks a buyer can make. 439 words. It replaces the "Who builds it" paragraph of "In short". |
| F, L | A jump row of five links under "At a glance". "Next steps" has a new step 2, "See the design on a 20-minute call, or at our office in HiLITE Business Park.", and a second button, "Ask for a walk-through". |
| G, I | The location line is the plan's line, word for word, then "A construction firm nearby can meet us at its office or on site." One question gives the support hours in Gulf time, with the Sunday gap. The country table opens with the true line: no office in the Gulf, no customer in these countries, our reading and not legal or tax advice. "At times that suit them" is gone. |
| H | The weak-signal answer no longer opens "Yes." It opens "That is how it is designed." and says an offline-first app is new work for us. The timeline's camera step says the camera relay would be our first. |
| K | The price heading is "Lintora price, in your currency". |
| M | One choosing question: "How do you choose the best construction ERP for a contracting company?" The answer is a checklist and ranks nobody. The page has 17 questions. |
| Size | "Related pages" gave up seven links the page carries higher up, because this is the site's heaviest page. |

### Odanta, `/proposals/dental-clinic-management-software`

| Plan | What changed |
|---|---|
| A | New title, H1 and description (section 3). `docs/SEO-KEYWORDS.md` carries the new title. |
| B | "Dental clinic management software" four times: the title, the H1, the first paragraph of "In short" and one H2. |
| C | Three H3s in the buyers' words: "Dental appointment software: calendar and front desk" (`#appointments`), "Dental billing software: sittings, advances and dues" (`#dental-billing`), "Dental inventory and stock" (`#dental-inventory`). |
| D | "Who Odanta is the right choice for": five situations with the sample clinic's numbers. Our own count of 108 pages, as the post DN7 prints it. Then "When a monthly plan is the better buy", with the five-year sum (INR 2,14,000 before GST) worked out from `prices.ts`. 407 words. |
| E | Seven parts built before, six lines of what is new, four checks. ZAJEL appears in the approved sentence: we designed the customs portal and the app and supported their development. 476 words. |
| F, L, G, I, K | The jump row, the walk-through step and button, the location line, the country table's opening line and the price heading, as on Lintora. "In their own hours" is gone. |
| M | "How do you choose the best dental software for a clinic in India?" The page has 16 questions. |
| Links | Tailora and Lintora join SafarDesk in "We can build other software too" and "Related pages". DN7 is linked by its new title. |

### Tailora, `/proposals/pet-care-management-software`

| Plan | What changed |
|---|---|
| A | New title, H1 and description (section 3). |
| B | "Pet care management software" four times: the title, the H1, the first paragraph of "In short" and one H2. |
| C | Four H3s in the buyers' words: "Veterinary clinic software: visits, vaccines and prescriptions" (`#veterinary-clinic`), "Pet grooming software: the board from booked to picked up" (`#pet-grooming`), "Pet boarding and kennel software" (`#boarding-kennel`), "Pet shop billing and stock" (`#pet-shop-billing`). |
| D | "Who Tailora is the right choice for": five situations with the sample centre's numbers. Then "When a monthly plan is the better buy". No vendor is named and no vendor price is printed. 362 words. |
| E | Eight parts built before, six lines of what is new, four checks. Its lead says whose software this is: Xale CRM, made by Xale Private Limited and built by the team behind Marketlube, and ReelsBuddy, a Marketlube company. 514 words. |
| F, L, G, I, K | As on the other two. The walk-through button now reads "Ask for a walk-through", like the others. "In their own hours" is gone from both places, and one question explains the Sunday gap. |
| M | "How do you choose the best veterinary software in India for a clinic that also grooms and boards?" The page has 15 questions. |
| Links | "We build other software too" and the related links now carry Lintora. |
| Not done | The page is not re-aimed at "veterinary". That waits for the Keyword Planner run (plan 4.1.4). |

### SafarDesk, `/proposals/school-transport-management-system-kuwait`

Only the H1 changed. It now carries the product's name and its phrase. The old H1, "Student and Driver Management Platform", moved to the small line above it. The title and description are as before. Its PDF was reprinted (19 pages, as before).

### The hub, `/proposals`

- New title, H1 and description (section 3).
- A card for each design, with its price and what its core covers. Every figure is read from the design's own content, never typed.
- "Why we publish the design and the price before you pay."
- "How it works", in six steps: the design, your changes, the walk-through, the build, your test, the second payment.
- "Who builds it: what our team has built before": a table of ten parts, each with where to check it, in the published words of the Xale and ReelsBuddy case studies and of xale.in.
- "New for us: what we have not built before": seven lines. Five are true of all four designs. Two name the designs they are true of.
- 242 words before, about 1,490 now.

### The rest of the site

- **The footer** has one new heading, "Software we build", with the four product pages in buyers' words and "All designs" to the hub.
- **Links in** (plan 4.1.6), one sentence or one line each: `/services/erp-development`, `/services/custom-software-development`, `/industries/construction-interiors` (to Lintora), `/industries/education` (to SafarDesk), `/services` and the home page's Build band (to the hub).
- **The post DN7** is retitled "Monthly Plan or Custom Dental Software? How to Decide" (53), so "custom dental software" has one owner, Odanta's page.
- **`llms.txt`** names the hub as it now reads.
- **Two new lint warnings**, which cannot fail a build yet: proposal-reach (every product page and the hub linked from the main content of at least 3 indexable pages outside `/proposals`) and screen-heading (no H1 or H2 inside a sample screen).
- **The consent register** has rows for Lintora's page and for the hub, and the Odanta and Tailora rows now list what section E prints. All are own-brand facts. No approval changed.

## 3. Every title, H1 and description as shipped

Measured on the built pages. Every title here is absolute: it prints as written, with no " | Marketlube" added. The limits are 60 for a title and 140 to 160 for a description. None carries "best", "top", "#1" or "leading".

| Page | Field | Text | Length |
|---|---|---|---|
| Lintora | Title | Custom Construction ERP Software for Contractors: Lintora | 57 |
| Lintora | H1 | Custom construction ERP software for contractors, builders and interior fit-out firms: Lintora | 94 |
| Lintora | Description | Lintora, a custom construction ERP we build for your firm, from INR 1,40,000: BOQ, RA bills, labour, purchases, accounts. No firm runs it yet. See the screens. | 159 |
| Odanta | Title | Custom Dental Clinic Management Software: Odanta | 48 |
| Odanta | H1 | Custom dental clinic management software, built for your clinic: Odanta | 71 |
| Odanta | Description | Odanta, dental clinic software we build to order, from INR 1,00,000: calendar, billing, stock, reminders, a patient app. No clinic runs it yet. See the screens. | 160 |
| Tailora | Title | Pet Care Management Software for Vets and Groomers: Tailora | 59 |
| Tailora | H1 | Pet care management software for vet clinics, groomers, boarding and pet shops: Tailora | 87 |
| Tailora | Description | Tailora, pet care software we build to order, from INR 1,00,000: one pet record and one bill across clinic, grooming, boarding and shop. Not in use yet. | 152 |
| SafarDesk | Title (no change) | School Transport Management System, Kuwait: Proposal | 52 |
| SafarDesk | H1 | SafarDesk: a school transport management system for a student transport company in Kuwait | 89 |
| SafarDesk | Description (no change) | A school transport management system for Kuwait: students, fees, trips, drivers, payroll and accounts in one app, by the team behind Xale CRM. See the price. | 157 |
| Hub | Title | Software We Design and Build: Screens, Scope and Prices | 55 |
| Hub | H1 | Software we design and build: four ready designs, each with its screens, scope and price | 88 |
| Hub | Description | Four software designs from Marketlube, built to order: construction ERP, dental clinic, pet care and school transport. See the screens, scope and price of each. | 160 |

Each price figure in a description prints from `prices.ts`. On the three open pages the H1 has a lighter second line under it (what the system covers); that line did not change.

## 4. What the review found, and what was fixed

An independent reviewer read the whole branch. Everything was complete and correct except two things on the hub and four small points.

**Must fix 1: the hub said things that are not true of SafarDesk.** SafarDesk's page is one buyer's quote. It has no "no customer runs it" line and no core, add-on and later counts.

- The first paragraph now reads: "No customer runs any of these four designs yet. Each page shows what you would get."
- "Why we publish" now reads: "Odanta, Tailora and Lintora each count what is in the core build, what is an add-on and what comes later. And each of them says in its first lines that no customer runs it yet." The names are read from the list of open designs.

**Must fix 2: "New in all four" listed two things that are true of only two designs each.**

- The heading is now "New for us: what we have not built before".
- The lead now reads: "The first five are true of all four designs. The last two are true of the designs they name."
- "In Odanta and Tailora, an AI phone call that a rule starts." Lintora's page says it makes no AI phone calls, and SafarDesk has no AI.
- "In SafarDesk and Lintora, payroll. No past payroll work of ours is published." Payroll is not a module in the other two.
- Both lists of names are read from the designs' own content, so the hub cannot drift from the pages. The built hub was read against all four pages, and each line is true.

**Small points fixed.**

| Point | Fix |
|---|---|
| The location line was not the plan's exact line on Lintora and Tailora | Both now open with it, word for word, as Odanta does. The nearby-firm sentence follows it. The tests now check the whole line on both pages, which is stricter than before. |
| Tailora's walk-through button read "Ask for a 20-minute walk-through" | It reads "Ask for a walk-through", as on Odanta, Lintora and the hub. The test now checks it. |
| Lintora's small line read "Proposal · A ready design, built to order" on the branch (the live page says "Proposal · Custom construction ERP software", which would be a fifth use of the phrase) | It reads "Proposal · Custom construction ERP". Checked on the built page: "construction ERP software" is once in the title and three times in the page body, as before. "Custom" stands before it once in the title and twice in the body. No fifth use. |
| The consent register lacked what release 1 printed | Added: a row for Lintora's page, a row for the hub, and on the Odanta and Tailora rows the ReelsBuddy counts each page prints with their date (5,408 leads on all; 423 cards on Tailora, Lintora and the hub; 706 job applications on the hub only). |

**Found while printing the PDFs, and fixed.** With the two new sections, two of Odanta's printed pages were mostly bare, and Lintora's AI note was cut across two pages. Section 8 has the detail.

## 5. Left alone on purpose

These points are known, and each was left as it is. Each waits for release 2 or for the founder.

| Point | Why it waits |
|---|---|
| The first line under "Real estate ERP for builders and developers" gives no price | The plan asks for "an add-on, from ...". The line says "priced with the optional extras below", because a standing test keeps one figure out of that file's strings. The test is not loosened in release 1. |
| Tailora's section D has five situations, and the plan's table names two | Each of the five carries a number from the sample and a sample screen. The plan allows three to five. The founder can cut any. |
| The page header has no walk-through button | The plan puts the second button beside "Start this project". It is in "Next steps". The header keeps its two buttons. |
| No rank-tracker rows were added | Plan 10.1 lists K208 to K252 and B15 to B17. The tracker file still ends at K207. |
| The titles of DN1 and CN2 still say "Kochi to Calicut" | City names in a Kerala guide's title wait for PS22. |

## 6. What is held, and the founder answer it waits on

| Answer | What is held until it comes |
|---|---|
| **PS15**, the advance | What a buyer gets back if the first draft is late or not accepted. Nothing about it prints: no refund line, no fifth check in section E, no answer under the price heading. |
| **PS19**, the price gap | The answer to "why is a whole product priced below one module on `/pricing`". Until then Lintora and Tailora stay off `/pricing`, and `/pricing` does not link them. |
| **PS17**, the Kuwait buyer | Whether the buyer accepted. Release 1 changed SafarDesk's H1 only. The plan builds the open SafarDesk page and holds it by 5 Nov, for the switch on 9 Nov. That page also needs the founder's price (plan 4.1.5). |
| **PS18**, marketlube.ae | No Dubai or Gulf page was built. The plan says Dubai needs marketlube.ae. On `.in` the Gulf searches are watch rows only. |
| **PS20**, the walk-through | The walk-through shows the design only, on a call or at our office. Showing ReelsBuddy's live ERP on a call waits for this answer. |
| **PS2**, feature pages | No feature page exists. Release 1 ran only the free test: buyers' words as headings on the parent pages. |
| **PS21**, the "80% indexed" rule | The rule stays as written. Release 1 opened no new address, so it broke no rule. |
| **PS22**, city names in Kerala guide titles | DN1 and CN2 keep their titles as they are. |

Also held, and not waiting on the founder:

- **The Gulf year-one totals** under each price table (plan 4.1.1 J) are release 2.
- **Tailora's page** is linked from the main content of 2 indexable pages outside `/proposals`, and the new lint wants 3. It is a warning only. Its posts will add links as each goes public.
- **Odanta's PDF** is now 27 pages. The dental plan's target was 24 (its section 5.8). Sections D and E take about two and a half pages. Dropping both extra print sheets would bring it to about 25, not 24, so both stay. The lead can decide.

## 7. Size and height

**HTML size.** The lint warns above 1,000 KB and fails above 1,500 KB.

| Page | Before | Now | Bytes now |
|---|---|---|---|
| Lintora | 938 KB | 992 KB | 991,803 |
| Odanta | 746 KB | 822 KB | 822,092 |
| Tailora | 802 KB | 879 KB | 879,032 |
| Hub | 158 KB | 264 KB | 263,892 |

Lintora has about 8 KB of room before the warning. Its next addition has to come with a saving. The hero repeats the first sample screen, and that is the place to save bytes.

**Page height and words**, as the review measured them in a browser against the live site, before today's last small edits:

| Page | Phone, 390 px wide | Desktop, 1440 px wide | Words in the page body |
|---|---|---|---|
| Lintora | 55,698 to 61,294 px (+10.0%) | 35,027 to 38,822 px (+10.8%) | 9,547 to 10,673 |
| Odanta | 49,424 to 55,679 px (+12.7%) | 31,273 to 35,260 px (+12.7%) | 7,610 to 8,702 |
| Tailora | 44,951 to 51,150 px (+13.8%) | 29,111 to 33,341 px (+14.5%) | 7,255 to 8,400 |
| Hub | 3,759 to 12,081 px | 3,119 to 8,714 px | 242 to 1,488 |

The pages are 10 to 14% longer. The jump row is there so a buyer can cross them faster.

## 8. The PDFs

Each PDF was printed again from a LIVE build with real Chrome (`scripts/proposal-pdf.mjs`), so the page and its PDF agree. Every page of every PDF was looked at.

| PDF | Pages before | Pages now | Size now |
|---|---|---|---|
| Lintora | 27 | 31 | 3.4 MB (3,382,779 bytes) |
| Odanta | 24 | 27 | 3.4 MB (3,425,327 bytes) |
| Tailora | 22 | 25 | 2.0 MB (1,957,566 bytes) |
| SafarDesk (reprinted earlier in this release) | 19 | 19 | 1.2 MB (1,201,615 bytes) |

In all three: the new H1 is on the cover; sections D and E follow "In short"; step 2 of "Next steps" is the walk-through, with its button; "Sample data" is on every screen sheet; none of the old lines is left.

**Two print fixes were needed.** Both are print rules only, each scoped to its own product's page. No screen changed, and the rules do not reach Tailora's or SafarDesk's pages.

- **Odanta.** At first it came to 29 pages, and two were mostly bare. "When a monthly plan is the better buy" sat alone on a page, and the blue "other software" panel sat alone on another. Now section D sits on one page, and the yellow and blue panels share a page again. Odanta has its own print file for this, as Lintora has.
- **Lintora.** The AI desk's data note was cut after three lines, with two lines on the next page. Now the notes stay together on the page after the four AI cards.

**What is still not ideal.**

- Lintora's page 10 holds only the AI notes and is about a quarter full. The roles list after it needs a page of its own, so it cannot move up. Its last page holds "Next steps" alone, which reads as a closing page.
- Tailora's page 3 is about 60% full, because the "Built before" card is kept whole and starts the next page.
- Lintora's and Odanta's timelines each sit on a page that is about half white, and Odanta's roles page is about 60% full. Both were so before release 1.

## 9. Checks

| Check | Result |
|---|---|
| `node scripts/validate-posts.mjs` | Passed. |
| `node scripts/check-dashes.mjs` | Passed: 719 files, no em dash or spaced en dash in copy. |
| `npx tsc --noEmit -p .` | Passed, no errors. |
| `npm test` | 294 tests: 293 passed, 0 failed, 1 skipped. The skipped one is an older test that skips itself, not part of this release. |
| LIVE build (`VERCEL_ENV=production npm run build`) of a clean copy of the branch | Run three times: after the review fixes (`373be78`), after the print fixes (`2bccf5f`) and after the PDFs (`b285ebd`). Each ended "seo-lint: all checks passed": 213 pages, 198 sitemap addresses, one warning (Tailora's proposal-reach, section 6). Lintora's page was 991,803 bytes each time. |

One more LIVE build is run from the commit that adds this report. This file changes nothing on the site.

## 10. What to measure next (plan section 10)

1. **The day this goes live.** Send the changed addresses to IndexNow, and put them at the top of the daily request list in Search Console.
2. **Days 3, 7 and 14.** URL Inspection for each product address. "Crawled, currently not indexed" on day 14 is a quality signal: review the page, do not just ask again.
3. **Every Monday.** The Pages report, one sitemap at a time: indexed over submitted. Read the proposals group apart from the blog group. Bing Webmaster Tools too: Bing had 2 of our addresses on 9 Oct.
4. **Add the tracker rows** K208 to K252 and B15 to B17 (plan 10.1). Read P1 and P2 rows weekly and the rest monthly. Gulf rows on `.in` are watch rows.
5. **Day 28 after a page is indexed.** The Performance report for that page, by query: which heading phrases it shows for, and at what position. This is the heading test (plan 4.1.3). It decides whether any feature page is worth building.
6. **Day 28, then monthly.** For each main phrase, check that two of our addresses do not show for one search and swap places. Read "custom erp software", "custom construction erp" and "custom dental software" as one group, because that group decides the ERP page's exit test.
7. **Hold each new title for 28 days.** One change per page, then wait.
8. **Monthly.** Enquiries by landing page for everything under `/proposals`, with PDF downloads, tour plays and walk-through requests.
9. **1 Dec.** The joint review.
10. **9 Jan 2027, the price review.** A product with no enquiry from any source in its first 90 days gets no further page or post.

What to expect: 0 to 2 enquiries from search across all four products by 1 December. That is the plan's estimate, not a measurement. The first customer has to come from outreach, and these pages are what we send that person to.
