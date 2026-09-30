# VONA videos · progress

Job: list, download, probe, review and encode the VONA School of Design video
collection (public Drive folder 1VNdXYS53_GS8jY2L3n3KNWMx7bWjRutW) for the
/case-studies/vona page. Videos only, no src edits.

## 2026-09-30

- Started. Scratch: scratchpad/vona/. No earlier encoder tool survived in
  scratchpad (only aiv2/probe.swift), so the probe and encoder are rewritten
  and kept under scripts/agent-tools/.
- Drive folder "marketlube" lists 24 MP4s (2.44 GB). Only two are VONA:
  "vona script 1.mp4" (1BO0NuaKDM_vQXbbiG6Bx9a9w50_maL4l) and "vona script 4.mp4"
  (1cjTOFa8_T9sZlbE2QGat68nrNtIMYpIx). The other 22 are presenter reels for other
  clients (Diyes, Xale, Heavens, IIAMS, Skillway, Presidency, Almas, Leads, Make My
  Cargo, JB International, Drill Shore, Crescent, an AI institute). Checked from Drive
  thumbnails (brand logo in frame). Not downloaded: the disk had 4.4 GB free and the
  folder is 2.44 GB, and they are not VONA.
- Both VONA reels downloaded (117.7 MB, 80.3 MB), probed and reviewed frame by frame
  (every 1 s, plus a shot-change pass). No phone numbers, no end card, no students,
  both presenters adults. Reel 4 has an on-screen typo ("Gauranteed", 4.5 to 5.6 s):
  kept out of every cut.
- Tools: scripts/agent-tools/probe-video.swift and encode-preview.swift written and
  tested (moov-first, muted, 540x960 at 25 fps).
- Encoding six cuts (8 to 15 s each) in the background.
- Six previews encoded and checked (540x960, 25 fps, no audio track, ftyp/moov/mdat,
  1.42 to 2.41 MB), six WebP posters (27 to 41 KB), copied to
  public/case-studies/vona/vona-meta-ad-*.{mp4,webp}. Total 11.97 MB of the 22 MB
  budget. The site-*.webp and vona-logo-*.webp files there are the vona-site agent's.
- docs/research/vona-videos.md written: source reels, on-screen text timelines,
  screening, the six cuts with sizes and poster frames, captions and alt text,
  wiring notes (no VideoObject for previews), the 22 non-VONA files, open questions.
- Originals stay in scratchpad/vona/orig/ (198 MB) for re-cuts; safe to delete.
- Done.
