# Google Keyword Planner volumes, 7 Oct 2026

**Source:** Claude Cowork in the founder's signed-in Chrome ran `docs/prompts/cowork-keyword-planner-2026-10-07.md` (Google Ads Keyword Planner, English, Google search only, **1 Sep 2025 to 31 Aug 2026**). The account has no active ad spend, so Keyword Planner gives **ranges, not exact numbers**. The CSV exports show them as range midpoints: `50` = 10 to 100 a month, `500` = 100 to 1,000, `5000` = 1,000 to 10,000, `50000` = 10,000 to 100,000; blank = no data (too few searches). The monthly columns are empty for the same reason.

**Files (this folder):**
- `keyword_planner_india_kerala_2026-10-07.csv`: Cowork's summary of LIST A (129 education keywords) and LIST B (44 other targets), India and Kerala ranges, competition and top-of-page bids.
- `Keyword Stats 2026-10-07 at 19_38_54.csv`, `19_40_11.csv`, `19_55_40.csv`: the historical-metrics exports for the lists (UTF-16, tab-separated).
- `Keyword Stats 2026-10-07 at 20_01_07.csv`, `20_06_03.csv`: the "Discover new keywords" exports from the 10 education seeds (about 1,080 ideas each).
- `discover_top40_kerala_2026-10-07.csv`: Cowork's top 40 of those by Kerala searches.

## Education (LIST A): what people actually search

Only **33 of the 129** phrases have any measurable volume. **96 have none**, including every "best ... marketing agency" phrasing, "academy marketing agency", "institute marketing agency", "consultancy marketing agency", "school marketing agency", "college marketing agency", "job oriented course marketing", "diploma course marketing", the upskilling, skill-development, language-academy, IELTS/OET, NEET and PSC versions, and all the Kerala-city variants.

| Phrase | India | Kerala |
|---|---|---|
| education marketing agency | 100 to 1K | 10 to 100 |
| digital marketing for educational institutions | 100 to 1K | 10 to 100 |
| digital marketing for schools | 100 to 1K | 10 to 100 |
| digital marketing for education; digital marketing agency for education; education digital marketing agency; education lead generation; student lead generation; admission marketing agency; student recruitment marketing; higher education marketing agency; edtech marketing agency | 10 to 100 each | 10 to 100 each |
| how to market a training institute; digital marketing for coaching classes; study abroad lead generation; study abroad leads; digital marketing for consultancy; course marketing agency; how to market online courses; digital marketing for colleges; student enrollment strategies; education marketing strategies; education marketing ideas | 10 to 100 each | 10 to 100 each |
| edtech digital marketing agency; digital marketing for training institute; how to promote institute; tuition centre marketing; online course marketing agency; marketing for online courses; university marketing agency; how to increase student enrollment; how to get more students | 10 to 100 each | 0 to 10 |
| how to promote coaching centre | 10 to 100 | no data |

**The Discover runs** are dominated by people who want to *study* digital marketing ("best institute for digital marketing", "digital marketing institute near me", "digital marketing academy") or want jobs ("recruitment for bcom graduates", "govt jobs for commerce students"). So "institute marketing" and "academy marketing" collide with course seekers and job seekers: they are the wrong head terms for a page aimed at institute owners.

**What it means for the education plan:** a page per exact "best X marketing agency" phrase would target searches Keyword Planner can't even measure, which is also how doorway pages look to Google. Demand sits in a few intents: education marketing agency and digital marketing for educational institutions (the hub), schools, colleges and higher education, coaching classes and tuition, study-abroad lead generation (consultancies), training institutes (including job-oriented and diploma courses), and edtech and online courses. The plan (`scratchpad edu-segments/plan.md`, then a docs copy) is revised against these numbers.

## Our other targets (LIST B)

| Kerala searches | Phrases |
|---|---|
| **1K to 10K** | digital marketing agency in kerala; best digital marketing agency in kerala; digital marketing company in kerala; digital marketing agency in kochi; seo company in kerala; seo expert in kerala; web design company in kerala |
| **100 to 1K** | digital marketing agency in calicut; product packaging design; label design; product label design; social media marketing agency in kerala; performance marketing agency in kerala; branding agency in kerala; website development company in kerala; web design company in calicut; mobile app development company in kerala; digital marketing consultant in kerala; business consultant in kerala |
| **10 to 100** | ai automation agency (India 1K to 10K); ai video production company, ai video agency, saas explainer video, custom crm development, ai crm, ai erp (India 100 to 1K each); ecommerce website development company in kerala; packaging design kerala; packaging design cost in india; fssai packaging regulations; video production company in kerala and in calicut; saas explainer video company; product explainer video; motion graphics video company; ai workflow automation agency; erp software company in kerala; marketing consultant in kerala |

Notes:
- **"digital marketing consultant in kerala" (100 to 1K) beats "marketing consultant in kerala" (10 to 100)**, which backs Fidal's page title.
- **"seo expert in kerala" is 1K to 10K in Kerala**, which backs keeping it in Althameem's title.
- **"label design" and "product label design" (1K to 10K in India, 100 to 1K in Kerala)** back wave 3's W2 post.
- **"packaging design company in kerala" has no data**, yet our page ranks #6 for it and the founder gets enquiries from it: Keyword Planner under-reports small local phrases, so Search Console impressions stay the judge for those.
- The AI and SaaS video phrases are India-wide demand, not Kerala demand.

## Discover runs, fully classified (8 Oct)

**What:** all 1,079 Discover ideas (the India and Kerala runs return the same list) classified by who is searching, spot-checked, and compared with LIST A. Full analysis: `docs/research/keyword-planner/2026-10-07/discover-analysis.md`; every row: `discover-classified.csv` in the same folder. The classified rows match both exports figure for figure.

- **Who is searching:** 169 institution buyers (16% of the rows, but 3.7% of the summed India searches and 8.6% of Kerala's), 222 people who want to study marketing, 336 job seekers, 287 brand and site names, 19 students seeking admission, 13 marketers outside education, 33 other. No buyer phrase reaches 1K a month in India or 100 in Kerala; the 16 Kerala phrases at 100 or more are all brands, courses or jobs.
- **Top buyer phrases (India · Kerala):**
  - *Education in general:* education marketing (100 to 1K · 10 to 100; one Planner pool with "education and marketing", "marketing ed" and "marketing educational"), education marketing agencies (100 to 1K · 10 to 100, LIST A's singular), digital marketing for educational institutions (LIST A); then 10 to 100 · 10 to 100: digital marketing agency for educational institutes, marketing for educational institutions, education marketing companies and firms, education marketing consultant, education advertising agencies, student enrollment lead generation, admission marketing.
  - *Colleges and higher education:* marketing for colleges and digital marketing for universities (100 to 1K · 10 to 100); higher education marketing, higher education digital marketing, higher education lead generation, lead generation for universities, higher education marketing consultants, seo agencies for universities (10 to 100 · 10 to 100).
  - *Edtech:* edtech marketing, edtech digital marketing, edtech marketing strategy and a dozen strategy, ads, content and social phrases (10 to 100 · 10 to 100 each).
  - *Schools:* marketing in schools (100 to 1K · 10 to 100, but mixed with brands advertising inside schools), lead generation for schools, digital marketing for preschool, inbound marketing for schools (10 to 100 · 10 to 100).
  - *Study abroad:* study abroad marketing, study abroad marketing strategies, study abroad advertising ideas, study abroad marketing slogans (10 to 100 · 10 to 100).
  - *Coaching and tuition; training institutes (job-oriented and diploma courses):* nothing measurable. LIST A's phrases stay the only measured demand for both.
- **New targets not in LIST A (90):** the hub (education marketing, marketing for educational institutions, the hire phrases above, "education sector" as wording); hub H2s for colleges (the higher education and lead generation phrases, seo agencies for universities), edtech (edtech marketing) and schools (lead generation for schools); the study abroad page (study abroad marketing); E3 (16 edtech how-to phrases); E2 (study abroad strategies, advertising ideas, slogans); A18 (education marketing campaign, marketing for admissions); three new how-to posts: social media marketing for educational institutions (6 phrases), digital marketing for colleges and universities (14, plus LIST A's "digital marketing for colleges"), digital marketing for schools and preschools (4, plus LIST A's "digital marketing for schools"); "institute marketing tips" to the training-institute how-to.
- **Avoid as page targets (course seekers):** institute marketing and marketing institute (one pool, 100 to 1K · 10 to 100), academy marketing, digital marketing education, digital marketing academy (100 to 1K · 100 to 1K), colleges for digital marketing (100 to 1K · 10 to 100), digital marketing admission, digital marketing coaching centre, digital marketing study abroad, online marketing education. Put the institution after "for" and name admissions or enquiries. Keep "student recruitment" out of titles too (a trade term, surrounded by job searches).
- **Spot-check:** 25 rows changed. 9 are no longer counted as buyers (four recruitment-agent phrases, hubspot for education, marketing educational products, education online marketing, student affairs marketing, recruiting graduate students); 16 bare topic terms were relabelled how-to to match the rest.
- **Limits:** ranges only; Planner pools close variants (27 pools here, so sums double count); Discover is a sample (2 of the 10 seeds returned no row, and only 6 of LIST A's 33 measured phrases came back); Search Console impressions decide.
