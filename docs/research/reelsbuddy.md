# ReelsBuddy — research note (case page + home section input)

- **Topic:** ReelsBuddy (https://reelsbuddy.co.in) + its internal platform (login.reelsbuddy.co.in)
- **Researcher run date:** 2026-09-28
- **Founder brief (founder-reported, verbatim):** "another product from the house of marketlube, with its internal tools, and ranked on best reel creation agency in kerala keyword as well"
- **Status:** COMPLETE (2026-09-28). Written incrementally during the run, then reordered into this final structure. Ends with the story angle (§7) and the internal-tools feature list (§8).

Legend: **[verified]** = seen by the researcher on the live site or in the screenshots on 2026-09-28 · **[founder-reported]** = claimed by the founder, not independently verified · **[inferred]** = a reasonable reading that nothing states outright.

---

## 0. TL;DR

- **What it is [verified]:** ReelsBuddy ("Reelsbuddy Studios") sells fixed-price short-form video for Kerala businesses: Instagram Reels, product videos and UGC-style ads. It shoots in its own studio on the 4th floor of HiLITE Business Park, Calicut (the same building as Marketlube). Packages run from **₹999** (shoot only) to **₹4,999+** (premium shoot & edit). It also offers presenters who speak Malayalam, English and Hindi, a first-video offer at ₹1,999, raw footage for other agencies from ₹999, a "48-Hour Delivery" claim and a Dubai offer (a sample ad reads "AED199"). Enquiries go to WhatsApp.
- **House of Marketlube [verified]:** the footer reads "© 2026 Reelsbuddy Studios… **A Marketlube Company**", and a "Visit our parent company's website" pill links to marketlube.in.
- **Internal platform [verified from the screenshots and the app's public bundle]:** a mobile-first PWA with five modules:
  - Leads CRM with collections tracking
  - Production board (Scripting → Shooting → Editing)
  - Accounts
  - HR (hiring, public application links, attendance)
  - Sales reports
- **Scale figures safe to cite (28 Sep 2026, non-money):** **5,408 leads · 3,775 videos on sold deals · 2,544+ deals · 4,541 payment receipts · 423 production cards · 706 job applications**. In September 2026 alone: 389 videos (+28%), 288 deals and 246 leads.
- **Founder, 7 Oct 2026:** "Reelsbuddy did over 3000 videos so far. Website is not updated, thats the reality." Cite **"3,000+ videos so far" (reported by our team)**. "500+ videos a month" (from the founder's earlier brief, FOUNDER-CHECKLIST B22) is retired everywhere. It is now the basis for ReelsBuddy's own "Kerala's biggest video production agency by volume" description, which stays its own words, not compared with other agencies. The dashboard figures above (3,775 on sold deals, 389 sold 1 to 28 Sep) stay as dated ERP counts.
- **Money (flagged separately):** ₹1.1 Cr deal value created and ₹86L received, all time. Average deal is about ₹3.2K. September 2026 deal value was ₹11L.
- **Rankings:**
  - Not verified. The WebSearch tool (US index) never showed reelsbuddy.co.in in its roughly top-10 results for 16 non-brand queries.
  - Indian-locale checks failed: Google blocked the request and Bing returned degraded results.
  - The head-term ranking stays **founder-reported**. The homepage is exactly optimised for that term, so the claim is plausible.
- **Risks found:**
  - Every inner URL (`/dubai`, `/kerala/*`, `/blog/*`, `/works`, `/auth`) now serves a "not part of the homepage build yet" stub with **noindex**.
  - There is no real robots.txt or sitemap.
  - Copy is inconsistent: "1000+ brands" vs "1000+ projects".
  - The YouTube handle in the footer looks like an unrelated channel.
  - The studio, gear and presenter imagery looks illustrative rather than real photos.

---

## 1. Public site: what ReelsBuddy is and sells

### 1a. Facts from the HTML and JS bundle (curl, 2026-09-28) [verified]

**Stack:**
- Vite + React single-page app, rendered in the browser. The server HTML holds only a skeleton plus meta tags.
- Tailwind/shadcn-style tokens.
- Supabase backend. Tables the public bundle references: `pricing_plans`, `pricing_plan_videos`, `countries`, `country_blogs`. Pricing is loaded per country.
- PWA manifest: "Reelsbuddy Studios", "Kerala's best reel creation and video production agency."

**Routes in the bundle:** `/` (home), `/pricing`, `/works`, `/landing` and a catch-all `*`.

**Footer:**
- Quick links: Home, Pricing, Blog, Privacy Policy, Sign In. Sign In goes to `/auth`, which is a stub (see §1e); the team app lives at login.reelsbuddy.co.in.
- Services: Reels Production, Video Editing, Product Videos, Social Media.
- Locations: Kochi, Calicut, Thrissur, Trivandrum, **Dubai**.

**Head and meta (SEO):**
- `<title>`: "Best Reel Creation Agency in Kerala | Calicut & Kochi | ₹999 Onwards | Reelsbuddy"
- Meta description: "Reelsbuddy is the best reel creation agency in Kerala with 1000+ projects. Professional video shooting & reels in Calicut, Kochi. Instagram Reels, product videos starting ₹999. Book your studio now!"
- Meta keywords:
  - best reel creation agency in kerala / calicut / kochi
  - reel making agency kerala
  - video production calicut
  - instagram reels kerala
  - affordable video production kerala
  - video shooting kozhikode
  - product video agency kochi
  - social media video agency kerala
  - ugc content creator kerala
  - reels production calicut
- Geo meta: IN-KL, Kozhikode. Canonical: https://reelsbuddy.co.in/. og:site_name: "Reelsbuddy Studios".
- JSON-LD (injected at runtime):
  - `Organization`: sameAs Instagram and YouTube @reelsbuddy; ContactPoint with areaServed **IN + AE**.
  - `WebSite` with SearchAction.
  - `VideoProductionCompany`:
    - Address: 4th Floor, HiLITE Business Park, Thondayad Bypass, Kozhikode 673014.
    - Hours: Mon–Sat 10:00–19:00.
    - **priceRange "₹999 - ₹50000"**.
    - areaServed: Calicut, Kozhikode, Kochi, Ernakulam, Thrissur, Kerala, India.
    - OfferCatalog: Reel Creation, Product Video Production, UGC Content Creation.
  - `FAQPage`.
- ⚠ The schema also declares its own `aggregateRating` of 4.9 from 150 reviews. This is **not verifiable**; do not reuse it on marketlube.in.

**Relationship to Marketlube (verified on the live site):**
- A lazy-loaded `ParentCompanyWidget` reads "Want to know more about what we do? — Visit our parent company's website" and links to **https://www.marketlube.in**.
- The footer carries a "Marketlube" link to marketlube.in and the bottom-bar credit "**A Marketlube Company**". The contact mailbox in the footer is on Marketlube's domain.
- The studio address is **in the same building as Marketlube** (HiLITE Business Park, Calicut, 4th floor).

**Other on-page copy:**
- About section ("WHY KERALA CHOOSES US" / H2 "Best Video Production Agency in Kerala"): "₹20+ Lakhs invested in cinema-grade Sony equipment. Kerala's leading businesses trust us for professional reels, product videos & social media content. Based in Calicut, serving Kochi, Thrissur, Trivandrum & all Kerala cities."
- Marquee chips: 1000+ Projects in Kerala · Sony Cinemaline Equipment · Expert Editors Statewide · ₹999 Starting Price · 48-Hour Delivery · Kochi • Calicut • Thrissur • All Kerala.
- ⚠ **Copy inconsistency:** the meta description says "1000+ **projects**" and the hero says "1000+ **brands** trust us". The founder should confirm which is true before we quote either.
- Gear:
  - Cinema cameras: Sony FX Series, 4K 120fps
  - Premium lenses: G-Master, fast apertures
  - Studio lighting: Aputure, RGB control
  - Audio: wireless lavs, shotgun mics
  - Line: "We invest in the best so your videos look premium."
- Testimonials ("Clients Say — Real stories from Kerala businesses"):
  - 8 short quotes, each signed with a first name and surname plus a city.
  - Clients are tagged Retail, Product, Corporate, Beauty, Real Estate, Jewellery, Food and Fitness.
  - Cities: Calicut, Kochi, Thrissur, Ernakulam, Kozhikode, Malappuram, Kannur, Trivandrum.
  - **These are private individuals, so names are not recorded here. The quotes are unverifiable; do NOT reuse them on marketlube.in.** Use them only as a signal of the client mix.
- Blog ("Our Blog — Latest Insights — Tips, trends, and stories from video production") is backed by `country_blogs`. Four cards:
  - "Finding the Best Video Production Company in Calicut: What to Look For"
  - "Affordable Video Shooting in Calicut: Quality Without the High Price"
  - "Our Studio Space for Video Shoots in Calicut: A Complete Guide"
  - "Why Video Production Equipment Matters: Our Sony Cinemaline Setup"
- Socials: instagram.com/reelsbuddy and youtube.com/@reelsbuddy (see §1d for a caveat).

### 1b. Rendered pass (Playwright/Chrome, 1440×900, 2026-09-28) [verified]

**Page order on `/` (headings as rendered):**
1. Hero (H1 "Best Reel Creation Agency in Kerala") with an auto-playing **vertical-reel carousel**
2. "WHY KERALA CHOOSES US" (H2 "Best Video Production Agency in Kerala"), "Get Your Quote" and the stat marquee
3. Three promo banners (H3s: Pick Your Presenters / Get Your First Video / Agency Raw Footage)
4. "OUR SPACE" (H2 The Studio)
5. H2 Industry-Grade Gear
6. "SIMPLE PRICING" (H2 Pick What Works for You)
7. H2 What Our Clients Say
8. "OUR BLOG" (H2 Latest Insights)
9. Parent-company widget
10. Footer

The page is about 6,300 px tall at 1440 px wide.

**Hero:**
- Gold pill: "Kerala's #1 Reel Creation Agency".
- H1: "Best Reel Creation Agency" with a gold second line, "in Kerala".
- Sub-line: "1000+ brands trust us for professional reels & product videos in Calicut, Kochi & across Kerala. Starting at just ₹999."
- Buttons: gold "See Packages ↓" and outline "Chat With Us" (WhatsApp). Nav: "Works" and "Packages".

**The hero carousel is real sample work:**
- 6 vertical MP4s streamed from Supabase storage, from the "premium-shoot-and-edit" set.
- Clip labels are business names: Tasheel Moral Academy · Graphbea · **Reelsbuddy Dubai** (an "AD-DUBAI" ad) · Big Deals · Catalyst · Reelsbuddy (a "1999 VIDEO" sample).
- File timestamps show they were uploaded Jan–Feb 2026.

**Pricing: 4 public packages (India; `pricing_plans` filtered to country = India):**

| Label | Package | From | One-liner on card |
|---|---|---|---|
| For Agencies | **Shoot Starter** | **₹999+** | "Shoot Only Plan." |
| Popular | **Shoot & Edit** | **₹1,999+** | "Free Models + Essential Shooting & Editing." |
| For Companies | **Standard Shoot & Edit** | **₹2,999+** | "Paid Model + Standard Shooting and Editing." |
| Entrepreneurs | **Premium Shoot & Edit** | **₹4,999+** | "Premium Shooting & Editing." |

- Each card has "View Details", "View Videos" (4 sample reels per plan, vertical 9:16) and a green "Talk to Sales" button (WhatsApp). Below the row: "Explore All Works".
- "View Details" on Shoot & Edit expands inline: "This plan covers Essential shooting and Editing · Clips will be graded & edited accordingly · Choose between Free & Premium Models." [verified]
- The price ladder matches the package names in the internal CRM ("999 / 1999 / 2999 / 4999 Production"), so the public menu and the ops system appear to share one catalogue [inferred].

**Other productised offers:**
- **Presenters:** "Pick Your Presenters — Hindi, English, Malayalam speakers. Faces that connect with your audience." ("Explore Presenters" is a button with no link target.) Models are a priced line item: free models on ₹1,999, a paid model on ₹2,999.
- **Entry offer:** "FIRST VIDEO OFFER — Starting at ₹1,999 — Try us with a professional video at an introductory price."
- **B2B line:** "FOR AGENCIES — Packages from ₹999 — Agency Raw Footage: High-quality raw or color-graded clips for your editing." ReelsBuddy sells shoot capacity to other agencies (white-label).

**Studio ("OUR SPACE"):**
- Line: "A fully-equipped video production studio in Calicut with professional lighting and multiple setups."
- Tiles: Main Studio, Pro Lighting, Content Team, UGC Videos.
- Cards: Studio Location · Working Hours (Mon–Sat 10:00 AM – 7:00 PM) · "Book a Visit — Schedule Visit".

**What it sells, in one line [synthesis]:** fixed-price short-form video (Instagram Reels, product videos, UGC-style ads) shot in its own Calicut studio on Sony FX/Cinemaline kit. Presenters and models are on tap and 48-hour delivery is claimed. Sales happen on WhatsApp at ₹999–₹4,999+ per video (the schema's priceRange goes up to ₹50,000).

**Who it serves:**
- Kerala SMBs: retail, product brands, corporate, beauty (boutiques and salons), real estate, jewellery, restaurants, fitness and education (see §1d).
- Areas: Calicut/Kozhikode, Kochi/Ernakulam, Thrissur, Malappuram, Kannur and Trivandrum.
- Other agencies (raw footage).
- The **UAE**: "Dubai" in the footer, the "Reelsbuddy Dubai" AED 199 ad and schema areaServed AE.

### 1c. Brand look (computed styles + screenshots) [verified]

**Colour:**
- Background `#080808` (hsl 0 0% 3%). Cards hsl 0 0% 6%. Borders hsl 0 0% 18%. Muted text 60% grey.
- Foreground is a warm off-white, `rgb(246,244,238)` (hsl 45 30% 95%).
- Primary/accent is **gold `hsl(43 74% 49%)` ≈ `#D4A020`** (the loading skeleton uses `#c9a227`). Text on gold is near-black.
- Radius .75rem (buttons 10px). "Talk to Sales" buttons are WhatsApp-green.

**Type:**
- **Poppins** 400/500/600/700 everywhere. H1 is 60px / 700 on desktop.
- Key words are set in gold ("in Kerala", "Studio", "Works for You").
- Small uppercase, widely tracked gold eyebrows: "WHY KERALA CHOOSES US", "OUR SPACE", "SIMPLE PRICING", "OUR BLOG".

**Logo:** a 500×500 PNG (`logo-reel`) of a line-drawn **film camera with two reels** that reads as a friendly face (the "buddy"), next to a gold "Reelsbuddy" wordmark. The internal platform uses the same mark.

**Tone:**
- Warm, local and value-led.
- Emoji chips (👥 🎬 🎨 ⚡ 📍) and superlatives ("Kerala's #1", "Best … in Kerala").
- WhatsApp-first calls to action: "Chat With Us", "Talk to Sales", "Claim This Offer".

⚠ ReelsBuddy shares Poppins, a dark background and a warm accent with the new marketlube.in "Blue Hour" build. On our case page, keep ReelsBuddy's gold inside framed devices and screenshots so it doesn't fight Marketlube's own palette.

### 1d. What the work looks like (screenshot observations) [verified visually; on-screen text read off thumbnails]

- **The sample work is presenter-led vertical reels, mostly in Malayalam:**
  - Malayalam on-screen headlines, e.g. a Big Deals reel "Thiruvananthapuram is now in a Dubai mood!" and a Catalyst reel about an accounting course "in demand abroad and at home".
  - Bold kinetic captions: "MOCK TESTS", "10 Lakh Scholarship", "300+ PROJECTS".
  - Seated presenters on coloured studio backdrops.
- **Client mix visible on thumbnails (brand names only):**
  - Education: Catalyst, Tasheel Moral Academy, Yenepoya, plus mock-test and scholarship reels
  - Retail: Big Deals
  - Property and design: Graphbea, decordesk
  - **UAE businesses:** a "UAE BASED…" reel, Dubai skyline shots and a travel brand
  - This is the Kerala–Gulf corridor Marketlube itself serves.
- **Dubai pricing:** the "Reelsbuddy Dubai" sample is an ad reading **"AED199"**, so ReelsBuddy has marketed an AED-priced reel offer in the UAE. [verified on the thumbnail; the founder should confirm it is still available]
- **Imagery caveat [inferred]:** these images **look illustrative (stock or AI-generated), not documentary photos** of the Calicut studio:
  - the studio bento (green-screen "Main Studio", "Pro Lighting", "Content Team", "UGC Videos")
  - the four gear tiles
  - the "Pick Your Presenters" banner (a group of Western-looking people in suits)

  Before marketlube.in presents "the studio", ask the founder for real studio and behind-the-scenes photos.
- **Social handles:**
  - The footer's YouTube link, `youtube.com/@reelsbuddy`, opens a channel titled "Reels Buddy" whose description is "Daily Reels 💯 Just make your day 🥰" (61 videos). It may **not be ReelsBuddy's own channel**. [page meta verified; ownership unverified]
  - Instagram `@reelsbuddy` shows only a login wall to logged-out requests, so no bio or follower data was available.
  - The founder should confirm both handles.

### 1e. Site structure, link health and SEO hygiene [verified 2026-09-28]

**Footer SEO landing URLs:**
- `/kerala/reel-production-agency-kerala`
- `/kerala/video-editing-services`
- `/kerala/product-video-production-kerala`
- `/kerala/social-media-content-creation-kerala`
- `/kerala/{kochi|calicut|thrissur|trivandrum}/video-editing-services`
- `/dubai`
- `/privacy-policy`

**Blog cards link to:**
- `/blog/best-video-production-company-calicut`
- `/blog/affordable-video-shooting-calicut`
- `/blog/studio-space-video-shoots-calicut`
- `/blog/video-production-equipment-matters`

⚠ **Inner URLs are noindexed stubs.** These all render the same stub:
- `/works` (nav "Works")
- `/blog` ("View All Articles")
- `/dubai`
- `/kerala/reel-production-agency-kerala`
- `/kerala/calicut/video-editing-services`
- `/blog/best-video-production-company-calicut`
- `/auth` (footer "Sign In")

The stub reads "*<path> is not part of the homepage build yet. Back to the homepage*". It has a runtime `robots: noindex, nofollow`, the `<title>` "Reelsbuddy Studios" and a self-canonical. Only `/` is indexable; `/pricing` and `/landing` render the homepage.

**Why it matters:**
- Search indexes still hold older inner pages. WebSearch surfaced `reelsbuddy.co.in/dubai` titled "*Video Production Company in Calicut | Affordable Reels & Video Shooting | Reelsbuddy*".
- Marketlube's keyword research this week (`docs/research/keyword-universe.*`) recorded the reelsbuddy.co.in page "Cost-Effective Video Production in Kerala" at **#2 for "video production cost in kerala"**. That research does not say which engine it used.
- Those URLs now serve noindex stubs, so their rankings are at risk as crawlers come back. **The founder needs to decide:** restore the inner pages or 301 them to `/`. Noindex stubs should not stay on URLs that used to rank.

⚠ **No robots.txt or sitemap.** `/robots.txt` and `/sitemap.xml` both return the SPA's index.html (HTTP 200, text/html). The H1, copy and JSON-LD exist only after JavaScript runs.
- Fix on ReelsBuddy: prerender or SSG, plus a real sitemap and robots file.
- For our case page this is a "what we'd do next" line, not a headline.

---

## 2. Internal platform (login.reelsbuddy.co.in) [verified 28 Sep 2026: 4 redacted screenshots + the app's public JS bundle]

### Screenshot files

The founder's four screenshots were already redacted and were not modified:

| File | Size |
|---|---|
| `public/case-studies/reelsbuddy/leads.webp` | 2400×1313 |
| `projects-board.webp` | 2288×1806 |
| `hiring.webp` | 2400×1287 |
| `reports.webp` | 2400×1087 |

Client names, phones, salespeople and candidate names are blurred in all four. Nothing personal is transcribed below.

### Architecture

`login.reelsbuddy.co.in` is a **separate app from the marketing site**: its own Vite/React build, its own Supabase project, dark `#080808`, self-hosted Poppins and a PWA manifest ("Reelsbuddy").

Comments in its HTML show deliberate performance and mobile engineering:
- An inline, page-shaped skeleton so something paints before any JavaScript arrives. The comments put the entry at about 360 kB across 30 chunks, with 2.2 s to first paint measured before the fix.
- An API preconnect, with the DNS+TLS handshake "measured ~1.2 s".
- A viewport that adapts to the on-screen keyboard (`interactive-widget=resizes-content`).
- Touch gestures and drag-and-drop boards.

→ It is **built for the team to use on phones**.

### Look

It uses the same brand as the public site:
- Near-black UI with gold/amber active states and primary buttons ("+ New sales entry", "+ Add candidate").
- Poppins throughout.
- The gold "Reelsbuddy" wordmark with the camera-and-reels icon, plus a notifications bell.
- Green, red and blue appear only as semantic colours on KPI icons and money deltas.

### Navigation (left rail, as shown in the screenshots)

- **Leads:** Dashboard, Lead list, Quotations, Reports, Lead logs, Needs attention, Archive
- **Projects:** Board, Dashboard, Reports, All files, Archives
- **Accounts:** collapsed in every shot; sub-pages come from the bundle (§2f)
- **HR Management:** Hiring, Application links, Analytics, Roles, Attendance
- **Settings**

### Shared UI patterns (every module)

- One-tap date scopes: **Today / Yesterday / 7D / This month / Last month / 90D / FY / All**, plus a custom date range.
- A selectable date basis ("Created", "Moved in", "Applied").
- Refresh and export buttons.
- Search, filter chips and "More".
- Sort ("Newest first") and a column chooser.
- KPI tiles that open the records behind them.
- Plain-English tooltips explaining how each number is computed.

### 2a. Leads CRM (`leads.webp`): "Leads · 50 of 5,408 shown · 5,408 in scope" (All time)

**Actions:**
- **New lead**
- **+ New sales entry** (a quick path to log a sale directly)

**18 KPI tiles in two rows:**
- Deal value created
- Balance raised (with deal count)
- Collected – other months
- Pending – raised this period
- New money – advances (with receipt count)
- **Conversion**
- Ongoing – everything
- Avg deal value
- Highest deal
- Total received
- Collected – raised this period ("57% of what was raised")
- Balance collected (with receipt count)
- Pending – all time
- **Leads added**
- Ongoing – added this period
- **Videos (on deals sold)**
- Avg lead value
- Best sales person (a leaderboard tile; name blurred)

**Tooltip:** on "Pending – all time" it explains the figure is owed today across every period, "so it never moves with the date filter". The tool keeps *period* metrics separate from *live balance* metrics.

**Quick filters:** Balance pending · My leads · Status · (more) · search by name, company or phone.

**Table columns:**
- Client
- Status (e.g. "Ongoing — Advance received")
- Priority (e.g. "Warm")
- Phone (one tap)
- Sales person
- **Sales team** (Team A / Team B)
- Source and Industry (both inline-editable "Add" cells)
- **Package**, named by price point: "999 / 1999 / 2599 / 2999 / 3999 / 5599 Production"
- Deals
- Videos

**Workflow reading [inferred]:** lead → quotation → sale with an **advance** → balance raised → balance collected, with each payment logged as a **receipt**. The CRM is really a sales-and-collections ledger for a high-volume, low-ticket production business.

### 2b. Projects board (`projects-board.webp`): "Projects · 423 cards · 121 overdue" (Moved in: All time)

**Team lanes** (filter chips): **All teams · Scripting (blue) · Shooting (orange) · Editing (purple)**. The production pipeline is **script → shoot → edit**.

**Filters:** search projects, clients or **job ID** · Priority · Member · **Presenter** · Status type · **Overdue** · assignee.

**Scripting lane** (66 cards): columns **Pending (12) → Writing (31) → Script done (17)**. More columns may sit off-screen. Each column has a mini-chart and a "+".

**Each card shows:**
- The client (blurred).
- A due date, or a **"Overdue 16d" / "1d left"** badge.
- A **payment chip** ("₹999 due", "₹12K due"), so production and collections live on the same card.
- **"Video 2/8"**: multi-video deals are split into one card per video.
- A **job ID** such as `SEP26-283`, plus the package ("1999 Production").
- A stage tag and the assignee's avatar.

**Job IDs** are auto-numbered per month (`AUG26-053`, `SEP26-288`…). One card reads `SHEET-BF-00687 · Imported from sheet`, so legacy spreadsheet data was **migrated into the platform** [inferred from the ID].

**Sub-pages:** Board, Dashboard, Reports, **All files** (asset library), **Archives**.

### 2c. HR Management → Hiring (`hiring.webp`): "50 of 706 shown · every application ever received"

**Actions:** **Application links** (shareable application form per role; see §2f) · **+ Add candidate**.

**KPI tiles:** Candidates · Applied today · Suitable · Not suitable · Still to review · Avg expected (salary).

**Filters:** search by name, number or note · **Role** · **Assessment** · Progress · Employment · More.

**Columns:**
- Candidate (blurred)
- Applying for. Roles seen: **Sales, Video Editor, Scriptwriter, Videographer, Project Coordinator**
- Contact (one-tap **call + WhatsApp**)
- Experience (with Full Time / Freelancer)
- Expects
- **Assessment** (dropdown, "To be decided")
- **Progress** ("Connected / Not connected")
- Availability ("Immediately", "Within 1 week / 2 weeks / 1 month")
- Applied date
- Portfolio link

**Sub-pages:** Hiring, Application links, **Analytics**, **Roles**, **Attendance**. HR runs from recruiting through roles to daily attendance.

### 2d. Sales reports (`reports.webp`)

Header: "Leads by created date · deals by sale date · money by payment date · pending is current".

**Controls:** **Daily / Weekly / Monthly** toggle, a period stepper ("‹ Sep 2026 ›"), a date picker, a "Yesterday" shortcut and **Export**.

**Like-for-like comparison:** "Sep 2026 · so far · 01 Sep – 28 Sep 2026 compared with 01 Aug – 28 Aug 2026, the same number of days before".

**KPI tiles with % vs previous period:** Leads · Deals sold · Deal value · Avg deal · Received · Videos.

**"Balances · this month" panel.** Its in-product explainer: "A balance is counted on the day its advance was collected, not on the day the deal was sold… Every card opens the clients behind it". Cards:
- Deals sold this month
- Balance raised
- Received – this month's balances
- Received – earlier balances
- Balance pending now
- This month's balance pending

**Charts:** both use bars for deal value by sale date and a line for money received by payment date.
- **Day by day:** 1–28 Sep.
- **Last 12 months:** Oct-25 → Sep-26.

**Leaderboards:** none are visible in this crop. The only leaderboard element verified is the "Best sales person" tile on the Leads page, plus per-person report routes in the bundle (§2f). [The brief mentions leaderboards: **founder-reported / not seen as a screen**.]

### 2e. Numbers visible in the screenshots (as of 28 Sep 2026)

**Operational figures, safe to cite (no money).** Suggested phrasing in the right column; every figure is "on the ReelsBuddy platform".

| Figure | Source tile | Suggested use |
|---|---|---|
| **5,408 leads** | Leads → "Leads added" / "5,408 in scope", All time | "5,400+ leads handled" |
| **3,775 videos** | Leads → "Videos · on deals sold", All time | "3,700+ videos sold/booked". This counts videos *on sold deals*, not confirmed deliveries; say "produced" only if the founder confirms delivery |
| **2,544 deals** with balances raised | Leads → "Balance raised · 2,544 deals" | "2,500+ deals" (a lower bound on total deals) |
| **4,541 payment receipts** (2,787 advance + 1,754 balance) | Leads tiles | "4,500+ payments logged" (a count, no ₹) |
| **423 production cards** on the live board | Projects header | "400+ jobs moving through script → shoot → edit" |
| **706 job applications** | Hiring header ("every application ever received") | "700+ applications processed" |
| **Sept 2026 (1–28 Sep): 246 leads · 288 deals sold · 389 videos** | Sales reports, Monthly | "~390 videos sold in September alone (+28% vs Aug)". Leads +32% and deals +11% vs the same days of August |
| 5 hiring roles | Hiring "Applying for" | Sales, Video Editor, Scriptwriter, Videographer, Project Coordinator |
| 2 sales teams | Leads "Sales team" column | Team A / Team B |

**Cross-check:** the highest job ID visible on the board is `SEP26-288`, and the September report shows **288 deals sold**. The numbers are internally consistent: one job ID per sold deal per month.

**Do NOT headline (unflattering or ambiguous):**
- "121 overdue" cards
- "700 still to review" / "4 suitable" in hiring
- "Conversion 84%" (the definition is unclear, leads vs sales entries; confirm before use)
- "Ongoing 2,203"
- Individual candidates' salary expectations

**Money figures (flagged separately; the founder may prefer not to publish):**
- **All time:**
  - **Deal value created ₹1.1 Cr**
  - Total received ₹86L
  - New money/advances ₹57L (2,787 receipts)
  - Balance raised ₹51L
  - Balance collected ₹29L
  - Pending (live) ≈ ₹26L across 1,182 deals (the tooltip gives ₹25,79,203)
  - **Avg deal value ₹3.2K**
  - Avg lead value ₹2.0K
  - Highest deal ₹90K
- **Sept 2026 (1–28 Sep):**
  - Deal value ₹11L (+16%)
  - Received ₹8.1L (+3.7%)
  - Avg deal ₹3.7K (+4.3%)
  - Balance raised ₹5.0L (244 deals)
  - Received from this month's balances ₹1.2L; from earlier balances ₹1.3L
  - This month's balance pending ₹3.8L (178 deals)
- **HR:** "Avg expected ₹18K" (salary expectation). Internal only; do not cite.
- **Shape of the 12-month chart:**
  - About ₹0 in Oct–Nov 2025; first bars in Dec 2025.
  - Climbs to a peak in **Apr 2026 (about ₹19L deal value that month, read off the axis)**, then runs at about ₹10–14L/month through Sep 2026.
  - The bars sum to about ₹1.1 Cr, which matches the all-time tile. The tracked business effectively ramped from around Dec 2025 [inferred; this may be the platform's go-live or import date rather than when the business started].
- If money is off-limits, the non-money story still works: **an average ticket of ₹3–4K across thousands of videos** makes this a *volume* business, which is exactly why it needed its own operating system.

### 2f. Full module map (from the login app's *public* JS bundle: route and nav names only, no data accessed) [verified]

- **Leads:**
  - Dashboard · Lead list · Reports · Lead logs · Needs attention · Archive · Analytics
  - **Quotations** (list, new, and an editor per quotation)
  - Per-person dashboards and reports (`dashboard/user/:id`, `reports/user/:id`), the basis for sales leaderboards
- **Projects:**
  - Board (drag-and-drop kanban) · Dashboard · Reports · All files · Archives
  - Card activity log: "Project created", "N members", "Deadline moved N times", "Marked completed", "Archived"
  - Sort by board order, deadline, moved-in, recently updated or priority
- **Accounts:**
  - All entries · Balance pending · Expenses · **Transfers & loans** · **Budget planner** · **Daily report** · **Cohorts** · Reports · Flags, plus an Accounts dashboard and config
  - Components: a record-payment dialog and receipt upload + viewer
- **HR Management:**
  - Hiring · **Application links** · Analytics · Roles · **Attendance** (a daily "Checked in / Let's go" prompt)
  - Public **role-specific application forms at `/apply` and `/apply/:slug`**. These are the only screens outsiders see, and they are tuned for one-time visitors on mobile data.
- **Settings:** General · Lists · **Packages** (catalogue) · **Presenters** (roster) · Payments · Quotations settings · Statuses (configurable pipeline stages) · Teams · Users (roles and permissions, with a "no access" page) · Notifications.
- **Across the app:**
  - In-app notifications ("You're all caught up")
  - **Share links** (`/share/:token`)
  - Activity summaries you can "Download a PDF — or copy as a message", i.e. paste into WhatsApp
  - Export (PDF/spreadsheet)
  - Per-period deltas ("↗ 32% vs prev.")
  - Month and period pickers, inline editing, state kept in the URL

**Who built it:** the founder says it is Marketlube's own internal tooling ("from the house of marketlube, with its internal tools"). This is **founder-reported**; nothing on the public pages names the developer.

---

## 3. Ranking checks

**Method and caveats:**
- Main tool: Claude Code `WebSearch`. It is a US-based web index that returns about 9–10 links per query. It is **not** Google, has no India locale, no personalisation and no map pack.
- Date: 2026-09-28.
- "No" below means *not among the links this tool returned*. That does **not** prove ReelsBuddy is absent from an Indian user's Google.

### 3a. WebSearch: 22 queries (16 non-brand, 3 brand, 3 restricted to the domain)

| # | Query | reelsbuddy.co.in seen? | What the tool returned (in order) |
|---|---|---|---|
| 1 | best reel creation agency in kerala | **No** (not in 9 links) | spiderworks.in/video-production · quadcubes.com · mynfer.com · pixlabz.com · brandvaro.com · freshmindideas.com (blog) · Wikipedia (film award) · sortlist.com · avatarstudios.in |
| 2 | reels production agency kerala | **No** | spiderworks.in · quadcubes.com · brandvaro.com · 5× Wikipedia (film companies) · creativemonkeys.in (Calicut) |
| 3 | instagram reels agency kerala | **No** | instagram.com/popular/… · spiderworks.in (SMM) · storycatcreative.com · progbiz.io · marketwithgokul.com · digitalbharattrade.com · socialtweebs.com · Wikipedia · goddigitalmarketing.com |
| 4 | reel video production calicut | **No** | techbehemoths.com (Calicut list) · alkatefitsolutions.com · bloombizcreatives.com · quadcubes.com · illoproductions.com · volantitsolutions.in · konzepta.in · creativemonkeys.in · ishas.in |
| 5 | reel video production kochi | **No** | spiderworks.in · quadcubes.com · branddess.com · vynzora.com · pixlabz.com · Wikipedia · gulliwander.com · astrixmedia.com · justdial.com (Kochi list) |
| 6 | best reels making company kerala | **No** | quadcubes.com · spiderworks.in · indiamart.com (Bengaluru) · ungaldesign.com · pixlabz.com · Wikipedia ×3 · aumproduction.in |
| 7 | ai reels agency kerala | **No** | spiderworks.in/ai-video-production-service · quadcubes.com · blusteak.com · corindians.com · aiforkerala.com · freshmindideas.com ×2 · jellycutstudio.com · Wikipedia |
| 8 | reel creation agency calicut | **No** | illoproductions.com/video-creation-agency-in-calicut · cda.academy · pensare.in · illoproductions.com · quadcubes.com · creativemonkeys.in · watercreativestudio.com · uberbrains.com · Wikipedia |
| 9 | reel making agency kozhikode | **No** | spiderworks.in · Wikipedia ×2 · beingsocialmedia.com (Mumbai) · idigitalise.net · 1702digital.com · mangocreators.com · avatarstudios.in · promotedge.com. The index has almost no Kozhikode-local results |
| 10 | best reel creation agency in kochi | **No** | spiderworks.in · quadcubes.com · pixlabz.com · svahubmedia.com · branddess.com · pixlabz.com/video-production · upswingdigital.in · astrixmedia.com · softloom.com |
| 11 | instagram reels shooting and editing calicut price | **No** | indiamart.com ×3 (other cities) · flashoot.com · rs999.in (blog) · shortsgenerator.ai · tiktok.com · quora.com · fiverr |
| 12 | reelsbuddy (brand) | **No** | all Wikipedia (the racehorse "Reel Buddy" etc.); the index does not resolve the brand query |
| 13 | Reelsbuddy Studios Calicut reel creation (brand) | **Yes, #2 of 9** | youtube.com/c/ReelStudios · **reelsbuddy.co.in/dubai**, titled "*Video Production Company in Calicut \| Affordable Reels & Video Shooting \| Reelsbuddy*" · Wikipedia · canva.com · reel.studio · … |
| 14 | best reel creation agency in kerala (*restricted to reelsbuddy.co.in*) | 1 URL indexed | only **reelsbuddy.co.in/dubai**, same Calicut title |
| 15 | reels buddy kerala video production ₹999 (brand-ish) | **No** | facebook.com/VideoBuddies (Guruvayoor) · spiderworks.in · quadcubes.com · Wikipedia · buyreels.in · brandvaro.com · flashoot.com · techbehemoths.com · Wikipedia |
| 16 | ugc content creator kerala | **No** | collabstr.com · Instagram profiles · trend.io · ugccontent.in · … (no Kerala agencies at all) |
| 17 | reel creation agency in kerala | **No** | spiderworks.in · quadcubes.com · mynfer.com · brandvaro.com · 10xdigitals.com (Indore) · Wikipedia · flashoot.com · snkcreation.com · avatarstudios.in |
| 18 | video shooting kozhikode studio reels | **No** | quickerala.com ×2 · **shootcalicut.in** ("Kozhikode's First AI-Powered Video Marketing Agency") · yellowand.in (studio rental) · tradeindia.com · justdial.com ×2 · townin.com ×2 |
| 19 | affordable video production kerala product videos | **No** | spiderworks.in · techbehemoths.com · vynzora.com · quadcubes.com · thegoldwrites.com · contentmanufacturingcompany.com · netventure.in · madeinspace.co.in · rentechdigital.com |
| 20 | reels production company dubai kerala | **No** | Wikipedia ×4 · octopusmarketing.agency · brandvaro.com (Kerala & Dubai) · aaafairdeal.ae · tdsgroup.ae · trendygrandad.com |
| 21 | reelsbuddy video production kerala (*restricted to reelsbuddy.co.in*) | 1 URL indexed | only `/dubai` (same Calicut title; snippet: "studio space for video shoots starting at just ₹999") |
| 22 | cost-effective video production in kerala reels (*restricted to reelsbuddy.co.in*) | 1 URL indexed | only `/dubai` |

**Readout:**
- reelsbuddy.co.in is **absent** from this tool's results for all 16 non-brand queries.
- The only URL of the domain this index holds is `/dubai`. It carries an older *Calicut* title, and on the live site it is now a noindex stub (§1e).
- The index is visibly US- and Wikipedia-heavy and under-represents local Indian results. It can neither confirm nor refute a Google ranking in India.

**Kerala competitors that keep appearing** for reels and video production terms:
- SpiderWorks (Kochi)
- Quadcubes
- Pixlabz
- Brandvaro (Kerala + Dubai)
- Branddess
- Vynzora
- Astrix
- Illo Productions and Creative Monkeys (Calicut)
- Shoot Calicut
- Flashoot (a price comparator)

**Pricing context from the results (for positioning only):**
- SpiderWorks quotes reels "from INR 15,000 for 1 day of shoot → ~5–10 reels".
- Flashoot sells "Quick Shoot, 1 edited reel" from ₹1,999 + GST (it operates in Kochi/Kerala).
- A snippet puts a typical agency reel at "3–7 days".
- ReelsBuddy (₹999–₹4,999+ per video, "48-Hour Delivery") sits at the low-price, fast-turnaround end.

### 3b. India-locale checks (Playwright/Chrome, en-IN, Asia/Kolkata, fresh profile, 2026-09-28): **inconclusive**

| Engine | Query | Result |
|---|---|---|
| Bing (cc=IN, mkt=en-IN) | best reel creation agency in kerala · best reel creation agency in calicut · reel creation agency kerala · reels production calicut · video production calicut · reelsbuddy | **Invalid: degraded bot-mode results.** Results matched only one word ("best" → Merriam-Webster, Cambridge, Best Buy…; "reelsbuddy" → unrelated SteamRip pages). reelsbuddy.co.in was absent, but these pages say nothing about real rankings. Discarded. |
| Google (gl=in, hl=en, pws=0) | best reel creation agency in kerala | **Blocked:** an "unusual traffic" challenge on the first request (the same block the Xale researcher hit earlier today). Stopped as designed. |
| DuckDuckGo html (kl=in-en) | best reel creation agency in kerala | HTTP 202 anti-bot page; no results. |

### 3c. Verdict

- **Verified in this run:** no automated tool produced a valid Indian search results page for the head term. In the WebSearch index, reelsbuddy.co.in does not appear for any of the 16 non-brand queries; it shows only for branded or domain-restricted queries, and only as `/dubai`.
- **Secondary evidence, not re-checked:** Marketlube's keyword-universe research (this week) logged the reelsbuddy.co.in page "Cost-Effective Video Production in Kerala" at **#2 for "video production cost in kerala"** (engine unspecified). That URL family now serves noindex stubs.
- **Founder-reported:** the ranking for "best reel creation agency in kerala". The homepage is exactly optimised for this term: exact-match `<title>`, H1, meta description, keywords, geo tags and VideoProductionCompany schema. That makes the claim plausible, but it stays unverified until the founder shares Search Console data or a phone screenshot from Kerala.
- **Risk:** the homepage is rendered in the browser (the server HTML has no content) and the inner URLs are noindex stubs. If the ranking is real, it rests on the homepage alone.

---

## 4. Screenshots saved (public site)

**Capture:**
- Playwright/Chrome on 2026-09-28. Desktop 1440×900 @2x; mobile 390×844 @3x with isMobile and hasTouch.
- Converted with sharp to WebP, at most 2000 px wide and at most 250 KB each.

**Privacy handling:**
- Contact phone and email were masked or hidden.
- The testimonials section (private names) was never captured.
- On the desktop pricing shot the floating nav was hidden so it would not cover the heading.

| File (public/case-studies/reelsbuddy/) | Size | Shows |
|---|---|---|
| `site-home-hero-desktop.webp` | 2000×1250 · 132 KB | Hero: gold pill, the two-line H1 with gold "in Kerala", the ₹999 sub-line, gold "See Packages" and outline "Chat With Us", and the scrolling strip of vertical client reels (Reelsbuddy Dubai "AED199", Big Deals, Catalyst, Tasheel Moral Academy, Graphbea…) |
| `site-home-hero-mobile.webp` | 1170×2532 · 121 KB | The same hero on a phone; the reel strip sits below the fold as a swipeable row |
| `site-pricing-desktop.webp` | 2000×1482 · 169 KB | The full "SIMPLE PRICING — Pick What Works for You" row: 4 packages (For Agencies · Popular · For Companies · Entrepreneurs), each with a 2×2 grid of sample reels |
| `site-pricing-mobile.webp` | 1170×2532 · 181 KB | Pricing on a phone: the Shoot Starter ₹999+ and Shoot & Edit ₹1,999+ cards with View Details / View Videos / green "Talk to Sales" |
| `site-offers-presenters-desktop.webp` | 2000×811 · 53 KB | The "Pick Your Presenters" banner, the "First Video Offer ₹1,999" card and the "For Agencies — Agency Raw Footage ₹999" card |
| `site-studio-desktop.webp` | 2000×1044 · 63 KB | "OUR SPACE — The Studio" bento (Main Studio green screen, Pro Lighting, Content Team, UGC Videos) with the location, hours and book-a-visit cards. The imagery looks illustrative (§1d) |
| `site-footer-marketlube-company-desktop.webp` | 2000×881 · 37 KB | The parent-company pill "Want to know more about what we do? Visit our parent company's website ↗" (→ marketlube.in), the footer (services; locations including Dubai) and the bottom bar "© 2026 Reelsbuddy Studios… **A Marketlube Company**". Phone and email lines hidden |

That makes 7 site images in total, within the budget of 8. The 4 founder screenshots (`leads.webp`, `projects-board.webp`, `hiring.webp`, `reports.webp`) were only viewed, never modified.

---

## 5. Open questions for the founder

1. **Ranking proof** for "best reel creation agency in kerala": which engine, device, location and date? A Search Console query row (average position, clicks) or a screenshot from a phone in Kerala would let us say "ranks #N" instead of "built to rank for".
2. **Money on the page?** Is it OK to show ₹1.1 Cr deal value, ₹86L received and a ~₹3.2K average deal? Or operational counts only (5,400+ leads, 3,700+ videos, 700+ applicants)?
3. **"1000+ brands" (hero) vs "1000+ projects" (meta):** which is true? Internal data shows 2,500+ deals and 3,775 videos on sold deals.
4. **Are the 3,775 videos delivered?** Can we say "3,700+ videos produced", or only "booked/sold"? And what does "Conversion 84%" measure? *(Answered in part, 7 Oct 2026: "Reelsbuddy did over 3000 videos so far", so the site says "3,000+ videos so far" and keeps 3,775 as videos on sold deals. "Conversion 84%" is still open.)*
5. **Timeline and team:** when did ReelsBuddy launch, and when did the platform go live? The 12-month chart starts in Dec 2025 and one card is "Imported from sheet". How big is the team (scriptwriters, videographers, editors, presenters)?
6. **Who built the platform:** Marketlube's own team? Is it OK to mention the stack (React + Supabase, PWA)?
7. **Dubai:** is ReelsBuddy Dubai active? A sample shows an AED 199 reel offer, but `/dubai` currently serves a noindex stub.
8. **Inner pages:** `/works`, `/blog/*`, `/kerala/*`, `/dubai` and `/auth` all serve "not part of the homepage build yet" with noindex. Is that intended? URLs that used to be indexed will drop, e.g. the "Cost-Effective Video Production in Kerala" page our keyword research saw at #2.
9. **YouTube handle:** the footer's @reelsbuddy appears to be an unrelated "Daily Reels" channel. What is the correct handle?
10. **Photos and permissions:** can we get real studio and behind-the-scenes photos (the site's imagery looks illustrative)? And may we name the sample-reel brands (Catalyst, Tasheel Moral Academy, Yenepoya, Big Deals, Graphbea, decordesk) on marketlube.in?

---

## 6. Method notes (for re-runs)

- Scratch scripts (not in the repo) live in the session scratchpad:
  - `pw/rb-text.js`: text and structure extraction
  - `pw/rb-shots.js` and `pw/rb-reshoot.js`: screenshots
  - `pw/rb-serp.js`: Bing/Google checks
  - `rb/towebp.js`: WebP conversion
- Every Chrome run went through the `heavy` semaphore.
- Raw captures are in the scratchpad `rb/` folder: `text/`, `shots/`, `serp/`.
- No login was attempted on login.reelsbuddy.co.in. Only its public HTML shell and JS bundle were read, for route and label names.

---

## 7. Suggested story angle: case page + home section (≤ 12 lines)

1. **Frame:** "ReelsBuddy — a reels business we built, and the operating system that runs it." Marketlube as a *growth partner that runs its own growth business*: a productised offer, a WhatsApp-first funnel, local SEO and custom software.
2. **Problem:** Kerala SMBs want reels every week, but agencies quote day-rates (e.g. ₹15,000 per shoot day) and 3–7-day turnarounds. They need a menu, not a proposal.
3. **Product:** a fixed-price menu (₹999 shoot-only → ₹1,999 shoot & edit → ₹2,999 with a paid model → ₹4,999+ premium). Own studio at HiLITE Business Park, Sony FX/G-Master/Aputure kit, presenters in Malayalam, English and Hindi, a 48-hour delivery claim and a raw-footage line for other agencies.
4. **Scale needs software:** an average ticket of ~₹3–4K means thousands of small jobs. So the team built its own platform: every lead, quotation, advance, balance, script, shoot, edit, file, hire and attendance mark in one place, usable on a phone.
5. **Proof (non-money, 28 Sep 2026):** 5,400+ leads · 3,700+ videos on sold deals · 2,500+ deals · 4,500+ payments logged · 400+ jobs on the board · 700+ job applications · ~390 videos sold in Sept 2026 (+28% vs the same days of August).
6. **SEO beat:** the homepage targets "best reel creation agency in Kerala". The ranking is founder-reported and our checks couldn't confirm it, so say "built to rank for…" unless the founder sends Search Console data or a screenshot of Indian results.
7. **Visual:** black with ReelsBuddy gold, inside framed devices. Use the 4 redacted screenshots as a guided tour (Leads → Board → Reports → Hiring). Hero: the public vertical-reel carousel beside the projects board.
8. **Home section:** a "From the house of Marketlube" band with one ReelsBuddy card: projects-board.webp in a device frame plus 3 counters (5,400+ leads · 3,700+ videos · 700+ applicants). Links: "See how we built it" (case page) and "reelsbuddy.co.in ↗".
9. **Cross-link without cannibalising:** Marketlube's `/services/video-production` owns strategy-led video and ad films; it should link to ReelsBuddy for "fixed-price reels from ₹999". ReelsBuddy already links back ("A Marketlube Company" and the parent-company widget).
10. **Tone guard:** never call Marketlube a "studio". "Reelsbuddy Studios" is ReelsBuddy's own brand name only. No invented results; money figures only with the founder's sign-off.
11. **CTA idea:** "Need an operating system like this for your business?" → the custom software/portals service page (wave 2).
12. **Optional honesty line:** "What we're fixing next on ReelsBuddy: prerendering, a real sitemap, live /works and /blog." It shows candour.

## 8. Feature list: "Internal tools" (ReelsBuddy OS)

✓ = visible in the founder's redacted screenshots · ◦ = route or nav name in the app's public bundle, screen not seen

**Sales CRM and collections**
- ✓ Lead list with status, priority (Warm…), sales person, **sales teams**, source, industry, package, and deals and videos per client. Inline editing; one-tap call.
- ✓ "New lead" and **"New sales entry"** fast paths. Search by name, company or phone. Balance-pending and My-leads filters.
- ✓ 18 live KPI tiles: deal value, **advances**, balances raised and collected, pending (live), **receipts**, conversion, average deal and lead value, highest deal, videos sold, best sales person.
- ✓ In-product tooltips explain which figures follow the date filter and which are live totals.
- ◦ **Quotations** builder (new, edit and per-quote pages, plus quotation settings) · ◦ Lead logs · ◦ Needs-attention queue · ◦ Archive · ◦ Lead analytics · ◦ Per-person dashboards

**Production board**
- ✓ Kanban across **Scripting → Shooting → Editing** teams, with per-stage columns (Pending → Writing → Script done…) and a mini-chart per column.
- ✓ Cards show the **deadline / "Overdue Nd" / "1d left"**, the **payment due on the same card**, video X of N, an auto job ID (e.g. `SEP26-283`), the package and the assignee.
- ✓ Filters: priority, member, **presenter**, status type, overdue. Search by job ID.
- ◦ Drag-and-drop ordering and card activity history (deadline moved N times, completed, archived).
- ✓ All-files library · ✓ Archives · ✓ Projects dashboard and reports

**Accounts**
- ◦ All entries (ledger) · Balance pending · Expenses · **Transfers & loans** · **Budget planner** · **Daily report** · **Cohorts** · Reports · Flags
- ◦ Record-payment dialog with receipt upload and viewer

**HR**
- ✓ Hiring pipeline (706 applications): role, experience, employment type, expected pay, **assessment**, progress (connected / not), availability, one-tap call and WhatsApp.
- ✓ **Application links** that lead to public, mobile-first `/apply/:role` forms · ✓ Roles · ✓ Hiring analytics · ✓ **Attendance** (◦ daily check-in prompt)

**Reports**
- ✓ Sales reports: Daily / Weekly / Monthly, compared like-for-like with the same days of the previous period, with % deltas.
- ✓ Balances panel (balances counted from the advance date), **day-by-day** and **12-month** charts (deal value by sale date vs money received by payment date), export.
- ◦ Per-salesperson report pages (the basis for leaderboards) · ✓ "Best sales person" tile

**Platform**
- ✓ One date-scope bar everywhere: Today · Yesterday · 7D · This month · Last month · 90D · FY · All, plus a custom range.
- ◦ Teams, users and permissions, configurable statuses, package and presenter catalogues, notifications, share links, and summaries you can download as a PDF or copy as a WhatsApp-ready message.
- ◦ Mobile-first PWA: layout adapts to the on-screen keyboard, touch gestures, skeleton first paint, and a backend separate from the public site.
