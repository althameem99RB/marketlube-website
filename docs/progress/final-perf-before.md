# Performance audit: BEFORE numbers (2026-09-29)

Owner: final-perf-audit agent (read-only on src). Findings and exact fixes: `docs/progress/final-perf-audit.md`.

## How this was measured
- **Build:** production snapshot of the working tree at 14:42 (commit 7f1ea73 + WIP), `next build` (Turbopack) EXIT 0, 191 pages, served by `next start -p 3230` (gzip). It predates the scroll-glitch fixes that landed at ~14:45 (checkpoint 5cffd66). Snapshot 2 (current src, incl. those fixes) is used for the home scroll pass; see the scroll section.
- **Lighthouse 13.5** (node API, headless Chrome 154, performance category only). Mobile = default config (Moto G Power emulation, 4x CPU, slow 4G, simulated). Desktop = `desktop-config`. Raw JSON: `scratchpad/final-perf-lh/`.
- Home: several runs, median. Runs whose *observed* FCP was > 800 ms on localhost are host stalls (8 GB Mac shared with other agents' Chrome jobs, on battery). They are dropped when a clean run exists; all runs are listed under the table.
- Next 16 no longer prints route sizes in the build output. First-load JS below is computed from each route's HTML `<script src>` list (gzip -9 / brotli q11 of each chunk).
- Machine caveats: 8 GB M1, 2 heavy slots shared with the design audit and sweep agents, and **on battery at 7-10 %**. On battery, Chrome caps rAF at 30 fps, so scroll FPS runs use `--disable-frame-rate-limit`.

## Lighthouse (median per route)
| Route | Form | Runs used | Perf | FCP s | LCP s | LCP element (mobile LCP subparts ms) | CLS | TBT ms | Max-pot. FID ms (INP proxy) | SI s | Total KB | JS KB (req) | CSS KB | Img KB (req) | Video KB | Font KB | Unused JS KB | Unused CSS KB | Render-blocking est. ms | Oversized img KB (n) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| / | desktop | 2 (+1 stalled dropped) | 99 | 0.5 | 1.0 | `img.object-cover`  | 0.000 | 20 | 72 | 0.9 | 2228 | 444 (25) | 54 | 812 (65) | 648 | 44 | 98 | 15 | 125 | 136 (11) |
| / | mobile | 1 (+2 stalled dropped) | 72 | 1.8 | 5.9 | `p.hero-fade` (tToFiBy20 eReDe1527) | 0.000 | 265 | 180 | 2.5 | 1351 | 422 (21) | 54 | 640 (61) | 0 | 44 | 98 | 17 | 650 | 130 (14) |
| /services | desktop | 1 | 100 | 0.4 | 0.8 | `span.hero-word`  | 0.000 | 0 | 42 | 0.6 | 839 | 444 (25) | 54 | 142 (11) | 0 | 32 | 119 | 0 | 50 | 43 (2) |
| /services | mobile | 1 (+1 stalled dropped) | 84 | 1.4 | 4.2 | `span.hero-word` (tToFiBy83 eReDe1215) | 0.000 | 84 | 116 | 3.5 | 876 | 407 (21) | 54 | 285 (15) | 0 | 32 | 119 | 0 | 450 | 198 (4) |
| /services/branding | desktop | 1 | 99 | 0.3 | 0.8 | `span.hero-word`  | 0.000 | 0 | 27 | 0.8 | 870 | 454 (27) | 54 | 144 (10) | 0 | 32 | 99 | 19 | 100 | 9 (1) |
| /services/branding | mobile | 1 | 74 | 1.4 | 5.4 | `img.absolute` (tToFiBy44 rLoDe171 rLoDu551 eReDe54) | 0.000 | 285 | 126 | 2.0 | 733 | 413 (22) | 54 | 117 (12) | 0 | 32 | 99 | 19 | 400 | 6 (1) |
| /services/seo | desktop | 1 | 99 | 0.3 | 0.9 | `span.hero-word`  | 0.000 | 0 | 25 | 0.6 | 1094 | 454 (27) | 54 | 370 (10) | 0 | 32 | 99 | 19 | 100 | 294 (6) |
| /services/seo | mobile | 1 | 89 | 1.4 | 3.7 | `span.hero-word` (tToFiBy24 eReDe122) | 0.000 | 68 | 91 | 2.1 | 877 | 413 (22) | 54 | 264 (9) | 0 | 32 | 99 | 19 | 500 | 185 (6) |
| /services/ai-video-production | desktop | 1 | 100 | 0.3 | 0.7 | `span.hero-word`  | 0.000 | 0 | 25 | 0.6 | 845 | 454 (27) | 54 | 123 (10) | 0 | 32 | 99 | 19 | 100 | 8 (1) |
| /services/ai-video-production | mobile | 1 | 80 | 1.4 | 5.1 | `img.absolute` (tToFiBy26 rLoDe110 rLoDu6402 eReDe28) | 0.000 | 89 | 98 | 2.7 | 669 | 413 (22) | 54 | 58 (9) | 0 | 32 | 99 | 19 | 450 | 6 (1) |
| /services/ecommerce-development | desktop | 1 (+1 stalled dropped) | 82 | 0.5 | 1.9 | `span.hero-word`  | 0.000 | 0 | 30 | 4.1 | 1111 | 454 (27) | 54 | 383 (10) | 0 | 32 | 99 | 17 | 50 | 292 (5) |
| /services/ecommerce-development | mobile | 1 | 90 | 1.5 | 3.6 | `span.hero-word` (tToFiBy29 eReDe141) | 0.000 | 77 | 124 | 2.0 | 984 | 413 (22) | 54 | 367 (10) | 0 | 32 | 99 | 18 | 450 | 303 (6) |
| /industries | desktop | 1 | 99 | 0.3 | 0.9 | `span.hero-word`  | 0.000 | 0 | 21 | 0.7 | 1112 | 451 (27) | 54 | 366 (13) | 0 | 32 | 99 | 0 | 100 | 106 (2) |
| /industries | mobile | 1 | 85 | 1.2 | 4.4 | `span.hero-word` (tToFiBy19 eReDe583) | 0.000 | 21 | 91 | 2.8 | 811 | 411 (22) | 54 | 191 (15) | 0 | 32 | 99 | 0 | 400 | 49 (3) |
| /industries/education | desktop | 1 | 100 | 0.3 | 0.7 | `span.hero-word`  | 0.000 | 0 | 23 | 0.5 | 887 | 451 (27) | 54 | 151 (6) | 0 | 32 | 99 | 19 | 100 | 0 (0) |
| /industries/education | mobile | 1 | 90 | 1.4 | 3.7 | `span.hero-word` (tToFiBy18 eReDe70) | 0.000 | 42 | 106 | 1.9 | 943 | 411 (22) | 54 | 317 (10) | 0 | 32 | 99 | 19 | 550 | 232 (5) |
| /work | desktop | 1 | 96 | 0.4 | 1.3 | `img.object-cover`  | 0.000 | 0 | 27 | 0.6 | 1575 | 445 (25) | 54 | 811 (22) | 0 | 38 | 128 | 14 | 100 | 368 (12) |
| /work | mobile | 1 | 90 | 1.8 | 3.5 | `span.hero-word` (tToFiBy23 eReDe82) | 0.000 | 29 | 79 | 1.8 | 1022 | 342 (20) | 54 | 441 (18) | 0 | 38 | 54 | 19 | 700 | 78 (2) |
| /work/kursii-seating-brand-identity | desktop | 1 | 97 | 0.3 | 1.2 | `img.object-cover`  | 0.000 | 0 | 18 | 0.4 | 1086 | 445 (25) | 54 | 390 (11) | 0 | 32 | 119 | 17 | 100 | 102 (3) |
| /work/kursii-seating-brand-identity | mobile | 1 | 87 | 1.4 | 4.0 | `img.object-cover` (tToFiBy23 rLoDe15 rLoDu298 eReDe39) | 0.000 | 33 | 91 | 1.7 | 689 | 338 (19) | 54 | 145 (11) | 0 | 32 | 45 | 17 | 400 | 61 (4) |
| /case-studies | desktop | 1 | 100 | 0.3 | 0.8 | `span.block`  | 0.000 | 0 | 21 | 0.4 | 1342 | 445 (25) | 54 | 613 (17) | 0 | 44 | 129 | 19 | 100 | 493 (9) |
| /case-studies | mobile | 1 | 88 | 1.5 | 3.9 | `p.case-module__Ab2DvG__rise` (tToFiBy20 eReDe124) | 0.000 | 45 | 107 | 1.6 | 1186 | 323 (19) | 54 | 656 (18) | 0 | 44 | 55 | 19 | 650 | 482 (11) |
| /case-studies/xale | desktop | 1 | 100 | 0.3 | 0.8 | `div.mt-7`  | 0.000 | 0 | 19 | 0.4 | 1066 | 445 (25) | 54 | 366 (9) | 0 | 32 | 129 | 19 | 100 | 251 (5) |
| /case-studies/xale | mobile | 1 | 88 | 1.4 | 3.9 | `img.object-cover` (tToFiBy18 rLoDe5 rLoDu10 eReDe65) | 0.000 | 13 | 76 | 1.6 | 1137 | 323 (19) | 54 | 628 (13) | 0 | 32 | 55 | 19 | 550 | 503 (10) |
| /case-studies/reelsbuddy | desktop | 1 | 99 | 0.4 | 0.8 | `div.mt-7`  | 0.000 | 0 | 19 | 0.4 | 1440 | 445 (25) | 54 | 725 (10) | 0 | 49 | 129 | 19 | 150 | 637 (6) |
| /case-studies/reelsbuddy | mobile | 1 | 86 | 1.7 | 4.2 | `img.object-cover` (tToFiBy15 rLoDe7 rLoDu12 eReDe76) | 0.000 | 16 | 82 | 1.7 | 1249 | 323 (19) | 54 | 725 (10) | 0 | 49 | 55 | 19 | 850 | 649 (7) |
| /case-studies/clarix | desktop | 1 | 100 | 0.3 | 0.5 | `span.block`  | 0.000 | 0 | 21 | 0.5 | 1111 | 445 (25) | 54 | 413 (10) | 0 | 32 | 129 | 19 | 100 | 280 (5) |
| /case-studies/clarix | mobile | 1 | 87 | 1.4 | 4.0 | `img.object-cover` (tToFiBy17 rLoDe9 rLoDu39 eReDe60) | 0.000 | 13 | 75 | 1.6 | 993 | 323 (19) | 54 | 486 (11) | 0 | 32 | 55 | 19 | 550 | 363 (7) |

All runs (perf / LCP s / TBT ms / observed FCP ms):
- / desktop: 89/1.7/50/obsFCP 2441 · 99/0.9/3/obsFCP 209 · 98/1.2/37/obsFCP 240
- / mobile: 67/6.0/267/obsFCP 2820 · 64/6.2/454/obsFCP 1299 · 72/5.9/265/obsFCP 184
- /services desktop: 100/0.8/0/obsFCP 353
- /services mobile: 84/4.2/84/obsFCP 1297
- /services/branding desktop: 99/0.8/0/obsFCP 523
- /services/branding mobile: 74/5.4/285/obsFCP 236
- /services/seo desktop: 99/0.9/0/obsFCP 148
- /services/seo mobile: 89/3.7/68/obsFCP 146
- /services/ai-video-production desktop: 100/0.7/0/obsFCP 221
- /services/ai-video-production mobile: 80/5.1/89/obsFCP 159
- /services/ecommerce-development desktop: 82/1.9/0/obsFCP 5925
- /services/ecommerce-development mobile: 90/3.6/77/obsFCP 170
- /industries desktop: 99/0.9/0/obsFCP 547
- /industries mobile: 85/4.4/21/obsFCP 602
- /industries/education desktop: 100/0.7/0/obsFCP 91
- /industries/education mobile: 90/3.7/42/obsFCP 88
- /work desktop: 96/1.3/0/obsFCP 183
- /work mobile: 90/3.5/29/obsFCP 104
- /work/kursii-seating-brand-identity desktop: 97/1.2/0/obsFCP 127
- /work/kursii-seating-brand-identity mobile: 87/4.0/33/obsFCP 198
- /case-studies desktop: 100/0.8/0/obsFCP 123
- /case-studies mobile: 88/3.9/45/obsFCP 144
- /case-studies/xale desktop: 100/0.8/0/obsFCP 121
- /case-studies/xale mobile: 88/3.9/13/obsFCP 99
- /case-studies/reelsbuddy desktop: 99/0.8/0/obsFCP 111
- /case-studies/reelsbuddy mobile: 86/4.2/16/obsFCP 110
- /case-studies/clarix desktop: 100/0.5/0/obsFCP 136
- /case-studies/clarix mobile: 87/4.0/13/obsFCP 126

INP proxy = Lighthouse "Max Potential FID" (lab navigations have no INP). "JS KB" is everything the page downloaded during the Lighthouse window, **including Link-prefetch traffic** (e.g. the /contact route chunk, 78 KB gz). First-load JS alone is in the payload table.

## Payload per route (snapshot 1, uncompressed server output recompressed here)
Nothing is over the 300 KB compressed flag: the largest HTML is home, 95 KB gz / 52 KB br.
| Route | HTML raw / gz / br KB | inline RSC (flight) raw KB | RSC payload raw / gz / br KB | First-load JS gz / br KB (scripts, excl. noModule polyfill) | CSS gz KB (files) | <img> total / not lazy | <video> (all preload=none) | HTML elements |
|---|---|---|---|---|---|---|---|---|
| / | 787.6 / 95.0 / 51.8 | 366.3 | 331.9 / 47.5 / 31.8 | 277.3 / 243.3 (15) | 51.9 (3) | 107 / 9 | 19 | 2503 |
| /services | 273.6 / 34.9 / 21.4 | 145.9 | 133.5 / 18.3 / 14.2 | 255.3 / 223.6 (14) | 33.6 (3) | 17 / 0 | 1 | 762 |
| /services/branding | 283.5 / 40.6 / 24.8 | 143.7 | 130.8 / 21.1 / 16.3 | 257.4 / 225.4 (14) | 51.9 (3) | 26 / 0 | 1 | 885 |
| /services/seo | 247.6 / 38.2 / 23.4 | 133.1 | 121.3 / 20.2 / 15.6 | 257.4 / 225.4 (14) | 51.9 (3) | 16 / 0 | 1 | 772 |
| /services/ai-video-production | 229.9 / 36.0 / 21.7 | 122.3 | 111.6 / 19.1 / 14.9 | 257.4 / 225.4 (14) | 51.9 (3) | 14 / 0 | 1 | 687 |
| /services/ecommerce-development | 276.0 / 42.4 / 25.8 | 145.2 | 131.9 / 21.7 / 17.0 | 257.4 / 225.4 (14) | 51.9 (3) | 24 / 0 | 1 | 907 |
| /industries | 204.2 / 29.4 / 18.1 | 108.9 | 99.8 / 15.8 / 12.3 | 254.5 / 222.9 (14) | 33.4 (2) | 12 / 0 | 1 | 590 |
| /industries/education | 269.0 / 40.3 / 24.6 | 145.4 | 132.9 / 21.5 / 16.9 | 255.7 / 223.9 (14) | 51.9 (3) | 10 / 1 | 2 | 891 |
| /work | 757.4 / 71.1 / 40.9 | 459.5 | 404.1 / 40.4 / 26.7 | 269.7 / 236.4 (14) | 51.9 (3) | 60 / 2 | 1 | 2555 |
| /work/kursii-seating-brand-identity | 200.4 / 32.0 / 21.4 | 108.3 | 97.7 / 17.0 / 14.0 | 256.7 / 224.8 (14) | 51.9 (3) | 12 / 1 | 1 | 739 |
| /case-studies | 182.4 / 27.3 / 18.2 | 98.0 | 88.9 / 14.7 / 11.9 | 255.6 / 223.8 (14) | 51.9 (3) | 14 / 0 | 1 | 617 |
| /case-studies/xale | 246.4 / 37.0 / 23.7 | 137.6 | 125.2 / 19.9 / 16.0 | 256.3 / 224.4 (14) | 51.9 (3) | 11 / 1 | 1 | 832 |
| /case-studies/reelsbuddy | 225.9 / 34.7 / 22.6 | 123.0 | 111.8 / 18.5 / 15.1 | 256.3 / 224.4 (14) | 51.9 (3) | 12 / 1 | 1 | 780 |
| /case-studies/clarix | 244.3 / 34.8 / 22.4 | 136.4 | 124.4 / 18.6 / 15.1 | 256.3 / 224.4 (14) | 51.9 (3) | 9 / 1 | 1 | 807 |
| /about | 272.1 / 39.6 / 23.8 | 126.3 | 115.1 / 20.0 / 15.6 | 263.3 / 230.8 (14) | 51.9 (3) | 23 / 0 | 6 | 894 |
| /contact | 175.5 / 25.9 / 16.8 | 86.9 | 78.6 / 13.5 / 10.8 | 339.6 / 293.7 (16) | 33.4 (2) | 1 / 0 | 0 | 641 |
| /blog | 220.2 / 30.6 / 19.6 | 119.5 | 107.5 / 16.4 / 12.9 | 254.3 / 222.7 (14) | 51.9 (3) | 12 / 1 | 1 | 694 |
| /blog/digital-marketing-cost-kerala | 262.1 / 47.1 / 27.6 | 146.0 | 131.9 / 24.7 / 19.3 | 256.2 / 224.3 (14) | 51.9 (3) | 4 / 1 | 1 | 952 |
| /ai-videos | 253.7 / 32.8 / 19.8 | 140.3 | 125.9 / 17.8 / 13.2 | 255.8 / 224.0 (14) | 51.9 (3) | 16 / 0 | 16 | 917 |
| /case-studies/branding | 143.8 / 23.3 / 15.8 | 82.1 | 74.2 / 12.8 / 10.5 | 255.5 / 223.7 (14) | 51.9 (3) | 7 / 0 | 1 | 481 |
| /case-studies/branding/damascas | 222.6 / 33.5 / 22.3 | 117.4 | 106.6 / 17.6 / 14.4 | 257.4 / 225.5 (14) | 51.9 (3) | 16 / 1 | 1 | 787 |
| /digital-marketing-agency-kochi | 271.0 / 42.7 / 24.5 | 141.0 | 129.3 / 22.7 / 16.7 | 261.8 / 229.4 (14) | 51.9 (3) | 19 / 0 | 2 | 815 |

Shared first-load JS on every route ≈ 252 KB gz (14 chunks): react-dom 69.2 · gsap + ScrollTrigger 43.4 · Next router/runtime 38.0 + 12.5 + 9.0 + 8.6 + 4.0 + 1.4 · layout client code 21.8 (Header 7.0, Lenis 6.0, Motion pieces, WhatsAppPill) · 13.6 (Icon registry incl. every curated lucide icon 6.9, media registry 3.7, InViewVideo) · framer-motion 12.7 · tailwind-merge 8.8 · 9.0 misc. The noModule polyfill chunk (38.6 KB gz) is not downloaded by modern browsers.
CSS on every route: `34sqx7mg62t_r.css` (194 KB raw / 32 KB gz: Tailwind + 18 KB of typography `prose` rules) + `0x1--g0dti2ib.css` (114 KB raw / 19 KB gz on 19 of 22 routes: *all* CSS modules merged, incl. mock art 46 KB, showcase 15 KB, ai-videos 10.5 KB) + fonts CSS 1.3 KB. All three are render-blocking.

## Cache headers
| Asset | Local `next start` | Live review (Vercel) |
|---|---|---|
| `/_next/static/**` (JS, CSS, fonts) | `public, max-age=31536000, immutable` | same, brotli |
| Prerendered HTML | `s-maxage=31536000` | `public, max-age=0, must-revalidate` + edge `x-vercel-cache: HIT/PRERENDER` (normal for Next on Vercel) |
| `/public` files (case-study screenshots, e-commerce shots, client logos, /ai-videos MP4s) | `public, max-age=0` | `public, max-age=0, must-revalidate`, `x-vercel-cache: MISS` → every repeat view revalidates every image |
| Cloudinary images/posters/videos | `private, no-transform, immutable, max-age=2592000` (30 days); first hit of a new transform: `cld-akam miss`, 0.85-1.2 s | same |

## Network behaviour at load (no scroll, 5 s idle; `scratchpad/final-perf-media-{mobile,desktop}.json`)
- Third-party origins: only `res.cloudinary.com` (+ `images.unsplash.com` on pages with placeholder photos). No third-party JS, no analytics, no web-font CDN.
- Video: every `<video>` is `preload="none"`; phones download 0 video bytes at load; desktop home plays 2 hero reels (648 KB) by design.
- Link prefetch: desktop 23-37 RSC requests (128-176 KB) + their route JS per page view (header nav: /work /contact /blog /about /case-studies /services …); phones 8-17 requests (59-93 KB).
- Home, phone, before any scroll: 60 image requests, 640 KB, all `Low` priority (16 reel posters 286 KB, 40 Cloudinary tiles 300 KB, 4 client logos 47 KB).
- Eager offscreen media: none significant (every non-hero image is `loading="lazy"`; /work has one eager card just below the fold at 1238 px).

