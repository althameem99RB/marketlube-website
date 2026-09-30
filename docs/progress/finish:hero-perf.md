# finish:hero-perf — hero work wall performance (continuation)

Owner files: src/components/home/WorkWall.tsx, src/components/home/wall/**, src/content/wall.ts

## State inherited (predecessor, committed in 789051f)
- Drift = 2 WAAPI sine loops on wrapper layers (compositor); pan + scroll parallax = one plane transform
- Lens: quantised writes, on-stage tiles only, promote/demote will-change; rAF sleeps when settled, 1s glide tick
- Dim = veil opacity; reels = WallReel on the site-wide useVideoSlot budget (<=2), posters = lazy <img> srcset
- Reel management stripped from WallStage; touch path to debug

## Log
- [done] Touch path verified working at 390 (drift anims running, spotlight every 2.8s, parallax/copy/fade on scroll, reels on budget). The AFTER-v1 "dead touch" numbers came from the old stage reel code, gone now.
- [done] Layer census found 55 layers pinned forever by entrance animations with fill `both` (40 faces + hero copy). `.face` now fills `backwards`; hero-word/hero-fade overridden to backwards inside the wall section (styles.hero). Patch for globals.css proposed in report.
- [done] Rule 7: static-hover veil 0.15s, shuffle button 200ms, hover label 0.25s/0.2s, hovered tile veil lerp rate 16 (~190ms) incl. the tile just left.
- next: layer census again, bench once, 1440 + 390 screenshots, tsc.
- [done] Removed `backface-visibility: hidden` on lenses (promoted all 23 off-stage lenses). Tile slot translate3d → 2D translate (per-tile 3D transform nodes blocked layer merging): phone 145 → 32 layers, desktop 295 → ~196.
- Tested + rejected (noise-level gain, would alter pixels): dropping the 3px face radius (mask layers) / the rim hairline (overlap layers).
- [done] BUG: reel play/pause flapping (~20 swaps/s at idle, touch + desktop): flush-with-clip video's IO ratio jittered 1 ↔ 0.9999998 while drifting, InViewVideo re-ranked every frame. Fix: `.reel` overscans 0.5px (clipped by face). Root-cause patch for InViewVideo (quantised score) in report.
- [done] Screens: scratchpad r1/finish-hero-perf/home-1440.png, home-390.png (look unchanged). tsc clean for owned files.
- Final bench (dev server, 3s windows): desktop idle 169ms task / pointer-moving 901ms (p95 16.8ms, 0 jank) / scrolling 1285ms per 4.3s / offscreen 69ms, 0 writes / hidden 0 playing. Phone idle 65ms (was 1334ms BEFORE, 205ms before flapping fix) / scrolling 374ms / offscreen 50ms.
- Layers: desktop 295 → ~196, phone 145 → 32.
- Open for lead: globals.css hero-word/hero-fade fill `both` → `backwards` (site-wide), optional InViewVideo rank quantisation, GSAP ticker always-on main frames.
