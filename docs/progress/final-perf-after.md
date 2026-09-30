# Performance AFTER the final fix wave (2026-09-29, 21:46–22:20)

Owner: final-c-gates (read-only on src). BEFORE numbers: `final-perf-before.md` (Lighthouse) and `scroll-glitch.md` (glitchprof).

## How this was measured
- **Build:** a clean production snapshot of the working tree at 21:46 (HEAD a3621ad + uncommitted WIP from the fix groups), scratchpad `final-c-gates/`. `npm run build` ran the prebuild step (image variants: 185 images → 600 files, 15.2 MB, 7.9 s), then `next build` (Turbopack) with the TypeScript check and no `ignoreBuildErrors`. EXIT 0, 192/192 pages. Served with `next start -p 3240` (gzip).
- **Lighthouse 13.5.0**, node API, headless Chrome 154, performance category only, same routes and forms as the BEFORE table. Mobile uses the default config (Moto G Power, 4x CPU, slow 4G, simulated); desktop uses `desktop-config`. Home ran 3 times per form (median). /work/kursii mobile ran 3 times to confirm a regression. Every other route ran once, as in BEFORE. Raw JSON: `scratchpad/final-c-gates-lh/`.
- **Machine:** 8 GB M1 on **AC power** this time; BEFORE was on battery at 7–10 %. No other heavy jobs were running. Every run's observed FCP was under 300 ms, so no run was a host stall and none was dropped.
- The bold columns are the headline numbers. "JS KB" includes Link-prefetch traffic in the Lighthouse window, the same as in BEFORE.

## Lighthouse BEFORE → AFTER (median per route)
| Route | Form | Perf B → A | FCP s B → A | LCP s B → A | TBT ms B → A | CLS B → A | Max-pot. FID ms B → A | SI s B → A | Total KB B → A | JS KB B → A | Img KB B → A | LCP element (after) | Runs |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| / | mobile | 72 → **85** | 1.8 → 1.8 | 5.9 → **4.1** | 265 → 20 | 0.00 → 0.00 | 180 → 90 | 2.5 → 2.1 | 1351 → 894 | 422 → 342 | 640 → 274 | `p.hero-fade` | 3 |
| / | desktop | 99 → **97** | 0.5 → 0.4 | 1.0 → **1.2** | 20 → 0 | 0.00 → 0.00 | 72 → 20 | 0.9 → 0.8 | 2228 → 1859 | 444 → 366 | 812 → 527 | `img.object-cover` | 3 |
| /services | mobile | 84 → **95** | 1.4 → 1.4 | 4.2 → **2.9** | 84 → 18 | 0.00 → 0.00 | 116 → 85 | 3.5 → 1.5 | 876 → 588 | 407 → 317 | 285 → 97 | `span.hero-word` | 1 |
| /services | desktop | 100 → **100** | 0.4 → 0.3 | 0.8 → **0.7** | 0 → 0 | 0.00 → 0.00 | 42 → 20 | 0.6 → 0.4 | 839 → 759 | 444 → 367 | 142 → 144 | `span.hero-word` | 1 |
| /services/branding | mobile | 74 → **90** | 1.4 → 1.5 | 5.4 → **3.5** | 285 → 9 | 0.00 → 0.00 | 126 → 67 | 2.0 → 1.7 | 733 → 642 | 413 → 335 | 117 → 112 | `span.hero-word` | 1 |
| /services/branding | desktop | 99 → **100** | 0.3 → 0.4 | 0.8 → **0.8** | 0 → 0 | 0.00 → 0.00 | 27 → 20 | 0.8 → 0.5 | 870 → 781 | 454 → 376 | 144 → 138 | `span.hero-word` | 1 |
| /services/seo | mobile | 89 → **99** | 1.4 → 1.5 | 3.7 → **2.0** | 68 → 19 | 0.00 → 0.00 | 91 → 88 | 2.1 → 1.8 | 877 → 621 | 413 → 335 | 264 → 92 | `span.hero-word` | 1 |
| /services/seo | desktop | 99 → **100** | 0.3 → 0.4 | 0.9 → **0.8** | 0 → 0 | 0.00 → 0.00 | 25 → 22 | 0.6 → 0.5 | 1094 → 822 | 454 → 376 | 370 → 182 | `span.hero-word` | 1 |
| /services/ai-video-production | mobile | 80 → **89** | 1.4 → 1.5 | 5.1 → **3.7** | 89 → 20 | 0.00 → 0.00 | 98 → 90 | 2.7 → 1.6 | 669 → 635 | 413 → 335 | 58 → 110 | `span.hero-word` | 1 |
| /services/ai-video-production | desktop | 100 → **100** | 0.3 → 0.4 | 0.7 → **0.8** | 0 → 0 | 0.00 → 0.00 | 25 → 19 | 0.6 → 0.4 | 845 → 876 | 454 → 376 | 123 → 238 | `span.hero-word` | 1 |
| /services/ecommerce-development | mobile | 90 → **92** | 1.5 → 1.7 | 3.6 → **3.2** | 77 → 12 | 0.00 → 0.00 | 124 → 75 | 2.0 → 1.7 | 984 → 627 | 413 → 335 | 367 → 95 | `span.hero-word` | 1 |
| /services/ecommerce-development | desktop | 82 → **100** | 0.5 → 0.4 | 1.9 → **0.8** | 0 → 0 | 0.00 → 0.00 | 30 → 18 | 4.1 → 0.5 | 1111 → 800 | 454 → 376 | 383 → 156 | `span.hero-word` | 1 |
| /industries | mobile | 85 → **93** | 1.2 → 1.2 | 4.4 → **3.2** | 21 → 19 | 0.00 → 0.00 | 91 → 87 | 2.8 → 1.6 | 811 → 703 | 411 → 321 | 191 → 183 | `span.hero-word` | 1 |
| /industries | desktop | 99 → **100** | 0.3 → 0.3 | 0.9 → **0.7** | 0 → 0 | 0.00 → 0.00 | 21 → 27 | 0.7 → 0.5 | 1112 → 1022 | 451 → 375 | 366 → 358 | `span.hero-word` | 1 |
| /industries/education | mobile | 90 → **94** | 1.4 → 1.4 | 3.7 → **3.1** | 42 → 10 | 0.00 → 0.00 | 106 → 70 | 1.9 → 1.5 | 943 → 664 | 411 → 321 | 317 → 139 | `span.hero-word` | 1 |
| /industries/education | desktop | 100 → **100** | 0.3 → 0.3 | 0.7 → **0.6** | 0 → 0 | 0.00 → 0.00 | 23 → 19 | 0.5 → 0.5 | 887 → 797 | 451 → 375 | 151 → 144 | `span.hero-word` | 1 |
| /work | mobile | 90 → **92** | 1.8 → 1.7 | 3.5 → **3.3** | 29 → 34 | 0.00 → 0.00 | 79 → 93 | 1.8 → 1.7 | 1022 → 984 | 342 → 349 | 441 → 396 | `span.hero-word` | 1 |
| /work | desktop | 96 → **97** | 0.4 → 0.4 | 1.3 → **1.2** | 0 → 0 | 0.00 → 0.00 | 27 → 23 | 0.6 → 0.4 | 1575 → 1442 | 445 → 367 | 811 → 757 | `img.object-cover` | 1 |
| /work/kursii-seating-brand-identity | mobile | 87 → **83** | 1.4 → 1.4 | 4.0 → **4.7** | 33 → 37 | 0.00 → 0.00 | 91 → 87 | 1.7 → 1.4 | 689 → 688 | 338 → 345 | 145 → 137 | `img.object-cover` | 3 |
| /work/kursii-seating-brand-identity | desktop | 97 → **98** | 0.3 → 0.3 | 1.2 → **1.2** | 0 → 0 | 0.00 → 0.00 | 18 → 18 | 0.4 → 0.4 | 1086 → 1001 | 445 → 367 | 390 → 383 | `img.object-cover` | 1 |
| /case-studies | mobile | 88 → **89** | 1.5 → 1.5 | 3.9 → **3.7** | 45 → 13 | 0.00 → 0.00 | 107 → 76 | 1.6 → 1.5 | 1186 → 780 | 323 → 321 | 656 → 259 | `p.case-module__Ab2DvG__rise` | 1 |
| /case-studies | desktop | 100 → **100** | 0.3 → 0.4 | 0.8 → **0.7** | 0 → 0 | 0.00 → 0.00 | 21 → 18 | 0.4 → 0.4 | 1342 → 860 | 445 → 368 | 613 → 214 | `span.block` | 1 |
| /case-studies/xale | mobile | 88 → **90** | 1.4 → 1.4 | 3.9 → **3.6** | 13 → 9 | 0.00 → 0.00 | 76 → 68 | 1.6 → 1.4 | 1137 → 890 | 323 → 321 | 628 → 391 | `img.object-cover` | 1 |
| /case-studies/xale | desktop | 100 → **100** | 0.3 → 0.3 | 0.8 → **0.7** | 0 → 0 | 0.00 → 0.00 | 19 → 20 | 0.4 → 0.3 | 1066 → 864 | 445 → 368 | 366 → 247 | `div.mt-7` | 1 |
| /case-studies/reelsbuddy | mobile | 86 → **91** | 1.7 → 1.7 | 4.2 → **3.4** | 16 → 13 | 0.00 → 0.00 | 82 → 76 | 1.7 → 1.7 | 1249 → 737 | 323 → 321 | 725 → 223 | `img.object-cover` | 1 |
| /case-studies/reelsbuddy | desktop | 99 → **100** | 0.4 → 0.4 | 0.8 → **0.8** | 0 → 0 | 0.00 → 0.00 | 19 → 18 | 0.4 → 0.4 | 1440 → 855 | 445 → 368 | 725 → 223 | `div.mt-7` | 1 |
| /case-studies/clarix | mobile | 87 → **90** | 1.4 → 1.4 | 4.0 → **3.6** | 13 → 11 | 0.00 → 0.00 | 75 → 72 | 1.6 → 1.4 | 993 → 785 | 323 → 321 | 486 → 288 | `img.object-cover` | 1 |
| /case-studies/clarix | desktop | 100 → **100** | 0.3 → 0.3 | 0.5 → **0.7** | 0 → 0 | 0.00 → 0.00 | 21 → 20 | 0.5 → 0.3 | 1111 → 862 | 445 → 368 | 413 → 248 | `span.block` | 1 |

**Summary**
- **Mobile perf** went up on 13 of 14 routes. The median across the 14 routes is 87 → 90.5: home 72 → 85, /services 84 → 95, /services/branding 74 → 90, /services/seo 89 → 99, /services/ai-video-production 80 → 89.
- **Mobile TBT** is now 9–37 ms on every route. BEFORE it was 13–285 ms, with home at 265 ms.
- **Mobile LCP (simulated)** dropped 0.2–1.9 s on 13 routes. Home is 5.9 → 4.1 s. The measured LCP in the same runs is 72–515 ms on every route. On home mobile it equals FCP (152–261 ms). The simulated number is modelled on the ~250 KB gz of JS loading over slow 4G.
- **Desktop** is 97–100 on every route (82–100 BEFORE). /services/ecommerce-development went 82 → 100; its BEFORE number was a host stall.
- **Bytes:** mobile total transfer fell on every route. Examples: home 1351 → 894 KB, /case-studies 1186 → 780 KB, reelsbuddy 1249 → 737 KB. Image bytes: /case-studies 656 → 259 KB, /services/seo 264 → 92 KB, reelsbuddy 725 → 223 KB. Mobile JS fell on the home and service/industry routes (home 422 → 342 KB, /services 407 → 317 KB), because the /contact chunk is no longer prefetched. The case-study pages are flat (323 → 321 KB), and /work and kursii are up 7 KB (342 → 349 and 338 → 345 KB).
- **CLS** is 0 on every run, as before.
- **Regression 1: /work/kursii-seating-brand-identity on mobile**, perf 87 → 82–83 and simulated LCP 4.0 → 4.7–4.8 s, confirmed over 3 runs. The measured LCP is unchanged (375 → 379 ms, the Cloudinary hero at High priority, subparts TTFB 18 / load delay 11 / load 319 / render delay 31 ms). Lantern now puts LCP at TTI (4688 ms). What changed on this page:
  - HTML went from 32.8 to 40.8 KB gz, because the 40 KB inline mock-art `<style>` (MockStyles, pages-b item 8) is in the head.
  - Render-blocking CSS went from 2 files to 3 (adding the brand/case module chunk).
  - There is one more JS chunk (19 → 20).
  This only affects the lab score. It is not isolated further (see the remaining issues in the gates report).
- **Regression 2: / desktop LCP**, 1.0 → 1.2 s (perf 99 → 97–98). The LCP is a wall tile (`img.object-cover`, Low priority, eager). This is small.
- **/services/ai-video-production**: images went from 58 to 110 KB on mobile and from 123 to 238 KB on desktop. This is expected, because the page now shows the real AI-film stills (pages-a item 17). Perf is 80 → 89 on mobile and 100 on desktop.

## Payload per route (server output, gzip -9 recomputed here)
| Route | HTML gz KB B → A | First-load JS gz KB B → A (scripts) | Render-blocking CSS gz KB B → A (files) | Inline <style> raw KB (after) |
|---|---|---|---|---|
| / | 95.0 → 94.8 | 277.3 → 273.6 (15) | 51.9 → 41.1 (3) | 0.4 |
| /services | 34.9 → 35.4 | 255.3 → 251.4 (14) | 33.6 → 33.5 (3) | 0.4 |
| /services/branding | 40.6 → 40.7 | 257.4 → 263.4 (15) | 51.9 → 44.5 (4) | 0.4 |
| /services/seo | 38.2 → 38.5 | 257.4 → 263.4 (15) | 51.9 → 44.5 (4) | 0.4 |
| /services/ai-video-production | 36.0 → 36.4 | 257.4 → 263.4 (15) | 51.9 → 44.5 (4) | 0.4 |
| /services/ecommerce-development | 42.4 → 42.6 | 257.4 → 263.4 (15) | 51.9 → 44.5 (4) | 0.4 |
| /industries | 29.4 → 29.3 | 254.5 → 250.6 (14) | 33.4 → 33.4 (2) | 0.4 |
| /industries/education | 40.3 → 40.5 | 255.7 → 251.5 (14) | 51.9 → 41.1 (3) | 0.4 |
| /work | 71.1 → 77.0 | 269.7 → 275.6 (15) | 51.9 → 33.4 (2) | 40.0 |
| /work/kursii-seating-brand-identity | 32.0 → 39.8 | 256.7 → 262.5 (15) | 51.9 → 36.8 (3) | 40.2 |
| /case-studies | 27.3 → 27.9 | 255.6 → 251.4 (14) | 51.9 → 36.8 (3) | 0.4 |
| /case-studies/xale | 37.0 → 37.1 | 256.3 → 252.0 (14) | 51.9 → 36.8 (3) | 0.4 |
| /case-studies/reelsbuddy | 34.7 → 34.8 | 256.3 → 252.0 (14) | 51.9 → 36.8 (3) | 0.4 |
| /case-studies/clarix | 34.8 → 34.9 | 256.3 → 252.0 (14) | 51.9 → 36.8 (3) | 0.4 |
| /about | 39.6 → 40.0 | 263.3 → 259.1 (14) | 51.9 → 33.7 (3) | 0.4 |
| /contact | 25.9 → 26.5 | 339.6 → 248.6 (14) | 33.4 → 33.4 (2) | 0.1 |
| /blog | 30.6 → 30.9 | 254.3 → 250.2 (14) | 51.9 → 41.1 (3) | 0.4 |
| /blog/digital-marketing-cost-kerala | 47.1 → 47.1 | 256.2 → 257.9 (14) | 51.9 → 41.1 (3) | 0.4 |
| /ai-videos | 32.8 → 33.1 | 255.8 → 251.7 (14) | 51.9 → 41.1 (3) | 0.4 |
| /case-studies/branding | 23.3 → 23.3 | 255.5 → 251.3 (14) | 51.9 → 36.8 (3) | 0.4 |
| /case-studies/branding/damascas | 33.5 → 33.5 | 257.4 → 253.2 (14) | 51.9 → 36.8 (3) | 0.4 |
| /digital-marketing-agency-kochi | 42.7 → 43.1 | 261.8 → 257.5 (14) | 51.9 → 33.4 (2) | 0.4 |

- **/contact first-load JS:** 339.6 → 248.6 KB gz. The form chunk (25.7 KB gz) now loads only on /contact, after hydration.
- **Render-blocking CSS:** the single merged 114 KB CSS-module chunk is gone. Turbopack now splits the module CSS: home modules 47.7 KB raw, brand/case 22.5 KB raw. Most routes send 33–45 KB gz of render-blocking CSS, down from 52 KB.
- **/work and the project pages:** they carry about 40 KB raw (8 KB gz) of inline mock-art CSS in the HTML.
- **Service pages:** first-load JS is up about 6 KB gz (257.4 → 263.4, 15 scripts), from the new AI-film and portal looks.

## Scroll glitch: BEFORE (`scroll-glitch.md`, prod pD / pM) → AFTER (glitchprof on :3240)
Same profiler and flags (`glitchprof.js --trace=both --hookst`). Desktop: 1440x900 dpr2, Lenis wheel at 60 Hz, CPU 1x. Mobile: 390x844 dpr3, touch gestures, CPU 4x. The cold pass is the first scroll after load; the warm pass is a second scroll on the same page. Band numbers are main-thread ms per frame (`bandstat.js`). Traces: `scratchpad/glitch/gA-*`.

### Desktop (1440, Lenis wheel, 1x)
| Measure | BEFORE (pD, cold) | AFTER cold (gA-desktop) | AFTER warm |
|---|---|---|---|
| Full-document restyle at y=0 (first wheel, Lenis class) | 25.7 ms / 2514 el (38.5 ms task) | **none**; biggest recalc in the pass 0.7 ms / 39 el | none; biggest 0.6 ms / 38 el |
| Header hide (y≈230, `:root:has` → `--chrome-top`) | 18 ms / 2514 el (26.9 ms task) | **none** (≤ 0.5 ms / 24 el) | none |
| Scroll end (Lenis class removal) | 27.2 ms / 2518 el | **none** | none |
| Hero `data-offscreen` (y≈1340) | 5.7 ms / 468 el | 0.5 ms / 2 el | – |
| Longest main-thread task in the pass | 38.5 ms | **5.0 ms** | 6.4 ms |
| LoAF entries in the pass | 0 (warm 1, 51 ms) | 0 | 0 |
| Band 0–50 avg / max | 10.6 / 38.0 ms | 3.9 / 5.3 ms | 4.6 / 5.9 ms |
| Band 50–400 avg / max | 7.1 / 24.5 ms | 3.6 / 4.7 ms | 3.9 / 5.5 ms |
| **Band 400–900 avg, frames > 8.3 ms** | **8.4 ms, 22 / 50** | **4.2 ms, 0 / 50** | 3.7 ms, 1 / 50 |
| Band 900–1350 avg, > 8.3 ms | 5.2 ms, 5 / 46 | 2.8 ms, 0 / 46 | 2.2 ms, 0 / 46 |
| Layout shifts | 0 | 0 | 0 |

### Mobile (390, touch, CPU 4x): three cold runs, because the first one ran on a still-busy host
| Measure | BEFORE (pM, cold) | AFTER cold: run 1 / 2 / 3 (median) | AFTER warm: run 1 / 2 / 3 |
|---|---|---|---|
| First touch (band 0–220) | 113.7 ms frame (style 94.6 ms / 2240 el) | avg 14.5 / 8.6 / 13.4; max 28.6 / 14.0 / 22.3 ms | avg 8.5 / 7.8 / 12.5 ms |
| Header hide (band 220–300) | max 107 ms (style 75.5 ms / 2240 el) | max 15.6 / 11.5 / 13.1 ms | max 11.5 / 10.8 / 14.3 ms |
| Biggest style recalc in the pass | 94.6 ms / 2240 el | **4.9 / 2.4 / 4.6 ms (≤ 38 el)** | 1.9 / 1.7 / 1.5 ms |
| Longest main-thread task | 110.6 ms | **28.5 / 14.5 / 19.9 ms** | 13.3 / 12.1 / 20.9 ms |
| LoAF entries during the scroll (excluding the profiler's own pre-pass callback at y=0, present in both) | 2 (158.7 ms first-touch pointerdown; 104 ms Lenis `onNativeScroll` at y=526) | **0 / 0 / 0** | 0 / 0 / 0 |
| **Band 300–900 avg, frames > 16.7 ms** | **21.5 ms, 14 / 28** | 21.5 (19/28) / 11.5 (8/46) / 14.1 (10/45) → **median 14.1 ms, 10 / 45** | 9.4 (0/48) / 9.1 (0/48) / 13.1 (3/48) |
| Band 900–1300 avg | 8.2 ms | 19.6 / 5.1 / 6.8 ms | 6.7 / 4.2 / 8.4 ms |
| Frames delivered in the pass | 172 | 133 / 240 / 238 | 235 / 237 / 239 |

The cold run 1 delivered only 133 frames, against 238–240 for the other five passes. It started seconds after the desktop profile closed Chrome, so it is treated as host noise and the median is used.

### Whole-page scroll (fp-scroll.js, the perf audit's pass; BEFORE fpD1 / fpM1 were capped at 30 fps on battery)
| | BEFORE | AFTER |
|---|---|---|
| Desktop 1x: frames, p99 frame, LoAF, CLS | 1047 (30 fps cap), 33.4 ms, 1 LoAF (80 ms, footer rAF), **CLS 5.95** (Showreel y 5143/6068, WorkRail 8399/8423/10692) | 2098 at 60 fps, p99 16.8 ms, **0 LoAF, CLS 0.000** (sticky pins) |
| Mobile 4x: frames, p99 / max frame, LoAF | 301 (30 fps cap), 66.6 / 99.9 ms, **7 LoAF (488 ms)**, incl. Lenis `onNativeScroll` 85 / 84 ms at y≈7822 (process) and a 74 ms setTimeout at y≈5379 (proof) | 729, 33.3 / 33.4 ms, **0 LoAF**, CLS 0 |

The phone LoAFs in Lenis `onNativeScroll` at y≈5379 and y≈7822 (fix-list item 23) are gone.

One section still stands out on phones: StatsPresence ("Built in Calicut. Trusted across…"). It uses 461 ms of style over 182 recalcs during the pass, and 14 % of its frames are over 20 ms. It is the only section above 2 %. BEFORE it used 185 ms over 107 recalcs, at 30 fps.

## Lighthouse run list (AFTER)
- / mobile run 1: perf 86 · LCP 4.01 s · TBT 33 ms · CLS 0.000 · obsFCP 261 ms · bench 2750
- / mobile run 2: perf 85 · LCP 4.16 s · TBT 20 ms · CLS 0.000 · obsFCP 175 ms · bench 2613
- / mobile run 3: perf 85 · LCP 4.14 s · TBT 15 ms · CLS 0.000 · obsFCP 152 ms · bench 2958
- / desktop run 1: perf 98 · LCP 1.14 s · TBT 0 ms · CLS 0.000 · obsFCP 197 ms · bench 2758
- / desktop run 2: perf 97 · LCP 1.19 s · TBT 0 ms · CLS 0.000 · obsFCP 230 ms · bench 2608
- / desktop run 3: perf 97 · LCP 1.19 s · TBT 0 ms · CLS 0.000 · obsFCP 155 ms · bench 2952
- /services mobile run 1: perf 95 · LCP 2.94 s · TBT 18 ms · CLS 0.000 · obsFCP 83 ms · bench 2357
- /services desktop run 1: perf 100 · LCP 0.73 s · TBT 0 ms · CLS 0.000 · obsFCP 88 ms · bench 2638
- /services/branding mobile run 1: perf 90 · LCP 3.53 s · TBT 9 ms · CLS 0.000 · obsFCP 75 ms · bench 2883
- /services/branding desktop run 1: perf 100 · LCP 0.75 s · TBT 0 ms · CLS 0.000 · obsFCP 83 ms · bench 2902
- /services/seo mobile run 1: perf 99 · LCP 1.98 s · TBT 19 ms · CLS 0.000 · obsFCP 193 ms · bench 2774
- /services/seo desktop run 1: perf 100 · LCP 0.79 s · TBT 0 ms · CLS 0.000 · obsFCP 117 ms · bench 2749
- /services/ai-video-production mobile run 1: perf 89 · LCP 3.73 s · TBT 20 ms · CLS 0.000 · obsFCP 116 ms · bench 2588
- /services/ai-video-production desktop run 1: perf 100 · LCP 0.77 s · TBT 0 ms · CLS 0.000 · obsFCP 79 ms · bench 2894
- /services/ecommerce-development mobile run 1: perf 92 · LCP 3.24 s · TBT 12 ms · CLS 0.000 · obsFCP 78 ms · bench 2936
- /services/ecommerce-development desktop run 1: perf 100 · LCP 0.81 s · TBT 0 ms · CLS 0.000 · obsFCP 87 ms · bench 2922
- /industries mobile run 1: perf 93 · LCP 3.25 s · TBT 19 ms · CLS 0.000 · obsFCP 94 ms · bench 2542
- /industries desktop run 1: perf 100 · LCP 0.72 s · TBT 0 ms · CLS 0.000 · obsFCP 150 ms · bench 2429
- /industries/education mobile run 1: perf 94 · LCP 3.09 s · TBT 10 ms · CLS 0.000 · obsFCP 83 ms · bench 2754
- /industries/education desktop run 1: perf 100 · LCP 0.58 s · TBT 0 ms · CLS 0.000 · obsFCP 96 ms · bench 2628
- /work mobile run 1: perf 92 · LCP 3.31 s · TBT 34 ms · CLS 0.000 · obsFCP 93 ms · bench 2802
- /work desktop run 1: perf 97 · LCP 1.24 s · TBT 0 ms · CLS 0.000 · obsFCP 118 ms · bench 2798
- /work/kursii-seating-brand-identity mobile run 1: perf 83 · LCP 4.67 s · TBT 19 ms · CLS 0.000 · obsFCP 82 ms · bench 2852
- /work/kursii-seating-brand-identity mobile run 2: perf 83 · LCP 4.69 s · TBT 73 ms · CLS 0.000 · obsFCP 146 ms · bench 2778
- /work/kursii-seating-brand-identity mobile run 3: perf 82 · LCP 4.76 s · TBT 37 ms · CLS 0.000 · obsFCP 146 ms · bench 2750
- /work/kursii-seating-brand-identity desktop run 1: perf 98 · LCP 1.19 s · TBT 0 ms · CLS 0.000 · obsFCP 68 ms · bench 2948
- /case-studies mobile run 1: perf 89 · LCP 3.69 s · TBT 13 ms · CLS 0.000 · obsFCP 77 ms · bench 2919
- /case-studies desktop run 1: perf 100 · LCP 0.75 s · TBT 0 ms · CLS 0.000 · obsFCP 75 ms · bench 2962
- /case-studies/xale mobile run 1: perf 90 · LCP 3.60 s · TBT 9 ms · CLS 0.000 · obsFCP 78 ms · bench 2953
- /case-studies/xale desktop run 1: perf 100 · LCP 0.74 s · TBT 0 ms · CLS 0.000 · obsFCP 81 ms · bench 2929
- /case-studies/reelsbuddy mobile run 1: perf 91 · LCP 3.39 s · TBT 13 ms · CLS 0.000 · obsFCP 75 ms · bench 2952
- /case-studies/reelsbuddy desktop run 1: perf 100 · LCP 0.79 s · TBT 0 ms · CLS 0.000 · obsFCP 88 ms · bench 2936
- /case-studies/clarix mobile run 1: perf 90 · LCP 3.62 s · TBT 11 ms · CLS 0.000 · obsFCP 81 ms · bench 2674
- /case-studies/clarix desktop run 1: perf 100 · LCP 0.74 s · TBT 0 ms · CLS 0.000 · obsFCP 72 ms · bench 2901
