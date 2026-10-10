# Page 1 copy: `/industries/education/study-abroad-consultancies`

**For:** the push 23 build lead, to paste into `src/content/industries/segments.ts` (the `IndustrySegment` entry, spec §1.12). **Written:** 8 Oct 2026, from `edu-build/spec.md` §1 (exact copy) after a line-by-line fact check against the live sources listed at the end. **Re-checked 8 Oct 2026, 21:20 to 21:50 IST** against `redesign/midnight` e8aaf25 (push 21 merged): the Skymark and Clarix figures and labels match `case-studies.ts` (Skymark's CRM history uses the founder's EQ-2 wording, which push 23 writes into `case-studies.ts`, spec §4.8); Xale's "1,000+ users and 5 lakh+ leads (Xale's own figures, October 2026)" is the fixed wording live on the education page's FAQ, and its first-page rows for "best study abroad industry crm" (2 Oct 2026) are verified rows in `case-studies.ts`; the hub's spend FAQ, the "6–9 months" benchmark and the timing FAQ's anchor text are live as quoted; every internal link resolves; both xale.in links answered 200 at 21:25 IST. **Status:** ready to paste, with four wording changes marked "Changed from the spec": two keep a Skymark fact exactly as its case study prints it, and two come from the independent fact check of 8 Oct 2026, 22:00 to 22:45 IST (FAQ 5 no longer reads as if the coaching guidelines had a fifty-student threshold; the Clarix card's body carries "(Meta's count)"). The writer's earlier change in `ad-rules` ("can also fall under") was reverted to the spec's "also fall under" in that check, for the same reason. Everything else is the spec's text word for word; the only other difference is typographic (the spec's straight quotation marks are set as curly ones). The independent fact check is §9 at the end.

**How to read this file.** Each field is a heading with its `segments.ts` key in backticks, then the exact text in a fenced block (copy everything between the fences, nothing else). Links are listed under the text they sit in: the anchor text must occur in the text exactly once. Curly quotes (“ ”) are deliberate: they paste into TypeScript strings without escaping. A generated TypeScript draft of the whole entry, built from these blocks by `edu-build/checks/page_blocks.py`, is in `pages/study-abroad-consultancies.segment.ts`.

**Release placeholders.** `RELEASE_DAY` = the day push 23 deploys (2026-10-10 as the placeholder).

---

## 1. Head

### `title` (absolute, no " | Marketlube" suffix)

```text
Study Abroad Marketing for Consultancies in Kerala
```

### `tagline` (the display line inside the H1)

```text
Study abroad.
```

### `h1` (the kicker inside the same H1)

```text
Study abroad marketing in Kerala for overseas education and admission consultancies
```

### `metaDescription`

```text
Study abroad marketing for consultancies in Kerala: reels, Meta ads, pages and a CRM. We make Skymark 60+ videos a month, as our team reports. Plan your intake.
```

### `summary` (the answer capsule)

```text
Marketlube is a study abroad digital marketing agency in Calicut for consultancies across Kerala: the overseas education firms that send students abroad and the admission consultants who guide them at home. One team makes the reels, runs the Meta and Google ads, builds the destination pages and sets up the counselling CRM, each timed to the intake you are selling. Our work includes Skymark Education, a study abroad consultancy with six offices across Kerala, and Clarix Education, a college-guidance consultancy in Kochi and Calicut.
```

The capsule names Google ads as part of the offer only. No Google Ads work is claimed for Skymark anywhere on the page.

### `audience` (one short paragraph under the capsule)

```text
This page is for owners and marketing heads of study abroad and admission consultancies, and it is one part of our education marketing work. We market consultancies; we don't place students or teach marketing courses.
```

| Link text | href |
|---|---|
| education marketing work | `/industries/education` |

(The first link to the hub, inside the first 150 words; the island check's back link.)

### `hero` (media)

| Field | Value |
|---|---|
| src | `/case-studies/skymark/reel-frames.webp` (2160 × 1280, `kind: "frame"`, `position: "center"`) |
| alt | `Frames from three Skymark Education reels side by side: a presenter under the words Free education in Austria, a presenter in a courtyard under Physics Chemistry Maths, and a presenter beside the Abroad Edu Conclave 2024 logo` |
| caption | `Frames from three of our Skymark reels: a country, a course and an event` |

Alt and caption are the Skymark case study's own (`case-studies.ts`, `skymark.hero`). Adults only.

### Calls to action in the hero

| Button | Text | Target |
|---|---|---|
| Primary | `Plan your next intake` | `/contact` |
| Second | the existing WhatsApp button | prefilled message `study abroad marketing` |

---

## 2. `sections` (content-supplied H2s, in this order)

### 2.1 `id: "how-families-choose"`

**`h2`**

```text
How do Kerala families choose a consultancy?
```

**`body`** (three paragraphs)

```text
Slowly, and together, in our experience. The student usually starts, watching reels about countries, courses, costs and visas for months before a first call. A parent, often one working in the Gulf, pays the fees and wants to meet a counsellor before anything is signed.
```

```text
The word “consultancy” works against you on its own. When we checked Google's suggestions on 8 October 2026, “consultancy in kerala” completed first to “for abroad jobs”, and the education meaning came later. That is why every ad and page we write for you says “study abroad” in its first line and names the country: a family looking for an overseas job agency scrolls past, and a student planning a degree stops.
```

```text
And a cheap lead is not the goal. What matters to a consultancy is how many students sit down with a counsellor and how many files get opened, so that is what we report on, every week.
```

Fact check: Google's suggestions for "consultancy in kerala" re-read on 8 Oct 2026 at 15:59 IST (India settings): the typed phrase, then "consultancy in kerala for abroad jobs", "… for gulf jobs", "job consultancy in kerala", and "educational consultancy in kerala" fifth (`edu-build/sources/ac-consultancy-in-kerala.json`).

### 2.2 `id: "what-we-run"`

**`h2`**

```text
What does our digital marketing for study abroad consultants cover?
```

**`lead`**

```text
Everything from the first reel to the counselling desk, run by one team in Calicut, so the reel, the ad, the page and the counsellor tell a family the same thing.
```

**`items`** (title, body, service; the template renders each with its service chip)

| # | `title` | `body` | `service` |
|---|---|---|---|
| 1 | A video engine | Short videos that each answer one student question, with the question on screen in the first second: a country, a course, a cost or a visa step. Presenters talk to camera in Malayalam, with course and country names in English. | `video-production` |
| 2 | Social creatives | Posters, carousels and stories for every intake, scholarship and deadline, in the same look as the reels, so a family recognises you before they read the name. | `social-media-marketing` |
| 3 | Meta and Google ads | Lead forms and chat ads on Meta, with students and parents in separate ads, and Google Search ads for a country and a course searched from a Kerala town. We plan the budget per destination and per intake. | `performance-marketing` |
| 4 | Destination and course pages | A page for each country and each course you place students in, with costs, entry requirements and a “last checked” date, so enquiries keep coming in the weeks the ads are paused. | `seo` |
| 5 | A website for the whole family | A site a parent working in Dubai or Doha can use on a phone: who you are, which countries you cover, your offices and counsellors, and one way to book a session. | `web-development` |
| 6 | Seminars and conclaves | Video before an event to fill the room, and after it to show the room to everyone who missed it, as we did for Skymark's Abroad Edu Conclave. | `video-production` |
| 7 | A counselling CRM | Every enquiry in one place with an owner and a next step, and one record per student with a track for each university application. | `crm-development` |

### 2.3 `id: "proof"`

**`h2`**

```text
What has this looked like for Skymark and Clarix?
```

**`intro`**

```text
Skymark sends students abroad; Clarix guides them to colleges in India. Both sell a decision a family has to trust, which is why the work looks alike. Every figure carries a label saying who measured it.
```

Then the two proof cards and the Xale line (§3 below).

### 2.4 `id: "cost-and-reporting"`

**`h2`**

```text
What will it cost, and how will we know it's working?
```

**`body`** (three paragraphs)

```text
Two costs, kept apart. The media budget goes to Meta and Google, planned per destination and per intake, with a share held back for the weeks before deadlines, when enquiries get dearer. In Clarix's admission season, an enquiry from a lead-form ad launched in February cost ₹120, and one from an ad launched in May ₹374 (Meta's count, on the ads that brought enquiries in). Our fee is separate, agreed after a call, and never mixed into the media figures.
```

```text
You'll know it's working from a weekly report in the terms a consultancy runs on: enquiries, counselling sessions booked and files opened, by destination and campaign, each with its cost. Cost per lead tells us where to look; cost per counselling session and per file opened tell us what worked.
```

```text
For the dates, our education marketing calendar maps Kerala's season; for strategy country by country, see our education consultancy marketing guide; and for running intakes in a CRM, Xale's guide to intake season planning.
```

| Link text | href |
|---|---|
| education marketing calendar | `/blog/education-marketing-calendar-kerala` |
| education consultancy marketing guide | `/blog/education-consultancy-marketing-strategy` |
| intake season planning | `https://www.xale.in/blog/intake-season-planning-for-consultancies` (HTTP 200 on 8 Oct 2026, 15:59 IST; curl again on build day) |

Fact check: ₹120 (February launches) and ₹374 (May launches), on the ads that brought enquiries in, are printed on the Clarix case study (`CLARIX_ADS.february.perEnquiry`, `CLARIX_ADS.may.perEnquiry`) and recorded in CONSENT-REGISTER §8 (founder, 4 Oct 2026).

### 2.5 `id: "ad-rules"`

**`h2`**

```text
Will our ads stay within the visa and claims rules?
```

**`body`** (two paragraphs)

```text
Yes: nothing runs until it passes. We hold every ad to the standard ASCI sets for education advertising: no promised admission, job or salary that can't be proved, no “100%” claims about things nobody can measure, and results only from the latest completed academic year.
```

```text
Visa rules change by country and by date, so every visa fact in an ad or on a page carries the date we last checked it. And if you run IELTS or language classes, their ads also fall under the consumer authority's 2024 coaching guidelines. Our education consultancy marketing guide sets out the rules with their sources, and a table of risky claims with safer wording.
```

| Link text | href |
|---|---|
| education consultancy marketing guide | `/blog/education-consultancy-marketing-strategy` |

**Fact check (independent, 8 Oct 2026, 22:00 to 22:45 IST):** the spec's wording "their ads also fall under" is restored. The writer had changed it to "can also fall under" on the reading that the guidelines cover only centres with more than fifty students. They don't: fifty students is only the definition of a "coaching centre". PIB's release of 13 Nov 2024 (re-read 22:00 IST) says "The guidelines will apply to every person engaged in coaching, meaning not just the coaching centers", and its definition of coaching takes in "instructions, study programme or tuition" and leaves out only "counselling, sports, dance, theatre and other creative activities". The guidelines' own text, clause 3 as reproduced by TaxGuru and Khaitan & Co (the Department of Consumer Affairs' own PDF didn't load on 8 Oct, around 22:05 IST: a timeout, then a refused connection): "These guidelines shall apply to all forms of advertisements by any person including an endorser engaged in coaching sector"; clause 4(2) binds "Any person who is engaged in coaching". An IELTS or language class is coaching under that definition, whatever its size.

Fact check: ASCI's Guidelines for Advertising of Educational Institutions, Programmes and Platforms, read 8 Oct 2026: §3 (no implied guarantee of "a rank, high marks, temporary or permanent job, admissions to institutions … salary increase" without substantiation), §4 (no "100%" claims "with respect to claims that are abstract and non-quantifiable"), §5(a) (claims only "of the latest completed academic year and substantiated with evidence"). This section summarises; E2's "What can a consultancy's ads promise?" keeps the detail and is never copied here.

### 2.6 `id: "crm"`

**`h2`**

```text
Which CRM will our counsellors work in?
```

**`body`** (two paragraphs)

```text
Yours, or Xale. Xale is the CRM built by the team behind Marketlube, so we say so: one record per student, a separate track for each university application, and Meta lead forms and WhatsApp coming straight in. If your team already works in another CRM, we connect your forms and ads to it instead, and the weekly report stays the same.
```

```text
Follow-up cadences, old leads and the questions a lead form should ask are covered on Xale's own site, so we don't repeat them here: start with Xale's page for study abroad teams.
```

| Link text | href |
|---|---|
| Xale's page for study abroad teams | `https://www.xale.in/best-study-abroad-crm` (HTTP 200 on 8 Oct 2026, 15:59 IST) |

Never "crm" in this page's title, H1 or keyword; the anchor stays descriptive.

---

## 3. `proof` (two cards) and `xale`

### 3.1 Card 1: Skymark Education

| Field | Value |
|---|---|
| `caseStudy` | `skymark-education` |
| `eyebrow` | `Study abroad` |

**`body`**

```text
Skymark Education is a study abroad consultancy with six offices across Kerala, from Trivandrum to Kannur. We make its video and social media creatives, more than 60 videos a month, and run its Meta ads, with over ₹15 lakh of Meta ad spend behind them, as our team reports. We made the promo reel and an event film for its Abroad Edu Conclave, and designed skymark.in. Skymark first ran on a CRM our team built for it, which then evolved into Xale, as our team reports.
```

**Changed from the spec (two places):**
- "We make its video and social creatives, more than 60 a month" became "We make its video and social media creatives, more than 60 videos a month": the Skymark case study's own sentence (`skymark.summary`), whose stat is "60+ video creatives a month". The spec's wording could be read as 60 creatives of every kind, which is a different claim.
- "We filmed its Abroad Edu Conclave and designed skymark.in" became "We made the promo reel and an event film for its Abroad Edu Conclave, and designed skymark.in": the case study says the two conclave pieces (a vertical promo reel for the 2024 edition and a landscape film from a conclave) are in our portfolio, and E2 says "We made both"; neither says who shot the event, and the house rule for Drillshore's classroom footage is the same ("never say we filmed" what isn't on file).

**`stats`** (value, label, source line: as the Skymark case study prints them)

| `value` | `label` | `source` |
|---|---|---|
| `60+` | `video creatives a month` | `Reported by our team, Sep 2026` |
| `₹15+` | `lakh of Meta ad spend, media only` | `Reported by our team, Sep 2026` (no period: the founder gave none) |
| `2,042` | `Google reviews across Skymark's six offices, rated 4.6 to 4.9` | `Our sum of Google Maps counts, 30 Sep 2026` (Skymark's own standing, not a result we claim) |

**`links`** (rendered as links under the card)

| Label | href |
|---|---|
| Read the Skymark Education case study | `/case-studies/skymark-education` |
| See the reels | `/work/skymark-reels` |

### 3.2 Card 2: Clarix Education

| Field | Value |
|---|---|
| `caseStudy` | `clarix` |
| `eyebrow` | `Admission and career guidance` |

**`body`**

```text
Clarix Education helps Class 12 students and their parents choose a college, a course and a career, from offices in Kochi and Calicut. Its Meta ads brought in 1,466 lead-form enquiries in the 2026 admission season, at ₹262 each on the 87 ads that brought enquiries in. One idea, “Build your career”, run as eight ads, brought 742 of them at ₹215 each, and its version for parents brought 145 at ₹185 (Meta's count).
```

**Changed from the spec (independent fact check, 8 Oct 2026):** " (Meta's count)" added at the end of the body. The section's intro promises "Every figure carries a label saying who measured it", and without it the 742, ₹215, 145 and ₹185 had none (the stats below label only the 1,466 and the ₹262). It is the case study's own label ("In Meta's count they brought in 1,466 lead-form enquiries") and the one CONSENT-REGISTER §8 records.

**`stats`**

| `value` | `label` | `source` |
|---|---|---|
| `1,466` | `lead-form enquiries from Meta ads in the 2026 admission season` | `Meta's count, Clarix's export to 3 Oct 2026` |
| `₹262` | `per enquiry, on the 87 ads that brought enquiries in` | `Meta's count` |
| `#2` | `on Google for “best bca colleges in kerala”` | `Our screenshot from Kerala, 2 Oct 2026` |

**`links`** (rendered as a link under the card)

| Label | href |
|---|---|
| Read the Clarix Education case study | `/case-studies/clarix` |

Fact check: every Clarix figure and label above matches `CLARIX_ADS` and the case study's stats and its verified ranking row (screenshot of 2 Oct 2026, 10:16 IST, "Seen on Google from Kerala"). No spend figure on this page (CONSENT-REGISTER §8 row: "no spend figure on this page").

### 3.3 `xale` (the line under the cards)

**`text`**

```text
Skymark runs on Xale today, and Clarix's team works its leads in it, as reported by Xale. Xale is the CRM built by the team behind Marketlube: 1,000+ users and 5 lakh+ leads (Xale's own figures, October 2026). On Google, searched from Kerala on 2 October 2026, xale.in was on the first page for “best study abroad industry crm” (our screenshot).
```

**`links`** (rendered as a link under the line)

| Label | href |
|---|---|
| Read the Xale case study | `/case-studies/xale` |

**Never on this page:** Skymark's ad claims or counters, any Skymark lead, enquiry or admission number, any figure from Skymark's Xale workspace (CONSENT-REGISTER §9), Xale's customer strip, "built skymark.in", Clarix's universities or programmes, Clarix beside Campusways, "two years on Xale".

---

## 4. `faqTitle` and `faqs`

### `faqTitle` (content-supplied; the template marks it `data-lint-h2="skip"`)

```text
Questions consultancies ask us
```

### FAQ 1 (`informational: true`; moved word for word from the hub)

**`question`**

```text
What does a study-abroad consultancy spend on ads?
```

**`answer`**

```text
Most start between ₹60,000 and ₹1.5 lakh a month in media for two or three destination countries, plus a flat management fee. Cost per lead swings widely by country and course, so we report cost per counselling session and per file opened. Those are the numbers that actually drive revenue.
```

### FAQ 2 (`informational: true`; carries the moved "6–9 months" benchmark)

**`question`**

```text
How early should we start marketing for an intake?
```

**`answer`**

```text
Six to nine months before it: that is the lead window we plan before each study abroad intake. Families take months to decide, and in the accounts we run, enquiries cost more as deadlines close in. Deadlines differ by country and course, so check each one's official dates; our education marketing calendar maps Kerala's own season.
```

| Link text | href |
|---|---|
| education marketing calendar | `/blog/education-marketing-calendar-kerala` |

### FAQ 3 (no markup: hiring)

**`question`**

```text
Do you work with admission and career-guidance consultancies too?
```

**`answer`**

```text
Yes. Clarix Education, which helps Class 12 students and their parents choose a college, a course and a career in India, is one of them; its case study shows the Meta ads, the website and the search work. The job is much the same as for study abroad: one family decision, a counsellor and a season to time it to.
```

| Link text | href |
|---|---|
| its case study | `/case-studies/clarix` |

### FAQ 4 (no markup)

**`question`**

```text
Do we have to move our leads to Xale?
```

**`answer`**

```text
No. Xale is the CRM built by the team behind Marketlube, and Skymark and Clarix both work in it, but we can connect your ads and forms to the CRM you already use and report from there.
```

### FAQ 5 (no markup)

**`question`**

```text
Can you also market our IELTS or language classes?
```

**`answer`**

```text
Yes. A language class sells like a batch, with a start date, a test date and a fee, so its campaigns run to those dates. Those ads also fall under the consumer authority's 2024 coaching guidelines, which count tuition as coaching and apply to anyone who coaches, not only to centres with more than fifty students: no guaranteed scores or selections, and a student's name or photo only with written consent taken after their result. We haven't published a case study for a language class yet.
```

**Changed from the spec (independent fact check, 8 Oct 2026):** "which count tuition as coaching and cover centres with more than fifty students" became "which count tuition as coaching and apply to anyone who coaches, not only to centres with more than fifty students". As the spec worded it, the clause reads as a size threshold, and there is none for these rules: fifty students only defines a "coaching centre" (see the fact check under `ad-rules`).

Fact check (PIB, "Central Consumer Protection Authority Issues Guidelines for 'Prevention of Misleading Advertisement in Coaching Sector'", posted 13 Nov 2024, re-read 8 Oct 2026, 22:00 IST): "The guidelines will apply to every person engaged in coaching, meaning not just the coaching centers, but also any endorsers"; "'Coaching' includes academic support, imparting education, guidance, instructions, study programme or tuition … but does not include counselling, sports, dance, theatre and other creative activities"; "'Coaching Center' includes a center … for providing coaching to more than fifty students"; prohibits false claims of "Assured admissions, high exam scores, guaranteed selections"; students' names, photos or testimonials only with "written consent … obtained only after the student's success". Clause 4(2) of the guidelines, as TaxGuru reproduces it: "Any person who is engaged in coaching shall not use name, photographs, testimonial or videos of successful candidate in an advertisement without candidate's written consent. The consent in this regard shall be taken subsequent to the selection."

### FAQ 6 (no markup)

**`question`**

```text
Do you work with consultancies outside Kerala, or in the Gulf?
```

**`answer`**

```text
Yes, across India, from our office in Calicut. Many of the parents who pay work in the Gulf, so their campaigns run in Gulf evenings; our guide to targeting Gulf NRIs on Facebook and Instagram covers how. We don't have an office in the Gulf.
```

| Link text | href |
|---|---|
| targeting Gulf NRIs on Facebook and Instagram | `/blog/how-to-target-nris-facebook-ads` |

Two informational answers (FAQs 1 and 2), so `FAQPage` markup carries exactly those two.

---

## 5. `cta`, `closing`, `reading`

### `cta`

| Field | Text |
|---|---|
| `eyebrow` | `Study abroad marketing` |
| `title` | `Plan your next intake.` |
| `lead` | see the block |

```text
Tell us which countries and intakes you're selling and what a counselling session is worth to you. We'll come back with a plan in writing, built as one team in Calicut so every rupee you spend has to earn its keep.
```

### `closing` (just above the CTA)

```text
Not a consultancy? Our education marketing page covers schools, colleges, academies, training institutes and coaching centres.
```

| Link text | href |
|---|---|
| education marketing page | `/industries/education` |

### `reading`

| Field | Value |
|---|---|
| title | `Reading for consultancy teams.` |
| picks | `education-consultancy-marketing-strategy`, `education-marketing-calendar-kerala`, `convert-enquiries-into-admissions`, `cost-per-lead-benchmarks-india-uae` |

---

## 6. The rest of the entry (not visible copy)

| Key | Value |
|---|---|
| `industry` | `education` |
| `slug` | `study-abroad-consultancies` |
| `name` | `Study abroad consultancies` |
| `creditLabel` | `Study abroad and admission consultancies` |
| `keyword` | `study abroad marketing` |
| `services` | `video-production`, `social-media-marketing`, `performance-marketing`, `seo`, `web-development`, `crm-development` |
| `intentCheck.date` | `2026-10-08` |
| `intentCheck.source` | `serps.md (DuckDuckGo 7 Oct: 'study abroad consultancy marketing' 6 study abroad agency pages and 3 guides in 10; 'digital marketing for study abroad consultants kerala' five Kerala agency pages), demand.md §5, discover-analysis.md §2, Google autocomplete re-read 8 Oct 14:40 IST and again 15:59 IST` |
| `intentCheck.googleRead` | from the 9 Oct Cowork report (STEP 4, search 4), when it lands |
| `gate.day90` | about 8 to 10 January 2027 |
| `updated` | `RELEASE_DAY` |

**Schema** (spec §1.7, unchanged): `Service` (`@id` `https://marketlube.in/industries/education/study-abroad-consultancies#service`, `name` = the title, `serviceType` "Study abroad consultancy marketing", `audience` a `BusinessAudience` with `audienceType` "Study abroad and education consultancies", `provider` `/#organization`, `areaServed` Kerala in India, `hasOfferCatalog` one `Offer` per §2.2 item, no prices) · `ItemList` of Skymark and Clarix · `BreadcrumbList` (Home, Industries, Education, Study abroad consultancies) · `FAQPage` with FAQs 1 and 2 only · no `Review`, `AggregateRating`, `Course` or `VideoObject`.

**Share card alt:** `Study abroad marketing for consultancies in Kerala, by Marketlube` (spec §1.8).

**`llms.txt` line** (spec §1.8):

```text
- [Study abroad marketing for consultancies in Kerala](https://marketlube.in/industries/education/study-abroad-consultancies): reels, Meta and Google ads, destination pages and a counselling CRM for study abroad and admission consultancies; work for Skymark Education and Clarix Education.
```

---

## 7. Fallback copy (spec §1.13: use only if the 9 Oct Google read shows fewer than 3 consultancy-marketing pages in Google's first 10 for "study abroad marketing")

| Field | Fallback copy |
|---|---|
| `title` | `Digital Marketing for Study Abroad Consultants in Kerala` |
| `h1` | `Digital marketing for study abroad consultants and admission consultancies in Kerala` |
| `metaDescription` | `Digital marketing for study abroad consultants in Kerala: reels, ads and a CRM. We make Skymark 60+ videos a month, as our team reports. Plan your next intake.` |
| `summary`, first sentence | `Marketlube is a study abroad digital marketing agency in Calicut, and our study abroad marketing serves consultancies across Kerala: the overseas education firms that send students abroad and the admission consultants who guide them at home.` |
| H2 of `what-we-run` | `What does our study abroad marketing cover?` |
| Registry | SEO-KEYWORDS §1.4a primary becomes "digital marketing for study abroad consultants (kerala)"; tracker K83 drops to P2 and K84 rises to P1 |

---

## 8. Checks run on this copy (8 Oct 2026; `edu-build/checks/`)

Lengths, dashes, banned words, link anchors and word counts: `checks/page_blocks.py` (output `checks/page1-blocks.txt`). 8-word overlap with the hub as it stands after push 23 and with E2: `checks/overlap.py` (output `checks/overlap-page1.txt`). H2 family: `checks/h2family.mjs` (output `checks/h2family-final.json`).

## Sources read for this page (8 Oct 2026, IST)

| What | Where | Read |
|---|---|---|
| Skymark, Clarix, Xale case studies (figures, labels, alt and caption) | `src/content/case-studies.ts` at `redesign/midnight` 0b2718f | 15:20 |
| E2, for the overlap check and its ad-rules and conclave lines | `src/content/blog/education-consultancy-marketing-strategy.md` | 16:05 |
| ASCI Guidelines for Advertising of Educational Institutions, Programmes and Platforms | https://www.ascionline.in/wp-content/uploads/2023/05/ASCI-GUIDELINES-FOR-EDUCATIONAL-INSTITUTIONS-PROGRAMMES-AND-PLATFORMS.pdf (copy: `edu-build/sources/asci-education-guidelines.pdf`) | 15:54 |
| CCPA coaching guidelines (PIB, posted 13 Nov 2024) | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2073013 (copy: `edu-build/sources/pib-ccpa-coaching-2073013.txt`) | 15:54 |
| Google suggestions, India settings: "consultancy in kerala", "study abroad marketing" | `suggestqueries.google.com`, client firefox (copies: `edu-build/sources/ac-*.json`) | 15:59 |
| xale.in links (HTTP status) | `/blog/intake-season-planning-for-consultancies`, `/best-study-abroad-crm` | 15:59 |

---

## 9. Independent fact check (8 Oct 2026, 22:00 to 22:45 IST)

Checked by the push 23 fact-checker for E10, E11 and the page copy, against `redesign/midnight` 79ed1b1 (push 21 merged; 79ed1b1 changes only `docs/TASKS.md` after e8aaf25). Downloads and scripts are in `edu-build/fc2/`.

**Sources re-opened today:** ASCI's education guidelines PDF (HTTP 200, 22:00; byte-identical to the writer's copy; §3, §4 and §5(a) re-read); PIB's release of 13 Nov 2024 on the coaching guidelines (200, 22:00); the guidelines' clauses 2 to 4 as TaxGuru and Khaitan & Co reproduce them (the Department of Consumer Affairs' PDF didn't load: a timeout, then a refused connection, about 22:05); Google's suggestions for "consultancy in kerala" and "study abroad marketing" (22:19: "consultancy in kerala for abroad jobs" first, "educational consultancy in kerala" fifth, as the page says); xale.in's `/blog/intake-season-planning-for-consultancies`, `/best-study-abroad-crm`, `/blog/follow-up-cadence-for-study-abroad-leads`, `/blog/re-engage-old-study-abroad-leads` and `/blog/meta-instant-form-questions-for-study-abroad-leads` (all 200, so "follow-up cadences, old leads and the questions a lead form should ask are covered on Xale's own site" holds); every internal link on the page (all in `scripts/routes.json`; each existing one 200 on marketlube.in at 22:09, the hero still included).

**Client facts, against `case-studies.ts` at 79ed1b1:** Skymark's six offices "from Trivandrum to Kannur", "more than 60 videos a month", "over ₹15 lakh of Meta ad spend", "designed skymark.in", the stats and their source lines, and the hero's alt and caption match; the CRM history is the founder's EQ-2 wording, which push 23 writes into the case study (spec §4.8); "We made the promo reel and an event film for its Abroad Edu Conclave" matches the case study's "A conclave promo and film, in our portfolio since January 2025" under "What we do for Skymark". Clarix's 1,466 at ₹262 on 87 ads, "Build your career" as eight ads with 742 at ₹215, the parents' version with 145 at ₹185, February ₹120 against May ₹374, and #2 for "best bca colleges in kerala" (screenshot of 2 Oct 2026, from Kerala) match `CLARIX_ADS` and the verified ranking row. Xale: Skymark and Clarix are in its customer list "as reported by Xale"; the "best study abroad industry crm" row is verified (screenshot, 2 Oct 2026, from Kerala); "1,000+ users and 5 lakh+ leads (Xale's own figures, October 2026)" is the fixed wording live on the education page.

**Changes:** `ad-rules` restored to the spec's "their ads also fall under" (the writer's "can also" rested on a fifty-student threshold the rules don't have); FAQ 5's "and cover centres with more than fifty students" became "and apply to anyone who coaches, not only to centres with more than fifty students"; the Clarix card's body now ends "(Meta's count)", so its 742, ₹215, 145 and ₹185 carry a label as the section's intro promises. The TypeScript draft was regenerated from this file with `checks/page_blocks.py` (title 50, H1 83, description 160 characters; 1,788 visible words; no dashes, no "studio"; "guarantee" only inside the FAQ 5 rule).

**Checks:** H2 family (spec §4.7 code) over 31 education posts plus the hub and this page: the worst pair shares 1, and this page's six H2s match none. 8-word overlap: 1.4% with the hub's new sections, 1.1% with E2, 1.9% with E1, all far under 20%.

**Not verified:** FAQ 2's "in the accounts we run, enquiries cost more as deadlines close in" and FAQ 6's "across India" are our team's account (only Clarix's published February-to-May rise is on file, and it is a college-guidance season, not a study abroad intake). The 9 Oct Google read for the title (switch rule, §7) had not landed.

**Status:** ready to paste, with the switch rule still to apply on 9 Oct.
