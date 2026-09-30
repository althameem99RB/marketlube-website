# AI videos — source films and classification

Source: the founder's public Drive folder "AI Videos by marketlube" (15 MP4s).
Each film's `full` link in `src/content/ai-videos.ts` is its Drive view link
(`https://drive.google.com/file/d/<driveId>/view`), which opens the whole film
with sound in a new tab.

Last verified 2026-09-29: the originals were downloaded again after the Mac
restart, probed with AVFoundation, and a mid-film frame from each was checked
against the poster on the site. All 15 driveId → entry mappings match.

## How the web files were made

- **Probe:** Swift + AVFoundation (duration, display size after transform,
  fps, the MP4's own creation date).
- **Preview:** `/public/ai-videos/<id>.mp4`. A muted H.264 cut of 8–15 s,
  video only, ≤ 30 fps (60 fps sources halved), long side 960 px, fast-start.
  Encoded with an AVAssetReader → AVAssetWriter tool, because the avconvert
  presets came out 3× too heavy (6.3 MB for 12 s at 960×540). All are ≤ 2.4 MB.
- **Poster:** `/public/ai-videos/<id>.webp`. A frame from the film, sharp
  WebP q80 (9:16 at 540×960, 3:4 at 600×800, 16:9 at 1280×720), 11–95 KB.
- **Date:** each MP4's own creation time (its export date). Used as the
  VideoObject `uploadDate`. Nothing was made up.
- **Client:** named only when the brand is plainly in the film (logo, product
  or on-screen name) and the film is clearly that brand's ad.
- **Total** `public/ai-videos/`: 30 files, 27.2 MB (the budget is 35 MB).

## The 15 films (in display order)

| # | id | Drive id | Source | Length | Format | Category | Client (in film) | Industry | Preview | Poster |
|---|----|----------|--------|--------|--------|----------|------------------|----------|---------|--------|
| 1 | every-city-has-its-rhythm | 1PhVd07KBbSdoXsQ9OsKRcJW_nUd0vemb | 1920×1080, 30 fps | 0:32 | 16:9 | Brand film | ZAJEL | — | 960×540, 15 s, 2.31 MB | 91 KB |
| 2 | a-divine-visit | 1f0CJ3am1pDhrM5CyxhXmj483sFjVZNR6 | 1080×1440, 30 fps | 0:31 | 3:4 | Festive (Ganesh Chaturthi) | Selvi Furniture | Retail & E-commerce | 720×960, 14 s, 1.91 MB | 50 KB |
| 3 | maveli-comes-home | 1wBPh8QQ1S1hjnTMM5DUPjWWKVt5j7QvN | 1080×1920, 30 fps | 0:12 | 9:16 | Festive (Onam) | Selvi Furniture | Retail & E-commerce | 540×960, 12 s, 1.58 MB | 43 KB |
| 4 | aadi-offer-airlift | 1s8lwfsI3xSTOiuMKsq0umc1DMgq4sgeO | 1080×1920, 30 fps | 0:12 | 9:16 | Scroll-stopper (Aadi sale) | Selvi Furniture | Retail & E-commerce | 540×960, 12 s, 1.69 MB | 92 KB |
| 5 | escape-to-the-hills | 1zzIrtl7SAmExEgZ3CAK68plYvM-aHSHW | 1080×1920, 30 fps | 0:39 | 9:16 | Brand film | Ynad Mount Resort | Hotels & Tourism | 540×960, 15 s, 2.17 MB | 40 KB |
| 6 | time-changes-comfort-remains | 1KNN2vdbj403DP9PTsmEviTxwaBqrnpIL | 1920×1080, 30 fps | 0:23 | 16:9 | Brand film | Selvi Furniture | Retail & E-commerce | 960×540, 15 s, 2.30 MB | 83 KB |
| 7 | comfort-with-a-view | 1hWt5AmCPjTHaSw6wKylDjsWeK7oYwkoT | 1080×1440, 30 fps | 0:10 | 3:4 | Product film | Selvi Furniture | Retail & E-commerce | 720×960, 10 s, 1.12 MB | 22 KB |
| 8 | the-best-bonds | 1xw16mON9rKeL0fn6Ji5Jv5Y-s1V8G02m | 1080×1920, 30 fps | 0:15 | 9:16 | Festive (Raksha Bandhan) | Selvi Furniture | Retail & E-commerce | 540×960, 14.7 s, 1.87 MB | 30 KB |
| 9 | every-long-stand | 1pEwSQIETFJrFdfCVguEUco5zbM-iZMV1 | 1080×1920, 60 fps | 0:09 | 9:16 | Scroll-stopper | Selvi Furniture | Retail & E-commerce | 540×960, 9.4 s, 1.19 MB | 36 KB |
| 10 | once-she-stitched | 1JJCbCSGyrqgTOZJdvdS8uBxWCknlKFGF | 1080×1920, 25 fps | 0:34 | 9:16 | Festive (Eid al-Adha) | Tailor on Wheels | Fashion & Textiles | 540×960, 15 s, 2.12 MB | 35 KB |
| 11 | diwali-at-home | 1-7EFPNG4-TIKyqHDmBmexFpaLkYrMME_ | 1920×1080, 30 fps | 0:24 | 16:9 | Festive (Diwali) | Selvi Furniture | Retail & E-commerce | 960×540, 13 s, 2.05 MB | 75 KB |
| 12 | made-for-your-moments | 1labplGYVCrtRMC8F37NdrT5gHEkZs_91 | 1080×1440, 30 fps | 0:08 | 3:4 | Product film | Selvi Furniture | Retail & E-commerce | 720×960, 8.2 s, 1.12 MB | 42 KB |
| 13 | blank-to-beautiful | 1FdLM2atrhgy5FYa4Ptz-sMga2ZNm5kbd | 1080×1920, 30 fps | 0:13 | 9:16 | Product film | Selvi Furniture | Retail & E-commerce | 540×960, 12.7 s, 1.66 MB | 22 KB |
| 14 | land-on-luxury | 1vGjVVqX67aOkW81K1g7btn73Ecq8ZTrK | 1080×1920, 30 fps | 0:15 | 9:16 | Product film | Selvi Furniture | Retail & E-commerce | 540×960, 15.3 s, 1.98 MB | 18 KB |
| 15 | lounge-chair-in-the-round | 1_eEFHnuodTrryOOidn5VQJZo52kpktqi | 1080×1920, 60 fps | 0:14 | 9:16 | Product film | — (no brand in film) | — | 540×960, 14.5 s, 2.00 MB | 11 KB |

Formats: 9 × 9:16, 3 × 3:4 (1080×1440, added as a format), 3 × 16:9.
Export dates run from 2025-06-02 (the Eid film) to 2026-09-22 (the ZAJEL film).

## Notes for the founder

- **lounge-chair-in-the-round:** the film's own on-screen line reads
  "SIMLY ICONIC", which looks like a typo for "Simply iconic". It's baked
  into the source film, so it's worth a re-export if that film matters.
- **Tools:** `tools` is blank on every entry. Add the real tools (e.g.
  "Veo, Premiere Pro") per film and they'll show under the caption.
- **Page:** `/ai-videos` is now indexable (`aiVideosLive` = true). It is in
  sitemap-pages.xml and carries 15 VideoObject JSON-LD blocks.
