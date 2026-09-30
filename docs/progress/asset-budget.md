# Asset budget: upload under 72 MB

30 Sep 2026, branch `redesign/midnight`. Vercel Hobby caps a CLI upload at 100 MB; the deploy snapshot (`scripts/agent-tools/deploy-review.sh`) was 92.19 MB at 12:16 and growing. Goal: 72 MB or less with no visible loss where it matters.

## Result

| | Bytes |
|---|---|
| Upload before (12:16) | 92,185,700 |
| Upload after (13:09) | **70,971,237** |
| Saved on the 30 preview videos | 21,271,061 (55.93 MB to 34.66 MB) |
| Saved on images | 131,258 |

Measured with the task's rsync dry run (`Total file size`). Other agents kept adding files during the run (about +190 KB net), so the two totals are not a pure before/after of this work.

Not touched: `public/case-studies/zajel/**` (builder still writing) and `public/work/scroll/**` (slider captures in progress). No code changes were needed: every file was replaced in place, same name, same pixel size, same length and frame rate (one rule-based trim, below). Originals of all 33 files handled are backed up under `scratchpad/asset-originals/public/...` (session scratchpad `44db823f-...`).

## How each video was checked

- Source: the live preview itself (the masters are not on disk for most films), so every candidate is a second-generation encode. Encoder: `scripts/agent-tools/encode-preview.swift` (H.264 High, BT.709, keyframe every 2 s, fast-start, video only), `--long 960`, bitrate ladder 400, 500, 600, 700, 800, 950 kbps, more rungs where needed.
- Compare: `probe-video` frames (AVAssetImageGenerator, zero tolerance) from the original and the candidate at the same timestamps: two view frames placed just before a 2 s keyframe boundary (the weakest point of a GOP) plus six spread through the clip. Luma PSNR and SSIM on all eight; the two view frames side by side at full size, plus a 2x crop of the most detailed square.
- Then the lowest-SSIM frame of the chosen rung, full frame at 1:1, next to the next rung up. Accepted the lowest rung that looked the same at 1:1; one rung higher where text, faces or a big placement needed it (VONA's lead pair, the Aadi offer text, every-long-stand's flag).
- Verified before replacing: same display size, same duration, same fps, `avc1`, no audio track, `moov` before `mdat`. First frames sit on the same frame grid, so the posters still match.

PSNR/SSIM below are candidate vs the live original (8 frames); they guided the choice, the decision was visual. KB = 1,024 bytes.

## Videos

| File (under public/) | Before KB | After KB | Settings | Result | Check |
|---|---|---|---|---|---|
| `ai-videos/a-divine-visit.mp4` | 1868 | 1256 | 720x960, 30 fps, 14.00 s; 700 kbps | accepted (33% smaller) | PSNR 32.57 dB, SSIM 0.9326 (min 0.9249); viewed 5.9 s + 11.9 s; worst frame 7.84 s, also 10.36 s vs 650 kbps (sofa weave softer at 650) |
| `ai-videos/aadi-offer-airlift.mp4` | 1655 | 1090 | 540x960, 30 fps, 11.97 s; 800 kbps | accepted (34% smaller) | PSNR 31.75 dB, SSIM 0.9410 (min 0.9147); viewed 5.9 s + 9.9 s; worst frame 2.87 s (small offer text: 700 softer, 800 same) |
| `ai-videos/blank-to-beautiful.mp4` | 1618 | 730 | 540x960, 30 fps, 12.70 s; 500 kbps | accepted (55% smaller) | PSNR 44.07 dB, SSIM 0.9826 (min 0.9717); viewed 5.9 s + 11.9 s; worst frame 1.02 s (green specks on the houndstooth cushion are in the original) |
| `ai-videos/comfort-with-a-view.mp4` | 1095 | 671 | 720x960, 30 fps, 10.00 s; 500 kbps | accepted (39% smaller) | PSNR 44.88 dB, SSIM 0.9877 (min 0.9783); viewed 3.9 s + 7.9 s; worst frame 0.8 s |
| `ai-videos/diwali-at-home.mp4` | 1997 | 1127 | 960x540, 30 fps, 13.00 s; 700 kbps | accepted (44% smaller) | PSNR 34.75 dB, SSIM 0.9493 (min 0.9308); viewed 5.9 s + 11.9 s; worst frame 3.12 s |
| `ai-videos/escape-to-the-hills.mp4` | 2118 | 1288 | 540x960, 30 fps, 15.00 s; 700 kbps | accepted (39% smaller) | PSNR 35.75 dB, SSIM 0.9445 (min 0.8920); viewed 5.9 s + 13.9 s; worst frame 11.1 s (deer and grass: 600 softer, 700 same) |
| `ai-videos/every-city-has-its-rhythm.mp4` | 2260 | 1315 | 960x540, 30 fps, 15.00 s; 700 kbps | accepted (42% smaller) | PSNR 36.36 dB, SSIM 0.9579 (min 0.9232); viewed 5.9 s + 13.9 s; worst frame 13.9 s (palms: 600 softer at 1:1) |
| `ai-videos/every-long-stand.mp4` | 1164 | 704 | 540x960, 30 fps, 9.40 s; 700 kbps | accepted (40% smaller) | PSNR 37.16 dB, SSIM 0.9811 (min 0.9567); viewed 3.9 s + 7.9 s; worst frame 0.75 s |
| `ai-videos/land-on-luxury.mp4` | 1935 | 892 | 540x960, 30 fps, was 15.33 s; 600 kbps; `--dur 12` | accepted (54% smaller), **trimmed to 0 to 12 s** (rule: over 15 s) | PSNR 42.35 dB, SSIM 0.9820 (min 0.9449); viewed 5.9 s + 9.9 s; worst frame 4.8 s. The cut keeps run, leap, landing and the title; it drops the 2 s Selvi logo card, and loops from the title back to the empty sofa. `length` in ai-videos.ts is the full film, unchanged |
| `ai-videos/lounge-chair-in-the-round.mp4` | 1957 | 710 | 540x960, 30 fps, 14.47 s; 400 kbps | accepted (64% smaller) | PSNR 43.02 dB, SSIM 0.9922 (min 0.9917); viewed 5.9 s + 11.9 s; worst frame 3.47 s |
| `ai-videos/made-for-your-moments.mp4` | 1095 | 835 | 720x960, 30 fps, 8.17 s; 800 kbps | accepted (24% smaller) | PSNR 40.75 dB, SSIM 0.9706 (min 0.9556); viewed 3.9 s + 7.9 s; worst frame 0.65 s |
| `ai-videos/maveli-comes-home.mp4` | 1544 | 803 | 540x960, 30 fps, 12.10 s; 600 kbps | accepted (48% smaller) | PSNR 41.25 dB, SSIM 0.9816 (min 0.9652); viewed 5.9 s + 9.9 s; worst frame 6.78 s |
| `ai-videos/once-she-stitched.mp4` | 2066 | 1121 | 540x960, 25 fps, 15.00 s; 600 kbps | accepted (46% smaller) | PSNR 43.47 dB, SSIM 0.9829 (min 0.9547); viewed 5.9 s + 13.9 s; worst frame 1.2 s (starry sky: 500 lost stars, 600 same) |
| `ai-videos/the-best-bonds.mp4` | 1824 | 988 | 540x960, 30 fps, 14.70 s; 600 kbps | accepted (46% smaller) | PSNR 41.89 dB, SSIM 0.9784 (min 0.9527); viewed 5.9 s + 11.9 s; worst frame 10.88 s (title glow) |
| `ai-videos/time-changes-comfort-remains.mp4` | 2246 | 1316 | 960x540, 30 fps, 15.00 s; 700 kbps | accepted (41% smaller) | PSNR 35.14 dB, SSIM 0.9534 (min 0.9309); viewed 5.9 s + 13.9 s; worst frame 3.6 s (faces: 600 softer at 1:1, 700 same) |
| `case-studies/big-deals/bigdeals-reel-damac-hills-dubai-2025-07-14.mp4` | 1316 | 1316 | 540x960, 30 fps, 7.60 s | **kept** | see "Kept at full size" |
| `case-studies/big-deals/bigdeals-reel-prestige-ocean-pearl-2026-04-11.mp4` | 1643 | 1020 | 540x960, 30 fps, 10.00 s; 800 kbps | accepted (38% smaller) | PSNR 37.42 dB, SSIM 0.9690 (min 0.9615); viewed 3.9 s + 7.9 s; worst frame 7.9 s |
| `case-studies/big-deals/bigdeals-reel-sobha-bellevue-2026-09-22.mp4` | 1231 | 853 | 540x960, 30 fps, 7.10 s; 950 kbps | accepted (31% smaller) | PSNR 34.87 dB, SSIM 0.9648 (min 0.9562); viewed 3.9 s + 5.9 s; worst frame 6.53 s (grass and dupatta: 800 softer, 950 same) |
| `case-studies/bosq/bosq-grey-mesh-chair.mp4` | 2240 | 2240 | 540x960, 30 fps, 13.00 s | **kept** | see "Kept at full size" |
| `case-studies/bosq/bosq-lime-mesh-chair.mp4` | 2200 | 2200 | 540x960, 30 fps, 13.00 s | **kept** | see "Kept at full size" |
| `case-studies/bosq/bosq-red-mesh-chair.mp4` | 2190 | 2190 | 540x960, 30 fps, 13.00 s | **kept** | see "Kept at full size" |
| `case-studies/luxart/luxart-site-reel-bedroom-explainer.mp4` | 2037 | 936 | 540x960, 27.7 fps, 12.63 s; 600 kbps; `--source-timing` | accepted (54% smaller) | PSNR 38.45 dB, SSIM 0.9751 (min 0.9667); viewed 5.9 s + 11.9 s; worst frame 5.9 s |
| `case-studies/luxart/luxart-site-reel-interior-walkthrough.mp4` | 1921 | 913 | 540x960, 28.24 fps, 12.11 s; 600 kbps; `--source-timing` | accepted (52% smaller) | PSNR 39.01 dB, SSIM 0.9738 (min 0.9579); viewed 5.9 s + 9.9 s; worst frame 4.84 s |
| `case-studies/luxart/luxart-site-reel-lounge.mp4` | 1908 | 897 | 540x960, 27.72 fps, 12.11 s; 600 kbps; `--source-timing` | accepted (53% smaller) | PSNR 40.99 dB, SSIM 0.9803 (min 0.9660); viewed 5.9 s + 9.9 s; worst frame 11.14 s (rug: 500 softer, 600 same) |
| `case-studies/vona/vona-meta-ad-admissions-open.mp4` | 2271 | 1100 | 540x960, 25 fps, 14.72 s; 600 kbps | accepted (52% smaller) | PSNR 40.02 dB, SSIM 0.9752 (min 0.9689); viewed 5.9 s + 11.9 s; worst frame 5.89 s (small tile in the strip) |
| `case-studies/vona/vona-meta-ad-ai-integrated-training.mp4` | 1764 | 853 | 540x960, 25 fps, 11.56 s; 600 kbps | accepted (52% smaller) | PSNR 41.62 dB, SSIM 0.9809 (min 0.9763); viewed 5.9 s + 9.9 s; worst frame 10.64 s (small tile) |
| `case-studies/vona/vona-meta-ad-gcc-placements.mp4` | 2297 | 1472 | 540x960, 25 fps, 15.00 s; 800 kbps | accepted (36% smaller) | PSNR 38.14 dB, SSIM 0.9763 (min 0.9703); viewed 5.9 s + 13.9 s; worst frame 5.9 s (lead pair, shown big: face and kurta print softer at 600 and 700, same at 800) |
| `case-studies/vona/vona-meta-ad-mentors-real-projects.mp4` | 1424 | 917 | 540x960, 25 fps, 9.20 s; 800 kbps | accepted (36% smaller) | PSNR 37.83 dB, SSIM 0.9730 (min 0.9664); viewed 3.9 s + 7.9 s; worst frame 0.74 s (small tile) |
| `case-studies/vona/vona-meta-ad-opening-hook.mp4` | 1390 | 797 | 540x960, 25 fps, 9.44 s; 700 kbps | accepted (43% smaller) | PSNR 40.33 dB, SSIM 0.9789 (min 0.9713); viewed 3.9 s + 7.9 s; worst frame 2.27 s (small tile) |
| `case-studies/vona/vona-meta-ad-site-visits-internship.mp4` | 2349 | 1300 | 540x960, 25 fps, 15.00 s; 700 kbps | accepted (45% smaller) | PSNR 41.42 dB, SSIM 0.9825 (min 0.9780); viewed 5.9 s + 13.9 s; worst frame 8.4 s (lead pair: face softer at 600, same at 700) |

Over the 1.2 MB target because they looked softer at or under it: a-divine-visit 1.29 MB, escape-to-the-hills 1.32, every-city-has-its-rhythm 1.35, time-changes-comfort-remains 1.35, VONA gcc-placements 1.51 and site-visits-internship 1.33 (the lead pair, shown big). Dense foliage, crowds, fabric print and faces are what cost the bits.

## Images (over 250 KB, outside the two excluded folders)

Only three files qualified. sharp 0.34.5, WebP, effort 6, same pixel size; replaced only at 25% or more saved.

| File (under public/) | Before KB | After KB | Settings | Result | Check |
|---|---|---|---|---|---|
| `case-studies/big-deals/bigdeals-location-frames.webp` | 261.3 | 261.3 | 2160x1280; tried q78, q75, q72, q70 | **kept** | best was q70 at 15.6% saved, under the 25% rule |
| `case-studies/branding/tagus-global/11-fleet.webp` | 257.6 | 192.8 | 1800x1157; q75 | accepted (25.2% smaller) | PSNR 39.19 dB, SSIM 0.9737; full view plus 1:1 crops of the truck lettering and the stone facade: same |
| `case-studies/branding/tagus-global/05-palette-najd-forest.webp` | 252.2 | 188.9 | 1800x1157; q72 | accepted (25.1% smaller) | PSNR 38.25 dB, SSIM 0.9825; swatch still #083027 (sampled before and after); 1:1 crop of the mud-brick texture: same |

## Kept at full size

- **Bosq, all three chair previews** (6.79 MB). The honeycomb mesh and fabric grain are the product, and they are what a re-encode loses. Second-generation: at 1,100 to 1,250 kbps (only 10 to 20% smaller) the mesh still smooths into flat colour on the turning shots (red 7.3 s, lime 3.1 s, grey 5.9 s). First-generation from the 4K masters on Cloudinary (same cut; the red and lime re-cuts at 1,400 kbps reproduce the live files exactly, only 14 header timestamp bytes differ, so the pipeline matches): red at 1,150 kbps and lime at 1,100 kbps (18 to 21% smaller) are close, but the mesh is still thinner mid-GOP at 1:1. Not worth a visible loss on a product film for about 0.4 MB each.
- **Big Deals DAMAC preview** (1.35 MB). Handheld pan over a flowering hedge: the leaves soften below 1,250 kbps, and 1,250 saves only 10%. Note: nothing in `src/` references this file (the Dubai reel is held back for the founder), so it is upload weight only; its owner can drop it if it stays unused.
- **bigdeals-location-frames.webp**: under the 25% rule (above).

## Tool change

`scripts/agent-tools/encode-preview.swift` has a new `--source-timing` flag (the composition follows the source track's frame times). Use it for variable-rate sources such as the Luxart screen recordings: without it they are resampled to their nominal rate (the Luxart re-encode dropped 12 of 333 frames). Default output is unchanged (a Bosq re-cut without the flag reproduces the live file exactly, apart from header timestamps).

Scratch helpers for a rerun (session scratchpad, `assetopt/`): `cmp.mjs` (frames at the same timestamps, PSNR/SSIM, side-by-side composites), `worst.mjs`, `ladder.sh`, `verify.sh`, `apply.sh`.
