# M5 · About, contact, blog — mobile pass (2026-09-29)

Owner files: `src/app/about/**`, `src/app/contact/**`, `src/app/blog/**`, `src/components/blog/**`.
Phone changes sit behind `max-sm:` / `sm:` (or `pointer-coarse:`); desktop ≥ 1024 unchanged.

## Baseline (dev, 390×844, before)
| Route | docH | screens | footer | main only |
|---|---|---|---|---|
| /about | 14,655 | 17.36 | 2.76 | 14.6 |
| /contact | 7,742 | 9.17 | 2.76 | 6.4 |
| /blog | 8,679 | 10.28 | 2.76 | 7.5 |
| article (cost-kerala) | 22,298 | 26.4 | 2.76 | — |

"Footer-independent" = main-only screens + a 1.4-screen footer (M1-B's target).
Budgets for main: about ≤ 9.6 (8,100 px), contact ≤ 6.1 (5,148 px), blog ≤ 6.1.

## Log
- 09:xx about: Rule aside compact on phones; WorkStrip 176 px on phones (square word tiles); Story tail + photo fold under "Read the full story" (Disclosure more, openFrom sm, row hidden from sm where ::details-content works — `about/_components/fold.ts`); Values tighter rows; Timeline → phone swipe rail (SwipeRailControls progress) with a static hairline, scrub only 640–1023 / ≥1024; Crew → SwipeRail (grid from sm, slots by position); HowWeWork steps → native fold-out rows on phones (data-open-from="sm"), "Start with a call" a 44 px row on phones; Head office: 2-col address/hours, square photo beside the clock, markets tile full width, market links ≥ 44 both ways on touch.
- contact: tighter phone rhythm (gaps, 2:1 office photo, compact rows, NextSteps slab), form p-5/gaps on phones, inputs 16 px on phones (+ global coarse rule), enterKeyHint next/next/next/done with Enter walking the fields on touch (no half-sent briefs), service chips px-3.5 on phones.
- blog: PostFeed/PostGrid phone rows (PHONE_ROW on the card link; same DOM), first story stays a card; topic tabs ≥ 44 wide on touch.
- article: MobileToc rows ≥ 44; ArticleToc rows 44 on coarse pointers; category link 44 on touch; heading "#" anchors hidden on pointer-coarse (still in HTML); tables: sticky first column below lg (8 rem on phones) + right-edge fade (new client leaf `components/blog/TableScroll.tsx`).
- Patch applied: deleted `contact/_components/StudioStatus.tsx` (nothing imports it; about already uses OfficeStatus via places/LiveClock).
- contact follow-up: service chips are a 2-column checklist on phones (rounded tiles, long names wrap); textarea 144 px on phones. Form block 2,118 → 1,854 px.
- blog/article crumbs: `-mx-2 px-2` on crumb links (hit area ≥ 44 wide, text doesn't move); topic tabs `pointer-coarse:min-w-11`.

## Result (dev, 390×844 unless noted; footer now M1-B's 1.33 screens)
| Route | before | now | main only | + 1.4 footer | 360 | 430 |
|---|---|---|---|---|---|---|
| /about (≤ 11) | 17.36 | **9.83** | 8.50 | 9.90 | 10.78 | 8.72 |
| /contact (≤ 7.5) | 9.17 | **7.16** | 5.84 | 7.24 | 8.18* | 6.58* |
| /blog (≤ 7.5) | 10.28 | **6.58** | 5.25 | 6.65 | 7.19 | 5.89 |
| article | 26.4 | 24.1 | — | — | 27.5 | 20.7 |
*measured before the chip grid (−164 px).

Sections at 390 — about: hero 1.66 (PageHero, M1) · story 1.05 · principles 1.07 · history 0.62 · crafts 1.22 · steps 0.76 · office 1.20 · CTA 0.93. Contact: hero+form 3.95 (form block 2.20) · next steps 0.87 · markets 1.01. Blog: Latest 2.80 (plan §6 ≤ 3.5). Article: Keep reading 0.78.

Checks: no horizontal overflow at 360/390/430; H1 = 1; inputs 16 px (6 fields); WhatsApp button on /contact never shown across 15 scroll stops (/about control: 12 of 20); article TOC rows 44–61 px, heading anchors 18 in HTML / 0 displayed on touch, category link 44, crumbs ≥ 44 wide, table first cell sticky (128 px), edge fade on at start and mid-scroll, off at the end; small taps left: "Home" 39×44 (M1 Breadcrumbs), marquee pause 32×32 (M1 Marquee).
Parity (server HTML, same counter on baseline + now): main words about 1,176→1,182 · contact 435→435 · blog 546→546 · article 2,972→2,972; main links 23/15/28/77 unchanged; H2 6/3/3/12 unchanged; about `<details>` 0→6.
tsc: clean for owned files (2 stale `.next/types/validator.ts` entries for deleted routes).
Screenshots: scratchpad `fa/m5/` — about-390, about-1440, contact-390, contact-form-390, blog-390, article-table-390.

## fix-m5 (QA gate follow-up, 2026-09-29 afternoon)
- 768 "video playing offscreen" on /about: traced — it is the Crew "Video" craft tile (kursiiReelLime, same asset as a WorkStrip tile), not WorkStrip. It pauses ≤ 62 ms after leaving the screen (IO callback + one rAF in InViewVideo); the audit's 140 ms probe catches it mid-transition under load (1 of 2 runs here). WorkStrip horizontal slot at 768: 0 of 60 samples with a playing video outside the strip (plays only ≥ 0.5 visible, pauses on exit).
- /about hero (phones < 768): summary clamps to 2 lines + one "Read more" row (native details, zero JS, `about/_components/hero.module.css`, `:has()`-gated) that also opens the rule card's supporting line; actions on one row (px-5, px-4 < 375). 390: 1,400 → 1,081 px (1.66 → 1.28).
- /blog Latest: phone fold after the lead card + 8 rows ("More articles N" Disclosure, openFrom md, row hidden from md); compact phone rows (88 px cover, py-4, 17 px titles) for PostFeed + PostGrid; section spacing tighter below sm.
- Verify pass (2026-09-29, re-run): the hero buttons were still wrapping to two rows at 360 because `max-[374px]:px-4` sorts before `max-sm:px-5` in the CSS and lost. Changed to `max-[374px]:px-4!`. Both buttons now sit on one row at 360 (157 + 150 + 12 gap ≤ 326), and the hero at 360 is 1,138 → 1,074 px.
- Re-measured (dev): /about hero 390×844 1,081 px = **1.28** (≤ 1.3) · 360 1,074 px (≤ 1,100 px budget) · 430 1.17 · 768 1.49 / 1440 1.48 (desktop unchanged: no clamp, no "Read more", rule line shown). /blog Latest 390 **1.96** (≤ 2.0; lead card + 8 rows, then "More articles 3" 56 px row) · 360×780 2.18 (1,700 px) · 430 1.81; 768/1440 fold open, row hidden. /blog 5.75 screens at 390. No overflow at 360/390/430/768/1440; H1 = 1.
- 768 /about video probe at 140 ms per stop across the whole page: at most 1 playing, **0 off-screen**, no page errors.
- Server HTML: /blog has 13 unique post links (the featured post + 12, all in the HTML) and 1 H1; /about keeps the full summary and the rule's supporting line.
- tsc: no errors in owned files (only the 2 known stale `.next/types/validator.ts` entries). Screenshots are in `fa/fix-m5/`.
