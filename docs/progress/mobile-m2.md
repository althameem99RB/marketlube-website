# M2 · Home — progress (2026-09-29)

- page.tsx: ProofStory/AiVideosTeaser wiring verified (applied by r2:wiring). ProcessStory restored after StatsPresence (founder-approved §11 Q2 "swipe rail for the five process steps"; the wiring agent had dropped it). EcommerceStrip merged into ProofStory (last group: "Stores we've built" + 3 store tiles) → 13 sections. Comments rewritten, no "studio".
- ServicesBento: `<Segmented from="md">` Grow · Brand · Build on phones; "All 14 services" link after the bands (phones). md+ unchanged.
- ProcessStory: chapters in a `SwipeRail` below lg (counter, progress); lg+ scroll story unchanged; reveal limited to lg.
- ProofStory: one list — 6-col grid md+, one swipe rail on phones (house, clients, stores).
- HomeIntro: 2×2 facts on phones, tight spacing, 28 px manifesto on phones.
- Stats 5:4 tiles on phones; Industries square rail cards; Insights 72 px thumb rows; FAQ WhatsApp compact row; WorkRail 58 px peek + arrows fine-pointer only; marquee wordmark sub-lines 8.5 → 11 px.
- First audit after the first pass: 16.63 screens at 390 (footer 1.36, M1-B landed).

## Second pass (08:30–08:50)
- EcommerceStrip merged into ProofStory (6-col grid md+: house 3+3, clients 3+3, "Stores we've built" rule + "See the stores", stores 2+2+2; phones: one rail of 7 cards with the progress bar). `EcommerceStrip.tsx` is no longer on the home and is kept in the repo unused.
- LatestInsights on phones: all three posts are 72 px thumb rows. The lead post keeps its description.
- Process frames are 16:9 at every width (≥ 640 was already 16:9). H2 is 36 px on phones.
- Industries: 5:4 rail cards on phones; the quote is 18 px on phones.
- WallReel on phones: the reel mounts on the first scroll, tap or key, or 5 s after load. Result: 0 KB of video before the first scroll (it was 723). The poster attribute reuses the tile img's currentSrc, so there is no extra download.
- Intro facts: 1.75fr/1fr columns with 14 px values, so every fact row is 64 px.

## Final (dev, audit script, home only)
| | 360 | 390 | 430 |
|---|---|---|---|
| screens | 16.7* | 15.29 | 14.08 |
| overflow | none | none | none |
| taps < 44 | 0 | 0 | 0 |
| text < 11 px | 0 | 0 | 0 |
*The 360 run came before the last intro squeeze.

Sections at 390: hero 1.00 · intro 1.29 · services 1.41 (Grow tab) · showreel 1.05 · reels 0.87 · work 0.77 · proof 1.02 · stats 1.17 · process 1.14 · industries 1.16 · insights 1.00 · FAQ 1.20 · CTA 0.89 · footer 1.33.

Before the first scroll: images 820 KB and video 0 KB. At most 1 video plays and 0 play offscreen.

Parity (server HTML): H1 = 1; 12 H2s, all 11 baseline H2s present; 67 unique main links (baseline 61); 14/14 service links; 12/12 industry links; 6/6 FAQ questions; 2,398 words with letters (baseline 2,168 on the same counter).

Over budget: the home is 15.29 screens against ≤ 14.5. The process (1.14) was restored as approved in §11 Q2. ProofStory (1.02) arrived after the plan. Removing `<ProcessStory />` from page.tsx gives about 14.2, and parity still passes (about 2,149 words).

## fix-m2 (QA gate fixes, 2026-09-29 ~13:00)
- Reels + AI films: new `home/VideoPair.tsx` wraps `<ReelsStrip tabbed />` + `<AiVideosTeaser tabbed />` in `<Segmented from="md">` "Reels · AI films" (phones: one bg-2 block, tabs at top; md+ two sections as before). page.tsx renders `<VideoPair />` (no teaser → reels alone, no tabs).
- Wall: `faceSizes` phone clause × 0.67 (row 94 instead of 140). Images before first scroll at 390: DPR 3 1,421 → 815 KB; DPR 2 793 → 601 KB. Eager set unchanged (see report: lazy tiles in the hero load anyway).
- Process: reveal/focus transitions declared only at lg; tracker sleeps below lg (matchMedia, wakes on resize); phones: section `content-visibility: auto; contain-intrinsic-size: auto 960px`.
