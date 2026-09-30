# final-d mini-gate (read-only on src)

- 23:45 wait condition met: navbar:verify has a result in wf_da9d02f9-792 journal (verdict FAIL on 2 small fixes: GRACE_MS 120→90, mega.module.css fg-3→fg-2); newest src file 16 min old.
- 23:46 fresh snapshot `scratchpad/final-d-gate` of HEAD 73795c6 + WIP (MockArt.tsx, mock-css.ts), `npm run build` in background, then `next start -p 3280`.
- 23:46 build EXIT 0 (TypeScript ran, no ignoreBuildErrors, 192/192 pages, prebuild 185 images → 600). Serving :3280. Chain: fdg-chain.sh (seo → nav → overflow → Lighthouse x2).
- 23:50 SEO: 104/104 sitemap URLs 200 (7 child sitemaps), /dev/* + lab routes 404, 8 redirects single 308 hop, og/twitter on 104/104; 22 Cloudinary og images 200 image/jpeg when fetched from res.cloudinary.com (gates-seo.py GATE4b fetches them from localhost, hence false 404s). NAV (fdg-nav.js): 44/44 PASS. Overflow + console (gates-overflow.js, 8 routes x 390/1440): sw=vw everywhere, scrollX 0, 0 errors. PASS.
- 23:53 Lighthouse (median of 2, :3280, bench 2860–2974, AC) vs final-perf-after.md:
  | Route | Form | AFTER → now | LCP s | TBT ms | CLS | JS KB |
  |---|---|---|---|---|---|---|
  | / | mobile | 85 → 85 | 4.1 → 4.15 | 20 → 20 | 0 | 342 → 330 |
  | / | desktop | 97 → 98 | 1.2 → 1.06 | 0 | 0 | 366 → 357 |
  | /work/kursii-seating-brand-identity | mobile | 83 → 83 | 4.7 → 4.74 | 37 → 26 | 0 | 345 → 333 |
  | /work/kursii-seating-brand-identity | desktop | 98 → 97 | 1.2 → 1.24 | 0 | 0 | 367 → 360 |
  | /services | mobile | 95 → 95 | 2.9 → 2.94 | 18 → 13 | 0 | 317 → 316 |
  | /services | desktop | 100 → 100 | 0.7 → 0.73 | 0 | 0 | 367 → 359 |
  | /case-studies/xale | mobile | 90 → 90 | 3.6 → 3.62 | 9 → 15 | 0 | 321 → 319 |
  | /case-studies/xale | desktop | 100 → 100 | 0.7 → 0.74 | 0 | 0 | 368 → 360 |
  Both runs identical per route/form except kursii desktop (97/97 vs AFTER single run 98): noise-level. PASS.
- 23:55 extras: menu close (per-frame opacity) 0 at 241–242 ms at 1x, 223–228 ms at 4x (target ≤ 250; GRACE_MS is 90 now). Mega-menu text contrast min 5.12:1 (/contact capCat, note). 390 scrolled plate: page text luma 247 → ≤ 16 under the bar (0.96 plate, as designed); only the 28 px feather below the bar shows content. Showreel CTA on prod: 999px pill, 48 px, lime, 150 ms. 0 console errors on the polish pages at 1440/390.
- Design nit: home xl Construction tile (246x207 at 1440) — the light-picture scrim covers nearly all of the brochure, tile reads as a dark box. Larger tiles are fine.
- 23:57 :3280 stopped. Snapshot kept at scratchpad/final-d-gate. Verdict: PASS on every check.
