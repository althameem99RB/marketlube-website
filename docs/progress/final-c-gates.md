# Final gates (final-c-gates), 2026-09-29 run after charger

Read-only on src. Snapshot: scratchpad `final-c-gates/`, served on :3240.

## Log
- Started: tsc in repo (bg, heavy), snapshot rsync of working tree at HEAD a3621ad + WIP.
- 21:47 Gate 1 tsc (repo): only the 2 stale `.next/types/validator.ts` entries (blog/cover-lab, dev/industry-art, both routes deleted). No src errors. PASS.
- 21:50 Gate 2 clean prod build of snapshot `final-c-gates` (npm run build, prebuild variants 185 images → 600 files 15.2 MB 7.9 s; Next TS check passed; 192/192 static pages; no ignoreBuildErrors). EXIT 0. PASS. Serving on :3240.
- 21:55 Gate 3: 7 child sitemaps 200, 104 URLs all 200, canonicals match; /dev/wall, /dev/mockart, /dev, /dev/industry-art, /blog/cover-lab → 404; 8 redirects single 308 hop to a 200 page; trailing slash → single 308. PASS.
- 21:57 Gate 4: og:image + twitter:image on 104/104; 37 distinct image URLs (15 local, 22 Cloudinary) all 200 image/*; 67 pages use root /opengraph-image; JSON-LD logo https://marketlube.in/logo.png → 200 image/png; /favicon.ico 200 image/x-icon; icons + manifest 200. PASS.
- 21:59 Gate 7: valid lead POST → 503 {ok:false, code:"unavailable"}; honeypot 200 (by design), invalid 400, GET 405. UI at 1440 + 390: alert with WhatsApp/Email the brief (pre-filled), fields kept, no success state. PASS.
- 22:00 Gate 6 (part): validate-posts exit 0 (24 posts); `grep -rni studio src`: no Marketlube self-description (only clients' studios, "Looker Studio", blog price tables, an internal `Studio.tsx` filename and `studioHours` alias). Rendered HTML scan of 9 routes: only ReelsBuddy's own studio. PASS.
- 22:03 Gate 5: 13 routes x 360/390/430/1440 (52 loads, full wheel scroll-through) on :3240: all 200, scrollWidth = clientWidth everywhere, window.scrollX stays 0, 0 console errors / page errors / HTTP >= 400 (only 6 net::ERR_ABORTED Cloudinary video requests at context close). PASS. (`scratchpad/gates-overflow.json`)
- 22:04 Gate 6 reduced motion: /, /services, /case-studies/xale, /about, /ai-videos at 1440 + 390 with prefers-reduced-motion: reduce → 0 text elements with effective opacity < 0.2 at load (no scroll) and after scroll-through. Control run without reduce on /services: 37 (1440) / 30 (390) hidden at load, 0 after scroll, so the probe works. PASS.
- 21:54 Started Lighthouse AFTER batch (same 14 routes, mobile + desktop, / x3) then glitchprof desktop + mobile (cold + warm, --hookst) in `scratchpad/gates-chain.sh` (AC power).
- 22:03 Gate 8 Lighthouse AFTER: 32 runs + 2 kursii re-runs → `docs/progress/final-perf-after.md`. Mobile perf up on 13/14 routes (median 87 → 90.5; home 72 → 85, TBT 265 → 20 ms, LCP sim 5.9 → 4.1 s); desktop 97–100; CLS 0. Regressions: /work/kursii mobile 87 → 82–83 (sim LCP 4.0 → 4.7 s over 3 runs; observed LCP unchanged 379 ms); / desktop LCP 1.0 → 1.2 s (perf 97–98). PASS with 1 lab regression noted.
- 22:10 Gate 9 glitchprof: desktop cold/warm, mobile x3 cold/warm on :3240. All full-document restyles gone (desktop biggest recalc 0.7 ms / 39 el vs 25.7 ms / 2514 el; mobile 4.9 ms / 38 el vs 94.6 ms / 2240 el); desktop band 400–900 8.4 → 4.2 ms/frame, 22/50 → 0/50 frames > 8.3 ms; mobile 300–900 21.5 → 14.1 ms median, LoAF in pass 2 → 0. Full-page fp-scroll: desktop CLS 5.95 → 0, LoAF 1 → 0; mobile LoAF 7 (488 ms) → 0 (Lenis onNativeScroll LoAFs at y≈5379/7822 gone). PASS.
- 22:20 Server :3240 stopped. Snapshot kept in scratchpad `final-c-gates/`.

## Remaining issues found by the gates (none block launch)
1. `/work/kursii-seating-brand-identity` mobile Lighthouse 87 → 82–83 (sim LCP 4.0 → 4.7 s, 3 runs; observed LCP unchanged). Page now has 40 KB raw / 8 KB gz inline mock CSS in <head> (MockStyles) + 3 render-blocking CSS files + 1 more JS chunk. Lab-only; A/B MockStyles placement if the score matters.
2. Item 13 stragglers, hand-rolled square-ish buttons: `src/components/home/ShowreelScene.tsx:154` (lime, rounded-[6px], visible on home), `src/app/work/_components/WorkExplorer.tsx:249` (lime, rounded-[4px]), `src/app/work/_components/Reel.tsx:172` (white, rounded-[4px]). Use `<Button variant="lime|white">` / rounded-full.
3. Unapplied cross-group patches: `src/content/case-studies.ts:761` Clarix CTA copy (pages-b → content); `src/components/cards/IndustryCard.tsx:155` never reads `picture.light` (flag set in industry-look.ts:110), so the light Construction/Evergreen tile still gets the normal scrim.
4. Phones: StatsPresence is the only hot section left in the whole-page scroll (style 461 ms / 182 recalcs, 14 % frames > 20 ms at 4x).
5. Stale `.next/types/validator.ts` entries in the repo (blog/cover-lab, dev/industry-art) make `tsc --noEmit` exit 2 until the dev server regenerates types; not a src error.
