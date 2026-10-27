# Media recovery (Cloudinary is gone)

On 17 Oct 2026 the Cloudinary account behind marketlube.in (cloud `dihhxzfq3`) was found disabled, and the founder confirmed it is gone. Every image and reel the site loaded from it failed. The originals still have to come from whoever holds them.

**Where things stand (27 Oct 2026):** no slot in use draws a colour block any more. The founder's decision (27 Oct 2026): "for missing video images in the website, generate some images from higgsfield, and paste as video thumbnails. for crm, accounting, etc images we lost, do so", with generated images in every slot, including client covers, and no label. So:

- **Recovered originals (20 slots).** Copies made before the cloud went turned up on this Mac and in the repo: Hiline's two mockups; Kursii's hero, Skymark's laptop mockup and four Tea Today and Proteinuts frames, which the blog covers had copied from the uploads (`public/blog/covers`); the Branch Accounts dashboard (a download cached on 10 Oct); three Instagram profile mockups at full size and Shine On's at 600 px (crop-audit scratch files of 7 and 8 Oct); three Skymark reel frames cut from the case study's own `reel-frames.webp`; Bosq's three films rest on the case study's own frames of them. Five of these are small (Tea Today's sketch-to-final, blade sign and takeaway boxes and Proteinuts' pineapple tub at 660 to 808 px wide, Shine On at 600 px): sharp in tiles, a little soft at full width.
- **Generated stand-ins (54 slots, plus `proteinMobileAlt`, a byte duplicate as before).** Every other picture in use is a generated image of the same subject (Higgsfield: Nano Banana Pro for photographs, GPT Image 2.5 for screens), made on 27 Oct 2026: the client's category, product and device, with no client logo, no invented packaging artwork, no children and no readable fake figures. Screens carry generic labels (the Branch Accounts name only where the slot is that product). Their alt text describes the stand-in, not the lost original. The prompts and the raw files are in `~/marketlube-video/site-media` (scripts/jobs.py and retries.py, gen/, gen/manifest.tsv).
- **The 15 lost films in use** keep their places as films (the reels strip, their crafts and captions) through `filmStill()` in `src/content/media.ts`: the item stays `kind: "video"` with `still: true`, its `path` is the poster, and `hasFilm()` is false, so nothing offers to play it (no loop, no film viewer, no watch link, no VideoObject, no video sitemap entry). Bosq's muted previews still play on its case study.
- **Still blocks (10 keys no page uses):** `kursiiLogoSheet`, `kursiiLockups`, `kursiiColor`, `kursiiWebChair`, `kursiiHighway` (a test fixture's key), `kursiiLogoWhite`, `teaLogoSquare`, `brandingKV`, `woodux` and `reelFamily`. They keep their old Cloudinary paths and draw as flat colour blocks (`src/lib/gone-media.ts`) if anything ever uses them.

Small 400 px copies of 36 lost pictures and 13 reels' first frames also survive in a crop-audit scratch backup on this Mac (`~/.claude/projects/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratch-backup-2026-10-08/work-audit/src-cache`). They are too small to serve but show what each original looked like, for matching files when they come back.

**When an original comes back:** put the file in `/public` (under the client's folder in `public/work` or `public/case-studies`) and point its `media.ts` entry at it with `local()`, with the original's alt text (the tables below keep the old descriptions), then run `node scripts/agent-tools/mat-colors.mjs` and `node --experimental-strip-types scripts/agent-tools/nav-preview-colors.mjs`, and check its keep box in `src/content/media-fit.ts`. A recovered film goes in as a `vid()` entry with a `/public` path once the players take a local film and its poster (`cldVideo`, `cldFilm` and `cldPoster` in media.ts already hand a local film's path through; a poster field would be the next step).

**What we still want from the designers:** the originals below marked "Generated stand-in", above all the videos `v-1.mp4` to `v-17.mp4` (with sound) and the square brand mockups `1-01.png` to `1-29.png`. The files were uploaded on 28 Jan 2025 for the old marketlube.in and still carry these names:

- `1-01.png` to `1-29.png`: square brand mockups (Moto Craze 01 to 06, Kursii 07 to 12, Proteinuts 13 to 18, Tea Today 19 to 24, Evergreen 25 to 29)
- `kursii1.png` to `kursii9.png` and `tea1.png` to `tea8.png`: the landscape identity sheets
- `v-1.mp4` to `v-17.mp4`: the reels and films (the originals with sound, not screen recordings)
- `2a.png`, `2-012.png`, `2-032.png`, `blazeemco.png`, `defzen.png`, `shine.png`, `willmount.png`, `kuruva.png`, `evergreen.png`: social grids and profiles
- `moto.jpg`, `protienNutMob.jpg`, `protienNutTab.jpg`, `skymarkLap.jpg`, `skymarkMob.jpg`, `accoundings2.jpg`, `perphomance.png`, `Branding_Designing_2.png`, `VideoProduction_2.png`, `vdo5.png`

Fidal's Kursii brand book on Drive ("Kursii - Brand book New Option.pdf") may hold the Kursii frames, and the Drive folder "Marketlube Video Portfolio" may hold some of the reels. Put everything into one folder, in any order and under any name; we match each file to its slot by eye.

Paths below are under `public/`. "Generated stand-in" means a generated image of the same subject, made 27 Oct 2026.

## Kursii (brand identity)

| # | Original file | What the original shows | Shape | Status (27 Oct 2026) |
|---|---|---|---|---|
| 1 | `kursii1.png` | Kursii logo lit on a dark stage beside a designer chair | landscape | Recovered original (the blog cover's copy, 1920 px): `work/kursii/kursii-logo-stage-chair.webp` |
| 2 | `kursii2.png` | Kursii wordmark and R-monogram construction sheet | landscape | Not used, optional (still a block) |
| 3 | `kursii3.png` | Kursii R-monogram shown in outline and solid form | landscape | Generated stand-in: `work/kursii/kursii-cantilever-chairs-black-white.webp` |
| 4 | `kursii4.png` | Kursii R-monogram on a phone screen and showroom signage, brand identity mockup | portrait | Generated stand-in: `work/kursii/kursii-showroom-dusk.webp` |
| 5 | `kursii5.png` | Kursii logo lockups on light and dark backgrounds | landscape | Not used, optional (still a block) |
| 6 | `kursii6.png` | Kursii colour palette and business-card system | landscape | Not used, optional (still a block) |
| 7 | `kursii7.png` | Kursii 'All about seatings' billboard beside an office chair | landscape | Generated stand-in: `work/kursii/kursii-office-chair-gallery-wall.webp` |
| 8 | `kursii8.png` | Kursii R-monogram repeat pattern in black and white | landscape | Generated stand-in: `work/kursii/kursii-chair-grid-pattern.webp` |
| 9 | `kursii9.png` | Kursii branded delivery truck and stationery set | landscape | Generated stand-in: `work/kursii/kursii-delivery-van.webp` |
| 10 | `1-09.png` | Kursii logo on a dining-room feature wall | square | Generated stand-in: `work/kursii/kursii-dining-room.webp` |
| 11 | `1-10.png` | Kursii identity mockup: the logo over a dining scene on a laptop, resting on an executive chair | square | Not used, optional (still a block) |
| 12 | `1-11.png` | Kursii 'All about seatings' highway billboard | square | Not used, optional (still a block) |
| 13 | `1-12.png` | Kursii stationery on a timber-slat backdrop | square | Generated stand-in: `work/kursii/kursii-stationery-timber-slats.webp` |
| 14 | `1-07.png` | Kursii black wordmark on white | square | Not used, optional (still a block) |
| 15 | `1-08.png` | Kursii white wordmark under a spotlight | square | Generated stand-in: `work/kursii/kursii-white-chair-stage.webp` |

## Tea Today (brand identity, GCC)

| # | Original file | What the original shows | Shape | Status (27 Oct 2026) |
|---|---|---|---|---|
| 1 | `tea1.png` | Tea Today flame-drop logo glowing beside a cup of tea | landscape | Generated stand-in: `work/tea-today/tea-today-karak-tea.webp` |
| 2 | `tea2.png` | Tea Today white logo on brand orange | landscape | Generated stand-in: `work/tea-today/tea-today-cup-orange-wall.webp` |
| 3 | `tea3.png` | Tea Today orange logo on dark background | landscape | Generated stand-in: `work/tea-today/tea-today-orange-teapot.webp` |
| 4 | `tea4.png` | Tea Today Arabic wordmark on brand orange | landscape | Generated stand-in: `work/tea-today/tea-today-tea-tray-orange.webp` |
| 5 | `tea5.png` | Tea Today logo exploration and pack sketches | landscape | Generated stand-in: `work/tea-today/tea-today-teapot-sketches.webp` |
| 6 | `tea6.png` | Tea Today branded paper snack bag | landscape | Generated stand-in: `work/tea-today/tea-today-snack-bag.webp` |
| 7 | `tea7.png` | Tea Today orange takeaway boxes and burger packaging | landscape | Recovered original (the blog cover's copy, 808 px): `work/tea-today/tea-today-takeaway-boxes.webp` |
| 8 | `tea8.png` | Tea Today patterned food wrapping paper | landscape | Generated stand-in: `work/tea-today/tea-today-burger-wrap.webp` |
| 9 | `1-19.png` | Tea Today logo in white on orange | square | Not used, optional (still a block) |
| 10 | `1-20.png` | Tea Today logo development from sketch to final | square | Recovered original (the blog cover's copy, 660 px): `work/tea-today/tea-today-logo-sketch-to-final.webp` |
| 11 | `1-21.png` | Tea Today round blade sign on a café facade | square | Recovered original (the blog cover's copy, 660 px): `work/tea-today/tea-today-blade-sign.webp` |
| 12 | `1-23.png` | Tea Today takeaway burger boxes | square | Generated stand-in: `work/tea-today/tea-today-burger-boxes.webp` |
| 13 | `1-24.png` | Tea Today delivery scooter and flame-drop pattern | square | Generated stand-in: `work/tea-today/tea-today-delivery-scooter.webp` |
| 14 | `1-22.png` | Tea Today orange takeaway cup floating on orange | square | Generated stand-in: `work/tea-today/tea-today-takeaway-cup.webp` |

## Moto Craze (brand identity)

| # | Original file | What the original shows | Shape | Status (27 Oct 2026) |
|---|---|---|---|---|
| 1 | `1-01.png` | Moto Craze winged logo on navy | square | Generated stand-in: `work/moto-craze/moto-craze-helmet-navy.webp` |
| 2 | `1-02.png` | Moto Craze staff ID cards with yellow lanyards | square | Generated stand-in: `work/moto-craze/moto-craze-id-cards.webp` |
| 3 | `1-03.png` | Moto Craze 3D logo signage on a building facade | square | Generated stand-in: `work/moto-craze/moto-craze-showroom-dusk.webp` |
| 4 | `1-04.png` | Moto Craze black and yellow hoodies | square | Generated stand-in: `work/moto-craze/moto-craze-hoodies.webp` |
| 5 | `1-05.png` | Moto Craze yellow and black cap | square | Generated stand-in: `work/moto-craze/moto-craze-cap.webp` |
| 6 | `1-06.png` | Moto Craze yellow team polo shirts | square | Generated stand-in: `work/moto-craze/moto-craze-polo-shirts.webp` |
| 7 | `moto.jpg` | Moto Craze website on a tablet in a dark studio | square | Generated stand-in: `work/moto-craze/moto-craze-website-tablet.webp` |

## Proteinuts (brand, packaging, e-commerce)

| # | Original file | What the original shows | Shape | Status (27 Oct 2026) |
|---|---|---|---|---|
| 1 | `1-13.png` | Proteinuts green logotype on mint | square | Generated stand-in: `work/proteinuts/proteinuts-peanuts-spoon.webp` |
| 2 | `1-14.png` | Proteinuts pineapple crunchy peanut butter tub in a splash | square | Recovered original (the blog cover's copy, 660 px): `work/proteinuts/proteinuts-pineapple-crunchy.webp` |
| 3 | `1-15.png` | Proteinuts dark chocolate peanut butter tub with peanuts | square | Generated stand-in: `work/proteinuts/proteinuts-dark-chocolate.webp` |
| 4 | `1-16.png` | Proteinuts peanut butter tub surrounded by floating peanuts | square | Generated stand-in: `work/proteinuts/proteinuts-jar-peanuts.webp` |
| 5 | `1-17.png` | Proteinuts branded green delivery truck | square | Generated stand-in: `work/proteinuts/proteinuts-delivery-truck.webp` |
| 6 | `1-18.png` | Proteinuts 'Natural Peanut Butter' street billboard | square | Generated stand-in: `work/proteinuts/proteinuts-billboard.webp` |
| 7 | `protienNutMob.jpg` | Proteinuts e-commerce site on a phone standing on rock | square | Generated stand-in: `work/proteinuts/proteinuts-store-phone.webp` |
| 8 | `protienNutMob.jpg` | Proteinuts mobile storefront close-up | square | The same file as row 7 (a byte duplicate no page uses, as before) |
| 9 | `protienNutTab.jpg` | Proteinuts storefront on a tablet over a tiled grid | square | Generated stand-in: `work/proteinuts/proteinuts-store-tablet.webp` |
| 10 | `v-2.mp4` | Proteinuts product film of peanuts in slow motion | 16:9 video | Film lost; generated poster, no player: `work/proteinuts/proteinuts-peanuts-film.webp` |

## Evergreen (brochure, social, film)

| # | Original file | What the original shows | Shape | Status (27 Oct 2026) |
|---|---|---|---|---|
| 1 | `v-14.mp4` | Evergreen 3D product film of a black mesh office chair on a curved grey set | vertical 9:16 video | Film lost; generated poster, no player: `work/evergreen/evergreen-mesh-chair-studio.webp` |
| 2 | `1-25.png` | Evergreen letterhead and business cards on green | square | Generated stand-in: `work/evergreen/evergreen-stationery-green.webp` |
| 3 | `1-26.png` | Evergreen company profile brochure with India map cover | square | Generated stand-in: `work/evergreen/evergreen-brochure-cover.webp` |
| 4 | `1-27.png` | Evergreen brochure spread with interior photography | square | Generated stand-in: `work/evergreen/evergreen-brochure-spread.webp` |
| 5 | `1-28.png` | Evergreen brochure interior spreads | square | Generated stand-in: `work/evergreen/evergreen-brochure-spreads.webp` |
| 6 | `1-29.png` | Evergreen square brochure cover with monogram | square | Generated stand-in: `work/evergreen/evergreen-square-brochure.webp` |
| 7 | `2a.png` | Evergreen Instagram grid for the 'cosy home' interiors campaign | square | Generated stand-in: `work/evergreen/evergreen-instagram-grid.webp` |
| 8 | `evergreen.png` | Evergreen Instagram profile on iPhone | square | Generated stand-in: `work/social/evergreen-instagram-profile.webp` |

## Bosq (3D chair films)

| # | Original file | What the original shows | Shape | Status (27 Oct 2026) |
|---|---|---|---|---|
| 1 | `v-11.mp4` | Bosq 3D product film of a red mesh office chair on a white set | vertical 9:16 video | Whole film lost; rests on the case study's own frame (`case-studies/bosq/bosq-red-mesh-chair.webp`); the muted 13-second preview plays on the case study. Still wanted: the full film with sound |
| 2 | `v-1.mp4` | Bosq 3D product film of a lime mesh high-back chair in a sunlit room | vertical 9:16 video | Whole film lost; rests on `case-studies/bosq/bosq-lime-mesh-chair.webp`; the preview plays on the case study. Still wanted: the full film with sound |
| 3 | `v-4.mp4` | Bosq 3D product film of a grey mesh high-back chair on a stone plinth | vertical 9:16 video | Whole film lost; rests on `case-studies/bosq/bosq-grey-mesh-chair.webp`; the preview plays on the case study. Still wanted: the full film with sound |

## Skymark Education (website, reels, event film)

| # | Original file | What the original shows | Shape | Status (27 Oct 2026) |
|---|---|---|---|---|
| 1 | `skymarkLap.jpg` | Skymark study-abroad website on a laptop | square | Recovered original (the blog cover's copy, 1280 px): `case-studies/skymark/skymark-website-laptop.webp` |
| 2 | `skymarkMob.jpg` | Skymark website on a phone | square | Generated stand-in: `case-studies/skymark/skymark-website-phone.webp` |
| 3 | `v-10.mp4` | Skymark reel on free education in Austria | vertical 9:16 video | Film lost; its real frame, cut from the case study's `reel-frames.webp`, no player: `case-studies/skymark/reel-austria.webp` |
| 4 | `v-3.mp4` | Skymark reel about studying in Ireland | vertical 9:16 video | Film lost; generated poster, no player: `case-studies/skymark/reel-ireland.webp` |
| 5 | `v-13.mp4` | Skymark reel on physics, chemistry and maths | vertical 9:16 video | Film lost; its real frame, no player: `case-studies/skymark/reel-science.webp` |
| 6 | `v-7.mp4` | Skymark reel with a before/after edit breakdown | vertical 9:16 video | Film lost; generated poster, no player: `case-studies/skymark/reel-edit.webp` |
| 7 | `v-16.mp4` | Skymark Education Abroad Edu Conclave 2024 promo reel with a presenter | vertical 9:16 video | Film lost; its real frame, no player: `case-studies/skymark/reel-conclave-promo.webp` |
| 8 | `v-6.mp4` | Film from a Skymark Education study abroad conclave, students in a hotel ballroom | 16:9 video | Film lost; generated poster, no player: `case-studies/skymark/conclave-film.webp` |

## Hiline (first website)

| # | Original file | What the original shows | Shape | Status (27 Oct 2026) |
|---|---|---|---|---|
| 1 | `hilineLap.jpg` | Hiline's first website, which we designed and built, on a laptop: Your Dream Place over a white villa at dusk | square | Recovered original, wired: `case-studies/hiline/hiline-first-site-laptop-square.webp` |
| 2 | `hilineMob.jpg` | Hiline's first website on a phone: the property management section and rounded project cards | square | Recovered original, wired: `case-studies/hiline/hiline-first-site-phone-square.webp` |

## Accounts CRM and performance dashboard

| # | Original file | What the original shows | Shape | Status (27 Oct 2026) |
|---|---|---|---|---|
| 1 | `accoundings2.jpg` | Branch accounts CRM dashboard on a MacBook | square | Recovered original (a download cached on 10 Oct, 1280 px, kept as JPEG): `work/software/branch-accounts-crm-macbook.jpg` |
| 2 | `accoundings2.jpg` | Accounts CRM finance dashboard with revenue charts | square | The same file as row 1 (a byte duplicate no page uses, as before) |
| 3 | `perphomance.png` | Campaign performance dashboard on a laptop in blue light | square | Generated stand-in: `work/software/campaign-performance-dashboard.webp` |

## Social media grids and profiles

| # | Original file | What the original shows | Shape | Status (27 Oct 2026) |
|---|---|---|---|---|
| 1 | `blazeemco.png` | Blaze Electromechanical Instagram profile on iPhone | square | Recovered original (a crop-audit scratch copy, 1080 px): `work/social/blaze-electromechanical-instagram-profile.webp` |
| 2 | `defzen.png` | Defzen Instagram profile on iPhone | square | Recovered original (1080 px): `work/social/defzen-instagram-profile.webp` |
| 3 | `shine.png` | Shine On Cleaning Instagram profile on iPhone | square | Recovered original (a smaller copy, 600 px): `work/social/shine-on-cleaning-instagram-profile.webp` |
| 4 | `willmount.png` | Willmount Instagram profile on iPhone | square | Generated stand-in (the phone set in the same box as the others): `work/social/willmount-instagram-profile.webp` |
| 5 | `kuruva.png` | Kuruva Instagram profile on iPhone | square | Recovered original (1080 px): `work/social/kuruva-instagram-profile.webp` |
| 6 | `2-012.png` | Yellow 'Tailor on Wheels' social campaign grid | square | Generated stand-in: `work/social/tailor-on-wheels-social-grid.webp` |
| 7 | `2-032.png` | Dark corporate social media post grid | square | Generated stand-in: `work/social/blaze-dark-social-grid.webp` |

## Other reels

| # | Original file | What the original shows | Shape | Status (27 Oct 2026) |
|---|---|---|---|---|
| 1 | `v-12.mp4` | A Willmount reel: a man in a cap and camouflage jacket shows a baby his phone, outdoors | vertical 9:16 video | Not used (a baby's face; still a block) |
| 2 | `v-15.mp4` | Fashion reel of a streetwear portrait | vertical 9:16 video | Film lost; generated poster, no player: `work/reels/reel-streetwear.webp` |
| 3 | `v-17.mp4` | Story reel of a man seated in a village home | vertical 9:16 video | Film lost; generated poster, no player: `work/reels/reel-village-home.webp` |
| 4 | `v-8.mp4` | Travel reel of tea hills in the mist | vertical 9:16 video | Film lost; generated poster, no player: `work/reels/reel-tea-hills.webp` |
| 5 | `v-9.mp4` | Festival film of chenda drummers and celebrations | 16:9 video | Film lost; generated poster (adults only), no player: `work/reels/film-chenda-festival.webp` |

## Key visuals and Woodux

| # | Original file | What the original shows | Shape | Status (27 Oct 2026) |
|---|---|---|---|---|
| 1 | `Branding_Designing_2.png` | Branding key visual of a phone with a brand app on green louvres | square | Not used, optional (still a block) |
| 2 | `VideoProduction_2.png` | Video production key visual of phones showing brand films | square | Generated stand-in: `work/video/video-production-phones.webp` |
| 3 | `vdo5.png` | Woodux brand sign hanging in a factory | landscape | Not used, optional (still a block) |
