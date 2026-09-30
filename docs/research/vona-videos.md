# VONA School of Design · video research

For `/case-studies/vona`. Researched 30 Sep 2026 from the public Drive folder the
founder shared (`1VNdXYS53_GS8jY2L3n3KNWMx7bWjRutW`). Videos only: the site crawl
and screenshots live in `docs/research/vona.md` (vona-site agent).

## What the folder holds

The folder is titled "marketlube" and holds **24 MP4s (2.44 GB)**. It is our general
presenter-reel library, not a VONA-only folder. **Two files are VONA:**
`vona script 1.mp4` and `vona script 4.mp4`. Both carry the VONA School of Design
logo in every frame. The other 22 are presenter reels for other clients (table at the
end). They were checked from Drive's own thumbnails, where each client's logo is in
frame, and were not downloaded: the Mac had 4.4 GB of disk free and none of them is
VONA.

The names say "script 1" and "script 4", so scripts 2 and 3 may exist somewhere else.
They are not in this folder (see open questions).

## How the web files were made

- **Download:** `drive.usercontent.google.com/download?id=<id>&export=download&confirm=t`,
  originals kept in `scratchpad/vona/orig/` (not committed).
- **Probe:** `scripts/agent-tools/probe-video.swift` (AVFoundation: display size after
  rotation, fps, codec, bitrate, audio, the MP4's own creation date; also grabs frames).
- **Review:** frames every 1 s from both reels, plus a shot-change pass (luma difference
  between consecutive frames) to find clean in and out points. Every cut starts on the
  first clean frame of a shot and ends before a white flash transition.
- **Preview:** `scripts/agent-tools/encode-preview.swift` (AVAssetReader to AVAssetWriter).
  H.264 High, video only (muted), 540×960, 25 fps (source rate, under the 30 fps cap),
  target 1,250 kbit/s, keyframe every 2 s, BT.709, fast-start (checked: `ftyp`, `moov`,
  then `mdat`). All six are 9.2 to 15 s and 1.42 to 2.41 MB.
- **Poster:** a full-resolution frame (1080×1920) from the source, resized with sharp
  (lanczos3) to 540×960, WebP q80, 27 to 41 KB. Each poster is a frame where the
  on-screen line is fully drawn and the presenter's eyes are open.
- **Total** for my files in `public/case-studies/vona/`: 12 files, **11.97 MB** (budget
  22 MB). The `site-*.webp` and `vona-logo-*.webp` files in that folder belong to the
  vona-site agent and are not counted here.

## The two VONA reels (sources)

| Drive id | File name | Length | Format | Source | Audio | Export date (file metadata) | What it is | Used |
|---|---|---|---|---|---|---|---|---|
| `1BO0NuaKDM_vQXbbiG6Bx9a9w50_maL4l` | vona script 1.mp4 | 0:56 (55.84 s) | 9:16 | 1080×1920, 25 fps, H.264 16.5 Mbit/s, 117.7 MB | AAC stereo (spoken, not transcribed) | 2026-07-31 10:43 UTC | Presenter-led Meta ad creative. One presenter (adult woman, grey knit top) talks to camera across five set-ups: standing in an office, a VONA logo reveal, at a desk against a blue wall, at a desk against a cyan wall, on a sofa, then standing under pendant lights. Bold keyword captions carry the offer. No end card, no contact details. | Yes, four cuts |
| `1cjTOFa8_T9sZlbE2QGat68nrNtIMYpIx` | vona script 4.mp4 | 0:38 (37.64 s) | 9:16 | 1080×1920, 25 fps, H.264 16.7 Mbit/s, 80.3 MB | AAC stereo (spoken, not transcribed) | 2026-08-17 13:06 UTC | Presenter-led Meta ad creative, same script family with a different presenter (adult woman, blue printed kurta, white scarf): standing in an office, a close-up with location logos, at a desk, standing under pendant lights, standing against a navy wall. Keyword captions. Ends on about 0.3 s of black. No end card, no contact details. | Yes, two cuts (0 to 5.8 s left out: two typos) |

Drive's "created" dates match the export dates (31 Jul and 17 Aug 2026). They are the
dates the files were exported, not proof of when the ads ran, so they should not be
published as sprint dates unless the founder confirms.

### On-screen text, second by second

**Script 1** (times are approximate, from 1 s frame sampling):

| Time | Shot | On-screen text |
|---|---|---|
| 0 to 7.8 s | Standing, office, blur-in at the start | "12 Months" · "3 Months Internship" · "₹1 Lakh Salary" · "GCC" · "Learning Park" with the HiLite and WTC Kozhikode Learning Park logos and "HiLite World Trade Center" |
| 8.2 to 9.5 s | Logo reveal | VONA School of Design logo |
| 9.5 to 20.5 s | Desk, blue wall | "Interior" · "Architecture Designing" · "Admissions open" · "Practical Oriented Learning" · "Better exposure" |
| 20.5 to 24.2 s | Desk, closer | "10th Plustwo Degree" |
| 24.6 to 36.2 s | Desk, cyan wall | "AI-Integrated Practical Hands-on Training" · "Top experts" |
| 36.5 to 51.7 s | Sofa | "Live Site Visits" · "Real-Time Practical Project Experience" · "Best campus life" · "3 Months Guaranteed Live Internship" · "High salary" |
| 51.7 to 55.8 s | Standing, pendant lights | none |

**Script 4:**

| Time | Shot | On-screen text |
|---|---|---|
| 0 to 5.8 s | Standing, office | "12 Months" · "Field knowldge" (sic) · "3 Months" · "Gauranteed / Guaranteed Live Internship" (sic) |
| 5.8 to 12.2 s | Standing, office | "GCC" · "1 Lakh Monthly salary" |
| 12.2 to 13.8 s | Close-up | HiLite and WTC Kozhikode Learning Park logos, "HiLite World Trade Center" |
| 13.8 to 23.1 s | Desk | "Learning Park" · "AI-Integrated Practical Training" · "Interior" · "Architecture" |
| 23.4 to 32.7 s | Standing, pendant lights | "Industry Top Mentors" · "Live Site Visits" · "Real Projects" · "Good Campus Life" · "Amenities" |
| 33.0 to 37.6 s | Standing, navy wall | none (last 0.3 s black) |

A fact the copy can use, checked in the frames: **"GCC" is on screen inside the first
7 seconds of both ads** (script 1 at about 5.5 s, script 4 at about 6 s).

## Screening (privacy and accuracy)

- **Phone numbers, emails, addresses:** none on screen in either reel (checked every
  1 s, plus the final frames). No end card.
- **Minors:** none. Each reel has one presenter, both adults. No students or crowds.
- **Names:** no one is named on screen. The presenters are not named anywhere in our
  material and should not be named or described as VONA students or staff.
- **Typos (script 4, 0 to 5.8 s):** "Field knowldge" and "Gauranteed". Both are kept
  out of every cut. If the full reel is ever embedded, they will show.
- **Claims that belong to VONA's ads, not to us:** "₹1 Lakh Salary", "1 Lakh Monthly
  salary", "High salary", "3 Months Guaranteed Live Internship". Quote them as the
  ad's lines if at all. They are not verified outcomes and must not be restated as
  facts in Marketlube's own copy.
- **Location:** the HiLite and "WTC Kozhikode Learning Park" logos are graphic overlays.
  They say where VONA is, not where the ads were shot. Don't caption the backgrounds as
  VONA's campus unless the founder confirms.

## The six previews (all in `public/case-studies/vona/`)

Ranked by how well each serves the story in the brief (GCC placements, confidence for
a new brand, practical training).

| # | Preview | Source · in to out | Length | Size | Poster (source time) | Poster size | On-screen lines in the cut | Suggested use |
|---|---|---|---|---|---|---|---|---|
| 1 | `vona-meta-ad-gcc-placements.mp4` | Script 4 · 5.80 to 20.80 s | 15.0 s | 2.35 MB | `vona-meta-ad-gcc-placements.webp` (7.0 s, "GCC") | 35 KB | GCC · 1 Lakh Monthly salary · HiLite World Trade Center logos · Learning Park · AI-Integrated Practical Training · Interior · Architecture | Lead video: the GCC placement offer the brief describes |
| 2 | `vona-meta-ad-site-visits-internship.mp4` | Script 1 · 36.60 to 51.60 s | 15.0 s | 2.41 MB | `vona-meta-ad-site-visits-internship.webp` (47.5 s, "3 Months Guaranteed Live Internship") | 27 KB | Live Site Visits · Real-Time Practical Project Experience · Best campus life · 3 Months Guaranteed Live Internship · High salary | Second lead: practical training and the internship, the confidence story |
| 3 | `vona-meta-ad-opening-hook.mp4` | Script 1 · 0.00 to 9.44 s | 9.4 s | 1.42 MB | `vona-meta-ad-opening-hook.webp` (7.6 s, Learning Park + HiLite/WTC logos) | 35 KB | 12 Months · 3 Months Internship · ₹1 Lakh Salary · GCC · Learning Park · HiLite World Trade Center · VONA logo | "How the ad opens": the first 9 seconds, blur-in included |
| 4 | `vona-meta-ad-admissions-open.mp4` | Script 1 · 9.48 to 24.20 s | 14.7 s | 2.33 MB | `vona-meta-ad-admissions-open.webp` (14.3 s, "Admissions open") | 29 KB | Interior · Architecture Designing · Admissions open · Practical Oriented Learning · Better exposure · 10th Plustwo Degree | The call to act and who can join (10th, Plus Two, degree) |
| 5 | `vona-meta-ad-mentors-real-projects.mp4` | Script 4 · 23.48 to 32.68 s | 9.2 s | 1.46 MB | `vona-meta-ad-mentors-real-projects.webp` (28.5 s, "Real Projects") | 41 KB | Industry Top Mentors · Live Site Visits · Real Projects · Good Campus Life · Amenities | Next to the founders-with-their-own-firms story |
| 6 | `vona-meta-ad-ai-integrated-training.mp4` | Script 1 · 24.60 to 36.16 s | 11.6 s | 1.81 MB | `vona-meta-ad-ai-integrated-training.webp` (28.6 s, "AI-Integrated Practical Hands-on Training") | 29 KB | AI-Integrated Practical Hands-on Training · Top experts | Optional; the AI line also appears in #1 |

All: 540×960 (9:16), 25 fps, H.264, no audio track, moov first. Posters: 540×960 WebP q80.
Totals: previews 11.77 MB, posters 0.20 MB, together **11.97 MB**.

Layout idea: #1 and #2 as the two big 9:16 tiles ("the two ads"), then #3 to #6 as a
four-up "beat by beat" strip (2 × 2 on phones). If the page wants fewer, #1 to #3 tell
the whole story.

### Captions and alt text (no em dashes, ready to paste)

| Preview | Caption | Alt text |
|---|---|---|
| gcc-placements | Meta ad, script 4. GCC placements are on screen within the first 7 seconds. | Presenter in a blue printed kurta and white scarf, with the word GCC in large white type above her, in a VONA School of Design Meta ad. |
| site-visits-internship | Meta ad, script 1. Site visits, real projects and a three-month live internship. | Presenter seated on a grey sofa, with the words 3 Months Guaranteed Live Internship on screen, in a VONA School of Design Meta ad. |
| opening-hook | Meta ad, script 1. The first nine seconds: course length, internship, GCC, location. | Presenter in a grey knit top in an office, with the HiLite and WTC Kozhikode logos and the words Learning Park on screen, in a VONA School of Design Meta ad. |
| admissions-open | Meta ad, script 1. Admissions open, for students after 10th, Plus Two or a degree. | Presenter at a desk against a blue wall, raising a hand beside the words Admissions open, in a VONA School of Design Meta ad. |
| mentors-real-projects | Meta ad, script 4. Mentors from industry, live site visits and real projects. | Presenter in a blue printed kurta and white scarf under pendant lights, with the words Real Projects on screen, in a VONA School of Design Meta ad. |
| ai-integrated-training | Meta ad, script 1. AI-integrated, hands-on training. | Presenter at a desk against a cyan wall, smiling beside the words AI-Integrated Practical Hands-on Training, in a VONA School of Design Meta ad. |

"Mentors from industry" paraphrases the ad's "Industry Top Mentors"; keep it tied to
the ad, not to a claim about who teaches.

### Wiring notes for the page builder

- Reuse the /ai-videos pattern (`src/components/ai-videos/AiVideoTile.tsx` and
  `AiVideoPlayer.tsx`): poster first through `next/image`, `<video muted playsInline
  loop preload="none">`, play only in view, poster only under
  `prefers-reduced-motion` and Save-Data, a real play/pause button for touch and
  keyboard. Nothing here should be the LCP element.
- These are 15-second muted cuts, so **no `VideoObject`** for them (SEO-PRACTICES §3:
  VideoObject only for full films a user can watch on the page; see B5 and G8 in
  SEO-BUILD-STATUS).
- Intrinsic size for every tile: `width={540} height={960}`.

## The other 22 files in the folder (not VONA, not used)

Brand read from the logo in Drive's thumbnail. Presenter first names in the original
file names are replaced with "[presenter]" here; the Drive id is the key.

| Drive id | File name | Drive size | Drive created | Brand in frame | Used |
|---|---|---|---|---|---|
| `1IMZNB8iFEjAjZRRBCpeLycYrF_aG4MSc` | DYIES [presenter] ad filim.mp4 | 130.4 MB | 2026-08-15 | DiYES International School | No, not VONA (could suit /case-studies/diyes) |
| `1qJznv81hhxxuBA333OVFRjIfNBHmU4xO` | Diyes [presenter].mp4 | 110.8 MB | 2026-09-07 | DiYES International School | No, not VONA (could suit /case-studies/diyes) |
| `1uYAz_G1kIKZt7BbEuafv5vYSIQizv144` | Dyies part 1 podcast.mp4 | 306.4 MB | 2026-08-12 | DiYES International School (podcast set-up) | No, not VONA (could suit /case-studies/diyes) |
| `1SIvHKUL_sDsextWAwriRObK3UDgyosfR` | Heavens [presenter] 3.mp4 | 84.3 MB | 2026-09-23 | Heavens | No, not VONA |
| `1xf3vWJhexAvQZb2-qAK91JAIZ_QuUdsY` | IIAMS script 8.mp4 | 96.3 MB | 2026-08-04 | IIAMS | No, not VONA |
| `1mOK7OqicVMgTn4pcTx3R-VdpooUb9stf` | Skillway script 3.mp4 | 60.5 MB | 2026-07-08 | Skillway | No, not VONA |
| `1dLkK0a_RgAbt2umHj6PNdK7gRkpJSypu` | [presenter] presiddency script 14.mp4 | 81.7 MB | 2026-06-19 | Presidency Career Point | No, not VONA |
| `19hYgs33O2EOagXC6T2EpDNA9uq4yKyvh` | ai institute script 2.mp4 | 101.2 MB | 2026-08-20 | DAiD / "Ai" institute logos | No, not VONA |
| `1SIoWeyRaW0LXsifO0OeBQOKuGgLIkTC7` | almas script 2.mp4 | 91.3 MB | 2026-07-25 | Almas BVoc | No, not VONA |
| `1BeyEBUBNJUHvK4ypIOzr1mecZVCsZmd9` | almas script 3.mp4 | 95.7 MB | 2026-07-22 | Almas BVoc | No, not VONA |
| `1Uv7cMg6woe_EGTyU2OfNOpLuIFa9GgPC` | [presenter] 3 final.mp4 | 87.6 MB | 2026-02-28 | Drill Shore Academy | No, not VONA |
| `1z5KSbzjbV3f9gdp-PrPt0chUaOyrpzrd` | cresent [presenter].mp4 | 78.8 MB | 2026-07-02 | Crescent | No, not VONA |
| `1-dQ0oZl6P-4z5cXZysdpWs0G0Yn90dp0` | heavens ashtami home living space.mp4 | 127.8 MB | 2026-07-24 | Heavens | No, not VONA |
| `1e18s7s8f7GUf5e1115wdc_kCF1PXB3XH` | iiams script 2.mp4 | 86.6 MB | 2026-07-27 | IIAMS | No, not VONA |
| `1rHxpT8Yhxgp430Ls73qemn0g2aN8E85q` | jb international [presenter].mp4 | 101.7 MB | 2026-05-27 | JB International Academy | No, not VONA |
| `1M-4mZssUG-1U3I3u8gQOl7VZnZSg_Bqr` | leads script 12.mp4 | 80.8 MB | 2026-09-26 | LEADS | No, not VONA |
| `14YNsXsrooSCFHtdJ2Fa-53D6pW3VtJ5j` | leads [presenter] networking.mp4 | 82.2 MB | 2026-07-06 | LEADS | No, not VONA |
| `1LnGZ4gRpt7Sy6CTOvHfUyHmPb-dvxDAl` | make my cargo script 2.mp4 | 88.2 MB | 2026-07-11 | Make My Cargo | No, not VONA |
| `1XMylRsXmB-TohlEhNB4KsJ0WtjwxI_IB` | make my cargo script 3.mp4 | 85.1 MB | 2026-07-18 | Make My Cargo | No, not VONA |
| `17iCkMpcZL2LQdvy_JunA2i-yZpqhZN1V` | presidency script 2.mp4 | 70.7 MB | 2026-08-08 | JIB and Presidency Career Point | No, not VONA |
| `1k7HO2-EjWIJTXRqx2v7qZMXwssOW1fVH` | [presenter] drillshore final.mp4 | 90.3 MB | 2026-02-27 | Drill Shore Academy | No, not VONA |
| `1V8fuE4vlvsob4WW8-zcrcWPK_zAgTeK4` | xale [presenter] final.mp4 | 101.5 MB | 2026-06-06 | Xale | No, not VONA (could suit /case-studies/xale) |

## Open questions for the founder

1. Were there more VONA creatives (scripts 2 and 3, statics, carousels)? Only scripts
   1 and 4 are in this folder.
2. Which creative performed best (cost per lead, admissions)? Until then the page
   shouldn't say which one "won".
3. Who produced the reels: Marketlube in house, or with Reelsbuddy presenters? How
   should the page credit it?
4. Do the presenters' releases allow us to show them in our own portfolio?
5. Is VONA happy for us to quote its ad lines ("₹1 Lakh Salary", "3 Months
   Guaranteed Live Internship") on our page?
6. Where were the reels shot? (Needed before any caption calls it VONA's campus.)
