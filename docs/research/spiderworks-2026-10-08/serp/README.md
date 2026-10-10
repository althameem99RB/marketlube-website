# The 80-search DuckDuckGo run (SpiderWorks study, 8 Oct 2026)

The scripts that measured where SpiderWorks and marketlube.in sit for our 80 searches on 8 Oct 2026, copied from the session scratchpad in push 24a (plan `../actions/plan.md` §2.2, 24a-14 item 1; decision SW10, TASKS D53i). They run the same check every month until the paid rank tracker (D41) runs, then retire.

| File | What it does |
|---|---|
| `queries.csv` | the 80 searches (`id,group,query`), unchanged since 8 Oct 2026 |
| `fetch_ddg.py` | fetches DuckDuckGo's HTML results (pages 1 and 2, region `in-en`) for each search into a run folder |
| `parse_ddg.py` | turns a run folder's saved pages into `ddg-results.csv` (the top 20 per search) and `ddg-summary.json` (SpiderWorks' and our positions, URL types) |
| `analyze.py` | the per-search table and the counts (`analysis-table.md`, `analysis.json`) |

## The rules for a run

- **Only `html.duckduckgo.com`.** Its robots.txt allows it; Google, Bing, Mojeek, Startpage and Brave disallow their search paths, so nothing here fetches them. Google positions come from Cowork's signed-out run (CW3) and, later, the rank tracker.
- **5 to 8 seconds between requests**, one request at a time, with the script's own user agent naming marketlube.in.
- **Stop at the first refusal.** On 8 Oct DuckDuckGo refused the audit's 8th request with HTTP 202. The fetch script now stops the whole run at the first HTTP 202, any other non-200 answer or DuckDuckGo's anomaly page, with no retries, and prints the command that resumes it. Resume hours later, not minutes; a full run can take longer than 20 minutes.
- **Monthly**, on the first Monday (plan §5.3), until D41's tracker runs; then stop and say so in `docs/TASKS.md`.
- Positions are Bing's results as DuckDuckGo India shows them: label them "DuckDuckGo India" with the date, never "Google".

## How to run

From the repo root (the run folder defaults to `runs/<today>` beside the scripts, which git ignores, so raw pages never land in a commit):

```bash
python3 -I docs/research/spiderworks-2026-10-08/serp/fetch_ddg.py --out <run folder>        # all 80
python3 -I docs/research/spiderworks-2026-10-08/serp/fetch_ddg.py --out <run folder> 41     # resume from search 41
python3 -I docs/research/spiderworks-2026-10-08/serp/parse_ddg.py --out <run folder>
python3 -I docs/research/spiderworks-2026-10-08/serp/analyze.py --out <run folder>
```

`analyze.py` carries the study's Keyword Planner ranges (7 Oct 2026) and Cowork's signed-in Google reads (7 and 8 Oct 2026) as constants: update them, with their dates, before you quote a new run. Copy each reading into `docs/launch/rank-log.csv` (one row per reading, never overwritten, `source` = `DuckDuckGo`).

## Checked when copied (10 Oct 2026)

Each script answers `--help`. A dry run of `parse_ddg.py` and `analyze.py` on the 8 Oct morning pages (searches 1 to 56) reproduced the study's `ddg-summary.json` for those searches exactly. The 8 Oct pages themselves (searches 1 to 56 in the morning, 57 to 80 at 15:44) and the combined result (`serp-combined/`) stay in the session scratchpad; the readings from them (SpiderWorks in the top 20 for 28 of the 80 searches, 33 appearances, and our one, the home page at #4 at 13:51) go into `docs/launch/rank-log.csv` (24a-14 item 2).
