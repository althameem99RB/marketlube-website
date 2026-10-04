# Education keywords: demand, SERPs and the E-wave plan (October 2026)

**Written 4 Oct 2026** by the education content lead session, on branch `posts/wave2`, for the founder's request of the same day: "create and publish seo blog based on why marketlube wins in the area of marketing edtech instituions or so, something like that, and our clientile too, also, create blog posts based on best marketing strategies for education consultancy marketing, or something like that, research keyword volumes around these and prepare well studied data, then make blogs. edtech marketing, education consultancy marketing, digital marketing for increased admissions, etc."

**What this is.** The keyword research behind the E-wave (four new education posts) and the owner of every education query we found. Owners of record stay `docs/SEO-KEYWORDS.md` (money pages) and `docs/SEO-BLOG-PLAN.md` (posts); this file adds the evidence and the E-wave rows.

**What it is not.** Absolute search volumes. We have no paid keyword tool, so no number below is a monthly search count. §6 lists the seeds to run through Google Ads Keyword Planner (the founder's Chrome agent can do it) when absolute volumes are wanted.

---

## 1. Method: what each number is

| Signal | What it is | What it is not | How we read it |
|---|---|---|---|
| **Google Trends index** (trends.google.com, read 4 Oct 2026, 19:30 to 20:00 IST) | Search interest from 0 to 100, relative to the highest point in that request's own chart (one region, one period). Terms compared in the same request share one scale | A count of searches. A term with too little volume shows 0 | Five-year weekly series for India (`IN`) and Kerala (`IN-KL`), 12-month series, "interest by subregion" and related queries. Raw JSON kept in the session scratchpad (`scratchpad/edu/out1`, `out2`) |
| **Interest by subregion** | The share of all searches in a state that were for the term, scaled so the top state is 100 | A volume ranking: a small state with a high share can beat a big one | Used only to say where Kerala sits among the states that had enough data |
| **Google autocomplete** (`suggestqueries.google.com`, `gl=in`, `hl=en`, 4 Oct 2026; 310 seed phrases in three batches) | Phrases Google suggests as you type: evidence that people type them | How many people. Suggestions also follow the requester's location: many came back with Coimbatore localities (Saravanampatti, RS Puram), so the endpoint placed this office's connection near Coimbatore | Presence of a phrase and its modifiers ("in india", "pdf", "ideas") |
| **SERPs** | The session's web search tool (a US-based index, no location) on 4 Oct 2026 | Google India from Kozhikode. No map pack, no AI Overview, no People Also Ask | "What kind of page ranks" and the gap, never a position |
| **People Also Ask** | Not retrievable today: Google answered automated requests from this machine with an "unusual traffic" captcha (plain request and a headless browser both, 4 Oct 2026) | n/a | Replaced by autocomplete's question forms ("how to…", "what is…"), which is where PAA questions usually come from. Check PAA by hand from Kozhikode before the next refresh |

**A caution on Trends that changes the reading.** Every multi-word marketing phrase we pulled ("education marketing", "school marketing", "college marketing", "student recruitment", "admission marketing", and also consumer phrases such as "study in uk" and "study in canada") jumps three to five times in the week of 2 to 8 November 2025, in India and in Kerala, then drifts down through 2026. Exam and test names ("keam", "neet", "ielts", "oet") and "college admission" do not jump. A jump that hits unrelated phrases on the same day is a change in how Trends samples or groups queries, not a surge in demand. **So we compare only periods before November 2025** (full years 2022 to 2024 and January to October 2025) and never read the jump as growth. An earlier single-term reading in this session that showed "education marketing" doubling is withdrawn for that reason.

---

## 2. What Google Trends shows

### 2.1 India, five years, one shared scale (anchor: "education marketing")

Yearly averages of the weekly index. "2025*" is January to October 2025, before the sampling jump.

| Term | 2022 | 2023 | 2024 | 2025* | Weeks with data (of 262) | Reading |
|---|---|---|---|---|---|---|
| college marketing | 31.1 | 29.8 | 24.6 | 25.9 | 262 | The biggest of the set, and mixed: jobs and courses as well as institutions' marketing |
| school marketing | 22.5 | 20.7 | 20.5 | 21.4 | 262 | Steady; related queries are generic ("what is marketing", "harvard business school") |
| education marketing | 15.6 | 13.8 | 12.9 | 16.2 | 262 | Flat for four years; top related: "education marketing services", "strategy", "agency" ("agency" rising +110%) |
| student recruitment | 14.1 | 12.7 | 11.3 | 13.7 | 262 | Mostly job and UK university intent; Kerala sits 19th of 31 states |
| admission marketing | 8.8 | 7.7 | 6.8 | 9.3 | 250 | Small but steady, and the most seasonal (§2.3) |
| digital marketing for education | 0.7 | 0.2 | 0.2 | 0.8 | 49 | Thin; top related: "digital marketing for educational institutions" |
| digital marketing for colleges | 2.4 | 2.2 | 0.8 | 0.7 | 78 | Thin and falling |
| edtech marketing | 0.5 | 0.2 | 0.1 | 0.3 | 30 | Thin; top related "edtech marketing strategy", rising "edtech marketing agency" (Breakout) |
| study abroad marketing | 0.1 average | | | | 8 | Thin nationally, but **Kerala has the highest share of any state** (Kerala 100; Delhi, Haryana and Maharashtra 33; the only four states with data) |
| education consultancy marketing | 0.1 average | | | | 4 | Too little for Trends |
| digital marketing for schools · educational institutions · coaching centres; coaching institute marketing; how to increase admissions; school marketing ideas; education lead generation | 0 to 0.4 | | | | 0 to 13 | Too little for Trends; all of them exist in autocomplete (§3) |

### 2.2 Where Kerala sits (interest by subregion, India, five years)

| Term | Kerala's value | Kerala's place |
|---|---|---|
| study abroad marketing | 100 | 1st of 4 states with data |
| digital marketing for education | 66 | 3rd of 15 |
| education marketing | 70 | joint 6th of 29 (Delhi 100, Chandigarh 96) |
| college marketing | 59 | 6th of 31 |
| admission marketing | 43 | 7th of 25 |
| school marketing | 44 | 12th of 33 |
| student recruitment | 17 | 19th of 31 |
| edtech marketing | 0 | no data (Delhi and Karnataka lead) |

Read: Kerala searches for education marketing in a higher share than most states, and it is the one state where "study abroad marketing" shows up at all. Kerala-only five-year requests for the same B2B phrases return data in at most 24 of 262 weeks ("school marketing" 24, "education marketing" 14, none for "study abroad marketing" on its own): too thin to chart, which is why the posts lean on India-level demand and Kerala-specific proof.

### 2.3 Seasons: when institutions look for help, and when families search

India, average weekly index by calendar month, 2022 to 2024 (clean years):

| Term | Peak | Low | Peak vs low |
|---|---|---|---|
| admission marketing | June 10.2, May 10.1 | December 5.4, October 5.9 | 1.9 times |
| college marketing | June 34.8, May 33.9 | October 21.9 | 1.6 times |
| school marketing | February 24.7, January 23.1 | October 18.2 | 1.4 times |

Kerala, families' searches, average weekly index by month over five years:

| Term (Kerala) | Peak months | Quiet months |
|---|---|---|
| college admission | June 54.9, May 42.0, July 40.3 | December 6.1 (June is nine times December) |
| degree admission | June 10.7, July 8.1, May 7.6 | December 0.6 |
| plus one admission | May 10.2, June and July 7.5 | January to April, near 0 |
| school admission | May 11.0, March 8.8 | August 3.6 |
| study abroad | flat, 8.5 to 11.5, slight May and June rise | none |

Kerala, last 12 months (October 2025 to October 2026, monthly averages on one scale): "keam" 38 in January (applications), 46 in April (the test), 39 to 43 from May to July (results and allotment), 5 in October; "neet" climbs from 19 in January to 56 in July; "cuet" 32 in January, 17 in May.

**What it means for the posts:** institutions search for admission marketing help in May and June, at the same moment families search for admissions. That is late: in Clarix's 2026 Meta account, enquiries from ads launched in February cost ₹120 each against ₹374 for ads launched in May (§5, E4).

### 2.4 Kerala study-abroad demand has moved (one phrase per country)

Kerala, five years, one shared scale; yearly averages; "2025*" = January to October 2025:

| Term (Kerala) | 2022 | 2023 | 2024 | 2025* |
|---|---|---|---|---|
| study in uk | 64.3 | 31.6 | 24.7 | 14.1 |
| study in canada | 51.9 | 32.2 | 9.0 | 1.1 |
| study in germany | 33.2 | 33.3 | 24.2 | 18.8 |
| study in australia | 18.5 | 21.0 | 8.7 | 1.5 |
| study in ireland | 3.8 | 3.5 | 0.8 | 0.4 |

Language tests, Kerala, same method: "ielts" 84.6, 66.8, 33.0, 21.2; "oet" 34.7, 28.5, 14.1, 4.3; "goethe" (German) 7.5, 17.9, 24.2, 15.9; "pte" 5.0, 9.7, 9.5, 8.8.

Read: in Kerala, the Germany phrase held up best and was the most searched of the five in January to October 2025; the Canada phrase fell by about 98% from 2022, in the years Canada capped study permits. India as a whole moved less (Canada 28.8 to 7.3; UK 20.8 to 12.5; Germany 12.4 to 10.6). One phrase per country is a narrow lens (people also type "uk student visa", "masters in germany"), so E2 uses this as a direction, not a market share.

---

## 3. What autocomplete shows (India locale, 4 Oct 2026)

| Cluster | Suggestions seen (selection) | Reading |
|---|---|---|
| Education consultancy | "education consultancy marketing strategy", "marketing strategy for education consultancy", "marketing plan for education consultancy pdf", "marketing strategy for overseas education consultants", "education consultancy marketing strategies in india", "how to promote education consultancy", "how to get students for study abroad consultancy in india", "how to generate leads for study abroad", "how to generate leads for overseas education", "study abroad advertising ideas", "study abroad promotion ideas", "meta ads for education consultancy in india", "study abroad ads malayalam", "study abroad creative ads malayalam" | A real how-to cluster with an India modifier and two Malayalam ad suggestions. Owner: **E2** |
| Edtech | "edtech marketing strategy", "edtech marketing strategy in india", "edtech marketing strategy pdf", "marketing strategies for edtech companies", "marketing strategy for edtech startups in india", "digital marketing for edtech startups", "performance marketing for edtech", "email marketing for edtech", "edtech customer acquisition cost", "how to market edtech startup in india", "edtech go to market strategy template" | A how-to cluster, small. Owner: **E3** |
| Online courses | "how to sell online courses in india", "best platform to sell online courses in india", "how to promote online courses on social media", "how to sell courses on instagram in india", "how to sell courses on youtube in india", "how to launch an online course", "webinar funnel for courses" | Creator and academy intent. **E3** covers it as a section |
| Admissions how-to | "how to increase school admissions in india", "how to increase admission in private school", "how to increase admissions in college", "how to increase admission in coaching classes", "digital marketing to increase admissions in india", "how digital marketing increases admissions in india", "how to generate leads for college admission", "marketing strategy for school admissions in india", "school admission marketing ideas", "school admission campaign ideas", "facebook ads for school admission", "admission marketing strategy in india" | The founder's "digital marketing for increased admissions" intent. Owner: **A18** (refresh, §5 R1) |
| Case studies and clients | "education marketing case study examples", "education marketing case study in india", "admission marketing case study examples", "study abroad marketing case study examples", "edtech marketing case study examples", "meta ads case study education in india", "marketlube clients list", "marketlube clients in india" | Proof and brand intent, including two brand queries for our clients. Owner: **E1** |
| Calendar | "school marketing calendar", "education marketing calendar template", "marketing calendar for schools in india", "admission calendar 2026-27", "kerala academic calendar 2026-27" ("admission marketing calendar" returns nothing) | Planning intent. Owner: **E4** |
| Coaching centres | "how to promote coaching centre", "how to promote tuition centre", "marketing ideas for coaching classes", "offline marketing ideas for coaching classes", "digital marketing strategy for coaching institutes", "how to increase students in coaching centre" | Rich and unowned. **Gap** for a later post (§7) |
| Exam dates (consumer) | "keam 2027 exam date", "neet 2027 exam date", "cuet 2027 exam date", "plus two exam date 2027", "sslc exam date 2027 kerala", "calicut university admission 2026 first allotment", "plus one admission 2026 kerala last date" | Families' navigational searches. Not targeted; E4 cites the official dates |

---

## 4. Who ranks today (US-based web index, 4 Oct 2026)

| Query | Kind of page that ranks | The opening |
|---|---|---|
| marketing strategies for overseas education consultants india | Indian agency blogs (hemant.co.in, brandchanakya.in, digitalvignan.com, kingofdigitalmarketing.com), a LinkedIn article, a consultancy's own page | Generic channel lists. None shows a consultancy's own numbers, Kerala's destination shift or the advertising rules |
| edtech marketing strategy india | Think with Google India (AI campaigns for edtech), upGrowth, GrowthJockey, StartupTalky, Skovian, deepsense, a JETIR paper | No one covers UGC's and AICTE's warning on franchise degrees, CCPA's dark-pattern rules or a creator-scale academy |
| how to increase admissions in college (india) | Agency guides (gladowl, hashtagit, akkimediaone, bunjy, modifyed) | Channel lists without dates, costs or a season curve |
| digital marketing for educational institutions | US agencies and lists (Straight North, Thrive), Salesforce, Indian agencies | Nothing Kerala-specific |
| education marketing calendar india | inqrise.in, Golden Markers (schools), edusolpro (universities), skoodos (parents' timeline) | Built on the CBSE April start. Kerala's June start, HSCAP, CAP and KEAM are missing, and no one has season cost data |
| education marketing case studies india | Agency case pages (Graffiti9, DigiChefs, Aarna Systems), a "top 10" list, US vendors (EAB) | Numbers without a source, a date or a label |
| study abroad consultancy marketing ideas kerala | Consumer lists of Kerala consultants, freshmindideas.com (SEO for consultancies) | The marketer's question is answered by one agency blog |

---

## 5. The E-wave: four new posts and one refresh

Each owns one intent that no money page, live post, wave 1 or C-wave post, case study or xale.in page owns. Read with SEO-KEYWORDS §1 and the wave 2 plan §3.

| # | Slug | Title (characters) | Primary query (intent) | Date | Why it doesn't cannibalise |
|---|---|---|---|---|---|
| E1 | `education-marketing-case-studies` | Education Marketing Case Studies: Our Clients and Results (57) | education marketing case studies (proof, list); also "marketlube clients" | 2026-10-06 (founder: first) | The roundup across six studies; each case study keeps its own brand queries, and `/industries/education` keeps "education marketing agency kerala". E1 never targets the agency query and links the money page in its first 150 words |
| E2 | `education-consultancy-marketing-strategy` | Education Consultancy Marketing Strategy for 2027 Intakes (57) | education consultancy marketing strategy (how-to); also "marketing strategy for overseas education consultants", "how to generate leads for study abroad" | 2026-11-07 (provisional) | The education page keeps "study abroad consultancy marketing" (agency intent, an H2); xale.in keeps the CRM side (follow-up cadence, Meta instant form questions, speed to lead, intake operations), and E2 links there; A18 stays with institutions |
| E3 | `edtech-marketing-strategy-india` | EdTech Marketing Strategy in India: Channels, Costs, Rules (58) | edtech marketing strategy india (how-to); also "marketing strategy for edtech startups in india", "how to sell online courses in india" | 2026-11-08 (provisional) | No page targets it. xale.in's "best CRM for edtech" post is a product comparison, linked as the CRM example |
| E4 | `education-marketing-calendar-kerala` | Education Marketing Calendar for Kerala's 2027 Admissions (57) | education marketing calendar / school marketing calendar (planning), Kerala | 2026-11-09 (provisional) | A18 owns "admission lead generation" (the 90-day method); E4 owns the dated month-by-month calendar and links A18 for execution. xale.in's intake planning post owns consultancy operations; E4's study-abroad lane links it |
| R1 | `education-admission-marketing-kerala` (A18, refresh) | unchanged | admission lead generation, widened to "digital marketing for increased admissions" | keeps 2026-09-29 | **Handed to the coordinator** (4 Oct 2026 instruction: it is adding Clarix's Meta figures to A18 on a separate branch, so this session does not edit A18). Suggested changes below |

**R1, suggested changes to A18 (not applied here).** Keep the slug, the target query and the structure; set `updated` only with a changelog line.
- Description (152 characters): "How digital marketing increases admissions for Kerala colleges, schools and coaching centres: a 90-day plan, a counsellor CRM, WhatsApp and ad rules."
- A new H2 after the 90-day blocks, "How does digital marketing increase admissions in practice?": Clarix (1,466 lead-form enquiries at ₹262, Meta's count; February launches ₹120 against May ₹374; the parents' version ₹185), VONA (the 45-day sprint, the offer in the first seven seconds, 50+ admissions reported) and Xale as the counsellor CRM. No admissions figures for Clarix.
- One line under "When does admission season start in Kerala?" linking E4 for the dated 2027 calendar.
- The WhatsApp pricing sentence still says Meta "will" charge for service messages "from 1 October 2026": change the tense after re-opening Meta's pricing page.
- Links to E1 (closing paragraph) and E2 (the study-abroad row); an informational FAQ on what an admission enquiry costs on Meta (₹150 to ₹400 and ₹200 to ₹600, 2025; Clarix's ₹262 inside both).

**On the wave 2 plan's "not a post" verdict.** §7 of `content-wave-2-plan.md` rejected "study abroad marketing in 2026" because the education page owns the agency intent, xale.in has 20+ consultancy guides and A18's January refresh would carry the intake changes. The founder asked for consultancy strategy posts on 4 Oct 2026, so E2 exists, scoped around all three: the agency intent stays on the money page, xale.in's CRM topics are linked rather than repeated, and E4 (not A18) carries the 2027 calendar.

**First-party proof by post.** E1: all six education case studies plus Clarix's Meta export (Meta's counts). E2: Skymark (as published), Clarix's creative tests, our Kerala Trends reads (§2.4). E3: Xale's search results as published, TasHeel's Instagram growth, Clarix's content engine. E4: Clarix's cost by launch month, VONA's 45-day timing, DiYES's 2026-27 admissions page, our Trends seasons (§2.3).

**Cluster links.** Every E post links `/industries/education` early, its sibling E posts, A18 and C17 where they fit, the client case studies and `/case-studies/xale`. Links to posts that aren't live yet render as plain text until their day on `redesign/midnight` (`components/blog/scheduled-links.ts`), so drafts can carry them.

---

## 6. Seeds that need Google Ads Keyword Planner (absolute volumes)

Run for **India** and for **Kerala** (and Kozhikode and Kochi where Planner allows), last 12 months, with monthly breakdown:

education marketing · admission marketing · school marketing · college marketing · digital marketing for schools · digital marketing for colleges · digital marketing for educational institutions · education consultancy marketing strategy · marketing strategy for overseas education consultants · study abroad marketing · how to get students for study abroad consultancy · edtech marketing strategy · marketing strategy for edtech startups · how to sell online courses in india · education marketing case study · school marketing calendar · how to increase admissions in school · how to increase admissions in college · admission lead generation · how to promote coaching centre · education marketing agency kerala (money page) · study abroad consultancy marketing (money page H2).

Planner shows ranges unless an account spends, and it groups close variants, so record the range and the grouping it used.

---

## 7. Gaps and what was left out

- **Coaching centres.** "how to promote coaching centre", "marketing ideas for coaching classes" and "digital marketing strategy for coaching institutes" are rich in autocomplete and unowned. A later post needs a coaching client we can name; until then A18 and E4 mention coaching seasons.
- **Malayalam.** Autocomplete shows "study abroad ads malayalam" and "study abroad creative ads malayalam". A Malayalam guide needs a Malayalam author (SEO-BLOG-PLAN §G).
- **"best education marketing agency in kerala"** (the founder's AI Overview example was the general "best digital marketing agency in kerala"). Both belong to money pages (`/industries/education`, `/digital-marketing-agency-kerala`) and B5. E1 supports them with quotable, dated facts; no post targets them.
- **People Also Ask and AI Overviews** for these queries need a hand check from Kozhikode (Google blocked automated reads today).
- **Student recruitment** and **edtech jobs** queries: job intent, skipped (SEO-KEYWORDS §3).
