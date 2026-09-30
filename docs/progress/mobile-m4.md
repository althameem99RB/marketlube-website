# M4 · Work + case studies (mobile) — progress

## 2026-09-29
- Read plan §3–§9 (M4 rows), BUILD-GUIDE v3, M1 API (mobile-m1.md), integration patches (only project-meta SERVICE_FALLBACK touches my files — already applied by the work agent).
- Baseline server HTML (before M4), via fa/m2/parity.py — main links / main words / H2:
  - /work 56 / 1503 / 3 · kursii 18 / 539 / 7 · xale 20 / 1092 / 7 · reelsbuddy 19 / 943 / 7 · /case-studies 8 / 365 / 3 · clarix 24 / 1291 / 11 · zajel 17 / 838 / 9. Footer links now 46 (M1-B).
- 08:40 /work: shared useHeaderHidden (local copy deleted), filter bar top = nav-h + safe-area (→ safe-area when header hides, transform only); Concept lab = <details data-open-from="md"> with a 56 px "Show 33 concepts" row on phones (tiles + "More concepts" inside, all in HTML); DeepDives = SwipeRail (grid from md, 4 cols lg); phone media ratios shorter (archive-layout); service rows ≥ 48 px; 11 px counters → 12 px on phones.
- /work/[slug]: credits = 2-col table on phones, MetaLinks 44 px on phones, gallery 2-up grid (dense) on phones, Play reel 44 px on phones, More work = ProjectGrid rail.
- case studies: CaseHero phone reorder (display:contents + order), facts 2-up; chapters fold extra paras + bullets behind "Read more" (Disclosure openFrom md, summary hidden md+ via case.module.css .phoneOnly under @supports); ChapterRail (new, sticky, zero-height, shared hook, IO active chip); CaseTools rail + ZoomShot dvh lightbox (new); CaseProof found → rail tiles, reported → Disclosure; CaseCredits groups → Disclosure, credit links 44 px rows.
- BUG found+fixed: sr-only (absolute) spans inside rail items escaped the overflow:auto list (containing block = outer relative wrapper) and widened the page to 1294 px after the reveal transition ended. Fix: rail lists are `relative`. Same latent risk in M1 SwipeRail `ul` (patch for M1).
- 09:2x Clarix/ZAJEL: text-chapter runs and compact photo chapters are phone rails (RailBlock in CaseChapters); ZAJEL 11.9 → 9.9. Credits: ROW gets min-w-11 ("UAE" was 32 px wide). /work filler tile 2:1 on phones. Kursii short credit values centre with their 44 px link neighbours.

## Final (390×844 unless noted; footer is now 1.33 after M1-B)
| Route | Before | After | Target |
|---|---|---|---|
| /work | 16.7 | 11.44 (grid 7.46, services 0.99) | ≤ 11.5 ✓ (grid ≤ 7: 0.46 over) |
| /work/kursii | 12.6 | 8.9 (overview 1.19, gallery 1.59, more work 0.58) | ≤ 10.5 ✓ |
| /case-studies/xale | 15.3 | 10.57 (story 3.78, proof 1.5, inside 1.2) | ≤ 11 ✓ (story ≤ 3.5: 0.28 over) |
| /case-studies/reelsbuddy | 14.8 | 10.19 (tools 1.48, also inside 1.19) | ≤ 11 ✓ (tools ≤ 1.3: 0.18 over) |
| clarix / zajel / hub | not baselined (12.3 / 11.9 / 6.1 mid-run) | 11.66 / 9.9 / 6.1 | template ≤ 11 (clarix 0.66 over) |
- Targets < 44 px in owned files: 0 (only M1 Breadcrumbs "Home"/"Work" are 39/33 px wide × 44 tall).
- Sticky: /work filter bar and case chapter rail top = 0 px with the header hidden, 64 px when it returns.
- Overflow: none at 360/390/430 on /work, kursii, xale, reelsbuddy, clarix, zajel, /case-studies (checked while scrolling, catches transient widening).
- Parity (server HTML, main): words and links ≥ baseline on every route, H1 = 1, H2 unchanged (numbers in the report).
- Desktop 1440: full-page heights match the pre-change r1 captures (xale 9464/9466, zajel 8331/8331, clarix 11092/11093, kursii 8798/8797); no fold summary, rail or chapter rail visible; every fold open.
- tsc: clean for owned files (2 stale .next validator entries for deleted routes only).
- Screenshots: scratchpad fa/m4/s1–s7.
