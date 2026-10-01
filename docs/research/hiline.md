# Hiline Developers: case study research

Research agent `hiline-research`, 30 Sep 2026 (IST). Read-only on `src/`. Screens in `public/case-studies/hiline/`. Progress log: `docs/progress/hiline-research.md`.

Founder's brief (30 Sep 2026): we built Hiline's **first** website (not the current one), then ran its marketing, ads and social media management: **2 million+ organic views on Instagram**, a strong flow of organic enquiries, **most of them converted**, and help **selling its villa projects**. All of that is "Reported by our team". The current hilinedevelopers.com is **not ours** and is never shown or claimed.

---

## 0. Bottom line

- **Make it a case study.** Slug `/case-studies/hiline-developers`, filed under Real Estate (`industry.slug: "real-estate"`), services social, performance, video, web. It is the first long-form real-estate proof on the site.
- **The first website is proven.** The Wayback Machine holds hilinedevelopers.com as a React single-page app titled "HILINE" from 13 Dec 2024 to 17 Mar 2025, and its archived hero image is the same villa-at-dusk render as our own laptop mockup (Cloudinary, uploaded 28 Jan 2025). Before that, on 9 and 11 Aug 2024, the domain was a parked "/lander" redirect. So our site was Hiline's first real website, live by 13 Dec 2024.
- **Instagram is strong public proof, but the window is the founder's.** On 30 Sep 2026 the logged-out reels tab of @hiline.developers listed **140 reels with 6,265,077 plays** in total (Instagram's public view counts). **120 reels were first posted by Hiline (3,739,012 plays)**; 20 are collab reels first posted by seven other accounts, mostly Kozhikode house-hunting and home creators (2,526,065 plays). The biggest single reel is Hiline's own home tour of 28 Jun 2024: **1,300,520 plays**. Several plausible engagement windows clear 2 million (table in §4.4). We don't know which months were ours, so no window sum is publishable until the founder names the months.
- **"Organic", "most converted" and "villa sales" can't be seen in public data.** They stay in the founder's words, labelled "Reported by our team". Instagram's public counts don't separate organic from boosted views. India's Meta Ad Library keeps no archive of inactive commercial ads, so our ads can't be shown from it.
- **Villa projects: no project name is published anywhere.** Hiline's own reels say "our premium villa project, ideally situated in the heart of Kozhikode's prime location" (29 Jul 2025) and "New villa project marking ceremony. Location: Malikkadavu" (28 Dec 2025). Say "villa projects" (and "in Malikkadavu, Kozhikode" only if the founder confirms that's the one). Never invent a name, price or sales count.

---

## 1. What we already have in the repo

| Where | What |
|---|---|
| `src/content/projects/real.ts` → `hiline-website` | Title/client "Hiline", tagline "A builder's website that sells the dream first.", categories websites + ui-ux, services web-development + ui-ux-design, industry real-estate, market kerala, `year: 2024 // verify`, cover `hilineLaptop`, gallery `hilineMobile`, accent `#1fa2c7`, `stackUnverified: ["Figma", "Next.js", "Tailwind CSS"]`. Copy: "Your Dream Place" hero, slim pill nav, project gallery cards, property management section |
| `src/content/media.ts` | `hilineLaptop` (Cloudinary `v1738043357/hilineLap_ricxmm.jpg`, "YOUR DREAM PLACE" hero on a MacBook over a teal-to-black gradient) and `hilineMobile` (`v1738043358/hilineMob_ytc9dj.jpg`, "PROPERTY MANAGEMENT" section + "PROJECTS" cards on an iPhone). Both 1280×1280, Cloudinary last-modified **28 Jan 2025 05:49 GMT** |
| `src/content/wall.ts` | Two home work-wall shots (`hilineMobile` 0.8, `hilineLaptop` 1) linking `/work/hiline-website` |
| `public/clients/hiline.png` | White HILINE logo on transparent (client logos row, `company.ts`) |
| Reuses of `hilineLaptop` | `/industries` index, `/industries/real-estate` art, about Crew + WorkStrip, services looks, ServiceVisual (web), HomeIntro pill, MegaMenu (web + real-estate → `/work/hiline-website`), Header work rail, process visuals ("Our work: the Skymark and Hiline websites"), places/markets, blog cover config, `services.ts` web description ("like Skymark and Hiline") |
| Checklist | `docs/FOUNDER-CHECKLIST.md` H12 |

**Flag for the builder:** `stackUnverified` says Next.js, but the archived site is **React + Vite** (`/src/main.jsx`, `/@vite/client`, `react-scroll-parallax`, Google Fonts Inter, Noto Sans and Poppins). If the stack is ever confirmed, it's "React (Vite)", not Next.js. On 17 Mar 2025 the archive caught the Vite dev server running on the live domain; don't mention it.

What the two mockups show (looked at 30 Sep 2026): a full-bleed render of a white two-storey villa with slate roofs at dusk, "YOUR DREAM PLACE" in light serif capitals, "Bringing your vision to life with quality, expertise, integrity, and precision.", the HILINE wordmark top left, a pill nav (Home, About, Service, Projects, Contact) and three social icons; on the phone, "PROPERTY MANAGEMENT" over a villa-row render with "Our property management services ensure your assets are well-maintained, efficiently managed, and consistently add value, giving you peace of mind." and a "WHAT WE DO" pill, then a "PROJECTS" grid of rounded cards (evening renders).

---

## 2. The first website: evidence

| Date (UTC) | Wayback capture | What it is |
|---|---|---|
| 9 Aug 2024 · 11 Aug 2024 | `hilinedevelopers.com/` (538 B) | `window.location.href="/lander"`: a parked-domain redirect, no site |
| **13 Dec 2024** | `www.hilinedevelopers.com/` (2.6 KB) | `<title>HILINE</title>`, React + Vite build (`/assets/index-Cg00twXr.js`), preloads `./1hilinetop-01.webp`. **First capture of our site** |
| 11 Jan · 21 Jan · 23 Jan 2025 | same | Same app (23 Jan: dev-server build path `/home/hilinedevelopers/hilinedevelopers.com/HiLine/src/main.jsx`) |
| **17 Mar 2025** | same + `1hilinetop-01.webp` (7.2 MB, 2340×3984) | The hero image. It is the **same villa render** as our `hilineLaptop` mockup's screen |
| 12 Jul 2025 | `http://hilinedevelopers.com/` | 301 redirect only (content not archived) |
| today | hilinedevelopers.com | A different Next.js site, footer "Made with ❤️ by MOSA PROJECT", sitemap lastmod 18 Sep 2026. **Not ours** |

CDX query: `web.archive.org/cdx/search/cdx?url=hilinedevelopers.com*` (run 30 Sep 2026 10:02 IST). The JS bundle wasn't archived, so the old site can't be re-rendered; our two Cloudinary mockups remain the visual record.

Safe copy: "We built Hiline's first website. It was live by December 2024, and Hiline has since moved to a new site built by another team." Don't name the other team, don't link or screenshot the current site as ours.

---

## 3. Hiline Developers today (public facts, context only)

Checked 30 Sep 2026, 10:00 to 10:30 IST.

| Fact | Value | Source |
|---|---|---|
| Names in use | "Hiline Developers" (site, Instagram), "Hiline Construction" (Facebook page, Google Maps, Meta ads), "Hiline Builders" (IG captions, about page), "HiLine Constructions" (2024 captions, a Jul 2025 listing) | hilinedevelopers.com; facebook.com/HilineConstruction; IG |
| Tagline | "Building Your Tomorrow" (in the logo; our site era) | IG avatar, captions |
| What it does | Construction company in Calicut: builds homes and villas for families across Kerala, plus commercial buildings, interiors and property management; also sells villas it develops (below) | hilinedevelopers.com home + /construction-company-calicut |
| Office | NH Bypass, Pantheerankavu (Pantheerankave), Kozhikode 673019, opposite Decathlon | site JSON-LD, FB page. City-level only in our copy: "Pantheerankavu, Kozhikode" |
| Size claims (their own) | "100+ projects completed", "5+ years", "14 districts served", "25 team members", "5+ certified engineers" | hilinedevelopers.com home + about |
| Founded | 2020 per a JustDial snippet (JustDial blocked our fetch: 403); the site says "5 years in business" | search snippet; site |
| Founder | The site names its founder and CEO. **Not in our copy** (founder didn't give the name) | /about |
| Project locations on its site | Olavanna, Karaparamba, Thondayad, Palazhi, Malikkadavu, Kakkodi (Calicut); Vadakara, Balussery, Kuttiyadi, Kodungallur, Thrissur, Kunnamkulam, Pattambi, Kannur, Kottayam, Adoor, Varkala, Ernakulam, Kulathoor | /projects (homeowners are named there: **never repeat those names**) |
| Home sizes on its site | 1,315 to 4,500 sq ft homes, one 6,000 sq ft commercial block | /projects |
| Google Maps | "Hiline Construction \| Builders & Developers Calicut", **4.8 from 30 reviews**, "Real Estate Builders & Construction Company" | Google Maps (cid 4293139603627326457), 10:26 IST. Context only; never as schema or as our result |
| Facebook | facebook.com/HilineConstruction ("Hiline Construction \| Calicut"), **1,041 followers**, construction company, links @hiline.developers | FB og:description 10:12 IST |
| Instagram | **@hiline.developers**: 28,555 followers, 2 following, 291 posts; bio "Building quality spaces / With Precision & Excellence / Residential \| Commercial \| Interiors"; link hilinedevelopers.com; highlights Review, Interiors, Ongoing, Clients, Completed, Commercial | logged-out profile data 10:04 IST (§4) |
| YouTube | No Hiline Developers channel found (search only surfaced US "HiLine Homes" and unrelated "Hiline" channels) | web search |
| Brand styling | Navy circle logo, white "HILINE" wordmark whose "L" is drawn as a thin tower, "Building Your Tomorrow" underneath. Navy sampled **#023052**. Our old site used the teal-to-black mockup background (`accent: #1fa2c7` in real.ts) | IG avatar (header capture) |

Name clashes to keep out of copy and schema:
- **HiLITE** (HiLITE Group, HiLITE City, HiLITE Business Park, where Marketlube's office is): a different, much larger Calicut builder. Never write "Hilite" for Hiline.
- **facebook.com/hilinedevelopers** and **instagram.com/hilinedevelopers** belong to "Hiline International Developers, Lahore" ("360° Real Estate Asset Development | From Land to Legacy"). The current hilinedevelopers.com JSON-LD `sameAs` wrongly points to them. Our `sameAs` must use facebook.com/HilineConstruction and instagram.com/hiline.developers only. (Could be a friendly tip for the founder to pass on.)
- US firms: HiLine Homes (WA/OR/ID), Hiline Builders Inc. (Fair Oaks, CA). "Hiline Constructions Engineering Consultants" (hilineconstructions.com) is another company.

### 3.1 Villa projects (what's public)

| Date | Where | What it says |
|---|---|---|
| 3 Jul 2024 | Hiline reel C883q9Hyqiw (14,724 plays) | "2.5 BHK landmark Milania Center" with an enquiry contact (a flat listing; a named individual in the caption: don't repeat) |
| 29 Jul 2025 | Hiline reel **DMsRdr4R-1O** (23,763 plays) | "Invest in our premium villa project, ideally situated in the heart of Kozhikode's prime location." (an office skit; people on screen, not used as a screen) |
| 31 Jul 2025 | thithithara.com listing by "HiLine Constructions" ([link](https://www.thithithara.com/property/3bhk-villas-for-sale-in-malikadavu-kozhikode-TS636670)) | "3BHK Villas for Sale in Malikadavu, Kozhikode": Morikkara, Malikkadavu, 4 to 5 cent plots, 1,300 to 1,500 sq ft, ₹59 lakh / ₹69 lakh, under construction. Third-party site: context, not for the page |
| 28 Dec 2025 | Hiline reel DSzuGW-kfpq (2,403 plays) | "New villa project marking ceremony ✨ Location: Malikkadavu" |
| 26 Sep 2026 | Meta ad, Library ID 28719985884302477 (active) | "Hiline Developers presents exclusive modern villas starting at just ₹64 Lakhs! ... central Calicut." → WhatsApp, "Villas that suits your budget". **Current, not ours** |

No villa project name is published by the brand. Price points are Hiline's, not ours, and belong to specific dates: don't restate them as results.

---

## 4. Instagram: the numbers

**Method.** Logged-out Chrome (Playwright, heavy slot) on `instagram.com/hiline.developers/reels/`, desktop. Instagram's own graphql for the reels tab returns `play_count`, `like_count`, `comment_count` and the first poster's user id for every reel; we replayed it page by page with each `end_cursor` until `has_next_page: false` (30 Sep 2026, 10:11 to 10:12 IST). The first 12 reels came from the page's embedded JSON. Post dates come from each reel's media id (Instagram ids carry the upload time), checked against `taken_at` on the public reel pages of 76 reels: every date matches (the one compared to the minute was 36 seconds apart, the upload start). Captions for those 76 reels (the top 40 by plays plus every reel from Jan 2024 to Jan 2026) were read from their public reel pages (Googlebot user agent). Desktop tiles show the same counts with an eye icon (e.g. "24.7k" on 30 Sep 2026). Instagram locks the grid after about 36 reels for logged-out visitors, so older rows couldn't be screenshotted with their counts; the numbers are from the data.

Raw data (scratchpad, may be wiped): `scratchpad/hiline/reels-all.json`, `reel-captions.json`, `ig-all/*.json`. The full 140-row table is in the appendix below.

### 4.1 Profile

| | 30 Sep 2026 10:04 IST | Earlier |
|---|---|---|
| Followers | **28,555** (Instagram shows 28.5K) | An undated search-index snippet: "19K followers, 7 following, 197 posts", bio "Building Your Tomorrow". No archive or tracker history (Wayback has no profile captures) |
| Posts | 291 (140 of them on the reels tab) | 197 in that snippet |

### 4.2 Totals (reels tab, 30 Sep 2026)

| | Reels | Plays |
|---|---:|---:|
| All reels on the tab | 140 | **6,265,077** |
| First posted by Hiline | 120 | **3,739,012** |
| Collab reels first posted by 7 other accounts | 20 | 2,526,065 |
| Likes on all 140 | | 104,428 |

Collab reels appear on both accounts' grids and share one count, so "views on Hiline's Instagram" is honest for the 140, but "Hiline's own reels" means the 120. The collab partners are Kozhikode house-hunting and home creators; we don't name them on the page.

### 4.3 By month (Hiline's own | collab)

| Month | Own reels | Own plays | Collab reels | Collab plays |
|---|---:|---:|---:|---:|
| 2023 (Feb to Dec) | 19 | 85,965 | 1 | 5,334 |
| 2024-02 | 4 | 46,156 | | |
| 2024-05 | 1 | 16,027 | | |
| **2024-06** | 6 | **1,471,072** | 1 | 70,863 |
| 2024-07 | 1 | 14,724 | 1 | 378,178 |
| 2024-08 | 2 | 15,010 | 1 | 59,764 |
| 2024-09 | 1 | 6,312 | | |
| 2024-10 | 1 | 7,604 | | |
| 2025-01 | 4 | 35,999 | | |
| **2025-02** | 1 | 295,919 | 1 | 318,828 |
| 2025-03 | 1 | 3,451 | 3 | 224,125 |
| **2025-04** | | | 2 | 509,383 |
| 2025-05 | 4 | 9,070 | | |
| 2025-06 | 7 | 21,805 | | |
| 2025-07 | 4 | 129,405 | | |
| 2025-08 | 3 | 81,100 | | |
| **2025-10** | 2 | 394,796 | | |
| 2025-11 | 2 | 20,771 | | |
| 2025-12 | 4 | 147,818 | | |
| 2026-01 to 2026-07 | 29 | 206,105 | 1 | 23,309 |
| **2026-08** | 10 | 713,494 | 8 | 911,571 |
| 2026-09 (to the 29th) | 14 | 16,409 | 1 | 24,710 |

(No reels in 2024-01, 2024-03/04, 2024-11/12, 2025-09.)

### 4.4 Candidate windows (for the founder to pick; don't publish until confirmed)

| Window | Own reels · plays | All reels (incl. collab) · plays |
|---|---|---|
| May to Aug 2024 | 10 · 1,516,833 | 13 · 2,025,638 |
| Calendar 2024 | 16 · 1,576,905 | 19 · 2,085,710 |
| Jun 2024 to Apr 2025 | 17 · 1,850,091 | 26 · 3,411,232 |
| May 2024 to Apr 2025 | 18 · 1,866,118 | 27 · 3,427,259 |
| Sep 2024 to Aug 2025 | 26 · 590,665 | 32 · 1,643,001 |
| Calendar 2025 | 32 · 1,140,134 | 38 · 2,192,470 |
| May 2024 to Dec 2025 | 44 · 2,670,883 | 53 · 4,232,024 |

Our site went live between Aug and Dec 2024 and the mockups were uploaded in Jan 2025, so a window around mid-2024 to mid-2025 is plausible, but only the founder knows. Once he names it, publish: "Reels posted on @hiline.developers from [month] to [month] show [n] plays in Instagram's public counts (checked 30 Sep 2026)", beside "2 million+ organic views · Reported by our team".

### 4.5 Top reels

| Plays | Posted | Reel | First poster | Caption (trimmed, phone numbers removed) |
|---:|---|---|---|---|
| 1,300,520 | 28 Jun 2024 | C8wCFNByQYe | Hiline | "Stunning 47 lakh house built by Hiline Construction! See why this home is a true masterpiece." (credits an outside designer studio) |
| 562,531 | 10 Aug 2026 | Db2QkyzR8gQ | Hiline | "Own a home for just 29.5 Lakhs" |
| 378,178 | 13 Jul 2024 | C9WQ3cPSEc4 | collab | the office address + phone |
| 370,351 | 16 Aug 2026 | DcF9Be7yZkG | collab | "One crore വീട് 58 lakhs ഉണ്ടാക്കി" |
| 358,715 | 2 Apr 2025 | DH8U1U0zpHC | collab | "7 cent, 2000sqft, 4 bedroom വീട് ... 36 ലക്ഷം ... 5 മാസം" |
| 320,395 | 27 Aug 2026 | DciyMLlzXi5 | collab | "29.5 ലക്ഷം ... interior work ഉൾപ്പെടെ" |
| 318,828 | 21 Feb 2025 | DGVYJ-hzrwN | collab | "35 ലക്ഷം രൂപയ്ക്ക് 2000 sqft വീട് ... 5 മാസം" |
| 312,966 | 24 Oct 2025 | DQMPToNDkxJ | Hiline | "From blueprint to reality, made possible by Hiline developers!" |
| 295,919 | 8 Feb 2025 | DFzQ0hVKz43 | Hiline | "We met the deadline of 5 month. Here is the 36 lakh project by hiline." |
| 150,668 | 24 Apr 2025 | DI0-TW3xO4K | collab | same 36 lakh / 5 months hook |
| 139,528 | 31 Dec 2025 | DS66vl9kVMw | Hiline | "Completed Project" (names the homeowner: don't repeat) |
| 119,169 | 25 Jun 2024 | C8o06PzSLSi | Hiline | "Your dream home is not just dream anymore." |

### 4.6 What the content is (by era, from captions and covers)

- **Feb to Jun 2024:** home tours with a price hook in the first second ("47 LAKHS" over the finished house), interior makeovers "for just 14 lakhs", testimonials, a presenter walking the viewer through. The 1.3M reel is from this run.
- **Jun to Aug 2024 and Feb to Apr 2025:** **collabs with local house-hunting creators** built around one hook, "a 2,000 sq ft, 4-bedroom home for 36 lakh in 5 months" (five collab reels from one creator, 733,508 plays in Mar to Apr 2025 alone, after another creator's 318,828 in Feb), next to Hiline's own "We met the deadline of 5 month" tour (296K).
- **Aug to Oct 2024:** advice reels ("Don't start construction without checking off these must-haves", "Is six months enough?").
- **Jan 2025:** testimonials and completed-home posts.
- **May to Aug 2025:** a steady tips series (roofs, wall finishes, kitchen countertops, plywood vs solid wood) with keyword "Tags:" lines, a new contact number and the villa-project reel (29 Jul 2025).
- **Oct 2025 to Jan 2026:** completed-home tours, client reviews, new-project starts and the Malikkadavu villa ceremony.
- **Aug to Sep 2026:** a new heavy run of budget-home hooks ("29.5 lakhs") and interior collabs. Probably not ours (the brief is past tense and the current site isn't ours): **founder to confirm**.

The style differences between eras suggest more than one team has run the account. Show only reels the founder confirms as ours as "our work"; everything else is "Hiline's Instagram".

---

## 5. Meta Ad Library

Checked 30 Sep 2026 10:12 IST, country India, all ads, logged out (the UI loaded in Malayalam):

- Exact phrase "hiline developers": ~2 results. One active ad by the page **Hiline Construction**, Library ID 28719985884302477, running since **26 Sep 2026** on Facebook, Instagram, Messenger and WhatsApp: a 55-second villa video, "Hiline Developers presents exclusive modern villas starting at just ₹64 Lakhs! Enjoy unmatched privacy, superior construction quality, and seamless connectivity in central Calicut." → WhatsApp, headline "Villas that suits your budget | Hiline Developers", "Prime location | Premium construction | Book a site visit today."
- Keyword "hiline": ~6 results, the same Hiline ad plus unrelated advertisers.
- Page view `view_all_page_id=100091497624893`: no ads matched (the Library's page id differs from the profile id, or the filter excluded it).
- **India keeps no archive of inactive commercial ads** (only political/issue ads), so the ads from our time can't be shown or counted from the Library. Describe ads only from our own files if the founder shares them.

---

## 6. SERP checks

Web search tool, US index (not Google India), 30 Sep 2026:

| Query | What ranks (top of list) | Hiline? |
|---|---|---|
| hiline developers | 1 Instagram @hiline.developers · 2 Yelp (HiLine Homes, US) · 3 hilinedevelopers.com · then US HiLine Homes listings | IG #1, site #3 |
| hiline developers calicut | 1 Facebook "Hiline Construction" · 2 Hilite Mall (Wikipedia) · 3 HiLITE Business Park · 4 hilinedevelopers.com · about, construction-company-calicut, FB "HiLine Constructions" (another page), IG, a LinkedIn profile | FB #1, site #4 |
| hiline developers kozhikode | 1 HiLITE Business Park · 2 hilinedevelopers.com · 3 JustDial "HILINE Developers in Pantheerankavu" · HiLITE Realty · JustDial lists · /projects · /about | site #2 |
| hiline builders | US only: Hiline Builders Inc. (Fair Oaks, CA), HiLine Homes | absent |
| hiline builders kozhikode | 1 HiLITE Business Park · 2 hilinedevelopers.com · 3 JustDial · /about · hilineconstructions.com (different firm) | site #2 |
| hiline construction calicut reviews | FB Hiline Construction · US firms · hilinedevelopers.com · MouthShut "HILINE DEVELOPERS - CALICUT" | yes |
| villas in calicut | HiLITE Springdale Villas · 99acres · cozycozy rentals · Malabar Developers (Green County) · Hyba Developers (a "top 6 luxury villas" post) · Q Developers · thithithara | **absent** |

Takeaways: the brand SERP is thin and polluted by HiLITE and US namesakes, so a case study titled "Hiline Developers ..." can reasonably rank for brand + "case study" and help "hiline developers calicut". Don't target "villas in calicut" (a Hiline head term, not ours). JustDial and Hyba show that villa buyers in Calicut compare on price per sq ft, location and plot size in cents, which matches Hiline's own hooks.

---

## 7. Screens exported to `public/case-studies/hiline/`

All sharp WebP q80, ≤ 106 KB each, **6 files, 495,230 bytes (about 484 KB) in total** (budget 12 MB). Faces of the presenters and the families' house nameplates are blurred. No children appear. Stock photos: none.

| File | Size | What it is | Suggested alt · caption |
|---|---|---|---|
| `hiline-ig-profile-2026-09-30.webp` | 1600×700, 44 KB | Logged-out desktop profile header, captured 30 Sep 2026 10:19 IST: navy HILINE logo, 28.5k followers, 2 following, bio, hilinedevelopers.com link, six highlights (icons + one house + one interior) | "Instagram profile of @hiline.developers on 30 Sep 2026: Hiline Developers, 28.5k followers, bio Building quality spaces with precision and excellence" · "Instagram, 30 Sep 2026" |
| `hiline-reel-47-lakh-home-2024-06-28.webp` | 720×1280, 104 KB | Opening frame of reel C8wCFNByQYe (28 Jun 2024, 1,300,520 plays): a finished two-storey home, "47 LAKHS" caption bar, presenter (face blurred) | "Opening frame of a Hiline home-tour reel: a finished two-storey house behind a stone courtyard, with the caption 47 lakhs" · "Hiline's most-watched reel, 28 Jun 2024: 1.3 million plays on 30 Sep 2026" |
| `hiline-reel-living-room-2024-06-25.webp` | 720×1280, 39 KB | Frame at 9 s of reel C8o06PzSLSi (25 Jun 2024, 119,169 plays): double-height living and dining room, kitchen behind a wooden shelf wall. No people | "Inside a Hiline-built home: a double-height living room, dining table and kitchen with an orange feature wall" |
| `hiline-reel-36-lakh-home-2025-02-08.webp` | 720×1280, 106 KB | Frame at 5 s of reel DFzQ0hVKz43 (8 Feb 2025, 295,919 plays): white and grey two-storey home with solar panels, "36 lakh" title; presenter's face and the family's nameplate blurred | "A finished Hiline home with solar panels on the roof and the title 36 lakh" · "Built in five months, per the reel: 8 Feb 2025, 295,919 plays on 30 Sep 2026" |
| `hiline-reel-blueprint-to-reality-2025-10-24.webp` | 1280×720, 105 KB | Opening frame of reel DQMPToNDkxJ (24 Oct 2025, 312,966 plays): a two-storey home dressed with flowers for its handover, glass balcony, stone cladding; gate plaque blurred | "A new Hiline home decorated with flowers on handover day, with a glass balcony and stone cladding" |
| `hiline-reel-covers-2024-2025.webp` | 1096×640, 86 KB | Three reel covers as Instagram shows them, left to right: 25 Jun 2024 (119K), 28 Jun 2024 (1.3M), 8 Feb 2025 (296K). Presenter's face in the first blurred | "Three Hiline home-tour reel covers: a house front, a double-height living room and a white two-storey home" · "Reels on Hiline's Instagram, with plays as of 30 Sep 2026" |

Captions must say "Hiline's reel", not "our reel", until the founder confirms which reels we made. If he confirms the 2024 to early-2025 run, the captions can switch to "A reel from our run".

Not exported, on purpose: collab creators' covers (their faces), the villa-project reel (office skit with staff), the Dec 2025/Jan 2026 posts that name homeowners, and the current website.

Video: the reel MP4s are 720×1280, 30 fps, 38 to 103 s (scratchpad `hiline/vid/`). If the builder wants a muted preview, cut ≤ 12 s at 540×960 with the Swift AVAssetWriter tool (docs/research/ai-videos.md), ≤ 2.5 MB, poster first. Only for a reel the founder confirms as ours.

---

## 8. The case study

### 8.1 Identity

| Field | Proposal |
|---|---|
| slug | `hiline-developers` → `/case-studies/hiline-developers` |
| name | Hiline Developers |
| org | Hiline Developers |
| url / urlLabel | `https://www.instagram.com/hiline.developers/` · "@hiline.developers" (like Willmount: the proof lives there, and the current site isn't ours) |
| kind / status | Client · Live |
| tagline (H1 line 2) | "From a first website to villa sales for a Calicut builder" (57 characters) |
| H1 | "Hiline Developers" + tagline, server-rendered, one H1 |
| oneLiner (160) | "The first website, then the ads and Instagram for a Calicut home builder: reels with 2 million+ views and enquiries that turned into sales, as our team reports." |
| SEO title | **"Hiline Developers, Calicut: builder marketing"** (45 → 58 with " \| Marketlube"). Alt: "Hiline Developers case study: builder marketing" (47 → 60) |
| SEO description | **"Hiline Developers, Calicut: we built its first website, then ran its ads and Instagram. Our team reports 2 million+ views, steady enquiries and villa sales."** (156 characters) |
| industry | `{ label: "Real Estate", slug: "real-estate" }` |
| services | `["social-media-marketing", "performance-marketing", "video-production", "web-development"]` (drop video if the founder says the reels were shot by Hiline or creators) |
| markets | `["kerala"]` |
| color / ink | Hiline navy `#023052` / `#ffffff` (flat block, no gradient) |
| word | `{ big: "2M+", small: "Instagram views, reported by our team" }` |
| hero | `hiline-ig-profile-2026-09-30.webp` (caption "Instagram, 30 Sep 2026") |
| heroSide | `hiline-reel-47-lakh-home-2024-06-28.webp` |
| cover | Cloudinary `hilineLaptop` is square and ours; for the hub card use the profile header or the covers strip |
| facts | Client: "Hiline Developers, Pantheerankavu, Kozhikode" · Builds: "Homes and villas across Kerala, plus interiors" · Our work: "First website, ads, social media management" · Instagram: "28,555 followers on 30 Sep 2026" |

### 8.2 Chapters (story order)

1. **The builder** · "A Calicut builder whose buyers decide on Instagram." Hiline builds homes and villas for families across Kerala from its office on the NH bypass at Pantheerankavu, and does interiors and property management (its own words: 100+ projects). Buyers are families, many deciding from the Gulf (the angle of our first site), and they judge a builder by finished homes long before a site visit. Tile: `{ big: "100+", small: "homes and buildings, in Hiline's own count" }` or a points list of towns from its site (no homeowner names).
2. **The first website** · "Hiline's first website, built to sell the dream first." Image `hilineLaptop` + second `hilineMobile` (Cloudinary). Copy from real.ts: "Your Dream Place" hero, projects as a gallery, property management explained. "Live by December 2024 (Wayback Machine). Hiline has since moved to a new site built by another team." Link: `/work/hiline-website`.
3. **The marketing engine** · "Home tours, price hooks and a place to send every enquiry." What we ran: Instagram (strategy, reels, posting), Meta ads, social media management, enquiries routed to calls and WhatsApp. Describe content types only as the founder confirms them (the eras in §4.6 are the menu: home tours that open on the finished house and its price, "built in five months" proof, creator collabs, testimonials, advice reels). Image: `hiline-reel-covers-2024-2025.webp`.
4. **Instagram reach** · "Millions of plays on homes Hiline actually built." Public: 140 reels, 6,265,077 plays; Hiline's own 120 reels, 3,739,012; the top home tour 1,300,520 (28 Jun 2024); 28,555 followers (all on 30 Sep 2026). Reported: 2 million+ organic views from our work. Once the window is confirmed, add the window sum (§4.4). Images: `hiline-reel-47-lakh-home-2024-06-28.webp` + `hiline-reel-living-room-2024-06-25.webp` (or the 36 lakh frame).
5. **Enquiries and villa sales** · "Enquiries that turned into homes, and villas that sold." Reported by our team, in the founder's words: a strong flow of organic enquiries, **most of which converted**, and help selling Hiline's villa projects. No percentages, counts, prices or project names. If confirmed: "including its villa project in Malikkadavu, Kozhikode" (Hiline's own post names the place, 28 Dec 2025). Image: `hiline-reel-blueprint-to-reality-2025-10-24.webp` (only if that reel falls in our window; else the 36 lakh frame).
6. **What's next** (optional, conditional) · the hand-off from reel to site visit: every enquiry tagged by source, a villa page per project, K-RERA details on every ad (ties to the real-estate industry page FAQ).

Phones: keep 2 chapters in flow (default), the rest on the rail.

### 8.3 Stats row

| value | label | source | asOf |
|---|---|---|---|
| 28,555 | Instagram followers | Instagram profile data | 30 Sep 2026 |
| 1,300,520 | plays on Hiline's most-watched home tour (28 Jun 2024) | Instagram public view count | 30 Sep 2026 |
| 3,739,012 | plays across 120 reels Hiline posted | Instagram public view counts | 30 Sep 2026 |
| 2M+ | organic Instagram views from our work | Reported by our team | dates not yet published |

statsTitle: "Public counts first, then what our team reports" (the Willmount pattern). If the founder confirms the window, replace row 3 with the window sum.

proofTitle: "Instagram's own counts, checked on 30 Sep 2026."

proofNote (draft): "Follower and view counts come from Instagram's public data for @hiline.developers, read logged out on 30 Sep 2026 at 10:12 IST; they include collab reels shared with other accounts and reels posted after our work, and Instagram doesn't show which views were paid. The 2 million+ organic views, the enquiries that mostly converted and the villa sales are reported by our team; we don't publish Hiline's sales numbers."

rankings: `[]` (no ranking claims).

### 8.4 JSON-LD (site @graph style, `src/lib/seo.ts`)

Article + BreadcrumbList as the other studies. `about` = Organization (`entity`): name "Hiline Developers", alternateName ["Hiline Construction", "Hiline Builders"], url `https://www.hilinedevelopers.com/` (their site, fine as the org's URL; not claimed as ours), sameAs [`https://www.instagram.com/hiline.developers/`, `https://www.facebook.com/HilineConstruction/`], address { locality "Kozhikode", region "Kerala", country "IN" } (no street), slogan "Building Your Tomorrow". **No** AggregateRating, Review, Offer or VideoObject. published/modified = the real ship date.

### 8.5 Links in

- `/industries/real-estate`: IndustryCases picks it up via `industry.slug` (real estate is already indexable with 2 real projects; this adds the first case study).
- `/services/social-media-marketing`, `/services/performance-marketing`, `/services/video-production` (if kept), `/services/web-development` (via `services`).
- `/work/hiline-website`: add a "Read the full story" link to the case study (and `related` on the case study back to the project).
- MegaMenu real-estate look (`MegaMenu.tsx:148`) and the home client logo link (`extra/clients.ts:11`) can point to the case study instead of the project.
- `/case-studies` hub, "next story" order, `llms.txt`, sitemap (automatic if indexable).
- Optional: the VONA or Willmount study as the related Instagram story.

### 8.6 SEO-KEYWORDS.md row (draft for §1.1)

| `/case-studies/hiline-developers` | NEW (30 Sep 2026) | hiline developers | hiline developers calicut · hiline developers kozhikode · hiline construction calicut · hiline builders kozhikode · hiline developers case study · real estate marketing case study kerala · builder instagram marketing kerala | Hiline Developers, Calicut: builder marketing (45) | P1 (brand) | Client brand page. H1 "Hiline Developers" + "From a first website to villa sales for a Calicut builder". First website (live by Dec 2024, Wayback) is ours; the current hilinedevelopers.com is not and is never shown. IG counts public on 30 Sep 2026; 2M+ organic views, "most converted" and villa sales "Reported by our team". `about` Organization with sameAs IG + facebook.com/HilineConstruction only (their site's JSON-LD points at a Lahore namesake). Never "HiLITE". Links in: `/industries/real-estate`, social, performance, video, web pillars, `/work/hiline-website`, hub, llms.txt |

---

## 9. Guardrails (don't claim)

- Don't show, link as ours, or describe the current hilinedevelopers.com. Don't name its maker.
- Don't call any specific reel "ours" until the founder confirms; don't claim we shot the videos, designed the homes (a 2024 caption credits an outside designer studio) or worked with the creators.
- No window sum, start or end date, follower growth, reach, engagement rate, enquiry count, conversion %, sales count, villa name or price as our result.
- "Organic" only inside the labelled reported line (never in the tagline, oneLiner, SEO title/description or facts).
- No homeowner, staff, creator or founder names. No phone numbers, emails or street address.
- No ReelsBuddy mention, no fees.
- No em dashes or spaced en dashes in any visible string.
- **30 Sep content audit (evidence, for the founder's answer to §10 Q2):** the video key visual `videoKV` (Cloudinary `v1738040658/VideoProduction_2_zvlnlj.png`, uploaded to Marketlube's own Cloudinary on 28 Jan 2025, Last-Modified checked 1 Oct 2026) shows Hiline's "Stunning 47 lakh house" reel on one of its phones, beside two @willmount_ reels and a Skymark reel. The old marketlube.in uses it in its video production section (its JS bundle, checked 1 Oct 2026). That suggests the reel was portfolio work, but it is not a confirmation, so the guardrail above stands. Default applied: the blog cover of /blog/short-form-video-formats-gulf no longer uses the visual under a "Marketlube work" caption (it shows our Meta video ads for VONA). `videoKV` still appears as the video production service art and in the work slides (area A/B: flagged in the fix report).

---

## 10. Questions only the founder can answer

1. **Which months did we run Hiline's Instagram and ads** (start and end)? This decides the publishable window sum (§4.4) and which reels are "ours".
2. Which reels did we make or edit? Specifically: the 28 Jun 2024 "47 lakh house" tour (1.3M), the 8 Feb 2025 "36 lakh in 5 months" tour (296K), and the creator collabs of Jun 2024 to Apr 2025. Did we set up the creator collabs?
3. Did we shoot the videos (video production service) or only plan, edit and post?
4. When did we build and launch the first website? (Wayback: live by 13 Dec 2024.) Built with React (Vite), not Next.js: OK to correct `stackUnverified`?
5. Which villa project(s) did we help sell: the Malikkadavu villas (Hiline's own post, 28 Dec 2025; a Jul 2025 listing in Morikkara, Malikkadavu)? May we name the place?
6. Where did the enquiries come in (DMs, WhatsApp, calls, the website form)? Any number Hiline would approve publishing (enquiries, site visits, homes sold)?
7. Did the ads include Meta click-to-WhatsApp or lead forms? Any creatives we can show from our own files (the Ad Library in India keeps no inactive ads)?
8. Is the 2M+ figure from Instagram Insights (organic only) for our period? A dated Insights screenshot would let us label it "checked".
9. Does Hiline approve the case study and the use of its reel frames?

---

## Appendix: all 140 reels on @hiline.developers (Instagram public counts, 30 Sep 2026 10:11 IST)

"First posted by" = Hiline, or a collab reel first posted by another account (not named here). Dates are IST, from the media id, matching `taken_at` wherever the reel page was read.

| # | Posted (IST) | Reel | First posted by | Plays | Likes | Comments |
|---|---|---|---|---:|---:|---:|
| 1 | 2023-02-13 | [ColcFfng59e](https://www.instagram.com/reel/ColcFfng59e/) | Hiline | 4,441 | 85 | 3 |
| 2 | 2023-02-27 | [CpJkNYMgDGP](https://www.instagram.com/reel/CpJkNYMgDGP/) | Hiline | 2,432 | 13 | 0 |
| 3 | 2023-03-31 | [CqcNnd6BXHT](https://www.instagram.com/reel/CqcNnd6BXHT/) | Hiline | 4,847 | 3 | 5 |
| 4 | 2023-03-31 | [CqdcPtLhNVW](https://www.instagram.com/reel/CqdcPtLhNVW/) | Hiline | 3,749 | 3 | 2 |
| 5 | 2023-04-01 | [CqfH50shLa3](https://www.instagram.com/reel/CqfH50shLa3/) | Hiline | 3,018 | 36 | 0 |
| 6 | 2023-04-02 | [CqgTyx_h7ed](https://www.instagram.com/reel/CqgTyx_h7ed/) | Collab (another account) | 5,334 | 303 | 1 |
| 7 | 2023-04-04 | [CqnmiSXhCCz](https://www.instagram.com/reel/CqnmiSXhCCz/) | Hiline | 2,895 | 32 | 0 |
| 8 | 2023-04-07 | [CqumKMMBuji](https://www.instagram.com/reel/CqumKMMBuji/) | Hiline | 2,419 | 18 | 1 |
| 9 | 2023-04-15 | [CrDBgOMBuIO](https://www.instagram.com/reel/CrDBgOMBuIO/) | Hiline | 4,009 | 35 | 0 |
| 10 | 2023-04-15 | [CrEBIAMhblF](https://www.instagram.com/reel/CrEBIAMhblF/) | Hiline | 7,022 | 107 | 3 |
| 11 | 2023-04-30 | [Crp5YmfhFNe](https://www.instagram.com/reel/Crp5YmfhFNe/) | Hiline | 3,131 | 27 | 1 |
| 12 | 2023-05-18 | [CsY-AUIguwu](https://www.instagram.com/reel/CsY-AUIguwu/) | Hiline | 2,986 | 24 | 0 |
| 13 | 2023-06-21 | [CtvNCswgXGy](https://www.instagram.com/reel/CtvNCswgXGy/) | Hiline | 3,487 | 25 | 0 |
| 14 | 2023-07-13 | [Cun7CvwguTg](https://www.instagram.com/reel/Cun7CvwguTg/) | Hiline | 3,642 | 25 | 0 |
| 15 | 2023-07-16 | [CuwotxKgjlG](https://www.instagram.com/reel/CuwotxKgjlG/) | Hiline | 5,394 | 82 | 2 |
| 16 | 2023-08-08 | [CvsKYyZNJa7](https://www.instagram.com/reel/CvsKYyZNJa7/) | Hiline | 4,963 | 51 | 1 |
| 17 | 2023-11-10 | [Czdg7DASUUF](https://www.instagram.com/reel/Czdg7DASUUF/) | Hiline | 5,267 | 23 | 0 |
| 18 | 2023-11-28 | [C0LndNyyo5N](https://www.instagram.com/reel/C0LndNyyo5N/) | Hiline | 8,856 | 221 | 10 |
| 19 | 2023-12-05 | [C0eESttJlK7](https://www.instagram.com/reel/C0eESttJlK7/) | Hiline | 5,862 | 22 | 0 |
| 20 | 2023-12-05 | [C0ecV99JOmi](https://www.instagram.com/reel/C0ecV99JOmi/) | Hiline | 7,545 | 44 | 0 |
| 21 | 2024-02-03 | [C24o6SFSkP7](https://www.instagram.com/reel/C24o6SFSkP7/) | Hiline | 9,806 | 134 | 25 |
| 22 | 2024-02-09 | [C3IJ-YkS405](https://www.instagram.com/reel/C3IJ-YkS405/) | Hiline | 11,031 | 190 | 10 |
| 23 | 2024-02-19 | [C3hBpUAhZzY](https://www.instagram.com/reel/C3hBpUAhZzY/) | Hiline | 13,047 | 199 | 16 |
| 24 | 2024-02-23 | [C3rj1MQSAdd](https://www.instagram.com/reel/C3rj1MQSAdd/) | Hiline | 12,272 | 139 | 5 |
| 25 | 2024-05-28 | [C7gYhOKqijA](https://www.instagram.com/reel/C7gYhOKqijA/) | Hiline | 16,027 | 196 | 5 |
| 26 | 2024-06-10 | [C8CJXv9Sl9G](https://www.instagram.com/reel/C8CJXv9Sl9G/) | Hiline | 12,319 | 137 | 0 |
| 27 | 2024-06-13 | [C8JLC92S31Q](https://www.instagram.com/reel/C8JLC92S31Q/) | Hiline | 12,505 | 189 | 2 |
| 28 | 2024-06-14 | [C8MZSJkyeOg](https://www.instagram.com/reel/C8MZSJkyeOg/) | Hiline | 12,962 | 71 | 0 |
| 29 | 2024-06-19 | [C8ZYFx9KGls](https://www.instagram.com/reel/C8ZYFx9KGls/) | Hiline | 13,597 | 59 | 2 |
| 30 | 2024-06-25 | [C8o06PzSLSi](https://www.instagram.com/reel/C8o06PzSLSi/) | Hiline | 119,169 | 2,138 | 15 |
| 31 | 2024-06-28 | [C8vx_myy41O](https://www.instagram.com/reel/C8vx_myy41O/) | Collab (another account) | 70,863 | 1,039 | 3 |
| 32 | 2024-06-28 | [C8wCFNByQYe](https://www.instagram.com/reel/C8wCFNByQYe/) | Hiline | 1,300,520 | 37,106 | 170 |
| 33 | 2024-07-03 | [C883q9Hyqiw](https://www.instagram.com/reel/C883q9Hyqiw/) | Hiline | 14,724 | 65 | 0 |
| 34 | 2024-07-13 | [C9WQ3cPSEc4](https://www.instagram.com/reel/C9WQ3cPSEc4/) | Collab (another account) | 378,178 | 8,839 | 61 |
| 35 | 2024-08-04 | [C-PDCbVShx5](https://www.instagram.com/reel/C-PDCbVShx5/) | Collab (another account) | 59,764 | 678 | 5 |
| 36 | 2024-08-10 | [C-eZ7syy1Kv](https://www.instagram.com/reel/C-eZ7syy1Kv/) | Hiline | 8,350 | 43 | 2 |
| 37 | 2024-08-24 | [C_DBA08Kdvy](https://www.instagram.com/reel/C_DBA08Kdvy/) | Hiline | 6,660 | 48 | 2 |
| 38 | 2024-09-13 | [C_2lz1yqeAu](https://www.instagram.com/reel/C_2lz1yqeAu/) | Hiline | 6,312 | 71 | 2 |
| 39 | 2024-10-03 | [DAqU7DSKieK](https://www.instagram.com/reel/DAqU7DSKieK/) | Hiline | 7,604 | 83 | 0 |
| 40 | 2025-01-03 | [DEXJ7nWtWJH](https://www.instagram.com/reel/DEXJ7nWtWJH/) | Hiline | 8,809 | 123 | 6 |
| 41 | 2025-01-09 | [DEmLFuoCvix](https://www.instagram.com/reel/DEmLFuoCvix/) | Hiline | 6,142 | 57 | 4 |
| 42 | 2025-01-29 | [DFZj8U8swNH](https://www.instagram.com/reel/DFZj8U8swNH/) | Hiline | 10,371 | 182 | 6 |
| 43 | 2025-01-30 | [DFc5FcGv77m](https://www.instagram.com/reel/DFc5FcGv77m/) | Hiline | 10,677 | 96 | 0 |
| 44 | 2025-02-08 | [DFzQ0hVKz43](https://www.instagram.com/reel/DFzQ0hVKz43/) | Hiline | 295,919 | 4,629 | 43 |
| 45 | 2025-02-21 | [DGVYJ-hzrwN](https://www.instagram.com/reel/DGVYJ-hzrwN/) | Collab (another account) | 318,828 | 9,582 | 83 |
| 46 | 2025-03-12 | [DHGQC6FRtS8](https://www.instagram.com/reel/DHGQC6FRtS8/) | Collab (another account) | 102,916 | 1,339 | 30 |
| 47 | 2025-03-15 | [DHNUAxwoWSd](https://www.instagram.com/reel/DHNUAxwoWSd/) | Hiline | 3,451 | 26 | 5 |
| 48 | 2025-03-17 | [DHTIG_yTajJ](https://www.instagram.com/reel/DHTIG_yTajJ/) | Collab (another account) | 40,121 | 421 | 6 |
| 49 | 2025-03-20 | [DHa2awVI0Ju](https://www.instagram.com/reel/DHa2awVI0Ju/) | Collab (another account) | 81,088 | 860 | 12 |
| 50 | 2025-04-02 | [DH8U1U0zpHC](https://www.instagram.com/reel/DH8U1U0zpHC/) | Collab (another account) | 358,715 | 4,603 | 25 |
| 51 | 2025-04-24 | [DI0-TW3xO4K](https://www.instagram.com/reel/DI0-TW3xO4K/) | Collab (another account) | 150,668 | 1,921 | 11 |
| 52 | 2025-05-14 | [DJozdaktXik](https://www.instagram.com/reel/DJozdaktXik/) | Hiline | 3,005 | 15 | 0 |
| 53 | 2025-05-22 | [DJ8UguQvtx2](https://www.instagram.com/reel/DJ8UguQvtx2/) | Hiline | 2,044 | 12 | 0 |
| 54 | 2025-05-23 | [DJ_kyxXtKaL](https://www.instagram.com/reel/DJ_kyxXtKaL/) | Hiline | 1,932 | 11 | 0 |
| 55 | 2025-05-27 | [DKKDao4NpxX](https://www.instagram.com/reel/DKKDao4NpxX/) | Hiline | 2,089 | 15 | 0 |
| 56 | 2025-06-13 | [DK106PtNsbJ](https://www.instagram.com/reel/DK106PtNsbJ/) | Hiline | 2,037 | 12 | 1 |
| 57 | 2025-06-18 | [DLCn8x9hc9V](https://www.instagram.com/reel/DLCn8x9hc9V/) | Hiline | 2,736 | 11 | 0 |
| 58 | 2025-06-21 | [DLJng1nI8Ev](https://www.instagram.com/reel/DLJng1nI8Ev/) | Hiline | 2,435 | 10 | 0 |
| 59 | 2025-06-24 | [DLSCErjv8CV](https://www.instagram.com/reel/DLSCErjv8CV/) | Hiline | 2,420 | 10 | 0 |
| 60 | 2025-06-26 | [DLXTOZEOFJ2](https://www.instagram.com/reel/DLXTOZEOFJ2/) | Hiline | 2,127 | 21 | 2 |
| 61 | 2025-06-27 | [DLZszgFM_C9](https://www.instagram.com/reel/DLZszgFM_C9/) | Hiline | 7,567 | 85 | 0 |
| 62 | 2025-06-30 | [DLhh5hdSUrk](https://www.instagram.com/reel/DLhh5hdSUrk/) | Hiline | 2,483 | 60 | 0 |
| 63 | 2025-07-24 | [DMfSKNxqxQd](https://www.instagram.com/reel/DMfSKNxqxQd/) | Hiline | 6,527 | 239 | 0 |
| 64 | 2025-07-27 | [DMnWiJCyD-6](https://www.instagram.com/reel/DMnWiJCyD-6/) | Hiline | 96,352 | 312 | 2 |
| 65 | 2025-07-29 | [DMsRdr4R-1O](https://www.instagram.com/reel/DMsRdr4R-1O/) | Hiline | 23,763 | 121 | 1 |
| 66 | 2025-07-31 | [DMxbJLfJm0p](https://www.instagram.com/reel/DMxbJLfJm0p/) | Hiline | 2,763 | 17 | 1 |
| 67 | 2025-08-19 | [DNiMHgbqIa8](https://www.instagram.com/reel/DNiMHgbqIa8/) | Hiline | 6,885 | 120 | 0 |
| 68 | 2025-08-21 | [DNnY028tuj9](https://www.instagram.com/reel/DNnY028tuj9/) | Hiline | 51,374 | 1,675 | 0 |
| 69 | 2025-08-27 | [DN24gPTXvRZ](https://www.instagram.com/reel/DN24gPTXvRZ/) | Hiline | 22,841 | 101 | 0 |
| 70 | 2025-10-24 | [DQMPToNDkxJ](https://www.instagram.com/reel/DQMPToNDkxJ/) | Hiline | 312,966 | 159 | 0 |
| 71 | 2025-10-27 | [DQT6PmnlEFo](https://www.instagram.com/reel/DQT6PmnlEFo/) | Hiline | 81,830 | 35 | 4 |
| 72 | 2025-11-07 | [DQwO4EqD6fi](https://www.instagram.com/reel/DQwO4EqD6fi/) | Hiline | 16,746 | 21 | 0 |
| 73 | 2025-11-08 | [DQyzu4Zk5V0](https://www.instagram.com/reel/DQyzu4Zk5V0/) | Hiline | 4,025 | 54 | 0 |
| 74 | 2025-12-17 | [DSXa9BekZMw](https://www.instagram.com/reel/DSXa9BekZMw/) | Hiline | 3,484 | 71 | 5 |
| 75 | 2025-12-25 | [DSr52e2EX8r](https://www.instagram.com/reel/DSr52e2EX8r/) | Hiline | 2,403 | 28 | 0 |
| 76 | 2025-12-28 | [DSzuGW-kfpq](https://www.instagram.com/reel/DSzuGW-kfpq/) | Hiline | 2,403 | 22 | 0 |
| 77 | 2025-12-31 | [DS66vl9kVMw](https://www.instagram.com/reel/DS66vl9kVMw/) | Hiline | 139,528 | 65 | 2 |
| 78 | 2026-01-08 | [DTQC9g7DIK0](https://www.instagram.com/reel/DTQC9g7DIK0/) | Hiline | 34,807 | 94 | 7 |
| 79 | 2026-01-17 | [DTnVvQcDM0T](https://www.instagram.com/reel/DTnVvQcDM0T/) | Hiline | 3,264 | 47 | 2 |
| 80 | 2026-01-24 | [DT4QPwPEUW4](https://www.instagram.com/reel/DT4QPwPEUW4/) | Hiline | 19,568 | 182 | 4 |
| 81 | 2026-01-30 | [DUIEPTIEdli](https://www.instagram.com/reel/DUIEPTIEdli/) | Hiline | 4,990 | 37 | 1 |
| 82 | 2026-02-08 | [DUe3WJTEV9w](https://www.instagram.com/reel/DUe3WJTEV9w/) | Hiline | 3,147 | 34 | 0 |
| 83 | 2026-02-17 | [DU2FXYXETQ2](https://www.instagram.com/reel/DU2FXYXETQ2/) | Hiline | 1,762 | 13 | 0 |
| 84 | 2026-02-21 | [DVAvLZHEVxk](https://www.instagram.com/reel/DVAvLZHEVxk/) | Hiline | 2,253 | 16 | 0 |
| 85 | 2026-02-23 | [DVGUzdRCUB9](https://www.instagram.com/reel/DVGUzdRCUB9/) | Hiline | 5,591 | 112 | 12 |
| 86 | 2026-02-25 | [DVLCPYxkXHg](https://www.instagram.com/reel/DVLCPYxkXHg/) | Hiline | 1,785 | 15 | 0 |
| 87 | 2026-02-25 | [DVLebndDKae](https://www.instagram.com/reel/DVLebndDKae/) | Hiline | 3,604 | 64 | 5 |
| 88 | 2026-02-28 | [DVTQRiUCvik](https://www.instagram.com/reel/DVTQRiUCvik/) | Hiline | 2,142 | 17 | 1 |
| 89 | 2026-03-03 | [DVa8O0DDS0f](https://www.instagram.com/reel/DVa8O0DDS0f/) | Hiline | 1,800 | 11 | 0 |
| 90 | 2026-03-05 | [DVgEsFCDwPO](https://www.instagram.com/reel/DVgEsFCDwPO/) | Hiline | 1,959 | 23 | 0 |
| 91 | 2026-03-06 | [DViqp52jzW8](https://www.instagram.com/reel/DViqp52jzW8/) | Hiline | 2,556 | 18 | 0 |
| 92 | 2026-03-08 | [DVn6APUlERl](https://www.instagram.com/reel/DVn6APUlERl/) | Hiline | 3,776 | 18 | 0 |
| 93 | 2026-04-25 | [DXjZ9bQAks3](https://www.instagram.com/reel/DXjZ9bQAks3/) | Hiline | 3,896 | 51 | 2 |
| 94 | 2026-04-28 | [DXrFFhME_zX](https://www.instagram.com/reel/DXrFFhME_zX/) | Collab (another account) | 23,309 | 295 | 194 |
| 95 | 2026-04-28 | [DXrHrqjjOCr](https://www.instagram.com/reel/DXrHrqjjOCr/) | Hiline | 2,634 | 28 | 0 |
| 96 | 2026-05-02 | [DX1a2z8kY4W](https://www.instagram.com/reel/DX1a2z8kY4W/) | Hiline | 3,245 | 35 | 4 |
| 97 | 2026-05-19 | [DYhMWG9iDIV](https://www.instagram.com/reel/DYhMWG9iDIV/) | Hiline | 56,383 | 150 | 0 |
| 98 | 2026-05-21 | [DYmV89uisgH](https://www.instagram.com/reel/DYmV89uisgH/) | Hiline | 3,285 | 33 | 3 |
| 99 | 2026-05-25 | [DYwiM1qDDQt](https://www.instagram.com/reel/DYwiM1qDDQt/) | Hiline | 4,047 | 81 | 4 |
| 100 | 2026-05-26 | [DYzN42vkfhg](https://www.instagram.com/reel/DYzN42vkfhg/) | Hiline | 2,884 | 35 | 5 |
| 101 | 2026-06-03 | [DZHOzd3gY-U](https://www.instagram.com/reel/DZHOzd3gY-U/) | Hiline | 3,133 | 29 | 1 |
| 102 | 2026-06-07 | [DZSAkCuk3t8](https://www.instagram.com/reel/DZSAkCuk3t8/) | Hiline | 3,158 | 18 | 0 |
| 103 | 2026-06-11 | [DZcantrjiTS](https://www.instagram.com/reel/DZcantrjiTS/) | Hiline | 9,717 | 260 | 0 |
| 104 | 2026-06-16 | [DZpSjPTCnG-](https://www.instagram.com/reel/DZpSjPTCnG-/) | Hiline | 3,777 | 29 | 0 |
| 105 | 2026-06-19 | [DZxA-k8k5OO](https://www.instagram.com/reel/DZxA-k8k5OO/) | Hiline | 5,862 | 57 | 0 |
| 106 | 2026-07-09 | [Dajw0qQEZgF](https://www.instagram.com/reel/Dajw0qQEZgF/) | Hiline | 6,780 | 58 | 0 |
| 107 | 2026-07-11 | [DapBMjzjYTK](https://www.instagram.com/reel/DapBMjzjYTK/) | Hiline | 4,300 | 17 | 0 |
| 108 | 2026-08-10 | [Db2QkyzR8gQ](https://www.instagram.com/reel/Db2QkyzR8gQ/) | Hiline | 562,531 | 11,360 | 0 |
| 109 | 2026-08-13 | [Db-J3yjxvg-](https://www.instagram.com/reel/Db-J3yjxvg-/) | Hiline | 15,445 | 174 | 23 |
| 110 | 2026-08-14 | [DcBgwG-TdVX](https://www.instagram.com/reel/DcBgwG-TdVX/) | Collab (another account) | 30,837 | 231 | 9 |
| 111 | 2026-08-15 | [DcD5HwAzWOg](https://www.instagram.com/reel/DcD5HwAzWOg/) | Hiline | 10,137 | 71 | 8 |
| 112 | 2026-08-16 | [DcF3Aexx9nz](https://www.instagram.com/reel/DcF3Aexx9nz/) | Collab (another account) | 14,022 | 64 | 3 |
| 113 | 2026-08-16 | [DcF9Be7yZkG](https://www.instagram.com/reel/DcF9Be7yZkG/) | Collab (another account) | 370,351 | 5,123 | 60 |
| 114 | 2026-08-17 | [DcJCrCNTXbu](https://www.instagram.com/reel/DcJCrCNTXbu/) | Hiline | 4,727 | 33 | 0 |
| 115 | 2026-08-18 | [DcLxHbTzE0H](https://www.instagram.com/reel/DcLxHbTzE0H/) | Collab (another account) | 24,896 | 140 | 0 |
| 116 | 2026-08-19 | [DcOMVPuzJgI](https://www.instagram.com/reel/DcOMVPuzJgI/) | Hiline | 11,087 | 93 | 2 |
| 117 | 2026-08-19 | [DcOU3VxRxz-](https://www.instagram.com/reel/DcOU3VxRxz-/) | Collab (another account) | 21,729 | 131 | 1 |
| 118 | 2026-08-20 | [DcQ6eIixYMb](https://www.instagram.com/reel/DcQ6eIixYMb/) | Collab (another account) | 27,409 | 164 | 8 |
| 119 | 2026-08-22 | [DcV6qOWzcMQ](https://www.instagram.com/reel/DcV6qOWzcMQ/) | Hiline | 18,446 | 182 | 46 |
| 120 | 2026-08-24 | [DcbEOaAzmL1](https://www.instagram.com/reel/DcbEOaAzmL1/) | Hiline | 77,901 | 450 | 20 |
| 121 | 2026-08-26 | [DcgN3z8z5mc](https://www.instagram.com/reel/DcgN3z8z5mc/) | Hiline | 4,211 | 30 | 0 |
| 122 | 2026-08-27 | [DciyMLlzXi5](https://www.instagram.com/reel/DciyMLlzXi5/) | Collab (another account) | 320,395 | 3,831 | 169 |
| 123 | 2026-08-28 | [DclXZbVzXUG](https://www.instagram.com/reel/DclXZbVzXUG/) | Hiline | 4,209 | 45 | 1 |
| 124 | 2026-08-28 | [DcllqdqTfQW](https://www.instagram.com/reel/DcllqdqTfQW/) | Collab (another account) | 101,932 | 387 | 7 |
| 125 | 2026-08-30 | [DcqhFVQztrk](https://www.instagram.com/reel/DcqhFVQztrk/) | Hiline | 4,800 | 42 | 0 |
| 126 | 2026-09-04 | [Dc2dB9Nx2aa](https://www.instagram.com/reel/Dc2dB9Nx2aa/) | Hiline | 3,296 | 20 | 2 |
| 127 | 2026-09-10 | [DdG1zcnjYRU](https://www.instagram.com/reel/DdG1zcnjYRU/) | Hiline | 2,259 | 8 | 2 |
| 128 | 2026-09-12 | [DdMGNzlkZPs](https://www.instagram.com/reel/DdMGNzlkZPs/) | Hiline | 1,475 | 11 | 1 |
| 129 | 2026-09-16 | [DdV4eBsRjmH](https://www.instagram.com/reel/DdV4eBsRjmH/) | Hiline | 115 | 0 | 0 |
| 130 | 2026-09-16 | [DdV4hh6xFcw](https://www.instagram.com/reel/DdV4hh6xFcw/) | Hiline | 1,841 | 10 | 0 |
| 131 | 2026-09-17 | [DdYydI2vWHQ](https://www.instagram.com/reel/DdYydI2vWHQ/) | Hiline | 131 | 2 | 1 |
| 132 | 2026-09-17 | [DdY3W-lTy7f](https://www.instagram.com/reel/DdY3W-lTy7f/) | Hiline | 2,042 | 21 | 3 |
| 133 | 2026-09-19 | [Ddd5DEEvKS2](https://www.instagram.com/reel/Ddd5DEEvKS2/) | Hiline | 118 | 1 | 0 |
| 134 | 2026-09-19 | [Ddd71wdz1Ug](https://www.instagram.com/reel/Ddd71wdz1Ug/) | Hiline | 1,424 | 10 | 0 |
| 135 | 2026-09-23 | [Ddn-rfkxfU0](https://www.instagram.com/reel/Ddn-rfkxfU0/) | Hiline | 111 | 0 | 0 |
| 136 | 2026-09-23 | [DdoJwZLzjRE](https://www.instagram.com/reel/DdoJwZLzjRE/) | Hiline | 1,295 | 6 | 0 |
| 137 | 2026-09-24 | [Ddq6qo1sPIv](https://www.instagram.com/reel/Ddq6qo1sPIv/) | Hiline | 1,275 | 15 | 1 |
| 138 | 2026-09-25 | [DdtYeCrvaYo](https://www.instagram.com/reel/DdtYeCrvaYo/) | Hiline | 142 | 1 | 0 |
| 139 | 2026-09-25 | [DdtouvVPRYM](https://www.instagram.com/reel/DdtouvVPRYM/) | Collab (another account) | 24,710 | 139 | 2 |
| 140 | 2026-09-29 | [Dd3w4WlGUyS](https://www.instagram.com/reel/Dd3w4WlGUyS/) | Hiline | 885 | 12 | 0 |
