# Search Console clean-up and broken pictures (18 Nov 2026)

Founder's brief: GSC "Crawled - currently not indexed" listed 195 URLs (153 `/_next/static/*`, 30 `opengraph-image`, 12 pages), and some pictures on some pages showed the browser's broken-image icon (screenshot: two hero wall tiles on /services/ai-video-production).

## What changed

- `next.config.ts` headers: `X-Robots-Tag: noindex` on `/_next/static/:path*` and on every `opengraph-image` / `twitter-image` route. robots.txt is unchanged: `/_next/` must stay crawlable, Googlebot renders pages with it.
- Media cache (`MEDIA_CACHE`): a day fresh instead of a week (stale-while-revalidate a month as before). The rule matches by path, so on Vercel a 404 for a media path carried the week-long cache too.
- `src/lib/img-guard.ts`, inline in the root `<head>`: a failed picture of ours is asked for once more under a fresh URL (`?r=1`); a second failure gets `data-broken`. `globals.css` hides `img[data-broken]` and `img[data-src]:not([src])` (a deferred relay frame still waiting), so a tile shows its colour, never the broken icon.
- HeroWall's after-paint script: a 3 s timer backstop besides first paint and the load event.
- Links (contextual, header and footer not counted), before → after: /blog/how-to-train-employees-on-ai 3 → 7, /video-edits 3 → 7, /motion-graphics-company 4 → 7, /corporate-ai-training 5 → 6, /blog/what-does-an-ai-marketing-agency-do 5 → 7. New links sit in FAQ answers (video production, AI video production, SaaS explainer videos), the AI-first agency and AI implementation link blocks, the motion graphics page, and five posts.

## The eleven pages (live, 18 Nov 2026, before the change)

All eleven: 200, in the sitemap, self-referencing canonical, `index, follow`, no X-Robots-Tag.

| Page | Links from other pages' content | Words (main) | Nearest page (5-word shingles, Jaccard) |
|---|---|---|---|
| /website-development-company-kuwait | 10 (+ footer) | 3,065 | /website-development-company-bahrain 5.8% |
| /car-rental-website-design | 6 | 4,126 | /restaurant-website-design 5.8% |
| /corporate-ai-training | 5 | 1,206 | /blog/how-to-train-employees-on-ai 3.4% |
| /video-edits | 3 (+ footer) | 875 | /videos 36.9% (79% of its phrases are on /videos) |
| /motion-graphics-company | 4 | 804 | /ai-marketing-agency 2.3% |
| /work/brand-reels-collection | 7 | 474 | /work/shine-on-cleaning-social 12.7% |
| /blog/what-does-an-ai-marketing-agency-do | 5 | 2,419 | /blog/ai-campaign-management 6.8% |
| /blog/how-to-train-employees-on-ai | 3 | 1,828 | /blog/school-website-requirements-uae 5.9% |
| /blog/chatgpt-ads-india | 10 | 2,539 | /blog/ai-campaign-management 6.2% |
| /blog/ai-campaign-management | 11 | 2,441 | /blog/what-does-an-ai-marketing-agency-do 6.8% |
| /blog/motion-graphics-price-india | 7 | 2,379 | /blog/ai-video-production-process 6.1% |

Flags:
- /video-edits overlaps /videos heavily (the all-videos page lists the same films), but /videos is `noindex, follow`, so only /video-edits is in the index. No change needed.
- /work/brand-reels-collection is thin on text (474 words, mostly reels). A line or two per reel (client, what it was for, where it ran) would give it more to rank on.
- /video-edits (875) and /motion-graphics-company (804) are the next thinnest; both are galleries first.
- No near-duplicates among the GCC and industry pages (worst pair under 6%).

## accounts.marketlube.in

Not this repo: the separate Easy Accounts app (nginx + Next.js on an AWS server, 3.111.87.118; TASKS.md O2). Its owner adds, on the server: `add_header X-Robots-Tag "noindex, nofollow" always;` in the nginx server block, a robots.txt with `User-agent: *` / `Disallow: /`, and a redirect to the login page for signed-out visitors. Then GSC → Removals for the subdomain's URLs, if any are indexed.

## The broken pictures

Not reproduced in a clean headless Chrome (fresh load, in-site navigation, Back): every picture loaded, and all 4,462 media URLs on 274 pages answered with real files. The two broken tiles were the hero wall's deferred first frames; Chrome draws the same icon for an `<img>` with no source yet and for one whose load failed, so the guard covers both: the timer backstop, the one retry under a fresh URL, and hiding the icon.
