# Hiline Developers research (progress)

Label: hiline-research · started 30 Sep 2026 · research only (no src edits).
Writes: docs/research/hiline.md, this file, public/case-studies/hiline/.

- [x] 1. What we already have (real.ts, media.ts, wall.ts, other mentions, screens)
- [x] 2. Hiline today (site, projects, brand, Instagram, Facebook, YouTube, Ad Library, reviews)
- [x] 3. Screens (4–8 public posts/reels) → public/case-studies/hiline/
- [x] 4. SERP checks
- [x] 5. docs/research/hiline.md written

## Log
- Started. Found Hiline in src/content/projects/real.ts (hiline-website), media.ts (hilineLaptop, hilineMobile), wall.ts (2 shots) and ~15 components that reuse hilineLaptop.
- 10:00 IST: our mockups hilineLaptop/hilineMobile on Cloudinary, last-modified 28 Jan 2025 05:49 GMT. Laptop = "YOUR DREAM PLACE" hero (villa at dusk), mobile = "PROPERTY MANAGEMENT" + project cards.
- 10:00 IST: current hilinedevelopers.com = Next.js, footer "Made with ❤️ by MOSA PROJECT" (NOT ours). Construction company framing, 100+ projects, "5+ years", 4.8 (30 Google reviews) widget.
- 10:02 IST: Wayback: 9 Aug 2024 = parked "/lander" redirect; 13 Dec 2024 to 17 Mar 2025 = React + Vite SPA titled "HILINE" whose archived hero image (1hilinetop-01.webp) is the same villa-at-dusk render as our laptop mockup → our first site was live by 13 Dec 2024. Flag: real.ts stackUnverified says Next.js; the archive shows React + Vite + react-scroll-parallax.
- 10:04 IST: @hiline.developers logged-out data: 28,555 followers, 2 following, 291 posts. Separate new account @hilinedevelopers ("Hiline International | Real Estate Developments", 30 followers, 36 posts).
- 10:08 IST: desktop reels-tab graphql gives play_count per reel (logged out). Paging through all reels now (hiline-ig-all.js).
- 10:12 IST: ALL reels paged (logged-out desktop reels tab graphql, 12 per page): 140 reels, 13 Feb 2023 to 29 Sep 2026, 6,265,077 plays in total. Top reel C8wCFNByQYe (28 Jun 2024) 1,300,520 plays. Months: Jun–Jul 2024 = 1.93M; Feb–Apr 2025 = 1.35M; Aug 2026 = 1.63M. Engagement window unknown: founder must confirm before any window sum is published. Raw: scratchpad/hiline/reels-all.json.
- 10:09 IST: FB page = facebook.com/HilineConstruction ("Hiline Construction | Calicut", 1,041 followers, construction company). The current site's JSON-LD sameAs points at facebook.com/hilinedevelopers + instagram.com/hilinedevelopers, which are a different firm ("Hiline International Developers | Lahore"). Not ours; context only.
- 10:25 IST: reel owners split via graphql user pk: Hiline's own reels 120 (3,739,012 plays); collab reels first posted by 7 other accounts (Kozhikode creators/house-hunting vloggers) 20 (2,526,065 plays). Top 40 reel pages fetched for captions + dates (taken_at matches the id-derived date).
- 10:12 IST: Meta Ad Library (IN, logged out): 1 active Hiline Construction ad, started 26 Sep 2026, "exclusive modern villas starting at just ₹64 Lakhs ... central Calicut" → WhatsApp. India keeps no archive of inactive commercial ads, so our era's ads can't be seen. Page view (id 100091497624893) shows none.
- 10:15 IST: Third-party listing (thithithara.com, posted 31 Jul 2025 by HiLine Constructions): 3BHK villas, Morikkara, Malikkadavu, 4–5 cents, ₹59 lakh / ₹69 lakh, under construction. No project name published.
- 10:19 IST: dpr2 capture of the logged-out profile header (logo, 28.5k followers, bio, highlights). Logo navy sampled #023052.
- 10:17 IST: logged-out reels grid locks after ~36 reels (login wall), so older rows can't be screenshotted with their counts. Used frames from the reels' own MP4s (Swift AVAssetImageGenerator) + Instagram's 360×640 covers instead.
- 10:21 IST: captions for every reel Jan 2024 to Jan 2026 read (76 reel pages; all dates match the id-derived dates). Villa evidence on Hiline's own IG: 29 Jul 2025 "Invest in our premium villa project ... Kozhikode's prime location"; 28 Dec 2025 "New villa project marking ceremony. Location: Malikkadavu". No project name anywhere.
- 10:26 IST: Google Maps "Hiline Construction | Builders & Developers Calicut" 4.8 (30), context only.
- 10:25 IST: exported 6 WebP to public/case-studies/hiline/ (495,230 bytes, about 484 KB, in total; max 106 KB): profile header, 47-lakh home frame (face blurred), living-room frame, 36-lakh home frame (face + nameplate blurred), blueprint-to-reality frame (plaque blurred), 3-cover strip (face blurred).
- 10:35 IST: docs/research/hiline.md written (story outline, slug, title/description/H1, stats, proof note, JSON-LD, links in, SEO-KEYWORDS row draft, guardrails, founder questions, 140-reel appendix). DONE.
