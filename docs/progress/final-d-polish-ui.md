# final-d polish-ui (items 2, 3, 5 of the gates' remaining issues)

Owner: polish-ui. Files: ShowreelScene.tsx, work/_components/WorkExplorer.tsx, work/_components/Reel.tsx,
content/case-studies.ts (Clarix CTA headline only), cards/IndustryCard.tsx, blog/ShareLinks.tsx.

## Log
- 22:30 before-shots (dev :3111) at 1440 + 390 → scratchpad/pu-out/before-*.png; Construction-tile contrast baseline
  (pw/pu-contrast.js): home xl tile heading worst-case white-on-bg 3.55:1 (p95 4.88), everything else ≥ 7.9.
- ShareLinks: SocialIcon now from "@/components/ui/SocialIcon" (Icon.tsx only re-exports it); hover 200 ms → duration-hover (150 ms, rule 7).
- Clarix CTA: "Want customers to find you when they search?" (nbsp binds the last two words). Before: "search?" alone on line 5 at 1440.
- ShowreelScene: hand-rolled lime 6 px link → <Button variant="lime" size="lg" arrow className="h-12 w-fit shrink-0 px-6"> (same pill as the WorkWall hero CTAs); Link/ArrowRight imports dropped.
- WorkExplorer: empty state "Start a project" → <Button variant="lime" arrow>, "Clear filters" → <Button variant="ghost">; MoreButton ("More concepts"/"Load more", also 4 px) → ghost pill. FillerTile (a tile, not a button) keeps its 4 px.
- Reel (ReelPlayer play/pause): white 4 px → <Button variant="white" size="sm"> pill, h-11 on touch / h-9 from md, icon + label in an inner flex span (Button wraps children in a span; lucide svgs are display:block).
- IndustryCard: `picture.light` now read: denser + taller scrim (0.96/0.9/0.74/0.32/0.12 at 0/38/60/82/100 %) for light pictures; normal tiles unchanged.
- Clarix nbsp is written as an explicit ` ` escape (the first edit left an invisible literal U+00A0).

## Verification (dev :3111, pw/pu-shots.js + pw/pu-contrast.js, shots in scratchpad/pu-out/{before,after}-*.png)
- Home showreel CTA: 999px pill, lime → white on hover, 150 ms colour / 220 ms arrow, 48 px tall (1440 + 390).
- /work empty state (?type=apps&industry=jewellery): ghost "Clear filters" + lime "Start a project" pills, 48 px, 150 ms.
  "More concepts" ghost pill (hover → white fill, ink type) at 1440 + 390.
- Reel play button (/work/skymark-reels): white pill, 44 px on 390, 36 px at 1440, hover → lime 150 ms.
- /case-studies/clarix CTA: 3 lines at 1440 and 390, "they search?" together (was 5 lines at 1440 with "search?" alone).
- Construction tile, worst-case white-on-picture contrast under the heading: home xl 3.55:1 → 10.2:1 (p95 4.9 → 12.1);
  all other widths/pages ≥ 12:1 now. 390 /industries is the mini card (caption below the picture), unchanged.
- Blog share links (/blog/digital-marketing-cost-kerala): icons render (16 px), 44 px round, hover 150 ms.
- tsc --noEmit: no errors in owned files (only the 2 stale .next/types/validator.ts entries, gates item 5).
