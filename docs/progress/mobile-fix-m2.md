# fix-m2 · Home QA-gate fixes (2026-09-29)

- ~13:00 (first run) VideoPair (Reels · AI films tabs below md), wall faceSizes ×0.67 on phones, process transitions lg-only + tracker asleep below lg + phone `content-visibility`. Notes also in mobile-m2.md.
- 14:10 re-verify (dev, 390×844 DPR 3, Android UA):
  - Home 12,915 px = **15.30 screens** (was 16.25). Video block 0.94 (Reels tab) / 1.02 (AI tab), was 0.87 + 0.90. 360: 15.52 (was 17.72).
  - Tabs 177×44; one video plays at a time (reels or AI, never both); no overflow; 0 console errors. 1440 unchanged: tablist hidden, both sections stacked (893 + 572 px).
  - Images before first scroll: **815 KB at DPR 3** (was 1,419), 601 KB at DPR 2 (was 793). Wall = 509 KB for 40 tiles; w_384 files for ~129 px tiles (≈3× effective, no visible loss).
  - Eager: unchanged. All 40 tiles load before the first scroll either way (17 in view, 23 off to the sides; Chrome's lazy-load margin covers the whole wall), so a tighter eager set saves 0 KB.
  - Jank (CPU 4×, touch; the second, clean run): whole page 1% of frames > 33 ms, 0 long tasks > 100 ms. Process rail **0% / 0 long tasks** (was 16% / 89 ms). Hero 15% (2 of 13 frames at scroll start, max 68 ms). The first run at load avg 10 was noisy everywhere (20–44%).
  - Parity (server HTML): PASS. Words 2,799, 74 unique main links, footer links 40, H1 1, H2 13, 6 details. Both panels are in the HTML. "studio" appears only in two photo alt texts.
  - Applied fix-m1a patch: ProofStory rail `<ul>` gets `relative`. No change in layout at 390 or 1440.
  - tsc: 0 errors in src (only the 2 stale .next/types/validator.ts errors).
- Open: 15.30 → 14.5 still needs a founder call (ProcessStory lg-only −1.14, or trim Stats 1.17→1.0, FAQ 1.09→1.0, Industries 1.16→1.1 ≈ −0.32 → ~14.98, or a budget change).
