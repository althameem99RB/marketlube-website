# Push 23 build spec: the education hub's buyer sections, the study abroad page and five posts

**Written 8 Oct 2026, 14:30 to 15:40 IST**, for the push 23 build lead and its writers. Read only outside this folder: nothing in the repo, the worktrees or the live site was changed.

**Status.** The education niches plan is approved: `docs/research/education-segments-2026-10-08/plan.md`, "Founder's answers (8 Oct 2026, ~14:10 IST)" (EQ-1 go; EQ-2 Skymark's CRM history; EQ-12 the consultancy buyer is study abroad and education (admission) consultants; EQ-13 the five posts publish together on release day; other EQs on their defaults), and `docs/TASKS.md` row T10 ("Approved 14:10"). This spec turns the plan, with its "Critic:" edits, into exact copy and exact changes.

**Base.** Build after push 21 (Drillshore T14, Zealous T15, /work T9) and push 22 (consultant release) are merged. Every "old text" below was matched on 8 Oct against the main checkout (`redesign/midnight`, 0b2718f) or, where push 21 changes the file first, the `zealous-21` worktree (3363c50) or `consult-22` (88a65f6). Line numbers move after those merges, so this spec quotes text, not lines.

**Placeholders.** `RELEASE_DAY` = the day push 23 deploys, **2026-10-10** as the placeholder. Every `date`, `updated`, `modified` and changelog line below that says `RELEASE_DAY` takes the real day at build time (CONTENT-AUTHORING §6: a post's `date` is the day it really goes public).

**House rules applied to every line of copy here:** no em dashes and no spaced en dashes; no "best" in a title or H1; Marketlube is a growth partner (or "agency" on money pages), never a studio; no invented fact or figure; client figures only as their case studies print them, with the same label; children never shown; Zealous Learning is "tuition", never a coaching centre; British-leaning plain English (programme, enrol, centre, Plus Two); every external fact in exact copy was read today (sources at the end).

---

## 0. Decisions at a glance

| | Decision |
|---|---|
| Page 1 title | **Study Abroad Marketing for Consultancies in Kerala** (50 characters, absolute). Chosen on the evidence in `demand.md` and `serps.md`, re-checked in Google's suggestions today (§1.1). A written switch rule moves it to "Digital Marketing for Study Abroad Consultants in Kerala" before launch if Google's own first page (Cowork, 9 Oct) shows the wrong crowd (§1.13) |
| Page 1 URL | `/industries/education/study-abroad-consultancies`, breadcrumb Home › Industries › Education › Study abroad consultancies |
| Page 1 proof | Skymark Education (study abroad; every figure "as our team reports"; CRM history in the EQ-2 wording), Clarix Education (admission and career guidance; Meta's count), Xale (ours, disclosed). EQ-11 default: no extra disclosure line |
| Hub | `/industries/education` keeps its title, H1 and meta. New H2 "Which kinds of institutions do you market?" with six blocks and shareable ids: `#consultancies` (a card), `#training-institutes`, `#coaching-and-tuition`, `#schools`, `#colleges`, `#edtech`. The spend FAQ and the "6–9 months" benchmark move to Page 1 |
| Posts | E7 to E11, all `althameem-ali`, category `playbooks`, **all dated RELEASE_DAY (2026-10-10 placeholder) and published together** (EQ-13), each sent for indexing. E9 needs push 21 live (it is due tonight). E11 ships only if Google's first page for its keyword is mostly guides (Cowork, 9 Oct); otherwise four posts ship |
| EQ-2 wording | Skymark "first ran on a CRM our team built for it, which then evolved into Xale" (label: as our team reports). Never "two years on Xale". 17 places change (§4.8) |
| Drillshore and Zealous | Quoted exactly as their built case studies print them: Drillshore 5,761 course enquiries at ₹47, one rig-training campaign 2,877 at ₹33, placement drives 9,602 applications at ₹5.67 (Meta's count, to 4 Oct 2026); Zealous hook test 227, 198 and 38 enquiries at ₹36.74, ₹42.65 and ₹215.23 (Meta's count), "Our team reports scaling the winner up afterwards", account totals labelled with the report's dates, the staff-hiring drive (139 at ₹5.48) only where a page needs it and always apart |
| Rank tracker | K83 to K109 (27 rows; the next free ID after the consultant release's K82; confirm on build day) |
| New lint | `h2-family` (no two education pages or posts share more than two H2s once buyer nouns are stripped), `overlap` (8-word sequences, at most 20%), `island`, §1.4a titles; the post validator accepts nested industry paths as money pages |

---

## 1. Page 1: `/industries/education/study-abroad-consultancies`

### 1.1 The title decision, and the evidence

The plan's default was "Digital Marketing for Study Abroad Consultants in Kerala"; its Critic added "Study Abroad Marketing for Consultancies in Kerala" and preferred it if Google's results show consultancies searching. Google's results page has not been read yet (the Cowork prompt `docs/prompts/cowork-education-volumes-2026-10-09.md`, STEP 4 search 4, is for 9 Oct). On the evidence we have, **the title is "Study Abroad Marketing for Consultancies in Kerala"**:

| Evidence | "study abroad marketing" (chosen head) | "digital marketing for study abroad consultants" (old default) |
|---|---|---|
| Keyword Planner, 1 Sep 2025 to 31 Aug 2026 (`discover-analysis.md` §2) | 10 to 100 a month in India and 10 to 100 in Kerala; top-of-page bids ₹99 to ₹237, among the highest of the study abroad phrases; filed as an institution buyer's phrase ("a few mean studying marketing abroad") | No data |
| Google autocomplete (`demand.md` §5 and `demand-raw/ac-index.json`, 7 Oct) | Suggested under the owners' seeds: 1st under "study abroad agency marketing agency", 3rd under "study abroad marketing agency" and "study abroad agency marketing" | Never suggested, with or without "kerala" |
| Google autocomplete, **re-read today** (8 Oct, 14:40 IST, India settings) | A known query: typing it lists the phrase itself first, then "jobs", "programs", "strategies", "internships" and "market size in india". So the bare phrase is mixed: owners and analysts beside students and job seekers | Typing it returns nothing at all: Google does not know it as a query |
| Results pages (`serps.md` §2, §3.3, appendix; DuckDuckGo and Brave, not Google) | The bare phrase was not read. The owner wording "study abroad consultancy marketing" returned 6 study abroad agency pages and 3 guides in 10 (a distinct owner intent); "study abroad marketing agency in kerala" returned students' lists and consultancies' own sites (the "agency in kerala" tail reads as a student) | Five thin Kerala agency pages rank for it (Redsharc, Kerala Digital Marketing, Ztatus, Nestsoft twice): the intent exists, though nobody types these exact words |
| Wording rules (`discover-analysis.md` §4) | Puts the business after "for" and keeps "consultancies" beside "study abroad" (rule 5), which separates it from the student search "digital marketing study abroad" | Ends in "Study Abroad Consultants in Kerala", itself a big student search |

So the chosen title carries the only measured and suggested phrase, with "for Consultancies in Kerala" telling Google and a family which side of the phrase this page is on. The old default's wording still matters, because the five Kerala pages show the intent: it goes into H2 2 ("What does our digital marketing for study abroad consultants cover?"), and "study abroad digital marketing agency" (A-graded) goes into the capsule. The risk, a student-heavy bare phrase, is handled by the audience line under the capsule and by the switch rule in §1.13.

### 1.2 Head

| Field | Exact copy | Length |
|---|---|---|
| `title` | Study Abroad Marketing for Consultancies in Kerala | 50, absolute (63 with the suffix, so no suffix) |
| `tagline` (display line in the H1) | Study abroad. | |
| `h1` (kicker, inside the same H1) | Study abroad marketing in Kerala for overseas education and admission consultancies | 83 |
| `metaDescription` | Study abroad marketing for consultancies in Kerala: reels, Meta ads, pages and a CRM. We make Skymark 60+ videos a month, as our team reports. Plan your intake. | 160 |
| `summary` (answer capsule, three sentences, 84 words) | Marketlube is a study abroad digital marketing agency in Calicut for consultancies across Kerala: the overseas education firms that send students abroad and the admission consultants who guide them at home. One team makes the reels, runs the Meta and Google ads, builds the destination pages and sets up the counselling CRM, each timed to the intake you are selling. Our work includes Skymark Education, a study abroad consultancy with six offices across Kerala, and Clarix Education, a college-guidance consultancy in Kochi and Calicut. | |
| `audience` (one short paragraph under the capsule) | This page is for owners and marketing heads of study abroad and admission consultancies, and it is one part of our education marketing work. We market consultancies; we don't place students or teach marketing courses. | link: "education marketing work" → `/industries/education` (the first link to the hub, inside the first 150 words) |
| Hero visual | Our Skymark reel frames, `/case-studies/skymark/reel-frames.webp`, with the Skymark case study's alt and caption ("Frames from three of our Skymark reels: a country, a course and an event"). Adults only | |
| Primary CTA | "Plan your next intake" → `/contact`; the second button is the existing WhatsApp path, message "study abroad marketing" | |

The capsule names Google ads as part of the offer only. No Google Ads work is claimed for Skymark anywhere on the page.

### 1.3 Sections (content-supplied H2s, in this order)

**Section `how-families-choose`. H2: How do Kerala families choose a consultancy?**

> Slowly, and together, in our experience. The student usually starts, watching reels about countries, courses, costs and visas for months before a first call. A parent, often one working in the Gulf, pays the fees and wants to meet a counsellor before anything is signed.
>
> The word "consultancy" works against you on its own. When we checked Google's suggestions on 8 October 2026, "consultancy in kerala" completed first to "for abroad jobs", and the education meaning came later. That is why every ad and page we write for you says "study abroad" in its first line and names the country: a family looking for an overseas job agency scrolls past, and a student planning a degree stops.
>
> And a cheap lead is not the goal. What matters to a consultancy is how many students sit down with a counsellor and how many files get opened, so that is what we report on, every week.

**Section `what-we-run`. H2: What does our digital marketing for study abroad consultants cover?**

Lead: "Everything from the first reel to the counselling desk, run by one team in Calicut, so the reel, the ad, the page and the counsellor tell a family the same thing."

Items (title, body, service link; the template renders each with its service chip):

| Title | Body | Service |
|---|---|---|
| A video engine | Short videos that each answer one student question, with the question on screen in the first second: a country, a course, a cost or a visa step. Presenters talk to camera in Malayalam, with course and country names in English. | `video-production` |
| Social creatives | Posters, carousels and stories for every intake, scholarship and deadline, in the same look as the reels, so a family recognises you before they read the name. | `social-media-marketing` |
| Meta and Google ads | Lead forms and chat ads on Meta, with students and parents in separate ads, and Google Search ads for a country and a course searched from a Kerala town. We plan the budget per destination and per intake. | `performance-marketing` |
| Destination and course pages | A page for each country and each course you place students in, with costs, entry requirements and a "last checked" date, so enquiries keep coming in the weeks the ads are paused. | `seo` |
| A website for the whole family | A site a parent working in Dubai or Doha can use on a phone: who you are, which countries you cover, your offices and counsellors, and one way to book a session. | `web-development` |
| Seminars and conclaves | Video before an event to fill the room, and after it to show the room to everyone who missed it, as we did for Skymark's Abroad Edu Conclave. | `video-production` |
| A counselling CRM | Every enquiry in one place with an owner and a next step, and one record per student with a track for each university application. | `crm-development` |

**Section `proof`. H2: What has this looked like for Skymark and Clarix?**

Intro: "Skymark sends students abroad; Clarix guides them to colleges in India. Both sell a decision a family has to trust, which is why the work looks alike. Every figure carries a label saying who measured it."

Two proof cards (§1.4), then the Xale line (§1.4).

**Section `cost-and-reporting`. H2: What will it cost, and how will we know it's working?**

> Two costs, kept apart. The media budget goes to Meta and Google, planned per destination and per intake, with a share held back for the weeks before deadlines, when enquiries get dearer. In Clarix's admission season, an enquiry from a lead-form ad launched in February cost ₹120, and one from an ad launched in May ₹374 (Meta's count, on the ads that brought enquiries in). Our fee is separate, agreed after a call, and never mixed into the media figures.
>
> You'll know it's working from a weekly report in the terms a consultancy runs on: enquiries, counselling sessions booked and files opened, by destination and campaign, each with its cost. Cost per lead tells us where to look; cost per counselling session and per file opened tell us what worked.
>
> For the dates, our education marketing calendar maps Kerala's season; for strategy country by country, see our education consultancy marketing guide; and for running intakes in a CRM, Xale's guide to intake season planning.

Links: "education marketing calendar" → `/blog/education-marketing-calendar-kerala`; "education consultancy marketing guide" → `/blog/education-consultancy-marketing-strategy`; "intake season planning" → `https://www.xale.in/blog/intake-season-planning-for-consultancies` (curl it for a 200 on build day).

**Section `ad-rules`. H2: Will our ads stay within the visa and claims rules?**

> Yes: nothing runs until it passes. We hold every ad to the standard ASCI sets for education advertising: no promised admission, job or salary that can't be proved, no "100%" claims about things nobody can measure, and results only from the latest completed academic year.
>
> Visa rules change by country and by date, so every visa fact in an ad or on a page carries the date we last checked it. And if you run IELTS or language classes, their ads also fall under the consumer authority's 2024 coaching guidelines. Our education consultancy marketing guide sets out the rules with their sources, and a table of risky claims with safer wording.

Link: "education consultancy marketing guide" → `/blog/education-consultancy-marketing-strategy`. (ASCI facts: its guidelines for educational institutions, programmes and platforms, §3, §4 and §5(a), read today. This section summarises; E2's "What can a consultancy's ads promise?" keeps the detail, never copied here.)

**Section `crm`. H2: Which CRM will our counsellors work in?**

> Yours, or Xale. Xale is the CRM built by the team behind Marketlube, so we say so: one record per student, a separate track for each university application, and Meta lead forms and WhatsApp coming straight in. If your team already works in another CRM, we connect your forms and ads to it instead, and the weekly report stays the same.
>
> Follow-up cadences, old leads and the questions a lead form should ask are covered on Xale's own site, so we don't repeat them here: start with Xale's page for study abroad teams.

Link: "Xale's page for study abroad teams" → `https://www.xale.in/best-study-abroad-crm` (never "crm" in our title, H1 or keyword; the anchor stays descriptive).

**FAQ section.** Heading (content-supplied, marked `data-lint-h2="skip"` by the template): "Questions consultancies ask us". Items in §1.5.

**Closing line** (just above the CTA): "Not a consultancy? Our education marketing page covers schools, colleges, academies, training institutes and coaching centres." Link: "education marketing page" → `/industries/education`.

### 1.4 Proof cards and the Xale line

**Card 1** (eyebrow "Study abroad"; links: "Read the Skymark Education case study" → `/case-studies/skymark-education`, "See the reels" → `/work/skymark-reels`):

> Skymark Education is a study abroad consultancy with six offices across Kerala, from Trivandrum to Kannur. We make its video and social creatives, more than 60 a month, and run its Meta ads, with over ₹15 lakh of Meta ad spend behind them, as our team reports. We filmed its Abroad Edu Conclave and designed skymark.in. Skymark first ran on a CRM our team built for it, which then evolved into Xale, as our team reports.

| Value | Label (as the case study prints it) | Source line |
|---|---|---|
| 60+ | video creatives a month | Reported by our team, Sep 2026 |
| ₹15+ | lakh of Meta ad spend, media only | Reported by our team, Sep 2026 (no period) |
| 2,042 | Google reviews across Skymark's six offices, rated 4.6 to 4.9 | Our sum of Google Maps counts, 30 Sep 2026. Skymark's own standing, not a result we claim |

**Card 2** (eyebrow "Admission and career guidance"; link: "Read the Clarix Education case study" → `/case-studies/clarix`):

> Clarix Education helps Class 12 students and their parents choose a college, a course and a career, from offices in Kochi and Calicut. Its Meta ads brought in 1,466 lead-form enquiries in the 2026 admission season, at ₹262 each on the 87 ads that brought enquiries in. One idea, "Build your career", run as eight ads, brought 742 of them at ₹215 each, and its version for parents brought 145 at ₹185.

| Value | Label | Source line |
|---|---|---|
| 1,466 | lead-form enquiries from Meta ads in the 2026 admission season | Meta's count, Clarix's export to 3 Oct 2026 |
| ₹262 | per enquiry, on the 87 ads that brought enquiries in | Meta's count |
| #2 | on Google for "best bca colleges in kerala" | Our screenshot from Kerala, 2 Oct 2026 |

**Xale line** (under the cards; link "Read the Xale case study" → `/case-studies/xale`):

> Skymark runs on Xale today, and Clarix's team works its leads in it, as reported by Xale. Xale is the CRM built by the team behind Marketlube: 1,000+ users and 5 lakh+ leads (Xale's own figures, October 2026). On Google, searched from Kerala on 2 October 2026, xale.in was on the first page for "best study abroad industry crm" (our screenshot).

Never on this page: Skymark's ad claims, its counters, any Skymark lead, enquiry or admission number, any figure from Skymark's Xale workspace (CONSENT-REGISTER §9), Xale's customer strip, "built skymark.in", Clarix's universities or programmes, Clarix beside Campusways.

### 1.5 FAQs

| # | Question | Answer (exact) | Markup |
|---|---|---|---|
| 1 | What does a study-abroad consultancy spend on ads? | Most start between ₹60,000 and ₹1.5 lakh a month in media for two or three destination countries, plus a flat management fee. Cost per lead swings widely by country and course, so we report cost per counselling session and per file opened. Those are the numbers that actually drive revenue. | `informational: true` (moved word for word from the hub) |
| 2 | How early should we start marketing for an intake? | Six to nine months before it: that is the lead window we plan before each study abroad intake. Families take months to decide, and in the accounts we run, enquiries cost more as deadlines close in. Deadlines differ by country and course, so check each one's official dates; our education marketing calendar maps Kerala's own season. Link: "education marketing calendar" → `/blog/education-marketing-calendar-kerala` | `informational: true` (carries the moved "6–9 months" benchmark) |
| 3 | Do you work with admission and career-guidance consultancies too? | Yes. Clarix Education, which helps Class 12 students and their parents choose a college, a course and a career in India, is one of them; its case study shows the Meta ads, the website and the search work. The job is much the same as for study abroad: one family decision, a counsellor and a season to time it to. Link: "its case study" → `/case-studies/clarix` | none (hiring) |
| 4 | Do we have to move our leads to Xale? | No. Xale is the CRM built by the team behind Marketlube, and Skymark and Clarix both work in it, but we can connect your ads and forms to the CRM you already use and report from there. | none |
| 5 | Can you also market our IELTS or language classes? | Yes. A language class sells like a batch, with a start date, a test date and a fee, so its campaigns run to those dates. Those ads also fall under the consumer authority's 2024 coaching guidelines, which count tuition as coaching and cover centres with more than fifty students: no guaranteed scores or selections, and a student's name or photo only with written consent taken after their result. We haven't published a case study for a language class yet. | none |
| 6 | Do you work with consultancies outside Kerala, or in the Gulf? | Yes, across India, from our office in Calicut. Many of the parents who pay work in the Gulf, so their campaigns run in Gulf evenings; our guide to targeting Gulf NRIs on Facebook and Instagram covers how. We don't have an office in the Gulf. Link: "targeting Gulf NRIs on Facebook and Instagram" → `/blog/how-to-target-nris-facebook-ads` | none |

Two informational answers, so FAQPage markup carries exactly those two.

### 1.6 CTA and reading list

- CTA band: eyebrow "Study abroad marketing"; title "Plan your next intake."; lead "Tell us which countries and intakes you're selling and what a counselling session is worth to you. We'll come back with a plan in writing, built as one team in Calicut so every rupee you spend has to earn its keep."
- Reading list, title "Reading for consultancy teams.": picks `education-consultancy-marketing-strategy`, `education-marketing-calendar-kerala`, `convert-enquiries-into-admissions`, `cost-per-lead-benchmarks-india-uae`.

### 1.7 Schema (JSON-LD, one graph)

- `Service`: `@id` `https://marketlube.in/industries/education/study-abroad-consultancies#service`; `name` "Study Abroad Marketing for Consultancies in Kerala"; `serviceType` "Study abroad consultancy marketing"; `audience` `{ "@type": "BusinessAudience", "audienceType": "Study abroad and education consultancies" }`; `provider` `{ "@id": "https://marketlube.in/#organization" }`; `areaServed` `{ "@type": "State", "name": "Kerala", "containedInPlace": { "@type": "Country", "name": "India" } }`; `url` the page; `hasOfferCatalog` an `OfferCatalog` whose `itemListElement` is one `Offer` per §1.3 item (`itemOffered` a `Service` with that item's title), no prices.
- `ItemList` of the two case studies shown (Skymark, Clarix), as `industryProjectsJsonLd` does.
- `BreadcrumbList` (Home, Industries, Education, Study abroad consultancies), from the `PageHero` crumbs.
- `FAQPage` with FAQs 1 and 2 only.
- No `Review`, `AggregateRating`, `Course` or `VideoObject` (the hero is stills).

### 1.8 Share card, sitemap, llms.txt, /industries

- Share card: `src/app/industries/[slug]/[segment]/opengraph-image.tsx` with `segmentCard()` in `src/components/og/pageCard.tsx`: the title on the education colour tile with the word "Study abroad"; alt "Study abroad marketing for consultancies in Kerala, by Marketlube". Widen `SEGMENT_OG` in `src/lib/seo.ts` to match `^/industries/[^/]+/[^/]+$` (keep push 22's additions), or the default image silently replaces the card.
- Sitemap: in `src/lib/indexable.ts`, indexable segments join the `industries` group with `lastmod` from the segment's `updated` (RELEASE_DAY).
- `llms.txt`: one line under the education line: `- [Study abroad marketing for consultancies in Kerala](https://marketlube.in/industries/education/study-abroad-consultancies): reels, Meta and Google ads, destination pages and a counselling CRM for study abroad and admission consultancies; work for Skymark Education and Clarix Education.`
- `/industries` (optional, recommended): a small sub-link under the Education tile, "Study abroad consultancies", only while the page is indexable.

### 1.9 Links in and out

| Into Page 1, from | Anchor (exact) |
|---|---|
| Hub `#consultancies` card button | Marketing for study abroad consultancies |
| Hub FAQ "When should we start admission campaigns?" | Study-abroad consultancies should start six to nine months |
| E2, disclosure paragraph (its first money link, moved from the hub) | marketing for study abroad and admission consultancies |
| E2, budget paragraph | page for study abroad consultancies |
| E1, Skymark section | our work for study abroad consultancies |
| E1, Clarix section | study abroad and admission consultancies |
| E4, type table, first cell | Study abroad consultancies |
| E5, routine table, first cell | Study abroad |
| Skymark and Clarix case studies, `CaseCredits` | Study abroad and admission consultancies |
| `llms.txt`, sitemap, `/industries` sub-link | as §1.8 |

No anchor is the title's exact phrase, so exact-match anchors stay at 0 of 10. Out of Page 1: the hub (breadcrumb, audience line, closing line), the Skymark, Clarix and Xale case studies, `/work/skymark-reels`, six service pages, E2 (twice), E4 (twice), C22, the reading list (E2, E4, E5, A9), and two xale.in pages.

### 1.10 Gate, intent record and day 90

- **Content gate: passes today.** Two published client case studies tagged `study-abroad-consultancies` (Skymark, Clarix) and six proof points: the two case studies, `/work/skymark-education-website`, `/work/skymark-reels`, `/work/clarix-education-seo` and the Clarix brand study. Xale is product proof only and never counts toward the two clients.
- **Code gate** (`src/lib/gates.ts`): `SEGMENT_MIN_CLIENTS = 2`, `SEGMENT_MIN_PROOF = 3`; `segmentProof(seg)` keeps indexable `kind: "Client"` case studies in the segment's industry tagged with it, plus real projects and indexable brand studies whose client is one of those case studies; concepts, proposals and Xale's customers never count. `segmentIndexable(seg)` is false below the gate: noindex, out of both sitemaps, `llms.txt`, the hub's card and `/industries`. Below-gate entries are not added to `segments.ts` at all (nothing placeholder in production); the code gate is the safety net if a case study is later unpublished.
- **Intent record** (the entry's required `intentCheck`, mirrored in SEO-KEYWORDS §1.4a): date 2026-10-08; source "serps.md (DuckDuckGo 7 Oct: 'study abroad consultancy marketing' 6 study abroad agency pages and 3 guides in 10; 'digital marketing for study abroad consultants kerala' five Kerala agency pages), demand.md §5, discover-analysis.md §2, Google autocomplete re-read 8 Oct 14:40 IST"; `googleRead` filled in from the 9 Oct Cowork report (STEP 4 search 4) when it lands.
- **Day 90** (about 8 to 10 January 2027): a third consultancy case study, or the page folds back into the hub with a 301 and its links are restored there. One logged 90-day extension is allowed if Search Console shows the page earning clicks for its own queries by then.

### 1.11 Length and overlap (computed on this copy, 8 Oct)

- Visible copy about 1,690 words with the FAQs and stat labels; capsule 84 words.
- 8-word sequences shared with the hub as it will stand after this push: 18 of 1,676 (1.1%: Xale's fixed wording and the moved FAQ's question). With E2: 18 of 1,676 (1.1%). Both far under the 20% bar. Script: `edu-build/` in this scratchpad (`page1.json`, `hub.json`).

### 1.12 The page content model (for `src/content/industries/segments.ts`)

`IndustrySegment` (in `src/content/types.ts`) carries the plan's required fields and, per the Critic's H2 rule, supplies its own H2s: `industry`, `slug` (`SegmentSlug`), `name` ("Study abroad consultancies"), `creditLabel` ("Study abroad and admission consultancies"), `keyword` ("study abroad marketing"), `title`, `metaDescription`, `tagline`, `h1`, `summary`, `audience { text, link }`, `hero` (media), `sections: { id, h2, body, items?, links? }[]`, `proof: { caseStudy, eyebrow, body, stats, links }[]`, `xale { text, links }`, `faqTitle`, `faqs: FAQ[]`, `cta { eyebrow, title, lead }`, `closing { text, link }`, `reading { picks }`, `services`, `intentCheck { date, source, googleRead? }`, `gate { day90, extension? }`, `updated` (RELEASE_DAY). `SegmentSlug` = `"study-abroad-consultancies" | "training-institutes" | "coaching-and-tuition" | "schools" | "colleges"`; only the first has an entry.

### 1.13 The switch rule, and the fallback copy

If the 9 Oct Cowork report shows **fewer than 3 consultancy-marketing pages (agency or guide pages written for consultancies) in Google's first 10 for "study abroad marketing"** (mostly university programmes, student pages or jobs), build with this block instead. If the report has not landed when the build starts, ship §1.2 as written: the page has no history, and the day-28 review (about 5 Nov) reads Search Console before any retitle (PRACTICES §10).

| Field | Fallback copy |
|---|---|
| `title` | Digital Marketing for Study Abroad Consultants in Kerala (56, absolute) |
| `h1` | Digital marketing for study abroad consultants and admission consultancies in Kerala (84) |
| `metaDescription` | Digital marketing for study abroad consultants in Kerala: reels, ads and a CRM. We make Skymark 60+ videos a month, as our team reports. Plan your next intake. (159) |
| `summary`, first sentence | Marketlube is a study abroad digital marketing agency in Calicut, and our study abroad marketing serves consultancies across Kerala: the overseas education firms that send students abroad and the admission consultants who guide them at home. |
| H2 2 | What does our study abroad marketing cover? |
| Registry | §1.4a primary becomes "digital marketing for study abroad consultants (kerala)"; tracker K83 drops to P2 and K84 rises to P1 |

---

## 2. The hub: `/industries/education`

### 2.1 Edits to what is there (after pushes 21 and 22 merge)

| Field | Change |
|---|---|
| `title`, `metaDescription`, `h1`, `tagline`, `short` | Unchanged (the "Academy" title is judged on 28 days of data, about 5 Nov) |
| `summary` | "for schools, colleges, academies, coaching centres and study-abroad consultancies across Kerala and India" → "for schools, colleges, academies, **training institutes,** coaching centres and study-abroad consultancies across Kerala and India" (one change) |
| FAQ "What does a study-abroad consultancy spend on ads?" | Removed here; it moves word for word to Page 1 (§1.5, FAQ 1) |
| Benchmark `{ value: "6–9 months", label: "lead window we plan before each study-abroad intake" }` | Removed here; it lives on Page 1 as FAQ 2's first sentence. The two other benchmarks stay; no third is invented |
| FAQ "When should we start admission campaigns?" | Text unchanged; add `link: { text: "Study-abroad consultancies should start six to nine months", href: "/industries/education/study-abroad-consultancies" }`. Stays informational |
| FAQ "Do you market academies and coaching centres too?" (as push 21 leaves it, with Drillshore and Zealous) | New answer: "Yes. Our published education work covers an online academy (TasHeel Moral Academy), a new design school (VONA School of Design), an oil and gas training institute (Drillshore Academy), a college-guidance brand (Clarix Education), a study-abroad consultancy (Skymark Education), a Cambridge school (DiYES International) and a tuition brand for classes 5 to 12 (Zealous Learning). For coaching centres and skill academies, from entrance and PSC coaching to OET, IELTS, German, ACCA and aviation courses, the plan runs to each exam's calendar and each batch's start date; the sections on training institutes and on coaching and tuition above show how." Links (needs the multi-link FAQ, §4.6): "coaching centres and skill academies" → `/blog/coaching-centre-marketing-strategy` (kept), "training institutes" → `#training-institutes`, "coaching and tuition" → `#coaching-and-tuition` |
| Reading list (`src/content/reading.ts`, `education`) | picks `digital-marketing-for-educational-institutions` (E7), `coaching-centre-marketing-strategy` (E6), `education-marketing-case-studies` (E1), `education-admission-marketing-kerala` (A18); fallbacks `seo-for-educational-institutions` (C17), `whatsapp-crm-guide`, `click-to-whatsapp-ads-guide`, `cost-per-lead-benchmarks-india-uae` |
| `updated` | RELEASE_DAY, comment: "RELEASE_DAY: six buyer sections ('Which kinds of institutions do you market?'), 'training institutes' in the capsule, the study-abroad spend FAQ and the 6–9 months benchmark moved to /industries/education/study-abroad-consultancies, and links from the academies and timing FAQs" |
| Schema, gate, case list | Unchanged (`industryServiceJsonLd`; indexable; the case list shows all eight education studies by itself) |

### 2.2 The new section (between "What we do about it." and the playbook band)

- `SectionIntro` label: "Who we market"
- **H2: Which kinds of institutions do you market?**
- Lead: "Six kinds of education business buy from us, and each one decides, pays and enrols differently. Across the education sector the tools are the same; the order, the timing and the proof are not. Each block below has its own link, so you can send the one that fits."

Each block is an `<article>` with the id below, an H3, its paragraphs, its proof paragraph and a short "Read next" link list (rendered as links, not prose). Ids get `scroll-margin-top` for the fixed nav, so `marketlube.in/industries/education#schools` lands on the block when shared on WhatsApp.

**`#consultancies` (a card, not a full block). H3: Study abroad and education consultancies**

> Students and their families choose a consultancy over months, and a parent working in the Gulf often pays. We run the reels, ads, destination pages and counselling CRM for study abroad and admission consultancies, Skymark Education and Clarix Education among them. Our page for them covers timing, budgets and the ad rules.

Button: "Marketing for study abroad consultancies" → `/industries/education/study-abroad-consultancies` (the island check's hub link). Names only on the card, no figures.

**`#training-institutes`. H3: Academies and training institutes**

> We market institutes. We don't teach marketing courses. For owners of training institutes and career academies selling job-oriented courses, diplomas and short skill programmes to learners after Plus Two or a degree: the learner chooses, a parent often pays, and many have a Gulf job in mind, so batches fill all year, with a push after the results.
>
> Our training institute marketing leads with the job the course leads to, stated honestly: ASCI's education guidelines rule out "100%" job claims, and a placement figure needs the batch size beside it. We make Malayalam presenter reels, run course campaigns and the institute's own placement drives separately, and report cost per enquiry by course.
>
> Drillshore Academy, an oil and gas training institute in Kochi: its course campaigns brought in 5,761 lead-form enquiries at ₹47 each, one rig-training campaign 2,877 at ₹33 each, and its placement drives 9,602 job applications at ₹5.67 each, counted apart (Meta's count, to 4 Oct 2026). VONA School of Design: 50+ admissions in 45 days from ₹1.5 lakh of Meta ad spend, as our team reports.

Read next: "How to market a training institute" → `/blog/how-to-market-a-training-institute` · "What admission ads can claim" → `/blog/education-admission-marketing-kerala` · "Drillshore Academy case study" → `/case-studies/drillshore-academy` · "VONA School of Design case study" → `/case-studies/vona-school-of-design` · "Xale's CRM for academies" → `https://www.xale.in/best-academy-crm`

**`#coaching-and-tuition`. H3: Coaching centres and tuition**

> Parents choose for school-age students, including families in the Gulf who buy online tuition; students choose for themselves for entrance and PSC coaching. Coaching institute marketing, as we run it, follows the exam calendar and the school term: batch pages with fees and dates, parent-facing reels, demo-class offers and lead forms, and a topper's written consent taken only after the result, as the consumer authority's 2024 coaching guidelines require (they count tuition as coaching). Campaigns for younger students speak to their parents, never to the children.
>
> Zealous Learning, one-to-one tuition for classes 5 to 12: on 5 Sep 2026 three hook videos went live for its centres on almost the same budget, and by 4 Oct they had brought 227, 198 and 38 enquiries, at ₹36.74, ₹42.65 and ₹215.23 each (Meta's count). Our team reports scaling the winner up afterwards.
>
> Language academies for OET, IELTS and German run on the same batch logic, timed to test dates and overseas recruitment drives. Sports and activity academies, where parents pay and a demo class fills the batch, work the same way.

Read next: "Coaching centre marketing strategy" → `/blog/coaching-centre-marketing-strategy` · "Zealous Learning case study" → `/case-studies/zealous-learning`

(The OET, IELTS and German sentence and the sports and activity academies sentence are the plan's two one-line mentions. CCPA's guidelines exclude sports, dance and theatre from "coaching", which is why that sentence makes no rule claim. Zealous is "one-to-one tuition", never a coaching centre.)

**`#schools`. H3: Schools and preschools**

> Parents decide, months before the school year starts; our 2027 admissions calendar has the months for each board. We build an admission page for each grade, run parent campaigns that reach Gulf-based parents in their evenings, count campus visits as well as enquiries, and keep children's faces blurred or out of the frame: lead generation for schools judged by visits and admissions, not form fills. CBSE schools also have to show their fees on their website and the Appendix IX mandatory public disclosure in a prominent place, so we build those as proper pages. Preschool marketing works the same way, for parents of toddlers, with more weight on safety, the daily routine and a visit.
>
> DiYES International School, a Cambridge school in Trivandrum taking children from 18 months to Grade 6: its admissions page has three campaign-matched headlines, four places to enquire and 11 transport routes on a map, and its Google Search ads point to that page, as Google's Ads Transparency Center showed on 29 Sep 2026.

Read next: "Digital marketing for schools" → `/blog/digital-marketing-for-schools` · "Our 2027 admissions calendar" → `/blog/education-marketing-calendar-kerala` · "Landing page checklist" → `/blog/landing-page-checklist` · "SEO for schools and colleges" → `/blog/seo-for-educational-institutions` · "DiYES International case study" → `/case-studies/diyes`

(Preschools are the plan's third one-line mention.)

**`#colleges`. H3: Colleges and universities**

> Students and parents decide together, from the Plus Two results through university registration. Our higher education marketing builds a page for each programme, runs campaigns from results day, offers help with the university's online application as the reason to enquire, and works higher education lead generation through a counselling CRM. Nursing and paramedical colleges get campaigns that name every approval exactly. Parents in the Gulf weigh NRI-quota seats too, so we reach them in their own evenings.
>
> We haven't published a college case study yet. The nearest proof is Clarix Education, a college-guidance brand: its guides reached #2 on Google for "best bca colleges in kerala" (our screenshot from Kerala, 2 Oct 2026), which shows what students search before they choose.

Read next: "Digital marketing for colleges and universities" → `/blog/digital-marketing-for-colleges` · "SEO for colleges and schools" → `/blog/seo-for-educational-institutions` · "Our 90-day admission plan" → `/blog/education-admission-marketing-kerala` · "Targeting Gulf NRIs on Facebook and Instagram" → `/blog/how-to-target-nris-facebook-ads` · "Clarix Education case study" → `/case-studies/clarix`

**`#edtech`. H3: Edtech and online academies**

> Learners and families buy from anywhere, in Kerala and abroad. As an edtech marketing agency we run Malayalam reels, organic growth and paid campaigns split by market, because an enquiry from a Gulf family costs more and has to be judged on its own.
>
> TasHeel Moral Academy, an online Quran and Arabic academy: 39,064 Instagram followers on 29 Sep 2026 (a public count), from about 300 at the start, as our team reports. Zealous Learning's online tuition: 124 enquiries from Kerala families at ₹249.63 each and 18 from Gulf families at ₹810.37 each (Meta's count, to 4 Oct 2026). And Xale, the CRM built by the team behind Marketlube, was on Google's first page for "best edtech industry crm", searched from Kerala on 2 Oct 2026 (our screenshot).

Read next: "EdTech marketing strategy" → `/blog/edtech-marketing-strategy-india` · "Social media marketing for educational institutions" → `/blog/social-media-marketing-for-educational-institutions` (plain text by itself if E11 is held) · "TasHeel Moral Academy case study" → `/case-studies/tasheel-moral-academy` · "Zealous Learning case study" → `/case-studies/zealous-learning` · "Xale CRM case study" → `/case-studies/xale`

**Counts.** Lead 49 words; consultancies card 57; training 180; coaching 178; schools 164; colleges 129; edtech 128: about 890 new words, the hub going from about 1,140 to about 2,000. Hire phrases sit in sentences, never lists: "training institute marketing", "coaching institute marketing", "lead generation for schools", "preschool marketing", "higher education marketing", "higher education lead generation", "edtech marketing agency", and "education sector" once.

**Rendering.** Content on the education entry (`buyerSections` in `src/content/industries/part-1.ts`: `{ label, h2, lead, blocks: { id, h3, card?, paragraphs, readNext: { label, href }[], button? }[] }`), drawn by a new `BuyerSections` component placed after `SolutionGrid` in `src/app/industries/[slug]/page.tsx`, rendered only for industries that have it. Moving a block to its own page later is a content move. No images in the blocks.

---

## 3. The five posts

**Shared for E7 to E11.** Author `althameem-ali` (the plan names no other byline). Category `playbooks`. `industries: ["education"]`. `date: "2026-10-10"` (RELEASE_DAY placeholder), all five the same day at 09:00 IST, set by hand (EQ-13: "Post it all together"); after deploy, Cowork requests indexing for each, plus Page 1 and the hub (seven URLs, inside the daily quota). A "Quick answer" block, then a disclosure line, then the money-page link within the first 150 words. 1,800 to 2,600 words. Provenance line by the template. No "agency" in the title, H1 or keyword; no course-seeker words (course, certification, training on its own, placement, near me, fees, syllabus) in the title or description. H2s are buyers' questions, none another education post already asks (checked with the `h2-family` prototype, §4.7). Where another post owns ground, one line and a link. One first-party element that needs no client consent. Client facts only as their case studies print them, with a CONSENT-REGISTER §7 row first (§4.1). No images except where stated (so no child is ever shown). FAQ sections hold informational questions only. Every external fact is read on the writing day, linked and dated. Refresh class: guide, quarterly. `tags` and `cover` as listed; covers stay the education blue (`from: "#1f48ff", to: "#8fa8ff"`). Validator, dash check and lint before merge.

### 3.1 E7 `digital-marketing-for-educational-institutions`

| Field | Value |
|---|---|
| Title | Digital Marketing for Educational Institutions in Kerala (56) |
| Description | Digital marketing for educational institutions in Kerala: what students search by type, what to build before ads, which ads bring enquiries and what to measure. (160) |
| Keyword | digital marketing for educational institutions: Keyword Planner 100 to 1K a month in India, 10 to 100 in Kerala; autocomplete A |
| Secondary | marketing for educational institutions (10 to 100 both) · marketing strategy for educational institutes (A) · marketing strategies for educational institutions (B) · marketing ideas for educational institute (B; listed under 44 seeds) · marketing plan for education institute (A) · education marketing strategies · education marketing ideas (10 to 100 both) · google ads for educational institutions (A) · how to advertise educational institution (A) · branding for educational institutions (A) |
| Not targeted | education marketing agency and the bare "education marketing" (hub) · admission marketing (A18) · seo for educational institutions (C17) · education marketing calendar (E4) · how to convert enquiry into admission (E5) · education marketing case studies (E1) · social media marketing for educational institutions (E11) |
| First money link | "marketing for schools, colleges, academies and consultancies" → `/industries/education`, in the disclosure line |
| First-party element | Our Kerala student-demand table by institution type: Google Trends, Kerala, searches per 100 for "psc coaching", January to October 2025, with the change since 2022 and Kerala's rank among states, for international school, CBSE school, play school, coaching centre, tuition centre, nursing admission, engineering admission, diploma course, hospital administration course, study abroad, education consultancy, online course, IELTS coaching (method and figures: `demand.md` §3; re-run `demand-raw/scripts/trends.py` on the writing day and print the read date; keep the "we stop at October 2025" note) |
| `tags`, `cover` | ["education", "admissions", "kerala", "lead-generation", "meta-ads"], motif `rings` |

H2s, in order:
1. **How big is the student market for each institution type in Kerala?** The Trends table and three readings (international and CBSE schools, nursing admission and career courses gaining; coaching, IELTS and degree admission falling). C17 linked for the search-page side.
2. **Which channel leads for each kind of institution?** One table only: institution type, who decides, the channel that leads, the rule that binds, and the link to that type's post or hub block (E8, E9, E10, E6, E3, Page 1). No months column (E4's "How does the calendar differ by type of institution?" owns timing), no per-type sections, no client lines. Word it differently from the hub's six blocks (the overlap check compares them).
3. **What should be ready before the first ad runs?** The offer, consented proof, a page per course or batch, tracking to the CRM. Ad claims in one line linking A18 ("What can admission ads claim?").
4. **Which ads bring enquiries, not just views?** Career hooks against course names, from Clarix's published test: "Build your career", eight ads, 742 enquiries at ₹215; a hook naming Infopark Kochi, 106 at ₹210; ads leading with a course name (BCA), 102 at ₹381 (Meta's count, Clarix's 2026 admission season). Video craft is one line each linking E2 and E6.
5. **What should you spend, and what should you measure?** Cost per counselling session and per admission over cost per lead; A9 for the two published Indian ranges (no new ranges invented).
6. Frequently asked questions: What is digital marketing for an educational institution? · Which channel should a new institution start with? · Do ASCI's education guidelines apply to schools and colleges? (yes: they name "universities, colleges, schools, coaching classes, Edtech platforms"; read the PDF on the day) · What should an institution measure besides leads?
7. **Pick the one number you'll judge it by** (closing; links the hub's `#training-institutes`, `#schools`, `#colleges` blocks and `/contact`).

Proof used: Clarix (§8 figures above, Meta's count). Links: hub (first), E1, E2, E3, E4, E5, E6, E8, E9, E10, E11, A9, A18, C17, `/case-studies/clarix`. Never: the hub's blocks restated (the overlap check reads E7 against them), E4's, E5's or A18's tables copied.

### 3.2 E8 `digital-marketing-for-schools`

| Field | Value |
|---|---|
| Title | Digital Marketing for Schools: A Kerala Admissions Plan (55) |
| Description | Digital marketing for schools and preschools in Kerala: what parents search, grade-matched admission pages, Meta and Google ads, campus visits and the rules. (157) |
| Keyword | digital marketing for schools: Keyword Planner 100 to 1K India, 10 to 100 Kerala (the biggest school phrase); autocomplete B |
| Secondary | how to promote school for admission (A) · how to increase school admissions (A) · marketing strategy for school admission (B) · school marketing ideas (B) · facebook ads for school admission (A) · how to increase admission in preschool (A) · preschool marketing ideas (A) · digital marketing for preschool (10 to 100 both) · inbound marketing for schools (10 to 100 both) · education marketing for schools (10 to 100 India) · "marketing in schools" (100 to 1K India) only if the writer's check of its first page shows school-marketing guides (it also means brands advertising to pupils) |
| Not targeted | school marketing agency, lead generation for schools, preschool marketing agency (hub `#schools`) · seo for school website (C17) · school marketing calendar (E4) · admission marketing (A18) · school admissions CRM (xale.in) |
| First money link | "marketing for schools and preschools" → `/industries/education#schools` |
| First-party element | Our Trends read of Kerala school searches (international school 348 and CBSE school 196 per 100 "psc coaching", both up since 2022; school admission 123 and play school 71, both down; `demand.md` §3, re-read on the day) plus an autocomplete read of what Kerala parents type, taken on the writing day; DiYES's admissions page facts as its case study prints them |
| `tags`, `cover` | ["education", "schools", "preschool", "admissions", "kerala"], motif `wave` |

H2s:
1. **Which school searches are growing in Kerala?** The Trends read and the parents' phrasing; C17 linked for the search-page side.
2. **How should each ad lead to the right grade's page?** Matching headline, grade pre-selected, one enquiry path per page; DiYES in one line ("three campaign-matched headlines, four places to enquire", checked 29 Sep 2026) linking E1 and C14, never retold.
3. **Which ads fill which grades?** Meta for parents, Gulf evenings included; Google for "[school type] in [town]"; DiYES's Google Search ads point to its admissions page (Ads Transparency Center, 29 Sep 2026), no figures. Timing in one line linking E4.
4. **What do preschool parents need to see before they visit?** Safety, the routine, the teachers, a visit slot; DiYES takes children from 18 months.
5. **What must a school disclose and avoid?** CBSE Circular 03 of 5 March 2021 (fees on the website; the Appendix IX disclosure in a prominent place); India's data protection rules (a parent's verifiable consent before a child's data is processed, Rule 10; link C5 for the dates, and check whether MeitY's proposed shorter timeline has been notified); children's faces. Links C17 and C5.
6. **How do you count campus visits, not just enquiries?** The school's own funnel stages; E5 for follow-up; xale.in's school admissions CRM guide (`/blog/best-crm-for-school-admissions-india`) as the CRM example, disclosed as ours.
7. Frequently asked questions: When should a CBSE or international school start advertising? · Can a school show students in its ads? · Should a school run Google Search ads? · What should a school admission form ask?
8. **Plan next year's admissions this term** (closing to the hub's `#schools`).

Proof used: DiYES (published facts only, no numbers; never "runs on Xale"). Links: hub `#schools` (first), E1, E4, E5, C5, C14, C17, `/case-studies/diyes`, xale.in school guide.

### 3.3 E9 `how-to-market-a-training-institute`

| Field | Value |
|---|---|
| Title | How to Market a Training Institute: Sell the Outcome (52) |
| Description | How to market a training institute: lead with the job each batch leads to, keep every claim honest, and track each enquiry until the fee is paid. (145) |
| Keyword | how to market a training institute: Keyword Planner 10 to 100 India, 10 to 100 Kerala |
| Secondary | digital marketing for training institute (10 to 100 India) · marketing strategies for training institute (B) · how to advertise training courses (A) · how to advertise computer training institute (A) · how to get students for training institute (B) · how to promote institute (10 to 100 India) · institute marketing tips (10 to 100 India) |
| Not targeted | coaching centre marketing strategy (E6) · how to increase admission in coaching classes (A18) · any academy or training "crm" (xale.in) · hire intent (hub `#training-institutes`, later Page 2) |
| First money link | "marketing for training institutes" → `/industries/education#training-institutes` |
| Opening | Says who it is for in its first line: institute owners, not people looking for a course ("We market institutes. We don't teach marketing courses.") |
| First-party element | Our Trends read of Kerala's career-course searches (hospital administration courses up 64%, aviation up 21%, digital marketing courses up 43%, "job oriented courses" down 87% since 2022; Kerala first of 24 states for hospital administration courses and first for logistics, NEBOSH and MEP; `demand.md` §3, re-read on the day) and Drillshore's campaign figures as its case study labels them |
| Ships | Only after push 21 is live and Drillshore's register rows exist (due tonight) |
| `tags`, `cover` | ["education", "training-institutes", "job-oriented-courses", "meta-ads", "kerala"], motif `bars` |

H2s:
1. **What are Kerala's career-course learners searching for now?** The Trends read: course names up, "job oriented courses" down.
2. **Why sell the job, not the syllabus?** VONA: "GCC" on screen within the first seven seconds of both ads, before either programme is named; Drillshore's reels open on the job in the first second ("do you want to work on an offshore rig?").
3. **What may an ad say about placements, salaries and diplomas?** ASCI (no "100%" job claims; placement claims only from the latest completed academic year, with the batch's total beside the number placed; the "past record is no guarantee" disclaimer), the CCPA's 2024 coaching guidelines where they apply, and UGC's public notices on degrees and diplomas (read on the day). A summary; A18 keeps the table.
4. **Should placement drives run as separate campaigns?** Yes, and why: Drillshore's 9,602 job applications at ₹5.67 each sit apart from its 5,761 course enquiries at ₹47; a blended cost would hide both.
5. **What should a course enquiry cost, course by course?** Drillshore as printed: 5,761 lead-form enquiries at ₹47 on the 12 campaigns that brought them in; one rig-training campaign 2,877 at ₹33; rig and offshore ₹39 against fire and safety ₹92 an enquiry; 1,721 chats for the safety courses at ₹23, a separate result (Meta's count, to 4 Oct 2026). Never ₹47.22 or ₹33.47. Cost per admission only when Drillshore sends counts.
6. **How do you reach the parent who pays?** Parent-facing creative and Gulf evenings; C22 for the targeting, not retold.
7. Frequently asked questions: Can a diploma course be advertised as a degree? · When should a training institute advertise? (E4's skill row: decisions May to July, start in February or March) · Should a training institute use lead forms or WhatsApp? · How many courses should one campaign sell?
8. **Sell the next batch on its outcome** (closing to the hub's `#training-institutes`).

Batch pages, timing and the CRM are one line each, linking E6, C14, E4, E5 and xale.in's training-institutes guide (`/blog/best-crm-for-training-institutes-and-skill-academies`). Proof used: Drillshore, VONA. Never: Drillshore's "100% placement" lines, employers, salaries, "diploma" as a Drillshore credential, "placed"; exam coaching (E6's).

### 3.4 E10 `digital-marketing-for-colleges`

| Field | Value |
|---|---|
| Title | Digital Marketing for Colleges and Universities in Kerala (57) |
| Description | Digital marketing for colleges and universities in Kerala: what Plus Two students and parents search, results-day campaigns, programme pages and claims. (152) |
| Keyword | digital marketing for colleges: Keyword Planner 10 to 100 India, 10 to 100 Kerala; autocomplete B |
| Secondary | digital marketing for universities (100 to 1K India, 10 to 100 Kerala) · how to increase admission in college (A; moves from A18) · higher education digital marketing · higher education advertising · content marketing for higher education · branding for higher ed (10 to 100 each) · **marketing for colleges** (100 to 1K India) only if Google's first page (Cowork, 9 Oct, STEP 4 search 8) shows guides for colleges; if it shows colleges that teach marketing, it leaves the list |
| Switch | If the 9 Oct Planner run puts "how to increase admission in college" above "digital marketing for colleges" in Kerala (ties: India), it becomes the keyword and the title becomes "How to Increase College Admissions in Kerala: A Digital Plan" (60) before writing |
| Not targeted | college marketing agency, higher education marketing agency and lead generation phrases (hub `#colleges`, later Page 5) · seo for educational institutions (C17) · "best higher education marketing agencies" (a list search) |
| First money link | "marketing for colleges and universities" → `/industries/education#colleges` |
| First-party element | Kerala's college-admission searches from our Trends read (nursing admission 159 per 100 "psc coaching", up 20% since 2022, Kerala first of 35 states; engineering admission 77, up 12%; degree, MBA and B.Ed admission down; `demand.md` §3, re-read on the day) |
| `tags`, `cover` | ["education", "colleges", "higher-education", "admissions", "kerala"], motif `prism` |

H2s:
1. **Which college admissions are Kerala students searching for?** The Trends read.
2. **What should a student find on each programme's page?** Eligibility, fees or a range, approvals named exactly, the admission route, careers; C17's page grid linked, not copied.
3. **How should results-day campaigns work?** The season as its first line, linking E4; awareness before results, enquiries from results day.
4. **How should a nursing or paramedical college market itself?** Kerala's largest admission search; approvals named exactly (check the councils' and university's own pages on the day); no client claimed.
5. **How do NRI-quota seats change the campaign?** College-specific; C22 for the targeting.
6. **What may a college claim?** ASCI's rules on affiliation, rankings (name the publication and its date) and placements; links A18.
7. Frequently asked questions: Can a college advertise its rank or accreditation grade? · Should a college publish its fees online? · Does each programme need its own page? · Is Google or Meta better for college admissions?
8. **Get on the option list before results day** (closing to the hub's `#colleges`).

Enquiry handling is one line linking E5 and xale.in's college admissions guide (`/blog/best-admission-crm-for-colleges-and-universities-india`). Proof used: none from a college. Clarix appears once, as a college-guidance brand whose guides reached #2 on Google for "best bca colleges in kerala" (our screenshot, Kerala, 2 Oct 2026), linking C17; never a college's own marketing, never beside Campusways, never JAIN (a Xale customer).

### 3.5 E11 `social-media-marketing-for-educational-institutions` (conditional)

**Gate.** Written only if Google's first page for "social media marketing for educational institutions" (Cowork, 9 Oct, STEP 4 search 7) is mostly guides. Mostly agencies' service pages: no E11; its phrases join the hub's blocks as hire wording in the next hub edit, and push 23 ships four posts with no substitute. If the read has not landed when the other four are ready, E11 is held (not dated) and the four publish together.

| Field | Value |
|---|---|
| Title | Social Media Marketing for Educational Institutions (51, absolute) |
| Description | Social media marketing for educational institutions in Kerala: reels that answer one question, in Malayalam and English, paid and organic, for any institution. (159) |
| Keyword | social media marketing for educational institutions: Keyword Planner 10 to 100 India, 10 to 100 Kerala; autocomplete B (first under "social media marketing for e") |
| Secondary | social media marketing for education · social media marketing for higher education (10 to 100 both) · social media higher education marketing (10 to 100 India) · social media advertising for education · social media for higher education marketing (10 to 100 India) |
| Not targeted | edtech social media marketing (E3) · the agency phrases (hub) · "social media marketing education" (people who want to study it) |
| First links | `/services/social-media-marketing` (the channel's money page) and `/industries/education` in the first 150 words |
| First-party element | A dated public read of 30 Kerala institutions' Instagram accounts (10 schools, 10 colleges, 10 coaching or training institutes, none our clients), logged out on the writing day: posts in the last 30 days, share of reels, share with Malayalam on screen or in the caption, followers. Published as medians and ranges by type only: no institution named, no screenshots (children); the list and counts kept in `docs/research/` |
| `tags`, `cover` | ["education", "social-media", "instagram", "reels", "kerala"], motif `orbit` |

H2s:
1. **What do 30 Kerala institutions post on Instagram?** The read.
2. **What makes an education reel worth watching?** One question per video, on screen in the first second; Malayalam first with English course words; captions for sound off. Client facts in one paragraph linking E1: Skymark's 60+ video creatives a month (reported); VONA's "GCC" within seven seconds; TasHeel's 39,064 followers on 29 Sep 2026 (public count) from about 300 (reported); Clarix's "Build your career" 742 at ₹215 against course-name ads 102 at ₹381 (Meta's count); Zealous's three hooks, 227, 198 and 38 enquiries at ₹36.74, ₹42.65 and ₹215.23 (Meta's count).
3. **When should a post become an ad?** Organic for trust and testing, paid for reach and lead forms; E2 and E6 linked for video detail.
4. **Who should be on camera?** Faculty, counsellors, consenting alumni and staff; never a child's face.
5. **What must an institution never post?** Children's faces; a topper's name or photo without written consent taken after the result (CCPA 2024); outcome promises (ASCI); a child's data without a parent's verifiable consent (Rule 10; C5 for the dates).
6. Frequently asked questions: How often should an institution post on Instagram? (from the read) · Should reels be in Malayalam or English? · Can we post photos of our students? · Should we boost posts or run ads?
7. **Film the next question your counsellors hear** (closing to the hub and the social media page).

No type-by-type H2 (E7's table covers it).

### 3.6 H2 check result for the briefs

All final H2s above, with the hub's new H2, Page 1's six H2s, E1's new and renamed H2s and the 25 posts tagged `education` today, were run through the `h2-family` prototype (`edu-build/h2family.py`, `family-h2-final.json`): the most any two share is 1 (a pass; the limit is 2). The plan's flagged pairs are gone: E9 no longer asks E6's "What should a batch page show?", E8 and E10 don't open with C17's question, and E10's programme-page H2 no longer echoes E6's.

---

## 4. Registry, consent, gate, lint and edits

### 4.1 CONSENT-REGISTER (push 23 rows; the register records labels as published)

**Header line to add:** "**Updated RELEASE_DAY (push 23: the education buyer pages, plan `docs/research/education-segments-2026-10-08/plan.md`):** `/industries/education/study-abroad-consultancies` and the education page's six buyer sections reuse published facts only (§1, §2, §3, §8, §10); posts E7 to E11 and E1's Drillshore section (§7); and Skymark's CRM history in the founder's words of 8 Oct 2026 (~14:10 IST, EQ-2): Skymark first ran on a CRM our team built for it, which then evolved into Xale (§1, §7, §9)."

**§1 edits (Page column additions and one relabel):**

| Row | Change |
|---|---|
| Skymark Education | Page: add "; since push 23 also `/industries/education/study-abroad-consultancies` (proof card and meta description: 60+ video creatives a month, over ₹15 lakh of Meta ad spend, 2,042 Google reviews, the conclave films, skymark.in designed, the CRM history) and the education page's `#consultancies` card (name only)". Numbers: "a custom CRM, then two years on Xale" → "first ran on a CRM our team built for it, which then evolved into Xale (founder, 8 Oct 2026, EQ-2; it replaces 'a custom CRM, then two years on Xale')". Ask 2's message now covers Page 1 too |
| VONA School of Design | Page: add "the education page's `#training-institutes` block (50+ admissions in 45 days from ₹1.5 lakh of Meta ad spend, as our team reports) and E9 ('GCC' within the first seven seconds of both ads)" |
| Clarix Education | Page: add "`/industries/education/study-abroad-consultancies` (proof card; its Meta figures in §8) and the education page's `#colleges` block (#2 on Google for 'best bca colleges in kerala', our screenshot from Kerala, 2 Oct 2026; no Meta figures)" |
| DiYES International | Page: add "the education page's `#schools` block and E8 (three campaign-matched headlines, four places to enquire, 11 transport routes on a map; its Google Search ads point to the page, Ads Transparency Center 29 Sep 2026; no numbers)" |
| TasHeel Moral Academy | Page: add "the education page's `#edtech` block and E11 (39,064 followers on 29 Sep 2026, public count; about 300 at the start, reported)" |
| Drillshore Academy (push 21) | Page: add "the education page's `#training-institutes` block, E1 and E9 (§10 rows)" |
| Zealous Learning (push 21) | Page: add "the education page's `#coaching-and-tuition` block (the hook test, and 'Our team reports scaling the winner up afterwards', no figures) and `#edtech` block (online: 124 Kerala enquiries at ₹249.63, 18 Gulf enquiries at ₹810.37, Meta's count, to 4 Oct 2026), and E11 (the hook test)". The staff-hiring drive (139 applications at ₹5.48) is used on none of these |

**§2 Xale:** add "since push 23 also `/industries/education/study-abroad-consultancies` (the CRM section and the Xale line: 1,000+ users and 5 lakh+ leads, Xale's own figures, October 2026; first page for 'best study abroad industry crm', Kerala, 2 Oct 2026, our screenshot; Skymark runs on it, Clarix's team works its leads in it as reported by Xale) and the education page's `#edtech` block ('best edtech industry crm', Kerala, 2 Oct 2026)".

**§3 new row:** "| `/industries/education`, the `#consultancies` card (push 23) | Skymark Education · Clarix Education (names only) |".

**§5:** after the message template, add: "For pages about a buyer type, add one line before the sign-off: 'and on our pages about <buyer type> marketing (for example, marketing for study abroad consultancies, or for training institutes)'."

**§7 new rows** ("Goes live" = RELEASE_DAY for all):

| Post | Goes live | Clients named | Uses | Status | Care |
|---|---|---|---|---|---|
| E7 `digital-marketing-for-educational-institutions` (push 23) | RELEASE_DAY | Clarix Education | §8: "Build your career", eight ads, 742 enquiries at ₹215; a hook naming Infopark Kochi, 106 at ₹210; course-name (BCA) ads, 102 at ₹381 (Meta's count) | founder (4 Oct 2026: "Publish all, incl. spend") | no university or programme named; no admissions |
| E8 `digital-marketing-for-schools` (push 23) | RELEASE_DAY | DiYES International | the admissions page facts (checked 29 Sep 2026) and its Google Search ads pointing to the page (Ads Transparency Center, 29 Sep 2026) | founder | no numbers; no images; never "runs on Xale" |
| E9 `how-to-market-a-training-institute` (push 23) | RELEASE_DAY | Drillshore Academy · VONA School of Design | Drillshore as §10; VONA's "GCC" within seven seconds and 50+ admissions from ₹1.5 lakh in 45 days (reported) | founder | no blended cost across students and job seekers; Drillshore's claims never ours; only after push 21 is live |
| E10 `digital-marketing-for-colleges` (push 23) | RELEASE_DAY | Clarix Education | #2 on Google for "best bca colleges in kerala" (our screenshot, 2 Oct 2026), as a college-guidance brand | founder | never a college's marketing; never beside Campusways or JAIN |
| E11 `social-media-marketing-for-educational-institutions` (push 23, only if it ships) | RELEASE_DAY | Skymark · VONA · TasHeel · Clarix · Zealous Learning | one paragraph of published facts: Skymark 60+ video creatives a month (reported); VONA "GCC" within seven seconds; TasHeel 39,064 followers (29 Sep 2026) from about 300 (reported); Clarix 742 at ₹215 against course-name ads 102 at ₹381 (Meta's count); Zealous 227, 198 and 38 at ₹36.74, ₹42.65 and ₹215.23 (Meta's count) | founder | the 30-account read names no institution and shows no screenshots |
| E1 `education-marketing-case-studies`, Drillshore section (push 23) | RELEASE_DAY | Drillshore Academy | as §10 | founder | |
| E2 `education-consultancy-marketing-strategy`, Skymark line (push 23) | RELEASE_DAY | Skymark Education | the CRM history in the EQ-2 wording (reported) | founder (8 Oct 2026) | |

**§7 edits:** B13 row "Skymark's custom CRM and its two years on Xale" → "Skymark's CRM history: a CRM our team built for it, which then evolved into Xale (EQ-2, 8 Oct 2026)". CP8 row (push 22) "Skymark's custom CRM, then two years on Xale (reported)" → "Skymark's CRM history, a CRM our team built for it, which then evolved into Xale (reported; EQ-2, 8 Oct 2026)".

**§8 new rows (Clarix's Meta figures):**

| Page or post | Goes live | Clarix figures used | Label | Status | Care |
|---|---|---|---|---|---|
| `/industries/education/study-abroad-consultancies` | RELEASE_DAY | 1,466 lead-form enquiries in the 2026 admission season at ₹262 (87 ads); "Build your career", eight ads, 742 at ₹215; the parents' version, 145 at ₹185; February ₹120 against May ₹374 an enquiry (lead-form ads by launch month, on the ads that brought enquiries in) | Meta's count | founder (4 Oct 2026) | no spend figure on this page |
| E7 | RELEASE_DAY | 742 at ₹215 ("Build your career", eight ads); Infopark Kochi hook 106 at ₹210; course-name (BCA) ads 102 at ₹381 | Meta's count | founder | |
| E11 (if it ships) | RELEASE_DAY | 742 at ₹215 against course-name ads 102 at ₹381 | Meta's count | founder | |

**§9 edit:** 'the Xale case study opens "Two years in, Skymark Education still runs on Xale"' → 'the Xale case study's Customers chapter says Skymark "first ran on a CRM our team built for it, which then evolved into Xale"'.

**§10 new rows (Drillshore's Meta figures):**

| Page or post | Goes live | Drillshore figures used | Label | Status | Care |
|---|---|---|---|---|---|
| `/industries/education`, `#training-institutes` | RELEASE_DAY | 5,761 course enquiries at ₹47; one rig-training campaign 2,877 at ₹33; placement drives 9,602 job applications at ₹5.67, counted apart (to 4 Oct 2026) | Meta's count | founder (7 Oct 2026) | no employer, no spend, no blend |
| E1, Drillshore section | RELEASE_DAY | 5,761 at ₹47 on the 12 campaigns that produced them; the rig-training campaign (launched 19 March 2026, still running in October) 2,877 at ₹33, half the course enquiries; 9,602 applications at ₹5.67, counted apart | Meta's count | founder | "an application is not a placement" |
| E9 | RELEASE_DAY | the E1 figures plus rig and offshore ₹39 against fire and safety ₹92 an enquiry (derived) and 1,721 chats at ₹23 | Meta's count · derived | founder | never ₹47.22 or ₹33.47 |

### 4.2 SEO-KEYWORDS

**§1.4, the education row, "Real projects" cell:** "2 + Clarix, Xale, DiYES International, VONA School of Design, Skymark Education, TasHeel Moral Academy (case studies)" → "2 + Clarix, Xale, DiYES International, VONA School of Design, Drillshore Academy, Zealous Learning, Skymark Education, TasHeel Moral Academy (case studies)".

**§1.4, the education row, "Also satisfies" cell:** delete "admission marketing · study abroad consultancy marketing ·" and put this at the front of the cell (the rest of the cell stays): "education marketing · digital marketing agency for educational institutes · education marketing companies, firms and consultant · education advertising agencies · student enrollment lead generation · admission marketing agency · admission marketing kerala (stays here: an agency search in Kerala; the bare 'admission marketing' is A18's) · the buyer sections since push 23: training institute marketing (`#training-institutes`) · coaching institute marketing company (`#coaching-and-tuition`) · lead generation for schools and preschool marketing agency (`#schools`) · college marketing agency kerala, higher education marketing and higher education lead generation (`#colleges`) · edtech marketing agency, edtech marketing and edtech digital marketing (`#edtech`) · 'education sector' as wording · the founder's seven phrases, tracked to show (K103 to K109) ·". Study abroad wording moves to §1.4a.

**New §1.4a (after §1.4, before §1.5; the lint reads its Title column):**

```md
### 1.4a Buyer pages under an industry (nested; gate in code, `src/lib/gates.ts`)

A buyer page is indexable only with ≥2 published client case studies tagged with its buyer, ≥3 proof points, a recorded intent check (Google's own first page showing that buyer's agency or guide pages, dated) and ≥700 words not on the hub or a sibling (PRACTICES §2.3, §2.4). Day 90: a third client case study or a 301 back to the hub (one logged 90-day extension if Search Console shows the page earning clicks for its own queries).

| URL | Status | Primary keyword | Also satisfies | Title | P | Gate and intent check |
|---|---|---|---|---|---|---|
| `/industries/education/study-abroad-consultancies` | NEW (push 23, RELEASE_DAY) | study abroad marketing | digital marketing for study abroad consultants (kerala) (H2) · study abroad digital marketing agency (kerala) (capsule) · study abroad consultancy marketing · study abroad lead generation · study abroad leads · digital marketing for consultancy · digital marketing for overseas education · education consultancy marketing (in Kerala it means study abroad) · best study abroad digital marketing agency in kerala (singular; never "best" in the title or H1) · best consultancy marketing agency (founder's phrase, tracked) | *Study Abroad Marketing for Consultancies in Kerala* (absolute, 50) | P1 | Passes: Skymark and Clarix (2 client case studies), 6 proof points. Intent: serps.md (DuckDuckGo 7 Oct: "study abroad consultancy marketing" 6 study abroad agency pages and 3 guides; "digital marketing for study abroad consultants kerala" five Kerala agency pages), demand.md §5, Planner 7 Oct, autocomplete re-read 8 Oct; Google's read of "study abroad marketing" from the 9 Oct Cowork report recorded here, with the switch rule (fallback title "Digital Marketing for Study Abroad Consultants in Kerala"). Day 90 about 8 to 10 Jan 2027. Never "crm" in the title, H1 or keyword (xale.in owns those). Links in: the hub's `#consultancies` card and timing FAQ, E1, E2, E4, E5, the Skymark and Clarix case studies (`CaseCredits`), `llms.txt`, `/industries` |
| `/industries/education/training-institutes` | gated, unbuilt | marketing for training institutes (in Kerala) | | — | P2 | Proof passes after push 21 (Drillshore, VONA); intent fails on today's evidence: needs Google's first page for "marketing for training institutes in kerala", "training institute marketing agency kerala" or "marketing for academies in kerala" to show 3+ agency or guide pages (not courses). Until then: hub `#training-institutes` and E9 |
| `/industries/education/coaching-and-tuition` | gated, unbuilt | coaching and tuition centre marketing (kerala) | | — | P3 | A second coaching or tuition client after Zealous, and a Google read of both Kerala wordings |
| `/industries/education/schools` | gated, unbuilt | school and preschool marketing agency (kerala) | | — | P3 | A second school, DiYES's numbers, hire demand, and a school hire query whose first page shares fewer than 3 results with "education marketing agency in kerala" |
| `/industries/education/colleges` | gated, unbuilt | college and university marketing (kerala) | | — | P3 | Two college clients and the same intent test |
```

**§1.1 Skymark row:** "study abroad consultancy marketing (owned by `/industries/education`, supported here)" → "study abroad consultancy marketing (owned by `/industries/education/study-abroad-consultancies`, supported here)"; in Notes, "and two years on Xale are "Reported by our team"" → "and the CRM history (a CRM our team built for Skymark, which then evolved into Xale; EQ-2, 8 Oct 2026) are "Reported by our team""; Links in: add "`/industries/education/study-abroad-consultancies`".

**§1.1 Clarix row:** keep "admission marketing kerala (owned by `/industries/education`, supported here)" and add after it: "· study abroad and admission consultancy marketing (owned by `/industries/education/study-abroad-consultancies`, supported here; the bare 'admission marketing' belongs to A18)"; Links in: add the new page.

**§4, a paragraph after the consultant rows:** "**Education rows (push 23, RELEASE_DAY, K83 to K109, Kozhikode, mobile):** the study abroad page's title keyword "study abroad marketing" (K83, P1) and its old default wording (K84, P2), the A-graded hire phrase in its capsule (K85, P1), "study abroad consultancy marketing" (K86) and its singular "best" form (K87); the hub's umbrella and hire phrases (K88 to K91) and one row per buyer section (K92 to K95); the five posts' keywords, with E10's two big secondaries (K96 to K102; K100 kept only if Google shows college-marketing guides, K102 only if E11 ships); and the founder's seven phrases, group `founder`, "no demand, tracked to show" (K103 to K109). Plan: `docs/research/education-segments-2026-10-08/plan.md` §8.5." Update the row total to the file's real count on build day.

### 4.3 SEO-BLOG-PLAN

**E-wave note (add under the E6 paragraph):** "**E7 to E11 (planned 8 Oct 2026, push 23).** Plan: `docs/research/education-segments-2026-10-08/plan.md` §4.3, approved by the founder on 8 Oct 2026 (EQ-1). EQ-13, "Post it all together": the five go public together on the release day, each sent for indexing. Their dates are set by hand; `scripts/reslot-posts.mjs` reads one-letter row IDs and would spread them one a day, so after any re-slot put E7 to E11 back on the release day. E9 needs push 21's Drillshore case study live. E11 is written only if Google's first page for its keyword is mostly guides (Cowork read, 9 Oct 2026); otherwise four posts ship and its phrases go to the education page's sections."

**Rows (append to the E-wave table):**

| # | Slug | Title (≤60) | Target query | Links to | First-party element | Need from you |
|---|---|---|---|---|---|---|
| E7 · scheduled RELEASE_DAY | `digital-marketing-for-educational-institutions` | Digital Marketing for Educational Institutions in Kerala | digital marketing for educational institutions · marketing for educational institutions · marketing strategy for educational institutes · marketing strategies for educational institutions · marketing ideas for educational institute · marketing plan for education institute · education marketing strategies · education marketing ideas · google ads for educational institutions · how to advertise educational institution · branding for educational institutions | education page (first link) and its buyer sections; E1 to E6, E8 to E11, A9, A18, C17; the Clarix case study | Our Kerala student-demand table by institution type (Google Trends, per 100 searches for "psc coaching", January to October 2025, change since 2022, Kerala's rank among states) | none (fact-check, schedule, ship) |
| E8 · scheduled RELEASE_DAY | `digital-marketing-for-schools` | Digital Marketing for Schools: A Kerala Admissions Plan | digital marketing for schools · how to promote school for admission · how to increase school admissions · marketing strategy for school admission · school marketing ideas · facebook ads for school admission · how to increase admission in preschool · preschool marketing ideas · digital marketing for preschool · inbound marketing for schools · education marketing for schools (moved from A18: the school how-to phrases) | education page `#schools` (first link); E1, E4, E5, C5, C14, C17; the DiYES case study; xale.in's school admissions CRM guide | Our Trends read of Kerala school searches; an autocomplete read of parents' phrasing on the writing day; DiYES's admissions page facts | none |
| E9 · scheduled RELEASE_DAY | `how-to-market-a-training-institute` | How to Market a Training Institute: Sell the Outcome | how to market a training institute · digital marketing for training institute · marketing strategies for training institute · how to advertise training courses · how to advertise computer training institute · how to get students for training institute · how to promote institute · institute marketing tips | education page `#training-institutes` (first link); E4, E5, E6, A18, C14, C22; the Drillshore and VONA case studies; xale.in's training-institutes CRM guide | Our Trends read of Kerala's career-course searches; Drillshore's figures as its case study labels them | push 21 live (Drillshore's case study and register rows) |
| E10 · scheduled RELEASE_DAY | `digital-marketing-for-colleges` | Digital Marketing for Colleges and Universities in Kerala | digital marketing for colleges · digital marketing for universities · how to increase admission in college (moved from A18) · higher education digital marketing · higher education advertising · content marketing for higher education · branding for higher ed · marketing for colleges (only if Google shows guides for colleges) | education page `#colleges` (first link); E4, E5, A18, C17, C22; xale.in's college admissions guide | Kerala's college-admission searches from our Trends read | none (the 9 Oct Planner run may swap the keyword: see the spec) |
| E11 · scheduled RELEASE_DAY, conditional | `social-media-marketing-for-educational-institutions` | Social Media Marketing for Educational Institutions | social media marketing for educational institutions · social media marketing for education · social media marketing for higher education · social media higher education marketing · social media advertising for education · social media for higher education marketing | social media marketing page and education page (both in the first 150 words); E1, E2, E3, E6, E7, C5 | A dated read of 30 Kerala institutions' Instagram accounts (none our clients), published as medians by type | the 9 Oct Google read must show mostly guides |

**A18 row (section A):** target query "admission lead generation" → "admission marketing · education marketing campaign · education advertising campaign · marketing for admissions · admission lead generation · how to increase admission in coaching classes (push 23: the school how-to phrases moved to E8, "how to increase admission in college" to E10)"; Links to: add "E8, E9, E10 (rows of its timing table)". Front matter `keyword` changes to match (§4.8).

**E2 row:** Target query: append "· study abroad marketing strategies · study abroad advertising ideas · advertising study abroad · study abroad marketing slogans (10 to 100 each, India and Kerala; Discover, 7 Oct 2026)". Links to: "education page" → "study abroad consultancies page (first link, push 23)". Need from you: append "January refresh: "marketing strategy for overseas education consultants" (A, stronger than its keyword) into the description, and example ad ideas and lines that pass ASCI and the destination rules in its ads section".

**E3 row:** Target query "edtech marketing strategy india · marketing strategy for edtech startups in india · how to sell online courses in india" → "edtech marketing strategy · content marketing for edtech companies · digital marketing for edtech · digital marketing strategy for edtech · edtech advertising · edtech content marketing · edtech sales strategies · edtech social media marketing · go to market strategy for edtech · marketing strategies for edtech · marketing strategies for edtech companies · edtech go to market strategy · edtech marketing campaigns · edtech marketing plan · edtech startup marketing strategies · marketing for edtech · how to sell online courses in india (push 23: the title still says India; next refresh adds one go-to-market H2)".

**E6 row:** Target query: append "· seo for coaching institutes (A, unclaimed; the words join its search section at the next quarterly refresh)"; Links to: append "E9 (career courses)".

### 4.4 `docs/launch/rank-tracker.csv` (append after the consultant release's K82)

```csv
K83,study abroad marketing,industry,P1,/industries/education/study-abroad-consultancies,"Kozhikode, Kerala, India",mobile,,,,,,,"Title keyword of the study abroad page (push 23): Planner 10 to 100 in India and Kerala (7 Oct 2026); a known Google query (8 Oct 2026) whose completions mix owners with students and job seekers; Google read 9 Oct decides the switch rule"
K84,digital marketing for study abroad consultants kerala,industry,P2,/industries/education/study-abroad-consultancies,"Kozhikode, Kerala, India",mobile,,,,,,,"The five Kerala pages' wording (Redsharc, Kerala Digital Marketing, Ztatus, Nestsoft twice); in an H2; never measured or suggested. P1 if the fallback title ships"
K85,study abroad digital marketing agency kerala,industry,P1,/industries/education/study-abroad-consultancies,"Kozhikode, Kerala, India",mobile,,,,,,,"The A-graded hire phrase (demand.md §5), in the capsule"
K86,study abroad consultancy marketing,industry,P2,/industries/education/study-abroad-consultancies,"Kozhikode, Kerala, India",mobile,,,,,,,"Moved from the hub in push 23; 6 of 10 study abroad agency pages on DuckDuckGo (7 Oct)"
K87,best study abroad digital marketing agency in kerala,industry,P3,/industries/education/study-abroad-consultancies,"Kozhikode, Kerala, India",mobile,,,,,,,"Singular 'best' goes to the money page; never 'best' in our title or H1"
K88,education marketing agency,industry,P2,/industries/education,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner 100 to 1K India, 10 to 100 Kerala; national"
K89,education marketing,industry,P2,/industries/education,"Kozhikode, Kerala, India",mobile,,,,,,,"The bare term; Planner 100 to 1K India (Discover)"
K90,digital marketing agency for educational institutes,industry,P2,/industries/education,"Kozhikode, Kerala, India",mobile,,,,,,,"Planner 10 to 100 Kerala (Discover); bids ₹98 to ₹250"
K91,admission marketing agency,industry,P3,/industries/education,"Kozhikode, Kerala, India",mobile,,,,,,,"Medium competition; bids ₹72 to ₹282"
K92,school marketing agency kerala,industry,P2,/industries/education,"Kozhikode, Kerala, India",mobile,,,,,,,"#schools section; schools page watch (in Kerala it shares 5 of 10 results with 'education')"
K93,college marketing agency kerala,industry,P3,/industries/education,"Kozhikode, Kerala, India",mobile,,,,,,,"#colleges section"
K94,training institute marketing agency kerala,industry,P3,/industries/education,"Kozhikode, Kerala, India",mobile,,,,,,,"#training-institutes section; training institutes page intent watch (courses 10 of 10 on 7 Oct)"
K95,coaching institute marketing company,industry,P3,/industries/education,"Kozhikode, Kerala, India",mobile,,,,,,,"#coaching-and-tuition section; the one coaching hire phrase Google knows (B)"
K96,digital marketing for educational institutions,post,P2,/blog/digital-marketing-for-educational-institutions,"Kozhikode, Kerala, India",mobile,,,,,,,"E7; Planner 100 to 1K India"
K97,digital marketing for schools,post,P2,/blog/digital-marketing-for-schools,"Kozhikode, Kerala, India",mobile,,,,,,,"E8; Planner 100 to 1K India"
K98,how to market a training institute,post,P2,/blog/how-to-market-a-training-institute,"Kozhikode, Kerala, India",mobile,,,,,,,"E9; Planner 10 to 100 India and Kerala"
K99,digital marketing for colleges,post,P2,/blog/digital-marketing-for-colleges,"Kozhikode, Kerala, India",mobile,,,,,,,"E10; Planner 10 to 100 India and Kerala"
K100,marketing for colleges,post,P2,/blog/digital-marketing-for-colleges,"Kozhikode, Kerala, India",mobile,,,,,,,"E10's biggest secondary (Planner 100 to 1K India); keep only if Google shows guides for colleges (9 Oct read)"
K101,digital marketing for universities,post,P2,/blog/digital-marketing-for-colleges,"Kozhikode, Kerala, India",mobile,,,,,,,"E10; Planner 100 to 1K India"
K102,social media marketing for educational institutions,post,P3,/blog/social-media-marketing-for-educational-institutions,"Kozhikode, Kerala, India",mobile,,,,,,,"E11, only if it ships (9 Oct read); otherwise track it against /industries/education"
K103,best academy marketing agency,founder,P3,/industries/education,"Kozhikode, Kerala, India",mobile,,,,,,,"Founder's phrase (7 Oct 2026); no demand; courses 7 of 10. K59 holds the Kerala form"
K104,best consultancy marketing agency,founder,P3,/industries/education/study-abroad-consultancies,"Kozhikode, Kerala, India",mobile,,,,,,,"Founder's phrase; results are marketing-consulting firms; its buyer is the study abroad page (EQ-12)"
K105,best upskilling academy marketing agency,founder,P3,/industries/education,"Kozhikode, Kerala, India",mobile,,,,,,,"Founder's phrase; no demand; courses 10 of 10"
K106,best schools and colleges marketing agency,founder,P3,/industries/education,"Kozhikode, Kerala, India",mobile,,,,,,,"Founder's phrase; the one read as hiring an agency"
K107,best job oriented course providing marketing agency,founder,P3,/industries/education,"Kozhikode, Kerala, India",mobile,,,,,,,"Founder's phrase; read as a student looking for a course"
K108,best diploma course marketing agency,founder,P3,/industries/education,"Kozhikode, Kerala, India",mobile,,,,,,,"Founder's phrase; read as a diploma in marketing"
K109,best institute marketing agency,founder,P3,/industries/education,"Kozhikode, Kerala, India",mobile,,,,,,,"Founder's phrase; courses 10 of 10"
```

### 4.5 SEO-PRACTICES

- §2.2, append: "Buyer pages under an industry live at `/industries/{industry}/{buyer}` (for example `/industries/education/study-abroad-consultancies`): never at the root, never as new sibling industries, never one per city. They don't count toward the 12-page cap."
- §2.4, append: "**Buyer pages** are indexable only with ≥2 published client case studies tagged with that buyer, ≥3 proof points in all (concepts, proposals and Xale's customers never count), a recorded intent check (Google's own first page showing that buyer's agency or guide pages, dated, in KEYWORDS §1.4a) and ≥700 words not on the hub or a sibling. Below the gate the entry stays out of production; the code gate is the safety net. Day 90: a third client case study for that buyer, or a 301 back to the hub; one logged 90-day extension if Search Console shows the page earning clicks for its own queries."
- §3, two new table rows: "| Wording (education) | The institution goes after "for" ("marketing for training institutes"); no course-seeker words (course, certification, training on its own, placement, near me, fees, syllabus) in titles, H1s, meta descriptions or anchors; "consultancy" stays beside "study abroad"; where course seekers are likely, the first lines say who the page is for |" and "| H2s across education pages and posts | No two education pages or posts share more than two H2s once buyer nouns are stripped (seo-lint `h2-family`). A post that needs ground another owns gives one line and a link |".

### 4.6 Code (detail and file map in `site.md` §8; line numbers there predate pushes 21 and 22)

| Area | Change |
|---|---|
| `src/content/types.ts` | `SegmentSlug`, `IndustrySegment` (§1.12), `SegmentProof`; `segments?: SegmentSlug[]` on `CaseStudy`; `buyerSections?` on `Industry`; `links?: { text: string; href: string }[]` on `FAQ` (beside `link`) |
| `src/content/industries/segments.ts` (new) | The Page 1 entry (§1) and `getSegment(industry, slug)` |
| `src/content/case-studies.ts` | `segments`: Skymark and Clarix `["study-abroad-consultancies"]`; VONA and Drillshore `["training-institutes"]`; Zealous `["coaching-and-tuition"]`; DiYES `["schools"]`; TasHeel and Xale none. Plus the EQ-2 and comment edits (§4.8) |
| `src/lib/gates.ts` | `SEGMENT_MIN_CLIENTS = 2`, `SEGMENT_MIN_PROOF = 3`, `segmentProof()`, `segmentIndexable()` (§1.10) |
| `src/app/industries/[slug]/[segment]/page.tsx` (new) | `generateStaticParams` from the entries; `dynamicParams = true` with `notFound()` for unknown pairs (the publish-tick reason in the parent route's comment); `revalidate = 3600`; `buildMetadata` with path `/industries/education/study-abroad-consultancies`, absolute title, `noindex: !segmentIndexable` |
| `src/app/industries/_components/SegmentPage.tsx` (new) | Hero (tagline, kicker, capsule, audience line, hero still), the content's sections in order (text, the services grid, proof cards and Xale line), FAQ (`faqTitle`), closing line, reading list, CTA. Template headings carry `data-lint-h2="skip"`; template strings carry `data-lint-template` |
| `src/app/industries/[slug]/page.tsx` | Render `BuyerSections` after `SolutionGrid` when the industry has `buyerSections`; the card links only indexable segments |
| FAQ and blocks | A multi-link helper beside `LinkedText` (each `links[i].text` must occur in the text, held posts render as plain text, the build fails on a missing text), used by `FAQ` when `links` is set |
| Share card | `opengraph-image.tsx` and `segmentCard()`; `SEGMENT_OG` widened (§1.8) |
| `src/lib/indexable.ts`, `src/app/llms.txt/route.ts` | Indexable segments in the `industries` group and one `llms.txt` line each (§1.8) |
| `src/components/case-studies/CaseCredits.tsx` | Under the Industry row, "Study abroad and admission consultancies" (the segment's `creditLabel`) linking the segment page when the case study is tagged with an indexable segment |
| `src/content/reading.ts`, `src/lib/blog.ts` | `segments: { "education/study-abroad-consultancies": { picks: [...] } }` (§1.6) and `postsForSegment()` |
| `src/app/api/publish-tick/route.ts` | Indexable segment paths join `COPY_PATHS` and the reading-list revalidation |
| `scripts/routes.json` | Add `/industries/education/study-abroad-consultancies`, `/blog/digital-marketing-for-educational-institutions`, `/blog/digital-marketing-for-schools`, `/blog/how-to-market-a-training-institute`, `/blog/digital-marketing-for-colleges`, `/blog/social-media-marketing-for-educational-institutions` |
| `scripts/validate-posts.mjs` | `MONEY` becomes `/^\/(services\/[^/]+|industries\/[^/]+(?:\/[^/]+)?|digital-marketing-agency-[a-z-]+)$/`, so E2's first money link (now Page 1) counts. Without it E2 fails "no link to an indexable money page". `GATED` gains any segment path below its gate (none in push 23) |

### 4.7 Lint (`scripts/seo-lint.mjs`)

1. **Keyword rows and titles.** Page 1 passes `keyword-row` through its backticked path in §1.4a. `keywordTitles()` adds `["### 1.4a", "### 1.5"]` to its sections (and the existing `["### 1.3", "### 1.4"]` still stops at "### 1.4"), so the built title must equal "Study Abroad Marketing for Consultancies in Kerala" (absolute).
2. **Overlap (new).** 8-word sequences of visible main text, lower-cased, template strings and nav and footer excluded. Pairs: the hub and each indexable buyer page; buyer pages with each other; Page 1 with E2's body (read from the markdown); the hub's `buyerSections` with E7's body. Fail when shared sequences exceed 20% of the smaller page's sequences. Today's Page 1 copy: 1.1% against the hub, 1.1% against E2.
3. **Island (new).** For each indexable `/industries/<i>/<s>`: `/industries/<i>`'s `<main>` links it outside the breadcrumb, and the page's `<main>` links `/industries/<i>` outside the breadcrumb.
4. **`h2-family` (new; the plan's H2-skeleton check, widened to every education page and post).** The family: the built `/industries/education` and every `/industries/education/*` page (H2 text from the HTML, skipping `data-lint-h2="skip"`), and every post whose front matter `industries` includes `education`, scheduled ones too (H2s from the markdown `## ` lines). Two H2s match when the Jaccard similarity of their token sets is at least 0.6 after normalising; two pages fail when they share more than 2 matching H2s (each H2 counted once, on the side with fewer matches); exactly 2 is a note. Normalising, as prototyped:

   ```js
   const H2_BUYER = /\b(study abroad|overseas education|educational institutions?|education(?:al)?|institutions?|institutes?|consultanc(?:y|ies)|consultants?|pre-?schools?|play ?schools?|schools?|colleges?|universit(?:y|ies)|higher education|higher ed|coaching(?: centres?| institutes?| classes)?|tuition(?: centres?)?|training institutes?|academ(?:y|ies)|edtech|nursing|paramedical|kerala|admissions?|students?|learners?|parents?|famil(?:y|ies)|programmes?|courses?|batch(?:es)?)\b/g;
   const H2_STOP = new Set("a an the and or of for to in on at by with your you do does did is are be can should what which how why when where who whom whose it its this that these those than from into before after not no our we us their they them i my me as so if then each every one more most much many just about over under there here".split(" "));
   const H2_TEMPLATE = /^(faq|frequently asked questions|changelog|sources|what to do next)$/i;
   const stem = (t) => (t.length > 4 && t.endsWith("ies") ? t.slice(0, -3) + "y" : t.length > 4 && /[sxz]es$/.test(t) ? t.slice(0, -2) : t.length > 3 && t.endsWith("s") && !t.endsWith("ss") ? t.slice(0, -1) : t);
   const h2Tokens = (h) =>
     new Set(h.toLowerCase().replace(/’/g, "'").replace(/'s\b/g, "").replace(H2_BUYER, " ").replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((t) => t && !H2_STOP.has(t)).map(stem));
   ```

   Prototype and data: `edu-build/h2family.py`, `edu-build/family-h2-final.json`. Today's 25 education posts plus everything in this spec: the most any pair shares is 1. Across all 72 posts it would fail three unrelated pairs (the ERP and CRM comparisons, the AI pair, the branding and packaging cost pair), which is why the family is education only.
5. **Already covered:** "best" in titles and H1s, dashes, "studio", og:image, JSON-LD and `@id`s, sitemap and noindex consistency, the concept and placeholder checks, the geo cap (its regex ignores nested paths).

### 4.8 Edits to existing pages and posts (old text → new text)

**EQ-2, everywhere "two years on Xale" appears.** Canonical wording: "Skymark first ran on a CRM our team built for it, which then evolved into Xale" with its label ("as our team reports" or "reported by our team").

| # | File | Old | New |
|---|---|---|---|
| 1 | `src/content/case-studies.ts`, header comment | `*   CRM and two years on Xale are founder-reported ("Reported by our team").` | `*   CRM history (a CRM our team built for Skymark, which then evolved into Xale; founder, 8 Oct 2026) is founder-reported ("Reported by our team").` |
| 2 | same, Xale case study, Customers chapter title | `title: "Two years in, Skymark Education still runs on Xale.",` | `title: "Skymark Education first ran on the CRM that became Xale.",` |
| 3 | same, that chapter's body, first paragraph | `"Skymark Education, a study abroad consultancy with six offices across Kerala, has run its leads on Xale for two years, as reported by our team. Before Xale, Marketlube built Skymark a custom CRM for its internal lead management; Skymark moved across and has stayed. In our founder's words, it is “Xale's most loyal client”.` | `"Skymark Education, a study abroad consultancy with six offices across Kerala, first ran on a CRM our team built for it, which then evolved into Xale, and Skymark runs on Xale today, as reported by our team. In our founder's words, it is “Xale's most loyal client”.` (the second paragraph stays) |
| 4 | same, Skymark `summary` | `We designed skymark.in and built Skymark a custom CRM for its leads; Skymark has since moved to Xale and has run on it for two years. The figures are as reported by our team.` | `We designed skymark.in, and Skymark first ran on a CRM our team built for it, which then evolved into Xale. The figures are as reported by our team.` |
| 5 | same, Skymark `facts` | `{ label: "CRM today", value: "Xale, for two years (reported by our team)" },` | `{ label: "CRM today", value: "Xale, which evolved from the CRM our team built for it (reported by our team)" },` |
| 6 | same, Skymark "Leads" chapter body | `so we built Skymark a custom CRM for its internal lead management.\n\nSkymark later moved to Xale, the CRM built by the team behind Marketlube for study abroad consultancies, colleges and academies, and has run on it for two years.` | `so our team built Skymark a CRM for its internal lead management.\n\nThat CRM then evolved into Xale, the CRM built by the team behind Marketlube for study abroad consultancies, colleges and academies, and Skymark runs on Xale today, as our team reports.` |
| 7 | same, that chapter's points | `"Then Xale: two years on it, as reported by our team",` | `"Then it evolved into Xale, as reported by our team",` |
| 8 | same, stats comment | `// one row of four (phones: two rows); the two years on Xale, the Facebook, YouTube and Ad Library counts live in the chapters` | `// one row of four (phones: two rows); the CRM history, the Facebook, YouTube and Ad Library counts live in the chapters` |
| 9 | same, Skymark `proofNote` | `"The 60+ video creatives a month, the over ₹15 lakh of Meta ad spend and the two years on Xale are reported by our team (Sep 2026).` | `"The 60+ video creatives a month, the over ₹15 lakh of Meta ad spend and the CRM history (a CRM our team built for Skymark, which then evolved into Xale) are reported by our team (Sep 2026; the CRM history as the founder confirmed it on 8 Oct 2026).` |
| 10 | same, Skymark and Xale dates | Skymark `modified: "2026-10-01",`; Xale `modified: SAAS_VIDEOS_LIVE,` | both `modified: "RELEASE_DAY",` with a comment naming the CRM-history change |
| 11 | `src/content/blog/education-marketing-case-studies.md` (E1) | `Behind the ads sits the follow-up. We first built Skymark a custom CRM for its leads; Skymark later moved to Xale and has run on it for two years, as our team reports.` | `Behind the ads sits the follow-up. Skymark first ran on a CRM our team built for it, which then evolved into Xale, as our team reports.` |
| 12 | E1 | `VONA's leads were managed in it, Clarix's team works its leads in it, and Skymark has run on it for two years.` | `VONA's leads were managed in it, Clarix's team works its leads in it, and Skymark runs on it today: it first ran on a CRM our team built for it, which then evolved into Xale.` |
| 13 | `src/content/blog/education-consultancy-marketing-strategy.md` (E2) | `Skymark ran on a custom CRM we built, then moved to Xale, where it has run for two years, as our team reports.` | `Skymark first ran on a CRM our team built for it, which then evolved into Xale, as our team reports.` |
| 14 | `src/content/blog/scalable-crm-lessons-xale.md` (B13) | `first ran on a custom CRM Marketlube built for its lead management, then moved to Xale and has run its leads on it for two years, as reported by our team.` | `first ran on a CRM Marketlube built for its lead management, which then evolved into Xale, as reported by our team.` Plus `updated: "RELEASE_DAY"` and `## Changelog` "- RELEASE_DAY: Skymark's CRM history as the founder confirmed it on 8 Oct 2026: a CRM our team built for it, which then evolved into Xale." |
| 15 | CP8 `crm-implementation` (push 22; `scratchpad/consult/posts/crm-implementation.md` and the file in `consult-22` if merged) | `first ran its leads on a custom CRM Marketlube built for it, then moved to Xale and has run on it for two years, as our team reports.` | `first ran its leads on a CRM Marketlube built for it, which then evolved into Xale, as our team reports.` Fix in push 22 if it hasn't merged; otherwise in push 23, before CP8's day (16 Oct). Same in `crm-implementation.evidence.json` (claim CP8-14) |
| 16 | `docs/launch/gbp-pack.md`, Post 3 | `For the last two years Skymark has run on Xale, the CRM we built for study abroad teams.` | `Skymark first ran on a CRM our team built for it, which then evolved into Xale, the CRM we built for study abroad teams.` (before it is posted) |
| 17 | `docs/launch/announcements.md` | `· Skymark Education: 60+ video creatives a month (our team's count), Meta ads and a custom CRM, then two years on Xale.` and `For the last two years Skymark has run on Xale, the CRM we built for study abroad teams.` | `· Skymark Education: 60+ video creatives a month (our team's count), Meta ads, and a CRM we built for it that evolved into Xale.` and `Skymark first ran on a CRM we built for it, which then evolved into Xale, the CRM we built for study abroad teams.` (if the LinkedIn post already went out, the founder may edit it there too) |

Also: CONSENT-REGISTER §1, §7, §9 and SEO-KEYWORDS §1.1 (§4.1, §4.2). Records, not live copy: `docs/research/skymark.md` and FOUNDER-CHECKLIST H7 keep the founder's original words as quoted, with one dated line added under each: "8 Oct 2026 (EQ-2): the founder's wording now is 'first ran on crm we built for skymark, then evolved to xale'; pages say Skymark first ran on a CRM our team built for it, which then evolved into Xale." After the edits, `grep -rniE "two years (on|in)|for two years|has run .* for two years" src/ docs/launch docs/SEO-*.md docs/CONSENT-REGISTER.md` returns nothing about Skymark.

**Other edits.**

| File | Old | New | `updated` |
|---|---|---|---|
| `case-studies.ts`, the Clarix block of the header comment | `*   account ID or Ads Manager screenshot is shown. Clarix's OK to publish\n *   the ad figures, the spend above all, is pending\n *   (docs/FOUNDER-CHECKLIST.md): the spend lives only in CLARIX_ADS.spend.` | `*   account ID or Ads Manager screenshot is shown. The founder approved\n *   publishing the ad figures, spend included, on 4 Oct 2026 (CONSENT-REGISTER §8);\n *   Clarix's own written OK is not on file. The spend lives only in CLARIX_ADS.spend.` | comment only |
| `case-studies.ts`, `CLARIX_ADS.spend` comment | `* gives. Clarix's OK to publish its spend is pending (docs/FOUNDER-CHECKLIST.md): set this to\n   * undefined to drop both from the page in one edit.` | `* gives. Founder-approved on 4 Oct 2026 (CONSENT-REGISTER §8); Clarix's own written OK is not on file.\n   * Set this to undefined to drop both from the page in one edit.` | comment only |
| E1, front matter | `description` (push 21's) | `description: "Education marketing case studies from Marketlube: a college guide, design school, training institute, tuition brand, study abroad firm and school, with results."` (160) and `updated: "RELEASE_DAY"` | yes |
| E1, quick answer | the push 21 text | `> **Quick answer:** Marketlube, a growth partner in Calicut, has published eight education case studies. The headline results: 1,466 lead-form enquiries from Meta ads for Clarix Education, at ₹262 each on the ads that brought them in (Meta's count), plus a #2 Google ranking for "best bca colleges in kerala"; 5,761 course enquiries at ₹47 each for Drillshore Academy, an oil and gas training institute (Meta's count); 50+ admissions from a 45-day Meta sprint for VONA School of Design, as our team reports; 60+ videos a month for Skymark Education, also as our team reports; and 227 enquiries at ₹36.74 each from the best of three hook videos for Zealous Learning, a tuition brand (Meta's count). A Cambridge school, an online academy and Xale, the CRM built by the team behind Marketlube, complete the eight.` | |
| E1 | `Seven, each with a published case study. Six are clients; one is a product built by the team behind Marketlube.` | `Eight, each with a published case study. Seven are clients; one is a product built by the team behind Marketlube.` | |
| E1, table | (after the VONA row) | `\| [Drillshore Academy](/case-studies/drillshore-academy) \| Oil and gas training institute, Kochi \| Malayalam reels and Meta ads for its courses and placement drives \| 5,761 course enquiries at ₹47 each; 9,602 placement-drive applications at ₹5.67 each, counted apart \| Meta's count, Drillshore's Ads Manager to 4 Oct 2026 \|` | |
| E1, VONA section | `We started with the offer, not the ads.` | `We built the offer alongside the ads.` (as VONA's case study says) | |
| E1, new section after VONA's | | `## How did an oil and gas institute bring in 5,761 course enquiries?` then: "[Drillshore Academy](/case-studies/drillshore-academy) trains young people in Kochi for careers in oil and gas, from rig and offshore work to fire and safety, and runs its own placement drives through its recruitment side. We make its Malayalam reels, from the script to the shoot and the edit, and run its Meta ads, with the strategy, sales coordination and audits around them, as our team reports it. Every reel opens on the question a student is already asking, such as whether they want to work on an offshore rig, inside the first second." and "In Meta's count, its course campaigns brought in 5,761 lead-form enquiries, at ₹47 each on the 12 campaigns that produced them, and half of them came from one rig-training campaign, launched on 19 March 2026 and still running in October: 2,877 at ₹33 each. The placement drives are a different market: 9,602 job applications through lead forms at ₹5.67 each, counted apart, because a job seeker's form costs a fraction of a student's enquiry and mixing the two hides both. An enquiry is not an admission and an application is not a placement, and we have no admission figures for Drillshore, so we quote none." | |
| E1, Clarix section | `...We don't publish Clarix's admission numbers.` | add after it: "Clarix is a domestic admission and career-guidance consultancy, and our page for [study abroad and admission consultancies](/industries/education/study-abroad-consultancies) covers how we market both kinds." | |
| E1, Skymark section | `...Those are Skymark's numbers, not results we claim.` | add after it: "How we run the same work for other consultancies is on our page about [our work for study abroad consultancies](/industries/education/study-abroad-consultancies)." | |
| E1 | `A Cambridge school, an online academy and Xale, our own education CRM, complete the seven.` | replaced by the new quick answer above | |
| E1 | `## What do the seven have in common?` | `## What do the eight have in common?` | |
| E1, habit 1 | `1. **The offer comes before the ads.** VONA's GCC placements gave the ads something to say that no targeting setting could.` | `1. **The offer matters as much as the ads.** VONA's GCC placements gave the ads something to say that no targeting setting could, and Drillshore's reels open on the job a course leads to.` | |
| E1, claims list | `- **No numbers we don't have.** We don't publish admission or enrolment figures for Clarix or Zealous Learning, enquiry figures for DiYES, or leads and costs per lead for Skymark.` | `- **No numbers we don't have.** We don't publish admission or enrolment figures for Clarix, Drillshore Academy or Zealous Learning, enquiry figures for DiYES, or leads and costs per lead for Skymark, and an application to Drillshore's placement drives is a form, not a placement.` | |
| E1, changelog | | "- RELEASE_DAY: Added Drillshore Academy, an oil and gas training institute (a section, a table row and the count, now eight); Skymark's CRM history as the founder confirmed it on 8 Oct 2026; VONA's offer work described as alongside the ads, as its case study says; Xale named as the CRM built by the team behind Marketlube; links to our page for study abroad and admission consultancies." | |
| E2 | `as part of our [marketing for education businesses](/industries/education), and the team behind Marketlube built Xale` | `as part of our [marketing for study abroad and admission consultancies](/industries/education/study-abroad-consultancies), and the team behind Marketlube built Xale` (first money link moves; needs the validator change) | with the next two |
| E2 | `(the range on our education page, before any agency fee)` | `(the range on our [page for study abroad consultancies](/industries/education/study-abroad-consultancies), before any agency fee)` | yes: `updated: "RELEASE_DAY"`, `## Changelog` "- RELEASE_DAY: Skymark's CRM history as the founder confirmed it on 8 Oct 2026; the ad-spend range now points to our page for study abroad consultancies, where it moved." |
| E3 front matter | `keyword: "edtech marketing strategy india"` | `keyword: "edtech marketing strategy"` | no (registry) |
| A18 front matter | `keyword: "admission lead generation"` | `keyword: "admission marketing"` | no (registry; copy waits for its January refresh) |
| A18, timing table (link-only) | `\| CBSE, ICSE and international schools \|` · `\| Arts and science colleges (four-year UG) \|` · `\| Skill and professional courses (ACCA, CMA, logistics, aviation) \|` | `\| [CBSE, ICSE and international schools](/blog/digital-marketing-for-schools) \|` · `\| [Arts and science colleges (four-year UG)](/blog/digital-marketing-for-colleges) \|` · `\| [Skill and professional courses (ACCA, CMA, logistics, aviation)](/blog/how-to-market-a-training-institute) \|` | no |
| E4, type table (link-only) | `\| CBSE and international schools \|` · `\| Arts and science colleges \|` · `\| Skill and professional courses \|` · `\| Study abroad consultancies \|` (first cells) | `\| [CBSE and international schools](/blog/digital-marketing-for-schools) \|` · `\| [Arts and science colleges](/blog/digital-marketing-for-colleges) \|` · `\| [Skill and professional courses](/blog/how-to-market-a-training-institute) \|` · `\| [Study abroad consultancies](/industries/education/study-abroad-consultancies) \|` | no |
| E5, routine table (link-only) | `\| Schools \| Parents \|` · `\| Colleges \| Student and parent together \|` · `\| Study abroad \| Student and family, over months \|` | `\| [Schools](/blog/digital-marketing-for-schools) \| Parents \|` · `\| [Colleges](/blog/digital-marketing-for-colleges) \| Student and parent together \|` · `\| [Study abroad](/industries/education/study-abroad-consultancies) \| Student and family, over months \|` | no |
| C17, page-types table (link-only) | `\| Mandatory disclosure (CBSE schools) \|` · `\| Course page, one per programme \|` | `\| Mandatory disclosure ([CBSE schools](/blog/digital-marketing-for-schools)) \|` · `\| [Course page, one per programme](/blog/digital-marketing-for-colleges) \|` | no |
| E6 (as push 21 leaves it; link-only) | `entrance and PSC coaching, OET and German for nurses heading abroad, ACCA, aviation and logistics courses.` | `entrance and PSC coaching, OET and German for nurses heading abroad, [ACCA, aviation and logistics courses](/blog/how-to-market-a-training-institute).` | no (push 21 already set it) |
| Hub (`part-1.ts`) | as §2.1 and §2.2 | | yes |
| `reading.ts` | the education `picks` and `fallbacks` (§2.1) | | n/a |
| Skymark, Clarix case studies | `CaseCredits` line (§4.6) | | no |
| TasHeel, VONA, Drillshore, Zealous, DiYES case studies | nothing in push 23: the hub's blocks and the posts link them; their own links to the blocks and posts can follow on E-day per the plan's §4.1 | | |

Not changed: C22 (linked, not edited), A9, every other post.

### 4.9 Docs and follow-ups

- `docs/TASKS.md`: T10 status on deploy ("push 23 live RELEASE_DAY: hub sections, the study abroad page, E7 to E10 (E11 per its read)"); new rows for the 9 Oct Google reads' outcomes (Page 1 title, E10's secondary, E11), the day-28 review (about 5 Nov: the hub's "Academy" title, the training-institutes intent check, Page 1's first Search Console read) and Page 1's day 90 (about 8 to 10 Jan 2027).
- `docs/FOUNDER-CHECKLIST.md`: G4a and G4b asks in the plan's §6 order, Skymark's Meta export first; ask 2 (Skymark) and ask 6 (Clarix) now cover Page 1.
- `docs/launch/gbp-pack.md`: one line allowing one Business Profile service per indexable industry page with published case studies, before the "Education Marketing" service goes in (plan §5.5).
- Not in scope here: B12 in the rank tracker is still unassigned (`zealous-21` notes it was "left for Drillshore's row", and `drillshore-21` adds none); push 21's lead may want it.

---

## 5. Build order and checks

1. Merge pushes 21 and 22. Confirm K82 is the last K row; confirm the Zealous and Drillshore case studies print the figures quoted here (they did on 8 Oct: `zealous-21` 3363c50, `drillshore-21` 0949421).
2. Read the 9 Oct Cowork report if it has landed: apply §1.13 (Page 1 title), §3.4 (E10's secondary and keyword), §3.5 (E11's gate).
3. Code (§4.6), content (§1, §2), edits (§4.8), registry and docs (§4.1 to §4.5), lint (§4.7), then the five post files written and fact-checked against their briefs, each dated RELEASE_DAY.
4. Checks: `node scripts/validate-posts.mjs` (the five, E1, E2, B13 and the link-only posts; it will note five posts on one day, which is intended), `npm run check:dashes`, typecheck, one snapshot build through `bin/heavy` and `npm run seo-lint -- --dir <snapshot>/.next` (title, description, H1, JSON-LD, `h2-family`, overlap, island, §1.4a title, sitemap, `llms.txt`); a copy sweep of new strings for "best" in titles and H1s, "studio", "guarantee", "100%" outside quoted rules, "coaching centre" next to Zealous, "two years"; every figure equal to its case study's; curl the xale.in links for 200; one muted Chrome at 390 and 1440 px for the hub's six anchors (`#training-institutes` lands under the nav) and Page 1, no app links clicked.
5. Deploy, IndexNow, then Cowork's Request indexing for Page 1, the hub and E7 to E11 (EQ-13).

---

## Sources read today (8 Oct 2026, IST)

| What | Where | Read |
|---|---|---|
| The approved plan, its Critic edits and the founder's answers | `docs/research/education-segments-2026-10-08/plan.md` (all 856 lines) | 14:20 |
| Research | `demand.md`, `serps.md` (with `serps-raw/appendix.md`), `proof.md`, `site.md`, `volumes.md`, `keyword-planner/2026-10-07/discover-analysis.md`; `demand-raw/ac-index.json` | 14:20 to 14:30 |
| Proof | `drillshore-founder-answers-2026-10-07.md`, `zealous-founder-answers-2026-10-07.md` (both rounds), `scratchpad/drillshore/plan.md`, `scratchpad/zealous/plan.md`, the built case studies in `drillshore-21` and `zealous-21`, `src/content/case-studies.ts` (Skymark, Clarix, DiYES, VONA, TasHeel, Xale) | 14:30 to 14:45 |
| Conventions | CONTENT-AUTHORING, SEO-PRACTICES, CONSENT-REGISTER (main and `consult-22`), SEO-KEYWORDS, SEO-BLOG-PLAN, `scripts/validate-posts.mjs` and `scripts/seo-lint.mjs` (`consult-22`), `scripts/routes.json`, the hub's content and route, the 72 posts' H2s | 14:30 to 14:50 |
| ASCI Guidelines for Advertising of Educational Institutions, Programmes and Platforms | https://www.ascionline.in/wp-content/uploads/2023/05/ASCI-GUIDELINES-FOR-EDUCATIONAL-INSTITUTIONS-PROGRAMMES-AND-PLATFORMS.pdf (§3 guarantees and the disclaimer, §4 "100%", §5(a) latest completed academic year, §5(b) rankings, §5(e) batch totals) | 14:34 |
| CCPA, "Guidelines for Prevention of Misleading Advertisement in Coaching Sector, 2024" (PIB, posted 13 Nov 2024) | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2073013 ("coaching" includes tuition and excludes counselling, sports, dance and theatre; a centre coaching more than fifty students; no assured admissions, high scores or guaranteed selections; written consent only after the student's success) | 14:35 |
| DPDP Rules 2025 | PIB backgrounder https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190655 (eighteen-month phased compliance; a parent's verifiable consent for a child's data); MeitY gazette PDFs of 13 Nov 2025 (`/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf`: Rule 10, the educational-institution exemption for tracking and monitoring; `c56ceae6c383460ca69577428d36828b.pdf`: sections 7 to 10 in force eighteen months after publication); Chambers note of 23 Feb 2026 (MeitY proposed cutting the timeline to twelve months; no notification found, so no date appears in this spec's copy) | 14:37 to 14:39 |
| CBSE Circular No. 03 of 5 Mar 2021 (Affiliation Bye-Laws 2.4.9) | https://saras.cbse.gov.in/saras/Circulars/Circular3.pdf (fees on the website; the Appendix IX Mandatory Public Disclosure "at prominent place on the website") | 14:39 |
| Google autocomplete, India settings | `suggestqueries.google.com`, client firefox: "consultancy in kerala", "study abroad marketing", "study abroad agency marketing", "digital marketing for study abroad consultants", "digital marketing for study abroad", "study abroad marketing for", "study abroad consultancy marketing", "marketing for study abroad consultancies" | 14:40 |
