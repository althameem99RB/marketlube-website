# Posts and case studies after the SpiderWorks study: what to fix, in order

**Sweeper 2 (blog posts and case studies), 8 Oct 2026, 19:20 to 20:05 IST. Read-only: nothing outside `sw-actions/` was written (this file, plus the scripts and outputs in `sw-actions/posts-tools/`).** Execution is approved and runs as a separate build after release 21 merges; this is the plan for it.

**What was swept:** every blog post, 85 in all: the **72 live** posts (the brief said 81; the live repo and `sitemap-blog.xml` hold 72 posts, and the sitemap's 79 blog URLs include 7 category pages), the **8 consultant posts** of push 22 (scheduled 10 to 17 Oct) and the **5 education posts** of push 23 (drafts, dated 10 Oct as a placeholder); and every case study, **16** once push 21 adds Drillshore Academy and Zealous Learning, plus the branding hub and its 5 brand studies.

**Against:** the reviewed SpiderWorks report and its four research files, our rules (SEO-PRACTICES, SEO-KEYWORDS, CONTENT-AUTHORING, CONSENT-REGISTER, SEO-BLOG-PLAN), Keyword Planner (7 Oct), Cowork (7 and 8 Oct), the rank tracker and TASKS, so nothing below repeats an open item (the last section lists what is already tracked).

**How to read it**
- Rankings are **DuckDuckGo India (Bing's index), 8 Oct**, from the study's 80 searches; Google India figures are Cowork's signed-in checks of our own site. Demand is Keyword Planner's 7 Oct range, written "India / Kerala".
- Post IDs are SEO-BLOG-PLAN's (A1, C13, W2 ...); CP1 to CP8 and B3 are the consultant wave, E7 to E11 the education build. The table at the end maps every ID to its slug.
- **Link-only** edits leave `updated` alone (CONTENT-AUTHORING §6). An edit that adds a fact or a figure sets `updated` and adds a changelog line.
- A client named in a post needs its CONSENT-REGISTER row (§7, and §1, §8 or §10 for figures) **before** the edit ships.
- **When:** push 22 edits 25 live posts (mostly their closing lines), and push 23 edits E1, E2, E6, A18, E4, E5, C17 and B13. To avoid merge conflicts, run this as **pass 1** on a branch cut after push 22 merges (planned 9 Oct), put the E1 and E2 items **inside the push 23 build**, and run **pass 2** (content with figures, person-page links, case-study rows) after push 23. "Docs" items can go any time.

---

## In one minute

1. **Every post links a money page within its first 150 words** (the validator's rule): 72 of 72 live (at words 22 to 141), and the 13 coming posts as drafted. **One planned edit breaks it:** push 23's new quick answer for E1 moves its first money link to word 155, and the build fails past 150 (F2).
2. **Four live posts say Meta's free click-to-WhatsApp window lasts 72 hours,** one of them in its meta description. Our own plan says "up to 7 days", and TASKS N10 lists only three of the four (F1).
3. **Two posts are orphans in practice:** no post links them and, in a simulation of the site's related-posts code, no post lists them. One is **V1, our only page in the format Bing rewards for "saas explainer video"** (100 to 1K a month in India; six of DuckDuckGo's top ten are example lists) (F3). The other is A15 (F14).
4. **The pages the report wants supported get too few early links from posts:** the social media page 1 post linking it in the first 150 words (the report asks for 3), the AI video page 1, the SaaS page 1, the video page 3, and **the Calicut web page none from any post**, though it links A2 (F4 to F6).
5. **Drillshore and Zealous:** no live post links them; pushes 21 and 23 give Zealous 3 links and Drillshore 2, all from education posts. Their Meta figures answer the questions of A9 (cost per lead) and C22 (Gulf NRIs), and Zealous's case study already links both (F8).
6. **Person pages:** no live post links them in the text. Push 22 adds closing links on 17 posts, **none of them SEO posts**, though "seo expert in kerala" (1K to 10K / 1K to 10K) is the person page's head term and its results are freelancers' own sites (F9).
7. **Case studies link out to posts in 2 of 16** (Clarix, Zealous), and none of the four local clients behind the Calicut web page links back to it (F10).
8. **Self-ranked lists: we publish none.** On DuckDuckGo, half the first page for "best digital marketing agency in kerala" (1K to 10K / 1K to 10K) is list articles; B5 is our disclosed, unranked answer and B4 (web design, about 10 Dec) is the last pilot slot. Candidates after the pilot's 90-day data are under "Buying guides". One page to check off-site: our own ReelsBuddy blog ranks #6 for "video production company in kochi" with a page titled "Top Video Production Company in Kochi" (F17).

---

## The ranked fix list

### P1: do first (accuracy, a build blocker, and the links the report asks for)

**F1. Correct the 72-hour WhatsApp window in four posts** (accuracy, live now; widens TASKS N10)
- **Posts:** A7 `click-to-whatsapp-ads-guide` (its meta description and five places in the body, the FAQ included), A4 `whatsapp-crm-guide` (three places), A18 `education-admission-marketing-kerala` (one), **A15 `real-estate-lead-generation-dubai` (one; not in N10)**.
- **Why:** SEO-BLOG-PLAN's E5 row records the finding that the window lasts "up to 7 days", not 72 hours; N10 asks for the re-check on A4, A7 and A18 only.
- **Do:** read Meta's pricing page on the day; correct all four with Meta's wording and the date read; set `updated` and a changelog line on each. Check C3 `whatsapp-ai-chatbot-business` too (it describes the window without a number).
- **When:** pass 1 (none of the four is edited by push 22; A18's push 23 edits are in its timing table). **Effort:** about 1 hour.

**F2. Two fixes inside push 23's E1 and E2 edits** (build blocker, stale count)
- **E1 `education-marketing-case-studies`:** spec §4.8 replaces E1's quick answer to add Drillshore. On push 21's text, that moves the first money link (the disclosure's link to `/industries/education`) **from word 139 to word 155**; `scripts/validate-posts.mjs` fails any post past 150, so the build fails. The education build's validation copies ran on the old E1 ("six case studies"), so they didn't see it. **Do:** the simplest fix is to link "education" in the quick answer's "eight education case studies" to `/industries/education`, which puts the first money link near word 14; otherwise cut 5 or more words before the disclosure without dropping any label ("Meta's count", "as our team reports").
- **E2 `education-consultancy-marketing-strategy`, line 128:** "For how this looks across our six education clients". E1 itself says five clients and one product today, six clients after push 21 and seven after push 23, and §4.8 doesn't touch this line. **Do:** drop the number ("across our education clients") and add it to E2's push 23 changelog line.
- **When:** inside the push 23 build. **Effort:** 15 minutes.

**F3. Give V1 its first links from other posts**
- **Post:** V1 `saas-explainer-video-examples` (the ten films we made for Xale). **0 posts link it**, now and after pushes 21 to 23, and no other post's related list includes it (simulation of `relatedPosts()` in `src/lib/blog.ts`). Apart from template lists (the blog index, its category page, the person page's list of posts), only the SaaS page links it, and that page itself showed "Referring page: None detected" on 7 Oct (Cowork).
- **Why it matters:** "saas explainer video" is 100 to 1K / 10 to 100 (Planner). DuckDuckGo's first page for it on 8 Oct was six example lists out of ten (vidico.com #1, supademo.com #2, whatastory.agency #4, b2w.tv #6, solairmotion.com #8, a YouTube list #10). V1 is the one page we have in that format.
- **Do (link-only), each beside the SaaS page link already there:** C27 `corporate-video-ideas-kerala-businesses` line 135 ("For a software product, the same explainer can be made from the app's own screens"); A16 `short-form-video-formats-gulf` line 75 ("a short motion video built from your app's own screens"); E3 `edtech-marketing-strategy-india` line 75 ("a short product video of your platform"); C26 `ai-video-ads-vs-shoot` line 80 (the sentence on the SaaS page's starting price). Anchors such as "ten examples we made for Xale"; not "saas explainer video" every time. The Xale case study's product-videos chapter links V1 too (F10). Tracker note on K46 (F12).
- **When:** pass 1. **Effort:** 30 minutes.

**F4. Three early links to the social media page**
- **Why:** report §3.6 asks for 3 or more related posts linking each main service page within their first 150 words. `/services/social-media-marketing` has one (A20); E11 adds a second on push 23.
- **Do (link-only):**
  - C19 `hotel-social-media-marketing`, second paragraph: "We plan and run Instagram for resorts and stays as part of our marketing for hotels..." → link "Instagram for resorts and stays" to the social page (the industry link stays). Change the later anchor "social media for resorts and stays" (word 2412) so the two don't repeat.
  - A16 `short-form-video-formats-gulf`, opening: "That is the brief we work to in short-form video production" → add "and social media management", linked (the video link stays first, at word 123).
  - B3 `freelancer-vs-agency-kerala` (push 22), opening: "It applies whether you need social media, Meta and Google ads, SEO or a website" → link "social media" (its only early money link today is SEO, at word 134).
- **Result:** 5 posts link the social page early (A20, C19, A16, B3, E11). **When:** pass 1. **Effort:** 15 minutes.

**F5. Link the Calicut web page from A2, and retire A2's planned Calicut heading**
- **Why:** `/web-design-company-calicut` (built 7 Oct) is the report's first test of a city page on our domain, read on 1 Dec. **No post links it**, now or after pushes 21 to 23. Its FAQ "How much does a website cost in Calicut?" links A2; A2 doesn't link back.
- **Do:** in A2 `website-development-cost-kerala`, one sentence after the first price table, linking the Calicut page (an anchor such as "web design for Calicut businesses"): prices follow the work, not the city, which is what the Calicut page's own FAQ says. Put N8's Luxart and Yesjay sentence in the same section (Luxart is one of the Calicut page's four local clients). A2 has no CONSENT-REGISTER §7 row: add one (Luxart, Yesjay; facts as their case studies print them).
- **Don't:** write the "Calicut + Kochi H2s" that SEO-BLOG-PLAN's A2 row plans. Since 7 Oct the Calicut page answers the Calicut cost question with FAQ markup, so an A2 heading would compete with the page the report is testing, and the Kochi page is noindex until D25. Change A2's row to "one Calicut link; a Kochi line only once the Kochi page is indexed". The same holds for A1's planned "Kochi and Calicut H2s": keep them cost questions, link the homepage for Calicut, and no Kochi link until that page is indexed.
- **When:** pass 1. **Effort:** 30 minutes plus the register row.

**F6. Link the video page from the posts that describe our video work**
- **Why:** report step 2 puts Calicut and Malabar video proof on `/services/video-production` now and decides a separate Calicut page on 1 Dec. After pushes 21 to 23, 9 posts link the video page, 3 in their first 150 words, none with a Calicut anchor. E1, E2 and C19 list video production in `services` and C13 describes our video volume, but none of the four links the page in its text.
- **Do (link-only):** E1, the Skymark section ("more than 60 video creatives a month") and the VONA section ("presenter-led vertical videos made by our team", with the anchor "our video team in Calicut"); E2, "Volume has a cost, so price it per video"; C19 `hotel-social-media-marketing`, "When you film, film for the ads too"; C13 `meta-ads-updates`, "Kerala advertisers need a steady stream of new creatives". Keep anchors descriptive and at most one with "Calicut"; today 4 of the 13 post links to this page read "video production", well under the 30% exact-match line.
- **Optional, inside push 23:** E7, E8 and E10 list video production in `services` and don't link it.
- **When:** E1 and E2 inside the push 23 build (both files change there); C19 in pass 1; C13 in pass 2, together with its F8 edit to the same section. **Effort:** 20 minutes.

**F7. Link the case study wherever a post already names the client** (extends TASKS N8)
- C27 names Skymark four times without a link (line 186, "Skymark's reels, at 60+ video creatives a month") → `/case-studies/skymark-education`.
- C22 `how-to-target-nris-facebook-ads` names Big Deals and links only its /work page → add `/case-studies/big-deals-realtors`.
- C26 names VONA ("the Meta ads we made for VONA School of Design") and ZAJEL ("Our film for ZAJEL") without links → their case studies.
- C13 and E2 name ReelsBuddy without a link → `/case-studies/reelsbuddy`.
- C2 `ai-lead-scoring` (3 mentions), CP1 (16) and CP8 (5) name Xale and link only xale.in → one link each to `/case-studies/xale`, our proof page for software.
- Every client here is already in its post's register row (Xale and ReelsBuddy are ours), so no new row. Do it in the same pass as N8's redo.
- **When:** pass 1 (C2, C22, C26, C27), pass 2 (C13, CP1, CP8), push 23 (E2). **Effort:** 20 minutes.

### P2: next (new proof in posts, person pages, case-study links, tracking)

**F8. Put Drillshore's and Zealous's figures where they answer the post's question** (content; register rows first)
- **Why:** Zealous's case study already links A9 ("How these costs compare with published ranges") and C22 ("How to reach parents in the Gulf with Facebook and Instagram ads"); neither post uses its figures or links back. Drillshore's case study links no post, and its branch notes that A9, A18, E4 and others each need their own register row before citing it.
- **A9 `cost-per-lead-benchmarks-india-uae`:** widen "What did one education account we ran pay per enquiry?" to three accounts. Add Zealous (three hook videos launched 5 Sep 2026: 227, 198 and 38 enquiries at ₹36.74, ₹42.65 and ₹215.23 each; 772 student enquiries in its export, 13 Jun 2024 to 4 Oct 2026) and Drillshore (5,761 course enquiries at ₹47 each on the 12 campaigns that brought them in; 9,602 placement-drive applications at ₹5.67, counted apart), all Meta's count, worded as their case studies print them, with the "an enquiry is not an admission" caveat A9 already uses. In its FAQ "What is a good cost per lead for real estate in Dubai?", link A15. And keep A9 on the performance page: push 22's reading list makes it the second fallback, so it drops off the page once CP6 is public (10 Oct); make it a fifth pick in `src/content/reading.ts`.
- **C22**, "How do you measure an NRI campaign?": Zealous's online tuition, 124 enquiries from Kerala families at ₹249.63 each against 18 from Gulf families at ₹810.37, with 1,000 impressions costing about ₹125 in Kerala and ₹518 in the Gulf (Meta's count, to 4 Oct 2026). Say plainly that the Gulf sample is 18 enquiries, and keep the case study's own caveat: a Gulf enquiry is never assumed to be worth more.
- **C13**, "Why does creative volume matter more now?": the Zealous hook test in one sentence (about six times the enquiries for about the same money, Meta's count). It is the "different hooks" point the section makes, with our own numbers.
- **CP7 `meta-ads-audit-checklist`** (push 22): Drillshore as the example for keeping different results apart (course enquiries at ₹47 against placement-drive applications at ₹5.67).
- **Rules:** CONSENT-REGISTER first: Zealous's §1 page list and new §7 rows for A9, C13 and C22; Drillshore §10 rows for A9 and CP7. `updated` and a changelog line on each post. Never an admission or placement figure, an employer's name, a daily budget for Drillshore, or a blended student and job-seeker cost.
- **When:** pass 2. **Effort:** 2 to 3 hours with the checks.

**F9. Person pages: link them from the posts that prove them** (link-only, after push 22)
- **Why:** bylines link the person pages, but no live post links them in its text. Push 22 adds closing links on 17 posts (AI, CRM and ERP, branding, packaging, Meta ads), none on SEO. After push 22 the person page's SEO topic links A11, C15 and W8, which don't link back.
- **Do (closing paragraph, never inside an FAQ):**
  - A11 `generative-engine-optimization-guide`, C15 `track-ai-traffic-ga4`, C16 `llms-txt-guide`, C17 `seo-for-educational-institutions`, W8 `website-redesign-seo-checklist` → `/people/althameem-ali#topic-seo` (the consultation chip exists in push 22).
  - E5 `convert-enquiries-into-admissions` quotes "Our co-founder, Althameem Ali" without a link → link the name.
  - A8 `meta-ads-vs-google-ads-kerala` and C13 → `/people/fidal-p#topic-ads-audit`; C19 → `/people/fidal-p#topic-social`.
- Vary the anchors; "SEO expert in Kerala" at most once across all of them.
- **When:** pass 2. **Effort:** 30 minutes.

**F10. Case studies: one "Read next" link to the post that uses each as proof, and the Calicut web page from its four clients**
- **Why:** 14 of 16 case studies link no post (only Clarix → A9 and Zealous → A9, C22, E5, E6). Chapters can carry a link row, as Zealous's do.
- **Read next:** Xale → V1 (in its product-videos chapter) and B13; VONA → E6; Skymark → E2; Bosq → C26; Big Deals, Hiline and Luxart → C18; Yesjay → A2 (after F5); DiYES → C14 (E8 after push 23); TasHeel → E3 (E11 after push 23); Willmount → C19; ZAJEL → C24; ReelsBuddy → CP3 (public from 11 Oct); Drillshore → E9 (after push 23).
- **Calicut web page:** Luxart, Hiline, Skymark and Clarix are the four local clients the Calicut page and its code gate count, and none of their case studies links the page. Add one link each in the website chapter or the credits (the service and project "both ways" rule, PRACTICES §3).
- **When:** pass 2. **Effort:** 1 to 1.5 hours.

**F11. A12: add the two red flags the study found** (content)
- A12 `how-to-choose-digital-marketing-agency` already warns about ranking guarantees and fake reviews. Add, under "What are the red flags when choosing an agency?":
  - **Star ratings an agency gives itself in its page code.** Google's review snippet page (updated 8 Sep 2026): "If the entity that's being reviewed controls the reviews about itself, their pages that use LocalBusiness or any other type of Organization structured data are ineligible for star review feature." Tell the reader how to check (search the page source for "aggregateRating").
  - **Offers of links from sites the agency owns, or article swaps.** Google's spam policies (updated 28 Aug 2026) list "Buying or selling links for ranking purposes" and "Excessive link exchanges" as link spam.
- Name no agency. Re-read both Google pages on the day (the study's copies sit in the scratch folder). `updated` and a changelog line. **When:** pass 2. **Effort:** 45 minutes.

**F12. Tracker and registry rows for posts** (docs)
- **New tracker rows**, with the next free IDs (push 23 takes K83 to K109, so the report's K109 to K121 need renumbering; its K115 is the first row here, add it once):
  - product label design → W2 `product-label-design` (1K to 10K / 100 to 1K; not in Google's top 50, Cowork 8 Oct)
  - label design → W2 (1K to 10K / 100 to 1K)
  - packaging design cost in india → W1 (10 to 100 / 10 to 100)
  - fssai packaging regulations → W3 (10 to 100 / 10 to 100)
  - best digital marketing agencies in kerala → B5 `digital-marketing-agencies-kerala` (its list query; SEO-BLOG-PLAN §F's six-month merge rule can't run without it)
  - best digital marketing agency in kerala → `/digital-marketing-agency-kerala` (1K to 10K / 1K to 10K; record which of our URLs shows: W1 below)
  - saas explainer video examples → V1
- **K46** ("saas explainer video" → the SaaS page): add a note that its results are example lists and to record V1 if V1 shows.
- **Drillshore:** an SEO-KEYWORDS §1.1 row and tracker row B12. Zealous got its §1.1 row and B13 in push 21; Drillshore got neither (the lint allows case studies without a row, so nothing failed).
- **SEO-BLOG-PLAN:** the "Links to" cells of the posts touched in F3 to F8, and the A1 and A2 upgrade notes (F5).
- **Effort:** 30 minutes.

**F13. Five posts link pages Google is told not to index** (TASKS N15, open; these are the five)
- A17 `clinic-marketing-kerala` → `/industries/healthcare` (word 125); A21 `jewellery-wedding-season-marketing` → `/industries/jewellery` (103); A10 `local-seo-calicut-google-map-pack` → `/industries/healthcare` (1659); A14 `ramadan-marketing-strategy` → `/digital-marketing-agency-riyadh` (1527); A16 → `/digital-marketing-agency-riyadh` (429). Point each at the nearest indexable page, or leave the words unlinked until the page passes its gate.

### P3: when the above is done

**F14. Under-linked posts and missing cross-links** (link-only)
- **N3 `ai-automation-cost-india`**: 0 posts link it today, 1 after push 22 (CP1). Link it from C6's "What does it cost to run?", from B11 where it lists what drives a build's cost, from C3's cost section ("ai chatbot development cost in india" is N3's query) and from C8's running-cost section.
- **A15**: from A9's Dubai real estate FAQ (F8) and A5's "How do you sell to NRI buyers in the Gulf?".
- **A20** (1 link): from A10 ("a family on Mavoor Road choosing a restaurant") and A16.
- **A21** (1 link): from A8 ("every textile shop, jewellery showroom ... is pushing offers").
- **A22** (1 link): from A2's "booking engines" and C14's "Resorts and travel" row.
- **Cross-links:** C6 → CP1 (CP1 links C6, not back); A6 → CP8 (CP8 prices Zoho and custom implementations).
- **Optional:** A3 → `/case-studies/branding` (branding cost, with the brand studies as proof); the homepage from the Calicut cost sections (B3's "What does each option cost in Calicut?", and A1's when it ships).

**F15. The AI video page from C27.** Two posts link `/services/ai-video-production` (C26, A16), one early. C27 line 143 ("Our AI films for a furniture retailer ... our AI videos page plays them in full") is the natural place for a third. Its bigger gap is watch pages (D50).

**F16. Day-30 data (1 Nov).** B2, the relaunch log (N20, 12 Nov), is the place for the indexing figures the study measured: Google 34 of 118 known pages indexed (4 Oct data), Bing 2 URLs, 1 of 80 DuckDuckGo searches, the IndexNow joined-URL bug and its fix, then November's numbers. A11's "We'll report what changes once there is enough data" then gets one sentence and a link to B2.

**F17. Check ReelsBuddy's own "Top Video Production Company in Kochi" page.** `reelsbuddy.co.in/blog/top-video-production-company-kochi-2026` ("Top Video Production Company in Kochi - Complete 2026 Guide") is #6 on DuckDuckGo for "video production company in kochi" (15:44 re-check). The page is drawn by script, so curl saw only its shell. Open it in a browser: if it lists ReelsBuddy first, it is the self-ranked list the report says our own brands must never publish (§3.8). Ask the ReelsBuddy site team (O4) to make it unranked with a disclosure, or take it down. Not on marketlube.in, so no build work.

**F18. The Calicut web page from A10 (optional).** A10's "What should your website do for local SEO?" could carry one plain link to `/web-design-company-calicut`. A10 is a do-it-yourself guide ("never uses 'services' or 'expert' phrasing", its registry row), so one link at most.

### P4

**F19. Look-alike heading skeletons.** B14 and A6 share four near-identical H2s; C1 and C7, A3 and W1 share three ("How do the three-year costs compare?", "Is there a middle path?", "A quick decision checklist"). Different topics, so no cannibalisation, but templated skeletons are what scaled-content reviews notice. Vary the generic H2s at each post's next refresh.

---

## Watch rules: decide on data at the day-60 review (1 Dec, D48)

**W1. The Kerala head terms.** "digital marketing agency in kerala" and "best digital marketing agency in kerala" (1K to 10K / 1K to 10K each) belong to `/digital-marketing-agency-kerala` (SEO-KEYWORDS §0.1: singular "best" goes to the money page). Two posts sit close: A12's title holds "Digital Marketing Agency in Kerala" and an H2 asks what "best digital marketing agency in Kerala" should mean; B5 is a list. On DuckDuckGo, list articles fill half the first page for the "best" search (noirandblanco.com #2, askdaman.com #4, progbiz.io #6, iide.co #7, coralbees.com #9) and four places for "digital marketing company in kerala" (iide.co #1). **Rule:** if Search Console shows A12 for either head term, rename its H2 and keep its title; if B5 shows for the "best" search, keep it (it is the format those results reward, disclosed and unranked) and keep its early link to the Kerala page (word 119). The Kerala page has no "best" FAQ (for the pages sweep). **Watch, added 10 Oct 2026 (push 24a, plan 24a-3):** the Kerala page now asks A12's own question, "How do you choose a digital marketing agency in Kerala?", in a short informational FAQ that links A12. If Search Console shows the Kerala page for A12's how-to searches while A12 loses them, reword the question to "What should you check before hiring a digital marketing agency in Kerala?"

**W2. C11 and the custom software page.** C11's title, "How to Choose a Software Development Company in Kerala", holds "software development company in kerala", which the page's own title ("Custom Software & ERP Development in Kerala") doesn't. Watch K23 and both pages' Search Console queries; if C11 shows for "software development company in kerala", drop "in Kerala" from C11's title and keep Kerala in its description.

**W3. B4 and the web development page.** "web design company in kerala" (1K to 10K / 1K to 10K) is not in the web page's title (auditor), and on DuckDuckGo SpiderWorks' own list ranks for it (#17) and for "web design company in kochi" (#7). Watch K10 for 28 days after B4 ships.

**W4. V1 and the SaaS page.** Expect V1, not the SaaS page, for "saas explainer video" (example-list results, F3), and the SaaS page for "saas explainer video company" (K45). Don't force the head term onto the SaaS page.

**W5. Post pairs to watch in Search Console:** CP3 and CP4 ("how to scale a business": CP4 owns it); C6 and CP1 ("ai for small business"); C21 and W3 ("fssai packaging and labelling regulations": W3 owns the combined name; see K19); A6 and CP8 (Zoho costs); B3 and Fidal's page ("marketing consultant in kerala": the page owns it).

**W6. Cadence and indexing.** Thirteen posts arrive between 10 and about 17 Oct (CP6 on 10 Oct, and E7 to E11 dated 10 Oct as a placeholder, so six could go public on one day) while Google listed 74 of 118 known pages as discovered, not indexed (4 Oct data). Apply the report's step 9 test every Monday: the share of posts 14 or more days old that are indexed should rise week on week; two flat weeks mean 2 to 3 posts a week. **Ask for indexing in this order** once the money pages are done: W2 (1K to 10K), E7 and E8 (100 to 1K), V1 (head term 100 to 1K), then E10, W1, W3, E6 and W9 (W1, W2, W3, E6 and W9 were unknown to Google on 8 Oct).

---

## Buying guides, never self-ranked lists

We publish no list that ranks us (SEO-PRACTICES §2.5, §12), and nothing below changes that. Where the results reward a list, the honest format is the pilot guide: disclosure in the first line, a method box, alphabetical, public facts with dates, no verdicts, a quarterly re-check.

**G1. B5 stays as it is.** It meets every pilot rule (disclosure first, method table, alphabetical, facts dated 4 Oct, nobody ranked). Add its tracker rows (F12). Its quarterly re-check is due by 4 Jan 2027: run the searches on DuckDuckGo India with the study's scripts once they are in the repo (report decision 10), and name the engine in the method box so anyone can repeat it.

**G2. B4 is the last pilot slot** (web design companies in Kerala, about 10 Dec; draft in `docs/drafts/`). The study backs it: list pages hold places for "web design company in kochi" (SpiderWorks' own list #7), "website development company in calicut" (flashyminds.com #5) and "website development company in kerala" (rajeshrnair.com #9). Settle two things before it ships: the draft leaves Marketlube out while B5 includes us on the founder's call, so pick one rule and say it in the disclosure; and re-run the searches on the publish day (the draft's are from 30 Sep).

**G3. No third guide before the pilot's 90-day data** (B5: 5 Jan 2027, SEO-BLOG-PLAN §F). Then, in order of the evidence in the 80 searches:
1. **SEO companies in Kerala** (already in §G as `seo-companies-kerala`): onecity.co.in's "31 Best SEO Companies in Kerala" is #1 for "seo company in kerala" (1K to 10K / 1K to 10K) and coralbees.com #5; for "seo company in calicut", brandveda.in's "Top 10 SEO Company in Calicut" is #3 and kcodex.com's "Best SEO Companies in Calicut" pages #1 and #2.
2. **CRM development companies in Kerala** (not in §G): SpiderWorks' self-ranked "Top 10 CRM Development Companies in Kochi, Kerala" is #1 for "crm development company in kerala". A disclosed, unranked guide is the honest reply; the CRM page keeps the singular search.
3. **Social media marketing agencies in Kerala and Calicut:** photowant.com #4 (Kerala), brewmyidea.com #6 (Calicut).
4. **Digital marketing agencies in Calicut** (B5's first draft, `docs/drafts/digital-marketing-agencies-calicut.md`): iide.co #2 and captica.in #5 for "digital marketing agency in calicut".
- Each would sit next to a money page's singular search, so each gets a W1-style watch row before it ships.

**G4. Never** a list on marketlube.in, xale.in or reelsbuddy.co.in that ranks us first, and never keyword-anchored links to us from our own brands (report §3.8; F17).

---

## Case studies

Demand for every "[client] case study" and brand search is unmeasured (SEO-KEYWORDS: "brand rows unvalidated"). "Posts linking it" counts links in post text, not templates.

| Case study | Target (SEO-KEYWORDS §1.1) and tracker row | Posts linking it: now / after 21 to 23 | Named in a post with no link | Links out to posts | Fixes |
|---|---|---|---|---|---|
| `xale` (ours) | hub row: "[client] case study", crm for study abroad consultancies · B10, P02, P03 | 14 / 15 | C2, CP1, CP8 (link xale.in only) | none | F7; F10 (V1, B13). Founder wording: push 22 §7.9; Skymark chapter: push 23 EQ-2 |
| `clarix` | clarix education · B09, K43, P01 | 8 / 13 | none | A9 | F10 (C17); F10 Calicut web link |
| `diyes` | diyes international · no row | 5 / 7 | none | none | F10 (C14, then E8) |
| `vona-school-of-design` | vona school of design · B02 | 6 / 10 | C26 | none | F7; F10 (E6) |
| `drillshore-academy` (push 21) | **no §1.1 row · B12 unassigned** | 0 / 2 (E1, E9: push 23) | none | none | F8 (A9, CP7); F10 (E9); F12 (row, B12) |
| `zealous-learning` (push 21) | zealous learning case study · B13 | 0 / 3 (E1, E6, E11) | none | A9, C22, E5, E6 | F8 (A9, C22, C13 link back) |
| `bosq` | bosq case study · B07 | 2 / 2 | none | none | F10 (C26); N8 adds A16 |
| `skymark-education` | skymark education · B03 | 5 / 7 | C27 | none | F7; F10 (E2); F10 Calicut web link; push 23 EQ-2 wording |
| `luxart-builders` | luxart builders · B04 | 2 / 2 | none | none | F5 (A2); F10 (C18); F10 Calicut web link |
| `yesjay` | yesjay · B08 | 0 / 0 | none | none | F5 (A2); F10 (A2) |
| `big-deals-realtors` | big deals realtors · B06 | 1 / 1 | C22 | none | F7; F10 (C18); N8 adds A5 |
| `hiline-developers` | hiline developers · B05 | 1 / 1 | none | none | F10 (C18); F10 Calicut web link; N8 adds A5 |
| `reelsbuddy` (ours) | hub row · K44 (its proof search) | 9 / 12 | C13, E2 | none | F7; F10 (CP3). Figures: push 22 §7.10 |
| `zajel` | zajel case study · B11 | 5 / 5 | C26 | none | F7; F10 (C24); screens wait on N23 |
| `tasheel-moral-academy` | tasheel moral academy · no row | 5 / 7 | none | none | F10 (E3, then E11) |
| `willmount` | willmount · no row | 1 / 1 | none | none | F10 (C19) |
| `branding` hub and 5 brand studies | brand identity case studies; each brand's name | C28 links all six; C19 also links Ynad | none | none | F14 (A3 → the hub, optional) |

No stale fact turned up in the case studies that isn't already scheduled: Skymark's "two years on Xale" (push 23 §4.8), Xale's "co-founded by Marketlube's founder" (push 22 §7.9), ReelsBuddy's figures (push 22 §7.10), ZAJEL's screens (N23).

---

## Every post

"First money link" is the validator's rule (the first link to `/services/*`, `/industries/*` or `/digital-marketing-agency-*` that is indexable, and the words before it). "Posts linking in" counts links from other posts' text, today and after pushes 21 to 23 merge; bylines, related posts, category pages and the person pages' post lists add more for every post. "Posts it links" is the number of other posts its text links, after the pushes. "dma-" is a `/digital-marketing-agency-` page, "svc:" a service page, "ind:" an industry page. Push 23's link-only edits (A18, E4, E5, C17, E6) and the hub's new "Read next" lists add further links to E7 to E11 on their day.

| ID | Post | Live | Target query (front matter) | Planner, India / Kerala | First money link (word) | Posts linking in: now / after 21 to 23 | Posts it links | Case studies it links | Fixes |
|---|---|---|---|---|---|---|---|---|---|
| A1 | `digital-marketing-cost-kerala` | live | digital marketing cost in Kerala | not measured | dma-kerala (57) | 3 / 5 | 4 | none | F5 (its registry note) |
| A2 | `website-development-cost-kerala` | live | website development cost in Kerala | not measured | svc:web-development (110) | 5 / 5 | 4 | none | F5, F14 |
| A3 | `branding-cost-india` | live | branding cost in India | not measured | svc:branding (113) | 4 / 4 | 4 | none | F14 (optional), F19 |
| A4 | `whatsapp-crm-guide` | live | whatsapp crm | not measured | svc:crm-development (136) | 13 / 15 | 5 | none | F1 |
| A5 | `real-estate-crm-kerala` | live | real estate crm kerala | not measured | svc:crm-development (125) | 2 / 2 | 5 | none | F14 |
| A6 | `zoho-crm-vs-custom-crm` | live | zoho crm vs custom crm | not measured | svc:crm-development (62) | 7 / 8 | 5 | none | F14, F19 |
| A7 | `click-to-whatsapp-ads-guide` | live | click to whatsapp ads | not measured | svc:performance-marketing (100) | 14 / 16 | 4 | none | F1 |
| A8 | `meta-ads-vs-google-ads-kerala` | live | google ads vs meta ads | not measured | svc:performance-marketing (95) | 5 / 6 | 6 | none | F9, F14 |
| A9 | `cost-per-lead-benchmarks-india-uae` | live | cost per lead India | not measured | svc:performance-marketing (134) | 10 / 13 | 3 | clarix | F8, F14 |
| A10 | `local-seo-calicut-google-map-pack` | live | local SEO Calicut | not measured | svc:seo (127) | 6 / 6 | 4 | none | F13, F14, F18 |
| A11 | `generative-engine-optimization-guide` | live | generative engine optimization | not measured | svc:seo (141) | 7 / 7 | 4 | none | F9, F16 |
| A12 | `how-to-choose-digital-marketing-agency` | live | how to choose a digital marketing agency in kerala | head "digital marketing agency in kerala": 1K to 10K / 1K to 10K | dma-kerala (119) | 3 / 4 | 4 | zajel | F11, W1 |
| A13 | `indian-brands-launch-uae` | live | Indian brands expand to UAE | not measured | dma-dubai (97) | 4 / 4 | 4 | none | - |
| A14 | `ramadan-marketing-strategy` | live | Ramadan marketing strategy | not measured | dma-gcc (113) | 3 / 3 | 1 | none | F13, F15 |
| A15 | `real-estate-lead-generation-dubai` | live | real estate lead generation Dubai | not measured | ind:real-estate (126) | 0 / 0 | 3 | none | F1, F14 |
| A16 | `short-form-video-formats-gulf` | live | short form video marketing UAE | not measured | svc:video-production (123) | 5 / 5 | 3 | none | F3, F4, F13, F14 |
| A17 | `clinic-marketing-kerala` | live | clinic marketing kerala | not measured | svc:seo (134) | 2 / 3 | 2 | none | F13 |
| A18 | `education-admission-marketing-kerala` | live | admission lead generation | "admission marketing": 10 to 100 / 10 to 100 | ind:education (131) | 6 / 10 | 4 | clarix | F1 |
| A19 | `shopify-vs-woocommerce-india` | live | shopify vs woocommerce india | not measured | svc:ecommerce-development (137) | 4 / 5 | 3 | none | - |
| A20 | `instagram-marketing-restaurants-kerala` | live | instagram marketing for restaurants | not measured | svc:social-media-marketing (79) | 1 / 1 | 3 | none | F14 |
| A21 | `jewellery-wedding-season-marketing` | live | jewellery marketing ideas | not measured | svc:video-production (22) | 1 / 1 | 3 | none | F13, F14 |
| A22 | `resort-direct-bookings-kerala` | live | hotel direct booking | not measured | svc:web-development (22) | 1 / 1 | 3 | none | F14 |
| A23 | `packaging-design-kerala-gulf` | live | uae food labelling requirements | not measured | ind:fmcg-food-brands (112) | 10 / 10 | 5 | none | - |
| A24 | `rebrand-vs-refresh` | live | rebranding | not measured | svc:branding (111) | 3 / 3 | 3 | none | - |
| B3 | `freelancer-vs-agency-kerala` | push 22, 14 Oct | agency vs freelancer | not measured | svc:seo (134) | - / 4 | 2 | none | F4, W5 |
| B5 | `digital-marketing-agencies-kerala` | live | best digital marketing agencies in kerala | singular "best digital marketing agency in kerala": 1K to 10K / 1K to 10K | dma-kerala (119) | 2 / 2 | 2 | none | F12, W1, G1 |
| B11 | `custom-software-development-cost-india` | live | custom software development cost in India | not measured | svc:custom-software-development (81) | 11 / 12 | 8 | reelsbuddy, xale | F14 |
| B13 | `scalable-crm-lessons-xale` | live | how to build a scalable crm | "custom crm development": 100 to 1K / 10 to 100 | svc:crm-development (87) | 10 / 12 | 9 | skymark-education, xale | - |
| B14 | `custom-erp-vs-odoo-zoho` | live | custom erp vs odoo | not measured | svc:custom-software-development (92) | 5 / 7 | 6 | reelsbuddy | F19 |
| C1 | `ai-in-crm` | live | ai in crm | head "ai crm": 100 to 1K / 10 to 100 | svc:crm-development (84) | 8 / 9 | 6 | xale | F19 |
| C2 | `ai-lead-scoring` | live | ai lead scoring | not measured | svc:crm-development (80) | 4 / 4 | 4 | none | F7 |
| C3 | `whatsapp-ai-chatbot-business` | live | whatsapp ai chatbot for business | not measured | svc:crm-development (90) | 6 / 7 | 5 | none | F14 |
| C4 | `offline-conversion-tracking` | live | offline conversion tracking | not measured | svc:performance-marketing (92) | 10 / 11 | 5 | none | - |
| C5 | `dpdp-compliance-checklist` | live | dpdp compliance checklist | not measured | svc:crm-development (88) | 9 / 15 | 4 | none | - |
| C6 | `ai-agents-for-business` | live | ai agents for business | not measured | svc:ai-automation (103) | 3 / 5 | 4 | reelsbuddy, xale | F14 |
| C7 | `ai-in-erp` | live | ai in erp | head "ai erp": 100 to 1K / 10 to 100 | svc:custom-software-development (95) | 4 / 5 | 4 | reelsbuddy | F19 |
| C8 | `llm-integration-guide` | live | llm integration | not measured | svc:custom-software-development (96) | 6 / 7 | 4 | xale | F14 |
| C9 | `low-code-vs-custom-software` | live | low code vs custom development | not measured | svc:custom-software-development (97) | 4 / 4 | 4 | reelsbuddy | - |
| C10 | `pwa-vs-native-app` | live | pwa vs native app | not measured | svc:custom-software-development (86) | 2 / 2 | 4 | reelsbuddy, xale | - |
| C11 | `how-to-choose-software-development-company` | live | how to choose a software development company | not measured | svc:custom-software-development (83) | 4 / 4 | 4 | reelsbuddy, xale, zajel | W2 |
| C12 | `digital-marketing-small-business-kerala` | live | digital marketing for small business | not measured | dma-kerala (84) | 3 / 4 | 7 | skymark-education | - |
| C13 | `meta-ads-updates` | live | meta ads 2026 updates | not measured | svc:performance-marketing (84) | 6 / 10 | 5 | skymark-education, vona-school-of-design | F6, F7, F8, F9 |
| C14 | `landing-page-checklist` | live | landing page optimization checklist | not measured | svc:performance-marketing (90) | 11 / 15 | 5 | diyes | - |
| C15 | `track-ai-traffic-ga4` | live | track ai traffic in ga4 | not measured | svc:seo (92) | 4 / 4 | 3 | none | F9 |
| C16 | `llms-txt-guide` | live | llms.txt | not measured | svc:seo (93) | 4 / 4 | 3 | xale | F9 |
| C17 | `seo-for-educational-institutions` | live | seo for educational institutions | not measured | svc:seo (79) | 7 / 10 | 4 | clarix, xale | F9 |
| C18 | `real-estate-video-marketing` | live | real estate video marketing | not measured | ind:real-estate (97) | 5 / 5 | 5 | big-deals-realtors, hiline-developers, luxart-builders | - |
| C19 | `hotel-social-media-marketing` | live | hotel social media marketing strategy | not measured | ind:hotels-tourism (87) | 3 / 3 | 4 | branding/ynad-mount-resort, willmount | F4, F6, F9 |
| C20 | `how-to-start-a-food-brand` | live | how to start a food brand in india | not measured | ind:fmcg-food-brands (99) | 8 / 9 | 9 | none | - |
| C21 | `fssai-labelling-requirements` | live | fssai labelling regulations | not measured | svc:packaging-design (109) | 10 / 11 | 6 | none | W5 |
| C22 | `how-to-target-nris-facebook-ads` | live | how to target nri on facebook ads | not measured | dma-kerala (101) | 3 / 7 | 13 | none | F7, F8 |
| C23 | `uae-e-invoicing` | live | uae e invoicing timeline | not measured | svc:custom-software-development (97) | 5 / 5 | 4 | zajel | - |
| C24 | `outsource-software-development-india-uae` | live | outsource software development to india | not measured | svc:custom-software-development (105) | 3 / 3 | 5 | zajel | - |
| C25 | `arabic-english-website-design` | live | arabic website design | not measured | svc:web-development (85) | 3 / 3 | 5 | zajel | - |
| C26 | `ai-video-ads-vs-shoot` | live | ai generated video ads | not measured | svc:ai-video-production (100) | 5 / 5 | 4 | bosq, reelsbuddy, tasheel-moral-academy | F3, F7 |
| C27 | `corporate-video-ideas-kerala-businesses` | live | corporate video ideas | not measured | svc:video-production (87) | 3 / 3 | 3 | bosq, luxart-builders, reelsbuddy, vona-school-of-design | F3, F7, F15 |
| C28 | `brand-guidelines-examples` | live | brand guidelines examples | not measured | svc:branding (95) | 7 / 7 | 5 | branding, branding/clarix-education, branding/damascas, branding/tagus-global, branding/tbj, branding/ynad-mount-resort | - |
| E1 | `education-marketing-case-studies` | live | education marketing case studies | not measured | ind:education (139); 155 with push 23's quick answer | 5 / 8 | 8 | clarix, diyes, skymark-education, tasheel-moral-academy, vona-school-of-design, xale, zealous-learning | F2, F6 |
| E2 | `education-consultancy-marketing-strategy` | live | education consultancy marketing strategy | "study abroad marketing strategies": 10 to 100 / 10 to 100 | ind:education (105) | 3 / 5 | 5 | clarix, skymark-education | F2, F6, F7 |
| E3 | `edtech-marketing-strategy-india` | live | edtech marketing strategy india | "edtech marketing strategy": 10 to 100 / 10 to 100 | ind:education (92) | 2 / 4 | 7 | clarix, tasheel-moral-academy | F3 |
| E4 | `education-marketing-calendar-kerala` | live | education marketing calendar | not measured | ind:education (90) | 5 / 10 | 6 | clarix, diyes, tasheel-moral-academy, vona-school-of-design | - |
| E5 | `convert-enquiries-into-admissions` | live | how to convert enquiry into admission | not measured | ind:education (120) | 1 / 9 | 11 | clarix, vona-school-of-design, xale | F9 |
| E6 | `coaching-centre-marketing-strategy` | live | coaching centre marketing strategy | "digital marketing for coaching classes": 10 to 100 / 10 to 100 | ind:education (82) | 2 / 5 | 8 | diyes, tasheel-moral-academy, vona-school-of-design, xale, zealous-learning | - |
| V1 | `saas-explainer-video-examples` | live | saas explainer video examples | head "saas explainer video": 100 to 1K / 10 to 100 | svc:saas-explainer-videos (106) | 0 / 0 | 4 | xale | F3, F12, W4 |
| N3 | `ai-automation-cost-india` | live | ai automation cost in india | not measured | svc:ai-automation (84) | 0 / 1 | 6 | diyes, xale | F14 |
| W1 | `packaging-design-cost-india` | live | packaging design cost in india | 10 to 100 / 10 to 100 | svc:packaging-design (91) | 4 / 5 | 7 | none | F12, F19 |
| W2 | `product-label-design` | live | product label design | 1K to 10K / 100 to 1K | svc:packaging-design (111) | 7 / 7 | 6 | none | F12 |
| W3 | `fssai-packaging-regulations` | live | fssai packaging regulations | 10 to 100 / 10 to 100 | svc:packaging-design (113) | 6 / 6 | 5 | none | F12, W5 |
| W4 | `packaging-design-process` | live | packaging design process | not measured | svc:packaging-design (90) | 4 / 4 | 6 | none | - |
| W5 | `food-packaging-design` | live | food packaging design | not measured | svc:packaging-design (89) | 2 / 3 | 6 | none | - |
| W6 | `ecommerce-packaging-design` | live | ecommerce packaging design | not measured | svc:packaging-design (78) | 2 / 3 | 7 | none | - |
| W8 | `website-redesign-seo-checklist` | live | website redesign seo checklist | not measured | svc:web-development (91) | 2 / 2 | 5 | none | F9 |
| W9 | `website-maintenance-cost-india` | live | website maintenance cost in india | not measured | svc:web-development (94) | 2 / 2 | 3 | none | - |
| CP1 | `how-to-use-ai-in-business-operations` | push 22, 15 Oct | how to use ai in business operations | not measured | svc:ai-automation (123) | - / 2 | 7 | none | F7, W5 |
| CP2 | `how-to-sell-fmcg-products-online` | push 22, 13 Oct | how to sell fmcg products online | not measured | ind:fmcg-food-brands (98) | - / 5 | 9 | none | - |
| CP3 | `how-to-scale-a-service-business` | push 22, 11 Oct | how to scale a service business | not measured | svc:custom-software-development (107) | - / 1 | 10 | reelsbuddy | W5 |
| CP4 | `how-to-scale-a-small-business` | push 22, 17 Oct | how to scale a small business | not measured | svc:crm-development (74) | - / 1 | 7 | clarix, reelsbuddy, tasheel-moral-academy, vona-school-of-design, xale | W5 |
| CP6 | `meta-ads-budget-per-day` | push 22, 10 Oct | how much to spend on meta ads per day | not measured | svc:performance-marketing (93) | - / 4 | 6 | clarix, vona-school-of-design | - |
| CP7 | `meta-ads-audit-checklist` | push 22, 12 Oct | meta ads audit checklist | not measured | svc:performance-marketing (64) | - / 1 | 9 | clarix | F8 |
| CP8 | `crm-implementation` | push 22, 16 Oct | crm implementation | not measured | svc:crm-development (96) | - / 3 | 6 | diyes, reelsbuddy, skymark-education | F7, W5 |
| E7 | `digital-marketing-for-educational-institutions` | push 23 | digital marketing for educational institutions | 100 to 1K / 10 to 100 | ind:education (94) | - / 1 | 14 | clarix | - |
| E8 | `digital-marketing-for-schools` | push 23 | digital marketing for schools | 100 to 1K / 10 to 100 | ind:education (107) | - / 1 | 6 | diyes | - |
| E9 | `how-to-market-a-training-institute` | push 23 | how to market a training institute | 10 to 100 / 10 to 100 | ind:education (125) | - / 1 | 7 | drillshore-academy, vona-school-of-design | - |
| E10 | `digital-marketing-for-colleges` | push 23 | digital marketing for colleges | 10 to 100 / 10 to 100 ("digital marketing for universities" 100 to 1K India) | ind:education (95) | - / 1 | 6 | none | - |
| E11 | `social-media-marketing-for-educational-institutions` | push 23 | social media marketing for educational institutions | 10 to 100 / 10 to 100 | svc:social-media-marketing (63) | - / 1 | 10 | clarix, skymark-education, tasheel-moral-academy, vona-school-of-design, zealous-learning | - |

---

## Already tracked elsewhere (not repeated above)

- **TASKS N10** (Meta's window, C5's TRAI amendment, E5's link text): F1 widens its scope to A15 and A7's meta description.
- **TASKS N8** (redo the 30 Sep proof-links patch on 8 posts): F7 adds nine more links of the same kind; F5 carries its A2 sentence.
- **TASKS N15** (in-text links to little-linked service pages; posts linking noindex pages): F3 to F6 are the post side; F13 names the five posts.
- **TASKS N9** (A23 links W1 and W4; C21's FSSAI FAQ; FMCG and retail pages link W3, W5, W6), **N2** (C15's regex wording), **N12** (A21 Diwali, by 25 Oct), **N13** (A13 Gulf season), **N14** (upgrades to A11, A7, A22, A4, A19, A24, A15), **N11** (B1), **N20** (B2, B4, B6 to B9), **N24** (dated refreshes; years in titles by 15 Jan), **N25** (C25's site list), **K16** (E1's Xale wording, closed by push 21), **K19** (W5 repeats W3's rule rows).
- **Push 22 spec** §7.9 (Xale's founders), §7.10 (ReelsBuddy's figures) and §7.13 (person-page and new-post links on live posts). **Push 23 spec** §4.8 (Skymark's CRM history in E1, E2, B13 and CP8; E1's Drillshore section; link-only edits in A18, E4, E5, C17, E6; E2's first money link).
- **D50** (watch pages for the films), **D48** (the 1 Dec decisions), **D37** (price bands for B6 to B9).

**For the pages sweep** (links into posts that live on pages): the Kerala page's FAQ "How much should a Kerala business budget for digital marketing?" doesn't link A1; the performance reading list should keep A9 (F8); the Xale case study should link V1 (F10).

---

## Method, files and limits

- **Posts:** parsed with my own scripts in `sw-actions/posts-tools/`: `sweep.py` (front matter, the validator's first-money-link rule, every internal link with its word position, H2s and FAQ questions), `future.py` (merges the live posts, push 21's two edited posts, push 22's 80 posts and push 23's 5 drafts; E6, edited on both 21 and 22, gets the links of both), `table.py`, `overlap.py` (shared H2s and keyword overlap), `posttable.py` (the table above). Run each with `python3 -I`. Outputs: `sweep-live.json`, `sweep-p21.json`, `sweep-p22.json`, `sweep-edu.json`, `sweep-future.json`.
- **Validator, run read-only:** `node scripts/validate-posts.mjs` in the main checkout (72 of 72 pass) and in the `consult-22` worktree (80 of 80; 8 scheduled, 10 to 17 Oct). E1's word 155 is my count with the validator's own rule on push 21's file plus spec §4.8's quick answer.
- **Branches read:** `redesign/midnight` (live), `release/push-21` (Drillshore, Zealous, cw2-22; `fix/work-21` isn't merged into it, touches no post and changes only image-crop fields in `case-studies.ts`), `content/consultant` (via `consult-22`), `content/drillshore`, `content/zealous`; the push 23 spec and drafts in `scratchpad/edu-build/`; the consultant spec in `scratchpad/consult/spec.md`.
- **Related posts:** a simulation of `relatedPosts()` (same score: category 3, plus shared tags and services; ties by date, then title). Treat it as indicative.
- **List articles in results:** from `spiderworks/recovery/serp-combined/ddg-results.csv` (searches 1 to 56 from the 13:51 run, 57 to 80 from the 15:44 re-check), titles read by hand.
- **Live reads (curl):** `/people/fidal-p` (200, indexable) at about 19:29 IST; reelsbuddy.co.in's robots address and its Kochi page (the script shell only, saved in `posts-tools/raw-reelsbuddy/`). Everything else on our live site comes from the auditor's captures of 18:55 to 18:58 (`sw-actions/live/`).
- **Limits:** every position is Bing's, seen through DuckDuckGo; Google's are unmeasured except Cowork's signed-in reads. No per-post Search Console data exists yet. Planner gives ranges, and most post queries were never measured. Nothing here was changed in the repo, the worktrees or the live site.
