# Sweep tools of the SpiderWorks study (8 Oct 2026)

The scripts behind `../actions/audit.md`, `pages.md`, `posts.md` and `offsite.md`, copied from the session scratchpad in push 24a (plan `../actions/plan.md` §2.2, 24a-14 item 1) so the acceptance checks of pushes 24a and 24b can be re-run after the scratchpad is cleaned (TASKS N1: macOS wiped it once on 8 Oct). The DuckDuckGo run itself is in `../serp/`.

All of them are read-only on their inputs and take their paths as arguments: nothing points at the scratchpad. Run them with `python3 -I`. Each answers `--help` with its usage. The ones that fetch pages wait between requests and read robots.txt where the site isn't ours; never point them at a page that opens WhatsApp, a phone call or mail.

## pages/ (the pages sweep: `pages.md`)

| Script | Usage | What it gives |
|---|---|---|
| `fetch_live.sh` | `bash fetch_live.sh <url list> <out dir>` | every URL in the list from marketlube.in, 0.4 seconds apart, with `index.tsv` (status, X-Robots-Tag, bytes, URL, file). `urls-2026-10-08.txt` is the 8 Oct list of 173 URLs (sitemap plus the held-out pages) |
| `parse_pages.py` | `python3 -I parse_pages.py <out dir> <pages.json>` | one record per page: title, meta, robots, H1 and kicker, capsule, H2s, FAQ items and FAQPage questions, words in `<main>`, places and clients named, and every internal link with its region (body, a nav inside `<main>`, header or footer) |
| `summarise.py` | `python3 -I summarise.py <pages.json> <summary.txt> <inlinks.tsv>` | per page in scope, the digest and the body links in, split by indexable and noindex sources |
| `placement.py` | `python3 -I placement.py <pages.json> <placement.tsv>` | where each page's main phrase sits: title, H1, meta, first 100 words, an H2, uses in `<main>`, anchors in |
| `post_targets.py` | `python3 -I post_targets.py src/content/blog <last public date> <out.tsv>` | per money page, the posts that link it in their first 150 words and anywhere |
| `serp_titles.py` | `python3 -I serp_titles.py <ddg-results.csv> <out.tsv>` | for each search, how many of the top 10 titles carry the phrase, the service and the place |
| `compact.py` | `python3 -I compact.py <pages.json> <path> ...` | a short digest of chosen pages |

The plan's live check (§2 "Standard checks", §5.3 on 22 Oct): `fetch_live.sh` first, then `parse_pages.py`, `summarise.py`, `placement.py` and `post_targets.py`. Count "indexed" from Cowork's newest Search Console export (CW2, CW6), not the 4 Oct list of 34 URLs.

## posts/ (the posts sweep: `posts.md`)

| Script | Usage | What it gives |
|---|---|---|
| `sweep.py` | `python3 -I sweep.py <out dir> <state>=<blog dir> ...` | `sweep-<state>.json` per state: each post's first money link and its word, every internal link with its word, headings, FAQ questions, posts linking in. Its `GATED` set mirrors `scripts/validate-posts.mjs` as of 8 Oct 2026: check it against the validator before you trust a new run |
| `future.py` | `python3 -I future.py <dir>` | merges the live, push 21, push 22 and education states into `sweep-future.json` (written for 8 Oct's branches) |
| `table.py` | `python3 -I table.py <dir> <state> [slug ...]` | per-post facts, one block per post |
| `posttable.py` | `python3 -I posttable.py <dir>` | the post table in `posts.md` (its ID, demand and fix columns are the 8 Oct values) |
| `overlap.py` | `python3 -I overlap.py <dir> <state> ...` | pairs of posts with look-alike headings, keywords or titles |

## audit/ (the audit: `audit.md`)

| Script | Usage | What it gives |
|---|---|---|
| `ddg_audit.py` | `python3 -I ddg_audit.py <queries.csv> <morning ddg dir> <recheck ddg dir> <out.json>` | an independent re-parse of the saved DuckDuckGo pages with Python's HTML parser |
| `ddg_live.py` | `python3 -I ddg_live.py <out dir> "<query>" ...` | a few page-1 DuckDuckGo checks, 7 to 9 seconds apart (keep it to a handful; the monthly run is `../serp/`) |
| `ml_pages.py` | `python3 -I ml_pages.py <file.html> ...` | title, H1, robots, canonical, words in `<main>` and FAQ counts of saved marketlube.in pages |
| `post_links.py` | `python3 -I post_links.py src/content/blog` | posts with a money link, and their own pillar, in the first 150 words |
| `site_audit.py` | `python3 -I site_audit.py <arch-raw dir>` | the audit's pass over the saved spiderworks.in pages (titles, H1s, testimonials, case-study blocks, rating markup) |

## offsite/ (the off-site sweep: `offsite.md`)

| Script | Usage | What it gives |
|---|---|---|
| `ml_crawl.py` | `python3 -I ml_crawl.py <out dir> [extra path ...]` | marketlube.in's sitemap URLs over one connection, 0.7 seconds apart: status, cache headers, timing, robots, canonical, title, H1 count, JSON-LD types and any rating or review key |
| `credit_check.py` | `python3 -I credit_check.py <out dir> <url> ...` | whether a client or own-brand site credits or links Marketlube, in its server HTML or its own scripts, with rel and anchor; robots.txt first, 2 seconds apart |
| `list_check.py` | `python3 -I list_check.py <out dir> <url> ...` | who publishes a "best agencies" list, how it links out and whether it names Marketlube; robots.txt first, 2.5 seconds apart |

## Checked when copied (10 Oct 2026)

Every script answered `--help`. Dry runs from these copies: `parse_pages.py`, `summarise.py` and `placement.py` on the 8 Oct capture reproduced `placement.tsv` byte for byte and `inlinks.tsv` with the same numbers (only a dictionary's print order differs); `serp_titles.py` on the 8 Oct combined results reproduced `serp-titles.tsv` byte for byte; `post_targets.py`, `sweep.py` and `post_links.py` ran on today's posts. No copy holds a client's contact, an ad account ID, a source-media path or a preview address. The data they read (the 8 Oct captures, the sweep states) stays in the session scratchpad.
