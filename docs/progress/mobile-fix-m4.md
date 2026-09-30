# fix-m4 · case studies + hubs (mobile QA gate fixes) — progress

## 2026-09-29
- Baseline 390 (audit): xale 11.94 (hero 1.76, used by 1.36, story 3.78) · reelsbuddy 11.79 (hero 2.02, proof 1.67) · clarix 11.66 (story 4.76) · diyes 11.57 (story 4.96) · zajel 9.90 · tasheel 10.59 · willmount 9.41 · /case-studies 8.53 (house 1.63, clients 3.32, brand strip 0.71) · /case-studies/branding 5.27 (grid 2.39).
- Edits (phones only, desktop unchanged):
  - CaseUsedBy: one logo rail (hand-rolled SwipeRail recipe through the block padding, progress + counter in the block's ink via --color-* overrides), h3-size title, source line beside a compact site pill; "Our work for" links show the names alone on phones (full name kept for AT).
  - CaseHero: intro = first sentence + "Read more" (Disclosure more, openFrom md, inline on md+ via .inlineFold → one paragraph on desktop). Only when the rest is > 160 chars (Xale/ZAJEL keep the full intro).
  - CaseChapters: full chapters after the first two (FULL_IN_FLOW) that follow each other ride one phone rail (capture first, h3 title); md+ same column + gap, per-chapter entrance kept.
  - CaseList: SwipeRail below md (grid md 2 cols, counter).
  - branding hub: the tile list is a phone rail (ul/li, per-tile Reveal kept, SwipeRailControls).
- Measured after the edits (a2, 390×844): xale 10.25 (used by 0.61, story 2.91) · reelsbuddy 10.77 (hero 1.77, proof 1.53, story 2.46) · clarix 9.89 (story 3.16) · diyes 9.55 (story 3.32) · zajel 9.90 · tasheel 9.20 · willmount 9.03 · /case-studies 5.77 (house 1.09, clients 1.10) · /case-studies/branding 3.38 (grid 0.50). 0 overflow, 0 taps < 44, 0 clipped at 360/390/430.
- 14:10 resumed run: CaseUsedBy pill label `max-md:hidden` → `max-md:sr-only` (phones read "See Xale at xale.in" again; no layout change).
- 1440 structural check (desk.cjs): hero/proof folds inline, height = the old single <p> (159/205/171/239 px pairs equal); chapter gaps 130 px everywhere incl. railed chapters; story rails flex-column, no overflow, controls hidden; used-by 4-col grid (2+1+1, 4); hub lists 2-col grid, gaps 56/10; branding 12-col grid 7/5 → 5/7, gaps 64/10. Desktop unchanged.
- 390 behaviour (mob2.cjs): used-by rail 7 × 174 px, counter 01 / 07 in block ink, pill 44 px, work links 44 px; RB hero fold 99 → 352 px on open ("Show less"), summary 44 px; story rails RB 2 / Clarix 3+3 cards 299 px, all cards opacity 1; Clarix chip jump into a railed chapter lands in view (rail scrolled, docW 390); hub rails 2 and 5 cards (01 / 02, 01 / 05); branding rail 6 tiles, 01 / 06.
- Parity (server HTML): unchanged between runs; words/links/H1/H2 above the §8 baseline (xale 1363 w / 29 links / 8 H2; RB 1433 / 26 / 8); footer links 40; H1 = 1 on all 9 routes.
- Final 390 audit (a4, route by route; the first batch run hung when the dev server restarted): xale 10.25 · reelsbuddy 10.77 · clarix 9.89 · diyes 9.55 · zajel 9.90 · tasheel 9.20 · willmount 9.03 · /case-studies 5.77 · /case-studies/branding 3.38. All: sw 390, 0 overflow, 0 taps < 44, 0 clipped, 0 text < 11 px, ≤ 1 video, H1 = 1, 0 console errors.
- CaseProof phone spacing (md+ unchanged): stats mt-14 → mt-10, stat rows gap-y-10 → gap-y-7, rankings rail mt-10 → mt-8. RB "Busy enough…" 1.53 → 1.47, Clarix proof 1.50 → 1.46 (plan target ≤ 1.5); RB page 10.71, Clarix 9.84. Willmount 430 (crashed in a2) re-run: 8.28, clean.
- tsc: clean for owned files (only 2 stale .next/types errors for deleted routes blog/cover-lab and dev/industry-art — not ours).
- Still over the generic 1.3 section budget but not in this brief: RB CaseTools "The ERP we built to run it." 1.48 (plan target ≤ 1.3), ZAJEL "A Kerala team, on UAE time." 1.88, heroes 1.66–1.85.
