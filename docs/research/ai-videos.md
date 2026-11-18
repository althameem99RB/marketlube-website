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

## The whole films for the film viewer (3 Oct 2026)

The founder: clients opening the portfolio link could not watch the films
with sound (the previews are silent cuts and `full` opened Drive). Every
film now plays whole, with sound, on the site: a tile opens its copy in the
site-wide film viewer (src/components/film/FilmViewer.tsx).

- **Source:** the Drive originals again (all 15 still public), downloaded
  with `drive.usercontent.google.com/download?id=<id>&export=download&confirm=t`
  (kept out of git). All 15 carry an AAC stereo track with real sound
  (mean volume -11.8 to -27 dB).
- **Encode:** `/public/ai-videos/full/<id>.mp4`, the entry's `film`:

      ffmpeg -i <original>.mp4 -vf "scale=<1280:720 | 720:-2>:flags=lanczos[,fps=30]" \
        -c:v libx264 -preset slow -crf 25 -maxrate 2000k -bufsize 4000k \
        -profile:v high -level 4.0 -pix_fmt yuv420p -g <2 s> -keyint_min <2 s> -sc_threshold 0 \
        -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
        -c:a aac_at -b:a 128k -ac 2 -ar 48000 -movflags +faststart -map_metadata -1 <id>.mp4

  720 px on the short side (16:9 1280 × 720, 9:16 720 × 1280, 3:4 720 × 960:
  FILM_SIZE in ai-videos.ts), 60 fps sources halved to 30, a keyframe every
  2 s (quick scrubbing), fast-start (`moov` before `mdat`, checked).
  0.6 to 7.8 MB each, 50 MB for the 15. Nothing loads them before a tile is
  pressed.

## Films the viewer must not play whole (privacy, 3 Oct 2026)

The viewer also plays our Cloudinary films whole (src/components/film/film-items.ts,
MEDIA_FILMS), where the pages only ever showed their first 10 to 12 s as muted
loops. Every one of those whole films was checked frame by frame (1 fps) for
children: the Skymark reels, the conclave film, the village story, the
streetwear and tea-hills reels and the Proteinuts film show adults only (the
Bosq and Evergreen films are 3D renders with nobody in them).

- **reelFestival ("Chenda drummers and celebrations", v1738043327/v-9_pyh67y) is
  off the viewer.** The whole 99 s film shows children's faces unblurred (a
  toddler at 18.8 to 19.6 s, a boy at 52.5 s) and ends on Klaan Fitness's card
  with two phone numbers. Its first 12 s, the cut the pages show as a muted
  loop, also show a small girl at the Klaan Fitness flag (3.6 to 4.1 s: from
  behind, then in profile), so the short cut stays out of the viewer too. Its
  links fall away by themselves (no Watch pill on the /work cover, no film link
  in the /services/video-production cell, the home showreel's Festival tab has
  no "Watch with sound"). **Later task:** an edit of the whole film with every
  child blurred (and the founder's word that it is our work for Klaan
  Fitness); then add it back with one line in MEDIA_FILMS (`cut: 12` shows only
  an opening, named "12-second cut"). The pages' own first-12-s loop shows the
  same girl at 3.6 to 4.1 s: a decision for the founder (blur, or start the loop
  later).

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

## 10 Nov 2026: Tagus Global's fourth film and Selvi Furniture's modern Deepavali film

Founder: "post the tagus and selvi videos on our website". Both made by our team on Higgsfield (projects
~/marketlube-video/tagus-car and ~/marketlube-video/selvi-deepavali-modern; finals in docs/editing reference image and
videos/edited/). Each shows in a campaign row above the grid, so the grid's curated rows are unchanged.

| id | Title | Format | Length | Date (export) | Campaign | Preview cut | Poster frame |
|----|-------|--------|--------|---------------|----------|-------------|--------------|
| your-vehicles-journey-made-easier | Your vehicle's journey, made easier | 9:16 | 41 s | 2026-11-07 | tagus | 20.0 to 32.0 s | 27.4 s (truck in the desert, "Saudi Arabia → GCC") |
| room-for-everyone | Room for everyone | 9:16 | 45 s | 2026-11-07 | selvi-deepavali | 25.55 to 37.55 s | 27.9 s (the full room, fireworks) |

- Encoded with ffmpeg (no Drive original: the finals are ours). Preview: 540 x 960, 12 s, muted, CRF 26 capped at
  1.6 Mbit/s, fast-start (1.4 MB and 0.8 MB). Film: the recipe above, 720 x 1280, keyframe every 2 s at 24 fps
  (8.9 MB and 5.6 MB). Poster: WebP q80, 540 x 960 (72 KB and 37 KB).
- The traditional Selvi cut ("Thalai Deepavali") is not shown: the client turned it down for this modern film.
- Campaign rows: a height cap (24rem) keeps a one-film row tile sized; from 768 to 1023 px a campaign wraps like the
  grid, because four films in one row left 110 px 9:16 tiles whose captions overflowed.

## 12 Nov 2026: Tagus Global's fifth film, "From Saudi Arabia, to the world"

Founder: "make new video for tagus. once done, both should be added on our website" (the client selected the "Saudi Arabia
to the World" storyboard; the GCC film "Your vehicle's journey, made easier" has been live since 10 Nov). Project
~/marketlube-video/tagus-world; final in docs/editing reference image and videos/edited/.

| id | Format | Length | Date (export) | Campaign | Preview cut | Poster frame |
|----|--------|--------|---------------|----------|-------------|--------------|
| from-saudi-arabia-to-the-world | 9:16 | 43 s | 2026-11-12 | tagus | 24.3 to 36.3 s (port, container, crane, ship, globe, London) | 30.9 s (the globe, "SAUDI ARABIA → THE WORLD") |

Same recipe as 10 Nov: preview 540 x 960, 12 s, muted (0.9 MB); film 720 x 1280 (5.8 MB); poster WebP q80 (19 KB). The
Tagus row now holds five films, so campaign rows wrap like the grid from 768 to 1279 px (five in one row left about
125 px 9:16 tiles at 1024); from 1280 they share one row (159 px tiles, captions fit).

## 16 Nov 2026: motion videos on /videos

Founder: "can you also publish these video to our all video page, and in which sortable under motion videos." Marketlube's
own four ads from 16 Nov (motion graphics animated in code: type, colour blocks and our sites' screens; no footage, not
AI-generated) are in `src/content/motion-videos.ts` (category `motion`, flag `motion: true`: no "AI-made" label in the
viewer). They show on /videos only, as a third gallery ("Motion videos", heading id `videos-motion`), and the pill row
(VideoPages.tsx) gains a "Motion videos" pill that opens /videos at that gallery. /videos stays noindex with no VideoObjects.

| id | Title | Length | Source project |
|----|-------|--------|----------------|
| get-your-website-done | Get your website done | 17.4 s | ~/marketlube-video/ml-website-reel |
| website-on-page-one | Need a website on page one? | 9.6 s | ~/marketlube-video/ml-question-reels (google) |
| website-ai-notices | Want a website AI notices? | 9.7 s | ~/marketlube-video/ml-question-reels (ai) |
| page-one-or-ai | Page one, or noticed by AI? | 9.85 s | ~/marketlube-video/ml-question-reels (both) |

- Film: the recipe above, 720 x 1280, 60 fps halved to 30, keyframe every 2 s (0.5 to 3.2 MB). Preview: 540 x 960, muted,
  the first 12 s or the whole film when shorter, CRF 26 capped at 1.6 Mbit/s (0.2 to 1.4 MB). Poster: frame 0 (the hook),
  WebP q80 via Pillow (this ffmpeg has no libwebp), 12 to 33 KB.

## 17 Nov 2026: the latest cut of nine client edits on /video-edits

Founder: "publish all latest version video our website", then "except for drillshore, which is having more edits, also dont delete
work files, until i say so". Poratta's funding call is held back too: its compliance question (a public ad for money with a proposed
return) is still unanswered. Sources: the latest file of each film in docs/editing reference image and videos/edited/; encoded by
~/marketlube-video/publish-1117/publish.py. Local work files are kept (no trashing this time).

| id | Source file | Length | Date (export) | Preview cut | Poster frame |
|----|-------------|--------|---------------|-------------|--------------|
| iod-graphic-design-portfolio | IOD - Script 8 Portfolio - Kasaragod - final | 53 s | 2026-11-17 | 0 to 12 s (black-and-white hook into colour) | 17 s ("Strong Portfolio") |
| am-car-rentals-nri-self-drive | AM Car Rentals - NRI Vacation Self Drive - edited | 63 s | 2026-11-17 | 0 to 12 s | 33 s (the car collection) |
| ats-solar-pm-surya-ghar | ATS Technologies - Solar offer - edited v2 (the main, her spoken figure muted) | 46 s | 2026-11-16 | 7 to 19 s | 17 s (₹78,000) |
| aaryavikshana-hr-services | Aaryavikshana - HR Management Services - edited v2 | 71 s | 2026-11-16 | 27 to 39 s | 37 s (the services stack) |
| bexfolio-online-batch | Bexfolio - Online batch - edited v2 | 59 s | 2026-11-16 | 0 to 12 s | 33 s ("ONLINE") |
| sts-safari-travel-tours | STS Safari - Travel and Tours - edited v2 (with subtitles) | 52 s | 2026-11-14 | 13.3 to 25.3 s | 27.9 s (Best B2B & B2C Rates) |
| actionclub-voice-note | ActionClub - Voice Note - edited v2 | 53 s | 2026-11-14 | 27 to 39 s | 45 s ("Skilled Workers") |
| career-guru-guidance-session | Career Guru - Career Guidance Session - edited v2 | 53 s | 2026-11-14 | 17 to 29 s | 21 s (27 years, 1 million) |
| hdfc-life-saksham | HDFC Life - Saksham Opportunity - edited v2 | 54 s | 2026-11-14 | 7 to 19 s | 45 s (recruiting in Kochi) |

Same recipe as 14 Nov: film 720 x 1280 (6.3 to 11.0 MB), preview 540 x 960, 12 s, muted (0.6 to 1.7 MB), poster WebP q80
(25 to 57 KB). IOD's Kanhangad version and STS's clean version stay off the site (same films). The HDFC Life brief keeps the client
brief's wording: incentives for eligible performers, nothing promised.

**Live 17 Nov 2026 23:21 IST** (deploy ae30219, tree of ba65694): all 27 files md5-match marketlube.in; /video-edits and /videos list all nine titles; Vercel took about 8 minutes.

## 18 Nov 2026: three iGads reels on /video-edits, and iGads on the home client strip

Founder: "post these video to marketlube, saying brands we worked with iGads, since igads is a great brand". Sources: `new work/igads -
Niha V1/V2/V3.mp4` (1080 x 1920, 30 fps, exported 18 Nov); encoded by ~/marketlube-video/publish-1118/publish.py (the 17 Nov recipe).
Work files kept.

| id | Source file | Length | Language | Preview cut | Poster frame |
|----|-------------|--------|----------|-------------|--------------|
| igads-visit-before-your-next-iphone | igads - Niha V3 | 59 s | English | 0 to 12 s | 2 s ("Don't buy your next iPhone before visiting iGads!") |
| igads-iphone-offer-malayalam | igads - Niha V2 | 53 s | Malayalam | 0 to 12 s | 10 s ("Up to 20% discount") |
| igads-iphone-18-unboxing | igads - Niha V1 | 34 s | English | 0 to 12 s | 4.5 s (the iGads bag) |

Briefs say only what the films say or show: up to 20% off the iPhone Duo and iPhone 18 Pro series, MacBooks, Apple Watches, AirPods,
Bajaj EMI options, stores in Calicut, Kochi, Trivandrum, Bangalore and Mangalore (V3's voice and end card). "Brands we worked with":
iGads joins `clients` in src/content/company.ts (second, after Kursii), so its mark runs in the home page's "Trusted by" strip and links
to /video-edits ("iGads: reels we edited"). The logo (public/clients/igads.png, 392 x 90, white on transparent) is the mark and wordmark
from V3's own end card, set side by side as on the store wall.

**Live 18 Nov 2026 (deploy 7f8f9a9, tree of 69742b4):** all 10 files (3 films, 3 previews, 3 posters, the logo) md5-match marketlube.in;
/, /video-edits and /videos carry iGads; the home strip's mark reads "iGads: reels we edited". Vercel took about 8 minutes.
