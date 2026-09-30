# Big Deals Realtors: case study research

Research agent `bigdeals-research`, 30 Sep 2026 (IST). Read-only on `src/`. Assets in `public/case-studies/big-deals/`. Progress log: `docs/progress/bigdeals-research.md`. Checklist H13.

**Founder's brief (30 Sep 2026, verbatim):** "for big deals realtors, we did videos (including location shoots for big brands like shoba realty, prestige builders etc), ads, performance marketing, etc. check their website too (not built by us)."

Standing rules from the founder's other answers: all production is credited to Marketlube (never ReelsBuddy), Marketlube's fees are never published, nothing is invented.

Legend: **[checked]** seen by this agent on 30 Sep 2026, source named · **[reported]** from the founder's brief, published as "Reported by our team" · **[derived]** arithmetic on other figures, labelled as derived · **[Big Deals' claim]** Big Deals' own marketing line, never restated in our voice · **[inferred]** our reading of public evidence, not for the page until the founder confirms.

---

## 0. Bottom line

- **Make it a case study.** Slug `/case-studies/big-deals-realtors`, filed under Real Estate (`industry.slug: "real-estate"`), services video production, performance marketing and social. It is the first story about a brokerage and developer channel partner (Hiline is a builder), and the one that shows location shoots.
- **What Big Deals is** [checked]: a Kozhikode (Calicut) property consultancy with its head office on the 4th floor of HiLITE Business Park, Palazhi. It resells homes, land, rentals and commercial space, and sells new launches as a channel partner for developers. Its About page calls it a "direct selling agent" of Azizi Developers (Dubai), Sobha Developers and Asset Homes; its own Instagram posts show partner programmes with the Prestige Group, Asset Homes and Danube Properties. It runs "Dubai Property Show" events in Kerala towns. "Established in 2008", "8 branches in Kerala and an overseas branch at Dubai" and "Kerala's No 1 RERA registered real estate firm" are **Big Deals' claims**.
- **The website is not ours** [checked]: bigdeals.pro is a PHP listings site with the footer "Developed by Chrisans Web Solutions" (© 2021). Context only: never shown, linked as our work or described as ours.
- **The logo is not ours either** [checked]: Big Deals' reel of 21 Mar 2024 ("owge Crafts a Fresh Look for Bigdeals") shows OwGe (Owl Generation, Calicut) designing the current three-stripe logo. Never claim the brand identity.
- **The location shoots are public** [checked]. On @big.deals.realtors:
  - **Prestige Ocean Pearl** (Prestige Group, West Hill, Kozhikode): one 69 to 79 second film posted on 1 Mar, 4 Mar and 11 Apr 2026. A presenter from Big Deals drives out from the city, has coffee on a terrace facing the beach, then walks the experience centre and its scale model ("530 Apartments"). The 11 Apr post has **70,116 plays**. Two earlier films at the project's sales lounge and sample flat date from 14 and 21 Mar 2024 (4,251 and 6,029 plays).
  - **Sobha Bellevue** (Sobha Limited, Feroke, Kozhikode): a 110 second pre-launch film posted 22 Sep 2026, location tag "Feroke": a riverside cafe, the drive, the site hoardings and a walk on the plot above the Chaliyar with the Feroke bridge behind (7,091 plays after eight days).
  - **Dubai**: a 105 second reel of 14 Jul 2025 captioned "Damac hills 2", filmed on a DAMAC golf community in Dubai (1,517 plays).
  Only the founder can say which of these our team shot (§10).
- **The ads are public** [checked]. Meta's Ad Library for Big Deals' Facebook page (id 1704779413127893) shows **12 active ads in India on 30 Sep 2026** (started 21 Jul to 29 Sep 2026, 7 of them video) and about 24 in all, including EU-archived inactive ones: three **Prestige Ocean Pearl** ads (6 Sep to 2 Oct 2025, also listed for the UAE) and an "Invest in Dubai" video (4 Jan to 5 Feb 2026). A second page, "Bellevue Calicut" (created 27 Aug 2026), runs two Sobha Bellevue ads that link to **sobhacalicutbellevue.com**, an expression-of-interest page "Marketed by BigDeals Realtors". Whether these ads and that page are ours: founder (§10).
- **Instagram numbers** [checked, 30 Sep 2026]: 3,729 followers, 656 posts; the reels tab holds **181 reels with 2,243,511 plays** (20 Jan 2022 to 22 Sep 2026). The most-watched is "Invest in Dubai" (16 Sep 2025) with **1,193,945 plays** and 1,100 likes, a ratio that points to paid reach (Instagram doesn't split paid from organic).
- **Naming the developers** (§3): write "Sobha" (the developer is **Sobha Limited**, formerly Sobha Developers) and "the Prestige Group". Not "Sobha Realty": that is Sobha's Dubai company, and no public reel shows a Sobha Realty shoot. Never their logos, never "client", "partner" or "for Sobha".
- **Safe to build now**, in the version in §8: the work in the founder's words ("Reported by our team"), the public reels as Big Deals' posts with dates and counts, no reel called "ours" until the founder confirms. Six stills, three muted previews and one Ad Library screen are ready (§7).

---

## 1. What we already have in the repo

| Where | What |
|---|---|
| `src/content/projects/real.ts` → `big-deals-social` | Title/client "Big Deals", tagline "Bilingual property content for a RERA-registered Kerala realtor.", category social, services `social-media-marketing`, industry real-estate, market kerala, location "Calicut, Kerala", `year: 2024 // verify`, cover `socialBigDeals`, deliverables content strategy, listing post templates, Malayalam and English copy, team posts, event promotion, accent `#1f5bd1`. Summary in the present tense: "We run a feed that mixes listing posts, Malayalam hooks and the people behind the firm." |
| `src/content/media.ts` | `socialBigDeals`: Cloudinary `v1738042820/bigDeals_gl37l3.png` (uploaded 28 Jan 2025), a 1080×1080 phone mockup of @big.deals.realtors: **545 posts, 1,729 followers**, the bio, nine blue-and-white template posts (₹59 lakh, ₹73 lakh and ₹68 lakh listings, Malayalam question posts, a birthday post) and a "Dubai Property Show @Kannur" tile |
| `src/content/company.ts` | client logo `/clients/big-deals.png` (568×356, white) |
| `src/components/home/extra/clients.ts:10` | "Big Deals" → `/work/big-deals-social` (Social media) |
| `src/components/home/ClientMarquee.tsx:28` | logo inset |
| `src/app/services/_components/looks.ts:235` · `src/app/work/_components/project-meta.ts:195` | `socialBigDeals` reused |
| `src/content/services.ts:82` | social pillar description: "behind feeds like Big Deals and Willmount" |
| `src/content/locations.ts:84` | Big Deals is the named Calicut project on the Kerala page |
| `docs/research/zajel.md` | Big Deals as a "Kerala client with a Dubai link: supporting, not headline UAE proof" |
| `docs/research/reelsbuddy.md` | Big Deals clips appear among ReelsBuddy's sample reels. **Never mention ReelsBuddy on this page.** |

**Dating our mockup** [inferred]: its avatar is the OwGe logo revealed on 21 Mar 2024, and the file was uploaded on 28 Jan 2025, so the screenshot was taken between those dates. Account then: 545 posts, 1,729 followers. Today: 656 posts, 3,729 followers. The logged-out posts grid can't be paged (our diagnostic: no pagination query fires), so the exact day can't be read.

---

## 2. Big Deals Realtors today (public facts, context only)

Checked 30 Sep 2026, 10:40 to 11:40 IST.

| Fact | Value | Source |
|---|---|---|
| Names in use | "Big Deals Realtors" (LinkedIn, Crunchbase, listings, its own EOI page "BigDeals Realtors"), "Big Deals" (Instagram), "BIG DEALS - The Real Estate Consultants" (Facebook page), "BiG Deals Property Consultants" (YouTube, contact page), "Big Deals Kozhikode" (site title) | as named |
| Slogan | "Your Dreams Our Deals" (in the logo) | logo, IG |
| Website | **bigdeals.pro**: PHP/Apache listings site, map search, "Post your property", © 2021, "Developed by Chrisans Web Solutions". **Not ours.** Sitemap has 275 URLs, 142 of them listings; the listing pages hold about 944 titles | bigdeals.pro, crawled 10:41 to 10:45 IST |
| What it does | "Complete solution for all your real estate needs": buying, selling, leasing and rental of homes, flats, villas, plots, land and commercial space; property valuation, legal advice, construction; "direct selling agents of Azizi Developers (Dubai), Sobha Developers and Asset Homes"; "realtor partners of Airtel, Bata, Woodland, Dominoz Pizza" | bigdeals.pro/about.php [Big Deals' claim] |
| Founded | "Established in 2008 by a group of professionals" | listing footers, directories [Big Deals' claim] |
| Branches | Head office: 1407, 4th floor, HiLITE Business Park, Palazhi, Calicut 673014 (the same building as Marketlube). Contact page lists Kannur (Thana), Thrissur and Dubai (Al Qusais). IG highlights are titled Vadakara, Trivandrum and Mumbai (places or events, not necessarily branches). "8 branches in Kerala and an overseas branch at Dubai" | contact.php, IG bio [Big Deals' claim]. City level only in our copy |
| RERA | K-RERA agent registration **K-RERA/AG/0004/2020** | RealEstateIndia profile (third party; not checked on the K-RERA portal) |
| Legal entity (candidate) | MAZ BIG DEALS REALTORS LLP, LLPIN AAW-1146, incorporated 2 Mar 2021, Kozhikode, RoC Ernakulam, active | indiafilings.com. **Unconfirmed** as Big Deals' entity: no `legalName` in schema until the founder confirms |
| Memberships | "Executive member of CRAI (Calicut Realtors Association), NAR India"; site shows NAR India, FIABCI, ICREA, CRAI, FNAIM and USAID badges | about.php, home page [Big Deals' claim] |
| Developer partner posts | Prestige "July to September Power Play Contest" (4 Aug 2025) · Prestige Group national award, JW Marriott Bengaluru Prestige Golfshire (14 Nov 2025) · Asset Homes "Premier Partners Club", "the only channel partner from the entire Malabar region" (18 May 2025) · Danube Properties "South India's Top Performer" (16 Jul 2024) · "Thank you to Sobha Developers for the beautiful Onam hamper" (25 Aug 2026) | @big.deals.realtors [Big Deals' claims] |
| Listings on its site | Kerala resale and new flats (HiLITE Residency, HiLITE Olympus, Galaxy, Skyline), plots and commercial land; **Dubai**: Sobha Hartland II, Sobha Central, Sobha The Element (Sobha Realty), DAMAC, Danube, Binghatti, Emaar, Arada, Samana, BNW projects; one "Super Luxury Premium Apartments from Sobha Limited at Vytila, Ernakulam" | listings crawl, 10:43 IST |
| Instagram | **@big.deals.realtors**: 3,729 followers, 656 posts; bio "We are Kerala's No 1 RERA Registered Real Estate Firm with 8 Branches in Kerala and an Overseas Branch at Dubai."; link bigdeals.pro. The site's own link, @big_deals_realtors, is dead ("Profile isn't available") | logged-out profile, 10:43 and 10:58 IST |
| Facebook | facebook.com/BigDealsRealtors, "BIG DEALS - The Real Estate Consultants \| Kozhikode", 2,164 followers, 367 check-ins; page created 31 Mar 2016, renamed once; managers in India (7) and the UAE (1) | FB og data 10:46 IST; Ad Library page transparency 11:20 IST |
| YouTube | "BiG Deals Property Consultants", @bigdealspropertyconsultant610, 468 subscribers, 23 videos (most-viewed "OXY VILLA Video Brochure", 4.4K views, about four years ago) and 60 Shorts (most-viewed 4K views). Mostly the same videos as Instagram; the 2026 location films are not there | channel pages 10:43 IST |
| LinkedIn / X | linkedin.com/company/big-deals-realtors, x.com/BigDealsRealtor (linked from its site) | bigdeals.pro |
| Brand styling | Three horizontal stripes bending right beside "BIG DEALS", "Your Dreams Our Deals" underneath. Solid blue **#00429E** (sampled from the logo reveal; the IG avatar renders it about #134286). White wordmark on blue for ads and reels; their reels carry a small white logo top left | OwGe reel frame, IG avatar |

Name clashes to keep out of copy and schema: **bigdeals.vip** ("BigDeals - Shopping Online", an e-commerce site), **bigdealsrealtors.com** (no longer resolves), **Prime Big Deals INDIA** (a different Vengery, Kozhikode agent on JustDial), "BIG Deals - UK" (a Facebook page), CVS "Extra Big Deals", Amazon "Big Deal Days".

---

## 3. How to name the developers honestly

| Founder wrote | Correct name | Why | Use on the page |
|---|---|---|---|
| "shoba realty" | **Sobha Limited** (brand styled SOBHA; renamed from Sobha Developers Ltd in 2014) for the Kerala projects | The public location shoot is at **Sobha Bellevue** ("Bellevue by SOBHA"), Feroke, Kozhikode: 298 residences, K-RERA/PRJ/KKD/135/2026, by Sobha Limited (sobha.com). Big Deals itself says "Sobha Developers" | "Sobha" in running copy; "Sobha Bellevue, a Sobha Limited project in Feroke" where the developer is named in full |
| (same) | **Sobha Realty** is a separate Dubai company (Sobha LLC) behind Sobha Hartland II, Sobha Central and Sobha The Element, which Big Deals lists on bigdeals.pro | No public Big Deals reel shows a Sobha Realty shoot | Never write "Sobha Realty" unless the founder confirms a Dubai shoot at a Sobha Realty project |
| "prestige builders" | **the Prestige Group** (Prestige Estates Projects Ltd, Bengaluru) | Prestige Ocean Pearl, West Hill, Kozhikode: four towers on about 6.5 acres, "530 premium homes" (project sites); K-RERA/PRJ/KKD/139/2022 | "Prestige Ocean Pearl, a Prestige Group project at West Hill" |
| "etc" | **DAMAC** (DAMAC Properties, Dubai) | The 14 Jul 2025 reel ("Damac hills 2") | Name only if the founder confirms we shot it |

Rules for every string (copy, alt, captions, JSON-LD):
- Big Deals **sells** these projects; we **filmed at** them for Big Deals. Say "at the Sobha and Prestige projects Big Deals sells", never "for Sobha", "with Prestige", "Sobha campaign" or "Prestige shoot".
- Sobha, the Prestige Group and DAMAC are **not Marketlube clients**, are not in `company.ts`, the logo strip, `usedBy`, `mentions` or any "brands we've worked with" list, and nothing implies they approved the work.
- No developer logos: our stills avoid them (the Prestige lounge frames of 2024 show the Prestige Group logo on the wall, so they were not exported).
- Developer figures (530 homes, 298 residences, prices) are the developers' or Big Deals' ad copy, never our results. Prices in reels and ads belong to their dates.

---

## 4. The work in public

### 4.1 Location shoots (evidence)

Reel data: logged-out reels tab of @big.deals.realtors, replayed page by page (Instagram's own graphql, `play_count` per reel), 10:43 to 10:44 IST; captions, dates (`taken_at`), location tags and collaborators from each public reel page, 10:45 to 10:55 IST; lengths from the MP4s (Swift AVFoundation).

| Posted | Reel | Where (location tag) | Developer · project | Length · format | Plays · likes (30 Sep 2026) | What's on screen |
|---|---|---|---|---|---|---|
| 11 Apr 2026 | [DW_DzBwp-62](https://www.instagram.com/reel/DW_DzBwp-62/) | (tag: Big Deals' page) | Prestige Group · Prestige Ocean Pearl | 78 s · 720×1280 | **70,116** · 234 | Presenter walks out from a Calicut cafe, past an IT park ("5 coding companies") and a construction site ("Mivan"), coffee on a terrace facing the beach, the experience centre and scale model ("530 Apartments", "Luxurious", "8000 SQFT", "12000 SQFT") |
| 4 Mar 2026 | [DVdPCxrEh1m](https://www.instagram.com/reel/DVdPCxrEh1m/) | Calicut Beach | same | 69 s | 2,033 · 16 | shorter cut, same caption |
| 1 Mar 2026 | [DVUtCO9Ej6z](https://www.instagram.com/reel/DVUtCO9Ej6z/) | Calicut Beach | same | 79 s | 2,099 · 26 | same film, collab with two Big Deals staff accounts |
| 22 Sep 2026 | [DdlDibnJB9E](https://www.instagram.com/reel/DdlDibnJB9E/) | Feroke | Sobha Limited · Sobha Bellevue | 110 s · 720×1280 | 7,091 · 48 | Riverside cafe ("Ithano Miyawaki forest"), a drive (Manglish captions: "Nammal inn engotta povnne"), site hoardings ("Kerala's first"), walk on the plot by the Chaliyar and Feroke bridge ("Only 1.5 acres flat", "2.5 acres common areas, amenities", "Just 20% now"). Also cuts in Sobha's renders (towers, forest, pool, gym) |
| 14 Jul 2025 | [DMFUYP_znD5](https://www.instagram.com/reel/DMFUYP_znD5/) | (tag: HiLITE Business Park) | DAMAC · caption "Damac hills 2" | 105 s · 720×1280 | 1,517 · 12 | Presenter to camera on a Dubai golf course with the skyline behind ("8 to 10 years back everyone used to invest in beach front and downtown property", "like Nakheel developed Palm Jumeirah"). A Trump-branded clubhouse appears at 8.4 s |
| 21 Mar 2024 | [C4w8OahoCnw](https://www.instagram.com/reel/C4w8OahoCnw/) | none | Prestige Group · Prestige Ocean Pearl | 90 s | 6,029 · 144 | Earlier style, no logo overlay: arrival by car, the sales lounge and scale model, a sample flat with the sea beyond the glass, lunch at the dining table |
| 14 Mar 2024 | [C4fPUxkr7Ik](https://www.instagram.com/reel/C4fPUxkr7Ik/) | none | same | 87 s · 1080×1920 | 4,251 · 83 | Rooftop cafe conversation facing the site, "Premium car", then the Prestige sales lounge (Prestige Group logo on the wall) |
| 2 Jul 2025 | [DLmHY5YoD_-](https://www.instagram.com/reel/DLmHY5YoD_-/) | (tag: Big Deals' page) | unnamed: "the most awaited apartment project by a leading Kerala builder" | 65 s | **131,378** · 631 | Cinematic skit on a land site with Big Deals staff ("83 apartments"), pre-launch offer |

Not location shoots at a developer's project, but in the same style and possibly ours: "Invest in Dubai, Where the World Comes Together" (16 Sep 2025, 60 s, a sit-down conversation in a hotel lobby, **1,193,945 plays**, 1,100 likes), "Dubai Property Show, Trivandrum" (10 Sep 2025, 162,993 plays), "Kozhikode to the air" lift-poster teaser (25 Mar 2026, 18,473 plays), "The shoot vs the shot" behind-the-scenes (8 Apr 2026, a phone on a gimbal in an office lobby, 3,035 plays).

Earlier project content that is **not** a location shoot: a Prestige Group CGI walkthrough with Big Deals' old logo (25 Jun 2023, 1080×608) and sample-flat walkthroughs of Sobha Atlantis and Marina One in Kochi with a presenter (6 and 13 Sep 2023).

Totals [derived, 30 Sep 2026]: the eight reels in the table have 224,514 plays; the three 2026 Prestige Ocean Pearl posts 74,248; the two 2024 ones 10,280.

### 4.2 How the films are made (what a builder can say)

From the frames, with no claim about who made them yet:
- Vertical 9:16, 60 to 110 seconds, 25 to 30 fps, a small white Big Deals logo top left.
- Presenter-led stories with Big Deals' own team on camera: out of the office, into the car, onto the site, a sit-down with the view, then the scale model or plot, then the offer.
- Bold on-screen labels carry the numbers ("530 Apartments", "8000 SQFT", "2.5 acres"), captions in Manglish and English over Malayalam conversation.
- The developer's renders are cut in only where the building doesn't exist yet (Sobha Bellevue).
- One film is posted more than once and re-cut (Prestige Ocean Pearl: 79, 69 and 78 second versions).

### 4.3 Instagram numbers

| | 30 Sep 2026 | Earlier |
|---|---|---|
| Followers | **3,729** (profile header 10:58 IST; the meta tag read 3,727 at 10:43) | 1,729 in our portfolio mockup (between 21 Mar 2024 and 28 Jan 2025) |
| Posts | 656 | 545 in the mockup |

Reels tab: **181 reels, 2,243,511 plays, 12,732 likes**; 178 first posted by Big Deals (2,231,036 plays), 3 collab reels first posted by other accounts (12,475). Dates match the id-derived dates for all 181.

| Year | Reels | Plays |
|---|---:|---:|
| 2022 | 15 | 20,316 |
| 2023 | 46 | 88,091 |
| 2024 | 64 | 415,168 |
| 2025 | 35 | 1,585,017 |
| 2026 (to 22 Sep) | 21 | 134,919 |

Candidate windows for the founder to pick (don't publish a window until he names our months):

| Window | Reels · plays |
|---|---|
| 21 Mar 2024 to 28 Jan 2025 (mockup era) | 42 · 254,874 |
| Jul 2025 to Sep 2026 (current film style) | 39 · 1,666,488 |
| Jul to Dec 2025 | 18 · 1,531,569 |
| Calendar 2025 | 35 · 1,585,017 |
| Jan to Sep 2026 | 21 · 134,919 |
| 21 Mar 2024 to 30 Sep 2026 | 96 · 1,972,674 |

Top reels:

| Plays | Likes | Posted | Reel | What it is |
|---:|---:|---|---|---|
| 1,193,945 | 1,100 | 16 Sep 2025 | DOqlDppEr5x | "Invest in Dubai, Where the World Comes Together" (sit-down conversation, 60 s) |
| 162,993 | 280 | 10 Sep 2025 | DObaikrkgzv | Dubai Property Show, Trivandrum, 21 Sep 2025 (26 s) |
| 133,193 | 116 | 1 Mar 2024 | C398MfPPcyp | Dubai and Qatar Property Show at HiLITE Business Park, 2 and 3 Mar 2024 |
| 131,378 | 631 | 2 Jul 2025 | DLmHY5YoD_- | Pre-launch skit on a land site |
| 70,116 | 234 | 11 Apr 2026 | DW_DzBwp-62 | Prestige Ocean Pearl location film |
| 58,623 | 42 | 28 Oct 2024 | DBqA4BKodaf | "Why billionaires across the world are migrating to Dubai" |
| 49,000 | 465 | 19 Jun 2024 | C8ZRqAYP2kP | Dubai Property Show, Hotel Tripenda, Calicut |
| 37,780 | 110 | 31 Jul 2023 | CvW_yaBt3Ob | Dubai Property Show, Kannur |
| 34,348 | 253 | 26 Jul 2024 | C94Qst0pJsl | "Now everyone can invest in Dubai" |
| 21,427 | 156 | 29 Oct 2024 | DBsx8uQAk6I | Villas from top builders |
| 18,473 | 116 | 25 Mar 2026 | DWTC_0rJG2N | Lift-poster teaser |

Plays to likes: the top five run from 208 to 1,148 plays per like, against a median of 56 across all 181 reels (middle half 31 to 89). That fits boosted posts. Say "Instagram's public counts, which include paid views"; never call them organic.

Big Deals' own post of 12 Aug 2025 celebrates "1M Views!" (no scope given): their claim, not ours.

### 4.4 Meta Ad Library

Page "BIG DEALS - The Real Estate Consultants", id **1704779413127893** (the same id Instagram lists as the account's linked Facebook page). Logged out, all ad types.

- **India, active only** (11:00 IST): **~12 results**. Captured in `bigdeals-meta-ad-library-2026-09-30.webp`.
- **India, all** (10:57 IST): ~18 results. **All countries** (10:58 IST): ~24 results, 22 loaded: 15 active, 7 inactive. **UAE** (10:58 IST): ~9 results, all inactive (the EU-archived ones below).
- India keeps no archive of inactive commercial ads. The inactive ones shown here carry "EU transparency", which is why they survive; older ads can't be seen or counted.
- Exact phrase "prestige ocean pearl" (India): ~5 results, 3 of them Big Deals'. Exact phrase "sobha bellevue": ~8 results from other pages ("Bellevue Calicut", "Sobha bellevue", "Bangalore Select").

| Library ID | Status | Dates | Live in India on 30 Sep | Format | Ad text (trimmed, phone numbers removed) |
|---|---|---|---|---|---|
| 1355730452582017 | Active | since 21 Jul 2026 | yes | image | "A new icon is rising on Calicut's skyline. ... riverfront living with breathtaking sea views, 42-storey twin towers ... Launching Soon in Calicut." (matches Sobha Bellevue's description; the text doesn't name it) |
| 1856283015756753 | Active | since 31 Jul 2026 | | image | "an iconic riverfront and sea view destination featuring 42-storey twin towers ..." |
| 2249742542452391 · 4633786226851725 · 1090282907298112 | Active | since 18 Aug, 24 Aug, 11 Sep 2026 | first one | image | Malaparamba pre-launch, "23 Storied Premium Apartment Project", from ₹8,750 per sq ft (Malayalam and English) |
| 1440628587880993 | Active | since 6 Sep 2026 | yes | video | 6,400 sq ft commercial space for rent, Malikkadavu |
| 1048261444849412 | Active | since 7 Sep 2026 | yes | image, five text versions | Sowparnika Florenzza, Kunnamangalam, 2 and 3 BHK from ₹55 lakh |
| 1051483307709078 | Active | since 12 Sep 2026 | yes | video | Danube Properties, "0.5% monthly payment plan" |
| 2257284891725585 | Active | since 19 Sep 2026 | yes | video | "₹80 Lakhs. One Property. Explore the rental-income potential of Dubai real estate with Danube Properties." **Its copy contains a pasted AI drafting note** ("Important: If ₹80 lakh is presented as a specific projected return, I'd phrase it as ... unless your campaign has verified figures ..."). If this is our ad, fix it today |
| 1071677252136001 · 2057311214978384 | Active | since 23 Sep 2026 | yes | video | Velliparamba 4 and 5 BHK, "41 units", from ₹3.68 crore · a generic "find your dream home" film |
| 1092775833204010 | Active | since 24 Sep 2026 | yes | image | "Sea view living ... from ₹9,300 per sq ft. Pay only 20% now & balance next year." |
| 28471627815831493 · 2416866732455217 | Active | since 25 and 29 Sep 2026 | yes | video | HiLITE Olympus, HiLITE Cypress (resale/new flats) |
| 1632844748548449 | Active | since 26 Sep 2026 | yes | image | Sea-facing 3 BHK for rent, Payyambalam, Kannur |
| 1096848552652870 · 799421752507045 · 656780800350285 | Inactive | 6 Sep to 2 Oct 2025 · 16 Sep to 2 Oct 2025 · 6 Sep to 1 Oct 2025 | | image | **Prestige Ocean Pearl**: "Premium 3/4 BHK Homes at ₹1.35 Cr*, Calicut Beach View", "Book your flat by just paying 10%", "a luxurious beachfront residential development by Prestige Group". Also listed under the UAE filter |
| 718453741337749 | Inactive | 4 Jan to 5 Feb 2026 | | video | "Invest in Dubai: tax-free returns, Dubai Golden Visa ... Invest in Dubai from any of our branches in Kerala." Also listed for the UAE |
| 1203694768498278 | Inactive | 16 to 17 Dec 2025 (14 hours) | | video | Senior-citizen flat design |
| 1159734952700278 · 4125230814459723 | Inactive | 19 Sep to 2 Oct 2025 | | ? | Removed by Meta for its Advertising Standards. Not for the page |

**The "Bellevue Calicut" page** (id 1355800367609406, category Property, Instagram @bellevue_calicut with 20 followers, created 27 Aug 2026): two active ads (started 23 and 25 Sep 2026: "SOBHA Bellevue brings premium 3 & 4 BHK residences to an exceptional waterfront address. Starting from ₹3.21 Cr with an early bird offer ... Register your interest") whose links go to sobhacalicutbellevue.com. Who runs this page isn't public.

The Library shows who paid for each ad, not who made it.

### 4.5 Landing page: sobhacalicutbellevue.com

[checked 11:01 IST] A one-page, hand-built static site (Apache; last-modified 21 Sep 2026): hero "Ultra-Luxury Waterfront Apartments in Calicut", a callback form (name, phone, email, budget) posting to Google Apps Script, WhatsApp buttons, gallery, six floor plans, map, footer "© 2026 Sobha Calicut Bellevue | Marketed by BigDeals Realtors" and "This is not the official developer website, but an authorized channel partner page for collecting Expressions of Interest (EOI)". It ranks fifth for "sobha bellevue calicut" in our US-index check. Uses Sobha's logo as its favicon and "| Sobha Limited" in its title.

If it's ours, two fixes before we point to it: its disclaimer still says "awaiting RERA approval" while Sobha publishes K-RERA/PRJ/KKD/135/2026, and it says 45 floors, 4.5 acres and possession December 2030 where sobha.com says 4.31 acres and completion December 2033. Either way, **don't show it on our page**: it is dressed in Sobha's branding.

### 4.6 Not ours (never claimed)

- bigdeals.pro (Chrisans Web Solutions).
- The logo and "fresh look" (OwGe, revealed 21 Mar 2024).
- Developer renders, brochures and CGI inserts inside the films (Sobha, Prestige Group).
- Anything before our window (to be set by the founder).

---

## 5. SERP checks (30 Sep 2026)

Web search tool (US index) unless marked; one Brave pass with country=IN.

| Query | What ranks (top of list) | Notes |
|---|---|---|
| big deals realtors | Crunchbase · ZoomInfo ×2 · Instagram @big.deals.realtors · Facebook · bigdealsrealtors.com/about-us.htm (dead) · RealEstateIndia · ContactOut · RocketReach · bigdeals.pro/about.php | directories and socials, no editorial page |
| big deals realtors (Brave, IN) | RealEstateIndia · LinkedIn company · bigdeals.pro/about.php · bigdeals.pro · JustDial · Instagram · bigdealsrealtors.com · Facebook · Crunchbase · kozhikode.directory · bigdealproperties.in (another firm) · indiafilings (MAZ BIG DEALS REALTORS LLP) | same picture |
| big deals calicut real estate | Facebook · Quickerala · 99acres "Big Deals, Kunnathupalam Calicut & Naikkanal Thrissur" · IndiaMART "Big Deals Property Management" · RealEstateIndia · a bigdeals.pro listing | |
| big deals kozhikode | ZoomInfo · Facebook · IndiaMART · RealEstateIndia · ExportersIndia · JustDial "Prime Big Deals INDIA" (**a different firm**) · bigdeals.pro · JustDial "Bigdeals Realtors, Mavoor Road" · zomy.in | name clash |
| big deals property consultants kozhikode | ZoomInfo · Facebook page + reviews · IndiaMART · ExportersIndia · RealEstateIndia · JustDial · bigdeals.pro | |
| "big deals" dubai property show calicut | Dubai expo sites, Gulf News, then Big Deals' Facebook, 99acres, Quickerala | Big Deals' shows aren't covered by press |
| sobha bellevue calicut | sobha.com ×2 · sobhaltd.in · thithithara · **sobhacalicutbellevue.com (#5)** · Wikipedia tallest buildings · Sobha Bela Encosta · YouTube | Big Deals' EOI page is on page 1 |
| prestige ocean pearl calicut | SkyscraperCity · 99acres resale · several channel-partner microsites | no Big Deals page |
| real estate video production calicut | TechBehemoths list · SpiderWorks · US agencies · Volant · VistGrow · Quadcubes · Konzepta | the category term belongs to `/services/video-production`, not this page |

Takeaways: the brand SERP is directories and socials, so "Big Deals Realtors" + case study / marketing / videos is winnable. Don't target developer or project terms ("sobha bellevue", "prestige ocean pearl"): those are Sobha's and Prestige's queries, and a case study ranking for them would read as borrowing their names.

---

## 6. What the founder's brief lets us say, and how to label it

| Claim | Label | Public support |
|---|---|---|
| We made Big Deals' videos | Reported by our team | 181 reels on the account; which are ours is open |
| Including location shoots at projects by major developers (Sobha, the Prestige Group) | Reported by our team | Prestige Ocean Pearl films (2024, 2026), Sobha Bellevue film (Sep 2026) [checked] |
| We ran its ads and performance marketing | Reported by our team | Big Deals' Ad Library page: 12 live in India on 30 Sep 2026; Prestige Ocean Pearl ads Sep to Oct 2025 [checked, authorship open] |
| Its website isn't ours | fact | footer credit to Chrisans Web Solutions [checked] |
| Any count (plays, followers, ads) | Instagram / Meta Ad Library, 30 Sep 2026 | [checked]; Big Deals' numbers, not results we claim |

No founder figures exist for leads, bookings, spend or sales. Publish none until he gives them, with a period, as "Reported by our team".

---

## 7. Assets in `public/case-studies/big-deals/`

All made on 30 Sep 2026. 10 files, **4,852,229 bytes (about 4.6 MB)**, budget 12 MB. Stills are sharp WebP q80 (≤ 117 KB each); previews are muted H.264 cut with `encode-preview` (Swift AVAssetReader to AVAssetWriter), 540×960, 30 fps, fast-start, video only, each ≤ 1.7 MB. Each preview's `.webp` of the same name is its first frame, so the poster doesn't jump. No phone numbers, car plates or developer logos in any file; people on screen are Big Deals' own presenters in their public posts (no children).

| File | Size | What it is | Suggested alt · caption |
|---|---|---|---|
| `bigdeals-ig-profile-2026-09-30.webp` | 1600×718, 55 KB | Logged-out desktop profile header, captured 10:58 IST: logo, 3,729 followers, bio, bigdeals.pro, seven highlights (phone text in one highlight blurred) | "Instagram profile of Big Deals, @big.deals.realtors, on 30 Sep 2026: 3,729 followers" · "Instagram, 30 Sep 2026" |
| `bigdeals-reel-prestige-ocean-pearl-2026-04-11.webp` + `.mp4` | 720×1280, 98 KB · 540×960, 10 s, 1.68 MB | From 47 s of DW_DzBwp-62: a Big Deals presenter shows a visitor the scale model in the Prestige Ocean Pearl experience centre ("530 Apartments" label); the cut runs through the hall to the sea view | "A presenter shows a visitor the scale model of Prestige Ocean Pearl's towers in its experience centre in Kozhikode" · "Big Deals' reel at Prestige Ocean Pearl, a Prestige Group project at West Hill. 11 Apr 2026, 70,116 plays on 30 Sep 2026" |
| `bigdeals-reel-sobha-bellevue-2026-09-22.webp` + `.mp4` | 720×1280, 116 KB · 540×960, 7.1 s, 1.26 MB | From 52.2 s of DdlDibnJB9E: two presenters on the plot above the Chaliyar, Feroke bridge behind ("Only 1.5 acres flat", "2.5 acres common areas" labels). Location footage only: the cut stops before the lens flare and has none of Sobha's renders | "Two presenters on the Sobha Bellevue site in Feroke, with the Chaliyar river and the Feroke bridge behind them" · "Big Deals' pre-launch reel at Sobha Bellevue, a Sobha Limited project. 22 Sep 2026" |
| `bigdeals-reel-damac-hills-dubai-2025-07-14.webp` + `.mp4` | 720×1280, 89 KB · 540×960, 7.6 s, 1.35 MB | From 0 s of DMFUYP_znD5: golf course, cart path and skyline, then the presenter to camera. The cut ends at 7.6 s, before the Trump-branded clubhouse at 8.4 s | "A golf course with a cart path and towers on the horizon in Dubai, the opening of a Big Deals reel" · "Big Deals' reel filmed in Dubai, 14 Jul 2025" (use only if the founder confirms it's ours) |
| `bigdeals-reel-invest-in-dubai-2025-09-16.webp` | 720×1280, 39 KB | Opening frame of DOqlDppEr5x: two people at a table in a dim hotel lobby | "Two people talk at a table in a hotel lobby, the opening shot of Big Deals' Invest in Dubai reel" · "16 Sep 2025, 1,193,945 plays on 30 Sep 2026" |
| `bigdeals-reel-pre-launch-site-2025-07-02.webp` | 720×1280, 68 KB | Opening frame of DLmHY5YoD_-: a cleared red-earth plot below a wooded hill, two people crossing it | "A cleared red-earth plot below a wooded hill, where a Big Deals pre-launch reel opens" · "2 Jul 2025, 131,378 plays on 30 Sep 2026" |
| `bigdeals-meta-ad-library-2026-09-30.webp` | 1600×1213, 93 KB | Meta Ad Library, Big Deals' page, India, active ads (11:00 IST): "~12 results" and three cards (Calicut skyline launch teaser, Malaparamba pre-launch, Malikkadavu commercial space). Phone numbers in two creatives blurred; the first creative is a developer render | "Meta Ad Library page for Big Deals on 30 Sep 2026, showing about 12 active ads" · "Meta Ad Library, 30 Sep 2026" (only if the founder confirms the current ads are ours) |

Not exported, on purpose: the 2024 Prestige lounge frames (Prestige Group logo on the wall), the Sobha Bellevue EOI page (Sobha branding), Sobha's renders inside the films, the car shots (number plates), close-ups, the behind-the-scenes lift reel (a staff member full-frame, authorship unclear), and anything from bigdeals.pro.

Preview rules for the builder: poster first, `preload="none"`, play only in view, pause out of view, no autoplay under reduced motion or Save-Data, never the LCP element. Captions say "Big Deals' reel" until the founder confirms which films are ours; then "Our location shoot for Big Deals".

Raw material (scratchpad, may be wiped): `bigdeals/reels-caps.json` (181 reels with captions), `bigdeals/vid/*.mp4` (23 source reels), `bigdeals/adlib/*.txt`, `bigdeals/listings.txt`.

---

## 8. The case study

### 8.1 Identity

| Field | Proposal |
|---|---|
| slug | `big-deals-realtors` → `/case-studies/big-deals-realtors` |
| name · org | Big Deals Realtors · Big Deals |
| url · urlLabel | `https://www.instagram.com/big.deals.realtors/` · "@big.deals.realtors" (the proof lives there; the website isn't ours) |
| kind · status | Client · "Delivered" (the brief is past tense). "Live" if the founder says we still run it |
| tagline (H1 line 2) | **"Property videos shot on location, and the ads behind them"** (57) |
| H1 | "Big Deals Realtors" + tagline, server-rendered, one H1 |
| oneLiner (151) | "Property videos shot on location at the Sobha and Prestige projects Big Deals sells in Calicut, and the Meta ads and performance marketing behind them." |
| SEO title | **"Big Deals Realtors: real estate videos and ads"** (46; 59 with " \| Marketlube"). Alt: "Big Deals Realtors, Calicut: property videos" (44; 57) |
| SEO description (157) | **"Big Deals Realtors, Calicut: we shot its property videos on location at Sobha and Prestige projects it sells, and ran its Meta ads and performance marketing."** |
| industry | `{ label: "Real Estate", slug: "real-estate" }` |
| services | `["video-production", "performance-marketing", "social-media-marketing"]` (no web: the site and the EOI page aren't ours unless confirmed) |
| markets | `["kerala"]`; add `"uae"` only if the founder confirms the Dubai shoot or the UAE-delivered ads are ours |
| color · ink | `#00429E` · `#ffffff` (Big Deals blue, flat; contrast about 9.2:1). Confirm the hex with Big Deals |
| word | Default `{ big: "On site", small: "property videos shot where buyers will live" }`. If the founder confirms the reel: `{ big: "1.19M", small: "plays on one reel, Instagram's count on 30 Sep 2026" }` |
| hero · heroSide | `bigdeals-reel-sobha-bellevue-2026-09-22.webp` (location, river, no logos) · `bigdeals-ig-profile-2026-09-30.webp` |
| cover (hub card) | `bigdeals-reel-prestige-ocean-pearl-2026-04-11.webp` |
| facts | Client: "Big Deals Realtors, Kozhikode (Calicut)" · Business: "Property consultants and developer channel partners, with branches in Kerala and Dubai" · Our work: "Property videos and location shoots, Meta ads, performance marketing" · Instagram: "3,729 followers on 30 Sep 2026" |
| summary | "Big Deals sells homes, land and new launches from Calicut, as a channel partner for developers such as Sobha and the Prestige Group, and sells Dubai property to buyers in Kerala. Our team made its property videos, including location shoots at the projects it sells, and ran its Meta ads and performance marketing, as our team reports it. Big Deals' website was built by another firm." |

### 8.2 Chapters (story order)

1. **The brief** · eyebrow "The brief" · title "A Calicut realtor that sells other people's launches." Body: Big Deals has sold property from Calicut since 2008, in its own words, with branches across Kerala and one in Dubai. Besides resales, land and rentals, it sells new projects as a channel partner for developers such as Sobha and the Prestige Group, and Dubai projects to buyers in Kerala. Every partner selling a launch gets the same brochure and renders, so what sets one apart is showing buyers the actual place and following up fast. Our brief, as our team reports it: the videos, the ads and the performance marketing. Points (no tile): "Head office: HiLITE Business Park, Calicut" · "Sells: resale homes, land, rentals, new launches, Dubai property" · "Website: bigdeals.pro, built by another firm".
2. **Location shoots** · eyebrow "The video engine" · title "We take the camera to the site." Body: A render shows a building that doesn't exist yet. A location shoot shows what a buyer will live with: the beach in front of Prestige Ocean Pearl at West Hill, the Chaliyar beside Sobha Bellevue in Feroke. The films follow a presenter from Big Deals out of the office, into the car and onto the site, sit down with the view, walk the scale model or the plot, and end on the offer. Bold labels carry the numbers; captions mix Malayalam and English. Reels: the three previews (Prestige Ocean Pearl, Sobha Bellevue, Dubai), each with date and plays. Label line under the reels: "Big Deals' reels on Instagram. Location shoots at Sobha and Prestige projects reported by our team." Link: `/services/video-production`.
3. **Ads and performance marketing** · eyebrow "Ads" · title "Every film gets a job in the ad account." Body (public facts only): The films and listings run as Meta ads from Big Deals' page: pre-launch and launch offers for developer projects, Dubai investment films for buyers in Kerala, resale and rental listings, each with a "Get offer" or sign-up button. On 30 Sep 2026, 12 of Big Deals' ads were live in India, 7 of them video. The Prestige Ocean Pearl campaign ran from 6 Sep to 2 Oct 2025 and reached the UAE as well as Kerala. Image: `bigdeals-meta-ad-library-2026-09-30.webp` (only if the current ads are ours; otherwise no image and a softer "Big Deals' page runs..."). Link: `/services/performance-marketing`.
4. **How the videos are used** · eyebrow "One shoot, many uses" · title "One shoot, used five ways." Body: the same film goes out as a reel, again as a re-cut (the Prestige Ocean Pearl film went out three times), as a paid ad, as a YouTube Short (the pre-launch, "Invest in Dubai" and Trivandrum show films are on Big Deals' channel), and as the invite to a property show (Big Deals' reels promote Dubai Property Shows in Calicut, Kannur, Manjeri, Perinthalmanna, Kottakkal, Thalassery and Trivandrum, and a Calicut property show held in Dubai in Feb 2024). [inferred] The "Invest in Dubai" video ad (4 Jan to 5 Feb 2026) runs 1:00, the length of the 16 Sep 2025 reel, so it is probably the same film. Stills: `bigdeals-reel-invest-in-dubai-2025-09-16.webp` + `bigdeals-reel-pre-launch-site-2025-07-02.webp`. Only the uses the founder confirms stay in.
5. **What's next** (optional) · "Publishing the funnel, not just the views." We'll add lead, site-visit and booking numbers only when Big Deals approves them, with their source and date.

Phones: `phoneInFlow: 2` (brief + location shoots in flow; ads and uses on the rail).

### 8.3 Stats row

| value | label | source | asOf |
|---|---|---|---|
| 70,116 | plays on the Prestige Ocean Pearl location reel (11 Apr 2026) | Instagram public view count | 30 Sep 2026 |
| 1,193,945 | plays on Big Deals' most-watched reel (16 Sep 2025) | Instagram public view count | 30 Sep 2026 (only if the founder confirms it's ours) |
| 12 | Meta ads live in India, 7 of them video | Meta Ad Library | 30 Sep 2026 (only if ours) |
| 3,729 | Instagram followers, @big.deals.realtors | Instagram profile | 30 Sep 2026 |

If the founder names our window, add: "[n] plays on [n] reels posted [month] to [month]" (Instagram public counts, 30 Sep 2026) from §4.3, labelled as a sum we made [derived].

statsTitle: "Public counts anyone can check, read on 30 Sep 2026"

proofTitle: "Shot on site, counted in public."

proofNote (draft, 3 sentences): "Play, follower and ad counts are Big Deals' public figures, read logged out on 30 Sep 2026 from Instagram and Meta's Ad Library; Instagram's counts include paid views, and the Library shows who ran an ad, not who made it. That we made Big Deals' videos, including location shoots at Sobha and Prestige Group projects, and ran its ads and performance marketing is reported by our team; Sobha and the Prestige Group are the developers of projects Big Deals sells, not Marketlube clients. Big Deals' website was built by another firm, and we don't publish its leads, bookings or ad spend."

rankings: `[]`.

### 8.4 JSON-LD (site @graph style, `src/lib/seo.ts`)

Article + BreadcrumbList like the other studies. `about` = `entity`:
- `type: "Organization"` (a `RealEstateAgent` node would fit better; only if the type union is extended)
- name "Big Deals Realtors", `alternateName: ["Big Deals", "BiG Deals Property Consultants"]` (leave out the Facebook page name: it has a spaced hyphen)
- `url: "https://bigdeals.pro/"` (their site as the org's URL, fine; never as our work)
- `sameAs`: `https://www.instagram.com/big.deals.realtors/`, `https://www.facebook.com/BigDealsRealtors/`, `https://www.youtube.com/channel/UCz5lGKe48NkJdBWj4gR3TTQ`, `https://www.linkedin.com/company/big-deals-realtors`
- `address: { locality: "Kozhikode", region: "Kerala", country: "IN" }` (no street)
- `slogan: "Your Dreams Our Deals"`, `foundingDate: "2008"` (Big Deals' own statement)
- no `legalName` until confirmed; no AggregateRating, Review, Offer, `mentions` of Sobha or Prestige, or VideoObject (the previews are cut from Big Deals' Instagram uploads, not our hosted films).

`published` / `modified` = the real ship date.

### 8.5 Links in

- `/industries/real-estate`: IndustryCases picks it up via `industry.slug` (the page targets "NRI real estate lead generation (Gulf Malayalis)", which the UAE-delivered Prestige ads fit).
- `/services/video-production` (location shoots), `/services/performance-marketing`, `/services/social-media-marketing` via `services`.
- `/work/big-deals-social`: add "Full story" to the case study; the study's `related` points back ("The feed we designed for Big Deals").
- Home client strip `src/components/home/extra/clients.ts:10`: point "Big Deals" at the case study.
- `/digital-marketing-agency-dubai`: a supporting line only if the Dubai shoot is confirmed ours ("We've filmed in Dubai for a Kerala realtor selling Dubai property").
- The Hiline study (when built) as the related real-estate story; `/case-studies` hub, "next story" order, `llms.txt`, sitemap.

### 8.6 SEO-KEYWORDS.md row (draft for §1.1)

| `/case-studies/big-deals-realtors` | NEW (30 Sep 2026) | big deals realtors | big deals realtors calicut · big deals calicut · big deals kozhikode · big deals property consultants · bigdeals realtors · big deals realtors case study · big deals realtors marketing · real estate video production calicut (owned by `/services/video-production`, supported here) · real estate marketing case study kerala · channel partner marketing kerala (brand rows unvalidated: not in the 493-query harvest; docs/research/bigdeals.md §5) | Big Deals Realtors: real estate videos and ads (46) | P1 (brand) | Client brand page (docs/research/bigdeals.md). H1 "Big Deals Realtors" + "Property videos shot on location, and the ads behind them". Videos incl. location shoots at Sobha and Prestige projects Big Deals sells, ads and performance marketing are "Reported by our team"; reel, follower and ad counts are public figures of 30 Sep 2026. Sobha (Sobha Limited) and the Prestige Group are named as developers of projects Big Deals sells, never as clients; no developer logos; "Sobha Realty" never used. bigdeals.pro (Chrisans Web Solutions) and the logo (OwGe) are not ours and are never claimed. JSON-LD: Article with `about` Organization (Big Deals Realtors, bigdeals.pro, Kozhikode, IG / FB / YouTube / LinkedIn `sameAs`, foundingDate 2008 in its own words; no legalName, rating or VideoObject). Don't target project terms (sobha bellevue, prestige ocean pearl). Links in: hub, `/industries/real-estate`, video, performance and social pillars, `/work/big-deals-social` ("Full story"), home client strip, `llms.txt` |

---

## 9. Guardrails (don't claim)

- Don't show, link as ours, or describe bigdeals.pro; don't claim the logo or brand identity (OwGe).
- Don't call a reel "ours", or credit its shoot, edit or presenter direction to us, until the founder confirms which reels we made.
- Don't imply Sobha, the Prestige Group or DAMAC hired, approved or endorsed us; no developer logos, names in the client strip, "partner" language or project keywords in the title/description beyond the one honest mention.
- No leads, enquiries, site visits, bookings, sales, cost per lead, spend, reach or growth figures without the founder, a period and the "Reported by our team" label. Never "organic" for these plays.
- No names of Big Deals' people (the CEO and staff are named in public posts; we still don't use them), no phone numbers, no street address beyond "HiLITE Business Park, Calicut" if needed.
- No ReelsBuddy, no fees, no em dashes or spaced en dashes in any visible string (the Facebook page name has a spaced hyphen: avoid quoting it).
- Don't show the removed ads, the AI note in the Danube ad, or the EOI page.

---

## 10. Questions only the founder can answer

1. **When did we work with Big Deals** (start and end months), and is it ongoing? This sets `status`, the window sum (§4.3) and whether today's live ads can be shown.
2. **Which films did we shoot or edit?** Candidates: Prestige Ocean Pearl (1 Mar, 4 Mar, 11 Apr 2026, and 14 and 21 Mar 2024), Sobha Bellevue (22 Sep 2026), the Dubai reel (14 Jul 2025), the pre-launch skit (2 Jul 2025), "Invest in Dubai" (16 Sep 2025, 1.19M plays), "Dubai Property Show, Trivandrum" (10 Sep 2025), the lift-poster teaser (25 Mar 2026). Did we direct the presenters and write the scripts?
3. **"Shoba realty":** did we shoot at any Sobha Realty project in Dubai (such as Sobha Hartland II), or is it Sobha Limited's Sobha Bellevue in Feroke? Which other developers' sites did we shoot (Asset Homes, Danube, DAMAC, HiLITE)?
4. **Which ads are ours:** the 12 live ones (30 Sep 2026), the Prestige Ocean Pearl campaign (6 Sep to 2 Oct 2025), the "Invest in Dubai" video ad (4 Jan to 5 Feb 2026)? Do we run the "Bellevue Calicut" page?
5. **Did we build sobhacalicutbellevue.com** (or other landing pages, lead forms, WhatsApp flows or a CRM for Big Deals)?
6. **Numbers we may publish**, with a period: ad spend, leads, cost per lead, site visits, bookings.
7. **Permission:** is Big Deals happy with a case study, and with its presenters appearing in our stills and previews?
8. **Live ad 2257284891725585** (Danube, since 19 Sep 2026) has an AI drafting note in its copy. If it's ours, fix it now.
9. Is MAZ BIG DEALS REALTORS LLP Big Deals' legal entity (for `legalName`)?
10. Is `/work/big-deals-social` (the template feed, 2024 `// verify`) the same engagement, and what years?

---

## Appendix: every reel on @big.deals.realtors (30 Sep 2026)

Newest first. Plays and likes are Instagram's public counts, read logged out at 10:43 IST. Captions trimmed; phone numbers, links, handles and people's names removed. "collab" = first posted by another account.

| Posted (IST) | Reel | Plays | Likes | | Caption |
|---|---|---:|---:|---|---|
| 2026-09-22 | `DdlDibnJB9E` | 7,091 | 48 |  | SOBHA BELLEVUE · PRE-LAUNCH NOW OPEN! A landmark luxury development offering both Sea Vi… |
| 2026-09-12 | `DdLsjvDJbmQ` | 2,253 | 27 |  | Your Dream Home at Hilite Olympus Awaits! 1 BHK / 1 BHK + Study / 2 BHK / 3 BHK / 4 BHK… |
| 2026-09-08 | `DdBDH-8JaLO` | 1,233 | 38 |  | Malaysia Team Visits Big Deals! A great meeting with our Malaysia team to build a strong… |
| 2026-09-05 | `Dc5gtZgpQ43` | 1,529 | 25 |  | A Successful Property Show! Proud of our amazing team and staff for making the property… |
| 2026-08-25 | `DcdUelyJfVp` | 1,811 | 24 |  | A heartfelt thank you to Sobha Developers for the beautiful Onam hamper. Wishing everyon… |
| 2026-08-10 | `Db3bLiAJUQ9` | 1,200 | 29 |  | MALAYSIA PROPERTY SHOW Your opportunity to explore premium property investments in Malay… |
| 2026-08-08 | `DbyEbMwJVtK` | 890 | 13 |  | India & International Property Show 9th August ⏰ 10:00 AM · 7:00 PM Explore premium real… |
| 2026-08-08 | `DbxRf6ipgoo` | 6,946 | 98 |  | India & International Property Show 9th August ⏰ 10:00 AM · 7:00 PM Explore premium real… |
| 2026-08-05 | `DbqPElbJlKd` | 1,166 | 19 |  | Why Invest in Greece? Own a piece of Europe while building your global investment portfo… |
| 2026-08-04 | `DbnVAPQJ3vY` | 812 | 22 |  | Why Should You Invest in Malaysia? Affordable luxury properties High rental demand & att… |
| 2026-07-26 | `DbPjenHJnJx` | 4,155 | 68 |  | Why should you invest in Malaysia? A growing economy, strong rental potential, world-cla… |
| 2026-07-02 | `DaS9lIqpOEx` | 1,739 | 22 |  | BigDeals is Expanding Globally! We’re excited to announce that BigDeals is now offering… |
| 2026-05-07 | `DYCMDKNJY5d` | 2,837 | 29 |  | Sea View vs Sea Facing Flats Sea Facing Flat Directly faces the sea Full front view Bett… |
| 2026-04-29 | `DXtOIpEkpvR` | 1,859 | 20 |  | When Hormuz slows down, smart investors speed up Dubai real estate is always open · and… |
| 2026-04-11 | `DW_DzBwp-62` | 70,116 | 234 |  | Experience premium waterfront living in the heart of Calicut. Prestige Ocean Pearl is no… |
| 2026-04-08 | `DW3ghWSpVsc` | 3,035 | 12 |  | “The shoot vs the shot… where vision meets reality ” |
| 2026-03-25 | `DWTC_0rJG2N` | 18,473 | 116 |  | കോഴിക്കോട്ടാര് എയറിലേക്ക്- എന്താന്ന് അറിയോ ? |
| 2026-03-19 | `DWD6pe_pbYb` | 1,950 | 35 |  | An Iftar Meet that turned into a celebration of excellence What began as a warm evening… |
| 2026-03-04 | `DVdPCxrEh1m` | 2,033 | 16 |  | Experience premium waterfront living in the heart of Calicut. Prestige Ocean Pearl is no… |
| 2026-03-01 | `DVUtCO9Ej6z` | 2,099 | 26 |  | Experience premium waterfront living in the heart of Calicut. Prestige Ocean Pearl is no… |
| 2026-02-25 | `DVK8sRPEiqp` | 1,692 | 18 | collab | A staff meeting is when employees and the boss gather to discuss work, plans, and proble… |
| 2025-12-15 | `DSSHGlREoUj` | 2,953 | 59 |  | Designed for Golden Years Safety, comfort & independence · because elders deserve the be… |
| 2025-12-01 | `DRtXhH0kjRT` | 1,882 | 14 |  | Pehla nasha ഇങ്ങനെയും പാടം |
| 2025-11-29 | `DRooqAaEiwm` | 2,250 | 40 |  | Dubai Property Show · Thalassery! Explore premium projects from Dubai’s top developers.… |
| 2025-11-14 | `DRBjO_jklxO` | 1,146 | 4 |  | Thank You, Prestige Group! Honoured to be welcomed into the country’s most prestigious l… |
| 2025-11-13 | `DRANivJEpox` | 1,979 | 34 |  | Binghatti’s Grand India Debut! For the first time ever, Binghatti is bringing the launch… |
| 2025-10-14 | `DPxy8zFkpo8` | 4,167 | 56 |  | Experience the Finest in Coastal Luxury with Superstone Builders Join us at the Calicut… |
| 2025-10-10 | `DPoYfYXEvlr` | 2,891 | 28 |  | DUBAI PROPERTY SHOW Invest in Dubai. Live the Future. Why Dubai? Golden Visa Opportuniti… |
| 2025-09-16 | `DOqlDppEr5x` | 1,193,945 | 1,100 |  | Invest in Dubai · Where the World Comes Together Dubai is one of the safest countries in… |
| 2025-09-10 | `DObaikrkgzv` | 162,993 | 280 |  | Dubai Property Show · Trivandrum Dreaming of owning a home in Dubai? Here’s your chance… |
| 2025-08-12 | `DNPo6YpT0AP` | 1,624 | 15 |  | 1M Views! Thank you for all the love & support |
| 2025-08-04 | `DM62oEOzo8O` | 5,659 | 57 |  | Big Deals Does It Again! We’re proud to qualify for the Prestige July-September Power Pl… |
| 2025-08-01 | `DMzwyEjzppU` | 2,330 | 32 |  | Kudos to [name]! 3 successful Dubai sales closures in Q1 · a powerful start to the year!… |
| 2025-07-22 | `DMZ_dOQzmCX` | 2,204 | 11 |  | Sell Your Flat at the Kerala Property Show! Looking to sell your property fast and at th… |
| 2025-07-14 | `DMFUYP_znD5` | 1,517 | 12 |  | Damac hills 2 |
| 2025-07-09 | `DL4gbz1zUOY` | 3,084 | 38 |  | DUBAI & KERALA PROPERTY SHOW Taj Gateway Hotel, P. T. Usha Road, Calicut 26 & 27 July /… |
| 2025-07-08 | `DL1cCOczY5H` | 5,664 | 93 |  | ഇവനെ സൂക്ഷിക്കുക വല്ലാത്ത കുഴപ്പകാരനാണ് - ഇന്നലെ എന്റെ ഓഫീസിൽ വന്നു നാളെ നിങ്ങളുടെ ഓഫീസി… |
| 2025-07-05 | `DLtmxA0zCkH` | 3,903 | 62 |  | Freehold Property in Dubai Anyone with an Indian Passport can Invest! Why invest in Duba… |
| 2025-07-02 | `DLmHY5YoD_-` | 131,378 | 631 |  | PRE-LAUNCH ALERT! Step into Ultra Luxury Living with the most awaited apartment project… |
| 2025-06-28 | `DLcZQnTTi1B` | 4,416 | 71 |  | DUBAI & KERALA PROPERTY SHOW All Leading Builders Under One Roof GATEWAY HOTEL, P. T. US… |
| 2025-06-28 | `DLbzYUrodLl` | 1,396 | 9 |  | How Currency Fluctuations Affect Your Investments INR vs Global Currencies · What Every… |
| 2025-05-18 | `DJxn2UdTV3V` | 1,987 | 11 |  | Big News! We’re thrilled to share that BigDeals has been officially inducted into the Pr… |
| 2025-04-03 | `DH-wSZlzzNY` | 2,189 | 21 |  | “ Meet the top builders shaping the future of Kerala real estate! From luxury villas to… |
| 2025-04-02 | `DH8RxGDzxi6` | 5,386 | 54 |  | When [name] AI took over telecalling for the Kerala Property Show… and she realized she… |
| 2025-03-27 | `DHsWt3ATH_t` | 1,233 | 5 |  | Own a Luxury Home Worth ₹2 Cr or more List it with Us! Find the right buyer at Calicut G… |
| 2025-03-23 | `DHieuFyz25b` | 3,701 | 73 |  | “ Meet the top builders shaping the future of Kerala real estate! From luxury villas to… |
| 2025-03-22 | `DHf2D-9zdt8` | 1,098 | 8 |  | “Buy, Sell, or Rent your properties anywhere in Kerala & Dubai with Big Deals Realtors!… |
| 2025-03-20 | `DHaXbaKz8QX` | 3,275 | 76 |  | നോമ്പ് തുറക്കുമ്പോൾ ഇങ്ങനെ ഒരു പ്രശ്നം ഉള്ളത് നിങ്ങൾക്കു അറിയാമായിരുന്നോ? |
| 2025-03-19 | `DHXjan4TQYZ` | 1,497 | 17 |  | Luxury Living in Kottoli, Calicut! Discover your dream home · stunning 3BHK semi-furnish… |
| 2025-03-18 | `DHVTuMjgTqV` | 962 | 9 |  | Investment in Dubai vs India! |
| 2025-02-18 | `DGM-wzaxqP-` | 7,317 | 130 | collab | We were honoured to welcome [name], CEO of @… to our factory and head office! From explo… |
| 2025-02-12 | `DF-F2plzIAy` | 12,830 | 57 |  | “Thinking of investing in Dubai? Not all projects are created equal! Here’s what you MUS… |
| 2025-02-07 | `DFxLYfgzQFB` | 1,247 | 9 |  | LAND FOR SALE · THALAYAD, KOZHIKODE Prime Land Available! Location: Thalayad, Kozhikode… |
| 2025-01-30 | `DFcgLnAz1I8` | 2,778 | 63 |  | കോട്ടക്കലിൽ Dubai Property Show ഇനി കേരളത്തിൽ ഇരുന്നു കൊണ്ടുതന്നെ നിങ്ങൾക്കും ദുബായിൽ pr… |
| 2025-01-15 | `DE17nY8z5Ow` | 913 | 4 |  | Invest in Dubai from Kerala and get High Rental Returns High Capital Appreciation Big De… |
| 2025-01-10 | `DEpHWIITwL8` | 1,223 | 19 |  | Looking for Prime Commercial Land in Tirur? Build your dream property near premium jewel… |
| 2024-12-27 | `DEE52eTT4zz` | 3,010 | 43 |  | The Jawahar Navodaya Vidyalaya (JNV) Alumni Calicut and Big Deals are collaborating on a… |
| 2024-12-21 | `DD1BxZNTU0A` | 1,193 | 20 |  | അത് ഒരു വലിയ കഥയാണ് വലുതാണെങ്കിൽ പറയണ്ടാ |
| 2024-12-19 | `DDv8TLRznQK` | 1,499 | 14 |  | Prime Hostel Property for Sale Location: Westhill, Calicut Near Government Engineering C… |
| 2024-12-19 | `DDv1F92T2b4` | 1,167 | 13 |  | Office Spaces for Rent! Looking for the perfect office space ? We have it Furnished & Un… |
| 2024-12-11 | `DDbxvAOgbBt` | 1,628 | 20 |  | · You Are Cordially Invited To Discover Dubai’s Premier Investment Opportunities Dubai P… |
| 2024-12-04 | `DDKpbICT--8` | 10,581 | 103 |  | Dubai Property Show. Freehold Property · Anyone with an Indian Passport Can Buy Property… |
| 2024-11-29 | `DC81luuzHRf` | 4,207 | 73 |  | Benefits of Buying Flats in Pre-Launch Offers 1. Lower Prices: Secure your dream home at… |
| 2024-11-27 | `DC3L_M4I-e9` | 812 | 3 |  | Invest in Dubai Properties Dubai Golden Visa: Secure residency with investments exceedin… |
| 2024-11-04 | `DB8T3PoAHJ_` | 1,853 | 24 |  | Visit Dubai Property Show! Date: 10th Nov 2024 ⏰ Time: 11 AM - 7 PM Venue: Hotel Royal P… |
| 2024-11-01 | `DB043OepkNE` | 2,106 | 30 |  | Gold Vs Property Investment Which is the better choice? Is it the right time to buy Gold… |
| 2024-10-29 | `DBsx8uQAk6I` | 21,427 | 156 |  | Looking for your dream villa? Find the best properties from top builders, exclusive offe… |
| 2024-10-28 | `DBqA4BKodaf` | 58,623 | 42 |  | Why Billionaires across the world migrating to Dubai ? In 2024, the ultra-rich are findi… |
| 2024-10-25 | `DBijEPUpqUl` | 1,871 | 29 |  | ““Dubai: the safest place to secure my future and grow my wealth! · the world’s safest c… |
| 2024-10-23 | `DBdMkgVpIM0` | 534 | 6 |  | SUBMIT YOUR E.O.I NOW CALL NOW [phone] f |
| 2024-10-14 | `DBGpaEJJKG6` | 1,533 | 16 |  | “Thinking about buying a house in Kerala while working in Dubai? It might be a mistake!… |
| 2024-09-22 | `DAMzx9YJxme` | 1,682 | 26 |  | Invest in Dubai Easily with Big Deals! Now, anyone can invest in Dubai through any **Big… |
| 2024-09-20 | `DAJaWZZJQSK` | 2,936 | 52 |  | Hello Mr.Prithviraj Dubai is cheaper than Bombay - *Dubai Property Show @ Big Deals , 4t… |
| 2024-09-20 | `DAIjzyxJc6M` | 1,260 | 19 |  | Tax benefits while investing in Dubai Golden Visa 10-15% Yearly Capital Appreciation ~ 1… |
| 2024-09-07 | `C_mUeZppXx9` | 1,159 | 17 |  | Top performing channel partner’s entertainment event at Mumbai by Danube properties |
| 2024-08-29 | `C_Prk52pUYl` | 1,533 | 17 |  | *Dubai Property Show @ Hilite Residency to*- Friday 30th August from 3 PM to 10 PM • Gol… |
| 2024-08-27 | `C_LTk7TJFXD` | 1,936 | 31 |  | *Dubai Property Show @ Hotel Khayalat , Thurakkal Byepass , Manjeri on 31 st August Satu… |
| 2024-08-13 | `C-nez4Jpqht` | 1,148 | 14 |  | Join Us at the Dubai Property Show! Date: 18th August ⏰ Time: 10 AM - 7 PM Venue: Taj Ga… |
| 2024-07-26 | `C94Qst0pJsl` | 34,348 | 253 |  | Discover the finest properties in Dubai. Now everyone can Invest in Dubai ** Dubai Golde… |
| 2024-07-17 | `C9g1ceBIFDU` | 1,403 | 37 |  |  |
| 2024-07-16 | `C9e9Yn2pCV4` | 1,122 | 159 |  | “Celebrating Excellence: BigDeals Honored as South India’s Top Performer by Danube prope… |
| 2024-07-09 | `C9MX3IGpvnK` | 1,625 | 51 |  | New Listing Alert! Discover your dream home at Souparniga, Jasmina in the beautiful loca… |
| 2024-06-19 | `C8ZRqAYP2kP` | 49,000 | 465 |  | *Dubai Property Show @ Hotel Tripenda, Sarovaram,Calicut on 23rd June Sunday from 10 AM… |
| 2024-06-07 | `C75nkgnvQHX` | 1,638 | 31 |  | Experience luxury living in our stunning furnished duplex apartment, now for sale! Perfe… |
| 2024-05-30 | `C7l37VRvzxu` | 2,762 | 82 |  | Why Everyone Choose Hilite Residency? |
| 2024-05-17 | `C7DXsEGPhwn` | 5,473 | 125 |  | South India’s Mega Business Conclave - My Business My Future . *MY BUSINESS MY FUTURE* M… |
| 2024-05-07 | `C6qNQQPrAla` | 2,209 | 23 |  | Residential Plot For Sale at Cheruvanoor - Feroke Calicut For More Details Contact With Us |
| 2024-04-12 | `C5pjRfgLY3j` | 2,780 | 46 |  | Commercial Land for Rent / Long term lease , Then Here It Is... Near Calicut Medical Col… |
| 2024-04-10 | `C5kyJaHLh6v` | 986 | 15 |  | “May this Eid bring you joy, prosperity, and countless blessings! Wishing you and your l… |
| 2024-04-09 | `C5iL19ALBx_` | 1,794 | 12 |  | വിദേശത്തുള്ളരാൾക്കു നാട്ടിൽ വരാതെ തന്നെയവരുടെ പ്രോപ്പർട്ടി വിൽക്കാൻ സാധിക്കുമോ ? അറിയാം… |
| 2024-04-06 | `C5a5NeuPKaX` | 6,110 | 84 |  | Premium Office Space Available! Upgrade your workspace to Hilite Business Park! Fully Fu… |
| 2024-03-30 | `C5JC7asPVr4` | 4,365 | 181 |  | Is Zakath Applicable on Real Estate Property ? “ Seeking expert advice on Zakat for real… |
| 2024-03-29 | `C5GI382pG6n` | 1,762 | 28 |  | Taking luxury to the sky like never before. Eleve Maison which directly translates to ‘m… |
| 2024-03-25 | `C47bOUYL-eV` | 2,168 | 49 |  | Are You Looking For Peaceful and Budget Friendly Dream Home … Then Here It Is … ‘SPACE O… |
| 2024-03-21 | `C4xVoTwSzTB` | 3,466 | 66 | collab | owge Crafts a Fresh Look for Bigdeals : See the Story Unfold |
| 2024-03-21 | `C4w8OahoCnw` | 6,029 | 144 |  | Discover your sea-facing luxury home at The Prestige Ocean Pearl which will allow you to… |
| 2024-03-20 | `C4uWNf3oXQ8` | 773 | 8 |  | Luxury, Leisure, Location comes together at Calicut .. Get It Now For more Details conta… |
| 2024-03-14 | `C4fPUxkr7Ik` | 4,251 | 83 |  | Discover your sea-facing luxury home at The Prestige Ocean Pearl which will allow you to… |
| 2024-03-04 | `C4FgVOOruIK` | 802 | 14 |  | RERA (Real Estate Regulatory Authority) approval is a regulatory requirement for real es… |
| 2024-03-04 | `C4FgDiYLOhC` | 453 | 10 |  | RERA (Real Estate Regulatory Authority) approval is a regulatory requirement for real es… |
| 2024-03-04 | `C4Ff6pgru8x` | 477 | 6 |  | RERA (Real Estate Regulatory Authority) approval is a regulatory requirement for real es… |
| 2024-03-01 | `C398MfPPcyp` | 133,193 | 116 |  | Welcome to the Dubai & Qatar Property Show in Hilite Business park Calicut on March 2nd… |
| 2024-02-29 | `C38OyNCvQ4Y` | 901 | 30 |  | Discover the Must-Know Tips Before Buying Property in Dubai . How to Choose the Right Re… |
| 2024-02-29 | `C366HteLHgc` | 5,455 | 76 |  | Welcome to the Dubai & Qatar Property Show in Hilite Business park Calicut on March 2nd… |
| 2024-02-27 | `C314YuILOTF` | 1,568 | 23 |  | Stealing Redy clients |
| 2024-02-26 | `C3zNcUnrc6u` | 1,541 | 40 |  | BigDeals ..."Your Dreams Our Deals" |
| 2024-02-22 | `C3pcPwpPauh` | 1,726 | 24 |  | How to figureout PROPERTY VALUE .... For more details pleace contact us |
| 2024-02-20 | `C3jqAlKLtCy` | 1,441 | 49 |  | The Dubai Golden Visa provides holders with various benefits, including access to health… |
| 2024-02-17 | `C3cqHKdPccW` | 967 | 31 |  | Opportunities in Dubai! Whether it's luxury properties, commercial spaces, or off-plan d… |
| 2024-02-16 | `C3Z_s2EPAbc` | 1,055 | 61 |  | Opportunities in Dubai! Whether it's luxury properties, commercial spaces, or off-plan d… |
| 2024-02-13 | `C3Rs6ayI7pf` | 940 | 19 |  | OMG Expo Calicut |
| 2024-02-09 | `C3ICmPkJagS` | 1,430 | 46 |  | Calicut Property Show in Dubai |
| 2024-02-08 | `C3Esc8Xrg6o` | 1,035 | 38 |  | Calicut property show in DUBAI |
| 2024-02-07 | `C3CaGiqgaRI` | 1,107 | 46 |  | Calicut property show in Dubai , for Resident's in Dubai looking for investment in comme… |
| 2024-02-05 | `C29kPI_L2BI` | 696 | 29 |  | Why business park's??? For more details, Contact Us Phone : [phone] |
| 2024-02-03 | `C24oSnCv56q` | 547 | 11 |  | Flat വാങ്ങുമ്പോൾ എന്തൊക്കെ Documents വേണം??? . . For more details pleace contact us Phon… |
| 2024-02-03 | `C2354fmryv3` | 423 | 12 |  | Congratulations |
| 2024-01-20 | `C2UWwu0LbPX` | 679 | 15 |  | Are you looking for a NEW HOUSE / FLAT ? But you don't have enough MONEY BIGDEALS presen… |
| 2024-01-15 | `C2HIg7cJifh` | 517 | 5 |  | BAYZ101 DANUBE ... ' Your Home In The Sky ' BUSSINESS BAY pay 1% per month |
| 2024-01-08 | `C11GDBipFSH` | 453 | 10 |  | We're evolving |
| 2023-12-26 | `C1TrKr8JPzs` | 759 | 31 |  | Highlights from 'Only Villas Property Expo' conducted by Big Deals at Taj Gateway Hotel,… |
| 2023-11-23 | `Cz-rlF-Lh8R` | 1,251 | 32 |  | “Inviting you for the Only Villas Property Show at Taj Gateway Hotel Calicut on Nov 26th… |
| 2023-11-17 | `Czv0befvMlD` | 1,677 | 42 |  | 50 lakhs to 5 cr……. Welcome to the Only Villas Property Show in Taj Gateway Hotel, Calic… |
| 2023-11-06 | `CzTaoUToND4` | 1,216 | 21 |  | PREMIUM LISTING |
| 2023-10-28 | `Cy8Lo1Ao0p5` | 1,116 | 41 |  | Investment in Dubai vs India! |
| 2023-10-26 | `Cy3d4kgIZKr` | 806 | 16 |  | Know everything about investing in Dubai, join our Dubai Property Expo happening at Peri… |
| 2023-10-13 | `CyVhyHgvl3P` | 864 | 34 |  | “ Exploring the Ins and Outs of Capital Gains Tax on Property Sales Tune in to our lates… |
| 2023-10-11 | `CyQerNHvBUK` | 2,705 | 52 |  | We greatly appreciate your presence at the Dubai Property Show hosted by BigDeals and Da… |
| 2023-09-30 | `Cx0JvPIvsXE` | 1,207 | 43 |  | What you need to know about tax for buyer on property purchase? |
| 2023-09-24 | `CxkqfgsPGX2` | 2,389 | 55 |  | Dubai property expo going strong! Hurry up to Taj Gateway Hotel, we are available till 8… |
| 2023-09-21 | `CxcIExoPun5` | 1,784 | 117 |  | Welcome to Dubai property show at Taj Gateway Hotel , Calicut On September 24 Sunday ! |
| 2023-09-18 | `CxVPvwCvaPh` | 1,376 | 140 |  | “A Glimpse of Villa Bliss “ |
| 2023-09-13 | `CxIY5kIvbEv` | 642 | 35 |  | “Get Ready for a Sneak Peek at Marina One!” |
| 2023-09-12 | `CxF-RYavOln` | 1,372 | 50 |  | Welcome to Dubai property show at Taj Gateway Hotel, Calicut on September 17! |
| 2023-09-06 | `Cw2Y7ioPFTR` | 867 | 76 |  | Here is a glimpse to Shobha Atlantis |
| 2023-09-05 | `CwzysFvvgd2` | 1,867 | 216 |  | Welcome to the Dubai Property Show in Taj Gateway Hotel, Calicut on September 17th! Expl… |
| 2023-08-18 | `CwFg3BuJf7g` | 850 | 34 |  | Has the evolution of technology altered the real estate industry? |
| 2023-08-15 | `Cv97o7Vt_Tw` | 944 | 24 |  | ബിസിനസ് തുടങ്ങാൻ തീരുമാനിച്ചോ? ഇനി നിങ്ങൾക്ക് വേണ്ടത് ഒരു ഓഫീസ് സ്പേസ് / കൊമ്മേഴ്‌ഷ്യൽ സ… |
| 2023-08-13 | `Cv4mdENtgee` | 835 | 31 |  | ഒരു വീട് വാങ്ങുമ്പോൾ എന്തൊക്കെ കാര്യങ്ങൾ ശ്രദ്ധിക്കണം? |
| 2023-08-11 | `Cvzcb6ytxwc` | 1,016 | 111 |  | വീട്ടിലിരുന്നുകൊണ്ട് ഇനി നിങ്ങൾക്കും വരുമാനം നേടാം |
| 2023-08-09 | `CvuTUWfN6DW` | 863 | 163 |  | “Is it necessary to have a real estate agent when buying or selling a property?” |
| 2023-08-07 | `CvpIC7CND0J` | 838 | 40 |  | വെള്ളം കയറുന്ന ഭൂമി വിൽക്കാൻ ബുദ്ധിമുട്ടാണോ? |
| 2023-08-04 | `CvhfADWt9xi` | 1,128 | 47 |  | ലാൻഡ് വാങ്ങുമ്പോൾ അത് നിലം ആണെങ്കിൽ പിന്മാറേണ്ടതുണ്ടോ? |
| 2023-08-01 | `CvZqvuytiJP` | 777 | 25 |  | Prerequisites for availing a housing loan |
| 2023-07-31 | `CvW_yaBt3Ob` | 37,780 | 110 |  | Welcome to the gateway of investment! We extend a warm and gracious welcome to all of yo… |
| 2023-07-29 | `CvR9rsRt8db` | 1,036 | 54 |  | The 1% man has done it again |
| 2023-07-28 | `CvPZOzqNlNw` | 982 | 33 |  | Do we get a land share in flat purchase??? |
| 2023-07-27 | `CvMzUtrthqQ` | 917 | 1,924 |  | When is the ideal time of investing in a residential apartment ? |
| 2023-07-25 | `CvHp1lPNB8u` | 1,207 | 87 |  | You should invest in developing location not in developed location |
| 2023-07-24 | `CvFF6KTNY0S` | 1,585 | 223 |  | നിങ്ങളുടെ റിയൽ എസ്റ്റേറ്റ് ആവശ്യം എന്തുതന്നെ ആണെങ്കിലും , Contact Big Deals Realtors @… |
| 2023-07-23 | `CvCgShLNp6a` | 1,813 | 154 |  | ഒന്നരക്കോടിക്ക് ഒന്നരലക്ഷം. അതെ ഒന്നരക്കോടി നിങ്ങൾ ഇൻവെസ്റ്റ്‌ ചെയ്‌താൽ നിങ്ങൾക്ക് ഒന്നര… |
| 2023-07-22 | `Cu_8M3SNb97` | 1,214 | 41 |  | 11- month year |
| 2023-07-20 | `Cu6xm1vtXE7` | 1,296 | 235 |  | Looking for residential flat ? |
| 2023-07-19 | `Cu4R8mXL84s` | 1,253 | 58 |  | 5 reasons to invest in Dubai |
| 2023-07-10 | `CugRG5AMkFB` | 855 | 20 |  | Are you planning to invest in Dubai ? Here is a golden chance |
| 2023-07-04 | `CuRQYm3h18h` | 2,461 | 80 |  | (no caption) |
| 2023-06-25 | `Ct5zruVOSJ4` | 1,191 | 15 |  | Calicut is about to undergo a remarkable transformation. Introducing an exceptional resi… |
| 2023-06-21 | `CtvhzBnNydH` | 627 | 26 |  | Big Deals - Your dreams our deals |
| 2023-06-21 | `CtvEeERtvK4` | 570 | 21 |  | (no caption) |
| 2023-06-20 | `CttlHQEsp46` | 827 | 33 |  | (no caption) |
| 2023-06-20 | `CttkyDeOZgI` | 575 | 38 |  | (no caption) |
| 2023-06-20 | `CtswicNojlw` | 641 | 27 |  | What our boss sees when we are at workwhat we are actually doing |
| 2023-05-21 | `CsgqPEpsv1Z` | 450 | 14 |  | (no caption) |
| 2023-05-06 | `Cr6CGRyoh_H` | 525 | 10 |  | We are pleased to announce the sale of a beautiful tourist-friendly apartment building l… |
| 2023-03-17 | `Cp4MCo2tDFD` | 531 | 16 |  | Wishing you the best on your birthday and everything good in the year ahead |
| 2023-03-14 | `CpxuWYxu4vj` | 606 | 7 |  | (no caption) |
| 2022-12-03 | `CltAUQ4BreK` | 761 | 29 |  | Thank you for the prayers and Support Oxy villa phase one sold out… |
| 2022-10-29 | `CkSTqajpbrz` | 941 | 22 |  | (no caption) |
| 2022-09-07 | `CiNFkD4p4ES` | 760 | 20 |  | Site visit Q developers Q2 Sky villas |
| 2022-07-27 | `CggRn63DfBt` | 1,659 | 41 |  | Contact us for your real estate queries [phone] [phone] |
| 2022-07-20 | `CgO5nlDvQnP` | 807 | 28 |  | (no caption) |
| 2022-07-04 | `CflBXHFI2wZ` | 1,368 | 36 |  | സമ്പാദിക്കാം സോഷ്യൽ മീഡിയ വഴി |
| 2022-07-01 | `CfdOHzgruQ6` | 564 | 11 |  | SOCIAL MEDIA PARTNER |
| 2022-06-28 | `CfVe5FRvBPX` | 741 | 16 |  |  |
| 2022-06-25 | `CfOlCb-onyq` | 1,724 | 54 |  |  |
| 2022-06-23 | `CfJUhNgp1Uh` | 1,172 | 18 |  | Commercial Land For Sale At Parambil bazar, Kozhikode |
| 2022-06-21 | `CfDkINPjEpE` | 2,041 | 52 |  | Looking for a space ? Contact us for enquiries: [phone], [phone] |
| 2022-02-26 | `CacGlskOJIm` | 492 | 18 |  | Commercial Space for rent at Calicut Suitable for Branded Outlets Restaurants Office Spa… |
| 2022-02-11 | `CZ1jzZwLwsc` | 5,732 | 60 |  | Villa plots for sale in Calicut Bigdelas calicut |
| 2022-01-28 | `CZQ3PMqJPZY` | 1,284 | 52 |  | Big Deals Team Site Visit of our new Property for plotted development at Perumanna |
| 2022-01-20 | `CY72SXppyeX` | 270 | 11 |  | Teamwork is the ability to work together toward a common vision. The ability to direct i… |
