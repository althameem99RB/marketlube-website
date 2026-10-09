# IT plan (T18), the build copy for push 25

Push 25 (task T19) builds from the IT services plan, revision 2, written on 9 Oct 2026. This folder is the copy section 17.1 of that plan asks for ("so the scratchpad can be cleaned"), saved in push 25's first, docs-only commit.

## Where the plan itself is

The plan and the research it was built from are already in the repo, unchanged, at **`docs/research/it-services-2026-10-09/`** (on `redesign/midnight` since commit 2ae5c97, so they arrive in this branch when push 25 merges). They are not copied here a second time; every file below would be byte-for-byte the same (checked with md5 on 9 Oct 2026):

| File | What it is |
|---|---|
| `plan.md` | the plan, revision 2 (both critiques applied); section 17 is the build spec for push 25 |
| `plan-v1.md` | revision 1, kept unchanged |
| `critique-seo.md`, `critique-proof.md` | the two critiques that revision 2 answers ("Critic: SEO n", "Critic: proof n") |
| `inventory.md`, `proof.md`, `pricing.md`, `forecast.md`, `demand.md`, `keywords.md`, `scale-max.md`, `scale-risk.md`, `serp-kerala.md`, `serp-uae.md`, `serp-gcc.md` | the research stages |
| `clusters.csv`, `demand-clusters.csv` (as the demand stage wrote it), `forecast.csv`, `forecast-monthly.csv`, `serp-pages.csv`, `serp-top10-classified.csv` | their data |

Where push 25's docs name `docs/research/it-plan-2026-10-09/plan.md` (SEO-BLOG-PLAN wave 4, TASKS T19), read it as `docs/research/it-services-2026-10-09/plan.md`.

## What is here (and nowhere else in the repo)

| Path | What it is |
|---|---|
| `demand-clusters.csv` | the demand clusters with plan.md section 11's revision 2 notes applied: the owner changes (PRICE-WEB-KL, ODOO-PRICE, ERP-IMPL, ERP-KL, AI-CRM-ERP-BUILD, SW-OFFSHORE; "odoo implementation cost" and "odoo erp implementation" moved from PARTNER to ODOO-PRICE) and a new `trend` column (SEO 9). Made by `save_clusters.py` |
| `save_clusters.py` | `python3 -I save_clusters.py <the plan's working folder> docs/research/keyword-planner/2026-10-09-it/raw <out.csv>`. The trend column reads each location's raw Keyword Planner export of 8 Oct 2026: a phrase with 100 to 1K searches or more and a three-month or year-on-year change of -90% (one band lower in the latest month) or 900% (one band higher), as the SEO critic's `critique-seo-tools/trend_scan.py` reads them, over every location |
| `plan-build/coverage.py`, `coverage.md`, `coverage.csv`, `skipped.md` | the keyword coverage table of plan.md section 11 and the skipped clusters, with the script that generates them from `demand-clusters.csv` (revision 1's owners; section 11's notes override them, as the saved CSV above does) |
| `plan-build/measure.py`, `strings.txt`, `strings2.txt`; `revise-tools/strings-r2.txt` | the title and meta-description measurer (the site's own rule: " \| Marketlube" only while the whole title stays at 60 characters or fewer; descriptions 140 to 160) and the strings it measured. Re-run on the final strings before the build: `python3 -I plan-build/measure.py <file of "T\|label\|text" or "M\|label\|text" lines>` (plan section 17.13) |
| `forecast-tools/` | the forecast stage's model: `pools.py` (built `pools.json` from the demand data), `forecast.py` (reads `pools.json`, writes the forecast CSVs), `mc.py` (the simulation), `summ.py`, `tables.py`, `breakeven.py`, and `pools.json`, its input |
| `revise-tools/make_variants.py`, `summ_variants.py`, `variants/*/mc.txt` | revision 2's forecast re-run for the critics' corrections (WEB-CLT a band lower, ERP-IMPL vendor-held, the 60-day stalls): the scripts and each variant's simulation summary. `make_variants.py` rebuilds every variant's `forecast.py` and `pools.json` from `forecast-tools/` |
| `pricing-tools/three_year.py`, `all_in.py`, `zoho_parse.py` | the three-year custom against Odoo and Zoho arithmetic (plan sections 15.3, pricing.md section 4; IT3's brief cites `three_year.py`) |
| `pricing-tools/xale.html` | xale.in's home page as read on 9 Oct 2026: the source of the Android app line quoted in xale.in's own words (CONSENT-REGISTER section 2, Xale rows) |
| `demand-tools/xale/ai-telecaller.html` | xale.in/ai-telecaller as read on 9 Oct 2026, 00:18 IST: the source of the AI telecaller line ("an AI voice agent built into Xale CRM ... runs the call in Malayalam or English") |
| `plan-tools/odoo-pricing.html` | odoo.com/pricing as seen from India on 9 Oct 2026 (Standard ₹725 and Custom ₹1,350 a user a month billed yearly; the first-year prices). The posts and FAQs that print a vendor price re-read the vendor's page on their own writing day and date it |

Nothing here is served by the site. The prices push 25 publishes live in `src/content/prices.ts`, the one source every page, post line, `llms.txt` line and JSON-LD Offer builds from.
