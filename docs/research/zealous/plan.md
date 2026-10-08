# Zealous Learning: case study plan (TASKS T15)

**Planner, 8 Oct 2026, 12:30 to 13:00 IST.** Read only: nothing in the repository, `source-media/` or the inspectors' files was changed.

**Nothing was lost.** No earlier Zealous plan existed (no `plan.md` or draft anywhere in the scratchpad), so this is the first. The inspectors' files are exactly as they left them (`media.md` 12:24, `web.md` 12:26, with all their frames, encodes, scripts and captures). My only additions are this file and `plan-work/` (two read-only re-sum scripts, a logo-colour script and two small previews).

**Inputs read:**
- **Zealous:** `media.md` and `web.md` in full, plus `figures-out.txt`. I re-summed the export myself (`plan-work/plan_check.py`, `plan_variants.py`): every figure below matches media.md. The one apparent gap is 594 against 583 offline leads, which is the mixed "ONLINE / OFFLINE ~ AUG 15" campaign. media.md rightly leaves it out.
- **Founder and tasks:** `docs/research/zealous-founder-answers-2026-10-07.md` and `docs/TASKS.md` (T15, D26r).
- **Education research (`edu-segments/`):** `site.md` (revised 8 Oct, 12:26, still being written), `proof.md`, `volumes.md`, `demand.md`, `demand-raw/graded.tsv`, and the headline findings of `serps.md`.
- **Drillshore (`drillshore/`):** `media.md` and `web.md`. Its planner is working in parallel and hasn't written a plan yet.
- **Release-20 worktree:** `case-studies.ts`, `types.ts`, `work-slides.ts`, `industries/part-1.ts`, E1, E6, CONSENT-REGISTER, SEO-PRACTICES, SEO-KEYWORDS, CONTENT-AUTHORING and `rank-tracker.csv`.

**Status:** the founder's OK of 7 Oct, about 20:30 IST: "zealous data, you can publish dont worry about it". That covers the name and every figure, spend included, so the results block is planned as **shipping**. He gave no period (D26r). So every figure carries the dates of what it measures, and the lead story is the September 2026 hook-video test. Zealous's own written OK is not on file, as for every client.

---

## 0. In one minute

- **The page:** `/case-studies/zealous-learning`, title "Zealous Learning case study: reels and Meta ads" (47 characters, 60 with the suffix).
  - It is the first **tuition** proof on marketlube.in.
  - Zealous gives one-to-one tuition for classes 5 to 12, at three centres in Kozhikode district and online for families in Kerala and the Gulf.
  - Parents are the buyer.
- **The story:**
  - We run its marketing, reels, creatives and Meta ads (founder-reported).
  - **The lead is the hook test of 5 Sep 2026.** Three lead campaigns for the centres spent almost the same (₹8,178.63 to ₹8,445.43 each). By 4 Oct they had brought **227, 198 and 38 enquiries, at ₹36.74, ₹42.65 and ₹215.23 each** (Meta's count).
  - The six hook campaigns brought 500 of the 772 student enquiries, for 27.7% of the spend on student lead forms.
  - Kerala parents and Gulf parents are told apart: 124 online enquiries at ₹249.63 against 18 at ₹810.37.
- **"Scaling what worked" is not in the files.** All three first-run hooks kept spending to 4 Oct, the weakest included, and the later runs cost more per enquiry. The page claims no scale-up unless the founder says what changed (FQ5).
- **Reels:**
  - Five muted cuts: 6.60 MB for the page, 1.17 MB on a phone.
  - None reaches a contact card or either of the two stock shots with teenagers, so nothing on the page needs a blur.
  - No whole films in the first build.
  - No reel is labelled Hook 1, 2 or 3 until the founder says which is which (FQ4).
- **Instagram mockup:**
  - The 7 Oct capture (children's tiles and a phone number already blurred) inside a drawn phone, on a 2:1 ground in Zealous's red, with Drillshore's renderer.
  - The two civic leaders on the Grand Opening poster are blurred by default (FQ6).
- **Not ours:** zealouslearning.com. It is linked as "Client's site" and never shown as our work.
- **Keywords:**
  - The page's own keyword is "zealous learning case study", never the bare brand. Zealous's parent-side words are never used in our headings.
  - It is proof for the education hub, E6, E1, A9 and C22, and later for a coaching-and-tuition sub-page once a second such client exists.
  - New owner-side cluster: "how to promote tuition centre" (A) and ten B phrases. Keyword Planner gives "tuition centre marketing" 10 to 100 a month in India and 0 to 10 in Kerala.
- **Build:** after Drillshore (T14) in push 21. About 6.5 hours, no new component, consent rows first.

---

## 1. The case study

### 1.1 Identity (`src/content/case-studies.ts`)

| Field | Proposal | Why |
|---|---|---|
| `slug` | `zealous-learning` | The brand as it names itself, like `vona-school-of-design` |
| `name`, `org` | Zealous Learning | Its wordmark ("zealous Learning") and its Instagram name; its site says "Zealous" |
| `url`, `urlLabel`, `urlTitle` | `https://zealouslearning.com/` · zealouslearning.com · "Client's site" | VONA's pattern: the client's own site, never "Live at", since we didn't build it. The credits link renders followed (`rel="noopener"` only), which points brand searchers and Google at Zealous's own site (§2.4) |
| `kind`, `status` | Client · "Ongoing" | The founder: "we are their marketing, videos, creatives, ads". Nine campaigns were active on 4 Oct 2026. Match T14 if its plan picks another status for the same situation |
| `industry` | `{ label: "Education", slug: "education" }` | Lists it on `/industries/education` automatically |
| `services` | `performance-marketing`, `video-production`, `social-media-marketing` | As VONA. Lists it on those three service pages automatically |
| `markets` | `["kerala", "india"]` | Gulf parents are an audience, not a market. "uae" would make it Gulf proof on the Dubai and GCC pages (KEYWORDS §0 rule 4) |
| `tagline` (H1 line) | "Reels and Meta lead ads for one-to-one tuition, classes 5 to 12" (63) | Names the buyer type. No town, so no parent-side local phrase sits in the H1 |
| `seo.title` | "Zealous Learning case study: reels and Meta ads" (47) | "case study" in the title tells Google this page is *about* Zealous, not Zealous's own site, as B11 does for ZAJEL. Alternative: "Zealous Learning: tuition reels and Meta ads" (44) |
| `seo.description` | "Zealous Learning case study: Malayalam presenter reels and Meta lead ads for a tuition brand. One opening brought 227 enquiries at ₹36.74 each. See how." (152) | Keyword, one proof point, a soft call to action (PRACTICES §3) |
| `oneLiner` | "Presenter reels, creatives and Meta lead ads for a one-to-one tuition brand in Kerala: in a three-video hook test, one opening brought 227 enquiries at ₹36.74 each, in Meta's count." (181) | Rides onto cards, the hub, the service pages and `llms.txt` |
| `summary` (capsule) | "Zealous Learning gives one-to-one tuition to students in classes 5 to 12, at three centres in Kozhikode (Calicut) district and online for families in Kerala and the Gulf. We make its reels and creatives and run its Meta ads, as our team reports. On 5 Sep 2026 three hook videos went live for its centres on almost the same budget, and by 4 Oct they had brought 227, 198 and 38 enquiries, at ₹36.74, ₹42.65 and ₹215.23 each (Meta's count)." (80 words) | Who, what, where and when, with no start month claimed (D26r) |
| `facts` | Client: "Zealous Learning, Kozhikode (Calicut)" · Teaches: "One-to-one tuition, classes 5 to 12, at three centres and online" · Our work: "Marketing, reels, creatives and Meta ads" (links: reels → video-production, creatives → social-media-marketing, Meta ads → performance-marketing) · Website: "zealouslearning.com, not our work" | The last row is Big Deals' pattern ("bigdeals.pro, built by another firm"). We don't know who built it, so we don't say |
| `color`, `ink` | `#d32626` · `#ffffff` (contrast 5.2:1) | Zealous's own red: the accent in zealouslearning.com's stylesheet ("online and offline") and the ribbon on its Grand Opening poster. Its logo navy (`#2c384c`, sampled; the site uses `#192642`) would disappear on the dark site, as Drillshore's charcoal would. Check the hub card beside VONA's darker `#a62b33` |
| `word` | big "227", small "enquiries from one hook video in its first month, Meta's count" | The lead story, with its label |
| `hero` | The Instagram phone mockup, 3200 × 1600 (§1.6) | Zealous's own profile, showing three of our reels |
| `heroSide` | Reel 02 at 11.2 s, 540 × 960 WebP. Caption "Our reel, 22 Aug 2026" | The presenter under pendant lights with the zealous Learning logo. No child, no phone number, no claim |
| `share`, `cover` | Three reel frames on Zealous red: 1200 × 630 JPEG `public/case-studies/og/zealous-learning.jpg` and 2000 × 1250 WebP `zealous-reel-frames.webp` (`share-cards.mjs`) | As VONA: cards and shares show our work, not the client's grid |
| `phoneInFlow` | 1 | As VONA, so the reels and the test stay in the phone flow. Check the 11-screen phone budget |
| `related` | Clarix: "A version of Clarix's Meta ads written for parents brought enquiries at ₹185 against ₹262." | A published fact, and the same lesson about writing for the parent |
| `entity` | `EducationalOrganization`: alternateName ["Zealous"], `url` zealouslearning.com, `sameAs` instagram.com/zealous_learning and youtube.com/@ZealousLearning, address Kozhikode, Kerala, IN. No slogan, founding date, rating or street | Only what Zealous publishes. A minimal address keeps us off its local terms (§2.4) |
| `rankings` | `[]` | We did no SEO for Zealous |
| `published`, `modified` | The deploy day | Real dates only |

### 1.2 The buyer it proves

- **What it proves:** marketing for **tuition and learning centres for classes 5 to 12** that sell to parents.
  - The offer is one-to-one or small-batch teaching.
  - There are offline centres in a few towns, plus online classes for Malayali families in Kerala and the Gulf.
- **Who decides and pays:** the parent. The reels open on a parent's worry ("Are you the parent of a student in class 5 to Plus Two?").
- **Who reads our page:** owners and directors of tuition and coaching centres, not parents.
- **Tuition, not entrance coaching.** Every campaign in the export is for classes 5 to 12 ("5-12", "7,8,9", "5 - 12TH" in the names). Its bio's B.Tech, KEAM, JEE, NEET and CUET are never claimed on our evidence (`proof.md` §2.7).
- **Never call Zealous a "coaching centre".** E6 prints the Ministry of Education's 2024 line that coaching centres "shouldn't enrol students below 16", and Zealous teaches classes 5 to 12. Calling it "tuition, marketed to parents" keeps our pages from contradicting each other (site.md §2 collision 8, ES-10). It also matches E6's own FAQ: "campaigns for younger students are aimed at their parents".

### 1.3 The story, chapter by chapter

Every chapter title is a buyer's question (PRACTICES §3). Copy rules:
- Zealous's claims are never in our voice.
- Malayalam lines are given as our translation.
- Use "the Gulf" in our own voice, and "GCC" only when quoting Zealous.

| # | Eyebrow · title | What it says (facts and their source) | Media and links |
|---|---|---|---|
| 1 | The client · "Who is Zealous Learning?" | One-to-one tuition for classes 5 to 12 ("5th to Plus Two" in its posts). Maths, Science, English and Social Studies to class 10; Physics, Chemistry, Biology and Commerce in 11 and 12 (its site). Three centres in Kozhikode district: Karikkamkulam near Karaparamba, Mavoor, and Ramanattukara, opened 27 Jun 2026 (its posts). Online tuition for students "in GCC & India" (its words). Parents choose and pay, and many of them work in the Gulf. **The only place the centres' towns appear, once, in body copy** (§2.4) | `tile` { big "5 to 12", small "classes, one-to-one, at three centres and online" }, since the hero already shows its Instagram. Three points |
| 2 | Our part · "What do we do for Zealous Learning?" | Marketing, videos, creatives and Meta ads, as our team reports. The reels are made by our team, and production is credited to Marketlube alone. Lead campaigns run separately for the three centres, for online tuition in Kerala and for families in the Gulf. **Not ours:** zealouslearning.com is Zealous's own one-page site. Enquiries come through Meta's own forms and chats, not the site. No list of the site's gaps (Yesjay and VONA rule) | Points. Credits link the site |
| 3 | The reels · "What do parents hear in the first three seconds?" | Malayalam voice and English keyword captions for viewers with the sound off. A worry first: "When the report card comes, isn't the mark you expected there?", "But the marks just didn't go up, did they?", "Are you the parent of a student in class 5 to Plus Two?" Then the offer in Zealous's own words, with the logo on screen. Posted on Instagram on 15, 22 and 24 Aug 2026 | `reels` (§1.5): lead `report-card` and `gcc-and-india`; more `marks-not-rising`, `offline-centres` and `online-tuition`. moreTitle "Beat by beat", moreLead "Three more cuts from the same reels." Note: "Muted cuts of three reels posted on 15, 22 and 24 Aug 2026. The offer lines on screen are Zealous's own." |
| 4 | The test · "What happens when three openings get the same budget?" | A hook is the first few seconds of a video ad. On 5 Sep 2026 three lead campaigns went live for the centres, named alike except for the video: Hook 1, Hook 2 and Hook 3. Over the month each spent almost the same, ₹8,178.63 to ₹8,445.43. To 4 Oct 2026, in Meta's count: **Hook 1, 227 enquiries at ₹36.74 each; Hook 2, 198 at ₹42.65; Hook 3, 38 at ₹215.23.** The strongest brought about six times the enquiries of the weakest for about the same money. Name no reel as a hook (FQ4), and don't claim the audiences were identical (not on file) | `tile` { big "₹36.74", small "per enquiry for the best of three openings, against ₹215.23 for the weakest" }. Three points, one per hook. Link: `/blog/cost-per-lead-benchmarks-india-uae`, "How these costs compare with published ranges" |
| 5 | What it showed · "What did the test change?" | **Default, with no new input from the founder:** the six hook campaigns (the three of 5 Sep plus later runs on 24 Sep and 3 Oct) brought 500 of the 772 student enquiries in the export, for 27.7% of the spend on student lead forms. The other 20 lead-form campaigns averaged ₹270.49 an enquiry. Give the later runs' costs plainly (₹76.48, ₹86.75 and ₹159.17 by 4 Oct), with no explanation we can't show. **Only if FQ5 is answered:** what we did next (moved budget, re-cut the opening), labelled "as our team reports" | Points: "500 of 772, for 27.7% of the spend", "Hooks 1 and 2: 425 enquiries at ₹39.49", "The other lead campaigns: ₹270.49 an enquiry" |
| 6 | Two audiences · "Kerala parents and Gulf parents: what did each cost?" | Online tuition: Kerala, 124 enquiries at ₹249.63 each (five campaigns); the Gulf, 18 at ₹810.37 each (six campaigns, one of which brought none). Showing the ads 1,000 times cost about ₹125 in Kerala online, ₹518 in the Gulf, and ₹57 to ₹67 for the centres' campaigns. WhatsApp: 58 chats at ₹147.63, a separate result. Judge each audience on its own cost. Never say a Gulf enquiry is "worth more" (no fee or enrolment data). This is Kerala advertising to Malayalis abroad, the `.in` angle that C22 covers, not a Gulf service intent | Link: `/blog/how-to-target-nris-facebook-ads`, "How to reach Malayali parents in the Gulf on Facebook and Instagram". If the founder wants a shorter page, this chapter folds into 5 |
| 7 | For the next tuition centre · "What would we tell another tuition centre?" | Test the opening on equal budgets before raising spend. Speak to the parent, in Malayalam, with keyword captions. Keep the centres, online Kerala and the Gulf as separate campaigns, and price each on its own. An enquiry is not an admission: count demo classes booked and enrolments | Four points. Links: `/blog/coaching-centre-marketing-strategy` ("the full plan for a coaching or tuition centre") and `/blog/convert-enquiries-into-admissions` |

**`features`** ("What we do for Zealous Learning"):
- Strategy & ads:
  - "Meta lead campaigns for three centres and for online tuition"
  - "Kerala and Gulf audiences run and priced apart"
  - "A three-way hook test on near-equal budgets"
- Reels & creatives:
  - "Malayalam presenter reels with English keyword captions"
  - "Cut for viewers with the sound off"
  - "Creatives for Zealous's Instagram"
- Enquiries:
  - "Instant forms inside Facebook and Instagram"
  - "WhatsApp chats, counted as a separate result"

**`cta`:**
- eyebrow: "Running a tuition centre?"
- title: "Want more parents asking about your next batch?"
- lead: "We make the reels, run the Meta ads and test what parents respond to, for centres in Kerala and families in the Gulf. One team, in Calicut. Tell us about your centre and we'll show you the plan."

### 1.4 The results block (ships)

All the ad figures live in **one constant, `ZEALOUS_ADS`**, beside `CLARIX_ADS` and in the same style, so a later change is a one-line edit:
- **The period (D26r):** a `ZEALOUS_PERIOD` switch, `"itp-aug"` by default, `"itp"` if the founder says the August campaigns weren't ours.
- **The spend:** every rupee total sits in a droppable `spend` sub-object. Costs per enquiry stay if it goes, as Clarix's do.

| Key | Default (`itp-aug`) | If `itp` (25 Aug on) | Label |
|---|---|---|---|
| `source`, `report`, `asOf` | "Zealous's Meta Ads Manager export" · "13 Jun 2024 to 4 Oct 2026" · "4 Oct 2026" | same | |
| `hooks.launched` | 5 Sep 2026 | same | the date in the campaign names |
| `hooks.one / two / three` | 227 · ₹36.74 · ₹8,339.53 / 198 · ₹42.65 · ₹8,445.43 / 38 · ₹215.23 · ₹8,178.63 | same | Meta's count (each campaign's own "Cost per result") |
| `hooks.firstTwo` | 425 at ₹39.49 | same | our sum |
| `hooks.times` | "about six times" (5.97 × the enquiries, 1.02 × the spend) | same | derived |
| `hooks.reruns` | 24 Sep: Hook 2, 18 at ₹76.48; Hook 1, 16 at ₹86.75 · 3 Oct: Hook 3, 3 at ₹159.17 | same | Meta's count |
| `sixHooks` | 500 at ₹56.41 (₹28,205.79); 64.8% of student enquiries for 27.7% of that spend | 500; 69.0% for 30.0% | our sums |
| `students` | 772 at ₹131.84, from 26 campaigns (₹1,01,779.14), "campaigns dated 8 Aug to 3 Oct 2026"; the other 20 at ₹270.49 | 725 at ₹129.88, from 23 campaigns (₹94,164.91), "dated 25 Aug to 3 Oct 2026" | our sums of Meta's counts |
| `online` | Kerala 124 at ₹249.63 · Gulf 18 at ₹810.37 · per 1,000 impressions ₹125 / ₹518 / centres ₹57 to ₹67 | same | our sums and arithmetic |
| `chats` | 58 at ₹147.63 (WhatsApp campaigns, 31 Aug 2026) | same | Meta's count |

- **`stats`**, each with `source: ZEALOUS_ADS.source` and `asOf: "4 Oct 2026"`:
  - "227", enquiries from Hook 1, ₹36.74 each, 5 Sep to 4 Oct 2026
  - "198", from Hook 2, ₹42.65 each, same dates
  - "38", from Hook 3, ₹215.23 each, on almost the same spend
  - "772", student enquiries from lead forms, campaigns dated 8 Aug to 3 Oct 2026
- **`statsTitle`:** "Meta's counts, from Zealous's Ads Manager export".
- **`proofTitle`:** "Same budget, three openings: 227, 198 and 38 enquiries."
- **`proofNote` (draft):** "The ad figures are Meta's own counts in Zealous's Meta Ads Manager export (report period 13 Jun 2024 to 4 Oct 2026). The campaigns quoted are dated 8 Aug to 3 Oct 2026 in their names, and the hook test ran from 5 Sep 2026 to the export on 4 Oct, while still live. An enquiry is a form filled in inside Facebook or Instagram, not an admission, and chats are a separate result. A campaign's cost per enquiry is its spend divided by its enquiries; group figures and shares are our sums. No admission, enrolment or fee figure exists, and none is estimated. The scope (marketing, reels, creatives and ads) is as reported by our team. Zealous's own claims in its posts and on its site aren't repeated here."

**Never in the block:**
- The account total (₹1,20,466.00, 41 campaigns), unless the founder says the whole account was ours. It includes undated "ACDZ" messaging campaigns and boosted posts from 2025 that look like another hand's work.
- The hiring drive's 139 applications inside any enquiry count.
- Reach added up across campaigns (Meta estimates reach).
- The screenshots, which show account and business IDs.
- The "SUMI" and "VE" name tags.
- The word "admissions" for these enquiries.

### 1.5 The reels, and every blurring decision

Final, checked test encodes are in `encode-test/`. They are 540 × 960 H.264, muted and fast-start, made the same way as VONA's and Drillshore's.

| Tile | File (`zealous-reel-…`) | Reel · in to out | Length | Poster | Title · caption · meta (proposal) | Child check |
|---|---|---|---|---|---|---|
| Lead | `report-card` | 02 · 1.30 to 12.53 s | 11.2 s | 4.4 s | "The report card" · "A worry every parent knows, in Malayalam, inside three seconds." · "Reel of 22 Aug 2026 · 11-second cut" | Ends 8.9 s before the stock shot (21.45 s). Office workers behind are adults and out of focus |
| Lead | `gcc-and-india` | 03 · 0.00 to 9.63 s | 9.7 s | 4.0 s | "GCC and India, first" (Zealous's words on screen) · "One reel for Gulf and Kerala families, named in the first two seconds." · "Reel of 24 Aug 2026 · 10-second cut" | Its last frame (9.633 s) is the presenter; the stock shot starts at 9.64 s. Checked frame by frame (media.md §6). Optional extra margin: re-cut to end at 9.50 s |
| More | `marks-not-rising` | 01 · 1.30 to 9.56 s | 8.2 s | 4.4 s | "Marks that didn't move" · "The one-to-one pitch opens on the problem, not the product." · "Reel of 15 Aug 2026 · 8-second cut" | Reel 01 has no child |
| More | `offline-centres` | 02 · 12.95 to 21.30 s | 8.3 s | 15.6 s | "The offline offer" · "Personal attention and a classroom setting, in Zealous's own words." · "Reel of 22 Aug 2026 · 8-second cut" | Ends 0.15 s before the whip into the stock shot (frames 640 to 650 checked). **The set is an office, the same as VONA's ads: never caption it as a Zealous centre** |
| More | `online-tuition` | 03 · 13.70 to 26.80 s | 13.1 s | 25.2 s | "Online tuition" · "Keywords on screen for parents watching without sound." · "Reel of 24 Aug 2026 · 13-second cut" | Starts after the stock shot ends (13.52 s) and its glitch transition (frames 401 to 411 checked) |

**Alt text drafts:**
- `report-card`: "Presenter in a white shirt with red hearts at a laptop, under a caption asking in Malayalam and English whether the report card showed the mark you expected, in a Zealous Learning reel".
- `gcc-and-india`: "Presenter in a black embroidered kurta in a garden, with a caption asking in Malayalam whether you are the parent of a student in class 5 to Plus Two, in a Zealous Learning reel".
- `marks-not-rising`: "Presenter in a magenta printed kurta in a café courtyard, with a Malayalam caption saying the marks just didn't go up, in a Zealous Learning reel".
- `offline-centres`: "Presenter in a white shirt under pendant lights, with the words Personal attention and Direct classroom environment, in a Zealous Learning reel".
- `online-tuition`: "Presenter by a pink wall with the words Interactive online classes, Dedicated mentors and DPPs plus previous year questions, in a Zealous Learning reel".

**The decisions:**
- **Every frame with a child, flagged:**
  - Reel 02, 21.45 to 27.40 s: a stock classroom with two teen-looking girls.
  - Reel 03, 9.64 to 13.52 s: a stock bedroom with one teen-looking girl.
  - Instagram tiles 2 (Onam reel, schoolboys), 3 (demo-class poster, a schoolboy) and 11 (the Mavoor reel, three schoolgirls).
  - Zealous's website: the stock Higher Secondary photo (teenagers).
  - The YouTube Shorts were never frame-checked.
  - No child is filmed by us, and none appears in the five cuts, their posters, the cover still or the share frames.
- **Nothing on the page needs a blur.** The cuts stop before both stock shots and every contact card (01 from 55.2 s, 02 from 39.2 s, 03 from 37.3 s, each with Zealous's phone number).
- **Whole films with sound: none in the first build** (FQ3). If the founder wants them:
  - Reel 01 can go as it is (10.7 MB, 0 to 55.1 s).
  - Reels 02 and 03 only as our blurred copies (5.6 MB and 6.4 MB, checked frame by frame), as `watch` (viewer only, no VideoObject), because the hosted file isn't the film Zealous posted.
  - Never the unblurred originals. They stay in the git-ignored `source-media/zealous/`, as DiYES's do.
- **Reserve cuts.**
  - `one-to-one`, `revision-and-past-papers` and `weekly-revision` are clean, and can stand in for any lead cut.
  - **`sixty-percent-online` and `sixty-percent-target` never go on the page.** They carry "60% IMPROVEMENT TARGET", and CCPA's 2024 coaching guidelines cover tuition. E6 and the hub tell readers to avoid outcome claims, so we must not showcase one.
- **No reel is named Hook 1, 2 or 3** until the founder confirms which is which. If he does, chapter 4 can show each hook's opening beside its figures, which is the strongest version of the page (FQ4).
- **Payload:**
  - Previews play only in view (`preload="none"`): one at a time on phones, two at a time from 768 px.
  - A phone fetches at most 1.17 MB of video over a full scroll (budget 1.5 MB). A desktop that plays all five fetches 5.25 MB plus 0.18 MB of posters.
  - New in `/public`: 6.60 MB of video and posters, plus about 0.3 MB of images.
  - No video plays before the first scroll, and the LCP is the hero image.
- **Production credit:** "made by our team", Marketlube only (never ReelsBuddy). The presenters are adults and are never named.

### 1.6 The Instagram phone mockup

- **Input:** `instagram/ig-clean-nobar-light-a1-mockup.png` (1170 × 2532, logged out, 7 Oct 2026, 554 followers). It is the "nobar" copy, so the drawn phone supplies its own status bar. The barred copy is the fallback. It already has:
  - tiles 2 and 3 blurred whole (children);
  - the phone pill on tile 7 blurred;
  - two small background faces on tile 6 softened;
  - tile 11 cut to its top edge, with no face (seen again in `plan-work/view-ig-nobar-light.jpg`).
- **One more blur, by default (FQ6):** tile 9's two portraits and names (local civic leaders, chief guests on the Grand Opening poster). Write it to a **new** file, `ig-clean-nobar-light-a1-mockup-v3.png`, so the current file stays.
- **Render:**
  - Copy Drillshore's `mockup/phone.html`, `render.cjs`, `webp.cjs` and `crops.html` into `zealous/mockup/`.
  - Ground `#d32626`, light theme, 3200 × 1600 master (the phone at 84% of the height, a flat ground, one soft contact shadow, no gradient or glow).
  - WebP at quality 80, about 70 KB.
  - Run the crop check in eight tile shapes.
  - Use one headless Chrome (channel "chrome", `--mute-audio`, the volume-0 init script), local files only, through `bin/heavy`.
- **Output:** `public/case-studies/zealous-learning/zealous-ig-profile-2026-10-07.webp`, used as the `hero` (`kind: "screenshot"`, 3200 × 1600, `position: "center"`).
- **Alt text:** "Zealous Learning's Instagram profile on a phone, on a flat red ground: presenter reels for parents in Malayalam and English, with children's faces blurred".
- **Caption:** "Zealous Learning's own Instagram, 7 Oct 2026. Children's faces, a phone number and two guests on a poster blurred by us".
  - The follower count stays in the picture only, never as a result (we have no starting number).
- **Optional:** the same master as a `/work` card (`media.ts` `local()` key, added to `PORTRAIT_SAFE`), only if T14 adds one for Drillshore (§3.1).

### 1.7 What we did not do, and the link to their site

- **zealouslearning.com is not our work.**
  - It is one hand-written page on GitHub Pages behind Cloudflare, last changed on 23 Jul 2025 (`Last-Modified`).
  - The domain was registered on 26 Apr 2024.
  - It carries no credit, and nothing suggests we built it.
  - The page says this in one line (chapter 2 and the facts strip) and links the site as "Client's site". It never lists the site's faults (its speed, its WhatsApp-only form, no Pixel).
- **Also not claimed:**
  - Google Ads (none found), SEO, and Zealous's Google Business Profiles.
  - Any poster or reel beyond the three videos the founder sent (web.md Q2 default).
  - Any enrolment, demo booking or fee figure.

### 1.8 Never on the page

- **Zealous's own claims:** "98% Success Rate", "100% Success Rate", "150k Active Students", "every student above 60 percent marks", "60% Improvement Target", "proven results", and the YouTube Short's full A+ "in the next 98 days".
- **Ratings and counts used as results:** "5.0 stars" without a count and date, and like or follower counts as results.
- **Identifying details:**
  - Phone numbers (all three contact cards and the Instagram pill), lead names, and ad account or business IDs.
  - Browser chrome, and the `shots/` crops.
  - The CEO's name, and the civic leaders' names.
- **Unchecked or unblurred images:** the unblurred captures (`ig-clean-light-a1.png` and the rest), the site's stock photos, and the YouTube Shorts.
- **Words we don't use:**
  - "Coaching centre" for Zealous.
  - NEET, JEE or KEAM coaching on our evidence.
  - "GCC" in our own voice.
  - "Admissions" for these enquiries.
  - "Studio".
  - Em dashes.

---

## 2. Keywords

### 2.1 Our pages this proof should help rank

| Our page | Its keyword (owner of) | How Zealous helps | In push 21 |
|---|---|---|---|
| `/industries/education` (the hub) | education marketing agency kerala (K39), plus the academy and coaching hire intents (K59 to K61) | The first tuition client in its case list (automatic, through `industry.slug`). Its FAQ "Do you market academies and coaching centres too?" names it. Later a coaching-and-tuition section (site.md §9, `segmentsInline`) | FAQ sentence + `updated` (§3.1) |
| E6 `/blog/coaching-centre-marketing-strategy` | coaching centre marketing strategy (A) and seven how-to secondaries, including "tuition centre marketing strategy" (B) and "how to promote coaching centre" (A; Keyword Planner India 10 to 100, Kerala no data) | Its first first-party tuition example. Replaces the stale "We haven't published a coaching centre case study yet" | Disclosure + one example sentence + changelog, `updated` |
| `/industries/education/coaching-and-tuition` (planned in `edu-segments`, gated) | "Coaching & Tuition Centre Marketing in Kerala" (site.md §5 example title) | The first of the two client case studies its gate needs. Tag the entry `segments: ["coaching-and-tuition"]` when segment code ships (site.md §8) | Nothing: not built until a second coaching or tuition client (ES-4) |
| E1 `/blog/education-marketing-case-studies` | education marketing case studies (none; the singular "case study" is B) | A new client section, and the counts in its quick answer and description | Section + `updated` |
| A9 `/blog/cost-per-lead-benchmarks-india-uae` | cost per lead india | A second first-party education data point: ₹131.84 across 772 student enquiries, ₹36.74 for the best opening, ₹810.37 for the Gulf | Later, with its own register row |
| C22 `/blog/how-to-target-nris-facebook-ads` | how to target nri on facebook ads | Real Gulf-parent costs (18 at ₹810.37; ₹518 per 1,000 impressions) | Later, with its own register row |
| E5 `/blog/convert-enquiries-into-admissions` | how to convert enquiry into admission (A) | Linked from chapter 7 | Nothing |
| `/services/performance-marketing`, `/services/video-production`, `/services/social-media-marketing` | their pillar terms | Case-study cards (automatic, through `services`). Optional work slides of the reel posters, craft "ads" (§3.1) | Automatic |

### 2.2 The case study's own keywords (SEO-KEYWORDS §1.1 row, draft)

| URL | Status | Primary | Also satisfies | Title | P | Notes |
|---|---|---|---|---|---|---|
| `/case-studies/zealous-learning` | NEW | zealous learning case study | zealous learning marketing · zealous learning meta ads · zealous learning reels · tuition centre marketing case study · meta ads case study for a tuition centre · hook test meta ads case study (all unvalidated: no demand data exists for case-study phrasings) | Zealous Learning case study: reels and Meta ads (47) | P2 (proof) | See below |

What the Notes cell carries:
- **H1:** "Zealous Learning" + the tagline.
- **JSON-LD:** an Article with `about` set to an EducationalOrganization (zealouslearning.com; Instagram and YouTube `sameAs`; Kozhikode). No Review, AggregateRating or VideoObject: the five previews are muted cuts.
- **Labels:** Meta's counts from the export, labelled with their dates; the scope is "reported by our team".
- **The bare brand belongs to zealouslearning.com** (as B11 does for zajel.com). The page never targets Zealous's parent-side phrases or its centres' towns.
- **Proof for:** the hub, E6, E1, and the coaching-and-tuition sub-page when it passes its gate.
- **Links in:** the hub, the three service pages, `/case-studies`, `/work` (Deep dives), E6, E1 and `llms.txt`.

**Not targeted:**
- "tuition centre marketing strategy" (E6's).
- Any hire intent: "tuition centre marketing agency" has no demand, and the hub owns the rest.
- "education marketing case study" (E1's).
- Anything with "crm" (xale.in's).

### 2.3 New keyword clusters the crawl and research revealed

Grades come from `edu-segments/demand-raw/graded.tsv` (Google autocomplete, India, 7 Oct 2026):
- **A:** suggested within the first 60% of its letters and in the top three.
- **B:** suggested before it is typed in full.
- **C:** known to Google but never suggested early.
- **none:** never suggested.

Grades show what people type, not how many. The volumes come from Keyword Planner (1 Sep 2025 to 31 Aug 2026, ranges only).

| Cluster | Phrases and evidence | Who should own it | Next step |
|---|---|---|---|
| **Tuition-owner how-to** (the case study's readers) | how to promote tuition centre **A** · how to promote tuition classes **A** · tuition centre marketing strategy B (E6) · marketing for tuition centre B · marketing for tuition B · how to get students for tuition B · how to get more students for tuition B · how to market tuition centre B · how to advertise tuition centre B · how to promote my tuition centre B · marketing ideas for tuition centre B · marketing plan for tuition centre B · marketing strategy for tuition classes B · tuition marketing strategy B · digital marketing for tuition classes B · lead generation for tuition centres none · tuition centre advertising agency none. **Keyword Planner:** "tuition centre marketing" India 10 to 100, Kerala 0 to 10. Student-side size: "tuition centre" is 101 per 100 "psc coaching" searches in Kerala (Google Trends, Jan to Oct 2025), down 15% since 2022 | Only E6's one phrase is owned. The rest are unowned (education-keywords research: "Rich and unowned") | One owner, decided in the T10 plan: either a tuition how-to post after T15 ("How to promote a tuition centre", with Zealous's test as its first-party element), or a tuition section in E6's next refresh. The case study links to the owner and never targets these |
| **Online tuition for Gulf families**, owner side | how to get students for online tuition (listed, 2nd under "how to get students for"; ungraded) · how to get international students for online tuition (listed; ungraded) | C22, plus the hub's one Gulf sentence. No page: on `.in`, Gulf intents are one-sentence mentions (KEYWORDS §0 rule 4) | Chapter 6 links C22. Nothing new to build |
| **Parent side (Zealous's, never ours)** | online tuition kerala syllabus B · online tuition for nri students B · online tuition in uae for indian B · online tuition for gulf students B · online tuition from kerala B · individual tuition centre calicut B · tuition centre in calicut B · karaparamba / mavoor / ramanattukara tuition centre B and A · "online tuition for gcc" **none** (parents never type "GCC") | Zealous's own site, Business Profiles and ads | Never in our headings or anchors (§2.4). Handed to Zealous as advice (§2.5) |
| **Malayalam ad creative** | tuition centre advertisement malayalam · tuition centre poster malayalam (both listed, ungraded) · admission poster malayalam **A** (founder segment) | Nobody. The intent is free poster templates, so the buyer fit is poor | Not targeted. "Malayalam" appears naturally in chapter 3 |
| **Creative and hook testing** | "hook test", "creative testing meta ads", "video hook testing": **not checked in this run** (no grade, no volume) | Possibly a general Meta ads post later, not an education page | An autocomplete and Keyword Planner check before any post. Zealous's test would be its first-party element |
| **Starting a tuition centre** | cost of opening a tuition centre **A** · how to start a tuition centre B | Not ours (business setup) | Skip |

### 2.4 Not competing with Zealous's own site for its brand or local terms

**Why it matters:**
- zealouslearning.com is weak in search:
  - It is one page, titled "Zealous - Smart Learning For Smarter Future".
  - It has no meta description and no schema.
  - It uses none of the words parents type.
  - Our tools' web search found no result for the domain.
- So a well-built page on marketlube.in could outrank Zealous for its own name. A parent searching "zealous learning" would then land on a page about its ad spend.

**The rules:**
1. **Keyword:** our primary is "zealous learning case study", with "case study" in the title. The bare brand is a watch row, not a target (as B11 for ZAJEL).
2. **No parent-side words in our title, H1, description, headings, anchors or image file names.** That rules out "tuition centre in calicut", "online tuition kerala syllabus", "online tuition for nri students", "one to one tuition", and the centres' towns with "tuition".
   - The towns appear once, as facts, in chapter 1's body.
   - "Kozhikode (Calicut)" appears once, in the capsule.
3. **Schema points to Zealous:**
   - Article `about` an EducationalOrganization whose `url` is zealouslearning.com and whose `sameAs` lists its Instagram and YouTube. Google then ties the entity to Zealous's own site.
   - No LocalBusiness, and no street, phone, opening hours, map or reviews.
4. **One tap to Zealous:**
   - The credits link zealouslearning.com ("Client's site", followed), and the chapter link goes to its Instagram.
   - A parent who lands here by mistake reaches Zealous in one tap.
   - The page has no contact path for parents: our CTA speaks to centre owners.
5. **Short quotes only** from Zealous's captions and site. No copied blocks.
6. **Watch:**
   - After indexing, check the Search Console queries containing "zealous" (the Cowork check-up), and search the brand once by hand from Kozhikode.
   - If our page shows above zealouslearning.com for "zealous learning", or for parent queries ("zealous learning fees", "zealous tuition"):
     - first, offer Zealous the quick wins on its own site and profiles (§2.5);
     - then make our description less brand-led. Never change the URL.
7. **Rank tracker:** the next free B row after Drillshore's (B12 or B13): "zealous learning case study", P2, with a note: "The bare brand belongs to zealouslearning.com; watch which URL shows for 'zealous learning'".

### 2.5 For Zealous's own marketing (a deliverable for Zealous, never content on marketlube.in)

The founder asked for keywords "accordingly". The parent side is planned in `web.md` §4.5. For Zealous's ads and profiles, the main points are:
- **Parents' words:**
  - Parents type "Kerala syllabus", "individual" or "one to one" tuition, "plus one" and "plus two", "SSLC".
  - For the Gulf they type "NRI", "Gulf", "UAE", "Dubai" or "from Kerala", **never "GCC"**.
  - They search both Calicut and Kozhikode, and each centre's town by name.
- **Ads:** job seekers crowd the generic lists, so any Google Ads campaign needs job negatives (jobs, vacancy, teacher, salary, work from home, and the rest in §4.5).
- **Quick wins that need no new site:**
  - A title and meta description that name the offer.
  - +91 in the call link, and the current phone number everywhere.
  - A Business Profile for Ramanattukara.
  - Website, hours and photos on Mavoor's listing.
- **Missing:** parent-side volumes. A Keyword Planner run for India, Kerala and the UAE on web.md §4.2 and §4.5 (a Cowork task) would add them.

---

## 3. Where it appears, consent rows, founder questions

### 3.1 Where it appears on marketlube.in

**Automatic once the entry is in `caseStudies`** (no edit needed; each was checked in the code):
- `/case-studies/zealous-learning` itself.
- The `/case-studies` hub card.
- `/work` "Deep dives" (`linkableCaseStudies`).
- `/industries/education` case list (`industry.slug`; the hub already passes its gate).
- The three service pages (`services`, `service-meta.ts`).
- `sitemap` and `llms.txt` (its `oneLiner`).
- The share card (`share`).

**Edited in push 21:**
- **Hub FAQ** (`industries/part-1.ts`, line 190, "Do you market academies and coaching centres too?").
  - Add "and one-to-one tuition for classes 5 to 12 (Zealous Learning)" to "Our published education work covers…". With T14, also "a job-oriented training institute (Drill Shore Academy)".
  - Set `updated` with a described change.
  - One shared sentence: whichever study ships first writes it.
- **E6:**
  - The disclosure becomes: "Our one tuition case study so far is Zealous Learning, one-to-one tuition for classes 5 to 12 marketed to parents; we haven't published a coaching centre case study yet, so most examples below come from the academies and schools we have published."
  - Add one sentence in its Meta section: "For Zealous Learning's centres, three hook videos launched on 5 Sep 2026 on almost the same budget brought 227, 198 and 38 enquiries in a month, at ₹36.74, ₹42.65 and ₹215.23 each (Meta's count): test the opening before you raise the budget." It links the case study.
  - `updated`, plus a `## Changelog` line (CONTENT-AUTHORING §6).
  - The under-16 paragraph stays as it is, and nothing near Zealous calls it a coaching centre.
- **E1:**
  - A section "How did a tuition brand find its best video opening?" of about 150 words, with the test, the 500 of 772, one Kerala-and-Gulf line and the link.
  - The quick answer's count ("six", or "eight" with Drillshore), and its description (140 to 160 characters).
  - `updated` and a changelog line.

**Optional (recommended):**
- **Work slides:** add `CASE_SLIDES_INTERIM["zealous-learning"]` (or the entry's `slides`) with the `report-card`, `gcc-and-india` and `marks-not-rising` posters, craft "ads", as VONA does. Zealous then joins the home wall and the ads and video relays. No poster shows a child, a phone number or a claim.
- **A `/work` card:** a project with `caseStudy: "zealous-learning"`, covered by the phone mockup. Only if T14 adds one for Drillshore, so the two match.
- **A9 and C22:** first-party lines later, each with its own register row first.

**Never:**
- `/digital-marketing-agency-gcc`, `/digital-marketing-agency-dubai`, or marketlube.ae (`markets` stays Kerala and India).
- The home proof row (`homeProof`), unless the founder asks.
- Any page as Google Ads proof.

### 3.2 Consent register rows (drafts; they go in **before** anything ships, register §6)

**§1, "Case studies with client numbers":**

| Client | Page | Numbers and claims on the page | Label | Status | Written approval | Priority |
|---|---|---|---|---|---|---|
| Zealous Learning (added on the build day, branch `content/zealous`) | `/case-studies/zealous-learning`. The hook figures also ride its `oneLiner` onto `/case-studies`, `/industries/education`, `/services/performance-marketing`, `/services/video-production`, `/services/social-media-marketing` and `llms.txt` (check in the build) | Scope: marketing, reels, creatives and Meta ads. Hook test (launched 5 Sep 2026, to 4 Oct 2026): 227 at ₹36.74 (₹8,339.53), 198 at ₹42.65 (₹8,445.43), 38 at ₹215.23 (₹8,178.63); about six times the enquiries; Hooks 1 and 2, 425 at ₹39.49; later runs at ₹76.48, ₹86.75 and ₹159.17. Six hook campaigns: 500 at ₹56.41 (₹28,205.79), 64.8% of student enquiries for 27.7% of that spend. 772 student enquiries at ₹131.84 (₹1,01,779.14; campaigns dated 8 Aug to 3 Oct 2026); the other 20 at ₹270.49. Online: Kerala 124 at ₹249.63, Gulf 18 at ₹810.37; per 1,000 impressions about ₹125, ₹518, and ₹57 to ₹67. 58 WhatsApp chats at ₹147.63. In the mockup only: 554 Instagram followers on 7 Oct 2026 | reported (scope) · Meta's count (Zealous's Ads Manager export, report 13 Jun 2024 to 4 Oct 2026) · derived (sums, shares, ratios, per 1,000) · public count | founder (7 Oct 2026, about 20:30 IST: "zealous data, you can publish dont worry about it") | not on file | The next free ask number after Drillshore's: Zealous's written OK on the §5 message, with the figures as the page prints them. If only the spend is objected to, set `ZEALOUS_ADS.spend` to undefined |

**§4, "Likenesses and people"** (four new rows):

| Who | Where | Status |
|---|---|---|
| Children in Zealous Learning's reels (stock shots in reels 02 and 03) | `/case-studies/zealous-learning` | not shown: the muted cuts stop before them; a whole film only with their faces blurred; unblurred originals kept out of the repo |
| Children on Zealous's Instagram grid (tiles 2 and 3; tile 11's edge) | the phone mockup | tiles 2 and 3 blurred whole; tile 11 shows no face |
| Adults in Zealous's reels (three presenters; office workers behind reel 02) | the case study, the mockup | founder; presenters not named; background faces softened in the mockup |
| Two civic leaders on Zealous's Grand Opening poster (tile 9) | the phone mockup | blurred by default; shown only with the founder's OK (FQ6) |

**§7, posts that name clients** (two new rows):
- **E6:** the same hook figures, plus "one-to-one tuition for classes 5 to 12, marketed to parents".
- **E1:** the hook figures, 500 of 772 and one Kerala-and-Gulf line.
- Both use only facts already on the case study, with its labels. Status `founder`.

**§3, "Client names without numbers"** (the hub FAQ names Zealous with no figures): add "Zealous Learning" to the row for `/industries/education`, or a new row.

**Header:** an "Updated" line for the branch.

### 3.3 Questions for the founder (each has a default, so nothing blocks)

1. **Which months were ours (D26r)?** The ITP campaigns run from 25 Aug to 3 Oct 2026. The August campaigns ran on the days our reels went up (15, 22 and 24 Aug). The "ACDZ" campaigns and the 2025 boosts look like another hand's work.
   - (a) From August 2026: 772 student enquiries at ₹131.84.
   - (b) ITP only, from 25 Aug: 725 at ₹129.88, and the hook share becomes 69.0% for 30.0%.
   - (c) The whole account since June 2024: the same 772, plus the account total of ₹1,20,466.
   - **Default:** the hook test leads; 772 is labelled "campaigns dated 8 Aug to 3 Oct 2026"; no account total is printed. One switch changes it.
2. **Is Zealous happy to be named, and is spend included?** Your OK of 7 Oct covers it ("you can publish dont worry about it").
   - **Default:** ship on your OK (register status `founder`), then send Zealous the §5 message for a written "approved".
   - Fallback if Zealous objects to the money: keep the counts and costs per enquiry, and drop the rupee totals (one line).
   - Who at Zealous should get the message?
3. **Children in the videos.** No child is filmed by us. Two stock shots show teenagers: reel 02 from 21.45 to 27.40 s, and reel 03 from 9.64 to 13.52 s.
   - (a) Muted cuts only, none of which reaches them.
   - (b) Also the whole films, with 02 and 03 as our blurred copies.
   - (c) Leave reels 02 and 03 out entirely.
   - **Default (a).** On the Instagram grid, the children's tiles (2 and 3) are blurred whole.
4. **Which video was Hook 1, 2 and 3?** Were they these three reels in file order, or three openings on one video? If you have the hook edits, the page can show each opening beside its numbers.
   - **Default:** no reel is labelled as a hook.
5. **What did we change after the test?** The files show all three hooks running at ₹300 a day to 4 Oct (the weakest included), and later runs on 24 Sep and 3 Oct costing more.
   - **Default:** the page tells the test and its result, and claims no scale-up.
6. **The Grand Opening poster on the Instagram grid** (tile 9) shows two local civic leaders' photos and names.
   - **Default:** blur them in the mockup.
7. **Reel 02 was shot on the same set as VONA's ads.** Is that our office, and may the page say our team made all three reels?
   - **Default:** "made by our team" for the three reels you sent; the set is never called a Zealous centre.
8. **The hiring ad** (139 office-staff applications at ₹5.48): show it as Zealous's own?
   - **Default:** leave it off the page, and out of every enquiry count.

**Small defaults, unless you say otherwise:**
- The page colour is Zealous's red (`#d32626`); its navy would vanish on our dark site.
- Status is "Ongoing".
- No whole films.

**Heads-up, no answer needed:** reels 01 and 03 show "60% IMPROVEMENT TARGET" and say "proven results".
- CCPA's 2024 coaching guidelines cover tuition, and our own E6 and hub warn readers off outcome claims.
- Those cuts stay off the page. Consider dropping the line from future edits for Zealous.

---

## 4. Build steps, files, effort and checks

### 4.1 Order

- **Push 21 is T9 + T14 + T15.**
  - Build T15 **after T14**, on the same release branch: the phone renderer, the ads-constant pattern, the hub FAQ sentence, E1's count and the register's ask numbers are shared.
  - Where T14's plan settles a shared mechanic differently (mockup format, a `/work` card, status), follow T14 so the two pages match.
- **Machine limits:**
  - One `npm run build` at a time.
  - One browser at a time: channel "chrome", `--mute-audio`, the volume-0 init script.
  - Heavy jobs go through `scratchpad/bin/heavy`.
  - Never click mailto, tel, sms, WhatsApp or wa.me links.

### 4.2 Steps

| # | Step | Detail | Time |
|---|---|---|---|
| 0 | Answers | Apply the founder's answers or the defaults (§3.3). Set `ZEALOUS_PERIOD` | 5 min |
| 1 | Research into the repo | `docs/research/zealous/`: copy `media.md`, `web.md`, `plan.md`, `figures.py`, `figures-out.txt` and `plan-work/*.py` (text only). Never copy `source-media/`, `shots/` (account IDs), the unblurred Instagram captures or the stock tiles. The scratchpad is temporary (TASKS N1) | 10 min |
| 2 | Media | Copy the five previews, five phone cuts and five posters from `encode-test/` to `public/case-studies/zealous-learning/` under their final names, plus the 540 × 960 cover still from `cover-r02-11.2s`. Check each with `ffprobe`: moov before mdat; no audio stream in the previews; BT.709; previews under 2.5 MB. Make a contact sheet of the first, middle and last frames of every file. Confirm no frame from reel 02 after 21.30 s or from reel 03 between 9.64 and 13.70 s | 30 min |
| 3 | Mockup | The tile 9 blur, written to a new file. The 2:1 render on `#d32626` (§1.6). The crop check. WebP | 30 min |
| 4 | Share card and cover | `scripts/agent-tools/share-cards.mjs` with three frames (02 at 11.2 s, 03 at 4.0 s, 01 at 4.4 s) on Zealous red: `public/case-studies/og/zealous-learning.jpg` (1200 × 630) and `zealous-reel-frames.webp` (2000 × 1250). Alt text: "Three frames from our reels for Zealous Learning: a report-card question, a question to parents of classes 5 to Plus Two, and the Offline Learning Centers logo, on Zealous red" | 15 min |
| 5 | Content | `case-studies.ts`: add `"zealous-learning"` to `CaseStudySlug`; a header comment block (sources and honesty rules, as the others); `ZEALOUS_ADS` and `ZEALOUS_PERIOD`; a `zealousReel()` helper (as `vonaReel`); the entry (§1.1 to §1.4); its place in `caseStudies`, after T14's entry. Optional: the work-slides row | 2.5 h |
| 6 | Linked edits | The hub FAQ, E6 and E1 (§3.1), each with `updated` and a changelog where it is a post | 45 min |
| 7 | Docs | CONSENT-REGISTER (§3.2). SEO-KEYWORDS §1.1 row (§2.2). `docs/launch/rank-tracker.csv`, the next free B row. TASKS T15 and D26r. FOUNDER-CHECKLIST: Zealous's written OK | 45 min |
| 8 | Build and checks | §4.5 | 1 to 1.5 h |
| 9 | Review | A preview link to the founder; merge with push 21 | |

### 4.3 Files

**New:**
- `public/case-studies/zealous-learning/`:
  - `zealous-reel-{report-card,gcc-and-india,marks-not-rising,offline-centres,online-tuition}.mp4`, plus each one's `-phone.mp4` and `.webp`;
  - `zealous-reel-cover.webp` (540 × 960);
  - `zealous-reel-frames.webp` (2000 × 1250);
  - `zealous-ig-profile-2026-10-07.webp` (3200 × 1600).
- `public/case-studies/og/zealous-learning.jpg`.
- `docs/research/zealous/` (step 1).

**Changed:**
- `src/content/case-studies.ts` (the slug union, the constants, the helper, the entry, the array).
- Optional: `src/lib/work-slides.ts` (`CASE_SLIDES_INTERIM`).
- `src/content/industries/part-1.ts` (the FAQ answer, `updated`).
- `src/content/blog/coaching-centre-marketing-strategy.md` and `education-marketing-case-studies.md`.
- `docs/CONSENT-REGISTER.md`, `docs/SEO-KEYWORDS.md`, `docs/launch/rank-tracker.csv`, `docs/TASKS.md` and `docs/FOUNDER-CHECKLIST.md`.

**No new component.** `CaseReels`, `ReelPlayer`, `CaseHero`, `CaseCredits`, the stats and proof blocks, and the share-card script are all reused.

### 4.4 Effort

- **Agent time:** about 6.5 hours.
  - Media 0.5 h: the encodes are done and checked; only the copy and a re-check remain.
  - Mockup and share card 0.75 h.
  - Content 2.5 h.
  - Linked edits and docs 1.5 h.
  - Build and checks 1 to 1.5 h.
- **Founder time:** about 5 minutes for §3.3.
- **New in `/public`:** about 6.9 MB.
- **Whole films, if wanted later:** about 22.7 MB more, plus their viewer entries.

### 4.5 Checks

**Before the founder's review:**

- [ ] **Figures:**
  - Re-run `plan-work/plan_check.py` on the export. Expect:
    - 227 at ₹36.74, 198 at ₹42.65, 38 at ₹215.23;
    - 500 for ₹28,205.79; 772 for ₹1,01,779.14; 64.8% for 27.7%;
    - Kerala online 124 at ₹249.63, Gulf 18 at ₹810.37.
  - Every number on the page equals `ZEALOUS_ADS` and the register row, word for word.
- [ ] **Children:**
  - Contact sheets of every published video, poster and still.
  - The mockup at 100%: tiles 2 and 3 blurred; tile 11's strip faceless; tile 6 softened; tile 9 as decided.
  - No unblurred file anywhere under `public/`.
- [ ] **Privacy:** grep the built HTML, alt text and captions for "95267", "89219", "88482", "SUMI", "| VE", "act_" and "business". Nothing from `source-media/` or `shots/` is in the repo.
- [ ] **Claims:** grep for "98%", "100% Success", "150k", "60%", "A+", "guarantee", "proven", "coaching centre" (never about Zealous) and "admission" (only in "not an admission").
- [ ] **Copy rules:**
  - `check-dashes.mjs`: no em dashes, no spaced en dashes.
  - No "studio".
  - No "best" in the title or H1.
  - Title 60 characters or fewer with the suffix; description 140 to 160 characters.
  - "Gulf" in our own voice.
- [ ] **SEO lint (`npm run build`):** the keyword row exists; og:image comes from `share`; the JSON-LD is an Article with `about` an EducationalOrganization and no VideoObject; the page is in the sitemap; the `llms.txt` line is there.
- [ ] **Links:**
  - zealouslearning.com, the Instagram profile and the YouTube channel resolve.
  - Every internal link (E5, E6, A9, C22, the hub, the services) exists in `scripts/routes.json`.
  - Open no app links.
- [ ] **Phone budget:**
  - 1.5 MB of video or less over a full scroll at 390 px (expect 1.17 MB).
  - Nothing plays before the first scroll; the LCP is the hero image.
  - Reduced motion and Save-Data play nothing.
- [ ] **Visual QA:**
  - 390 and 1440 px screenshots in one muted Chrome.
  - The red block and the hub card beside VONA's red.
  - The 2:1 mockup in the hero crop and on the card.
  - The credits read "Client's site". The status is "Ongoing", which would otherwise default the label to "Current site", so `urlTitle` must be set.
- [ ] **Consistency:**
  - The hub FAQ, E1 and E6 say the same thing as the case study.
  - E6's under-16 paragraph is untouched, and nothing calls Zealous a coaching centre.

**After deploy:**

- [ ] IndexNow ping. Request indexing for the case study, the hub, E6 and E1 (Cowork).
- [ ] After two to four weeks: the Search Console queries containing "zealous", and which URL shows for them (§2.4 rule 6). The rank tracker row.

---

## 5. Files in this folder (planner)

- `plan.md`: this file.
- `plan-work/plan_check.py`: an independent read-only re-sum of the export (totals, hooks, students, Kerala and Gulf, WhatsApp, series).
- `plan-work/plan_variants.py`: the figures under each answer to D26r.
- `plan-work/logo_colour.py`: the logo's colour, `#2c384c`.
- `plan-work/view-ig-light-mockup.jpg` and `view-ig-nobar-light.jpg`: small previews of the inspectors' current mockups (research only).
