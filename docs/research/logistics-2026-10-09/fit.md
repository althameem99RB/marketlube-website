# Logistics vertical: our proof and our site, mapped (research step "fit")

**Written:** 9 Oct 2026, about 14:05 to 15:15 IST, resumed after the 14:00 network outage. **Research only:** nothing in the repo, its worktrees, the live site or any account was changed; every file is in this folder. **Never printed here:** the old preview address of ZAJEL's new site, the customs portal's subdomain and its internal name.

**Reused from the first run (all 9 Oct, checked sound):** `raw/zajel-case.html`, `raw/zajel-home.html`, `raw/zajel-robots.txt`, `raw/zajel-sitemap.xml` (13:12 IST); `serp.csv` and `data/cluster-tables.md` (the SERP step's Bing reads through DuckDuckGo, 13:09 to 13:46 IST); `clusters.csv`. **New in this run:** `raw/recheck/` (zajel.com robots, home, www, plain http, one old URL and zajel.ae, 14:20 to 14:25 IST, 3 s apart; marketlube.in/case-studies/zajel at about 14:30); one AEDA whois read of marketlube.ae; `fit/fit-owner-map.csv` (every logistics phrase with data, its owner and its bands) from `tools/fit_volume.py`; title and meta lengths from `tools/fit_measure2.py`. Nine web requests in all.

---

## 0. In one minute

1. **Proof.** One logistics client: **ZAJEL Courier Services, Dubai** (customs portal and app designed, development supported; zajel.com designed and built; an AI brand film; creatives, SEO and IT support). All scope "reported by our team"; status `founder`; ZAJEL's written approval is not on file (ask 12). Logistics-adjacent: **Tagus Global's brand guidelines** (a Saudi group whose businesses include Freight & Logistics; truck, container, uniform and carton mockups, never claimed as produced). As what they are: **Drillshore Academy's own placement drives**, whose roles include drivers. Not on a logistics page: **Panashi** (D63 keeps it to the Dubai FAQ and the GCC hub; a kiosk company), and Blaze, Tea Today and Tailor on Wheels (Gulf presence, other industries).
2. **Demand (Keyword Planner, 9 Oct) is small.** The whole measured vertical, six markets, every phrase with data: about **1,560 searches a month at Planner's floors, 5,100 at geometric midpoints, 8,000 at Planner's midpoints** (Kerala is inside India and not added). The UAE: about 280 / 900 / 1,435. Every UAE- or Dubai-named agency phrasing, the founder's own included, has **no data**.
3. **What it can bring, plainly.** One industry page and two posts, if each held **#3 in every market at once** (a ceiling, not a forecast): about **150 clicks and 1 to 6 enquiries a month**. A realistic **first year: about 3 to 18 enquiries and 0 to 5 clients, mostly from India**. The UAE share of the industry page: about 5 to 25 clicks a month at #3, **under one enquiry a month** at the middle of the range. Worth doing as the vertical's sales page (one Gulf website client is worth about Rs 2 lakh of contribution and a software or app client about Rs 4 lakh, IT plan §14.2), not as a traffic play.
4. **Where it fits.** Build **`/industries/logistics`** (a 13th industry; the code gate passes on ZAJEL's case study once it carries the slug), **W7 `logistics-website-design`** (already planned, waits on zajel.com's fixes) and **one new guide post**; add **logistics lines to the app, software, web and branding pages** after push 25 merges; link the page from the Dubai and GCC pages' industry lists. **No nested buyer pages** (one client; every buyer-type phrasing has no data). **No UAE- or Dubai-named page on .in** (SEO-KEYWORDS rule 4, and no demand). **Nothing logistics-specific on marketlube.ae** until its own gates pass, and then a section before a page.
5. **The IT plan's finding doesn't transfer one-to-one.** The logistics vertical has no UAE head terms to lose. On Bing, Indian firms' pages took 18 of 134 places (7 of 42 top-3 places) in UAE-named logistics searches, against no `.in` page in 200 UAE IT slots; but those phrasings have no Planner data, and the bare phrases UAE buyers do type (10 to 100 a month each) return global results. Google is unmeasured: the threshold in §4.3 decides.
6. **Gates that bind.** (a) Code: `industryIndexable` needs ZAJEL's `industry.slug: "logistics"`. (b) Docs: PRACTICES §2.4 wants 3 proofs by day 90 and §2.3 wants 3 real proof points for any new page; we hold 2 distinct subjects (ZAJEL, plus Tagus if it is filed under logistics). (c) The pace rule: a new money page waits for 80% indexed unless the founder waives it as D67 did. (d) W7, and any "built for search" line about zajel.com, wait for zajel.com's fixes (still broken at 14:20 IST today). (e) Push 25 owns `case-studies.ts`, `locations.ts` and the IT entries in `services.ts` until it merges.
7. **The founder questions with the most unlock (§6):** other logistics, courier, cargo or freight clients, above all UAE-to-Kerala cargo firms; ZAJEL's written OK, footer credit and any figures; whether ZAJEL's new identity and creatives are ours; who deploys zajel.com's fixes; a place-free title and a pace-rule waiver for the page; D42.

---

## 1. ZAJEL in full

### 1.1 Status

| Item | Today | Source |
|---|---|---|
| Publication | Live and indexable since 30 Sep 2026 on the founder's approval ("its built by us", H9); `zajelPermission: true`; linked like every other study | `src/content/case-studies.ts`, CONSENT-REGISTER §1, PENDING #25 |
| Consent | `founder`. ZAJEL's own written approval is **not on file**: ask 12, "the first to send if the `.ae` track starts"; the ZAJEL version of the message adds the scope list and the screens (CONSENT-REGISTER §5) | CONSENT-REGISTER §1, §5 |
| Live page (re-read about 14:30 IST, 9 Oct) | `/case-studies/zajel`: title "ZAJEL, Dubai: customs portal, app & website \| Marketlube"; H1 "ZAJEL: A customs portal, an app and a new website for a Dubai courier"; index, follow; dateModified 7 Oct 2026; industry label "Logistics & courier" with **no industry link** (no slug); no preview address in the HTML | `raw/recheck/ml-zajel-case-1430.html` |
| Push 25 (in review; `content/it-services` at 5e74bb7, not merged into `redesign/midnight`) | adds `app-development` to ZAJEL's services ("for the app's published development support"), `modified` 2026-10-10; ZAJEL in the UI/UX, software, app, web and IT support pages; a Dubai FAQ naming ZAJEL, Tailor on Wheels and Panashi | `git diff redesign/midnight...content/it-services` |
| Query ownership | "zajel case study" and the ZAJEL brand rows (P3); "zajel case study" is a brand-watch row in the rank tracker | SEO-KEYWORDS §1.1, §4 |
| Elsewhere on the site | ZAJEL card on `/digital-marketing-agency-dubai` and `-gcc` (LocationPage `ZajelCard`); proof on web, software, UI/UX, IT support and AI video pages (`service-meta.ts`, `looks.ts`); `/people/althameem-ali` ("reported by our team"); home FAQ and home industries line ("a Dubai courier going digital"); posts C11, C23, C24, C25, C26 | grep of `src/` and `docs/` |

### 1.2 Facts we may use, as published, with their labels

Rule: quote the case study's own wording or a register row; the scope line always carries "reported by our team"; ZAJEL's numbers always carry "ZAJEL's numbers, not our results" and their date.

| Fact | As the site publishes it | Label | Date and source |
|---|---|---|---|
| Who | ZAJEL Courier Services, a Dubai courier since 2008 ("2008, per ZAJEL") | public (ZAJEL's own) | case study facts |
| What ZAJEL does | "has moved documents and parcels across the UAE since 2008, from Emirates IDs and passports to express delivery, freight and customs clearance" | public (ZAJEL's words) | case study summary |
| Customs portal | "we designed the portal its clients use for customs documents with Dubai Customs and supported its development"; its sign-in screen says "one portal for all customs documents, in collaboration with Dubai Customs"; "Live (checked 7 Oct 2026)" | scope reported; live checked | case study chapter 1 |
| Dubai Customs history | "ZAJEL's ties with Dubai Customs go back to a 2013 agreement to carry original customs documents by express courier" | public | Dubai Customs news of 10 Oct 2013 (zajel.md §2) |
| App | interface designed and development supported, iOS and Android; booking domestic or international shipments, tracking, changing the address or collecting from a nearby Amer centre, live rider tracking; "ZAJEL's own app on the App Store and Google Play" | reported | case study chapter 2 |
| App downloads | "50K+ downloads on Google Play (30 Sep 2026)" | public count; ZAJEL's number, not a result of ours | case study stats |
| Website | "We designed and built ZAJEL's new website, now live at zajel.com"; tracking by AWB number in the first screen; three ways ZAJEL works (individuals, businesses, secure courier for government and legal documents); a page per service (same-day, international, air, sea and land freight, customs clearance, warehousing, Emirates ID and passport delivery); a bottom bar on phones (rates, tracking, sending, business, branches); "zajel.com is in English today" | scope reported; live checked 7 Oct 2026 (our read today: still live, `lang="en"`) | case study chapters 4 and 5 |
| AI film | "Every city has its rhythm", a 32-second brand film made for ZAJEL with AI: sea and air freight, the sorting hall and deliveries on Dubai's roads, in ZAJEL green; labelled AI-made; 16:9; export date 22 Sep 2026 | ours, labelled AI-made; the "For ZAJEL" credit approved (FOUNDER-CHECKLIST B18) | `src/content/ai-videos.ts`, case study chapter 3 |
| Creatives and brand | "We make ZAJEL's creatives and design work as well ... we look after how ZAJEL's brand shows up across every one of them" | reported; **no identity claim** (D15e) | case study chapter 6 |
| SEO | "We handle ZAJEL's SEO"; pages "each with its own title and description, and a FAQ"; "we claim no rankings yet" | reported | case study chapter 7 |
| IT support | "We handle ZAJEL's IT support from our Calicut office, which runs 90 minutes ahead of Dubai" | reported; no hours, no "day-to-day" (D15g) | case study chapter 8 |
| Presence | "A 10 am call in Business Bay is 11:30 am in Calicut"; "No borrowed Dubai address: we can travel for kick-offs and shoots" | ours | case study presence block, Dubai page |
| Reviews check | ZAJEL's main Dubai listing: 60,965 Google reviews at 4.3, the most reviewed of about 180 courier and delivery listings we checked in Dubai; next most reviewed Quiqup 17,615; Aramex's main office 3,062; "the most reviewed, not the highest rated" | public count, 30 Sep 2026; ZAJEL's numbers, not our results | case study stats and proof note |
| Entity | alternate names "ZAJEL", "ZAJEL Logistics Services"; Dubai; founding 2008; LinkedIn, Instagram, Facebook, X and YouTube `sameAs` (older handles; zajel.com now links newer ones, to swap after each is checked) | public | case study `entity`; zajel.md update of 7 Oct |

### 1.3 Pictures and films we may use

| File (`public/`) | Shows | How it is captioned today | Limits |
|---|---|---|---|
| `case-studies/zajel/zajel-site-scroll-desktop.mp4` and `.webp` | the new site's home scrolling (1280 × 720 loop, 1440 × 810 poster) | "The ZAJEL website we designed and built, now live at zajel.com (captured before launch, 30 Sep 2026)" | captured from the pre-launch preview, viewport only (no address bar); the re-shoot waits for zajel.com's fixes (N23) |
| `zajel-site-scroll-phone.mp4` and `.webp` | the same on a 390 px phone | "The same site on a phone" | as above |
| `zajel-site-customs-1440.webp` | the customs clearance page | "captured before launch (30 Sep 2026)" | as above |
| `zajel-site-{home,customs,same-day,international,rates,sea-freight,track}-390.webp` | seven phone pages | "Captured from the new website's preview at 390 px wide on 30 Sep 2026, before it went live at zajel.com" | the international page shows the preview's "200+" countries; zajel.com now says 195 (7 Oct read), so "200+" is never a current fact |
| `zajel-customs-portal-login.webp` | the portal's sign-in screen (1600 × 900) | "a screenshot from our team (September 2026). It shows no client data." | nothing needs blurring; never its subdomain or internal name |
| `zajel-app-home.webp`, `zajel-app-track.webp` | Google Play listing screens (768 × 1440) | "names and numbers blurred by us" | blurred copies only; which app version carries our design is open (D15d) |
| `ai-videos/every-city-has-its-rhythm.mp4` and `.webp`; whole film `ai-videos/full/every-city-has-its-rhythm.mp4` | the AI film (muted preview; the whole 32 s with sound in the viewer) | "A brand film for ZAJEL, made with AI" | `tools` not recorded, so none named; whether ZAJEL's own post carries an AI label is unchecked (R16-19); no `industry` set today |
| `work/scroll/zajel-desktop-*.webp` (`src/lib/site-captures.ts`, gate "zajel") | the living capture in the work rails | | its address-bar label and link are withheld by design |

### 1.4 What we may not say or show

- The old preview address; the customs portal's subdomain and internal names (kept in `docs/research/zajel.md` only).
- Anything Arabic for ZAJEL: zajel.com is English only (`lang="en"`, `/ar` answered 404 on 7 Oct); no Arabic screens exist; no native-review claims (D16, D21, PENDING #22).
- "Linked from zajel.com" for the portal (its footer link is gone, D15a); say "live (checked <date>)".
- The new green identity as ours (D15e); any creative not shown (D15f); a launch date (D15b); which app version (D15d); IT support hours or "day-to-day" (D15g); the portal build partner's name.
- "Highest rated"; ZAJEL's numbers as our results; any ZAJEL result at all (traffic, rankings, enquiries, download growth): none is on file.
- ZAJEL's own counters (42M+, 45M+, 60M+ shipments; 15 against 17 years: they disagree with each other) and its superlatives ("the UAE's leading courier") in our voice; its customer testimonials (private individuals).
- Ownership (emaratech; Investment Corporation of Dubai was a search snippet only): never without ZAJEL's OK.
- "Government projects" framing. Note for the plan: DXB Apps shows ZAJEL's logo under "UAE Government Projects" (IT plan §3.2), so another vendor claims ZAJEL work; our scope stays exactly as published, and ZAJEL's written OK and a footer credit matter more.
- The portal as "e-invoicing" work (C23's rule).
- SEO outcomes or "built for search" claims about zajel.com while its canonical points at localhost (§1.5).

### 1.5 zajel.com's defects (TASKS O1, D14), re-checked today

Our `curl` reads, 9 Oct 2026, 14:20 to 14:25 IST (`raw/recheck/`):

| Defect | Today |
|---|---|
| Canonical, `og:url`, JSON-LD, sitemap and robots point at `http://localhost:3000` | still: robots says `Host: http://localhost:3000` and `Sitemap: http://localhost:3000/sitemap.xml`; the home canonical is `http://localhost:3000` |
| `www.zajel.com` serves a duplicate | still: 200, no redirect |
| Plain `http://zajel.com` | still no answer (timed out) |
| Old URLs | `/AboutUs/Index` still 404, no redirect |
| `zajel.ae` certificate | still fails (TLS error) |
| Two H1s on the home page | still two |
| Image files named after the tool that made them | still three "ChatGPT-Image-..." files |
| Footer link to the customs portal | still absent |
| A Marketlube credit | none (optional item on the fix list) |

**What they block:** W7 (its gate: fixes 1 to 5 live, and "a reader who opens zajel.com's source must not find localhost"), W10's ZAJEL part, the case-study re-shoot (N23), zajel.com leading the web proof, any SEO-outcome line about zajel.com, and ZAJEL's own Search Console submission (so no ZAJEL search data to publish later). **Owner:** D14 (who deploys; the fix list `docs/prompts/zajel-site-fixes-2026-10-07.md` was written 7 Oct, sending not recorded). **What they don't block:** the portal, app, website and film as published, on any new page.

### 1.6 Open ZAJEL items

D14 (who deploys the fixes) · D15a to D15g (portal link, launch date, the web page's meta, app version, identity, creatives, IT support scope) · ask 12 and G11 (written approval, footer credit, Clutch review) · N23 (re-shoot after the fixes) · R16-19 (AI label on ZAJEL's own post of the film).

---

## 2. Our other assets a logistics page can honestly use

### 2.1 Push 25 (IT services), read-only from `.claude/worktrees/it-25`

In review; not merged into `redesign/midnight`; the branch moved from 226939c to 5e74bb7 during this run (posts only; prices and pages unchanged). Prices may still change before it merges. "From" prices, before tax ("before GST (18%) in India and before VAT where it applies in the Gulf"); the Gulf figure is the same number in AED, QAR and SAR; AED prices carry "excl. UAE VAT where applicable"; usage is billed at cost (`src/content/prices.ts`).

| Page | What push 25 says about ZAJEL or logistics | Prices a logistics page could quote |
|---|---|---|
| `/services/web-development` | Gulf FAQ: "We designed and built zajel.com for ZAJEL, a Dubai courier, with a page for every service and shipment tracking in its first screen. The site is in English today ... websites for UAE companies start from AED 8,000" | Business website ₹60,000 / AED 8,000 (custom design, up to 8 pages, 4 to 8 weeks; +₹5,000 / AED 500 a page); Next.js site with a CMS ₹2,00,000 / AED 15,000 (up to 15 pages, 8 to 14 weeks); website care ₹3,000 / AED 500 a month, billed yearly |
| `/services/custom-software-development` | meta "like the customs portal we designed for ZAJEL"; intro and body name the Dubai Customs portal; a UAE FAQ | Web app or customer portal ₹4,00,000 / AED 20,000 (two user roles, one integration, about 12 weeks); internal tool ₹2,00,000 / AED 10,000; software and AI care ₹10,000 / AED 500 a month |
| `/services/app-development` (opened by push 25) | "designed the ZAJEL app for a Dubai courier while supporting its development"; booking, tracking and delivery changes; "public on Google Play"; ZAJEL counts for its development support, not its design alone | Mobile app ₹4,00,000 / AED 20,000 (Android and iOS from one codebase, with an admin dashboard, 10 to 16 weeks) |
| `/services/ui-ux-design` | meta "like the ZAJEL app and customs portal we designed"; App UI design names both | none |
| `/services/it-support` | ZAJEL is the proof | IT support ₹8,000 / AED 800 a month (up to 10 users, remote first; +₹600 / AED 60 a user) |
| `/services/erp-development` (new) | no logistics proof ("erp for logistics company" is 10 to 100 in India and Kerala in the IT run) | first module ₹4,00,000 / AED 20,000 |
| `/services/ai-automation` | no logistics proof (Xale is the AI proof) | WhatsApp chatbot on the official API ₹50,000 / AED 4,000 |
| `/pricing` (new) | all 21 prices | |
| `/digital-marketing-agency-dubai` | services list gains web, software, UI/UX and IT support as links (never H2s); new FAQ "Which UAE companies have you worked with?": ZAJEL (linked), Tailor on Wheels, Panashi | |
| `/digital-marketing-agency-gcc` | services list gains web and software, ZAJEL as the proof | |

**Rules from push 25 that bind a logistics page:** one home per proof (the portal's home is the software page, the app's the app page, the site's the web page, the story the case study; other pages point to them); no FAQ markup on our own prices; the tax line beside every price; the price-consistency lint (any "from ₹" or "from AED" figure must be one of `prices.ts`); the 8-word overlap lint (over 20% shared text fails) and the unique-facts lint over the IT siblings.

### 2.2 Prices already live

The home FAQ "How much does it cost to work with you?": social media and SEO retainers usually from about ₹20,000 to ₹25,000 a month in India or AED 3,500 in the Gulf; brand identities from about ₹60,000; business websites from ₹60,000 (AED 8,000 in the GCC); ad spend separate (`src/content/company.ts`; CONSENT-REGISTER §6 lists what may be printed). These are the only marketing prices a logistics page may quote; no new fee may be invented.

### 2.3 Tagus Global's brand study (logistics-adjacent creative proof)

- **May say** (`/case-studies/branding/tagus-global`; `docs/research/brand-tagus-global.md`): a Saudi parent company with three businesses, Freight & Logistics, Facility Management, and Travel & Holidays; master brand guidelines (a globe carved with a T, in Najd Forest green and At-Turaif gold); one lockup per division with a spaced descriptor (FREIGHT & LOGISTICS ...); applications shown as mockups: trailer and box-truck livery, shipping container livery, a logistics uniform polo and kraft cartons reading "Powering Global Logistics.", façade signage, billboards, stationery, social tiles, a bilingual seal.
- **Limits:** every application is a mockup ("the page does not claim anything was produced or rolled out"); no city (Riyadh is only inferred); no domain printed; the people in mockups are not staff; contact lines and the CR number blurred; no results. Status `founder`, names without numbers (CONSENT-REGISTER §3). Its industry label is "Logistics, facilities & travel group" with **no slug**; its market link points at the noindex Riyadh page.
- **Use:** the only proof for the founder's "designing and creative agency for logistics company" beyond ZAJEL's brand consistency. Filed under `logistics` it would show in the industry page's work section and count toward the industry gate (`gates.ts` counts indexable brand studies): honest if its label stays and the copy says "a group whose businesses include freight and logistics" (LQ-12).

### 2.4 The AI film

As in §1.2 and §1.3. With `industry: "logistics"` in `ai-videos.ts`, its caption on `/ai-videos` would link the industry page, and the page's work section would show it (`[slug]/page.tsx` picks live films with `v.industry === slug` and a client). It is the only logistics film; `/services/ai-video-production` and `/ai-videos` already credit it.

### 2.5 Drillshore Academy's placement drives (drivers), as what they are

- **Published** (`/case-studies/drillshore-academy`, push 21): a Kochi academy that trains young people for oil and gas careers and runs its own placement drives, "hiring for roles from rig jobs and safety officers to electricians, drivers and office staff"; 9,602 lead-form applications at ₹5.67 each on the 23 campaigns that brought them in, across all its drives, plus 238 chats and 21 calls; more than half for jobs in Abu Dhabi; "An application is not a placement" (Meta's count, to 4 Oct 2026; CONSENT-REGISTER §10).
- **Not published:** the ledger (`docs/research/drillshore.md` §7) has driver-hiring campaigns of September 2026 with their own counts. They are in no register row, so no page may print them until a §10 row lists them word for word and the founder agrees (§6 of the register; LQ-10). Some campaign names carry employers: never named.
- **On a logistics page, one honest line at most:** "We also run Meta lead-form campaigns that fill job openings, driver roles among them, for Drillshore Academy's own placement drives (a Kochi training and recruitment firm)." Never: Drillshore as a logistics company or client in logistics; the 9,602 beside a driver line as if it counted drivers (it counts every role); placements, salaries or employers; a "logistics course" (DS-6: logistics appears only as hiring).

### 2.6 Panashi and the other Gulf clients

- **Panashi:** named only, on the Dubai page's client FAQ (push 25) and the GCC hub if it gets one; described in its own words (panashi.ae, read 9 Oct: a Dubai self-service kiosk company); "it was a b2b deal", so our work is never described; never IT proof; never counted toward a gate (D63). **Not logistics: keep it off the logistics page.**
- **Blaze Electromechanical** (Doha; social), **Tea Today** (a Gulf tea café; identity and packaging; always "GCC", never "UAE"), **Tailor on Wheels** (UAE; a social campaign and an AI film): Gulf presence lines only, never logistics proof. The home FAQ already names ZAJEL, Tailor on Wheels, Blaze and Tagus Global.

### 2.7 Posts

Published with ZAJEL in them: C11 `how-to-choose-software-development-company`, C23 `uae-e-invoicing`, C24 `outsource-software-development-india-uae` (the India-bridge post), C25 `arabic-english-website-design`; C26 `ai-video-ads-vs-shoot` (5 Nov). Planned and waiting on zajel.com's fixes: **W7 `logistics-website-design`** ("Logistics Website Design: What Courier Sites Need", 49; primary "logistics website design"; front matter "industries none (no logistics slug)") and W10 `corporate-website-design-examples` (zajel.com one of seven sites).

### 2.8 What we don't have

A second logistics client; any ZAJEL result figure; any logistics ads or lead campaigns we ran (ZAJEL's scope has no ads, so our lead-generation proof comes from other sectors: VONA, Clarix, Zealous, Drillshore); a logistics `/work` project; a live Arabic build; a UAE office, licence or +971 line; any freight forwarder, 3PL, mover, trucking or customs-broker client.

---

## 3. Our architecture and rules

### 3.1 What an industry page needs

- **Code gate** (`src/lib/gates.ts` `industryIndexable`): 2 or more real projects in the industry (concepts and `industryUnconfirmed` never count) **or** 1 or more indexable case study or brand study filed under the slug. Logistics today: 0 real projects, and ZAJEL's and Tagus's entries carry labels with no slug, so a `logistics` page would render noindex until **ZAJEL's `industry` becomes `{ label: "Logistics & courier", slug: "logistics" }`**; then it passes on one study.
- **Docs:** PRACTICES §2.4 (industry pages "indexable at ≥2 real projects or one published case study at launch, ≥3 by day 90"); §2.3 (a new page needs a distinct intent, dedicated pages ranking for it, ≥3 real proof points recorded in the content files and ≥700 words that don't repeat the parent); §2.1 (an industry page targets "[industry] marketing agency kerala", never generic service terms); §3 (title ≤ 60, H1 with the keyword and the same place as the title, meta 140 to 160, a 2 to 3 sentence capsule, H2s as buyer questions, industry pages 600+ words, FAQPage only for informational answers); §1.2 and §12 (no place lists, no doorways).
- **Proof count today, distinct subjects:** ZAJEL (1) and Tagus (1, if filed under logistics) = **2**. Counting ZAJEL's deliverables or the film separately, or adding `/work` entries cut from ZAJEL's case study only to pass the count, would be padding (push 25's gate code counts distinct subjects for the same reason).
- **Files a 13th industry touches** (TypeScript forces most): `src/content/types.ts` (`IndustrySlug`), a content entry (part-2 or its own file), `industries/_components/industry-meta.ts` (`NEIGHBOURS`), `industry-look.ts` (`LOOKS`), `industries/page.tsx` (the `LAYOUT` mosaic is drawn for exactly 12 tiles in four rows: a 13th needs a span decision), `work/_components/project-meta.ts` (`INDUSTRY_FALLBACK`), `work/page.tsx` (`INDUSTRY_ORDER`), `components/og/pageCard.tsx` (`INDUSTRY_WORD`), `lib/work-slides.ts`, optionally `components/home/IndustriesProof.tsx`, `content/reading.ts` (its reading list), `case-studies.ts` (ZAJEL's slug), `brand-studies.ts` (Tagus's slug, LQ-12), `ai-videos.ts` (the film's industry), `locations.ts` (the Dubai and GCC industries lists), and `INDUSTRY_PERSON` in `[slug]/page.tsx` (Althameem Ali fits: systems, software and SEO are his under KEYWORDS rule 3). `case-studies.ts` and `locations.ts` belong to push 25 until it merges (IT plan §10.3).

### 3.2 What a nested buyer page needs, and why logistics has none

- Only an entry in `src/content/industries/segments.ts` makes `/industries/{industry}/{buyer}`; `SegmentSlug` lists education's five today. Gate `segmentIndexable`: an indexable industry, a dated intent check, **2 or more published client case studies in the industry tagged with the buyer**, 3 or more proof points (those case studies, their `/work` projects, their brand studies; never concepts, proposals or products); in the docs also 700+ words not on the hub or a sibling, and on day 90 a third client case study or a 301 to the hub (PRACTICES §2.4, KEYWORDS §1.4a). Buyer pages sit outside the 12-page geo cap.
- **Logistics fails for every buyer type:** one client case study in the industry (Tagus is a brand study, not a client case study). **And there is no demand to justify one:** courier, cargo, shipping, transport and warehouse "company marketing", "digital marketing for courier / cargo / shipping companies", "marketing for freight forwarders", "freight forwarder website design" and "freight forwarder lead generation" all have no data in all six markets. The buyer phrases with any data are small: "3pl marketing" 10 to 100 in five markets, "freight forwarding marketing" 10 to 100 in India and Kerala, "moving company marketing" 10 to 100 everywhere and "trucking company marketing" 10 to 100 in India and Saudi Arabia (no proof for either).
- **So:** at most two buyer blocks on the industry page itself (`buyerSections`, as education's page does), each with its own facts (§5.2).

### 3.3 Ownership and Gulf targeting on marketlube.in

- **SEO-KEYWORDS §0 rule 4:** "One owner per intent across both domains. Dubai service intents belong to `marketlube.ae`; on `.in` they are one-sentence mentions, never H2s, and are not tracked." Rule 5: proof before page. Rule 1: singular to the money page, plural or list to a guide.
- **§1.5:** at most 12 indexed commercial city and market pages on `.in`; `/digital-marketing-agency-dubai` is the **sole owner of the India-bridge intent** ("for Indian brands"), with no "SEO in Dubai / branding in Dubai" H2s. Industry and buyer pages don't count toward the cap. **§1.6:** "Dubai service pages on `.in` · country subdomains: never". **§2:** the `.ae` map. **§3 skip list:** "hyperlocal Dubai without an address"; "Arabic SEO until a native specialist exists".
- **SEO-PRACTICES** §2.1 (a market page on `.in` never targets Dubai service intents), §6.4 (Dubai service pages live on `.ae`; on `.in` the Dubai hub says plainly there is no Dubai office; head terms are post-presence goals), §5.3 ("A `.in` domain carries an India signal with no override; geotargeting is a signal, not a wall").
- **EXECUTION-PLAN §2.5 hard rules:** no borrowed or virtual address, no city-swapped clones, no emirate sub-sections without a named project there, `.ae` never redirects to `.in`.
- **IT plan** §1 and §5.0: no UAE service pages on `.in`, no place twins, no Gulf country pages without clients there, no industry-by-product pages ("ERP for trading", "CRM for real estate").
- **For logistics on `.in` this means:** the founder's "logistics company marketing agency in uae" and "logistics company website designing and development agency in UAE" are UAE service intents, so they belong to `.ae` (and have no Planner data). On `.in`: a **place-free title and H1**; the UAE in the capsule, body sentences, FAQ answers, AED prices and the ZAJEL proof; **no UAE, Dubai or GCC in the title, H1 or H2s**; no UAE-named phrase tracked for `.in`; "Dubai" only where a named project is (ZAJEL is in Dubai).

### 3.4 marketlube.ae (D42, D48)

- **Status:** not registered. AEDA's whois returned "No Data Found" for marketlube.ae at about 14:21 IST on 9 Oct 2026 (TASKS D42: "still free on 7 Oct"). D42's default is "not registered"; the recommendation is "register now" (about AED 125 a year, a noindex holding page, never redirected to `.in`).
- **Gates:** day 60 (D48, Tue 1 Dec): 3 or more permissioned GCC projects with verified years (ZAJEL's written OK is ask 12; Tea Today, Tailor on Wheels and Blaze are in the permissions sprint); v0 is home, UAE work, about and contact; v1 service pages each need their own permissioned UAE example; head terms only after the day-180 presence decision (licence, private office with signage, +971 4 line).
- **Logistics on `.ae`:** nothing before v0. Then ZAJEL belongs on the `.ae` "UAE work" page. A logistics page on `.ae` only once v1 earns impressions **and** a second UAE logistics client exists: UAE-named logistics phrasings have no Planner data, so such a page would serve conversion, not traffic. If built: under 20% shared sentences with `/industries/logistics`, AED prices, no UAE address or LocalBusiness; ZAJEL's case study canonical on one domain with a card on the other (KEYWORDS §2). Draft title for that day (measured, 50): "Marketing and Websites for UAE Logistics Companies".

### 3.5 Existing pages a logistics page would compete with, and the split

| Page | Owns today | Overlap with logistics | Split |
|---|---|---|---|
| `/case-studies/zajel` | ZAJEL's name, "zajel case study" | the story, screens and figures | the industry page summarises ZAJEL in 2 to 3 sentences and links; no "ZAJEL" in its title, H1 or H2s; no sentence reused (the overlap lint) |
| `/digital-marketing-agency-dubai` | the India-bridge intent; the ZAJEL card; push 25's UAE clients FAQ | UAE hours, no office, AED | one sentence on the industry page, linking it; add `logistics` to the Dubai page's industries list (a link, not an H2) |
| `/digital-marketing-agency-gcc` | "digital marketing agency gcc"; the ZAJEL card | the Gulf angle | link only; add `logistics` to its industries list |
| `/services/web-development` | "website development company kerala"; ZAJEL in the proof row and Gulf FAQ | hire phrases for logistics websites | the pillar keeps the hire intent for websites; **W7 owns "logistics website design"** (a guide); the industry page's website section links both |
| `/services/custom-software-development` | "custom software development company kerala"; ZAJEL's portal leads | "logistics software development company" (100 to 1K in India) | one deliverable line or FAQ on the software page (after push 25), never a page |
| `/services/app-development` (push 25) | "mobile app development company" (Calicut, Kerala); the ZAJEL app | "logistics app development company" (100 to 1K in India), delivery and courier app development (10 to 100) | one FAQ on the app page, never a page |
| `/services/ui-ux-design`, `/services/it-support`, `/services/ai-video-production` | their pillars; ZAJEL as proof | none | links |
| `/services/branding` | "branding agency kerala"; Tagus in the brand-studies strip | "logistics company branding" (10 to 100), "logistics branding" (100 to 1K in India, Discover), "logistics logo design" (100 to 1K in India; logo makers' searches) | the industry page's brand section; no logistics logo page |
| C24 (India-bridge post), C23, C11, C25, C26 | their own intents | ZAJEL mentions | unchanged; C24 and C23 linked from the industry page where they help |
| W7 (planned) | "logistics website design" | the industry page's website section | W7 owns the guide; its front matter gains `industries: ["logistics"]` |

### 3.6 Sequencing and the pace rule

- **File ownership:** push 25 owns `case-studies.ts` (ZAJEL's services), `locations.ts` (Dubai and GCC) and the IT entries in `services.ts` until it merges. The IT plan's own "push 26" (lints, IT4, IT7, IT10, IT11, C23 and C24 refreshes) waits for 24b's first cut. TASKS T20 says logistics builds "as push 26 after push 25": the tracker should name the logistics release so there are not two different "push 26"s.
- **The pace rule** (IT plan §2b.4, D61, from the week of 19 Oct): below 70% indexed, at most max(2, half of last week's newly indexed URLs) new URLs a week for the whole site, IT first (D68); **new money pages (service, city, market) only at 80% indexed**, except push 25's three (D67). An industry page is commercial, so treat it as a money page unless the founder rules otherwise (LQ-14). Posts take slots after IT's. Indexing on the 4 Oct data was 34 of 118 known URLs (29%), per the IT plan; not re-read here.

---

## 4. Demand, sized from the 9 Oct Planner run, and what the vertical can bring

### 4.1 Every logistics phrase with data, and its owner (`fit/fit-owner-map.csv`)

Ranges, not counts. "none" = no data. Kerala is inside India. Bids are Planner's top-of-page high range, in rupees.

| Phrase | India | Kerala | UAE | Qatar | Saudi | O+B+K | Owner |
|---|---|---|---|---|---|---|---|
| logistics marketing agency | 10-100 (Medium, ₹150) | 10-100 | 10-100 | none | 10-100 | none | industry page |
| logistics digital marketing agency | 10-100 | 10-100 | 10-100 | none | 0-10 | none | industry page |
| marketing for logistics companies | 10-100 | 0-10 | 10-100 | 0-10 | 10-100 | 0-10 | industry page |
| seo for logistics companies | 10-100 | 10-100 | 10-100 | none | 0-10 | 0-10 | industry page |
| logistics seo | 10-100 | 10-100 | 10-100 | none | 0-10 | none | industry page |
| social media marketing for logistics companies | 10-100 | 10-100 | 0-10 | none | 0-10 | 10-100 | industry page |
| logistics lead generation | 10-100 (₹599) | 0-10 | 10-100 | none | 0-10 | 0-10 | industry page |
| 3pl marketing | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | 0-10 | industry page (buyer block) |
| freight forwarding marketing | 10-100 | 10-100 | 0-10 | none | 0-10 | 0-10 | industry page (buyer block) |
| seo for courier companies | 10-100 | 0-10 | 0-10 | none | 0-10 | none | industry page (buyer block) |
| logistics company branding | 10-100 | 10-100 | 10-100 | 0-10 | 10-100 | 10-100 | industry page (brand section) |
| logistics marketing (mixed: Discover shows the textbook sense, "marketing logistics") | 100-1K | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | not a target; body copy only |
| digital marketing for logistics companies | 10-100 (₹300) | 10-100 | 10-100 | 0-10 | 0-10 | 10-100 | guide post P1 (or the page: §4.3) |
| logistics marketing strategy | 10-100 | 10-100 | 10-100 | 0-10 | 10-100 | 10-100 | P1 |
| logistics marketing ideas | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | P1 |
| how to market a logistics company | 10-100 | 10-100 | 0-10 | none | 0-10 | 0-10 | P1 |
| how to get customers for courier business | 10-100 (High) | 0-10 | 0-10 | 0-10 | none | 0-10 | P1 |
| logistics website (mixed: galleries and templates hold Bing's page 1) | 100-1K (₹46) | 10-100 (₹47) | 10-100 (Medium, ₹170: the only UAE bid) | 10-100 | 10-100 | 10-100 | W7, partly |
| logistics website design | 10-100 (₹75) | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | W7 |
| website for logistics company | 10-100 (Medium, ₹54) | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | W7 |
| logistics company website design | 10-100 (₹72) | 10-100 (High) | 10-100 | 0-10 | 10-100 | 10-100 | W7 |
| cargo website design | 10-100 | 10-100 | 10-100 | 0-10 | 10-100 | 0-10 | W7 |
| courier website design | 10-100 | 10-100 | 10-100 | none | 0-10 | 0-10 | W7 |
| transport company website design | 10-100 (Medium) | 0-10 | 10-100 (Medium) | none | 0-10 | 0-10 | W7 |
| logistics web design agency | 10-100 | 10-100 | 10-100 | none | 0-10 | 0-10 | web pillar FAQ |
| logistics app development company | 100-1K | 10-100 | 10-100 | 0-10 | 10-100 | 0-10 | app page FAQ |
| delivery app development | 10-100 (₹161) | 10-100 | 10-100 | 10-100 | 10-100 | 0-10 | app page FAQ |
| courier app development | 10-100 (Medium, ₹167) | 10-100 | 10-100 | 0-10 | 0-10 | 10-100 | app page FAQ |
| logistics software development company | 100-1K (₹415) | 10-100 | 10-100 | 0-10 | 10-100 | 10-100 | software page line |
| freight forwarding software development | 10-100 | none | 0-10 | none | 10-100 | none | software page line |
| logistics company profile design | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | brand section; later post P2 (gated) |
| logistics brochure design | 10-100 | 10-100 | 10-100 | 0-10 | 10-100 | 10-100 | brand section |
| logistics corporate video | 10-100 | 10-100 | 0-10 | none | 0-10 | 0-10 | the film; video pillar |
| logistics logo design (logo makers' searches) | 100-1K (₹5) | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | not a target |
| moving company marketing | 10-100 | 10-100 | 10-100 (High) | 10-100 | 10-100 | 10-100 | not a target (no proof) |
| trucking company marketing | 10-100 | 0-10 | none | none | 10-100 | 0-10 | not a target (no proof) |

The other 148 phrases have no data in any market, including every "... in dubai / in uae / in india / in kerala" agency form, "logistics company marketing", "courier company marketing", "cargo company marketing", "logistics creative agency", "logistics branding agency", "logistics advertising agency", "logistics video production", "google ads for logistics companies", "linkedin marketing for logistics companies", "logistics erp development" and "shipment tracking software development". Discover added, in India, "logistics branding" and "website for logistics" at 100 to 1K and "logistics app development" (₹205) and "logistics mobile app development" (₹292) at 10 to 100; in the UAE, nothing at 100 to 1K or more. The IT run's product searches (courier management, delivery management, freight forwarding and logistics software, 100 to 1K each in India) are vendors' shoppers: skipped as targets, as the IT plan skips product shopping.

### 4.2 Totals by owner, and what they can bring

Searches a month, **floor / geometric midpoint / Planner midpoint**, India + UAE + Qatar + Saudi + O+B+K (Kerala is inside India):

| Owner family | All five | of which UAE |
|---|---|---|
| Industry page (11 hire phrases) | 260 / 876 / 1,385 | 80 / 262 / 415 |
| "logistics marketing" (mixed, not targeted) | 140 / 444 / 700 | 10 / 32 / 50 |
| Guide post P1 (5 phrases) | 140 / 471 / 745 | 30 / 101 / 160 |
| W7 (7 phrases plus "logistics website") | 350 / 1,128 / 1,785 | 70 / 221 / 350 |
| Web pillar FAQ | 20 / 70 / 110 | 10 / 32 / 50 |
| App and software pages (5 phrases) | 340 / 1,098 / 1,735 | 40 / 130 / 205 |
| Brand and creative (3 phrases) | 100 / 328 / 520 | 20 / 66 / 105 |
| Logo makers' searches | 140 / 444 / 700 | 10 / 32 / 50 |
| Movers and trucking (no proof) | 70 / 225 / 355 | 10 / 32 / 50 |
| **Whole measured vertical** | **1,560 / about 5,100 / 8,035** | **280 / about 910 / 1,435** |

For scale: the IT plan's gated UAE IT set alone is about 89,000 searches a month (IT plan §14.1).

**Ceiling: the page and two posts at #3 in every market at once** (click-through 6.0% at #3, Advanced Web Ranking's unbranded curve as the IT plan uses it; enquiries 1.5% to 8% of service-page visits and 0.2% to 1.5% of post visits, the IT plan's assumptions): the industry page about 53 clicks a month (16 at floors, 83 at midpoints) and 0.8 to 4.2 enquiries; the two posts about 96 clicks and 0.2 to 1.4 enquiries. **In all, about 150 clicks and 1 to 6 enquiries a month.** The UAE share of the industry page: about 16 clicks a month (5 to 25), 0.2 to 1.3 enquiries.

**Realistic first year** (assumption: indexed within two months; an average #10 in months 3 to 6 and #5 in months 7 to 12 in every market, which is generous for the UAE): the industry page about 170 clicks and 2.6 to 13.6 enquiries; the two posts about 310 clicks and 0.6 to 4.6 enquiries. **About 3 to 18 enquiries and, at 1 in 10 to 3 in 10, 0 to 5 clients in the year, mostly from India.** The app and software pages' logistics FAQs could add a little from the 1,100 or so measured searches they would answer; not modelled. If Google shows the bare phrases local results from the UAE (§4.3), the UAE share goes to zero.

**What decides it is proof, not pages.** A second logistics client or one approved ZAJEL figure would raise conversion on the page more than any extra page could raise traffic; the page's main job is to be the place where outreach, LinkedIn posts, proposals and the ZAJEL case study send logistics buyers.

### 4.3 Does a logistics vertical differ from the IT heads in the UAE? The test so far, and the threshold

- **Planner:** there is no UAE head to win. Every UAE logistics phrase is 10 to 100 at most (28 of them), and every UAE- or Dubai-named agency phrasing has no data.
- **Bing, through DuckDuckGo, region Arabia (the SERP step, 9 Oct):** in 14 UAE-named logistics searches (134 places), UAE firms took 91, platforms and lists 18, **Indian firms 18** (9 with no UAE presence stated, 9 with one) and 7 were unclear; in the top 3: 26 UAE, 7 platforms, **7 Indian** (6 with no UAE presence). The Indian pages that ranked are `.com` guides and programmatic pages (startdesigns.com #1 for "logistics website design dubai"; graphikrafts.com #2 with a templated page; nrdigitalagency.com #2 for "digital marketing for logistics companies uae"; codingclave.com, whose Dubai and Abu Dhabi pages share 98.7% of their text). In the IT run, by contrast, no `.in` page held any of 200 UAE slots and 77% of the ranking firms showed a UAE address.
- **Bare phrases from Arabia** (14 searches, 140 places): 53 US, UK, Canadian or Australian, 18 Indian, 13 platforms, 11 UAE, 45 unclear. Bing treats them as global searches.
- **Named logistics proof is rare in the field:** in the UAE-named results only bird.ae (Aramex, from snippets), jpd.agency (Seven Seas Group), digitalgravity.ae (DP World; an Emirates Logistics case study), pixbitsolutions.com (Relybond Logistics, Dubai: a Calicut firm with an IFZA company, the nearest rival in kind), freightbing.com and two unverifiable testimonials. A live portal, app, site and film for a named Dubai courier would be among the strongest proof on any of these pages.
- **Reading:** on Bing the niche is thin enough that pages from firms with no UAE address reach page 1 even for UAE-named phrasings, which the IT heads never allowed; but those phrasings have no measured demand, Bing is about 4% of UAE searches, and every ranking Indian page there is a `.com`, not a `.in`. So the vertical differs in kind, not in size.
- **Threshold (Cowork, signed-out Google, `gl=ae` and `gl=in`, `hl=en`, 10 results each):** "logistics marketing agency", "digital marketing for logistics companies", "logistics website design", "logistics app development company", and "logistics marketing agency dubai" as the control.
  - If 3 or more of Google's 10 results for the first three in `gl=ae` come from firms with no UAE address (global or Indian), keep the UAE share in §4.2. If 1 or none, plan zero UAE clicks for `.in` and treat the UAE as an `.ae` question.
  - "digital marketing for logistics companies": 6 or more guides, P1 owns it; 6 or more agency or service pages, the industry page owns it and P1 takes "logistics marketing strategy".
  - "logistics website design": 5 or more galleries, templates or guides, W7 as planned; 6 or more agency service pages, the hire wording also goes into the web pillar's FAQ; W7 unchanged.
  - "logistics app development company" (`gl=in`): agency pages confirm the app page's FAQ; never a page of its own.

---

## 5. Recommendation: where logistics pages fit

### 5.1 The set, sized to the demand

| # | What | Type | Owns | Proof it carries | When |
|---|---|---|---|---|---|
| 1 | **`/industries/logistics`** ("Logistics & Courier") | industry page, `.in` | "logistics marketing agency", "logistics digital marketing agency", "marketing for logistics companies", "seo for logistics companies", "logistics lead generation", "logistics company branding"; the buyer blocks take "3pl marketing" and "freight forwarding marketing" | ZAJEL (portal, app, site, film, SEO, IT support, reviews check), Tagus Global (brand mockups), Drillshore's driver drives (one line), our prices | the logistics release after push 25 merges, under the pace rule or a waiver (LQ-14) |
| 2 | **W7 `logistics-website-design`** | post (planned in wave 3) | "logistics website design" and its six siblings, "website for logistics company", part of "logistics website" | zajel.com read on the writing day; a dated feature check of UAE courier and freight sites | when zajel.com's fixes 1 to 5 are live and re-read (D14, O1), and the founder's OK to name the site in a post |
| 3 | **P1** "Digital Marketing for Logistics Companies: What Works" (53) | new post | "digital marketing for logistics companies", "logistics marketing strategy", "logistics marketing ideas", "how to market a logistics company" | our Planner read of 184 phrases; our Dubai courier reviews check; the ZAJEL portal and site as published; ideally a customer-side Planner run (LQ-15) | after the page, one weekly slot under the pace rule; its owner query confirmed by §4.3 |
| 4 | Logistics lines on existing pages | sections, not pages | the app page: one FAQ on courier and delivery apps; the software page: one deliverable line or FAQ on customer portals for couriers, forwarders and customs brokers; the web pillar: the "logistics web design agency" wording in its Gulf FAQ if §4.3 says so; the branding pillar: one Tagus line | each page's own ZAJEL or Tagus proof, linking its home | after push 25 merges |
| 5 | Links | | the Dubai and GCC pages' industries lists, ZAJEL's credits (the slug), the AI film's caption, W7, P1, `/industries`, `llms.txt` (automatic) | | with item 1 |
| 6 | **Not now** | | nested buyer pages; any UAE-, Dubai-, emirate- or city-named page on `.in`; a logistics logo page; movers or trucking content; a logistics ERP page; a `.ae` logistics page | | gates in §3.2 to §3.4 |
| 7 | **Later, each on its own gate** | | P2 "Logistics Company Profile: What to Include" (42; "logistics company profile design" is 10 to 100 in all six markets) only once we can show a company profile or brochure we made (D15f or a new client); a courier-app post only if the app page's logistics FAQ earns impressions; a `.ae` logistics section after v0 | | |

So: **one new page, one new post and one planned post**, plus lines on four existing pages. That matches about 2,500 searches a month at geometric midpoints across five markets, and the founder's rule that every page carries its own facts.

### 5.2 Drafts for the industry page (measured with `tools/fit_measure2.py`)

- **Title (recommended, place-free, absolute, 56):** "Logistics Marketing Agency for Courier and Freight Firms". Alternatives: "Logistics Marketing Agency: Websites, Portals, Apps" (51); the Kerala template, "Logistics Marketing Agency in Kerala" (36, renders 49 with the suffix), measured at no data and signalling "not for the UAE" to UAE searchers. A place-free industry title is a deviation from PRACTICES §2.1's template (LQ-13).
- **H1:** tagline "Logistics." with the keyword line "Logistics marketing agency for courier, cargo and freight companies" (no place, as the title).
- **Meta (156):** "Logistics marketing agency for courier, cargo and freight firms: websites, portals, apps and SEO, like the customs portal we designed for ZAJEL. Let's talk."
- **Capsule (draft):** "Marketlube is a growth partner in Calicut, Kerala, that builds and markets for logistics companies: websites, customer portals, apps, search, creative and campaigns. For ZAJEL, a Dubai courier since 2008, we designed the portal its clients use for customs documents with Dubai Customs and the ZAJEL app, supporting both builds, and designed and built its new website at zajel.com (scope reported by our team). We work UAE hours from Calicut, 90 minutes ahead of Dubai."
- **H2s as buyer questions** (no place names; each with facts no other page has; the plan step finalises):
  1. "What do people check before they choose a courier?" (our check of about 180 Dubai courier listings on 30 Sep 2026: ZAJEL's main listing the most reviewed at 60,965 at 4.3, ZAJEL's numbers, not our results; tracking and rates in the first screen; buyers.md's sources).
  2. "What should a logistics website do in its first screen?" (zajel.com's structure as published, two lines, then W7 and the web pillar).
  3. "When does a courier need a customer portal or an app?" (the portal and the app as published, linking the software and app pages, their homes; prices from `prices.ts`).
  4. "How do logistics companies win business leads online?" (SEO per service, Google Ads on quote searches, LinkedIn, WhatsApp; our Planner data on how small and specific the searches are; link P1). Honest line: our logistics work so far is digital build, search and film; our lead-campaign proof comes from other sectors, linked.
  5. "Where do brand, livery and company profiles come in?" (Tagus Global's guidelines, mockups labelled as such; ZAJEL's brand consistency, reported).
  6. "What does it cost?" (our "from" prices in rupees and dirhams with the tax line and the at-cost line; the home FAQ's retainer starting points; no FAQ markup on our own prices).
- **Buyer blocks ("Which logistics companies do we work with?"), two at most:** "Couriers and express delivery" (ZAJEL: the app, tracking by AWB, same-day and international pages, the portal); "Freight, customs and warehousing" (the air, sea and land freight, customs clearance and warehousing pages we built into zajel.com as ZAJEL's own lines of business; the customs portal; Tagus's Freight & Logistics division lockups and livery mockups). No block for movers, trucking or 3PL-only firms without proof.
- **Work section (automatic):** ZAJEL's case study, Tagus's brand study (if LQ-12), the AI film (with `industry: "logistics"`).
- **Stats band:** our own dated facts, not "targets we plan against": "about 180 Dubai courier listings checked (30 Sep 2026)"; "184 logistics agency searches measured in six markets (9 Oct 2026)"; "a page per service on zajel.com" with its count from the writing day's read.
- **FAQs (real buyer questions; markup only on informational ones):** "Do you work with logistics companies in the UAE and the GCC?" (one sentence and a link to the Dubai page: no Dubai office, UAE hours; rule 4); "How long does a logistics website, portal or app take?" (4 to 8 weeks, about 12 weeks, 10 to 16 weeks, from `prices.ts`; ours, so unmarked); "Can you connect tracking, rates and booking to our system?" (only after LQ-7; until then, what zajel.com shows, never the integration as ours); "Can you run ads that hire drivers and riders?" (Drillshore's own drives, as in §2.5, no driver figures); "Do you build Arabic logistics websites?" ("zajel.com is in English today"; Arabic scoped with a native writer, as push 25's web FAQ says; D16, D21); "Will you publish our results?" (only with your written OK).
- **Person:** `INDUSTRY_PERSON` to Althameem Ali.

### 5.3 Gates each item must pass

| Item | Code gate | Written rules | Other conditions | Today |
|---|---|---|---|---|
| `/industries/logistics` | `industryIndexable`: ZAJEL's slug set (passes on 1 study) | PRACTICES §2.4 (3 proofs by day 90: 2 today); §2.3 (3 real proof points: 2 distinct today; distinct intent and dedicated ranking pages: yes on Bing, Google to read); §3 on-page; 700+ words not repeating the case study or service pages | CONSENT-REGISTER rows first (ZAJEL §1 row lists the new page; Tagus §3; no new figures); ask 12's message gains "and on our pages about logistics marketing"; the overlap lint (20%) against the ZAJEL study, the Dubai page and the IT pages; an h2-family check across the logistics family (page, W7, P1); push 25 merged; the pace rule or a waiver (LQ-14); a mosaic span for the 13th tile | builds on a decision (LQ-13, LQ-14); proof gap of one by day 90 |
| W7 | none (posts) | CONTENT-AUTHORING §1 (planned in SEO-BLOG-PLAN: yes, wave 3); a first-party element (zajel.com read on the day); §7 register row | zajel.com fixes 1 to 5 live and re-read (D14, O1); the founder's OK to name the site in a post; the weekly budget | blocked by O1 |
| P1 | none | a new SEO-BLOG-PLAN row first; the owner check (§4.3's threshold); a first-party element; a §7 register row (ZAJEL facts as published only) | the weekly budget after IT's; the h2-family and overlap checks against the page | ready to brief after the Google read |
| Service lines | the push 25 gates (unchanged) | rule 4 (no Dubai H2s); one home per proof; FAQs unmarked (pitch) | push 25 merged | after the merge |
| Nested buyer pages | `segmentIndexable`: 2 client case studies per buyer, 3 proof points, a dated intent check | 700+ words; day-90 third client or 301 | a `SegmentSlug` per buyer | fails (1 client; no buyer demand) |
| `.ae` logistics | none yet (the `SITE` config doesn't exist) | KEYWORDS §2; EXECUTION-PLAN §2.5 | D42 registered; D48 on 1 Dec: ZAJEL's written OK plus 2 more permissioned GCC projects with verified years; a second UAE logistics client before a page | not started |

### 5.4 Measurement and the exit test

- **Search Console:** a query group (regex) `logistic|courier|cargo|freight|forward|3pl|shipping|warehous|delivery app|transport compan|moving compan`, filtered by page (`/industries/logistics`, W7, P1) and by country (India, UAE); read monthly from the day the page is indexed.
- **Rank tracker:** the bare phrases from a UAE location and from India as watch rows when D41 is bought; no UAE-named phrase for `.in` (rule 4).
- **Exit test for the page (assumption: the plan adopts it):** 90 days after Google indexes it, if the query group shows fewer than 20 impressions in 28 days **and** no third proof has arrived, set the page noindex and keep it live as a sales page for outreach; reopen it when a second logistics client is published.

---

## 6. Founder questions that unlock more logistics proof

IDs for this plan only (LQ); each runs on its default until answered.

| ID | Question | Default until answered | Unlocks |
|---|---|---|---|
| LQ-1 | Any other logistics clients, past or present: courier, cargo, freight forwarding, shipping, transport or trucking, warehousing or 3PL, movers, customs brokers, e-commerce delivery? Name, city and country, what we did, the year, and whether we may name them, describe the work and show figures | ZAJEL is the only logistics client; the page says so | the day-90 third proof; buyer blocks; any nested page (needs two per buyer) |
| LQ-2 | **Kerala cargo companies:** have we worked with, or pitched, any UAE-to-Kerala door-to-door cargo or Gulf parcel firm, in Kerala or the UAE? | none claimed | the Kerala-and-Gulf proof this vertical needs most |
| LQ-3 | ZAJEL ask 12 now: written OK on the §5 message (scope list, screens, "and on our pages about logistics marketing"), a footer credit on zajel.com ("Website by Marketlube"), a Clutch review, an approved quote from ZAJEL's contact | published on your approval (`founder`); no quote, no credit | the `.ae` gate; a stronger page; protection against other vendors' claims |
| LQ-4 | ZAJEL figures we may publish with ZAJEL's OK: Search Console or analytics for zajel.com (clicks, quote requests or bookings since launch), the portal's use (registered clients or documents a month), the app since our redesign | no ZAJEL result figures; only ZAJEL's dated public counts with "ZAJEL's numbers, not our results" | a results chapter; the page's conversion |
| LQ-5 | D15e: is ZAJEL's new green identity (the bird mark, "Intelligent Movement") ours? | not claimed | real logistics branding proof for the "design and creative" ask |
| LQ-6 | D15f: which ZAJEL creatives may we show (social posts, site imagery, a company profile, brochures)? | none shown | the brand section; P2 |
| LQ-7 | On zajel.com, did our team connect tracking, the rate calculator and booking to ZAJEL's systems, or does the site call services ZAJEL's team built? | the page describes the features, never the integration as ours | an "integrations" claim and FAQ |
| LQ-8 | D14: who deploys zajel.com's fixes, and may we push them ourselves? (all eight defects still live at 14:20 IST today) | we fix the code and send ZAJEL's IT the settings, redirects and server rules | W7, W10, the re-shoot, zajel.com as lead web proof, ZAJEL's search data |
| LQ-9 | D15g: IT support's scope in one line | plain "IT support" | an IT support line with substance |
| LQ-10 | Drillshore: may a logistics page or post print the driver-hiring campaigns' own figures (a new CONSENT-REGISTER §10 row first)? | "drivers" named only among the roles, as the case study does; no driver figures | a hiring-ads FAQ with numbers |
| LQ-11 | Tagus Global: did any freight and logistics application (trucks, containers, uniforms, cartons) go into production? Any photos? | mockups only, said so | a stronger brand section |
| LQ-12 | File Tagus Global's brand study under the logistics industry (label kept: "Logistics, facilities & travel group")? | yes, if the page is built | the second proof; the work section |
| LQ-13 | A place-free title for the logistics page ("Logistics Marketing Agency for Courier and Freight Firms"), an exception to the Kerala template for industry pages (PRACTICES §2.1), and the 13th tile on `/industries` | place-free; fallback "Logistics Marketing Agency in Kerala" | the page's title, H1 and mosaic |
| LQ-14 | Treat `/industries/logistics` as a money page under the pace rule, and waive the 80% line for this one page as D67 did for push 25? | waived for this one page, inside the weekly budget | shipping the page this month |
| LQ-15 | Run a customer-side Keyword Planner read for logistics owners (how their customers search in the UAE and Kerala: courier, cargo to Kerala, freight forwarder, customs clearance, same-day delivery), so the page and P1 carry data no rival has? | not run | P1's first-party element; the page's buyer sections |
| LQ-16 | D42: register marketlube.ae now (AEDA whois: no record on 9 Oct 2026)? | not registered | the UAE track, including any `.ae` logistics content |
| LQ-17 | Any logistics enquiries or prospects in the lead register or your network today? | none known | a reality check on §4.2's conversion assumptions |

---

## 7. Could not verify, and assumptions

- **Google's results** for every logistics phrase, in India and the UAE, are unmeasured: the field reading in §4.3 is Bing's (through DuckDuckGo, 9 Oct, the SERP step), and the WebSearch tool's US index for the Kerala reads. Google decides with the §4.3 threshold.
- **Planner bands** are ranges; "no data" is read as too few searches to report (assumption). Sums assume the phrases are separate searches; Planner may pool near-twins, so the sums are upper bounds within each band.
- **Click-through and enquiry rates** are the IT plan's assumptions (AWR's US unbranded curve; 1.5% to 8% of service-page visits, 0.2% to 1.5% of post visits; 1 in 10 to 3 in 10 enquiries becoming clients). The first-year ramp (indexed in two months, #10 then #5) is my assumption and generous for the UAE.
- **Indexing:** whether `/case-studies/zajel`, the Dubai page or the IT pages are indexed by Google today was not read (no Search Console access in this step); the IT plan's 4 Oct figure (29%) is quoted, not re-read.
- **zajel.com:** the defects are our `curl` reads of 9 Oct; whether Google has indexed zajel.com at all is unknown.
- **Push 25** is in review: its prices, pages and the Dubai FAQ may change before it merges; quoted from `content/it-services` at 5e74bb7.
- **ZAJEL's scope** (portal design and development support, app design and development support, website design and build, film, creatives, SEO, IT support) is the founder's report, as the site labels it; which app version carries our design, whether the identity is ours and how the site's tracking connects are unknown.
- **Drillshore's driver campaigns:** their figures exist only in the ledger and were not re-checked here.
- **"Logistics marketing" and "logistics website"** were read as mixed intent from Discover's neighbours (textbook "marketing logistics"; galleries and templates on Bing's page 1 for "logistics website design"); not verified on Google.
- **The 13th mosaic tile** is a design decision not explored here.

## 8. Files

- This report: `fit.md`.
- `fit/fit-owner-map.csv`: every logistics phrase with data, its owner family, its bands in six markets and its India and UAE bids.
- `tools/fit_volume.py` (the sums and ceilings in §4.2), `tools/fit_measure2.py` (title and meta lengths in §5.2); `tools/fit-measure.py` is the first run's.
- `raw/recheck/`: `zajel-robots-1400.txt`, `zajel-home-1400.html` (9 Oct, 14:20 IST) and `ml-zajel-case-1430.html` (marketlube.in's ZAJEL page, about 14:30 IST).
- Repo files read (read-only): `src/content/case-studies.ts` (header rules and the ZAJEL, Drillshore and ReelsBuddy entries), `src/content/ai-videos.ts`, `src/content/brand-studies.ts` (Tagus Global), `src/content/industries.ts`, `src/content/industries/segments.ts`, `src/content/industries/part-2.ts`, `src/content/types.ts`, `src/content/company.ts`, `src/content/locations.ts`, `src/lib/gates.ts`, `src/app/industries/page.tsx`, `src/app/industries/[slug]/page.tsx`, `src/app/industries/_components/industry-meta.ts`, `src/components/sections/LocationPage.tsx`, `docs/CONSENT-REGISTER.md`, `docs/TASKS.md`, `docs/SEO-KEYWORDS.md`, `docs/SEO-PRACTICES.md`, `docs/CONTENT-AUTHORING.md`, `docs/SEO-EXECUTION-PLAN.md` §2.5, `docs/FOUNDER-CHECKLIST.md`, `docs/PENDING-FROM-FOUNDER.md`, `docs/research/zajel.md`, `docs/research/brand-tagus-global.md`, `docs/research/drillshore.md`, `docs/research/it-founder-answers-2026-10-08.md`, `docs/research/content-wave-3-plan.md` (W7, W10), `docs/research/it-services-2026-10-09/plan.md` (§1, §2b, §3, §5.0, §5.12, §5.13, §10.3, §14, §17.14), `docs/research/keyword-planner/2026-10-09-logistics/` (README, `volumes-logistics.csv`, both Discover files), `docs/research/keyword-planner/2026-10-09-it/volumes-708.csv`, `docs/prompts/zajel-site-fixes-2026-10-07.md`; and on branch `content/it-services` (worktree `it-25`): `src/content/prices.ts`, the push 25 diffs of `case-studies.ts`, `locations.ts` and `services.ts`, `scripts/lib/buyer-lint.mjs`, `scripts/lib/it-lint.mjs`.
