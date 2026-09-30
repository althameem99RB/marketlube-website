# AI videos — real films (key: ai-videos-real)

## 2026-09-29
- Downloads stable at 09:12 (15 MP4s, 713 MB). Names mapped from the Drive folder HTML (driveId → original file name).
- Probed with a Swift AVFoundation tool (scratchpad/aiv/bin/probe): 9 × 1080×1920 (9:16), 3 × 1920×1080 (16:9), 3 × 1080×1440 (3:4 — new format added to the type).
- avconvert presets were far too heavy (960x540 preset = 6.3 MB for 12 s), so previews use a custom AVAssetReader→AVAssetWriter encoder (scratchpad/aiv/bin/preview): H.264 High, video only, ≤30 fps (60 fps sources halved), long side 960, 1.0–1.25 Mbps, fast-start. All 15 ≤ 2.4 MB.
- Posters: frame PNG → sharp WebP q80 (9:16 540×960, 3:4 600×800, 16:9 1280×720), 11–95 KB each.
- Dates = each MP4's own mvhd creation time (export date), not invented.
- Copied to public/ai-videos/ (15 .mp4 + 15 .webp).
- 10:11 (after Mac restart): downloads re-fetched and stable (15 files). Re-probed with a new Swift tool (scratchpad/aiv2/probe). Sizes, lengths, fps and creation dates all match the entries. A contact sheet (fresh mid-frame vs site poster) confirms all 15 driveId → id mappings. The lounge-chair film checked at 4 frames: it's a turning set, as the brief says. Its on-screen text reads "SIMLY ICONIC", a typo in the source film.
- Content/UI were already done in the earlier run: 15 real entries with `full` Drive links, and "Watch the full film ↗ 0:32" in each caption (target _blank, rel noopener, sr-only "with sound, opens in a new tab"). No "coming soon" copy renders now.
- Live check at localhost:3111/ai-videos: robots "index, follow", canonical set, 15 VideoObject JSON-LD, 15 drive links, 15 videos preload="none", no horizontal overflow, no console errors. At 1440, hover plays one film at a time. At 390, the film nearest the centre plays. Screenshots: scratchpad/aiv2/{top,grid,grid2,hover}-1440.png, {top,grid,grid2}-390.png.
- tsc (whole project): 0 errors in ai-videos files. The only errors are 2 stale .next/types entries for deleted pages (blog/cover-lab, dev/industry-art), not ours.
- public/ai-videos total: 30 files, 27.2 MB (budget 35 MB).
- Wrote docs/research/ai-videos.md: the per-film table plus notes.
