# Tasheel Moral Academy — Instagram growth research (working notes)

Started 2026-09-29 (research agent). Purpose: facts for an "organic Instagram growth" case study.
Founder's claim (verbatim): "we helped a brand called tasheelmoralacademy grow their followers from 300- to almost 30k now i think on instagram, check online."
Labels: [verified] = seen by me on a dated public page/snapshot; [reported] = founder/team claim, unverified; [inferred] = my reading.

## Log

### 2026-09-29 09:23 IST — handle + current count [verified]
- Handle: **@tasheelmoralacademy** (found via web search; canonical https://www.instagram.com/tasheelmoralacademy/).
- Display name on Instagram: **"TasHeel International Moral Academy"**.
- Logged-out profile HTML (curl, crawler UAs facebookexternalhit / Googlebot / Twitterbot / WhatsApp, all agree), og:description at **2026-09-29 09:23 IST**: **"39K Followers, 2 Following, 82 Posts"**.
  - Note: founder said "almost 30k"; the live count is higher (39K, rounded by Instagram).
- Instagram's web_profile_info API returned 401 "require_login" (rate limited) — exact (unrounded) count not available logged out.
- Website: https://tasheelmoralacademy.in/ (online Islamic classes: Quran, Arabic, morals; worldwide).
- Facebook: "Tasheel International Moral Academy" (facebook.com/p/Tasheel-International-Moral-Academy-61558181990232/).
- Instagram bio (from logged-out meta description, 2026-09-29 09:23 IST) [verified]: "🌟 Explore the Beauty of Virtual Madrasa / 📚 English & Malayalam / 🌍 Join 750+ Happy Students Worldwide / 🎓 Secure your seat today 👇". ("750+ students" is the academy's own claim, not ours.)

### 2026-09-29 ~09:30 IST — historical counts
- Wayback Machine CDX: **no snapshots** of instagram.com/tasheelmoralacademy (tried exact, trailing slash, www., prefix match, wildcard host). → no archived follower history.
- archive.today (archive.ph/newest/…): 404, no capture.
- Social Blade (socialblade.com/instagram/user/tasheelmoralacademy): Cloudflare challenge (403) to curl; trying real Chrome next.
- Website tasheelmoralacademy.in is in Wayback from 2025-01-03 (WordPress + Elementor Pro); homepage captures 2025-01-04, 2025-03-03, 2025-03-04.

### 2026-09-29 10:11 IST — exact count from embedded JSON [verified] (resumed after Mac restart)
- Re-fetched logged-out profile (Googlebot UA). Embedded JSON `xig_user_by_igid_v2` at **2026-09-29 10:11 IST**: **follower_count 39064**, following_count 1 (og tag says "2 Following"), `is_verified: true` (blue tick shows on the profile), `is_private: false`, `has_any_clips: true` (the account posts Reels), pk 64735237122.
- og:description unchanged: "39K Followers, 2 Following, 82 Posts".
- [inferred, weak] Instagram pk 64735237122 and the Facebook page id 61558181990232 are both in ranges issued around 2024, so the social presence probably started ~2024. Not for publication without founder confirmation.

### 2026-09-29 10:12–10:20 IST — profile capture, 12 visible posts, per-post public counts [verified]
- Playwright (mobile 390×844 dpr3, logged out) 10:12 IST: header shows blue tick, "TasHeel International Moral Academy", **39K followers · 1 following**; bio as above; link tasheelmoralacademy.in (desktop). Highlights: Updates, Best Performers, Quiz, Features, Values, Kit. Logged-out view shows 12 grid tiles, then a "Sign up for Instagram" wall.
- Desktop grid order = 3 pinned course posters (4 Feb 2025) then recent posts. Mobile grid hides the pins.
- Per-post og:description (Googlebot UA, fetched 10:15 IST 2026-09-29). Likes/comments are Instagram's public counts on that date:

| Post | Date (IG) | Type (as seen) | Likes | Comments | Topic |
|---|---|---|---|---|---|
| /p/DFrlfQaTUo1 | 4 Feb 2025 | pinned poster | 3 | 0 | "Looking for an innovative way to learn Islamic studies?" course list |
| /p/DFrm7Dgz0eY | 4 Feb 2025 | pinned poster | 3 | 0 | Quran recitation + tajweed for kids (Malayalam) |
| /p/DFrnsjIz5Rh | 4 Feb 2025 | pinned poster | 3 | 0 | Online madrasa from home (Malayalam) |
| /reel/DR9kkZYkw2H | 7 Dec 2025 | reel | 828 | 7 | Khaybar (Islamic history) |
| /reel/DSw8zNgk75r | 27 Dec 2025 | reel | 1,904 | 28 | Prophet ﷺ returns the Kaaba key |
| /p/DU7lLR0k0x1 | 18 Feb 2026 | greeting poster | 3 | 0 | Ramadan Kareem |
| /reel/DVqWWQUkznu | 9 Mar 2026 | reel | 984 | 15 | Abdullah ibn Mubarak & the drought of Makkah |
| /reel/DVyOnhEk1jV | 12 Mar 2026 | reel | 1,930 | 15 | Life of Abu Bakr (R.A) |
| /reel/DV8ceQLk2Z_ | 16 Mar 2026 | reel | 1,056 | 8 | Mus'ab ibn Umair (Malayalam) |
| /p/DWEZ2HLk2cq | 19 Mar 2026 | greeting poster | 11 | 0 | Eid Mubarak |
| /reel/DWoO-ObE-u3 | 2 Apr 2026 | reel | **52,742** | **444** | Story of the believing beautician in Pharaoh's palace (Malayalam) |
| /reel/DYrtJgQoyhR | 23 May 2026 | reel | 55 | 0 | First 10 days of Dhul-Hijjah |

- Pattern [inferred from the table]: story reels get hundreds to thousands of likes; static posters/greetings get single digits. One reel (2 Apr 2026) has 52.7K likes, more than the account's follower count, so it was shown far beyond existing followers. Latest post visible: 23 May 2026 (no newer posts seen as of 29 Sep 2026).
- Reach/plays: not exposed logged out. No view counts recorded. Do not invent.

### 2026-09-29 10:20 IST — ReelsBuddy link [verified]
- reelsbuddy.co.in hero carousel (rendered in Playwright) plays `…/pricing-content/videos/premium-shoot-and-edit/tasheel--1767450621843.mp4`, labelled "Tasheel Moral Academy". Upload stamp 1767450621843 = 3 Jan 2026 14:30 UTC. Clip: 83 s, 1080×1920 vertical.
- Frames: a news-headline cold open, then a seated presenter (adult man, white beard, light-blue shirt) talking to camera on a dark set with coloured practical lights. The same presenter and set appear in a presenter reel on the @tasheelmoralacademy grid (tile 9 on mobile). So at least some of the feed's presenter-led reels are ReelsBuddy "Premium Shoot & Edit" productions [verified visually; which specific IG post = not confirmed].
- The story reels with painterly historical scenes (Kaaba, Pharaoh's court, desert) look like generated/illustrated visuals with Malayalam captions [inferred]; who made them isn't stated publicly — ask the founder.

### 2026-09-29 10:22–10:27 IST — the organisation [verified from its own site / FB]
- tasheelmoralacademy.in (built by "intellex-web", not Marketlube): "Worldwide Online Islamic Classes | Online Quran Learning". Header pill "Admissions Open • 2026"; H1 "Learn Quran. Understand Arabic. Live Islam."
- Courses (courses page): Group Madrasa Batch, Individual Madrasa Batch, Individual Quran Batch, Group Quran Batch, Arabic Foundation, Islamic Lifestyle, Weekend Batch. Languages English & Malayalam (IG bio); schema availableLanguage English/Malayalam/Arabic. Schema: EducationalOrganization, addressCountry IN (no city given). Instagram poster (Feb 2025) also lists a "European Batch".
- Why-choose-us: student kit (notebooks, dua book, Quran bookmark), flexible timings, 1-on-1 or group, worldwide.
- The academy's own audience claims are inconsistent: IG bio "750+ happy students worldwide"; About "20+ countries · 500+ students · 50+ instructors"; Contact "1000+ students". These are theirs, not ours — do not use as our results.
- Phone/email are on the site — NOT to be published by us.
- Facebook page "Tasheel International Moral Academy" (logged-out og:description, 2026-09-29 10:27 IST, Malayalam UI): **11,041 followers**, category Education. (Not part of the Instagram claim; context only.)
- Location: the site gives only "IN". Malayalam-language content → Kerala/Malayali diaspora audience [inferred]; exact city unknown — ask founder.

### 2026-09-29 10:26 IST — images exported (public/case-studies/tasheel-moral-academy/)
- `ig-profile-grid-mobile.webp` 1003×2000, 143 KB — logged-out mobile profile (10:12 IST capture): header (39K followers, blue tick, bio) + 3×3 grid. **Redacted:** children blurred on the Eid Mubarak and Ramadan Kareem posters, and the two small child figures in the Pharaoh-palace reel tile. Adult presenter (tile 9) left as is (adult, public promotional content) — founder to confirm.
- `ig-profile-header-mobile.webp` 1170×780, 45 KB — header + bio only (no children).

## Summary for the case-study writer (as of 2026-09-29 10:30 IST)

**Verified (show with date + source):**
- @tasheelmoralacademy: **39,064 followers** (Instagram's public profile data, logged out, 29 Sep 2026 10:11 IST). Instagram rounds it to "39K" on the profile. Blue tick. 82 posts. Follows 1–2 accounts.
- Founder said "almost 30k" — the real number is higher. Use 39K / 39,064.
- One reel (2 Apr 2026, a Malayalam story about the believing beautician in Pharaoh's palace): **52,742 likes, 444 comments** as of 29 Sep 2026. It has more likes than the account has followers.
- Other story reels (Dec 2025–Mar 2026): 828–1,930 likes each. Greeting/promo posters: 3–11 likes. So the reels did the work, not the posters.
- The feed's presenter-led reels match a ReelsBuddy "Premium Shoot & Edit" sample (reelsbuddy.co.in, labelled "Tasheel Moral Academy", uploaded 3 Jan 2026): same presenter, same studio set.
- Facebook page: 11,041 followers (29 Sep 2026) — context only.

**Reported by our team (label as such):**
- Starting point "about 300 followers". No public archive shows it: the Wayback Machine and archive.today have no captures of the profile, Social Blade shows today's numbers but no history without a login, and picuki/imginn block automated access.
- "Organic" growth (no paid follower campaigns). Instagram doesn't show this publicly.
- Circumstantial only: the three pinned course posters from 4 Feb 2025 have 3 likes each, which fits a small audience back then [inferred, not proof].

**Not known — do not invent:** start date of our work, timeline of growth, reach/views/plays, enrolments or enquiries, our own engagement-rate figure, who made the story reels (Instagram labels the 52.7K reel "AI content" — never call those visuals filmed).

**Questions for the founder:**
1. When did Marketlube start on the account, and was it ~300 then? Any old screenshot or Insights export (followers-over-time) we can show?
2. Was the growth fully organic (no boosted posts/ads)? The site copy must stay "organic" only if true.
3. Did Marketlube/ReelsBuddy make the story reels (the painterly Islamic-history series) as well as the presenter reels?
4. OK to show the adult presenter's face? His name isn't needed.
5. Any enquiry/admission uplift they're happy to share? Otherwise leave it out.
6. Client permission to name them and show their grid.

### 2026-09-29 10:28–10:33 IST — Playwright batch: trackers, viral reel page, more images
- **Social Blade** (headless Chrome, 10:29 IST): page text readable though the UI is behind "You must be logged in to view Instagram statistics". Shows **Followers 39,064 · Following 1 · Media 82** (matches Instagram), plus its own calculations: engagement rate 11.35%, average likes 4,395.15, average comments 37.23; "last 14 days: 0 followers". **No follower history** without a login. Those averages are skewed by the one 52.7K-like reel — don't headline them; if used, credit "Social Blade, 29 Sep 2026".
- picuki / imginn: Cloudflare 403. anonyig: 404. Wayback / archive.today: none (see above). → **No public historical follower count exists.** "≈300 at the start" stays [reported].
- **Viral reel page** (/reel/DWoO-ObE-u3, desktop logged out): "52.7K" likes, "444" comments, "April 2", "25w". Instagram labels it **"AI content"**, so the story-reel visuals are AI-generated. The case study must not describe them as filmed/shot. It can say "AI-assisted story reels" if Marketlube made them (ask).
- ReelsBuddy sample clip (83 s): Malayalam presenter talk that opens on news footage of a disaster, then the seated presenter reflects on it ("who knows…?"). Presenter-led, studio-lit, kinetic Malayalam captions.
- Images added:
  - `ig-profile-desktop-header.webp` 1900×830, 58 KB — desktop header (39K followers, blue tick, bio, tasheelmoralacademy.in link) + highlight covers (Updates, Best Performers, Quiz, Features, Values, Kit). Cropped above the pinned posters, which show children → no children in frame.
  - `ig-reel-viral-2026-04-02.webp` 1362×1215, 163 KB — the 52.7K-like reel on its logged-out page, with "AI content" label, likes, comments, date. **Redacted:** the young girl's face in the AI frame is pixelated, and the one visible commenter (avatar, username, comment — a private person) is blurred.
  - `reelsbuddy-presenter-reel-frame.webp` 1080×1920, 80 KB — frame at 40 s of ReelsBuddy's public "Tasheel Moral Academy" sample (adult presenter, Malayalam caption). Adult face shown; founder to OK.
- Raw captures kept in scratchpad `tma/` (not published): raw-mobile-top2.png, raw-desktop2x.png, raw-reel-viral.png, rb-frame-*.png, posts/*.html, ig-*.html.
