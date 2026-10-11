# SEO operations: monthly scorecard, weekly checklist, links and paid placements (N21)

**Written:** 30 Sep 2026 (Phase B launch packs). **Rules:** SEO-AUDIT-REPORT §8 (the nine lenses and their thresholds), EXECUTION-PLAN §6 item 4 (paid-placement ledger) and §10 (rituals), PRACTICES §7 and §9, SEO-V2 §7 (KPIs).
**Files that go with it:** `docs/launch/links.csv` (every link and profile), `docs/launch/paid-placements.csv` (the ledger), `docs/launch/rank-tracker.csv`, `docs/launch/lead-register.md`, `docs/CONSENT-REGISTER.md`, `docs/research/ai-prompts.md`, `scripts/agent-tools/competitor-sitemaps.sh`.

---

## 1. Weekly: 30 minutes, every Monday

| # | Check | Where | Act when |
|---|---|---|---|
| 1 | Pages report: indexed count, "Excluded by noindex" on any page we want indexed, new "Not found (404)" | Search Console | a wanted URL is excluded, or a 404 has an old-URL equivalent (add a redirect, runbook §9) |
| 2 | Clicks and impressions, last 7 days vs the 7 before | Search Console → Performance | a drop over 30% two weeks running (an audit trigger, AUDIT §8) |
| 3 | Manual actions and security issues | Search Console | anything listed: stop and fix first |
| 4 | New reviews; reply to each within 2 working days | Business Profile, Justdial, Clutch | a review without a reply (`docs/launch/reviews-kit.md` §4) |
| 5 | Review asks sent this week (2 to 3) and last week's asks now visible | `docs/launch/reviews-log.csv` | fewer than 2 asks sent |
| 6 | Lead register rows vs lead emails; `status` and `owner` filled in | the sheet, the inbox | counts differ (`lead-register.md`, troubleshooting) |
| 7 | Vercel → Usage (Hobby allotments) | Vercel | any allotment at 80% (runbook §8.4) |
| 8 | Uptime monitor: any alert this week | UptimeRobot or Better Stack | any `503 DEPLOYMENT_PAUSED` (runbook §8.4) |
| 9 | Rank tracker: P1 moves of 5+ places | the tracker | a P1 page drops out of the top 20 |
| 10 | The pace rule's reading (push 25; Cowork's CW6): URLs Google newly indexed this week, the share of 14-day-old posts indexed, "Crawled, currently not indexed" | Search Console → Pages | it sets next week's URL budget for every stream: one weekly budget for every stream (IT, consultant, education, other posts, category pages): below 70% of known URLs indexed, new indexable URLs next week ≤ max(2, half of the URLs Google newly indexed this week); at 70% or more, ≤ max(4, the number newly indexed), read every Monday from Search Console's Pages report. IT goes first (D68); a post that doesn't fit moves a week. New money pages (service, city, market) wait for 80% indexed, the scorecard's line, except push 25's ERP page, app page and `/pricing` (D67, to the 1 Dec review). A freeze (no new URLs for two weeks, posts included) only on a falling trend: the indexed count down two weeks running, or "Crawled, currently not indexed" doubling in a month (IT plan §2b.4). Read outside a confirmed Google update |

Write one line in the log below: date, anything found, what was done.

| Week of | Found | Done | By |
|---|---|---|---|
| | | | |

## 2. Monthly scorecard: first Monday, 45 minutes

Score each lens green, amber or red against AUDIT §8. **Any red triggers a plan change** and a changelog line in SEO-EXECUTION-PLAN §12. Any hard-check failure blocks launches until fixed: Honesty blocks every launch; Indexing (red below 80%) blocks new **money pages** (service, city and market pages) only, with one waiver: push 25's ERP page, app page and `/pricing` ship below the line until the 1 Dec 2026 review (D67). Posts don't wait for the Indexing lens: they follow the weekly budget of the pace rule below (IT plan §2b.4; D61, revised 9 Oct 2026, push 25).

| Lens | Inputs | Green | Red: triggers a plan change |
|---|---|---|---|
| Indexing | Search Console Pages report; Bing's indexed count | ≥95% of indexable URLs indexed; 0 unexpected noindex | <80%, or any placeholder or concept URL indexed |
| Rankings | Geo tracker (Calicut grid, Kerala), the AI prompt check | P1 queries improving month on month | 2 consecutive months flat or down on P1 |
| Local | Business Profile performance, reviews | ≥2 new reviews; calls and clicks rising | 0 reviews in a month; profile edits rejected or suspended |
| Leads | GA4 + the lead register, by source and market | organic leads rising | 2 months flat while clicks rise (a conversion problem) |
| Content | posts shipped, the first-party element in each | ≥2 posts with a first-party element | posts shipped without it, or none shipped |
| Authority | `links.csv` (editorial vs profiles) | ≥1 new editorial followed domain | 0 in a quarter |
| Technical | Core Web Vitals (Search Console), a crawl (Screaming Frog, free up to 500 URLs) | CWV green; 0 broken links; titles unique | any CWV red on a money page |
| Competitors | `competitor-sitemaps.sh` diff, their new reviews and awards | nothing new that matches our pages | a competitor ships a matching Calicut page → respond within 30 days with a named case study and local links (PRACTICES §11) |
| Honesty | `docs/CONSENT-REGISTER.md` against the site; the placeholder lint | clean | any unconsented name, number or quote live |

**Reading PageSpeed numbers (3 Oct 2026):** PageSpeed Insights and Lighthouse **mobile** swing between about 91 to 99 and 73 to 81 on marketlube.in from run to run (6 of 14 home runs on 3 Oct). The low runs come from a headless Chrome bug under DevTools mobile emulation (a frame throttle adds 1 to 2 s before the first paint; Lighthouse issues #17148 and #17227, open), not from the site: plain Chrome paints the live home at 0.38 to 0.56 s, and PSI desktop scores about 99. So: quote PSI desktop, or the median of 3 to 5 PSI mobile runs, and judge real speed by the Search Console Core Web Vitals report (field data). Do not "fix" it by inlining all CSS or dropping the font preload: tested, it costs every real visitor (evidence: OVERNIGHT-RUNBOOK 3 Oct 02:4x).

### KPI row (SEO-V2 §7; ranking targets re-based at day 60)

| Metric | Target 30 d | 90 d | 180 d | 365 d | This month |
|---|---|---|---|---|---|
| Indexed share of submitted URLs | ≥80% | ≥95% | ≥95% | ≥95% | |
| Placeholder or concept URLs indexed | 0 | 0 | 0 | 0 | |
| Google reviews (new since the first ask) | asks started | 8 | 18–20 | 30 | |
| Brand query "marketlube" | #1 | sitelinks | knowledge panel | | |
| Calicut P1 queries in the top 10 | | 1–3 | 3–6 | 6+ | |
| Kerala queries in the top 10 | | 0–1 | 2–4 | 6–10 | |
| Profiles and citations live (`citations.csv`) | 15 | 25 | 30 | 35 | |
| Editorial followed referring domains (`links.csv`) | 3 (expected red on day 30: the ranking lists give mentions, not links; SpiderWorks offsite §3.9) | 8 | 15 | 25–30 | |
| Clutch reviews (SpiderWorks plan §5.4, added 11 Oct 2026, push 24b) | asks sent | 3 by 30 Nov, 5 by 31 Dec | 8 | | |
| Organic leads a month (form, WhatsApp conversation, call) | baseline | 3–8 | 10–20 | 25–40 | |

### Monthly record

| Month | Indexing | Rankings | Local | Leads | Content | Authority | Technical | Competitors | Honesty | Actions agreed |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10 | | | reviews not scored (asks start about 17 to 20 Oct); red if profile edits are rejected or the profile is suspended | | | | | | | |

Also monthly: the ten AI prompts (`docs/research/ai-prompts.md`), a crawl, the links sheet, the competitor watch. Quarterly: the full nine-lens audit (AUDIT §8), and re-check the sources behind every external fact (PRACTICES §9).

## 3. The links sheet (`docs/launch/links.csv`)

One row per linking page, found in Search Console (Links → Top linking sites), Bing Webmaster Tools, Ahrefs Webmaster Tools (free for verified sites) or by hand. **Profiles and citations are counted separately from editorial links** (EXECUTION-PLAN §6): a directory profile is a citation, not a link we earned.

| Column | Values |
|---|---|
| `type` | `editorial` (an article, list or resource someone chose to write) · `profile` (a directory or platform profile) · `citation` (a NAP listing) · `gallery` (design galleries) · `footer-credit` (a client site's credit) · `press` · `forum` · `social` |
| `rel` | `follow` · `nofollow` · `sponsored` · `ugc` (read it from the page source) |
| `paid` | `no`, or the ledger row id in `paid-placements.csv` |
| `anchor` | the words linked. We never request exact-match anchors (PRACTICES §7) |
| `status` | `live` · `lost` · `pending` |

The KPI "editorial followed referring domains" counts distinct domains with `type=editorial`, `rel=follow`, `paid=no`, `status=live`.

## 4. The paid-placement ledger (`docs/launch/paid-placements.csv`)

**Rule (PRACTICES §7):** if money changes hands for an inclusion, the link is `rel="sponsored"` or we don't pay. Every payment goes in the ledger before it is made: award entries, gallery fees (Awwwards, CSSDA), paid directory tiers, sponsored lists, memberships (only after confirming the institution publishes a linking page). The quarterly audit reconciles the ledger with `links.csv`: every paid row's link must be `sponsored` or `nofollow`.

## 5. The competitor watch (monthly, 20 minutes)

```bash
bash scripts/agent-tools/competitor-sitemaps.sh      # saves this month's URL lists and prints what's new since last month
```
It fetches the sitemaps of the five P1 competitors (Quadcubes, SpiderWorks, Do Studio, Mentegoz, Ivoniz) into `docs/research/competitors/<date>/` and diffs each against the previous month. The 30 Sep 2026 lists are the baseline. For every new URL that matches one of our intents (a Calicut service page, an industry page, a case study in a sector we cover), note it in the monthly record and apply the 30-day counter-move rule. Then glance at their Google review counts and any new awards (Pepper, Foxglove).
