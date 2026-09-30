# The ten core AI prompts and the monthly check (N7b)

**Written:** 30 Sep 2026 (Phase B launch packs). **Owner:** whoever holds SEO; 20 minutes on the first Monday of the month, in the monthly scorecard slot (`docs/launch/scorecard.md`).
**Why:** EXECUTION-PLAN §7 and §10 and PRACTICES §8 ask for a "monthly check of ten core prompts", and no doc listed them. This file fixes the ten, so every month asks exactly the same thing and the answers can be compared.

**Month 0 must be recorded before the cutover.** After DNS moves, the assistants start to see the new site, and the "before" is gone. No tool in the build sessions can query the assistants, so this is a phone job.

---

## 1. The prompts (type them exactly as written)

| # | Prompt | Tests | Page we want cited |
|---|---|---|---|
| P1 | Which is the best digital marketing agency in Calicut? | home intent, the map-pack question in chat form | `/` |
| P2 | Suggest a good web design company in Kerala. | web pillar | `/services/web-development` |
| P3 | Which company does video production in Kerala for businesses? | video pillar | `/services/video-production` |
| P4 | Who is a good branding agency in Kerala? | branding pillar | `/services/branding` |
| P5 | Which company builds custom CRM software in Kerala? | CRM pillar | `/services/crm-development`, `/case-studies/xale` |
| P6 | Who is the best SEO expert in Kerala? | person page | `/people/althameem-ali` |
| P7 | What is Marketlube in Calicut? | brand facts (name, place, services, founders) | `/`, `/about` |
| P8 | What is the best CRM software for study abroad consultants in India? | Xale, the product we built | xale.in, `/case-studies/xale` |
| P9 | Which digital marketing agency in Dubai works with Indian brands? | the Dubai hub's honest angle | `/digital-marketing-agency-dubai` |
| P10 | How much does a website cost in Kerala? | informational, the cost post | `/blog/website-development-cost-kerala` |

Never change the wording. If a prompt stops being useful, retire it with a dated note and add P11, so the old series stays comparable.

## 2. Where to ask

Five assistants, as the gap analysis listed them: **ChatGPT** (chatgpt.com or app), **Gemini**, **Perplexity**, **Microsoft Copilot** and **Google AI Mode** (google.com → AI Mode). Optional sixth: Claude.

## 3. How to ask (so months compare)

1. On a phone in Calicut, on mobile data, not the office Wi-Fi.
2. Signed out or in a private tab where the assistant allows it. If sign-in is needed, use the same account every month and turn memory or personalisation off.
3. A new chat for every prompt, so earlier answers don't steer the next.
4. Accept the first answer; don't regenerate.
5. Screenshot the whole answer, including the sources panel. File name: `YYYY-MM_<assistant>_P<n>.jpg`, saved to the shared drive, not the repo.
6. One row per prompt and assistant in `ai-prompts-log.csv` (50 rows a month).

## 4. What to record

| Column | Meaning |
|---|---|
| `month` | `2026-09` for month 0 (before the cutover), then `2026-10` and so on |
| `date` | the day you asked |
| `assistant` | chatgpt · gemini · perplexity · copilot · google-ai-mode · claude |
| `prompt` | P1 to P10 |
| `signed_in` | yes / no |
| `marketlube_named` | yes / no |
| `marketlube_position` | its place in the list the answer gives (1, 2, 3…), or blank |
| `marketlube_url_cited` | the marketlube.in URL in the sources, if any |
| `facts_correct` | for P7 mostly: yes / no / partly, and what was wrong (name spelled "Market Lube", old Gmail, wrong address, "studio") |
| `competitors_named` | agencies named, in the answer's order |
| `sources_cited` | the domains cited, in order |
| `note` | anything odd: refused, asked for location, answered for Kochi instead |
| `screenshot` | the file name |

## 5. What counts as progress

- **Month 1 to 3:** P7 answered with the right facts (Marketlube, Calicut, HiLITE Business Park, a growth partner, the services, the founders) in at least 3 of the 5 assistants. Wrong facts point to a profile to fix (`docs/launch/nap.md`).
- **Month 3 to 6:** Marketlube named for P1 or P5 in at least one assistant, or a marketlube.in page cited for P10.
- **Any month:** a marketlube.in page cited as a source anywhere is logged in the monthly scorecard's Rankings lens.

Assistants change week to week, so one month's miss is noise. Look at three months together before changing anything. Bing's index feeds Copilot and ChatGPT search, which is why IndexNow and Bing Webmaster Tools are in the launch steps (`docs/launch/indexnow.md`).

## 6. Month 0 status

**Not recorded yet** (30 Sep 2026). Do it before the cutover: 10 prompts × 5 assistants, about 40 minutes.
