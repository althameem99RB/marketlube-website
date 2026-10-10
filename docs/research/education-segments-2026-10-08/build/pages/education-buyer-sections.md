# Hub copy: the six buyer sections on `/industries/education`, and the hub's other push 23 edits

**For:** the push 23 build lead, to paste into the education entry in `src/content/industries/part-1.ts` (`buyerSections`, spec §2.2) and the entry's existing fields (spec §2.1). **Written:** 8 Oct 2026 from `edu-build/spec.md` §2 after a line-by-line fact check against the case studies (main checkout 0b2718f; Drillshore from `drillshore-21` ca12177, Zealous from `zealous-21` 937154b), the plan and today's source reads. **Re-checked 8 Oct 2026, 21:20 to 21:50 IST** against `redesign/midnight` e8aaf25, with push 21 merged and live: every Drillshore, Zealous, DiYES, VONA, TasHeel, Clarix and Xale figure and label below matches the merged `case-studies.ts`; the live hub FAQs and benchmark match §3's "old" text; every internal link is in `scripts/routes.json` or is one of push 23's new routes; `https://www.xale.in/best-academy-crm` answered 200 at 21:25 IST. **Status:** ready to paste. Six wording changes are marked "Changed from the spec", each with its reason: the writer's four, and two from the independent fact check of 8 Oct 2026, 22:00 to 22:45 IST (the schools block no longer says we keep children's faces blurred or out of the frame, which the DiYES page we built doesn't bear out; the Zealous online figures carry the report's dates). Everything else is the spec's text word for word (straight quotation marks set as curly ones, which paste into TypeScript without escaping). The independent fact check is §5 at the end.

**How to read this file.** Each field is a heading with its key in backticks, then the exact text in a fenced block. Links are listed under the text: a link's anchor text must occur exactly once in that text. "Read next" rows render as a link list under the block, never as prose. A generated TypeScript draft of `buyerSections`, built from these blocks by `edu-build/checks/page_blocks.py`, is in `pages/education-buyer-sections.part-1.ts`.

**Where it renders.** A new `BuyerSections` component after `SolutionGrid` in `src/app/industries/[slug]/page.tsx` (between "What we do about it." and the playbook band), only for industries that have `buyerSections`. Each block is an `<article>` with the `id` below, an H3, its paragraphs and its "Read next" list. Ids get `scroll-margin-top` for the fixed nav, so `marketlube.in/industries/education#schools` lands on the block when shared. No images in the blocks.

---

## 1. `buyerSections` header

### `label` (the `SectionIntro` label)

```text
Who we market
```

### `h2`

```text
Which kinds of institutions do you market?
```

### `lead`

```text
We market six kinds of education business, and each one decides, pays and enrols differently. Across the education sector the tools are the same; the order, the timing and the proof are not. Each block below has its own link, so you can send the one that fits.
```

**Changed from the spec:** "Six kinds of education business buy from us" became "We market six kinds of education business". Five of the six have a published client (Skymark and Clarix, Drillshore and VONA, Zealous, DiYES, TasHeel); colleges have none (the colleges block says "We haven't published a college case study yet"), so "buy from us" would claim a college client we can't show. The phrase "education sector" stays here, once, as the plan asks.

---

## 2. `blocks`

### 2.1 `id: "consultancies"` (a card, not a full block)

**`h3`**

```text
Study abroad and education consultancies
```

**`paragraphs`**

```text
Students and their families choose a consultancy over months, and a parent working in the Gulf often pays. For study abroad and admission consultancies we run the reels, ads, destination pages and counselling CRM, and Skymark Education and Clarix Education are two of the consultancies we work for. Our page for them covers timing, budgets and the ad rules.
```

**Changed from the spec:** "We run the reels, ads, destination pages and counselling CRM for study abroad and admission consultancies, Skymark Education and Clarix Education among them" became the two-clause sentence above. As the spec words it, the sentence says we run all four things for both clients, and neither case study claims destination pages or a counselling CRM run by us (Skymark's CRM history is "a CRM our team built for it, which then evolved into Xale"; Clarix's team works its leads in Xale, "as reported by Xale"). Names only, no figures, as CONSENT-REGISTER §3's new row says.

**`button`**

| Text | href |
|---|---|
| Marketing for study abroad consultancies | `/industries/education/study-abroad-consultancies` |

(The island check's hub link to Page 1. Render the card only while Page 1 is indexable.)

### 2.2 `id: "training-institutes"`

**`h3`**

```text
Academies and training institutes
```

**`paragraphs`**

```text
We market institutes. We don't teach marketing courses. For owners of training institutes and career academies selling job-oriented courses, diplomas and short skill programmes to learners after Plus Two or a degree: the learner chooses, a parent often pays, and many have a Gulf job in mind, so batches fill all year, with a push after the results.
```

```text
Our training institute marketing leads with the job the course leads to, stated honestly: ASCI's education guidelines rule out “100%” job claims, and a placement figure needs the batch size beside it. We make Malayalam presenter reels, run course campaigns and the institute's own placement drives separately, and report cost per enquiry by course.
```

```text
Drillshore Academy, an oil and gas training institute in Kochi: its course campaigns brought in 5,761 lead-form enquiries at ₹47 each, one rig-training campaign 2,877 at ₹33 each, and its placement drives 9,602 job applications at ₹5.67 each, counted apart (Meta's count, to 4 Oct 2026). VONA School of Design: 50+ admissions in 45 days from ₹1.5 lakh of Meta ad spend, as our team reports.
```

Fact check: ASCI's education guidelines (read 8 Oct 2026): §4, no "100%" claims "with respect to claims that are abstract and non-quantifiable in nature. For eg: 100% Placement/Job assistance, 100% Job opportunities/ Job oriented courses"; §5(e), "An advertisement stating the number of passing out students placed for jobs shall also state the total number of students passing out from the placed class". Drillshore: the `drillshore-21` case study prints "its course campaigns brought in 5,761 lead-form enquiries at ₹47 each, and its placement drives 9,602 job applications at ₹5.67 each, to 4 Oct 2026" and the rig-training campaign "2,877, at ₹33 each" (`DRILLSHORE_ADS`). VONA: stats "50+ admissions in 45 days" and "₹1.5 lakh of Meta ad spend, media only", both "Reported by our team".

**`readNext`**

| Label | href |
|---|---|
| How to market a training institute | `/blog/how-to-market-a-training-institute` |
| What admission ads can claim | `/blog/education-admission-marketing-kerala` |
| Drillshore Academy case study | `/case-studies/drillshore-academy` |
| VONA School of Design case study | `/case-studies/vona-school-of-design` |
| Xale's CRM for academies | `https://www.xale.in/best-academy-crm` (HTTP 200, 8 Oct 2026, 15:59 IST) |

### 2.3 `id: "coaching-and-tuition"`

**`h3`**

```text
Coaching centres and tuition
```

**`paragraphs`**

```text
Parents choose for school-age students, including families in the Gulf who buy online tuition; students choose for themselves for entrance and PSC coaching. Coaching institute marketing, as we run it, follows the exam calendar and the school term: batch pages with fees and dates, parent-facing reels, demo-class offers and lead forms, and a topper's written consent taken only after the result, as the consumer authority's 2024 coaching guidelines require (they count tuition as coaching). Campaigns for younger students speak to their parents, never to the children.
```

```text
Zealous Learning, one-to-one tuition for classes 5 to 12: on 5 Sep 2026 three hook videos went live for its centres on almost the same budget, and by 4 Oct they had brought 227, 198 and 38 enquiries, at ₹36.74, ₹42.65 and ₹215.23 each (Meta's count). Our team reports scaling the winner up afterwards.
```

```text
Language academies for OET, IELTS and German run on the same batch logic, timed to test dates and overseas recruitment drives. Sports and activity academies, where parents pay and a demo class fills the batch, work the same way.
```

Fact check: CCPA (PIB, 13 Nov 2024): "'Coaching' includes … tuition … but does not include counselling, sports, dance, theatre and other creative activities" (which is why the sports sentence makes no rule claim); students' names or photos only with "written consent … obtained only after the student's success". Zealous: the `zealous-21` case study's summary prints exactly these figures and the line "Our team reports scaling the winner up afterwards"; Zealous is "one-to-one tuition", never a coaching centre. The OET, IELTS and German sentence and the sports and activity sentence are the plan's two one-line mentions.

**`readNext`**

| Label | href |
|---|---|
| Coaching centre marketing strategy | `/blog/coaching-centre-marketing-strategy` |
| Zealous Learning case study | `/case-studies/zealous-learning` |

### 2.4 `id: "schools"`

**`h3`**

```text
Schools and preschools
```

**`paragraphs`**

```text
Parents decide, months before the school year starts; our 2027 admissions calendar has the months for each board. We build admission pages that open on the right grade for each campaign, run parent campaigns that reach Gulf-based parents in their evenings and count campus visits as well as enquiries: lead generation for schools judged by visits and admissions, not form fills. CBSE schools also have to show their fees on their website and the Appendix IX mandatory public disclosure in a prominent place, so we build those as proper pages. Preschool marketing works the same way, for parents of toddlers, with more weight on safety, the daily routine and a visit.
```

```text
DiYES International School, a Cambridge school in Trivandrum taking children from 18 months to Grade 6: the admissions page we built for it has three campaign-matched headlines, four places to enquire and 11 transport routes on a map, and its Google Search ads point to that page, as Google's Ads Transparency Center showed on 29 Sep 2026.
```

**Changed from the spec (three places):**
- Independent fact check (8 Oct 2026): ", and keep children's faces blurred or out of the frame" is gone from the list of what we do (the list now ends "run parent campaigns that reach Gulf-based parents in their evenings and count campus visits as well as enquiries"). Said as our practice, it isn't true of the school work we publish: the DiYES admissions page we designed and built shows the school's real photos of students (`docs/research/diyes-landing.md`: "dark photo of a classroom with students", "student cut-outs on programme and 'why' cards", a "Student Activities & Performances" carousel; the screenshots in our research notes blur them), and Zealous's reels include stock shots of teenagers (`case-studies.ts`, `zealousReel` comment). Children stay out of everything on our own site. If the founder wants the line back, it has to be advice ("we advise keeping children's faces out of ads"), not a description of what we do.
- "We build an admission page for each grade" became "We build admission pages that open on the right grade for each campaign". DiYES, the proof in the next paragraph, has one admissions page whose headline and pre-selected grade change with the campaign link (its case study: "Three hero versions keyed to the campaign link"); "a page for each grade" would contradict the proof beside it.
- "its admissions page has three campaign-matched headlines" became "the admissions page we built for it has three campaign-matched headlines": the case study's published fact ("We designed and built its 2026–27 admissions landing page"), and the proof is ours only if it says so. No numbers, no images, never "runs on Xale".

Fact check: CBSE Circular No. 03 of 5 Mar 2021, clause 2.4.9 (read 8 Oct 2026): the school website "should also have information with regard to fees charged. Mandatory Public Disclosure as per the format available at Appendix-IX shall be uploaded at prominent place on the website." E4's type table splits "CBSE and international schools" from "State-syllabus and aided schools", so "the months for each board" holds. DiYES: stats "4 places to enquire on one page", "11 school transport routes on an interactive map"; word tile "3 headlines, matched to where parents come from"; Google's Ads Transparency Center "lists search ads for school tours and admissions that point to the same page", checked 29 Sep 2026.

**`readNext`**

| Label | href |
|---|---|
| Digital marketing for schools | `/blog/digital-marketing-for-schools` |
| Our 2027 admissions calendar | `/blog/education-marketing-calendar-kerala` |
| Landing page checklist | `/blog/landing-page-checklist` |
| SEO for schools and colleges | `/blog/seo-for-educational-institutions` |
| DiYES International case study | `/case-studies/diyes` |

Preschools are the plan's third one-line mention.

### 2.5 `id: "colleges"`

**`h3`**

```text
Colleges and universities
```

**`paragraphs`**

```text
Students and parents decide together, from the Plus Two results through university registration. Our higher education marketing builds a page for each programme, runs campaigns from results day, offers help with the university's online application as the reason to enquire, and works higher education lead generation through a counselling CRM. Nursing and paramedical colleges get campaigns that name every approval exactly. Parents in the Gulf weigh NRI-quota seats too, so we reach them in their own evenings.
```

```text
We haven't published a college case study yet. The nearest proof is Clarix Education, a college-guidance brand: its guides reached #2 on Google for “best bca colleges in kerala” (our screenshot from Kerala, 2 Oct 2026), which shows what students search before they choose.
```

Fact check: Clarix's verified ranking row, "#2 on Google" for "best bca colleges in kerala", screenshot 2 Oct 2026, 10:16 IST, "Seen on Google from Kerala". Clarix only as a college-guidance brand: never a college's own marketing, never beside Campusways, never JAIN (a Xale customer).

**`readNext`**

| Label | href |
|---|---|
| Digital marketing for colleges and universities | `/blog/digital-marketing-for-colleges` |
| SEO for colleges and schools | `/blog/seo-for-educational-institutions` |
| Our 90-day admission plan | `/blog/education-admission-marketing-kerala` |
| Targeting Gulf NRIs on Facebook and Instagram | `/blog/how-to-target-nris-facebook-ads` |
| Clarix Education case study | `/case-studies/clarix` |

### 2.6 `id: "edtech"`

**`h3`**

```text
Edtech and online academies
```

**`paragraphs`**

```text
Learners and families buy from anywhere, in Kerala and abroad. As an edtech marketing agency we run Malayalam reels, organic growth and paid campaigns split by market, because an enquiry from a Gulf family costs more and has to be judged on its own.
```

```text
TasHeel Moral Academy, an online Quran and Arabic academy: 39,064 Instagram followers on 29 Sep 2026 (a public count), from about 300 at the start, as our team reports. Zealous Learning's online tuition: 124 enquiries from Kerala families at ₹249.63 each and 18 from Gulf families at ₹810.37 each (Meta's count, 13 Jun 2024 to 4 Oct 2026). And Xale, the CRM built by the team behind Marketlube, was on Google's first page for “best edtech industry crm”, searched from Kerala on 2 Oct 2026 (our screenshot).
```

Fact check: TasHeel's case study: "39,064 followers on 29 Sep 2026" (Instagram's public profile data, matched by Social Blade) and "about 300 followers when we started, as our team reports it". Zealous (`zealous-21`): "the five Kerala campaigns brought 124 enquiries at ₹249.63 each, and the six Gulf campaigns 18 at ₹810.37 (one of the six brought none)", Meta's count in the export to 4 Oct 2026. Xale: verified row for "best edtech industry crm", first page, screenshot 2 Oct 2026, from Kerala.

**Changed from the spec (independent fact check, 8 Oct 2026):** the Zealous online label "(Meta's count, to 4 Oct 2026)" became "(Meta's count, 13 Jun 2024 to 4 Oct 2026)". The 124 and the 18 are totals over every online campaign in Zealous's export, and the founder's condition for Zealous's figures is that each is labelled with the report's own dates (`docs/research/zealous-founder-answers-2026-10-07.md`: "every figure is labelled with the report's own dates (13 Jun 2024 to 4 Oct 2026 …)"; `ZEALOUS_ADS.report` is "13 Jun 2024 to 4 Oct 2026"). The hook test above keeps its own dates, 5 Sep to 4 Oct 2026, as the case study prints them. The spec's CONSENT-REGISTER §1 Zealous row (spec §4.1) should carry the same label.

**`readNext`**

| Label | href |
|---|---|
| EdTech marketing strategy | `/blog/edtech-marketing-strategy-india` |
| Social media marketing for educational institutions | `/blog/social-media-marketing-for-educational-institutions` (plain text by itself while E11 is held) |
| TasHeel Moral Academy case study | `/case-studies/tasheel-moral-academy` |
| Zealous Learning case study | `/case-studies/zealous-learning` |
| Xale CRM case study | `/case-studies/xale` |

**Hire phrases** (in sentences, never lists; spec §2.2): "training institute marketing" (2.2), "coaching institute marketing" (2.3), "lead generation for schools" and "preschool marketing" (2.4), "higher education marketing" and "higher education lead generation" (2.5), "edtech marketing agency" (2.6), and "education sector" once (§1). All present in the copy above.

---

## 3. The hub's other push 23 edits (spec §2.1; the entry as pushes 21 and 22 leave it)

### `summary`: one change

Old (live and unchanged by pushes 21 and 22):

```text
for schools, colleges, academies, coaching centres and study-abroad consultancies across Kerala and India
```

New:

```text
for schools, colleges, academies, training institutes, coaching centres and study-abroad consultancies across Kerala and India
```

### FAQ "What does a study-abroad consultancy spend on ads?": remove

It moves word for word to Page 1 (FAQ 1 there, `informational: true`).

### Benchmark `{ value: "6–9 months", label: "lead window we plan before each study-abroad intake" }`: remove

It lives on Page 1 as FAQ 2's first sentence. The two other benchmarks stay; no third is invented.

### FAQ "When should we start admission campaigns?": add a link (text unchanged, stays informational)

```text
link: { text: "Study-abroad consultancies should start six to nine months", href: "/industries/education/study-abroad-consultancies" }
```

The anchor text occurs once in the live answer ("Study-abroad consultancies should start six to nine months before the September and January intakes").

### FAQ "Do you market academies and coaching centres too?": new answer (needs the multi-link FAQ, spec §4.6)

```text
Yes. Our published education work covers an online academy (TasHeel Moral Academy), a new design school (VONA School of Design), an oil and gas training institute (Drillshore Academy), a college-guidance brand (Clarix Education), a study-abroad consultancy (Skymark Education), a Cambridge school (DiYES International) and a tuition brand for classes 5 to 12 (Zealous Learning). For coaching centres and skill academies, from entrance and PSC coaching to OET, IELTS, German, ACCA and aviation courses, the plan runs to each exam's calendar and each batch's start date; the sections on training institutes and on coaching and tuition above show how.
```

| Link text | href |
|---|---|
| coaching centres and skill academies | `/blog/coaching-centre-marketing-strategy` (the live link, kept) |
| training institutes | `#training-institutes` |
| coaching and tuition | `#coaching-and-tuition` |

Checked: the answer merges push 21's two edits (Drillshore's clause from `drillshore-21`, Zealous's from `zealous-21`) with the spec's closing clause; "training institutes" (plural) first occurs in the closing clause (the Drillshore clause has the singular), and each anchor occurs once. The FAQs sit below the new section, so "above" is right.

### `reading` (`src/content/reading.ts`, `education`)

| Field | Value |
|---|---|
| picks | `digital-marketing-for-educational-institutions` (E7), `coaching-centre-marketing-strategy` (E6), `education-marketing-case-studies` (E1), `education-admission-marketing-kerala` (A18) |
| fallbacks | `seo-for-educational-institutions` (C17), `whatsapp-crm-guide`, `click-to-whatsapp-ads-guide`, `cost-per-lead-benchmarks-india-uae` |

### `updated` and its comment

```text
updated: "RELEASE_DAY", // RELEASE_DAY: six buyer sections ('Which kinds of institutions do you market?'), 'training institutes' in the capsule, the study-abroad spend FAQ and the 6–9 months benchmark moved to /industries/education/study-abroad-consultancies, and links from the academies and timing FAQs
```

Unchanged: `title`, `metaDescription`, `h1`, `tagline`, `short` (the "Academy" title is judged on 28 days of data, about 5 Nov), the schema, the gate and the case list (it shows all eight education studies by itself).

---

## 4. Checks run on this copy (8 Oct 2026; `edu-build/checks/`)

Lengths, dashes, banned words, link anchors and word counts: `checks/page_blocks.py` (output `checks/hub-blocks.txt`). 8-word overlap of the six blocks with E7's planned outline and with Page 1: `checks/overlap.py` (output `checks/overlap-page1.txt`; E7's full body is another writer's, so the build lead reruns the pair on E7's file). H2 family: `checks/h2family.mjs` (output `checks/h2family-final.json`).

## Sources read for this copy (8 Oct 2026, IST)

| What | Where | Read |
|---|---|---|
| The education entry as live and as pushes 21 and 22 leave it | `src/content/industries/part-1.ts` (0b2718f), `drillshore-21` and `zealous-21` diffs, `consult-22` (no change to the entry) | 15:50 |
| Drillshore case study | `.claude/worktrees/drillshore-21/src/content/case-studies.ts` (`DRILLSHORE_ADS`, summary), ca12177 | 15:30 |
| Zealous Learning case study | `.claude/worktrees/zealous-21/src/content/case-studies.ts` (`ZEALOUS_ADS`, summary), 937154b | 15:32 |
| DiYES, VONA, TasHeel, Clarix, Xale case studies | `src/content/case-studies.ts` (0b2718f) | 15:20 |
| E4's calendar-by-type table | `src/content/blog/education-marketing-calendar-kerala.md` | 16:05 |
| ASCI education guidelines | https://www.ascionline.in/wp-content/uploads/2023/05/ASCI-GUIDELINES-FOR-EDUCATIONAL-INSTITUTIONS-PROGRAMMES-AND-PLATFORMS.pdf | 15:54 |
| CCPA coaching guidelines (PIB, 13 Nov 2024) | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2073013 | 15:54 |
| CBSE Circular No. 03 of 5 Mar 2021 | https://saras.cbse.gov.in/saras/Circulars/Circular3.pdf (copy: `edu-build/sources/cbse-circular-3-2021.pdf`) | 15:54 |
| xale.in academy CRM page (HTTP status) | https://www.xale.in/best-academy-crm | 15:59 |

---

## 5. Independent fact check (8 Oct 2026, 22:00 to 22:45 IST)

Checked by the push 23 fact-checker for E10, E11 and the page copy, against `redesign/midnight` 79ed1b1 (push 21 merged and live; 79ed1b1 changes only `docs/TASKS.md` after e8aaf25). Downloads and scripts are in `edu-build/fc2/`.

**Sources re-opened today:** ASCI's education guidelines PDF (HTTP 200, 22:00; §4 and §5(e) re-read: "100% Placement/Job assistance, 100% Job opportunities/ Job oriented courses"; "shall also state the total number of students passing out from the placed class"); PIB's release on the 2024 coaching guidelines (200, 22:00: coaching includes tuition and leaves out "counselling, sports, dance, theatre and other creative activities"; consent "obtained only after the student's success"); CBSE Circular No. 03 of 5 Mar 2021 (200, byte-identical; clause 2.4.9: the website "should also have information with regard to fees charged. Mandatory Public Disclosure as per the format available at Appendix-IX shall be uploaded at prominent place on the website"); `https://www.xale.in/best-academy-crm` (200, 22:00); every internal link (all in `scripts/routes.json` or push 23's new routes; each existing one 200 on marketlube.in at 22:09).

**Client facts, against `case-studies.ts` at 79ed1b1:** Drillshore 5,761 lead-form enquiries at ₹47, the rig-training campaign 2,877 at ₹33, the placement drives 9,602 applications at ₹5.67, counted apart, Meta's count to 4 Oct 2026 (`DRILLSHORE_ADS`, as the Drillshore plan prints them); VONA's 50+ admissions in 45 days from ₹1.5 lakh, as our team reports; Zealous's hook test, 227, 198 and 38 at ₹36.74, ₹42.65 and ₹215.23 from 5 Sep to 4 Oct, and "Our team reports scaling the winner up afterwards", with Zealous as "one-to-one tuition" (never a coaching centre); Zealous online, 124 at ₹249.63 and 18 at ₹810.37; DiYES's three campaign-matched headlines, four places to enquire, 11 routes and its Google Search ads (Ads Transparency Center, 29 Sep 2026); TasHeel's 39,064 on 29 Sep 2026 from about 300, reported; Clarix's #2 for "best bca colleges in kerala"; Xale's first-page row for "best edtech industry crm" (2 Oct 2026, from Kerala). All match. The staff-hiring drive (139 at ₹5.48) is used nowhere, as the spec asks.

**Changes:** the schools block no longer says we "keep children's faces blurred or out of the frame" (the DiYES page we built shows its real photos of students); the Zealous online label became "(Meta's count, 13 Jun 2024 to 4 Oct 2026)", the report's dates, as the founder's condition asks. Both are marked "Changed from the spec" above. The TypeScript draft was regenerated with `checks/page_blocks.py` (892 new visible words; all eight hire phrases present; no dashes, no "studio").

**Checks:** H2 family (spec §4.7 code) over 31 education posts plus this H2 and Page 1: worst pair 1, and "Which kinds of institutions do you market?" matches none. 8-word overlap of the six blocks: 2.1% with E9, 1.9% with E1, 1.5% with E6, 1.4% with Page 1, 0% with E7.

**Not verified:** the lead's "We market six kinds of education business" is a scope statement: no college client is published (the colleges block says so), and the line stays as the writer set it. The Social media "Read next" link renders as plain text if E11 is held.

**Status:** ready to paste.
