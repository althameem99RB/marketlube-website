# SpiderWorks study: the action plan

**Planner, 8 Oct 2026, about 20:15 to 21:45 IST. Plan only.** Nothing in the repo, the worktrees, the live site or any account was changed. The only files written are this one and `sw-actions/plan-tools/` (two scripts that measure the proposed copy, and a copy of push 21's case-study file read with `git show`). No live requests were made for this plan: it uses the captures of the audit and the three sweeps. **Execution is approved** (the founder, about 18:00: "come up with proper actions plans, then execute them as well") and runs as push 24, a separate build after release 21 merges.

**Built from**
- The reviewed report `spiderworks/report.md` (94 "Critic:" marks; same text as `docs/research/spiderworks-2026-10-08/report.md`).
- The four checks of it in `sw-actions/`: `audit.md` (20 claims: 10 confirmed, 9 corrected, 1 unsupported), `pages.md` (service, industry, location and people pages), `posts.md` (85 posts and 16 case studies) and `offsite.md` (directories, reviews, links, own brands, measurement). Their evidence is not repeated here: this plan cites them by section, for example "pages §4.3" or "posts §F5".
- Our rules: SEO-PRACTICES, SEO-KEYWORDS (who owns which query), CONTENT-AUTHORING, CONSENT-REGISTER. Open items: TASKS.md (15:45 IST) plus push 21's D51.
- Branches: `redesign/midnight` is live (push 20 and 20b); push 21 is `release/push-21` (Drillshore, Zealous, cw2-22, work-21); push 22 is `content/consultant`; push 23 is the education spec (`edu-build/spec.md`).

**Read this first**
1. Positions for SpiderWorks, directories and lists are Bing's, seen through DuckDuckGo India on 8 Oct. Our Google positions are Cowork's signed-in reads from Kozhikode, so they're personalised. SpiderWorks' Google positions are still unmeasured (CW3 measures them).
2. Demand is Keyword Planner, 7 Oct, written "India / Kerala". Planner gives ranges, not counts.
3. Every figure in proposed copy is already published on our site with the same label. Every title and meta description below was measured (`sw-actions/plan-tools/measure2.py`). (Critic: two labels weren't, and five metas lacked a call to action; see the review below. The critic's replacements were measured too.)
4. IDs. Push 24 actions are 24a-1 to 24a-14 and 24b-1 to 24b-13. Hand-offs into other pushes are H22-1 and H23-1 to H23-3. Cowork blocks are CW1 to CW6, founder items FO1 to FO13, later items L1 to L26, decisions SW1 to SW18 (SW1 to SW11 are the report's §6 decisions with the same numbers). Existing TASKS IDs (D, G, N, O, T) are quoted wherever an item already exists; when this plan goes into TASKS, new rows take the next free IDs on the day.

**Critic's review (8 Oct, about 20:45 to 21:30 IST).** A second, skeptical reader (senior SEO and editor) checked every action against the four sweep files, the report, the repo and the branches. Read only: nothing was changed outside this file. One fact moved while I read: push 21 was merged into `redesign/midnight` at 20:43 IST (64dbce6); at 20:44 it wasn't deployed yet (`/case-studies/drillshore-academy` and `/case-studies/zealous-learning` answered 404 to curl). Every change below is marked "Critic:". The ones that change the build:
1. **Six posts carry the 72-hour WhatsApp claim, not four.** A13 `indian-brands-launch-uae` (line 96) and A1 `digital-marketing-cost-kerala` (line 98) say it too (`grep` of every post, 8 Oct evening). 24a-1 now covers all six.
2. **Four planned edits had no place to go as content.** The Kerala page's intro and service cards print plain text (`intro: string`, no link field); its "Work for Kerala brands" rail is computed (`proofProjects()` in `LocationPage.tsx`: the six newest real Kerala projects); the Kochi page already lists its Kochi clients first, by the same code; and the construction page's copy never names Luxart. Each item now names the field or the small code change that does the job.
3. **The consent register comes first for pages too, not only posts** (CONSENT-REGISTER §6: "a new number needs a new row"). 24a-6's dated Google rows and 24a-8's Drillshore lead and meta put client figures on pages their rows don't list, and push 23 edits those same Clarix and Drillshore rows. So both ship in 24a only if push 23 has merged; otherwise in 24b with their register lines. And `DRILLSHORE_ADS` isn't exported from `case-studies.ts`, which is off limits to 24a.
4. **Labels and house rules in proposed copy.** The SEO meta dropped "from Kerala" from its "Seen on Google from Kerala" label; Zealous's costs per 1,000 impressions and its "about six times" are derived (the register says so), not Meta's count; five meta descriptions had no call to action, which PRACTICES §3 asks for; and A12's new red flag read as if any link from an agency's own site were a warning sign, which our own ReelsBuddy and Xale credits would then fail. All fixed below.
5. **The web pillar uses the Calicut page's exact phrase.** Its intro says "As a web design company in Calicut", against KEYWORDS §0 rule 2 ("pillars with a Calicut page stay Kerala-only"), on the page the report treats as our city-page test. 24a-5 changes it to Kerala.
6. **24b-2 missed two site-wide lists:** the home page's "Built in Calicut" markets row (`StatsPresence.tsx`, which links Kochi, Riyadh and Qatar inside `<main>`, so 24b-2's own check fails on `/` without it) and the header's markets menu.
7. **Added:** TASKS N8's proof sentences, in the eight posts push 24 opens anyway; a one-off Bing URL submission of 20 main pages (Bing has indexed 2 of ours); a meta proof point for the home page, the owner of "digital marketing agency in calicut"; acceptance checks for the seven actions that had none (24a-7, 24a-10, 24a-13, 24a-14, 24b-10, 24b-11, 24b-12); and a calendar with a pass mark for L7, the six main pages' proof.
8. **Sizing.** Counted item by item, 24a is closer to 1.5 to 2 working days and 24b to 2 to 3. 24b is now split into a first and a second cut (section 2.3), and the 22 Oct link targets still hold.

---

## 1. In one minute

**What we learned.** SpiderWorks ranks on Bing for 28 of our 80 searches, almost all of them searches that name a Kerala place, and mostly with old Kochi and Kerala pages on a domain registered in 2010. None of their pages shows real proof, their star ratings sit hidden in their page code, and the keyword links we could find come from three sites they own. Where they're absent (packaging, education, SaaS explainers, every search without a place), we can win, and on Google we already do: #1 for "education marketing agency kerala" and #6 for "packaging design company in kerala". Our weak spot isn't our copy, it's being found: on 4 Oct Google had indexed 34 of the 118 pages it knew and Bing 2, and we have no directory profiles or editorial links yet.

**What we change** (push 24, in two parts, right after pushes 22 and 23):
1. **Fix what's wrong.** Six posts (Critic: was four; A13 and A1 say it too) say Meta's free WhatsApp window lasts 72 hours; our own research recorded "up to 7 days". We re-read Meta's page and correct them only if it confirms the change. The hidden Kochi page loses its three lists of neighbourhoods, one of which offers "landing pages for areas like Kakkanad, Edappally and Vyttila", which our own rules ban.
2. **Link the pages that need it, from pages Google already knows.** The Calicut web design page, our test of a city page, has one link from our own copy today; it gets about ten. Pages held out of Google (Kochi, Qatar, Riyadh, four industries, app development) come off the footer and other site-wide lists until they earn their place.
3. **Put the search phrase where the winners put it.** The web page's title becomes "Web Design Company in Kerala", its biggest search (1K to 10K a month in Kerala). Each service page gets one heading phrased as a buyer's question with its service and place. The Kerala page says "digital marketing company in Kerala" once.
4. **Show our proof up front.** A client or a figure in 16 meta descriptions (Critic: 17, with the home page's); Clarix's dated Google results on the SEO page; a Calicut and Malabar section on the video and social media pages (7 local clients each once tonight's push is live); Drillshore's Meta result leading the performance page; The Healthy Sugar Company shown with your partner disclosure wherever it appears.
5. **Posts.** About 40 posts get a fix or a link to a page that needs one, Drillshore's and Zealous's figures go where they answer the reader's question, and our agency-choosing guide adds two warning signs this study found.
6. **Off-site (Cowork and you).** Directory profiles this week, in the order that ranks for our searches (TechBehemoths, Sortlist, GoodFirms, the Justdial claim, Clutch); review asks from 17 Oct; a signed-out Google check of the 80 searches before 25 Oct; and a dated rank log, so the 1 Dec review decides on data.

**What we don't copy:** no grid of city pages, no Bangalore or Pune pages, no "best" in our titles, no lists that rank us, no keyword links from Xale or ReelsBuddy, no star ratings in our code, and no spam report against them.

**What we need from you:** say go on directories and sign in (D4, G5); tell us which Kochi clients are really in Kochi, now including Drillshore (D25, D51j); buy the rank tracker (D41). Everything else runs on the defaults in section 6.

---

## 2. Execute now: push 24

### 2.1 How it fits with pushes 21, 22 and 23

| Release | What | Cut from | When (estimate) |
|---|---|---|---|
| Push 21 | /work fixes, Drillshore and Zealous case studies, Cowork code fixes (T9, T14, T15, T16) | merging tonight | 8 to 9 Oct |
| Push 22 | consultant pages, then 8 posts one a day (T11, T12) | after 21 | 9 Oct (planned) |
| Push 23 | education hub sections, study abroad page, 5 posts (T10) | after 21 and 22 | 10 to 12 Oct (planned) |
| **Push 24a** | copy, links, meta descriptions, posts pass 1, new docs and tools | after push 22 merges | about 1 working day; ships before or after push 23, whichever is ready first |
| **Push 24b** | templates and code, proof sections, posts pass 2, registry docs | after push 23 merges | about 1.5 working days |

These dates hold only if pushes 22 and 23 keep theirs.

Critic: the estimates are optimistic for one build lead on the 8 GB Mac (two heavy jobs at most). Counted item by item, 24a is about 30 post edits, 17 meta descriptions, four small code changes (the home line, the Kerala rail and why-us links, the SEO proof card, the performance lead), the docs and tools copy, then the snapshot build, the live checks and IndexNow: 1.5 to 2 working days. 24b is five code changes, two proof sections and about 15 post edits that each need a register row first: 2 to 3 working days, so it ships in two cuts (section 2.3). Push 21 merged into `redesign/midnight` at 20:43 IST on 8 Oct and wasn't deployed at 20:44.

**The file rule for 24a.** 24a never edits a file or an entry that push 23 changes, so 24a and push 23 can ship in either order. Off limits to 24a: the education entry in `src/content/industries/part-1.ts`; `src/content/case-studies.ts`, `src/content/types.ts`, `src/lib/gates.ts`, `src/lib/blog.ts`, `src/content/reading.ts`; `src/components/case-studies/CaseCredits.tsx`; `src/app/industries/[slug]/page.tsx` and `src/app/industries/page.tsx`; the publish-tick route; `scripts/routes.json`, `scripts/validate-posts.mjs`, `scripts/seo-lint.mjs`; posts E1, E2, E3, E4, E5, E6, A18, C17, B13 and CP8; and the docs `CONSENT-REGISTER.md`, `SEO-BLOG-PLAN.md`, `SEO-PRACTICES.md`, `launch/rank-tracker.csv`, `launch/gbp-pack.md`, `launch/announcements.md`, `TASKS.md`, `FOUNDER-CHECKLIST.md`, and `SEO-KEYWORDS.md` except the web pillar's own §1.2 row. Other entries in the same files are fine (for example the real estate entry in `part-1.ts`). Everything on the list goes into 24b. If push 23 has merged when 24a starts, the rule falls away.

Critic: push 23 (spec §1.8, §4.6) also changes `src/lib/indexable.ts`, `src/lib/seo.ts` (`SEGMENT_OG`), `src/app/llms.txt/route.ts`, `src/components/ui/FAQ.tsx` and the `LinkedText` helper beside it (`src/components/ui/LinkedText.tsx`), `src/components/og/pageCard.tsx`, and adds `src/content/industries/segments.ts`, `src/app/industries/[slug]/[segment]/` and `SegmentPage.tsx`. 24a needs none of them; they join the list so nobody "just" touches one. Two consequences of the list that the actions below now carry:
- **The register rule.** CONSENT-REGISTER §6 asks for the row before a client number goes live, and its §1 rows record every page a figure appears on. 24a-6 (Clarix's dated Google rows and the meta that quotes one) and 24a-8 (Drillshore as the performance lead, and its meta) put client figures on pages their rows don't list, and push 23 rewrites those same Clarix and Drillshore rows. So if push 23 hasn't merged when 24a starts, the figure parts of 24a-6 and 24a-8 move to 24b's first cut, with their register lines in 24b-12. Names without numbers (24a-9's other metas, 24a-10's capsules) inherit the pages' existing rows, as the register's §7 note allows, and get their §3 note in 24b-12.
- **The Drillshore constant.** `DRILLSHORE_ADS` is a module-level `const` in `case-studies.ts`, not exported, and 24a can't edit that file. Read the figure through the case study instead (`getCaseStudy("drillshore-academy").word.big` is `DRILLSHORE_ADS.enquiries`), so D51a still changes it in one edit.

**Hand-offs into pushes 22 and 23** (changes to their specs, not push 24 work):

| ID | To | Change | Why | Check |
|---|---|---|---|---|
| H22-1 | push 22 lead | Althameem's new title keeps the city: "AI Consultant & SEO Expert in Kerala: Althameem Ali, Calicut" (60 characters, the absolute limit) in `src/app/people/_lib/profile.ts`, and the same in SEO-KEYWORDS §1.1 | keeps tracker row K30 "seo expert calicut" (P1) in the title; Fidal's new title keeps "Calicut" too (decision SW16, default yes; pages §4.4) | the title lint (≤ 60) and push 22's person-page proof lints pass |
| H23-1 | push 23 lead | Spec §4.8's new E1 quick answer moves E1's first money link from word 139 to word 155, and `validate-posts.mjs` fails past 150. Link "education" in "eight education case studies" to `/industries/education`, so the first money link sits near word 14 | build blocker; the education build's checks ran on the old E1 (posts §F2) | validator passes on E1 |
| H23-2 | push 23 lead | E2 line 128: "For how this looks across our six education clients" → "For how this looks across our education clients", noted in E2's push 23 changelog line | the count was already wrong and changes again in push 23 (posts §F2) | `grep "six education clients"` finds nothing |
| H23-3 | push 23 lead (optional, link-only or a one-line fix) | A18: correct the WhatsApp free-window line in the same commit as push 23's timing-table links, if Meta's page read that day confirms the change (see 24a-1). E1: link the video page from the Skymark section ("more than 60 video creatives a month") and the VONA section (anchor "our video team in Calicut"). E2: link it from "Volume has a cost, so price it per video". E3 line 75: link V1 `saas-explainer-video-examples` (anchor "ten examples we made for Xale") | these files are push 23's, so doing it there avoids a second edit (posts §F1, §F3, §F6) | validator passes; at most one "Calicut" anchor to the video page |

Nothing else in push 23 changes because of this study: SpiderWorks is in none of the 8 education searches (audit, missed item 5). Justdial's education category goes into the directories run (CW1).

**Guardrails every action below follows**
- No new city, market or neighbourhood page in push 24. The Kochi page stays held out of Google until 3 clients are confirmed (SW2). The separate Calicut video page is decided on 1 Dec (L1).
- No "best", "top" or "#1" in any title or H1. Singular "best" searches are answered by a neutral FAQ on the money page (SEO-KEYWORDS §0 rule 1) or by the disclosed, unranked buying guide (B5).
- No list that ranks us, here or on Xale and ReelsBuddy. No keyword link text asked of anyone.
- Proof only as published, with the same label ("Meta's count", "reported by our team", "public count", "Seen on Google from Kerala"). A post that adds a client figure gets its CONSENT-REGISTER row first. Critic: so does a page that shows a client figure it didn't show before (register §6), including a meta description. A ratio, a share or a cost per 1,000 impressions worked out from Meta's figures is "derived", as the register labels it, never "Meta's count".
- Critic: every meta description carries the keyword, one proof point and a soft call to action, 140 to 160 characters (PRACTICES §3). Five of the drafts below lacked the last; they're rewritten and re-measured.
- Don't break what ranks. The packaging page (#6), the education hub (#1), the Kerala page (60 impressions at an average of 7.1, 2 to 6 Oct) and the video page (16 impressions at 16.4) keep their titles, H1s and URLs. Their changes are body or meta only, and each is logged. The packaging, video and IT support headings wait (L6).
- `updated` changes only with a described change and a changelog line (CONTENT-AUTHORING §6). Link-only edits leave it alone.
- No em dashes or spaced en dashes in copy, plain English, and Marketlube is a growth partner, never a studio.

**Standard checks for 24a and 24b**
- Build: `node scripts/validate-posts.mjs` (every post; first money link within 150 words); `npm run check:dashes`; typecheck; one snapshot build through `bin/heavy` (never in the repo root on the 8 GB Mac) and `npm run seo-lint -- --dir <snapshot>/.next` (titles ≤ 60, descriptions 140 to 160, one H1, no "best" in titles or H1s, JSON-LD parses, sitemaps and robots agree). Critic: `bin/heavy` exists only in a session's scratchpad; a new build session uses `scripts/agent-tools/heavy` (OVERNIGHT-RUNBOOK). seo-lint doesn't check calls to action or labels, so the copy sweep below does.
- A copy sweep of every new string: no "best" in a title or H1, no "studio", no "guarantee" except when quoting Google's rule, and every figure equal to its case study's.
- 24b only: one muted Chromium pass (`--mute-audio`) at 390 and 1440 px of a service page, the footer, the video page's new section and one case study. Never click mailto, tel or WhatsApp links. At most two heavy jobs at once.
- Live, after each deploy: the curl checks in each action; then re-run the sweep tools against the live site (24a-14 copies them into the repo): `placement.py` (where each page's phrase sits), `summarise.py` (body links in, and links from the 34 indexed URLs), `post_targets.py` (posts linking each money page in their first 150 words). Then IndexNow with `--since` plus the changed URLs by name (offsite OS1), and hand Cowork the day's indexing list (CW5). Critic: these tools read saved pages, so run `fetch_live.sh` first (about 175 curls, 0.4 s apart), and from the 22 Oct check on, count "indexed" from the newest Search Console export Cowork has sent (CW2 and CW6), not the 4 Oct list of 34.

### 2.2 Push 24a: copy, links, meta descriptions and posts (cut after push 22 merges)

#### 24a-1 Correct Meta's free WhatsApp window in six posts (a wrong fact may be live now)
- **Posts:** A7 `click-to-whatsapp-ads-guide` (its meta description and lines 79, 85, 93, 116 and the FAQ answer at 160), A4 `whatsapp-crm-guide` (lines 66, 78, 122), A15 `real-estate-lead-generation-dubai` (line 87). Critic, added: A13 `indian-brands-launch-uae` (line 96: "chats that start from a click-to-WhatsApp ad still open a 72-hour free entry point window") and A1 `digital-marketing-cost-kerala` (line 98: "a 72-hour free entry point window opens"). Neither is edited by push 22 or 23. A18 goes with push 23 (H23-3) or, failing that, 24b-10. Check C3 `whatsapp-ai-chatbot-business` too (it describes the window without a number).
- **Change:** read Meta's WhatsApp pricing page on the day. SEO-BLOG-PLAN's E5 row records that the window lasts "up to 7 days", not 72 hours. Use Meta's own wording, name the page and the date read, and give each changed post `updated` and a changelog line. If Meta's page still says 72 hours, change no post: correct the E5 row instead and close N10's window item with the date read.
- **Check:** Critic: `grep -rn "72-hour\|72 hours" src/content/blog/` (was: on the three files) returns only Meta's current wording, plus C5 `dpdp-compliance-checklist`, whose 72 hours is the data-breach report and stays; A7's description stays 140 to 160 characters; the validator passes.
- **Queries:** "click to whatsapp ads", "whatsapp crm", "real estate lead generation dubai" (not measured).
- **Refs:** posts §F1; widens TASKS N10 (adds A15, A13, A1 and A7's description).

#### 24a-2 The Kochi page: take out the place lists before it can be indexed
`src/content/locations.ts`, Kochi entry. The page stays `noindex, follow`; its gate doesn't change.

| Where | Old | New |
|---|---|---|
| Intro, second paragraph (line 155) | "It's also a city of distinct audiences a few kilometres apart. Kakkanad and Infopark are young IT professionals who compare everything online and reply in English. Edappally, Kaloor and MG Road pull shoppers from across central Kerala. Fort Kochi and Mattancherry live on visitors, Tripunithura and Panampilly Nagar on established families, and Aluva and Angamaly on the airport corridor. One citywide campaign usually wastes money on at least half of them." | "It's also a city of distinct audiences a few kilometres apart: young IT professionals who compare everything online and reply in English, shoppers who come in from across central Kerala, visitors, and established families. One citywide campaign usually wastes money on at least half of them." |
| Local item (line 167) | "LinkedIn earns its place for Infopark companies and B2B brands" | "LinkedIn earns its place for IT companies and B2B brands" |
| FAQ "Can you shoot in Kochi?" (line 219) | "...The location can be your showroom, site or clinic, or anywhere from Marine Drive to Fort Kochi." | "...The location can be your showroom, site, office or clinic." |
| FAQ "Do you do local SEO for Kochi businesses?" (line 224) | "Yes. For Kochi that means Google Business Profile optimisation, landing pages for areas like Kakkanad, Edappally and Vyttila, a review strategy and technical SEO." | "Yes. For a Kochi business that means Google Business Profile optimisation, a review strategy, technical SEO and one clear page for each service you sell, never a page for each neighbourhood." (the next sentence stays) |
| "Recent work from the team" | The Healthy Sugar Company, "Ernakulam, Kerala", with no disclosure; Calicut work first | Take HSC off this list: it never counts, and showing it would need the disclosure line that only arrives in 24b-6 (pages §4.3 offers either). Lead with the Kochi clients: Defzen Projects, Shine On Cleaning, Clarix Education, then Drillshore Academy once push 21 is live |

Critic: the last row isn't a copy edit and is half done already. The list is computed (`proofProjects()` in `LocationPage.tsx` puts real projects whose location names the page's city first), and the live capture of 19:22 shows Clarix, Defzen and Shine On leading, then Bosq, HSC and Xale. Drillshore ("Kochi, Kerala", added 8 Oct) joins the Kochi group by itself once push 21 deploys. HSC is there only because it fills the six slots; taking it off needs a filter on a project flag, which is 24b-3's `ownStake` flag (a `types.ts` change, off limits to 24a). The page is noindex and leaves the site-wide lists in 24b-2, so this waits for 24b-3. 24a does the three copy rows only.

- **Check:** `grep -nE "Kakkanad|Edappally|Vyttila|Marine Drive|Fort Kochi|Mattancherry|Tripunithura|Panampilly|Kaloor|MG Road|Angamaly|Aluva|Infopark|landing pages for areas"` inside the Kochi entry finds nothing; curl of `/digital-marketing-agency-kochi` still shows `noindex, follow`. Critic: after 24b-3, curl shows no `/work/healthy-sugar-company-ecommerce` link on the Kochi page, and the projects that name Kochi still lead.
- **Query:** "digital marketing agency in kochi", 1K to 10K / 1K to 10K, the biggest city phrase measured; SpiderWorks #8 with its home page.
- **Refs:** audit claim 17 and missed item 2; pages §4.3; SEO-V2 §5.3 #2 ("fix its wording first"); TASKS D25. PRACTICES §1.2 and §12 (no place-name lists without a named local project; no doorway pages).

#### 24a-3 The Kerala page (indexed: title, H1 and URL untouched)
`src/content/locations.ts`, Kerala entry.

| Where | Change |
|---|---|
| Intro, first paragraph | Old: "A furniture brand in Kochi, a clinic in Malappuram and a resort in Wayanad share a language and a love of Instagram, but they sell to very different people on very different calendars. And a large slice of their customers live in Dubai, Doha or Riyadh." New: "An office-chair brand in Kozhikode (Bosq), a college-guidance firm in Kochi and Calicut (Clarix Education) and a resort in Wayanad (Ynad Mount Resort), all brands we've worked with, sell to very different people on very different calendars. And for many Kerala businesses, a large slice of customers live in Dubai, Doha or Riyadh." (A place is named only beside named work; we show no clinic client: PRACTICES §1.2.) |
| Intro, third paragraph | "That is the work we do from Calicut." → "That is the work we do as a digital marketing company in Kerala, from our office in Calicut." (the phrase's only use on the page) |
| New FAQ, after "Where is Marketlube based in Kerala?" (`informational: true`) | Q: "How do you choose a digital marketing agency in Kerala?" A: "Ask each agency for named work in your industry, with its figures and where each figure comes from, such as an ad account's own count or a dated ranking check. Ask who will run your account day to day, how you'll see cost per lead and cost per sale, and whether the ad accounts, pages and data stay in your name. Be wary of guaranteed rankings or fixed results: Google's own advice is that no one can guarantee a #1 ranking. Our checklist of questions to ask an agency covers the rest." Link: "checklist of questions to ask an agency" → `/blog/how-to-choose-digital-marketing-agency`. Critic: this question is A12's own keyword ("how to choose a digital marketing agency in kerala"). Keep the answer this short and the link in it, and add a line to posts §W1's watch: if Search Console shows the Kerala page for A12's how-to searches while A12 loses them, reword the question to "What should you check before hiring a digital marketing agency in Kerala?" |
| FAQ "How much should a Kerala business budget for digital marketing?" | Add a last sentence: "Our Kerala cost guide breaks both lines down." Link: "Kerala cost guide" → `/blog/digital-marketing-cost-kerala` (A1; the posts sweep's note for the pages sweep) |
| Meta description (159) | "Digital marketing agency in Kerala, based in Calicut: Malayalam and English ads, reels, websites and CRMs, with work for Clarix Education and Bosq. Let's talk." |
| "Work for Kerala brands" | 3 case studies → 6: add Skymark Education (Manjeri, Malappuram), Drillshore Academy (Kochi; once push 21 is live) and DiYES International (Trivandrum), beside Bosq, Clarix and Xale. Critic: this rail has no content field. `proofProjects()` in `LocationPage.tsx` shows the six newest real projects in the Kerala market; on `redesign/midnight` after the push 21 merge that is Drillshore, Bosq, HSC, Clarix, Xale and Kursii, so four case studies arrive by themselves when push 21 deploys. Six needs a small code change in `LocationPage.tsx` (no type change): on the region page, real projects tied to a published client case study come first, one per client, through `caseStudy` or through `story` (the field for a project that is one part of a case study). In the Kerala market that gives Drillshore, Bosq and Clarix (their cards link the case study) and three of Skymark, Hiline, Big Deals and Willmount (their cards link their /work pages, which link the story). DiYES has no Kerala project row, so it can't join this way, and Xale, ours, leaves this "Kerala brands" rail. Never add `caseStudy` to a project row to get it here: that makes its /work page non-indexable (`projectIndexable()` in `gates.ts`: one intent, one URL). The change also takes HSC and Kursii out of this rail |
| Body link to the Calicut web page | see 24a-4. Critic: the intro prints plain text (`intro: string`, rendered without `LinkedText`), and the service cards carry no note, so neither can hold the link. Use the why-us item "An office you can visit": `whyUs` is already `Step[]`, which has `link`, so render its bodies with `LinkedText` (one line in `LocationPage.tsx`, as the `local` notes are) and add one sentence there with the link. Fallback: a `link` on the FAQ "Where is Marketlube based in Kerala?" |
| `updated` | the release day, with a comment naming these changes; logged in SEO-KEYWORDS in 24b-12 |

- **Check:** curl shows the title "Digital Marketing Agency in Kerala | Marketlube" and the H1 unchanged; "digital marketing company in Kerala" exactly once in `<main>`; the FAQPage JSON-LD holds 3 questions (it holds 2 today); the meta is 159 characters; `<main>` links `/web-design-company-calicut`, `/blog/how-to-choose-digital-marketing-agency` and `/blog/digital-marketing-cost-kerala`; six case-study cards. Critic: read "six case-study cards" as six cards for six clients with published case studies, each reaching its case study in one click or two (only with the rail change above; four, Xale among them, without it); the cards print only what their case studies print, with the same labels; any new client figure on this page gets its register line (24b-12).
- **Queries:** "digital marketing agency in kerala", "digital marketing company in kerala" and "best digital marketing agency in kerala", 1K to 10K / 1K to 10K each. On Bing, directories and lists hold 5 to 8 of the top 10 for these; SpiderWorks is #2, #4 and #12 with its home page.
- **Refs:** pages §4.3 fixes 1 to 6; posts §W1 (the singular "best" belongs to this page); TASKS N15 ("the Kerala page links 4 to 6 case studies").

#### 24a-4 Links to the Calicut web design page
Today it has 1 body link (the web pillar), 0 from pages Google had indexed and 0 from posts (pages §4.3). Target by 22 Oct: 6 or more pages linking it from body copy, 3 or more of them indexed, and 3 posts linking it in their first 150 words. Vary the anchors; at most 30% say "web design company in Calicut" (PRACTICES §3).

| From | Where | Anchor (suggested) | Indexed on 4 Oct? |
|---|---|---|---|
| Home `/` | under "Built in Calicut. Trusted across the Gulf." (`src/components/home/StatsPresence.tsx`), one line | "See the websites we've built for Calicut businesses" | yes |
| `/digital-marketing-agency-kerala` | body copy (the intro's third paragraph, or the web card's note). Critic: neither can carry a link (24a-3); use the why-us item "An office you can visit", adding: "If you're nearby, start with the websites we've built in Calicut." | "websites we've built in Calicut" | yes |
| `/industries/real-estate` | one sentence where Hiline Developers is named. Critic: Hiline is named only in the capsule (`summary`, plain text, no link field). Put the sentence and link in the web solution step "Project microsites" (solution steps take `link`), naming no client: for example "See the sites we've built for Calicut businesses." Never imply today's hilinedevelopers.com is ours: our Hiline site was its first website, since replaced (`looks.ts`) | "web design for Calicut businesses" | no |
| `/industries/construction-interiors` | one sentence where Luxart Builders is named. Critic: the entry's copy never names Luxart (it shows only through the case-study cards, and 24a-10 adds it to the capsule, which can't carry a link). Use the web solution step "A portfolio that books consultations" | "our Calicut web design page" | no |
| A2 `website-development-cost-kerala` | one sentence after the first price table: prices follow the work, not the city, which is what the Calicut page's own FAQ says | "web design for Calicut businesses" | post |
| W9 `website-maintenance-cost-india` | in the first 150 words, where a sentence fits | "a web team in Calicut" | post |
| C14 `landing-page-checklist` | in the first 150 words, where a sentence fits | "websites for Calicut businesses" | post |
| A10 `local-seo-calicut-google-map-pack` (only if W9 or C14 has no natural place) | "What should your website do for local SEO?", one plain link at most: it is a do-it-yourself guide | "a Calicut web designer" | post |
| Clarix, Luxart, Hiline and Skymark case studies | automatic, in 24b-4 | | Clarix: yes |

- **Check:** after 24a and 24b, `summarise.py` shows `/web-design-company-calicut` with ≥ 6 body links in and ≥ 3 from the 34 indexed URLs (home, Kerala page, Clarix); `post_targets.py` shows ≥ 3 posts linking it in their first 150 words. Critic: 24a alone gives 7 pages but only 2 indexed ones (home, Kerala page); the third indexed link is the Clarix case study's credit line, so 24b-4 sits in 24b's first cut.
- **Query:** "web design company in calicut", 100 to 1K / 100 to 1K; SpiderWorks #4 with its city page. The report treats this page as our first test of whether a city page indexes and ranks on our domain (read on 1 Dec).
- **Refs:** pages §7.8 ranks 1 and 7; posts §F5 and §F18.

#### 24a-5 The web development pillar: its biggest phrase in the title (decision SW12, default yes)
`src/content/services.ts`, `web-development`.
- **Critic, first:** check the page's own Search Console data before the build. Claude Code can't read Search Console, so use check-up 3 (9 Oct), which inspects this URL and requests its indexing, plus the page's Performance row if Cowork can read it before 24a starts. If the page shows impressions in the top 20 for "website development company in kerala" or "website design company in kerala", don't retitle: hold it to 1 Dec (L24), as PRACTICES §10 asks. Otherwise go ahead: a page unindexed, or indexed for a day or two, has no ranking to break.
- **Title:** "Website Design & Development Company in Kerala | Marketlube" (59) → "Web Design Company in Kerala | Marketlube" (41).
- **H1 kicker:** "Website design and development company in Kerala" → "Web design and website development company in Kerala" (52; keeps both phrases and the place). The poster word "Web." and the nav label stay. Critic: the rendered H1 then reads "Web. Web design and website development company in Kerala": "website development company in Kerala" is exact in it, "web design company in Kerala" only as words. Acceptable, because the title, this FAQ and 24b-1's H2 carry the exact phrase. Change the entry's `keyword` field to "web design company Kerala" with the title. The file's header asks every `h1` to carry the primary keyword and the title's place; the new H1 carries its words and "Kerala", as today's carries the old keyword's.
- **Intro (Critic, added):** "As a web design company in Calicut, we design the pages around your buyers" → "As a web design company in Kerala, we design the pages around your buyers". Today the pillar uses the Calicut page's exact phrase in its body, against KEYWORDS §0 rule 2 ("pillars with a Calicut page stay Kerala-only"), and that muddies the one test the report wants from `/web-design-company-calicut`. The pillar's link to the Calicut page ("Web design in Calicut") stays.
- **Meta:** unchanged (it already opens "Website development company in Kerala:").
- **New FAQ** (`informational: true`): Q: "How do you choose a web design company in Kerala?" A: "Open sites the company has built and check them on your phone: how fast they load, whether the forms reach a person, and whether the pages answer what buyers ask before they call. Then ask who will design and who will build, and how the site will be found on Google once it's live." (No link: the page already answers cost and ownership in its own FAQs.)
- **Registry:** SEO-KEYWORDS §1.2 web row: the title cell becomes "Web Design Company in Kerala (28)", with the date and the reason: Planner (7 Oct) puts "web design company in kerala" at 1K to 10K / 1K to 10K against 100 to 1K / 100 to 1K for "website development company in kerala"; the 7 Oct title came from India-wide Google Trends.
- **Check:** the built title is 41 characters; the H1 carries both phrases (Critic: "website development company in Kerala" exactly, "web design company in Kerala" as words); Critic: `grep -c "web design company in Calicut"` on the web entry in `services.ts` returns 0, and "web design company in Kerala" appears in `<main>` 2 to 4 times once 24b-1 ships; Cowork's URL Inspection and indexing request within 48 hours (CW5).
- **Queries:** "web design company in kerala" (K10), 1K to 10K / 1K to 10K: SpiderWorks only #17, with a list; 5 of Bing's top 10 titles carry the service and the place. "website development company in kerala" (new K113), 100 to 1K / 100 to 1K. The page isn't indexed, so no ranking can break.
- **Refs:** pages §4.1 web fix 1 and 3; audit, missed item 7; posts §W3.

#### 24a-6 The SEO pillar: dated proof where buyers decide
`src/content/services.ts` (`seo`) and its proof card.
- **Meta (152):** "SEO company in Kerala for Google and AI search: Clarix Education's guide was #2 on Google for “best bca colleges in kerala” on 2 Oct 2026. Get an audit." Critic: this drops "from Kerala" from the row's label ("Seen on Google from Kerala · 2 Oct 2026"), and a changed label is a new claim (PRACTICES §1.3). Use (153): "SEO company in Kerala: Clarix Education's guide was #2 for “best bca colleges in kerala”, seen on Google from Kerala on 2 Oct 2026. Ask for an SEO audit."
- **Proof card:** show the three rows of the Clarix case study seen on Google from Kerala on 2 Oct 2026 ("best bca colleges in kerala", #2 on Google; "best bba colleges in kerala" and "best college for work integrated bca", each on Google's first page), from the same `CaseRanking` data and with the same labels as `/people/althameem-ali` and `/case-studies/clarix`, linking the case study. Critic: this is a code change in the services proof card (`ServiceWork.tsx`, after push 22's edit to it) that imports the rows with `status: "verified"`; it never edits `case-studies.ts`. Both the card and the meta put Clarix's ranking on a page its register row doesn't list (the row still says "two reported Google rows"), so they follow the register rule in section 2.1: in 24a only if push 23 has merged, else in 24b's first cut. The FAQ below ships in 24a either way.
- **New FAQ** (`informational: true`): Q: "How do you choose an SEO company in Kerala?" A: "Ask for rankings the company has reached for named clients, each with the search, the search engine and the date it was checked, and ask to see the page that ranks. Ask what changes in the first month, how results will be reported (enquiries and calls, not just traffic), and whether your website, Search Console and Business Profile stay in your name. Our checklist of questions to ask an agency covers the rest." Link → `/blog/how-to-choose-digital-marketing-agency`. The page's own "Do you guarantee rankings?" answer stays.
- **Check:** curl shows the three dated rows with "Seen on Google from Kerala · 2 Oct 2026" and a link to `/case-studies/clarix`; the meta is 152 characters (Critic: 153, with "seen on Google from Kerala" in it); no Review or AggregateRating anywhere; Critic: the Clarix row in CONSENT-REGISTER §1 lists `/services/seo` for the Google rows before the deploy.
- **Query:** "seo company in kerala" (K28), 1K to 10K / 1K to 10K; SpiderWorks #3; 5 of Bing's top 10 are directories and lists.
- **Refs:** pages §4.1 SEO fixes 1, 2 and 4; audit claim 18 (the dated proof is already verified).

#### 24a-7 The branding pillar
- **Meta (155):** "Branding agency in Kerala: brand strategy, logos and identity systems for Kerala and Gulf brands, from Damascas in Kozhikode to Tagus Global. See the work."
- **New FAQ** (`informational: true`): Q: "How do you choose a branding agency in Kerala?" A: "Ask to see whole identity systems the agency has delivered, not single logos, and how they look on real products, signs and screens. Ask what research comes before the first design and how many directions you'll see. Our brand guidelines examples show what a full system covers." Link: "brand guidelines examples" → `/blog/brand-guidelines-examples`.
- **Queries:** "branding agency in kerala" (K13), 100 to 1K / 100 to 1K, SpiderWorks #8; "best branding agency in kerala" (K14; singular, so this page).
- **Check (Critic, added):** the meta is 155 characters and names only clients the page already shows (Damascas, Tagus Global); the FAQPage JSON-LD gains this one question; `<main>` links `/blog/brand-guidelines-examples`, which answers 200.
- **Refs:** pages §4.1 branding fixes 1 and 2.

#### 24a-8 The performance pillar: lead with a result in Meta's count (decision SW15)
- **Proof order:** Drillshore Academy first, then VONA, then the rest (the one-line `looks.ts` change push 21's Drillshore branch describes). Critic: the lead is `caseStudy` in `looks.ts`; the order after it is the `"performance-marketing"` list in `service-meta.ts` (VONA, Clarix, Drillshore, Skymark, DiYES today), so change both.
- **Meta (151):** "Performance marketing agency in Calicut, Kerala, with ads tracked to leads: Drillshore Academy got 5,761 course enquiries from Meta ads (Meta's count)." If you pick Clarix (SW15), use (152): "Performance marketing agency in Calicut, Kerala, with ads tracked to leads: Clarix Education got 1,466 lead-form enquiries from Meta ads (Meta's count)." Neither quotes a cost per enquiry: the case studies' qualifier ("on the campaigns that brought them in") doesn't fit in 160 characters. Critic: both lack the call to action PRACTICES §3 asks for (today's meta ends "Book an ad audit."). Use (155): "Performance marketing agency in Calicut, Kerala: ads tracked to leads, like Drillshore Academy's 5,761 course enquiries on Meta (Meta's count). Talk to us." or, for Clarix (156): "Performance marketing agency in Calicut, Kerala: ads tracked to leads, like Clarix Education's 1,466 lead-form enquiries on Meta (Meta's count). Talk to us."
- **Take the figure from the constant** (`DRILLSHORE_ADS`), never typed: if D51a (DS-1) moves five campaigns to courses, the count changes in one edit and the meta follows. Critic: the constant isn't exported and `case-studies.ts` is off limits to 24a; build the meta where the service metadata is made, from `getCaseStudy("drillshore-academy").word.big` (which is `DRILLSHORE_ADS.enquiries`). A changed count also changes the length, so seo-lint re-measures it on every build.
- **Critic, register:** Drillshore's figures on the performance page (the lead card and the meta) are a page its register row doesn't list (it says the study is listed there "by name only"), so this item follows the register rule in section 2.1 (24a only if push 23 has merged, else 24b's first cut, with its §10 line).
- **Check:** the meta's count equals the Drillshore case study's printed count; the label "Meta's count" is present.
- **Query:** "performance marketing agency in kerala" (K34), 100 to 1K / 100 to 1K. The Kerala phrase itself goes into the page's question heading in 24b-1.
- **Refs:** pages §4.1 performance fixes 1 to 3; TASKS T14, D51a.

#### 24a-9 Meta descriptions with a proof point (12 more pages)
Every fact is already published on our site with the same wording, almost always on the page itself (checked in the sweep's capture of 19:22 IST). Lengths measured.

| Page | New meta description | Chars | Where the fact is published |
|---|---|---|---|
| `/services/ecommerce-development` | E-commerce website development company in Calicut, Kerala: Shopify and WooCommerce stores built to sell, like Furnixr's Shopify furniture store. Get a quote. | 157 | the page's Furnixr store cards; Furnixr's work card: "A Shopify furniture store where the cart becomes a WhatsApp conversation" |
| `/services/ui-ux-design` | UI/UX design company in Kerala: apps, dashboards and portals people understand on first use, like the ZAJEL app and customs portal we designed. Talk to us. | 155 | "A customs portal and an app we designed for ZAJEL" (Critic: not on this page's server HTML, which names ZAJEL only as a case-study link; the words are on the ZAJEL case study and the Dubai page) |
| `/services/it-support` | IT support and managed services for small teams in Kerala and the UAE: devices, email, backups and Google Workspace, which we set up for Evergreen. Talk to us. | 159 | "For Evergreen ... we set up Google Workspace" |
| `/digital-marketing-agency-dubai` | Digital marketing agency in Dubai for Indian brands entering the UAE, run from Calicut on UAE hours. Our UAE work includes ZAJEL, a Dubai courier. Let's talk. | 158 | "Our UAE work includes the customs portal and app we designed for ZAJEL, a Dubai courier" |
| `/digital-marketing-agency-gcc` | GCC digital marketing agency for brands in the UAE, Saudi Arabia, Qatar and beyond: ads, social, branding and video, with work for ZAJEL and Tagus Global. Critic: no call to action; use (147) "GCC digital marketing agency for brands in all six Gulf markets: ads, social, branding and video, with work for ZAJEL and Tagus Global. Let's talk." | 154 (147) | ZAJEL's portal, app and website; "master brand guidelines for Tagus Global, a Saudi group" |
| `/industries/real-estate` | Real estate digital marketing agency in Kerala for builders and realtors like Hiline Developers and Big Deals Realtors: lead ads and WhatsApp funnels. Critic: no call to action; use (159) "Real estate digital marketing agency in Kerala for builders and realtors like Hiline Developers and Big Deals Realtors: lead ads, WhatsApp funnels. Talk to us." | 150 (159) | the capsule: "for Kerala builders and realtors, like Hiline Developers and Big Deals Realtors in Calicut. We run RERA-compliant lead campaigns, route every enquiry to WhatsApp..." |
| `/industries/retail-ecommerce` | E-commerce digital marketing agency in Kerala for D2C brands: Shopify stores like Furnixr's, Meta and Google ads and WhatsApp retention. Let's talk. | 148 | Furnixr's Shopify store (its /work card) |
| `/industries/construction-interiors` | Digital marketing for interior designers, architects and builders in Kerala: portfolio films, lead ads and NRI funnels. See the Luxart Builders site we built. | 158 | "The luxartbuilders.com website we designed and built" |
| `/industries/restaurants-cafes` | Restaurant marketing for cafés, restaurants and cloud kitchens in Kerala and the Gulf: reels, Google Maps and branding, like the Damascas identity in Kozhikode. Critic: no call to action; use (159) "Restaurant marketing for cafés and cloud kitchens in Kerala and the Gulf: reels, Google Maps and branding, like the Damascas identity in Kozhikode. Let's talk." | 160 (159) | "Damascas: A brand for a premium world-cuisine restaurant in Kozhikode" |
| `/industries/hotels-tourism` (indexed) | Hotel and resort digital marketing in Kerala: Instagram, resort films and brand identities, like Ynad Mount Resort's brand guidelines. Plan your season. | 152 | "brand guidelines and an AI film for Ynad Mount Resort" |
| `/industries/automotive` | Car and two-wheeler dealership marketing in Kerala: test-drive lead ads and walkaround films. Our automotive work so far: Moto Craze's identity and website. Critic: no call to action; use (157) "Car and two-wheeler dealership marketing in Kerala: test-drive lead ads and walkaround films. Our work so far: Moto Craze's identity and website. Talk to us." (keeps the honest "so far") | 156 (157) | "Our automotive work so far is the identity and website of Moto Craze" |
| `/industries/fmcg-food-brands` (indexed) | FMCG branding agency in Kerala for food brands: shelf-winning packaging, product films and online stores, as for Proteinuts' peanut butter tubs. Let's talk. | 156 | "as for Proteinuts' peanut butter tubs" (capsule). The Healthy Sugar Company leaves the meta: 160 characters can't carry its partner disclosure |
| Critic, added: `/` (indexed; owner of "digital marketing agency in calicut", 1K to 10K India / 100 to 1K Kerala, and our one DuckDuckGo appearance, #4 at 13:51) | Digital marketing agency in Calicut (Kozhikode) since 2022: ads, websites, video and branding for brands like Clarix Education, Bosq and ZAJEL. Talk to us. | 155 | the home page names Clarix (6 times), Bosq (3) and ZAJEL (3) in the 19:22 capture. Meta only: title, H1 and capsule stay; log it as a change to a ranking page (the brand search averages 1.4). Today's meta has "since 2022" and no client (pages §4.3 left this "for the home-page sweeper", and none of this study's sweeps covered the home page) |

With 24a-3, 24a-6, 24a-7 and 24a-8 that makes 16 pages (Critic: 17 with the home page). **Check:** seo-lint (140 to 160). Critic: plus the copy sweep: each meta has the page's keyword, one proof point that its page (or, for UI/UX, the named case study) prints, and a call to action. **Queries:** the industry and market phrases aren't measured; e-commerce 10 to 100 / 10 to 100. **Refs:** pages §7.2; PRACTICES §3 (one proof point in the meta).

#### 24a-10 Industry capsules that name no client
Add one sentence to each summary (each stays at 2 to 3 sentences; facts as the page's own work cards print them):
- `retail-ecommerce` (`part-1.ts`): "Our store work includes Furnixr, a Shopify furniture store where the cart becomes a WhatsApp conversation, and the Proteinuts online store."
- `construction-interiors` (`part-2.ts`): "Our work includes the luxartbuilders.com website we designed and built for Luxart Builders, a home builder in Calicut."
- `restaurants-cafes` (`part-1.ts`): "Our restaurant work includes the brand identity for Damascas, a world-cuisine restaurant in Kozhikode."
- Then Cowork requests indexing for `/industries/retail-ecommerce`, the one page Google read and declined ("Crawled, currently not indexed") (CW5).
- **Check (Critic, added):** each capsule is 2 to 3 sentences and server-rendered under the H1 (curl); each name and description matches the page's own work card word for word (Furnixr's card says "Chairs, tables and decor, with a cart that hands the order to WhatsApp"; adjust the sentence to it if the 24a build reads it differently); retail's indexing request is in Cowork's report.
- **Refs:** pages §4.2. A Proteinuts case study (N21) remains the real fix for retail.

#### 24a-11 Software, AI automation, CRM and SaaS pages
- **Software (`custom-software-development`), new FAQ** (`informational: true`): Q: "How much does custom software cost in India?" A: "Modelled from public salary and rate data in our 2026 guide, custom software from a lean Kerala team typically costs ₹2 to 8 lakh for a small internal tool, ₹4 to 16 lakh for a CRM or customer portal and ₹12 to 48 lakh for an ERP, with hosting, usage and maintenance billed every year on top. We don't publish our own build prices; the guide shows the maths and its sources." Link: "our 2026 guide" → `/blog/custom-software-development-cost-india` (figures from its quick answer).
- **AI automation, new FAQ** (`informational: true`): Q: "How much does AI automation cost in India?" A: "Published prices start at about ₹20,000 for a simple workflow and reach ₹3 to 10 lakh for a production AI agent, with monthly upkeep of ₹20,000 to ₹1.5 lakh, as sellers published them when we read them on 4 October 2026. Usage comes on top: model calls, WhatsApp messages and hosting. We don't publish our own fees; our cost guide lists every source." Link: "our cost guide" → `/blog/ai-automation-cost-india`.
- **CRM and software pages:** one sentence each in body copy: "Selling software of your own? We also make SaaS explainer videos from a product's own screens, like the ten we made for Xale." Link: "SaaS explainer videos" → `/services/saas-explainer-videos`. Critic: "body copy" on a service page means a deliverable or an FAQ, the two fields that carry a `link` (the intro is plain text); put it in the deliverable closest to a product build, or append it to an FAQ answer that has no link yet.
- **Check:** the ranges match the two posts' quick answers; no fee of ours anywhere (CONSENT-REGISTER §6); the SaaS page gains 2 body links from service pages.
- **Queries:** "erp software company in kerala" 10 to 100 / 10 to 100 ("custom software development company in kerala": no data); "ai automation company in kerala" (no data); "saas explainer video company" 10 to 100 / 10 to 100.
- **Refs:** pages §4.1 (software fix 2, AI automation fix 1, SaaS fix 1); TASKS N15.

#### 24a-12 Posts, pass 1 (link-only unless marked)
Target pages and demand: social media page ("social media marketing agency in kerala", 100 to 1K / 100 to 1K); video page ("video production company in kerala", 10 to 100 / 10 to 100); V1 ("saas explainer video", 100 to 1K / 10 to 100, where six of Bing's top ten are example lists); person pages ("seo expert in kerala", 1K to 10K / 1K to 10K; "digital marketing consultant in kerala", 100 to 1K / 100 to 1K).

| Post | Change | Anchor | Refs |
|---|---|---|---|
| C27 `corporate-video-ideas-kerala-businesses` | line 135 ("For a software product, the same explainer can be made from the app's own screens"): add a V1 link beside the SaaS page link; line 186 ("Skymark's reels, at 60+ video creatives a month"): link `/case-studies/skymark-education` | "ten examples we made for Xale"; "Skymark's reels" | F3, F7 |
| A16 `short-form-video-formats-gulf` | line 75: V1 link beside the SaaS page link; opening "That is the brief we work to in short-form video production": add "and social media management", linked to the social page (the video link stays first, at word 123); word 429: the Riyadh link → `/digital-marketing-agency-gcc` | "examples we made for Xale"; "social media management" | F3, F4, F13 |
| C26 `ai-video-ads-vs-shoot` | line 80: V1 link beside the SaaS page link; "the Meta ads we made for VONA School of Design" → its case study; "Our film for ZAJEL" → its case study | "examples of the format"; "VONA School of Design"; "ZAJEL" | F3, F7 |
| C19 `hotel-social-media-marketing` | 2nd paragraph: "Instagram for resorts and stays" → social page (the industry link stays), and reword the later anchor "social media for resorts and stays" (word 2412) so the two don't repeat; "When you film, film for the ads too" → video page; closing paragraph → `/people/fidal-p#topic-social` | "Instagram for resorts and stays"; "film for the ads"; "book a consultation with Fidal P" | F4, F6, F9 |
| B3 `freelancer-vs-agency-kerala` (push 22, public 14 Oct) | opening "It applies whether you need social media, Meta and Google ads, SEO or a website": link "social media" | "social media" | F4 |
| A2 `website-development-cost-kerala` | the Calicut sentence of 24a-4 (no new fact, so `updated` stays) | "web design for Calicut businesses" | F5 |
| W9 `website-maintenance-cost-india` | Calicut page early (24a-4); `/services/it-support` where hosting, email or backups come up | "a web team in Calicut"; "IT support" | pages §4.1 IT |
| C14 `landing-page-checklist` | Calicut page early (24a-4) | "websites for Calicut businesses" | pages §4.3 |
| C22 `how-to-target-nris-facebook-ads` | Big Deals: add `/case-studies/big-deals-realtors` beside its /work link | "Big Deals Realtors" | F7 |
| C2 `ai-lead-scoring`, CP1 `how-to-use-ai-in-business-operations` | one link each to `/case-studies/xale` (they link only xale.in) | "our Xale case study" | F7 |
| A11, C15, C16, W8 (SEO posts) | closing paragraph → `/people/althameem-ali#topic-seo` (never inside an FAQ); vary the anchors; "SEO expert in Kerala" at most once across all of them | e.g. "an SEO consultation with Althameem Ali" | F9 |
| A8 `meta-ads-vs-google-ads-kerala` | closing → `/people/fidal-p#topic-ads-audit` | "an ads audit with Fidal P" | F9 |
| A17 `clinic-marketing-kerala`; A21 `jewellery-wedding-season-marketing`; A10 `local-seo-calicut-google-map-pack` | links to the held-out healthcare (A17 word 125, A10 word 1659) and jewellery (A21 word 103) pages become plain text until those pages pass their gates | none | F13, N15 |
| A14 `ramadan-marketing-strategy` | word 1527: the Riyadh link → `/digital-marketing-agency-gcc` | keep the anchor | F13 |
| C10 `pwa-vs-native-app`, C25 `arabic-english-website-design` | `/services/ui-ux-design` in the first 150 words, where it reads naturally (0 posts link it early today) | "UI/UX design" | pages §4.1 UI/UX |
| C20 `how-to-start-a-food-brand` (or W6 `ecommerce-packaging-design`) | `/services/ecommerce-development` in the first 150 words | "online store" | pages §4.1 e-commerce |
| A20 `instagram-marketing-restaurants-kerala`; A5 `real-estate-crm-kerala`; C18 `real-estate-video-marketing` | early links to the restaurants, real estate and construction industry pages, one each, where a sentence fits | descriptive | pages §4.2 |
| Critic, added: A12 `how-to-choose-digital-marketing-agency`, A11 `generative-engine-optimization-guide` | TASKS N8's two sentences that name no client (`docs/proposals/blog-proof-links.md`): A12, last line of "How do you check what an agency tells you?" ("Apply the same test to us...", linking `/case-studies`, `/work` and the team); A11, last paragraph of "How did we apply this to marketlube.in?" (the Xale case study, ours, every ranking dated and labelled). Re-check each fact against the live case study on the day. A content edit: one `updated` and changelog line, shared with 24a-13 in A12 | as the proposal | N8 |

**Check:** the validator passes (first money link still within 150 words in every post); no post's exact-match anchors exceed 30%; `post_targets.py` shows the social page linked early by ≥ 3 posts (A20, C19, A16, B3; E11 adds a fifth in push 23) and the Calicut page by ≥ 3. **Refs:** posts §F3 to §F7, §F9, §F13; TASKS N8 (F7 adds nine links of the same kind), N15. Critic: N8 itself (the 30 Sep patch, "6 of the 8 posts still link no case study") was mapped but never scheduled; push 24 opens all eight of its posts anyway (A18 in 24b-10, if push 23 hasn't), so it closes here: A12 and A11 above, A2, A5, A7, A8, A16 and A18 in 24b-10, where each gets its register row first. The patch no longer applies (its A18 sentence says Skymark "has now worked for two years" on Xale, the wording EQ-2 replaced), so the sentences are re-applied by hand.

#### 24a-13 Our agency-choosing guide: two warning signs the study found
A12 `how-to-choose-digital-marketing-agency` (content edit: `updated` and a changelog line). Under "What are the red flags when choosing an agency?" add:
- **Star ratings an agency gives itself.** Some agency sites carry a star rating in their page code that never appears on the page. Quote Google's review snippet guidance (updated 8 Sep 2026): "If the entity that's being reviewed controls the reviews about itself, their pages that use LocalBusiness or any other type of Organization structured data are ineligible for star review feature." Tell the reader how to check: open the page source and search for "aggregateRating".
- **Links from the agency's own sites, or article swaps.** Quote Google's spam policies (updated 28 Aug 2026), which list "Buying or selling links for ranking purposes" and "Excessive link exchanges" as link spam. Critic: word it as posts §F11 did, "**Offers to get your site links from sites the agency owns, or through article swaps.**" As planned, it reads as if any link from an agency's own site were a red flag, and our own ReelsBuddy credit, and Xale's once it's added, would fail it. The flag is about what an agency sells the reader, not about the agency's own credits.

Re-read both Google pages on the day (the study's copies are in `spiderworks/strategy-raw/google/`) and name no agency. **Query:** "how to choose a digital marketing agency in kerala" (the post's own); the head term belongs to the Kerala page (posts §W1). **Refs:** posts §F11; report §2.3.
**Check (Critic, added):** both quotes match the re-read pages word for word, with the "Last updated" date each page shows that day; `grep -niE "spiderworks|techulator|dotnetspider"` on A12 finds nothing; the list keeps its one-line bold-lead format; `updated` and one changelog line (shared with N8's sentence, 24a-12); the validator passes.

#### 24a-14 New docs and tools (new files only, so nothing conflicts)
1. **First, as its own docs-only commit:** copy into `docs/research/spiderworks-2026-10-08/` the study's `serp-raw/queries.csv`, `fetch_ddg.py`, `parse_ddg.py` and `analyze.py` with a README (5 to 8 seconds between requests, stop at the first HTTP 202, monthly, retire once D41's tracker runs: decision SW10); the audit, the three sweeps and this plan; and the sweep tools (`tools/`, `sweep1/tools/`, `posts-tools/`, `offsite-tools/`) for the acceptance re-runs. The scratch folder was wiped once on 8 Oct (TASKS N1).
2. `docs/launch/rank-log.csv`, backfilled (section 5.2; offsite OS6).
3. `docs/prompts/`: CW1 to CW4 below, as files.
4. Fix lists for the ReelsBuddy and Xale teams, in the style of `docs/prompts/zajel-site-fixes-2026-10-07.md` (offsite OS12, §3.8). ReelsBuddy: the credit line in the server HTML, linking `https://marketlube.in/` with the brand name as link text; a real robots.txt and sitemap (both return the app's HTML today); its own title and canonical for each URL; the inner-page stubs; "1000+ projects" (D27a); its "Top Video Production Company in Kochi" post once Cowork has read it (CW2 step 8); its title stays (tracker row K44's proof). Critic, added from TASKS O4: a footer line naming both founders, linking their person pages here, also in the server HTML. Xale: "Built by the team behind Marketlube" in its server-rendered footer, linking `https://marketlube.in/`, never "A Marketlube product" (Xale Private Limited has three founders); author pages that link our two person pages; a check of the WhatsApp number its button opens.
5. `docs/launch/outreach-notes.md` (offsite OS14): the factual note to list owners (who we are, the HiLITE address, three or four case studies with their labels, the dated review count; never ask for a link, a position or a phrase, and offer nothing), and the client footer-credit ask (the reviews kit's §5 text).
6. `docs/launch/links.csv` (OS8): Luxart's credit re-checked live on 8 Oct (followed, rendered by JavaScript); ReelsBuddy's two credits (followed, JavaScript only, to the www host); Yesjay as `pending` (it links our Instagram); the list owners as `pending`.
7. `docs/launch/citations.csv` (OS9): C03 renamed Apple Business; C13 (Sortlist) moved up; new rows for F6S, TopDevelopers' timing, Sulekha and QuicKerala (consultant categories, G13), seoanalyst.in (free listing only), and two to check (ind.5bestincity.com, agencynetwork.org).
8. `docs/launch/reviews-kit.md` (OS13): take The Healthy Sugar Company off the ask list (the founder is a partner in it); add Drillshore Academy and Zealous Learning; fill in the Google review link; the per-client directory link of SW17.

**Check (Critic, added):** item 1 is its own docs-only commit, first; the copied scripts run from the repo (`python3 -I <script> --help` or a dry run), with their scratchpad paths made repo-relative; no copied file holds a client's contact, an ad account ID or a source-media path; `rank-log.csv`, `links.csv` and `citations.csv` parse with the same column count on every row; `check:dashes` scans only `src/`, so run the same dash patterns over the new docs by hand and find none.

### 2.3 Push 24b: templates, proof sections and posts pass 2 (cut after push 23 merges)

#### 24b-1 One buyer-question heading per service page
- **Code:** an optional field in `services.ts` (for example `includedTitle`); `src/app/services/_components/Included.tsx` prints it as the "What's included" H2 when it is set. The anchor id doesn't change.
- **Copy**, for the 12 service pages that weren't indexed on 4 Oct:

| Page | New H2 (replaces "What's included") | Phrase it carries · Planner India / Kerala |
|---|---|---|
| `/services/seo` | What does an SEO company in Kerala actually do for you? | seo company in kerala · 1K to 10K / 1K to 10K |
| `/services/web-development` | What do you get when a web design company in Kerala builds your site? | web design company in kerala · 1K to 10K / 1K to 10K |
| `/services/branding` | What should a branding agency in Kerala hand over? | branding agency in kerala · 100 to 1K / 100 to 1K |
| `/services/performance-marketing` | What does a performance marketing agency in Kerala run for you? | performance marketing agency in kerala · 100 to 1K / 100 to 1K (0 uses on the page today) |
| `/services/social-media-marketing` | What does a social media marketing agency in Kerala take off your hands? | social media marketing agency in kerala · 100 to 1K / 100 to 1K |
| `/services/ai-video-production` | Which films can an AI video production company in Kerala make for you? | ai video production company in kerala · not measured (no place: 100 to 1K / 10 to 100) |
| `/services/saas-explainer-videos` | What do you get from a SaaS explainer video company? | saas explainer video company · 10 to 100 / 10 to 100 |
| `/services/ecommerce-development` | What does an e-commerce website development company in Kerala set up before launch? | ecommerce website development company in kerala · 10 to 100 / 10 to 100 |
| `/services/ui-ux-design` | What does a UI/UX design company in Kerala design and test? | ui ux design company kerala · not measured |
| `/services/crm-development` | What can a CRM development company in Kerala build for your team? | crm development company in kerala (K25, P1) · no data; absent from the page today |
| `/services/custom-software-development` | Which systems does a custom software development company in Kerala build? | custom software development company in kerala · no data |
| `/services/ai-automation` | Which tasks can an AI automation company in Kerala take over? | ai automation company in kerala · no data |

- The wording varies on purpose: fifteen headings of one shape would read as a template (posts §F19). Packaging, video and IT support wait (L6).
- **Check:** `placement.py` on the live site: each of the 12 pages has exactly one H2 that ends in "?" and carries its phrase; no other H2 changed. Critic: the social page also gains 24b-8's H2, a second question with no Kerala phrase, so read the check as "exactly one H2 carries the page's phrase" and "no H2 other than this one and 24b-7 or 24b-8's changed".
- **Refs:** pages §7.1; PRACTICES §3 ("H2s phrased as buyers' questions"); report §3.5 (the phrase in one H2).

#### 24b-2 Site-wide lists show only pages that pass their gate (decision SW13, default yes)
- **Where:** the footer's Markets list (`Footer.tsx`: `locations.filter(locationIndexable)`, as industries and city pages already are); industry pages' "Markets we run it in" (`src/app/industries/_components/industry-meta.ts`); About's "Markets we serve from here" (`src/app/about/_components/Studio.tsx`); the location pages' "Same team. Other shores." list (`LocationPage.tsx`); the Kerala page's industries list; the home grids (`ServicesBento.tsx` with `serviceIndexable`, the industries tiles with `industryIndexable`); the `/industries` and `/services` hubs and their ItemList JSON-LD.
- **Critic, missed:** the home page's "Built in Calicut. Trusted across the Gulf." row (`src/components/home/StatsPresence.tsx`, a hard-coded list linking Kochi, Riyadh and Qatar inside `<main>`; the 19:22 capture shows all three on `/`), and the header's `MARKETS` list (`src/components/layout/Header.tsx`: Kochi, Riyadh and Qatar in the menu; the server HTML didn't carry them in the capture, but the menu and the phone sheet show them). Filter both with `locationIndexable`; the home row keeps held-out markets as plain text, like About. Smaller ones, same rule: the Tagus Global brand study's market credit links Riyadh (`brand-studies.ts`, `market.href`; seen in the capture), and `CaseCredits.tsx` maps the ksa and qatar markets to Riyadh and Qatar (no case study uses them today): plain text while those pages are held out. Already done, so drop it from the list: the Kerala page's industries list (`LocationPage.tsx` filters it with `industryIndexable` today).
- **How:** a held-out page is never linked from a site-wide list. Where a list states markets we serve (About, industry pages), a held-out market stays as plain text. Pages return to every list by themselves the day they pass their gate (the Kochi page included). In-copy mentions inside page text stay. Add the rule to SEO-PRACTICES §5.2 (24b-12).
- **Check:** curl of `/`, `/digital-marketing-agency-kerala`, `/industries/real-estate` and `/about`: 0 links to `/digital-marketing-agency-kochi`, `-qatar`, `-riyadh`, `/industries/healthcare`, `/industries/jewellery`, `/industries/beauty-wellness`, `/industries/fashion-textiles` or `/services/app-development`; those pages still answer 200 with `noindex, follow`; the `/industries` ItemList holds 8 items and the `/services` ItemList 15; sitemaps unchanged. Critic: add `/case-studies/branding/tagus-global` to the curl list (0 links to `-riyadh`), and in the muted Chromium pass open the header's markets menu once on a phone width and confirm no held-out market shows. Count the ItemLists on the build day: push 23 may add the study abroad sub-link under the Education tile, which must not change the 8.
- **Refs:** audit, missed item 2; pages §7.5; report §3.6 ("Never list a page that's held out of Google").

#### 24b-3 Gates never count our own ventures or The Healthy Sugar Company (decision SW4)
- `cityPageProof` in `src/lib/gates.ts` counts only case studies with `kind: "Client"` (Xale and ReelsBuddy are `"Product"`).
- A new flag on HSC's project row in `src/content/projects/real.ts` (for example `ownStake: true`) keeps it out of `localProof` even if `locationVerified` is ever set, and out of the automatic proof picks of 24b-5.
- **Check:** a scratch test (or a lint) asserting that `cityPageProof` never returns `xale` or `reelsbuddy` and `localProof` for Kochi never returns HSC; the Calicut web page still counts its four proofs and stays indexable.
- **Refs:** report decision 4; audit claim 16.

#### 24b-4 Case-study credits link the city page they prove
- `CaseCredits.tsx`: when a case study is a counted proof row of an indexable city page (`cityPageProof`), print one line linking that page, for example "Web design for Calicut businesses", next to the service. If the gate ever drops below 3, the line disappears by itself.
- **Covers:** Clarix (indexed), Luxart, Hiline and Skymark.
- **Check:** each of the four case studies links `/web-design-company-calicut` once in `<main>`.
- **Refs:** pages §4.3 fix 2; posts §F10 (the Calicut web link); PRACTICES §3 (service and project linked both ways).

#### 24b-5 "Industries we do this for" with one named project each
- The service template shows, beside each industry link, one named project that lists both that service and that industry: case studies first, then real projects. Never a concept, a proposal, an own venture shown as a client, or HSC.
- **Check:** every pick is a published case study or real project whose page lists both; no new fact is written.
- **Refs:** pages §7.3; report §3.5 ("industries, with one named project each").

#### 24b-6 The Healthy Sugar Company disclosed wherever it's shown as proof
- Print push 22's line, "Althameem Ali, Marketlube's co-founder, is a small partner in The Healthy Sugar Company.", on every HSC card or mention on money pages: the FMCG page's work, the e-commerce page's "Stores we've built" and the Kerala page's work list.
- Widen push 22's lint from "within 400 characters of an HSC figure" to "any HSC mention in `<main>` of an indexable page".
- **Check:** the lint passes; curl of those three pages shows the line inside the HSC card. Critic: if 24a-3's rail change shipped, HSC no longer shows on the Kerala page, so the check covers the FMCG and e-commerce pages and any other indexable page the widened lint finds.
- **Refs:** pages §7.6; report §3.4; TASKS "Settled" (HSC agrees to publishing, with the partnership disclosed).

#### 24b-7 Video pillar: a Calicut and Malabar section
- **H2:** "Which video work have we made for Calicut and Malabar brands?"
- **Lead (exact):** "We're a video production company in Kerala with our office in Calicut. These are the Calicut and Malabar brands we've made video work for, each shown the way its case study shows it." (This is the page's one use of "video production company in Kerala", the map's primary.)
- **Items** (one each, linking the case study, the place as the case study prints it):
  - Bosq (Kozhikode and Bengaluru): three 3D product films that play in full with sound.
  - Skymark Education (head office in Manjeri, Malappuram): reels as muted previews and one event film in full; 60+ video creatives a month, as reported by our team.
  - VONA School of Design (Kozhikode): its two ads as muted cuts; the figures as reported by our team.
  - Luxart Builders (Calicut): walkthrough reels as muted previews; the video work as reported by our team.
  - Big Deals Realtors (Kozhikode): location shoots at the projects it sells, as reported by our team; its reels shown only as its own public posts.
  - Clarix Education (offices in Kochi and Calicut): video covers as stills from its channel.
  - Zealous Learning (Kozhikode): its hook videos as muted cuts; the hook test's enquiries in Meta's count.
- **Rules:** the page may say it shows video work for seven local clients, never that it plays seven clients' films. No new VideoObject (only Bosq's films are full films, and they carry it on the Bosq case study). Title, H1 and URL don't change before the 1 Dec rule (L1).
- **Check:** seven items, each linking its case study with its label; "video production company in Kerala" once in `<main>`; curl shows the title unchanged. Critic: Skymark's "60+ a month" and Zealous's hook-test enquiries are new on this page (the register lists the service pages for Zealous and Drillshore "by name only"), so their §1 lines go in first (24b-12).
- **Queries:** "video production company in calicut" and "in kerala", 10 to 100 / 10 to 100 each; SpiderWorks #2 for Calicut with a page that shows no video, and #9 for Kerala.
- **Refs:** report §3.3; audit claims 15 and 16; pages §4.1 video; TASKS N15.

#### 24b-8 Social media pillar: a Calicut and Malabar section
- **H2:** "Which Calicut and Malabar brands have we handled social media for?"
- **Lead (exact):** "We're a social media marketing agency in Calicut, and these local brands are our published proof, each with the scope and labels its case study uses."
- **Items:** Clarix Education (Kochi and Calicut), VONA School of Design (Kozhikode), Skymark Education (Manjeri, Malappuram), Luxart Builders (Calicut), Big Deals Realtors (Kozhikode), Hiline Developers (Kozhikode) and Zealous Learning (Kozhikode): one line each, the social scope and label exactly as the case study prints them. Hiline and Big Deals never claim a reel as ours (their case studies say none is confirmed, D26f); follower and play counts only as public counts with their dates.
- **Check:** seven items with labels and links; the page's title and H1 unchanged. Critic: any figure an item prints (a public count, Hiline's "2 million+" views as our team reports them, Zealous's hook test) is new on this page, so its register §1 line goes in first (24b-12); names alone need none.
- **Queries:** "social media marketing agency in calicut" (not measured; SpiderWorks went from #8 to #3 in one afternoon) and "in kerala", 100 to 1K / 100 to 1K.
- **Refs:** pages §4.1 social; TASKS N15 ("a Calicut section on the social page").

#### 24b-9 The software service on the Xale and ReelsBuddy case studies (decision SW14)
- Add `custom-software-development` to the `services` lists of the Xale and ReelsBuddy case studies. Both are indexed, both are already shown as that page's proof, and the templates then link the page from both. 24b-3's flag keeps them out of any city gate.
- **Check:** both case studies link `/services/custom-software-development` in their credits; the software page links both.
- **Query:** "erp software company in kerala", 10 to 100 / 10 to 100. The software page was unknown to Google on 7 Oct and had 2 body links from indexed pages.
- **Refs:** pages §4.1 software fix 1.

#### 24b-10 Posts, pass 2 (after push 23)
| Post | Change | `updated`? | Refs |
|---|---|---|---|
| A18 `education-admission-marketing-kerala` | the WhatsApp window line (24a-1), if push 23 didn't do it | yes | F1 |
| E3 `edtech-marketing-strategy-india` | line 75: V1 link, if push 23 didn't do it | no | F3 |
| A2 `website-development-cost-kerala` | N8's Luxart and Yesjay sentence, facts as their case studies print them; a CONSENT-REGISTER §7 row first (A2 has none) | yes | F5, N8 |
| C13 `meta-ads-updates` | "Kerala advertisers need a steady stream of new creatives" → video page; ReelsBuddy → `/case-studies/reelsbuddy`; one sentence on the Zealous hook test (about six times the enquiries for about the same money, Meta's count); closing → `/people/fidal-p#topic-ads-audit`. Register §7 row for Zealous first. Critic: "about six times" is a ratio, which the register labels derived; write the three counts as Meta's count and the "about six times" as our arithmetic, as the case study does | yes | F6, F7, F8, F9 |
| A9 `cost-per-lead-benchmarks-india-uae` | widen "What did one education account we ran pay per enquiry?" to three accounts: Zealous (three hook videos launched 5 Sep 2026: 227, 198 and 38 enquiries at ₹36.74, ₹42.65 and ₹215.23 each; 772 student enquiries in its export, 13 Jun 2024 to 4 Oct 2026) and Drillshore (5,761 course enquiries at ₹47 each on the 12 campaigns that brought them in; 9,602 placement-drive applications at ₹5.67, counted apart), all Meta's count, with the "an enquiry is not an admission" caveat A9 already uses; link A15 in its Dubai real estate FAQ; and in `reading.ts` make A9 a fifth pick on the performance page (push 22's list drops it once CP6 is public). Register rows first: Zealous §7, Drillshore §10 | yes | F8 |
| C22 `how-to-target-nris-facebook-ads` | "How do you measure an NRI campaign?": Zealous's online tuition, 124 enquiries from Kerala families at ₹249.63 each against 18 from Gulf families at ₹810.37, with 1,000 impressions costing about ₹125 in Kerala and ₹518 in the Gulf (Meta's count, to 4 Oct 2026); say that the Gulf sample is 18 enquiries, and keep the case study's caveat that a Gulf enquiry is never assumed to be worth more. Register §7 row first. Critic: the enquiries and costs per enquiry are Meta's count; the costs per 1,000 impressions are our arithmetic from Meta's figures (`case-studies.ts`: "the costs per 1,000 impressions are our arithmetic"; the register labels them derived), so label them that way | yes | F8 |
| CP7 `meta-ads-audit-checklist` (push 22, public 12 Oct) | Drillshore as the example of keeping results apart (course enquiries at ₹47 against placement-drive applications at ₹5.67). Register §10 row first | yes | F8 |
| CP8 `crm-implementation` | one link to `/case-studies/xale` | no | F7 |
| C17 `seo-for-educational-institutions` | closing → `/people/althameem-ali#topic-seo` | no | F9 |
| E5 `convert-enquiries-into-admissions` | link the name in "Our co-founder, Althameem Ali" | no | F9 |
| Critic, added: A5 `real-estate-crm-kerala`, A7 `click-to-whatsapp-ads-guide`, A8 `meta-ads-vs-google-ads-kerala`, A16 `short-form-video-formats-gulf`, A18 `education-admission-marketing-kerala` | TASKS N8's sentences (`docs/proposals/blog-proof-links.md`), each re-checked against its live case study: A5 Hiline (as our team reports), A7 and A8 VONA (reported), A16 Bosq (three vertical 3D films, each under 40 seconds), A18 Clarix, VONA and Skymark, with Skymark's CRM history in the EQ-2 wording, never "two years on Xale". A §7 register row for each post first. Put each beside this push's other edit to the same post, so each post gets one `updated` and one changelog line | yes | N8 |

The figures in this table are posts §F8's, taken from the built case studies: re-check each against the live case study on the build day. Never an admission or placement figure, an employer's name, a daily budget for Drillshore, or a blended student and job-seeker cost. If D51a (DS-1) changes Drillshore's split, update A9 and CP7 in the same edit (`grep -rn "5,761"`).

**Check (Critic, added):** every client figure in these posts equals its live case study's, with the same label (Meta's count, derived, reported, public count); each post's register row is in CONSENT-REGISTER before the deploy; `grep -rniE "two years (on|in) xale|for two years"` over the posts returns nothing about Skymark; the validator passes; `updated` and a changelog line on each content edit, none on the link-only rows.

#### 24b-11 Case studies: one "Read next" link to the post that uses each as proof
Xale → V1 (in its product-videos chapter) and B13; VONA → E6; Skymark → E2; Bosq → C26; Big Deals, Hiline and Luxart → C18; Yesjay → A2; DiYES → C14 (E8 once public); TasHeel → E3 (E11 once public); Willmount → C19; ZAJEL → C24; ReelsBuddy → CP3 (public from 11 Oct); Drillshore → E9 (push 23). Today 14 of 16 case studies link no post. **Refs:** posts §F10. **Check (Critic, added):** each case study named here links its post once in `<main>`; a post that isn't public yet (CP3 before 11 Oct, E8 and E11 before push 23) renders as plain text until its day, as post links already do; nothing else on the case studies changes.

#### 24b-12 Registry, tracker and docs
- `docs/launch/rank-tracker.csv`: the rows and corrections of section 5.1.
- `SEO-KEYWORDS.md`: Drillshore's §1.1 row (posts §F12); in §1.2, the question-heading field and the choosing FAQs (map rule 1 for singular "best" searches); in §1.5, the Kochi page's copy fixed and the cap still at 4 indexed city and market pages; the Kerala page's change log line (24a-3).
- `CONSENT-REGISTER.md`: §7 rows for A2 (Luxart, Yesjay) and for A9, C13 and C22 (Zealous); §10 rows for A9 and CP7 (Drillshore); a §3 note that the new meta descriptions name clients with facts already on their pages. Critic, added, each before its page or post goes live: the Clarix row's Page column gains `/services/seo` (the three Google rows on the proof card, and the #2 in the meta; 24a-6), and its "two reported Google rows" becomes what the case study now prints (three verified rows, one reported); Drillshore's §1 row and §10 table gain `/services/performance-marketing` (the lead card and the meta; 24a-8); Skymark's, Zealous's and any other §1 row whose figure 24b-7 or 24b-8 prints gain the video or social page; §7 rows for N8's posts (A5, A7, A8, A16, A18), and A11 on §2's Xale row (our own brand, no client consent); and the Kerala page's rail if 24a-3's change makes it print a figure. 24b-12 lands in the same deploy as the pages it covers, never after.
- `SEO-BLOG-PLAN.md`: the "Links to" cells of every post edited in 24a-12 and 24b-10; A1 and A2 notes (no Calicut or Kochi H2s in A2; a Kochi line only once the Kochi page is indexed: posts §F5); B4's note (L14).
- `SEO-PRACTICES.md` §5.2: "Site-wide lists (footer, hubs, home grids, Markets lists) show only pages that pass their gate, decided by the same gate functions" (24b-2).
- `launch/scorecard.md`: Clutch's 3 reviews by 30 Nov, not 31 Oct; the editorial-link target for 1 Nov expected red, with the reason (offsite §3.9: the ranking lists give mentions, not links).
- `launch/gbp-pack.md`: SpiderWorks' Kozhikode profile in the neighbours table (primary "Internet marketing service", 5.0 from 3, ground floor of HiLITE Business Park; offsite §3.5).
- `docs/research/spiderworks-2026-10-08/report.md`: a short note at the top pointing to the audit's 10 corrections, so nobody reuses "19.5 for the pillar", "126 pages", "18 linked pages", "25 titles" or "K109".
- `TASKS.md`: push 24's row and status; N10, N15 and N8 marked for what 24a and 24b did; new rows for this plan's open items (sections 3 and 4) with the next free IDs; the founder decisions of section 6.
- **Check (Critic, added):** seo-lint's `keyword-row` and `keyword-title` checks pass (every title equals its SEO-KEYWORDS cell); `rank-tracker.csv` parses with 14 columns on every row and no ID appears twice; a `grep` of CONSENT-REGISTER finds every page and post this push puts a client figure on; TASKS keeps its IDs (none reused).

#### 24b-13 If time allows
"Since 2022" in the capsules that lack a "since when" (pages §7.7); posts §F14 (links to N3, A15, A20, A21, A22 and two cross-links) and §F15 (C27 → the AI video page).

#### Critic: 24b in two cuts
24b is 2 to 3 working days, and the 22 Oct link checks need part of it. Ship it as:
- **First cut** (right after push 23): 24b-2 (lists), 24b-3 (gates and HSC's flag), 24b-4 (the Calicut page's third indexed link), 24b-6 (HSC disclosure), 24b-7 and 24b-8 (the two Calicut and Malabar sections), 24b-1 (question headings), the figure parts of 24a-6 and 24a-8 if they waited for push 23, and the 24b-12 lines those need.
- **Second cut** (two to four days later): 24b-5, 24b-9, 24b-10 (posts with figures, and N8), 24b-11, the rest of 24b-12, and 24b-13 if time allows.
Each cut runs the standard checks, its own live checks and IndexNow; CW5 takes each cut's URLs on its day.

---

## 3. Cowork next, and founder only

### 3.1 Cowork
Already written and unchanged: check-up 3 for 9 Oct (`docs/prompts/cowork-checkup-3-2026-10-09.md`, G23) and the education reads for 9 Oct (`docs/prompts/cowork-education-volumes-2026-10-09.md`). The blocks below are new. 24a-14 also saves CW1 to CW4 into `docs/prompts/`.

**CW1. Directories run, version 2** (TASKS D4, G5, G13; offsite §3.6). Paste the existing `docs/prompts/cowork-directories-2026-10-08.md`, then this block after it. It runs once you've signed in (FO1).

```text
ADDITIONS (8 Oct, after the SpiderWorks study). Apply these on top of the instructions above.

NEW ORDER: 1 TechBehemoths, 2 Sortlist, 3 GoodFirms, 4 Justdial (claim only, after Althameem's phone code), 5 Clutch (update), 6 DesignRush, 7 magicpin (claim only, after his phone code). Bing Places and Apple Business only after the new main phone (+91 90616 63675) shows on Google Maps.

CATEGORIES AND CITY (tick only what each site offers; never add a second location):
- TechBehemoths: Packaging design, Web design, Web development, E-commerce development, Custom software development, Artificial intelligence, Branding, Video production, Digital marketing. City: Kozhikode (Calicut). Report whether the live profile shows up under the site's "calicut" or "kozhikode" list pages.
- Sortlist: Digital marketing, Performance marketing, Branding, Social media, Web design, Web development, Packaging design, Video. City: Kozhikode.
- GoodFirms: Web design, Web development, SEO, Video production, E-commerce development, Artificial intelligence, Branding. City: Kozhikode.
- Justdial (claim the existing listing; it may show a wrong name): set the name to "Marketlube". Categories: Digital Marketing Services, Search Engine Optimization Services, Packaging Design Services, Video Production Services, Advertising Agencies, and Marketing Agencies For Education if Justdial offers it for Kozhikode.
- Clutch: in service lines include Explainer videos, Motion graphics and AI video where offered. Everything else as above.
- DesignRush: free listing only.
- magicpin (claim): name "Marketlube", locality HiLITE Business Park, Kozhikode, category for a marketing agency.
- Never tick app development or mobile apps anywhere.
- Industries, wherever a site asks: Education, Real estate, FMCG and food, Hospitality and tourism, Retail and e-commerce, Construction and interiors. This replaces the industry list above: leave Beauty and wellness out for now.

REVIEW LINKS: on each site, find the link a client would use to leave a review and copy it into your report. Don't send it to anyone.

LIST PAGES: once a profile is live, open that site's list page for its city and main service (for example TechBehemoths' packaging design list for Calicut or Kozhikode, Sortlist's digital marketing list for Kerala). Report: is our profile on it, on which page of the list, where SpiderWorks sits, and whether any spot is labelled Sponsored or Featured. Don't pay for anything.

PORTFOLIO: if a site takes portfolio items, also add https://marketlube.in/case-studies/drillshore-academy and https://marketlube.in/case-studies/zealous-learning, up to the site's limit, only after each opens as a page (not a 404), each with a one-line description copied from that page.

ADD TO YOUR REPORT: for each site, the categories and city you set, the review link, and the list-page result.
```

Critic: the industries line is new. The 8 Oct prompt lists "Beauty and wellness", whose page is held out of Google for want of proof (`/industries/beauty-wellness`, noindex), and leaves out construction and interiors, which has a published case study (Luxart). A profile should claim only industries whose pages pass our own gate, as the "never tick app development" line already does for D22.

**CW2. Check-up 4: off-site and technical, 12 to 14 Oct** (TASKS N3's unrun items; report §5.2 #2; decision SW9).

```text
You are working in Althameem's signed-in Chrome for Marketlube, a growth partner in Calicut (Kozhikode), Kerala (https://marketlube.in). This is check-up 4: off-site and technical. Report exact numbers and the date each tool shows.

ACCOUNTS: Search Console and GA4 on althameem99@gmail.com; Business Profile on 123althuy@gmail.com; Bing Webmaster Tools most likely althameem99@gmail.com.

RULES: read and report only, unless a step says otherwise. No payments, sign-ups, trials or upgrades. Don't change the Business Profile. Don't fill in or submit any form on another site. Don't message anyone and don't touch reviews. Never click phone, email or WhatsApp links. Stop at any password or 2-step prompt and ask Althameem.

1. SEARCH CONSOLE
a. Links: export "Top linking sites", "Top linked pages" (external) and "Top linked pages" (internal) as CSV. Give the file names.
b. Settings > Crawl stats: crawl requests per day for the last 7 days, average response time, and responses by status code. Settings > Search generative AI: report what it says (expected "Include"); don't change it.
c. Pages > "Excluded by noindex": list every URL. Expected only: /digital-marketing-agency-kochi, /digital-marketing-agency-qatar, /digital-marketing-agency-riyadh, /services/app-development, /industries/healthcare, /industries/jewellery, /industries/beauty-wellness, /industries/fashion-textiles, /case-studies/branding/welt-international. Report anything else.
d. Performance > Search results, last 28 days. For each page below add a Page filter (exact URL) and report clicks, impressions, average position and its top 10 queries. Then, for the same page, add a Query filter "Custom (regex)" with calicut|kozhikode, then kochi|cochin|ernakulam, then kerala, and report the same four numbers each time:
   https://marketlube.in/
   https://marketlube.in/services/video-production
   https://marketlube.in/web-design-company-calicut
   https://marketlube.in/digital-marketing-agency-kerala
   https://marketlube.in/services/seo
   https://marketlube.in/services/web-development
   https://marketlube.in/services/social-media-marketing
   https://marketlube.in/services/performance-marketing
   https://marketlube.in/services/packaging-design
   https://marketlube.in/industries/education
e. URL Inspection only (no indexing request): /services/video-production, /web-design-company-calicut, /services/web-development: indexed or not, and the last crawl date.

2. RICH RESULTS TEST (https://search.google.com/test/rich-results), one URL at a time: https://marketlube.in/ , /services/packaging-design , /case-studies/bosq , /blog/product-label-design , /people/althameem-ali . Report the items detected and any errors or warnings.

3. BING WEBMASTER TOOLS
a. If a separate site entry for www.marketlube.in exists, tell Althameem in chat and remove it only after he says yes.
b. URL Inspection for https://marketlube.in/services/seo , /services/packaging-design and /digital-marketing-agency-kerala : indexed or not, and the reason Bing gives.
c. The indexed URL count, and the AI Performance report (impressions and citations, if shown).
d. This one step makes a change: open URL Submission ("Submit URLs"; the menu name may differ). Submit these 20 once, and never resubmit them unless a page changes: https://marketlube.in/ , /digital-marketing-agency-kerala , /digital-marketing-agency-dubai , /digital-marketing-agency-gcc , /web-design-company-calicut , /services/performance-marketing , /services/social-media-marketing , /services/seo , /services/branding , /services/packaging-design , /services/video-production , /services/ai-video-production , /services/saas-explainer-videos , /services/web-development , /services/ecommerce-development , /services/ui-ux-design , /services/crm-development , /services/custom-software-development , /services/ai-automation , /services/it-support . Report the daily quota Bing shows and any URL it refuses.

4. AHREFS WEBMASTER TOOLS (free): if marketlube.in isn't verified, ask Althameem to sign in, then verify through the Search Console import. Export Backlinks and Broken backlinks as CSV.

5. GOOGLE MAPS: open https://www.google.com/maps?cid=3030747190778933116 . Does it show the Marketlube profile at HiLITE Business Park? Report yes or no and the name shown.

6. BUSINESS PROFILE (read only): how many reviews have no reply? Then search Google Maps for "digital marketing agency calicut", "web design company calicut" and "social media marketing agency calicut": for the top 3 map results of each, give the name and primary category. Also the primary category of Ivoniz (HiLITE Business Park).

7. LINKEDIN: the follower count of the Marketlube company page and of the SpiderWorks company page, and the date of Marketlube's last company post.

8. REELSBUDDY'S KOCHI PAGE: open https://reelsbuddy.co.in/blog/top-video-production-company-kochi-2026 and let it load fully. Does it rank companies? Who is first? Are ReelsBuddy or Marketlube in it, and at what position? Does it link marketlube.in, and with what link text? Take a screenshot of the list.

9. LIST SITES (read only, no forms): (a) seoanalyst.in's Kozhikode agency list: how does an agency get onto the regular list (not "Featured"), and is it free? (b) ind.5bestincity.com's Kozhikode digital marketing page: how are agencies added, and is it paid? (c) agencynetwork.org: does it take a free Kozhikode listing?

10. OPTIONAL: in Google's Partners directory (google.com/partners), is SpiderWorks Technologies listed as a Partner or Premier Partner?

REPORT BACK: every number in step order with the date each tool shows, the CSV file names, what you couldn't do and why. End with a section titled "PROMPT FOR CLAUDE CODE".
```

Critic: step 3d is new. Bing has indexed 2 of our URLs although IndexNow sent all 113 on 2 Oct, and every DuckDuckGo target in section 5.4 (5 top-20 places by 1 Nov) rests on Bing's index: we appear in 1 of the 80 searches "mostly because Bing has indexed only 2 of our pages" (audit claim 14). Bing's own Submit URLs tool is the manual route the report's step 1 names ("Submit the same URLs in Bing Webmaster Tools"); one pass of 20 main pages isn't the bulk IndexNow resubmission the offsite sweep rules out. Check-up 3 (9 Oct) reads Bing's Site Scan and indexed count but submits nothing, so 3d repeats nothing.

**CW3. Signed-out Google run of the 80 searches, before 25 Oct** (decisions SW7 and SW9; offsite OS4). Repeat around 25 Nov unless the tracker (D41) is running by then.

```text
You are working in Althameem's Chrome for Marketlube (https://marketlube.in), a growth partner in Calicut (Kozhikode), Kerala. Job: record where marketlube.in and spiderworks.in rank on Google India for 80 searches, signed out, so we have a baseline that isn't personalised.

HOW
- Use a Chrome window where no Google account is signed in: an Incognito window where you're allowed to run, or a second Chrome profile with no Google sign-in. Go to https://www.google.co.in/ and don't sign in. If neither is possible, run signed in and say so at the top of your report, because the positions are then personalised.
- Type each search exactly as written. About one search a minute, at most 15 searches in a sitting, then a break of at least 2 hours. Spread the work over 2 to 3 days and finish before 25 Oct. If Google shows a CAPTCHA or "unusual traffic", stop the sitting, note where you stopped, and resume the next day.
- For every search read page 1 (the top 10 organic results; ignore ads). For batch A also read page 2.
- Record for every search: date and time; whether a map pack showed and whether Marketlube is in it; marketlube.in's position and URL (or "not in top 10" / "not in top 20"); spiderworks.in's position and URL (any page of that site); the first directory in the top 10 (Sortlist, TechBehemoths, GoodFirms, Justdial, Clutch, DesignRush, TopDevelopers or another) and its position; and any "top" or "best" list article in the top 10, with its site and position.
- Never click phone, email or WhatsApp links, and don't open results unless you need to read a URL.

THE SEARCHES
A (pages 1 and 2; two sittings): 1 digital marketing agency in kerala · 2 best digital marketing agency in kerala · 3 digital marketing agency in calicut · 5 digital marketing company in kerala · 6 seo company in kerala · 7 seo expert in kerala · 12 web design company in kerala · 13 website development company in kerala · 14 web design company in calicut · 16 packaging design company in kerala · 17 packaging design kerala · 23 video production company in kerala · 24 video production company in calicut · 28 saas explainer video company · 50 education marketing agency in kerala
B: 4 digital marketing agency in kochi · 8 social media marketing agency in kerala · 9 performance marketing agency in kerala · 10 meta ads agency in kerala · 11 branding agency in kerala · 15 ecommerce website development company in kerala · 18 product packaging design · 19 label design · 20 product label design · 21 packaging design cost in india · 22 fssai packaging regulations · 34 crm development company in kerala · 39 custom software development company in kerala · 42 digital marketing consultant in kerala · 43 business consultant in kerala
C: 25 ai video production company · 26 ai video agency · 27 saas explainer video · 29 product explainer video · 30 motion graphics video company · 31 ai automation agency · 32 ai automation company in kerala · 33 ai workflow automation agency · 35 custom crm development · 36 ai crm · 37 erp software company in kerala · 38 ai erp · 40 mobile app development company in kerala · 41 marketing consultant in kerala · 44 ai consultant in kerala
D: 45 education marketing agency · 46 digital marketing for educational institutions · 47 digital marketing for schools · 48 marketing for colleges · 49 digital marketing for universities · 51 student lead generation · 52 study abroad lead generation · 53 ai video production company in kerala · 54 ai video production company in kochi · 55 ai video production company in calicut · 57 ai video production company in india · 58 explainer video company in kerala · 60 saas explainer video company in india · 61 packaging design company in kochi · 62 packaging design company in calicut
E: 64 web design company in kochi · 66 web design company in kozhikode · 67 website development company in calicut · 68 digital marketing consultant in kochi · 69 digital marketing consultant in calicut · 71 digital marketing agency in kozhikode · 72 seo company in kochi · 73 seo company in calicut · 75 social media marketing agency in calicut · 76 branding agency in calicut
F: 78 video production company in kochi · 80 ai automation company in india · 56 ai video production company in bangalore · 59 explainer video company in bangalore · 63 packaging design company in bangalore · 65 web design company in bangalore · 70 digital marketing agency in bangalore · 74 seo company in bangalore · 77 crm development company in bangalore · 79 video production company in bangalore

REPORT BACK: one row per search in a table. End with a section titled "PROMPT FOR CLAUDE CODE" holding the same table as CSV text with these columns: id, query, date, time_ist, map_pack, marketlube_in_pack, ml_position, ml_url, sw_position, sw_url, first_directory, first_directory_position, first_list_site, first_list_position.
```

**CW4. Keyword Planner: city versions of our main services** (decision SW9; report §3.9's "before any city page beyond these"). Run once, any day before 1 Dec.

```text
You are working in Althameem's signed-in Chrome for Marketlube. Job: Google Keyword Planner volumes for the Calicut, Kozhikode, Kochi and Malappuram versions of our main services, with the same settings as the 7 Oct run (docs/prompts/cowork-keyword-planner-2026-10-07.md): Tools > Planning > Keyword Planner > "Get search volume and forecasts"; English; Google search only, no search partners; the last 12 months available.

RULES: no campaigns, no payments, no billing changes; don't save a plan.

1. Paste the list below, location India. Download Historical metrics (.csv) and give the file name.
2. Same list, location Kerala (the state). Download and give the file name.
City locations come back as "no data" on this account, so don't run them.

THE LIST
seo company in calicut
seo company in kozhikode
seo company in kochi
seo company in malappuram
branding agency in calicut
branding agency in kozhikode
branding agency in kochi
social media marketing agency in calicut
social media marketing agency in kozhikode
social media marketing agency in kochi
performance marketing agency in calicut
performance marketing agency in kochi
video production company in kozhikode
video production company in kochi
web design company in kozhikode
web design company in kochi
website development company in calicut
packaging design company in calicut
packaging design company in kochi
ecommerce website development company in calicut
crm development company in calicut
crm development company in kochi
software development company in calicut
software development company in kochi
digital marketing agency in kozhikode
digital marketing agency in malappuram
digital marketing company in calicut
digital marketing company in kochi
ai video production company in calicut
mobile app development company in kochi

REPORT BACK: the two file names, and a table: keyword | India | Kerala | competition | top of page bid low (₹) | top of page bid high (₹) | merged into (if Planner merged it with a close variant). End with a section titled "PROMPT FOR CLAUDE CODE" listing every keyword with a measurable Kerala range.
```

**CW5. The daily indexing queue** (TASKS N3; offsite §3.1). About 10 a day, after check-up 3's ten.

```text
Each day in Search Console: URL Inspection, then Request indexing, about 10 URLs a day, in this order. Skip any URL that URL Inspection already shows as indexed, or that was requested in the last 7 days. Stop when the daily limit is reached.

ON A RELEASE DAY, THAT RELEASE'S URLS GO FIRST:
- Push 21: /case-studies/drillshore-academy, /case-studies/zealous-learning, /work/drillshore-academy-reels, /case-studies, /work, /blog/education-marketing-case-studies
- Push 22: /people/althameem-ali, /people/fidal-p, /business-consultation, /about, then each consultant post on its publish day
- Push 23: /industries/education/study-abroad-consultancies, /industries/education, then the five new education posts
- Push 24a: /services/web-development, /digital-marketing-agency-kerala, /web-design-company-calicut, /services/seo, /services/branding, /services/performance-marketing, /industries/retail-ecommerce
- Push 24b: the service pages Claude Code lists that day, then /services/video-production and /services/social-media-marketing

THEN THE QUEUE:
1. Main pages: /services/seo, /services/social-media-marketing, /services/performance-marketing, /services/branding, /services/video-production, /services/ecommerce-development, /services/ui-ux-design, /services/it-support, /digital-marketing-agency-dubai, /digital-marketing-agency-gcc
2. Proof pages: /case-studies/xale, /case-studies/vona-school-of-design, /case-studies/skymark-education, /case-studies/luxart-builders, /case-studies/bosq, /case-studies/big-deals-realtors, /case-studies/hiline-developers, /case-studies/diyes, /case-studies/yesjay, /case-studies/tasheel-moral-academy, /case-studies/willmount, /case-studies/zajel, /case-studies/reelsbuddy, /ai-videos
3. Industries: /industries/real-estate, /industries/construction-interiors, /industries/retail-ecommerce, /industries/restaurants-cafes, /industries/hotels-tourism, /industries/fmcg-food-brands, /industries/automotive
4. Posts: /blog/product-label-design first, then the education posts digital-marketing-for-educational-institutions and digital-marketing-for-schools (once public), /blog/saas-explainer-video-examples, digital-marketing-for-colleges (once public), /blog/packaging-design-cost-india, /blog/fssai-packaging-regulations, /blog/coaching-centre-marketing-strategy, /blog/website-maintenance-cost-india, then the other posts, newest first
5. /work pages and blog category pages last

BING: on release days, run Bing's URL Inspection on that release's URLs only (IndexNow has already sent them). Never resubmit unchanged URLs in bulk.

REPORT each day: the URLs requested, any that already showed as indexed, and where you stopped.
```

**CW6. Additions to the Monday routine** (TASKS N18, from 12 Oct):
- The share of posts at least 14 days old that are indexed (report step 9: it should rise week on week; two flat weeks mean posting drops to 2 or 3 a week).
- CW2 step 1d's rows for three pages each week: the Calicut web page, the video pillar and the Kerala page.
- Bing's indexed URL count.
- Monthly, Mon 2 Nov first: the scorecard inputs and the ten AI prompts (`docs/research/ai-prompts.md`; month 1 is the first recorded).

### 3.2 Founder only

| ID | What | Why only you | When | TASKS |
|---|---|---|---|---|
| FO1 | Say go on directories, then sign up or sign in on TechBehemoths, Sortlist, GoodFirms, DesignRush and Clutch (hello@marketlube.in), so Cowork can run CW1 | Cowork can't create accounts or accept terms. On Bing, directories and lists hold 4 to 6 of the top 10 for our Kerala head terms, and profiles count toward the scorecard's 15 by 1 Nov | this week | D4, G5 |
| FO2 | Phone codes for the Justdial and magicpin claims; sign-ins for Bing Places and Apple Business once the new main phone shows on Maps | the codes go to your phone. Justdial is the directory seen most in our Calicut top 10s (4 searches), and it may hold a listing under a wrong name (citations C05) | after FO1 | G13 |
| FO3 | Tell us which of the Kochi candidates are really in Kochi: Defzen Projects, Shine On Cleaning, Clarix Education, Willmount, Drillshore Academy; and whether Aluva counts (Yesjay) | only you know. The Kochi page (1K to 10K a month in Kerala) indexes by itself at 3 confirmed clients, and its copy is fixed in 24a | this week | D25, D51j (SW2) |
| FO4 | Buy the rank tracker, set to Kozhikode (about ₹4,000 to ₹11,000 a month) | it needs your card. Nothing records our positions over time, and Google stopped Cowork after 19 searches on 7 Oct and at 39 results on 8 Oct | now | D41 (SW7) |
| FO5 | Send the client list with WhatsApp contacts (kept out of the repo); neutral review asks from 17 to 20 Oct, 2 to 3 a week; reply to every review within 2 working days. The Healthy Sugar Company is not asked: you're a partner in it | client relationships are yours; a review from a business you part-own is a conflict of interest | from 17 Oct | G10 (SW17) |
| FO6 | Footer credits: Yesjay first (point its "Marketlube" credit at https://marketlube.in/ instead of Instagram), then Clarix, DiYES and Furnixr; ZAJEL with consent ask 12 once its site is fixed (O1). Brand name only; nofollow is fine | client relationships; PRACTICES §7 | from this week | G20 |
| FO7 | Settle the own-brand wording (D23) and forward 24a-14's fix lists to the ReelsBuddy and Xale teams. If CW2 shows ReelsBuddy's Kochi post ranks companies with ReelsBuddy first, ask its team to make it a disclosed, unranked guide or take it down | those sites are run by other teams; a list on our own brand that ranks us first breaks PRACTICES §12 | this week; the Kochi post after CW2 | D23, O3, O4 |
| FO8 | Send 24a-14's factual note to IIDE's editor now (its Calicut list is #2 on Bing for our home page's search); askDaman and Brandveda from November; journalist requests (2 to 4 a week) from November | outreach goes out in your name. The ranking lists give mentions, not links | IIDE now (Critic: "now" means the day 24a-14 writes the note, about 10 Oct; it can be drafted earlier if you want it sooner); the rest from November | G22 |
| FO9 | Confirm the registered legal name: the domain's registry record names the registrant "PRIMARKETLUBE LLP" | directories and invoices ask for it; until then every profile says "Marketlube" | this week | D6 |
| FO10 | Pick the free Business Profile category after CW2's read of the top 3 map results | your account; one free slot under our cap of four extras | after CW2 | D3 |
| FO11 | Photos for both person pages | person searches ("seo expert in kerala", "digital marketing consultant in kerala") are won by personal sites; a real photo is part of PRACTICES §2.6 | before push 22, or soon after | G17, O5 |
| FO12 | Written OK for one client cost-per-lead figure: Drillshore (ask 13) or VONA (ask 1) | the performance page moves from P2 to P1 only with a client-written approval of a cost-per-lead case (SEO-KEYWORDS §1.2) | this month | G11 |
| FO13 | Optional: walk past the HiLITE ground floor and see whether SpiderWorks' Kozhikode office is staffed | only someone in the building can see it. It changes nothing we do (SW11 stays No) | any time | none |

---

## 4. Later, with a trigger

| ID | Action | Trigger (what must happen first) | Earliest | TASKS |
|---|---|---|---|---|
| L1 | Build `/video-production-company-calicut` from report §3.3's checklist, retitle the pillar to Kerala in the same release, and point tracker rows K16 and K17 at the new page | On 1 Dec, both of these hold: (a) `/web-design-company-calicut` is indexed and in Google's top 10 for "web design company in calicut" (rank log, signed out); (b) `/services/video-production` is indexed and its **own** Search Console row (Page filter plus Query regex calicut\|kozhikode, last 28 days) shows the Calicut phrase outside the top 10 with at least 20 impressions. Also the one-at-a-time rule: the Calicut web page has 28 days of indexed data. Under 20 impressions: re-read on 31 Dec. Otherwise the pillar keeps the phrase | 1 Dec | D48 (SW1) |
| L2 | The Kochi page: request indexing, add a meta proof point naming a confirmed Kochi client, make tracker row K110 live; it returns to the footer and lists by itself (24b-2). A1 and A2 may then add a Kochi line | 3 Kochi clients confirmed (FO3). The page is already built, so the one-at-a-time rule for building new pages doesn't hold it back (report step 3 and decision 2) | on your answer | D25, D51j |
| L3 | Calicut social media and Calicut performance marketing pages, one at a time, each showing that service's own work for each client | The pillar still outside the top 10 for its Calicut phrase after 6 months (early April 2027); or brought forward on 1 Dec only if L1's condition (a) holds and the previous city page has 28 days of indexed data | 1 Dec review | D48 (SW6) |
| L4 | Count brand studies (Damascas, Ynad Mount Resort, Clarix) toward a Calicut branding gate in `gates.ts`, then build the page | SW3 yes, and its turn under the one-at-a-time rule | after L1 to L3 | D25 (SW3) |
| L5 | A Calicut SEO page | 3 client SEO case studies (Clarix is 1; Xale and ReelsBuddy are ours and never count) | not before 2027 | |
| L6 | Question headings on the packaging, video and IT support pages (24b-1's field) | After 1 Nov, with each page's own Search Console row read first; skip any page in the top 10 for its phrase; log each in SEO-KEYWORDS (PRACTICES §10) | 2 Nov | |
| L7 | The weekly proof pass on six main pages (report step 4; SW5): a section per format with our own example where a case study or /work page publishes it; 2 to 4 more buyer FAQs (8 to 12 in all, markup only on informational answers); a timeline answer where missing. Order: SEO, web, Kerala page, performance, social, branding. Critic: this is the report's step 4, its main proof work, and execution is approved, so it gets dates and a pass mark, not only a rhythm. Dates: SEO 19 Oct, web 26 Oct, Kerala page 2 Nov, performance 9 Nov, social 16 Nov, branding 23 Nov (Mondays, one build each). Pass mark per page: every deliverable that a published case study or /work page shows carries one "Example:" line linking that page with its label (deliverables use `Step.link`), and the rest stay plain; 8 to 12 FAQs, FAQPage only on informational answers; a timeline answer; title, H1 and URL unchanged; a register line for any figure new on the page; the copy sweep and seo-lint pass. Price: the SEO, web, social and branding pages already print planning ranges in their cost FAQs, and the performance and Kerala pages a media-spend floor (FOUNDER-CHECKLIST R16-20 asks you to confirm them), so nothing new until D37. After the six, N15's ad-film section (Kerala) on the video page | 24b shipped. A price range waits for D37; client quotes wait for consented quotes (G12) | one page a week from 19 Oct | N15, D37, G12 |
| L8 | Watch pages for the films, 5 Xale films first, each with its own description (300+ words or noindex), captions as transcripts; the rest once those are indexed. Label the AI voice-over first (D30) | November (report §3.1), and SW8 yes | Nov | D50, D30 (SW8) |
| L9 | Each directory profile in `sameAs` in `siteGraph()` (`src/lib/seo.ts`) | the profile is live and complete, with our one name, address and phone | after CW1 | N16 (offsite OS10) |
| L10 | The Maps `cid` URL in `sameAs` and `hasMap` instead of the short link | CW2 step 5 confirms it opens our profile | after CW2 | N16 |
| L11 | Our own brands in our markup (ReelsBuddy as `brand` or `subOrganization` only if Marketlube owns it; Xale only through the founders' Person nodes) | D23 answered | after FO7 | D23 (offsite OS11) |
| L12 | A dated "4.8 from 70 Google reviews" line on `/contact` and the home proof row, as text, linking the profile, updated monthly | SW18 yes | on your yes | G12 (offsite OS15) |
| L13 | ReelsBuddy's "Top Video Production Company in Kochi" post (#6 on Bing for "video production company in kochi"): unranked and disclosed, or taken down | CW2 step 8 shows it ranks ReelsBuddy or Marketlube first, or links us with keyword text | after CW2 | O4 (posts §F17) |
| L14 | B4, the web design companies guide (the last pilot slot) | Settle whether it includes Marketlube (default: B5's rule, included with the disclosure, alphabetical, unranked) and re-run its searches on the publish day | about 10 Dec | N20 (posts §G2) |
| L15 | A third buying guide, in this order: SEO companies in Kerala, CRM development companies in Kerala, social media agencies in Kerala and Calicut, digital marketing agencies in Calicut; each with a watch row first | B5's 90-day data | 5 Jan 2027 | (posts §G3) |
| L16 | A1 and A2: Kochi lines | the Kochi page is indexed (L2) | after L2 | (posts §F5) |
| L17 | B2, the relaunch log, with the study's indexing figures and November's; then one sentence and a link in A11 | month-1 data | 12 Nov | N20 (posts §F16) |
| L18 | Vary the look-alike headings of B14 and A6, C1 and C7, A3 and W1 | each post's next refresh | rolling | (posts §F19) |
| L19 | Signed-out Google run 2 (CW3 again); retire the DuckDuckGo script | about 25 Nov unless the tracker runs; retire once D41 runs | 25 Nov | D41 |
| L20 | Galleries (Awwwards, CSS Design Awards; the free ones) | 8 or more project pages indexed; fees logged as sponsored before paying | when indexed | D49 |
| L21 | Earned links: journalist requests; the Kerala business website index (sample in November, measured in December) | November | Nov | G22, N22 |
| L22 | A Malappuram page | 3 Malappuram-district clients (Skymark is 1) | when true | D26p |
| L23 | Counter-move: answer a new SpiderWorks page that matches one of ours within 30 days, with a named case study and local links, not more copy | the monthly competitor watch shows one | monthly | PRACTICES §11 |
| L24 | Web pillar title, if you said "keep" to SW12: re-read K10 and the page's own row | 1 Dec | 1 Dec | D48 |
| L25 | SpiderWorks' Calicut SEO result points at a URL that answered HTTP 500 on 8 Oct (audit, missed item 6): watch tracker rows K26 and K27 in the rank log; no action | the rank log | monthly | |
| L26 | A price range on the AI video page | D37 and D33b | on your answer | D37, D33b |

---

## 5. Measurement

### 5.1 Tracker rows (applied in 24b-12)
New rows start at **K110**: push 22 uses K63 to K82 and push 23 K83 to K109 (audit claim 20's correction to the report's K109). Confirm the next free ID on the day. Positions for SpiderWorks are DuckDuckGo India, 8 Oct.

```csv
K110,digital marketing agency in kochi,kochi,P2,/digital-marketing-agency-kochi,"Kozhikode, Kerala, India",mobile,,,https://www.spiderworks.in/,,,,"Planner 7 Oct: 1K to 10K a month in Kerala, the biggest city phrase measured. Noindex until 3 Kochi clients are confirmed (D25; candidates Defzen, Shine On, Clarix, Willmount, Drillshore D51j). SpiderWorks #8 with its home page"
K111,digital marketing company in kerala,kerala,P2,/digital-marketing-agency-kerala,"Kozhikode, Kerala, India",mobile,,,https://www.spiderworks.in/,,,,"Planner: 1K to 10K India and Kerala. In the page body once from push 24a. SpiderWorks #4 with its home page. Google not checked yet (CW3)"
K112,seo expert in kerala,person,P2,/people/althameem-ali,"Kozhikode, Kerala, India",mobile,,,https://www.spiderworks.in/seo-services,,,,"Planner: 1K to 10K in Kerala; K29 tracks the best wording. The title has carried SEO Expert with linked dated proof since 2 Oct (rankingProof). All 10 DuckDuckGo results on 8 Oct were individuals' or freelancers' sites; SpiderWorks #18. Not in Google's top 50 (Cowork, 8 Oct)"
K113,website development company in kerala,kerala,P2,/services/web-development,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 100 to 1K India and Kerala. In the H1 kicker and the meta. SpiderWorks not in the DuckDuckGo top 20"
K114,web design company in kochi,kochi,P3,/services/web-development,"Kozhikode, Kerala, India",mobile,,,https://www.spiderworks.in/web-design,,,,"Watch only: no Kochi web page until 3 Kochi web clients. SpiderWorks #6 (its list) at 13:51; #4 /web-design and #7 the list at 15:44"
K115,packaging design company in calicut,calicut,P1,/services/packaging-design,"Kozhikode, Kerala, India",mobile,,,,,,,"Google #19 (Cowork 7 and 8 Oct, signed in, typed without 'in'). SpiderWorks not in the top 20; TechBehemoths' Calicut packaging list #1 on DuckDuckGo"
K116,product label design,national,P2,/blog/product-label-design,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 1K to 10K India, 100 to 1K Kerala. Not in Google's top 50 (Cowork, 8 Oct). SpiderWorks has no page"
K117,ai video production company,national,P2,/services/ai-video-production,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 100 to 1K India, 10 to 100 Kerala. A search with no place: SpiderWorks is in 0 of 22 such top 20s"
K118,ai automation agency,national,P3,/services/ai-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"Watch row. Planner: 1K to 10K India, 10 to 100 Kerala. A national head term (SEO-KEYWORDS 3). SpiderWorks not in the top 20"
K119,custom crm development,national,P3,/services/crm-development,"Kozhikode, Kerala, India",mobile,,,,,,,"Watch row. Planner: 100 to 1K India. The page's primary is custom crm development kerala. SpiderWorks not in the top 20"
K120,performance marketing agency in calicut,calicut,P3,/services/performance-marketing,"Kozhikode, Kerala, India",mobile,,,https://www.spiderworks.in/kozhikode/performance-marketing-service,,,,"Calicut page gate met: 7 local case studies after push 21. The pillar keeps the phrase; 6-month rule, reviewed 1 Dec (D48)"
K121,ai video production company in calicut,calicut,P3,/services/ai-video-production,"Kozhikode, Kerala, India",mobile,,,https://www.spiderworks.in/kozhikode/ai-video-production,,,,"SpiderWorks #1 with a page that shows no video. No Calicut AI video page: only ZAJEL (Dubai) lists AI video among our case studies"
K122,ai video production company in bangalore,competitor-watch,P3,,"Bengaluru, Karnataka, India",mobile,,,https://www.spiderworks.in/bangalore/ai-video-production,,,,"The founder's example (8 Oct). Watch only: no Bangalore office and one client with an office there (Bosq), so no page (PRACTICES 1.2 and 12). SpiderWorks #2"
K123,label design,national,P2,/blog/product-label-design,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 1K to 10K India, 100 to 1K Kerala. Bing's top 10 are design tools and galleries; W2 is our format"
K124,packaging design cost in india,cost,P2,/blog/packaging-design-cost-india,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 10 to 100 India and Kerala"
K125,fssai packaging regulations,post,P2,/blog/fssai-packaging-regulations,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 10 to 100 India and Kerala. W3 owns the combined name; watch C21 and W5"
K126,best digital marketing agencies in kerala,post,P2,/blog/digital-marketing-agencies-kerala,"Kozhikode, Kerala, India",mobile,,,,,,,"B5's list query (plural). SEO-BLOG-PLAN F's six-month merge rule needs this row. Quarterly re-check by 4 Jan 2027"
K127,best digital marketing agency in kerala,kerala,P2,/digital-marketing-agency-kerala,"Kozhikode, Kerala, India",mobile,,,https://www.spiderworks.in/,,,,"Planner: 1K to 10K India and Kerala. Singular, so the money page (KEYWORDS 0 rule 1); answered by the page's neutral choosing FAQ. Half of DuckDuckGo's first page is list articles: record which of our URLs shows (posts W1). SpiderWorks #12"
K128,saas explainer video examples,post,P2,/blog/saas-explainer-video-examples,"Kozhikode, Kerala, India",mobile,,,,,,,"Not measured (the head 'saas explainer video' is 100 to 1K India). Six of DuckDuckGo's top 10 for the head are example lists"
K129,packaging design kerala,kerala,P1,/services/packaging-design,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner: 10 to 100 India and Kerala. Search Console query average 27 (7 Oct; no page named). Day-30 target: top 10"
B12,drillshore academy case study,client-brand,P2,/case-studies/drillshore-academy,"Kozhikode, Kerala, India",mobile,,,,,,,"Push 21 left B12 for this row. The bare brand belongs to Drillshore's own site; watch which URL shows for 'drillshore academy'"
```

**Corrections to existing rows** (notes only):
- K06 to K09: drop "Page not built (gated on #5)"; `/web-design-company-calicut` went live on 7 Oct. Critic: only K06 carries that phrase; all four also say "interim owner /services/web-development", which is stale for the same reason, so drop it too.
- K29: drop "'SEO Expert' title only once ranking proof is linked"; met since 2 Oct (audit claim 18).
- K21: the SpiderWorks page that ranks is `/ai-video-production-service` (#2), not `/kozhikode/ai-video-production`.
- K25: add their self-ranked list `/blog/top-crm-development-companies` (#1) beside `/crm-development` (#3).
- K10, K11: their only page in the top 20 is the list `/blog/web-design-agencies-in-kochi-kerala` (#17). K11's wording ("best web design agency") wasn't one of the 80: a note, not a position.
- K02 to K04: for "in calicut" SpiderWorks' page was `/company/contact-us` (#19). K04's wording wasn't one of the 80: a note only.
- K16, K17: `our_url` changes only if L1 builds the Calicut video page.
- K26, K27: SpiderWorks' ranking URL `/Kozhikode/seo-agency` answered HTTP 500 on 8 Oct (19:05).
- K34, K35: SpiderWorks not in the DuckDuckGo top 20; keep the URLs for the Google check.
- K46: its results are example lists; record V1 if V1 shows (posts §W4). Critic: its note also dates V1 "(11 Nov 2026)"; V1 went live on 7 Oct (front matter, and HTTP 200 at 21:10 on 8 Oct), so correct the date.

### 5.2 The rank log (new file, 24a-14)
`docs/launch/rank-log.csv`, one row per reading, never overwritten. Columns: `date, time_ist, source, engine, location, query, tracker_row, our_url, our_position, spiderworks_url, spiderworks_position, note`. Sources: Cowork signed in, Cowork signed out, DuckDuckGo, tracker, Search Console.

Backfill:
- Cowork 7 Oct (signed in): "packaging design company in kerala" #6; "packaging design company calicut" #19; "packaging design agency kerala" #45; the "not in the top 50" searches as one note.
- Cowork 8 Oct (signed in): "education marketing agency kerala" #1; packaging #6 and #19; the seven "not in the top 50" searches; "ai video production company kerala" not in the first 39.
- DuckDuckGo 8 Oct: our home page #4 for "digital marketing agency in calicut" at 13:51, out of the top 20 at 14:25, out of the top 10 at 19:01; SpiderWorks' 28 appearances from `spiderworks/recovery/serp-combined/`.
- Search Console query averages, each noted "query average, no page named" (audit claim 15): "packaging design kerala" 27; "video production company in calicut" 19.5; "video production company in kerala" 33.
- **Not checked yet** (report §3.11's five "outside the top 50 (group)" rows, which Cowork never ran): "digital marketing company in kerala", "seo company in kerala", "video production company in kerala", "custom crm development", "ai automation agency". CW3 measures all five.

### 5.3 Search Console, Bing and site checks, by date

| When | Who | Check | Pass mark |
|---|---|---|---|
| Fri 9 Oct | Cowork | check-up 3 as written (G23) | |
| within 48 hours of each release (21, 22, 23, 24a, 24b) | Cowork (CW5) | URL Inspection and an indexing request for the release's URLs | each indexed within 14 days, or back in the queue |
| every Monday from 12 Oct | Cowork (N18 and CW6) | Pages: indexed of known; the share of posts at least 14 days old that are indexed; CW2's rows for the Calicut web page, the video pillar and the Kerala page; Bing's indexed count; new reviews | the indexed share rises week on week; two flat weeks mean 2 to 3 posts a week (report step 9) |
| 12 to 14 Oct | Cowork (CW2) | check-up 4: links, crawl stats, noindex list, rich results, the page-and-query baselines | the noindex list holds only the 9 held-out pages |
| Thu 22 Oct | Claude Code | re-run `summarise.py` and `post_targets.py` on the live site (Critic: after `fetch_live.sh`, with "indexed" taken from Cowork's newest Search Console export) | Calicut web page: ≥ 6 body links in, ≥ 3 from indexed pages, ≥ 3 posts early; social page: ≥ 3 posts early; every main service page: ≥ 5 linking pages (report step 5) |
| Critic, added: Mon 19 Oct, then every Monday to 23 Nov | Claude Code | L7's page of the week | that page meets L7's pass mark |
| Critic, added: 12 to 14 Oct, then 2 Nov | Cowork (CW2 step 3d), then the scorecard | Bing: the 20 submitted URLs, indexed or not | 50 URLs in Bing by 1 Nov (section 5.4); if Bing still shows fewer than 10 on 2 Nov, say so in the scorecard and ask Bing's URL Inspection for the reason on five of them |
| by Sun 25 Oct | Cowork (CW3) | signed-out run 1 of the 80 searches | rank log filled for all 80, the five "not checked" rows included |
| Mon 2 Nov (day 30) | Cowork and Claude Code | the monthly scorecard; AI prompts month 1 | see 5.4 |
| about Thu 5 Nov | Claude Code | push 23's day 28 (the hub's title, the study abroad page); 24a's first 28 days on the web pillar and the Kerala page | the Kerala page holds its position band (average 7.1 at the start) |
| Thu 12 Nov | Claude Code | B2, the relaunch log (L17) | |
| about Wed 25 Nov | Cowork | signed-out run 2 (unless the tracker runs) | |
| Tue 1 Dec (day 60) | you and Claude Code | D48 with L1 to L3's rules; re-base report §3.11's targets on the rank log; posts §W1 to §W6 watch rules; SW12 if you kept the old title (L24) | decisions written into TASKS |
| Thu 31 Dec (day 90) | all | the day-90 targets | see 5.4 |
| Mon 4 Jan 2027 | Claude Code | B5's quarterly re-check; the buying-guide pilot's 90-day read (L15) | |
| about 8 to 10 Jan 2027 | Claude Code | the study abroad page's day 90 (push 23's rule) | |
| first Monday of each month | Claude Code | the DuckDuckGo 80-search run (5 to 8 seconds apart, stop at HTTP 202) and the competitor watch | baseline: SpiderWorks 28 of 80 in the top 20; us 1 |

### 5.4 Targets (report §5.4, updated by the audit and the off-site sweep)

| Measure | Today (8 Oct) | 1 Nov (day 30) | 31 Dec (day 90) | 31 Mar 2027 (day 180) |
|---|---|---|---|---|
| Submitted URLs indexed in Google | 34 of 118 known (29%, data of 4 Oct) | 80% (at risk: known issue K12) | 95% | 95% |
| URLs indexed in Bing | 2 | 50 | 120 | every submitted URL |
| Our top-20 places in the 80 searches (DuckDuckGo) | 1 at 13:51 (0 by 14:25) | 5 | 15 | 25 |
| Our places in Google's top 20, signed out (CW3) | not measured | baseline by 25 Oct | re-based on 1 Dec | |
| Calicut P1 searches in Google's top 10 | 0 | | 1 to 3 | 3 to 6 |
| Kerala queries in Google's top 10 | 1 signed in (packaging #6), 2 if education #1 counts | | 0 to 1, re-based on 1 Dec | 2 to 4 |
| Google reviews | 70 at 4.8 | asks started (17 to 20 Oct) | 78 | 88 to 90 |
| Clutch reviews | 0 | asks sent | 3 by 30 Nov (moved from 31 Oct), 5 by 31 Dec | 8 |
| Directory profiles and listings live, matching | 0 of 15 | 15 (only if FO1 and FO2 happen this month) | 25 | 30 |
| Editorial followed referring domains | 0 | 3 (expect red: the lists that rank link nobody) | 8 | 15 |
| Organic leads a month | baseline | baseline | 3 to 8 | 10 to 20 |
| Calicut web page: pages linking it from body copy | 1 | ≥ 6 by 22 Oct | | |
| Main service pages linked early by ≥ 3 posts | social 1, video 3, SaaS 1, AI video 1, UI/UX 0 | social ≥ 3 by 22 Oct | the rest by 31 Dec | |

---

## 6. Decisions for you (the default runs until you answer)

**Answer first:** SW2 (the Kochi clients), plus the existing D4 (directories: go and sign in) and D41 (the rank tracker). The rest run on their defaults.

**The report's decisions, updated by the audit**

| ID | Question | Default | What changed since the report | TASKS |
|---|---|---|---|---|
| SW1 | Show the Calicut and Malabar clients' video work on the video pillar now, and decide a separate Calicut video page on 1 Dec? | **Yes**: the section ships in 24b-7; the page is decided by L1's rule | 7 clients now, not 6 (Zealous, shown as muted cuts). The "19.5 on Google" was a site-wide query average with no page named, so the 1 Dec rule reads the pillar's own Search Console row | D48 |
| SW2 | Which Kochi clients do you confirm: Defzen Projects, Shine On Cleaning, Clarix Education, Willmount, Drillshore Academy? Does Aluva count as Kochi (Yesjay)? | **Confirm the ones you know**; HSC never counted (24a takes it off the Kochi list; elsewhere it carries the disclosure, 24b-6; Critic: 24b-3's flag takes it off, since the list is computed and the flag needs a type change); Yesjay only if Aluva counts (it then needs a /work row). The place lists come out in 24a whatever you answer | Drillshore is a fifth candidate (D51j). Two more place lists were found, one offering neighbourhood landing pages | D25, D51j |
| SW3 | Count published brand studies (Damascas, Ynad Mount Resort, Clarix) toward the Calicut branding gate? | **Yes**, coded when that page's turn comes (L4), not now | none | D25 |
| SW4 | Never count our own ventures (Xale, ReelsBuddy), or HSC, toward a city or Kochi gate, enforced in code? | **Yes**, in 24b-3 | the code already marks Xale and ReelsBuddy as `kind: "Product"`, so the change is small | |
| SW5 | Let the six main service pages pass §3's 1,400 words when every added section is proof, with no word target? | **Yes** | none | |
| SW6 | Keep the 6-month rule for Calicut social media and performance pages, bringing them forward on 1 Dec only if the Calicut web page shows a split works? | **Yes**, reviewed on 1 Dec (L3) | 7 local case studies each after push 21 | D48 |
| SW7 | Buy the rank tracker (about ₹4,000 to ₹11,000 a month, set to Kozhikode)? | **Yes** (FO4) | none | D41 |
| SW8 | Watch pages for the AI and Xale films? | **Yes, from November**, 5 Xale films first (L8) | none | D50 |
| SW9 | Cowork: the 80 searches on google.co.in signed out, Keyword Planner for the city versions of our services, and SpiderWorks' Partner status? | **Yes**, as CW3, CW4 and CW2 step 10. Check-up 3 stays as written | check-up 3 was already written without them | |
| SW10 | Copy the DuckDuckGo scripts and the 80 searches into the repo for a monthly run? | **Yes** (24a-14), 5 to 8 seconds apart and stopping at the first HTTP 202 | the audit's 8th request was refused with HTTP 202, so a run can take longer than 20 minutes | |
| SW11 | Report SpiderWorks' own-site link lists to Google? | **No** | the one "exact link text works" example was a different URL (audit claim 10), so the network's effect stays unclear | |

**New decisions**

| ID | Question | Default | Why | TASKS |
|---|---|---|---|---|
| SW12 | Retitle the web page "Web Design Company in Kerala \| Marketlube", with the H1 "Web design and website development company in Kerala"? It reverses the 7 Oct title | **Yes**, in 24a-5, logged in SEO-KEYWORDS. Say "keep" to stop it (then L24 re-reads it on 1 Dec). Critic: the yes holds only if the page's own Search Console row still shows no ranking on the build day (24a-5's first step); if it has started to rank for the 7 Oct wording, the default becomes "keep" until 1 Dec. Either way the intro stops saying "web design company in Calicut" | Keyword Planner (7 Oct evening) puts "web design company in kerala" at 1K to 10K a month in Kerala, against 100 to 1K for "website development company in kerala"; the 7 Oct title came from India-wide Google Trends. The page isn't indexed, so nothing ranks to break, and the H1 and meta keep the other phrase. The audit urged caution (PRACTICES §10 and the 7 Oct choice argue for waiting for data), but an unindexed page gives no data to wait for | |
| SW13 | Take pages held out of Google (Kochi, Qatar, Riyadh, four industries, app development) off site-wide lists, until each passes its gate? | **Yes**, in 24b-2. Say "keep" to leave them and drop the report's "never list a held-out page" rule | the footer already treats industries and city pages this way; market pages are the odd one out, and today the footer links three noindex pages from every page | |
| SW14 | Add "custom software development" to the Xale and ReelsBuddy case studies' service lists? | **Yes**, in 24b-9 | both are already shown as that page's proof; the SW4 flag keeps them out of any city gate | |
| SW15 | Which result leads the performance page after push 21? | **Drillshore Academy** (Meta's count), with Zealous in the Calicut proof. Say "Clarix" or "keep VONA" | a count from Meta's own export beats a reported figure; VONA's written OK (ask 1) is still pending. Critic: the meta becomes "Performance marketing agency in Calicut, Kerala: ads tracked to leads, like Drillshore Academy's 5,761 course enquiries on Meta (Meta's count). Talk to us." (155), and it ships with its register line, in 24a only if push 23 has merged | D51a |
| SW16 | Keep "Calicut" in your new title: "AI Consultant & SEO Expert in Kerala: Althameem Ali, Calicut" (60 characters)? | **Yes** (H22-1) | it keeps "seo expert calicut" (P1) in the title; Fidal's new title keeps Calicut too | T11 |
| SW17 | In review asks, send Google first plus one directory link chosen by the kind of work (web and software: Clutch; packaging and branding: TechBehemoths; marketing and social: Sortlist or GoodFirms; Calicut shops: Justdial), only once that profile is live? | **Yes**, in the reviews kit (24a-14) | choosing by kind of work before any ask goes out keeps us clear of review gating (PRACTICES §6.2) | G10 |
| SW18 | Show "4.8 from 70 Google reviews (date)" as dated text on `/contact` and the home proof row, linking the profile, with no markup, updated each month? | **Now: no line. Recommended: yes** (L12) | our real, checkable rating, against competitors' hidden self-ratings. It's a visible claim about us, so it waits for your yes | G12 |

**Existing decisions this plan leans on:** D4 and G5 (directories), D41 (tracker), D25 and D51j (Kochi), D23 (own brands: ReelsBuddy already credits "A Marketlube Company" in JavaScript only; Xale is Xale Private Limited with three founders, so "A Marketlube product" would be untrue and "Built by the team behind Marketlube" is the line), D3 (category), D6 (legal name), D48 (1 Dec), D50 (watch pages), D37 (prices), D51a (Drillshore's split: the performance meta reads the constant; Critic: through `getCaseStudy("drillshore-academy")`, since the constant isn't exported).

---

## 7. How this maps onto TASKS and the sweeps (so nothing is done twice)

| This plan | Already open in TASKS | What this plan adds |
|---|---|---|
| 24a-1, H23-3 | N10 | A15 and A7's description; "re-read Meta's page first"; Critic: A13 and A1 |
| 24a-2, SW2, FO3, L2 | D25, D51j; SEO-V2 §5.3 #2 | all three place lists, the landing-page offer, HSC, Kochi work first |
| 24a-3, 24a-4, 24a-11, 24a-12, 24b-7, 24b-8 | N15 | the Calicut web page's links, the case-study list for the Kerala page, the client lists after push 21, named posts |
| 24a-12 (F7), 24b-10 (A2) | N8 | nine more case-study links; A2's register row; Critic: N8 itself, re-applied by hand in A11 and A12 (24a-12) and in A5, A7, A8, A16 and A18 (24b-10), so N8 closes with push 24 |
| Critic, added: CW2 step 3d | N3 (Bing) | one Bing URL submission of the 20 main pages |
| Critic, added: 24a-5 (intro) | KEYWORDS §0 rule 2 | the web pillar stops using the Calicut page's exact phrase |
| 24a-14 (1) | N1 | the study's scripts, the sweeps and this plan |
| 24a-14 (6 to 8), 24b-12 | N6 | the 8 Oct findings: ReelsBuddy's credits, Luxart re-checked, Yesjay, new directories, HSC off the ask list |
| CW1, FO1, FO2 | D4, G5, G13 | categories and city per site, Justdial and magicpin, review links, list positions, Drillshore and Zealous in portfolios |
| CW2, CW5 | N3 | the items no check-up has run, the page-and-query baselines |
| CW3, CW4 | report decision 9; D41 | the prompts themselves |
| CW6, 5.3 | N18 | the indexed-share test, three page rows, Bing's count |
| L9, L10 | N16 | the `cid` value 3030747190778933116 |
| L7 | N15, D37, G12 | the order and the weekly rhythm; Critic: dates (19 Oct to 23 Nov) and a pass mark per page; N15's ad-film section after the six |
| L14, L17 | N20 | B4's inclusion rule; B2's indexing figures |
| FO5, SW17 | G10 | HSC out; Drillshore and Zealous in; one directory link per client |
| FO6 | G20 | Yesjay first |
| FO7, 24a-14 (4), L11, L13 | D23, O3, O4 | ReelsBuddy's JavaScript-only credit; Xale's legal status; the Kochi list |
| FO8, L21 | G22, N22 | IIDE first; lists give mentions, not links |
| FO9 | D6 | the registry's "PRIMARKETLUBE LLP" |
| FO12 | G11 | Drillshore's ask 13 as an alternative to VONA's ask 1 |
| N5 (9 Oct, unchanged) | N5 | add `/case-studies/clarix` (the heaviest page after the home page) to the day-7 speed record (offsite OS16) |

Sweep items not taken into push 24, and why: posts §F14 and §F15 (24b-13, if time); posts §F16, §F17, §F19 (L17, L13, L18); pages §7.4 deliverable examples and §7.7 "since 2022" (L7 and 24b-13); offsite OS15 (SW18); offsite OS10 and OS11 (L9 to L11).

---

## 8. Sources and limits

- **Inputs read for this plan:** `spiderworks/report.md` (all 715 lines); `sw-actions/audit.md`, `pages.md`, `posts.md`, `offsite.md` (all); `docs/SEO-PRACTICES.md`, `docs/SEO-KEYWORDS.md`, `docs/CONTENT-AUTHORING.md`, `docs/CONSENT-REGISTER.md`, `docs/TASKS.md`; the Cowork reports of 7 and 8 Oct; the Keyword Planner README; `docs/launch/rank-tracker.csv`; the prompts in `docs/prompts/`; the education spec (`edu-build/spec.md` §0, §1.9 to §1.13, §2.1, §4.4 to §4.9, §5); the TASKS, SEO-KEYWORDS and rank-tracker changes on `release/push-21` and `content/consultant` (`git diff`); `src/content/locations.ts` (Kerala and Kochi entries), `src/lib/gates.ts`, `src/components/layout/Footer.tsx`, the industries content, two cost posts' quick answers, and push 21's case studies (`git show`).
- **Copy facts** were checked against the pages sweep's capture of the live site (173 URLs, 19:22 to 19:24 IST, `sw-actions/sweep1/live/pages.json`). Lengths: `sw-actions/plan-tools/measure.py` and `measure2.py`.
- **Limits.** Every SpiderWorks, directory and list position is Bing's, through DuckDuckGo; Google's are Cowork's signed-in reads of our own site. Pushes 22 and 23 were read from their branches and spec, not built, so line numbers in 24a-1, 24a-2 and 24a-12 can move after those merges: the build quotes text, not lines. Meta's WhatsApp rule wasn't re-read for this plan (24a-1 does it on the day). Dates in sections 2 and 5 are estimates that depend on pushes 22 and 23.
- **Critic's reads (8 Oct, 20:45 to 21:30 IST, read only).** The four sweep files, the audit and the report in full; `git log` and `git diff` of `redesign/midnight` (push 21 merged at 20:43, 64dbce6), `content/consultant` and the push 23 spec (§0, §1.7 to §1.13, §2.1, §4.1, §4.6 to §4.9, §5); `src/components/sections/LocationPage.tsx` (`proofProjects()`, the intro and why-us rendering, the industries filter), `src/content/locations.ts` (Kerala and Kochi), `src/content/types.ts` (`Location`, `Step`, `FAQ`), `src/content/services.ts` (heads, the web entry's intro, cost FAQs), `src/app/services/_components/looks.ts`, `service-meta.ts` and `Included.tsx`, `src/content/case-studies.ts` (`kind`, services lists, Clarix's ranking rows, `DRILLSHORE_ADS`, `ZEALOUS_ADS`), `src/content/projects/real.ts`, `src/content/industries/part-1.ts` and `part-2.ts`, `src/components/home/StatsPresence.tsx`, `src/components/layout/Header.tsx` and `Footer.tsx`, `src/lib/gates.ts`, `scripts/seo-lint.mjs` (push 22) and `scripts/check-dashes.mjs`; `docs/CONSENT-REGISTER.md` (§1, §6, §7, §10), `docs/SEO-PRACTICES.md` (§1 to §4), `docs/SEO-KEYWORDS.md` (§0, §1.1, §1.2), `docs/TASKS.md`, `docs/launch/rank-tracker.csv` and `nap.md`, `docs/prompts/cowork-directories-2026-10-08.md` and `cowork-checkup-3-2026-10-09.md`, `docs/proposals/blog-proof-links.md`; `grep` of all posts for the 72-hour claim; the sweep's page captures (`sweep1/live/pages.json`) for each proposed meta's facts and the held-out links by region. Live reads, curl only: three push 21 and 22 URLs (404 at 20:44) and V1 (200 at 21:10). Every new meta was measured. Nothing was written outside this file.
