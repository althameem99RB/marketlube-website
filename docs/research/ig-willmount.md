# Willmount — Instagram organic growth research

Started: 2026-09-29 (research agent). Read-only on src/. Images → public/case-studies/willmount/.

## Known from repo
- src/content/projects/real.ts slug `willmount-social`: "experiential stays and activities", promise "You belong here!", Kerala, hotels-tourism, destination posts mention Anjuruli (sunset) and Vagamon.
- media key `socialWillmount` (Cloudinary v1738042827/willmount_jfwehq.png) "Willmount Instagram profile on iPhone".
- Founder reports: +50K organic followers; increased bookings for the property (reported by our team; unverified).

## Log
- 2026-09-29 09:23 IST (03:53 UTC) — Handle found: **@willmount_** (https://www.instagram.com/willmount_/). Web search also surfaced FB page facebook.com/willmountexperientialstays ("Willmount | Kochi").
- 2026-09-29 09:23 IST — curl logged-out profile (browser UA returned no og tags; facebookexternalhit / iPhone Safari / Googlebot UAs returned them): og:description = "119K Followers, 27 Following, 643 Posts - See Instagram photos and videos from Willmount (@willmount_)". Embedded JSON (xig_user_by_igid_v2): follower_count **119418**, following_count 27, is_verified false, full_name "Willmount", pk 6179734098. Bio: "You belong here! / We provide experiential stays and activities with unmatched hospitality. / Come feel the essence of healing and rebuilding." Raw HTML saved at scratchpad/wm/ig-googlebot-20260929.html.
- Property facts from search: Willmount Geodesic Domes Vagamon (Elappara, Idukki district, Kerala) — "Kerala's first geodesic dome stays", 9 domes on 13 acres of cardamom plantation (Homegrown article); also Willmount Cabin Homes, Munnar (trip.com listing). Website willmount.com. Listed on TripAdvisor, trip.com, Goibibo, MakeMyTrip.
- 2026-09-29 09:30 IST — Wayback CDX (url=instagram.com/willmount_*): 11 captures. Profile captures 2023-05-18, 2023-06-05, 2023-06-12, 2025-12-22 all redirect (302) to the Instagram login page → **no archived follower counts**. 2024-12-31 capture of reel C7ZGzUgvHaa (posted May 25, 2024, Kolukkumalai tea plantation) shows "2,430 likes, 5 comments" but no follower count.
- 2026-09-29 09:35 IST — Trackers: socialblade, picuki, imginn all 403 (Cloudflare); IG web_profile_info API 401. Web-search index snippet (undated) shows "119K followers, 14 following, 587 posts".
- 2026-09-29 09:36 IST — **Internal dated datapoint**: Marketlube's own portfolio mockup `socialWillmount` (Cloudinary dihhxzfq3 v1738042827/willmount_jfwehq.png; version stamp 1738042827 = **2025-01-28 05:40 UTC** upload) shows the profile at **375 posts · 110K followers · 10 following**, category "Travel Company", link "www.willmount.com and 1 more". Screenshot taken on/before 2025-01-28 (exact capture date unknown). Source = Marketlube's own asset, not a third-party tracker.
  - So: ≥110K by Jan 2025 → 119,418 on 2026-09-29 (+~9.4K; +268 posts). The founder's "+50K" growth period is not visible in any public archive.
- 2026-09-29 09:42 IST — **willmount.com** (title "Willmount Official"; © willmount pvt. ltd.; site by Sienti Solutions, Kochi). Meta: "provide experiential stays and activities with unmatched hospitality. Come feel the essence of healing and rebuilding".
  - Current locations listed on home page: **Willmount Cabin Homes, Munnar · Willmount Geodesic Domes, Vagamon · Willmount Glen, Wayanad**. Reviews also reference past/other stays: Cliff House Varkala, Camping Munnar (Bison Valley).
  - About page timeline: founded by 4 friends (engineering graduates); 28 Jun 2018 Cabin Homes, Kallar (Munnar); 17 May 2019 "Kerala's first A-Frame cabins"; 1 Oct 2020 camping + adventure (Bison Valley); 10 Dec 2020 Varkala beach property; 10 Nov 2022 **Willmount Vagamon — "Kerala's inaugural geodesic dome property", 13.5 acres of cardamom plantation, Elappara, Vagamon**. Co-founders listed on site (not needed for the case study; no personal emails to be published).
  - Vagamon detail page: 9 geodesic domes, 13 acres cardamom plantation, 384 sq ft 1-bed domes, activities: sunset hike to Kurishumala peak, jeep safari, cycling, campfire, paragliding nearby.
  - **How bookings are taken**: (1) "Book Now" → eZee/ipms247 online booking engine (live.ipms247.com/booking/...hid=willmountwagamonresortsprivatelimited); (2) direct WhatsApp booking "Enjoy exclusive offers when you book directly with us – WhatsApp" (business number on site; do not publish); (3) OTAs — MakeMyTrip, Goibibo, trip.com, TripAdvisor listings found. Facebook page "Willmount | Kochi" (company base Kochi). B2B partner shown: Decathlon; featured: Manorama.

- 2026-09-29 10:11 IST — RESUMED after Mac restart (scratchpad wiped; earlier raw HTML lost). Remaining: re-verify count, capture profile header + grid screenshots, export 3–6 WebP images to public/case-studies/willmount/.
- 2026-09-29 10:11 IST (04:41 UTC) — RE-VERIFIED: Googlebot-UA logged-out HTML: follower_count **119416**, following 27; og:description "119K Followers, 27 Following, 643 Posts". (09:23 IST reading was 119418 — normal ±2 churn.)
- 2026-09-29 10:18 IST (04:48 UTC) — Playwright mobile 390x844 dpr3 (iPhone UA) logged-out profile: header shows "119K followers · 27 following", bio "You belong here! / We provide experiential stays and activities with unmatched hospitality. / Come feel the essence of… more"; login modal dismissed via Close. 3x3 grid (latest 9 posts) captured. Latest 12 posts are almost all Reels (11 clips + 1 carousel): Kerala destination reels (Edakkal caves, Meenmutty waterfalls, Banasura hill, Munnar Neelakurinji sunrise trek), Malayalam meme/POV travel reels, "iPhone vs trip cost" carousel, and property reels (Willmount Glen Wayanad night villa + pool, Geodesic Domes Vagamon, couple-moment suite).
  - Privacy: grid tiles with identifiable faces (Aamir Khan interview clip, baby meme, couple in a tub, group of three, bathers) get face-region blurs before export.
- 2026-09-29 10:26 IST — Re-checked Marketlube mockup `socialWillmount` (Cloudinary HTTP last-modified **Tue, 28 Jan 2025 05:40:28 GMT**): shows **375 posts · 110K followers · 10 following**, category "Travel Company", Threads badge, link "www.willmount.com and 1 more". Grid in that mockup = designed, story-led posts: destination hooks ("Chasing the sunset in Anjuruli", "The perfect getaway in Vagamon"), traveller portraits + quote cards ("How did travelling change your life"), drone/property shots, and **booking offers** ("Winter is here! 15% off on bookings", "Summer … 10% off on bookings"). FLAG: bottom-right tile of that mockup shows a family trek incl. a child (small) — already live on the site as media key socialWillmount; orchestrator may want to check.
- 2026-09-29 10:25 IST — Extra web searches: no dated third-party follower counts found (only undated index snippet "119K followers, 14 following, 587 posts"). Additional OTAs seen: Expedia / Travelocity ("Willmount Geodesic Domes Vagamon", Peermade), TripAdvisor "Willmount Cabin Homes" (Kallar Vattiyar, Idukki), Goibibo "Willmount Munnar", indusholidays.in. Cabin Homes Kallar = 8 private wooden cabins on 3.5 acres of cardamom plantation (willmount.com about page).
- 2026-09-29 10:26 IST — Exported 6 WebP images to public/case-studies/willmount/ (sharp, q82, all ≤ 1170 px, ≤ 104 KB):
  - `willmount-ig-profile-header-2026-09-29.webp` (1170x631) — logged-out mobile header: willmount_ · Willmount · 119K followers · 27 following · bio. No faces (logo avatar). Captured 10:18 IST.
  - `willmount-ig-grid-2026-09-29.webp` (1170x1555) — live 3x3 grid (latest 9 posts) from the same capture. Feathered blurs on: celebrity interview-clip tile (whole tile), baby-meme tile (child), couple in a tub, group of three, bathers at a waterfall, side-profile at Edakkal caves.
  - `willmount-reel-sunset-view.webp` (512x640) — "Sometimes, all you need is a view" reel cover. No people.
  - `willmount-reel-glen-wayanad-night.webp` (360x640) — "Day or Night? #willmount #wayanad" — Willmount Glen villa + pool at night. No people.
  - `willmount-reel-banasura-hill.webp` (361x640) — Banasura Hill, Wayanad, destination reel. No people.
  - `willmount-reel-munnar-sunrise-trek.webp` (360x640) — Munnar/Pallivasal Neelakurinji sunrise trek; tiny distant figures, not identifiable.
  - Source covers are Instagram's 640 px reel thumbnails; do not upscale on the page (show at ≤ 360 css px wide).

## Summary for the case study
**Verified**
- @willmount_ = **119,416 followers** (exact, Instagram logged-out page data, 2026-09-29 10:11 IST; Instagram shows "119K"), 27 following, 643 posts.
- **110K followers · 375 posts** on Marketlube's own profile screenshot, uploaded 2025-01-28 (Cloudinary last-modified). So ≥110K by Jan 2025 → 119.4K now. Source: Marketlube's own asset (not third-party).
- No public tracker/archive history: Wayback profile captures all redirect to login; Social Blade/picuki/imginn blocked (403); IG API 401.
- Willmount = Kerala experiential-stay brand (willmount pvt. ltd., Kochi-based; founded 2018 by four friends). Properties: Cabin Homes (Kallar, Munnar; 8 wooden cabins, 3.5 acres cardamom), Geodesic Domes Vagamon (Elappara; "Kerala's first geodesic dome stays"; 9 domes, 13–13.5 acres cardamom; opened 10 Nov 2022), Glen (Wayanad). Earlier: A-frame cabins (2019), Bison Valley camping (2020), Varkala cliff property (2020).
- Bookings: direct online booking engine (eZee / ipms247) via "Book Now" on willmount.com; direct WhatsApp booking with "exclusive offers when you book directly"; OTAs (MakeMyTrip, Goibibo, Expedia/Travelocity, trip.com, TripAdvisor).

**Reported by our team (unverified)**
- +50K organic followers during Marketlube's engagement (start count/date not public).
- Increased bookings for the property (no numbers).

**Don't claim**: start date/end date of engagement, starting follower count, growth %, reach, engagement rates, booking volumes, that Marketlube runs the account today (the current reel/meme style may or may not be ours — ask founder).
