# home-rest — progress (v3 "natural, not AI")

Owner files: src/components/home/{ShowreelScene,WorkRail,RailScroller,StatsPresence,ReelsStrip,DriftRow,LatestInsights,HomeFaq,StackScrub}.tsx, format.ts, extra/* (not MarqueeLights/marquee.module.css/clients.ts)

## Plan
1. StatsPresence → flat colour stat blocks (huge ink numbers) checkerboarded with Calicut/Dubai photos + live local time; markets as a plain typographic index. Drop glowing map/comets/chips.
2. LatestInsights → editorial list, heading without "studio", BlogCover (already flat word-tile + photo), no ↗ circles/glow dots/chip clutter.
3. HomeFaq → heading + solid green WhatsApp block (real contact), no fake chat mock, no "studio".
4. ReelsStrip → plain 9:16 frames (no fake IG chrome/heart loops/glow), coral word tile as the header, one video at a time.
5. ShowreelScene → no gradient text/radial glow/HUD/"01/03"; plain text film tabs; lime link block; copy without "studio".
6. WorkRail/RailScroller → no ambient glow, no ↗ circles/"01"/chips/glass; big images, small radius, captions; lime "All work" end tile.

## Log
- [done] StatsPresence rewritten (colour stat tiles + Calicut/Dubai photo tiles w/ LocalTime + markets index). extra/Clocks.tsx → `LocalTime`.
- [done] LatestInsights rewritten ("Field notes. No fluff.", lead post left, rows right, BlogCover slug-based).
- [done] HomeFaq: green WhatsApp block, no chat mock; "HiLITE Business Park, Calicut" link.
- [done] ReelsStrip: plain 9:16 frames + coral "reels"/sun "shorts" word tiles; ReelsPlayer pauses on document.hidden.
- [done] ShowreelScene: no gradient/glow/HUD/numbering; lime link block; text tabs; ReelStack plays only ≥50% visible + tab visible.
- [done] WorkRail/RailScroller: no ambient glow/scale-dim/counter/↗/chips; 4:3 images, captions, lime "all work" end tile.
- Deleted dead files: extra/stats.module.css, gulfMap.ts, chat.module.css, reels.module.css.
- next: verify screenshots 1440+390, grep copy, tsc once.
- [r2 verify] 1440 shots OK (A: showreel/reels/rail, B: stats/insights/faq in scratchpad r1/home-rest). Heights: reels .99vh, stats 1.11vh, insights 1.04vh, faq .78vh; no console errors, no overflow.
- [r2 fix] StatsPresence "Since 2022we've" lost its space in SSR (JSX text w/ entity) → "Since {founded}, we've". LatestInsights kicker wrapped "10 / min read" → nowrap segments. Showreel meta lg:pb-16→pb-24 (clear of WhatsApp FAB).
- next: 390 shots, tsc, report (page.tsx stale comments patch).
- [r2 fix] 390: kicker nowrap made a 484px overflow → kicker is now 2 flex pieces (topic | date · read time), rows drop read time. Stats tiles aspect-square on phones (stats 1250→1120px). FAQ hours keep "9:30 am – 6:30 pm IST" together.
- next: overflow recheck 390, tsc, report.
- [r2 done] 390 overflow clean (scrollWidth 390 whole page), no console errors 1440/390, tsc clean for owned files. Heights 1440: reels .99vh, stats 1.11, insights 1.04, faq .78 (showreel/rail pinned, desktop only). 390: stats 1.33, insights 1.42, faq 1.32 (stacked content).
- Report patch for src/app/page.tsx stale section comments ("same studio", "route map", "ambient light").
