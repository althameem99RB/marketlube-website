# Lintora: the sample world, the sixteen screens and the tour (11 Oct 2026)

The spec for the construction ERP's demo kit, written the way Tailora's `docs/research/pets-2026-10-11/screens.md` was. **Planning only:** nothing in the repo, on the live site or in any account was changed; this is the only file this stage wrote. The product is **Lintora**, the provisional name in `brand.md` §0 and §1 (picked in `name.md`, not yet cleared by any web, app store or register search); in the build it is one constant (`PRODUCT` in `src/components/proposals/construction/brand.ts`), so a change of name lands everywhere at once. This spec follows the kit already set up in that folder (`README-kit.md`: canvas, rail, frames, camera art) and the palette in `brand.md` §4.

**How the kit should use this file.** The kit at `src/components/proposals/construction/` (started; see its `README-kit.md`) is built like the pets kit: `data.ts` holds every figure in section 2, and a test (`scripts/construction-kit.test.mjs`) checks the sums listed in section 2. Every screen and every tour frame says **"Sample data"**. Every person, company, client, supplier and worker is made up. People show as a first name and an initial with initials avatars; phones are masked (`+91 94••• ••118`, `+971 50 ••• ••427`); vehicle numbers are masked (`KL-11-••-3051`). No real builder, client, supplier, consultant, camera maker or material brand is named on any screen: materials are named by kind ("TMT steel Fe 500D", "M-sand", "vitrified tiles 1200 × 1200"), suppliers as "Supplier A, Aluva".

**Contents:** 0 how this was made · 1 UX research · 2 the sample world · 3 the sixteen screens · 4 the tour · 5 open points · 6 sources

---

## 0. How this file was made, and its limits

- **Read in the repo (11 Oct 2026):** the Tailora screens file (the format model); this folder's `features.md` (module IDs, §7 cameras, §8 money view, §11 roles, §12 the 17 demo screens), `rules-india.md`, `rules-gcc.md`, `seo.md` and `name.md`; Odanta's `docs/research/dental-2026-10-11/screens.md` §9 (how a tour is timed); `docs/research/design-direction.md` §1.2 (Linear's tokens); `docs/MOBILE-DESIGN-PLAN.md` §3.4 (tap targets); `docs/research/ai-agents-2026-10-09/facts.md` §3 (WhatsApp rules and prices).
- **No new web search was possible.** The run has one shared limit of 200 WebSearch calls for every researcher, and it was used up before this file's first search: three searches on 11 Oct 2026 (Procore field app design, Fieldwire offline mode, Buildertrend client portal) came back "budget used up". A direct WebFetch of the W3C page on target size failed ("getaddrinfo ENOTFOUND www.w3.org"), the same failure the other stages met. We did not try to get round the limit.
- **So the outside facts below are reused** from today's sibling files, which read them as search result text on 11 Oct 2026. Each keeps its **[search extract]** mark and its source (publisher, page title, URL) in section 6. Facts known only from general knowledge are marked **[verify: general knowledge]**. Our own design calls are marked **[ours]**. A follow-up run should open the product pages and the W3C, Apple and Google guidelines before anything here is printed on the site.

---

## 1. UX research: what makes construction software feel premium and easy

### 1.1 What the products we read do well

| Pattern | Seen at | What we take [ours] | Source |
|---|---|---|---|
| Tools grouped into a few plain areas (project management, quality and safety, financials) | Procore [search extract] | The rail has five labelled groups, not 25 modules: Sales, Delivery, Supply, Finance, Control (the kit's `Rail`, brand.md §5) | U1 |
| A daily log with set fields: weather, workforce, deliveries, inspections, accidents, visitors | Procore [search extract, user review] | Our daily site report keeps the same field order, and most fields fill themselves from attendance, GRNs and machine logs | U2 |
| AI agents and an agent builder | Procore Helix [search extract] | Ask Lintora stays a chat that shows what it looked up and acts only after Confirm; rules stay plain When · If · Send · At | U3 |
| A field issue turns into an RFI; submittals sync to the phone for offline use | Autodesk Forma Build (renamed from Autodesk Build on 24 Mar 2026) [search extract] | One tap turns a snag or a blocked card into an RFI; drawings and checklists download for offline | U4, U5 |
| Plans with versions and offline markups; one task list seen as kanban, Gantt or calendar; punch items pinned on the drawing | Fieldwire [search extract] | Every board has the same four views (TB-02); snags are pins on the plan; the site sees only the current revision | U6 |
| A client portal with selections, messages, approvals, e-signatures and online payment; voice-to-text daily logs | Buildertrend [search extract] | The portal has the same jobs, plus live view and "where your money went" | U7 |
| Voice updates "in any language"; a reviewer reports sync trouble on weak LTE | Kyro [search extract] | Voice notes on every record; sync that never loses work on weak 4G (section 1.3) | U8 |
| "Mobile-first, vernacular"; a case study says it replaced WhatsApp for site talk | Powerplay [search extract] | We keep WhatsApp as the channel and keep the record in Lintora (features.md §10, gap 4) | U9 |
| A home owner's app with progress, payments, queries, inspection and weekly reports; its blog contrasts this with "WhatsApp photos" | Brick & Bolt's customer app [search extract] | The client portal leads with a timeline of PM-approved photos, not a chat | U10 |

**What makes them feel heavy** (from the same reading): the global suites lead with US or FIDIC paperwork and English, and sell to large firms; the Indian apps are strong on site and weak on the client side (features.md §3, §10) [search extract]. Premium for us means **fewer screens, plainer words and faster answers**, not more modules on the first page [ours].

### 1.2 Linear-style product design

Read from linear.app's live CSS on 28 Sep 2026 for the Marketlube site's own design (U21) [repo]:

- Elevation comes from **lighter surfaces, not shadows** (a ladder of near-black surfaces).
- One **1 px hairline at 8% white** for every border.
- A short **radius scale** (4, 6, 8, 12, 16, 24, 32) and named easing curves (for example `cubic-bezier(.23,1,.32,1)`).

What people usually mean by "Linear-style" beyond the tokens [verify: general knowledge]: a command menu on Ctrl or Cmd + K, keyboard shortcuts for every common action, changes that show at once (the server catches up after), quiet grey screens with one accent colour, and small, dense, well-aligned type.

**What we take [ours]:** a light app (site screens are used outdoors, section 1.3) with the same discipline: surfaces step up in tone instead of heavy shadows; one hairline style; one accent per status; Poppins (the founder's font, through the site's existing `next/font` setup, brand.md §3 in this folder) with **tabular figures for every amount**, so columns of rupees line up; a command menu ("Go to P-101", "New material request", "Approve RA-05"); every list filterable by chips; every action answered within 100 ms on screen, with a quiet "Saved" or "Waiting to sync" tag.

### 1.3 Site realities

| Reality | What we know | What the screens do [ours] |
|---|---|---|
| **Sunlight** | Small grey text on white washes out outdoors [verify: general knowledge]. WCAG asks 4.5:1 contrast for body text (AA) and 7:1 (AAA) [verify: general knowledge; the W3C page could not be fetched] | Site screens (tablet and phone) aim for 7:1 on numbers and buttons; no light grey text; no thin weights below 500; a "Bright light" switch that drops tints and thickens borders |
| **Gloves and dusty hands** | Ordinary work gloves do not register on most phone and tablet touch screens; touchscreen gloves exist [verify: general knowledge]. Apple asks 44 × 44 pt targets and Google's Material 48 × 48 dp; WCAG 2.2 sets 24 × 24 CSS px as the AA minimum and 44 × 44 for AAA [verify: general knowledge]. Our own site rule is 44 px or more for every control and 48 px rows (U22) [repo] | Site screens use **56 px buttons and 64 px list rows**, steppers (− and +) instead of typing numbers, and one main action per screen at the bottom, in thumb reach. No swipe-only actions; every swipe has a button too |
| **No signal** | Fieldwire keeps offline markups and Autodesk syncs submittals for offline use [search extract]; a Kyro reviewer reports sync trouble on weak LTE [search extract] (U5, U6, U8) | **Offline first** for the daily report, attendance, photos, GRN and petty cash (MB-02): every save lands on the device first, a banner says "Offline: 7 photos waiting", and sync never asks the user to redo work. Clashes are flagged for the PM, never silently overwritten |
| **Low-cost Android phones on 4G** | "Mid-range Android on 4G is the baseline device" is the Marketlube site's own design rule (U21) [repo]. Specific phone specs and market shares were not checked today [verify] | One installable web app (MB-01); photos compressed on the phone before upload (MB-05); a low-data mode that loads thumbnails only; no video on site screens except the camera view, which loads only on tap |
| **Many hands, one shared tablet** | [ours] | A big "Who is using this?" switch with initials tiles and a 4-digit PIN; the screen locks after 2 minutes |
| **The Gulf summer** | Midday outdoor work bans: UAE 12:30 to 3:00 pm, 15 Jun to 15 Sep; Saudi Arabia 12:00 to 3:00 pm; Qatar 10:00 am to 3:30 pm; Kuwait 11:00 am to 4:00 pm; Oman 12:30 to 3:30 pm; Bahrain dates to verify [search extract] (U18) | Boards and the daily report grey out outdoor tasks in the window (Gulf payroll pack, QS-14). On 28 Oct the 2026 season is over, so the sample shows "Off season" |

### 1.4 Languages on site

- **Kerala.** A 2013 state study (GIFT) put Kerala's guest workers' home states as West Bengal 20%, Bihar 18.1%, Assam 17.8%, Uttar Pradesh 14.8% and Odisha 6.7%, with about 60% in construction; the figures are old and contested (U15) [search extract]. That points to **Hindi, Bengali, Assamese and Odia**; Tamil workers from Tamil Nadu are common on Kerala sites too [verify]. A 2026 Kerala Kaumudi editorial says many migrant workers who went home to vote in West Bengal had not come back and that house and flat work slowed (U16) [search extract]. Kerala requires guest worker registration on the Athidhi portal (U17) [search extract]. Supervisors and owners work in **Malayalam and English**.
- **The GCC.** The brief names Hindi, Urdu, Malayalam, Bengali, Nepali, Tagalog and Arabic. We found no sourced breakdown of Gulf site workers by language in today's files [verify]. Arabic is needed for client-facing papers (rules-gcc.md §2.1, §3.2, §4.2) [search extract].
- **What the screens do [ours]:** staff screens in English, Malayalam and Hindi at launch (MB-04); worker-facing screens (attendance check, wage slip, safety alerts) in each worker's own language, picked on the worker record (HR-14, MB-07): Hindi, Bengali, Assamese, Odia, Tamil, Malayalam; for Gulf sites Urdu, Nepali and Tagalog (quoted, MB-10) and Arabic (add-on, MB-08). Icons and numbers carry the meaning first, words second. Every translated template is checked by a native speaker before it ships [ours].

### 1.5 What clients expect from a portal

- From what we read: progress and weekly reports, payments and invoices to approve or pay, queries, inspection reports (Brick & Bolt's customer app, U10); selections, messages, approvals, e-signatures and online payment (Buildertrend, U7) [search extract]. A RICS South Asia official told Housing.com that some Indian developers share webcam feeds with buyers, showing overall progress, not single units (U11) [search extract]. Today's SEO stage found that portals show photos and milestones, not where the client's money went (seo.md §3, S78, S45) [search extract].
- **What the portal does [ours]:** opens on one card (% done, stage, next milestone and date, on time or late and why); a timeline of PM-approved updates with photos (no raw site chat); live view and time-lapse; a money card (contract, changes, billed, paid, due) and "where your money went", set by the contract type (features.md §8.4); approvals with e-sign; documents; times in the client's own time zone (CP-18), because many Kerala homes are built for owners working in the Gulf [ours].

### 1.6 Cameras and time-lapse

- Construction camera services sell time-lapse and real-time images (OxBlue), images inside daily logs (EarthCam), and live view, time-lapse, 4K recordings, BIM compare and a gate report of vehicles (Evercam) (U13) [search extract]. Browsers cannot open a camera's RTSP stream; a gateway turns it into WebRTC (low delay) or HLS, and H.264 plays in browsers where H.265 often does not (U14) [search extract]. Builders in Ahmedabad resisted a CCTV order, saying live feeds would let others watch people on site (U12) [search extract].
- **What the camera screens do [ours, from features.md §7]:** a tile per camera with a live dot or "Offline since 10:52"; live view only on tap, stopped after 5 minutes without a touch; **audio always off**, shown by a fixed icon; the viewer's name and the time over the video; a time-lapse player with a scrubber marked at milestones (foundation, each slab, brickwork); a before-and-after slider between two dates; a per-camera switch "Client can see", and for cameras where people are close (the gate, inside a home or an office), "Client sees time-lapse only". **In the demo every feed is the kit's `CameraFeed` illustration, never footage** (brand.md §5.1): a LIVE chip and a "Sample" label on each; a time-lapse steps the same seed's `progress` from digging to today, labelled "Day 1" to "Day 269"; "No signal" dims an offline feed.

### 1.7 Twelve rules every screen follows [ours]

1. One main action per screen, bottom right on desktop and bottom centre on site screens.
2. Status is a dot, a word and a tint (never colour alone).
3. Every amount uses tabular figures and the currency's own grouping: ₹ with Indian grouping (₹1,07,10,000), AED with two decimals in tables, KWD, OMR and BHD with three.
4. Every number links to what made it (a bill, a GRN, a measurement, an approved change).
5. Chips filter every list; the chosen chip is solid, the rest outline.
6. The site never sees money it does not need (features.md §11).
7. Site screens: 56 px buttons, 64 px rows, steppers for numbers, offline banner, language switch on the first screen.
8. Photos always carry time, GPS and the user's initials (TB-08).
9. Anything sent to a client waits for the PM's approval (AU-06), and the screen says so.
10. Empty states say what to do next in one sentence.
11. "Sample data" sits top right on every frame.
12. No glass blur, glows, neon, stock photos of people or AI-looking art (brand.md §0, the "Never" row).

---

## 2. The sample world

### 2.1 Time, place, team

- **Sample Builders, Eranhipalam, Kozhikode, Kerala.** Builds houses and villas, commercial buildings and interiors in Kerala. Its sister company **Sample Builders LLC, Al Quoz, Dubai** does fit-outs in the UAE (shown through the company switch, AD-02 and HM-10, and the Gulf payroll pack). Office Mon to Sat 9:00 am to 6:00 pm; Kerala sites Mon to Sat 8:00 am to 5:30 pm; camera hours for clients 8:00 am to 6:00 pm.
- **Today:** Thursday 29 October 2026, **10:25 am** in Kozhikode (8:55 am in Dubai). Friday is 30 Oct, Saturday 31 Oct, Sunday 1 Nov, Monday 2 Nov. (changed 11 Oct 2026 at build: Wednesday 28 October at 11:40 am was Tailora's day too; `data.ts` moved the day, everything done today to before 10:25 am, P-102's pour and the pump to Fri 30 Oct 7:00 am, and the day counts and weeks, as its change 5 lists. The rest of this file still shows the first day.)
- **Team (the owner and 21 staff in India, initials avatars):** Anil K. (owner and MD) · PMs Deepa R. (P-101), Vinod T. (P-102), Nimisha J. (P-103, also design) · site engineers Jithin P. (P-101, civil lead there) and Fasil A. (P-102) · Ajmal T. (MEP lead) · Rejin K. (finishing lead) · Neethu S. (design) · Sreeja V. (QS and estimator) · Muneer K. (purchase) · Lakshmi P. (accounts) · Sanjay B. (HR and payroll) · Rafeeq O. (fleet) · Haris C. and Ann M. (sales) · Gopika N. (QA/QC, P-102) · a safety officer, three store keepers and an office admin by role. **Dubai:** Arun S. (PM, P-104) and a site supervisor, Mark D.

### 2.2 The projects

| Code | Project | Client (fictional) | Contract | Value | Dates | Done | Schedule | PM |
|---|---|---|---|---|---|---|---|---|
| **P-101** | Villa, Chevayur, Kozhikode: G+1, 4 bedrooms, 3,200 sq ft, 12 cent plot | **Faisal K.**, works in Dubai, +971 50 ••• ••427; his father Hamza K. in Kozhikode (view only) | Lump sum, stage payments | ₹1,04,00,000 + approved changes ₹3,10,000 = **₹1,07,10,000** (before GST) | Mon 2 Feb 2026 to Wed 31 Mar 2027 | **54.3%** | **4 days behind** | Deepa R. |
| **P-102** | Commercial building G+4, Palarivattom, Kochi: shops and offices, 24,000 sq ft | George M., +91 94••• ••118 | Item rate (BOQ), monthly RA bills, retention 5%, mobilisation advance 5% | **₹6,84,00,000** | Thu 4 Dec 2025 to Wed 30 Jun 2027 | **41.0%** | **6 days behind** | Vinod T. |
| **P-103** | Apartment interiors, West Hill, Kozhikode: 4 BHK, 2,150 sq ft | Priya V. and Manoj V., +91 98••• ••563 | Cost plus, fee 15% | Cost budget **₹38,50,000** + fee | Mon 3 Aug to Sat 14 Nov 2026 | **92%** | On time | Nimisha J. |
| **P-104** | Office fit-out, Business Bay, Dubai: 4,800 sq ft | Rashid A. (the client company's GM), +971 55 ••• ••902 | Lump sum, monthly interim payment certificates (IPC), advance 20%, retention 10% | **AED 1,186,000** + VAT 5% | Mon 7 Sep 2026 to Wed 20 Jan 2027 | **34%** | **2 days ahead** | Arun S. |

**Starting soon (won in October):** P-105 house, Kakkodi, ₹62,40,000 (advance ₹6,24,000 received Sat 24 Oct; starts Mon 16 Nov) · P-106 shop fit-out, Mukkam, ₹18,60,000 (advance 25%, ₹4,65,000, due at start Wed 2 Dec). **Closed projects with money still due:** P-097 house, Ramanattukara · P-095 shop renovation, Mukkam · P-089 compound wall, Kunnamangalam.

### 2.3 Other people and firms (all fictional)

- **Lead:** Sameer T., Feroke, +91 97••• ••305: a 2,850 sq ft G+1 house, 4 bedrooms, 8 cent plot, budget ₹70 to 80 lakh, from a Meta lead ad on Fri 9 Oct.
- **Subcontractors (9 active):** Rasheed M. (block work and plaster, labour only, P-102) · Ameen K. (electrical, P-101 and P-102) · Joseph D. (plumbing, P-101) · Subhash M. (bar bending, P-102) · Prakash C. (carpentry and modular units, P-103) · Biju P. (painting, P-103) · Thomas V. (waterproofing, next on P-101) · two in Dubai (gypsum and partitions; flooring) by trade.
- **Suppliers:** Supplier A, Aluva · Supplier B, Kalamassery · Supplier C, Edappally (steel); a cement dealer, an M-sand supplier and a ready-mix plant by kind.
- **Workers featured:** Rakesh M. (mason, Bihar, Hindi) · Sujan D. (helper, West Bengal, Bengali) · Bikash R. (bar bender, Assam, Assamese) · Pradeep N. (shuttering carpenter, Odisha, Odia) · Murugan S. (mason, Tamil Nadu, Tamil) · Raju K. (foreman of Rasheed M.'s gang, Kozhikode, Malayalam) · in Dubai Imran H. (Urdu), Ram B. (Nepali), Mark D. (supervisor, Tagalog and English).

### 2.4 Today at 11:40 am

- **Labour on site (from attendance):** India **79** = P-101 24 + P-102 46 + P-103 9 · Dubai **18** · group 97.
- **Alerts (6):** P-102: 4th floor deck pour Thu 29 Oct 7:00 am, steel check (hold point) has 2 open items · P-101: cement use 4.2% above need, limit 3% (21 bags over) · Backhoe loader EQ-01: 9.6 litres an hour on Mon, 28% above its normal 7.5 · Dubai: October WPS salary file due Sun 1 Nov (bank cut-off Thu 29 Oct, 2:00 pm) · P-102 camera "Gate" offline since 10:52 · Rasheed M.: insurance ends Tue 3 Nov (6 days); his payments hold that day.
- **Approvals waiting for Anil K. (7):** PO-2026-1187 steel for P-102, ₹8,11,440 + GST (over ₹5 lakh needs the MD) · RA-05 Rasheed M., net ₹1,70,495 · CO-03 for P-101, glass stair railing, +₹1,48,000 and +4 days, to send to the client · petty cash top-ups P-102 ₹30,000 (Fasil A.) and P-101 ₹20,000 (Jithin P.) · concrete pump hire bill, 4.5 hours more than logged (₹9,900 in question) · leave, Ajmal T., Mon 2 and Tue 3 Nov.
- **Today's follow-ups: 18 (5 done)** = Leads 9 (new leads to call 4, quotation follow-ups 3, site visits to confirm 2) + Clients 3 (dues 2, a selection 1) + Suppliers and subcontractors 3 (late or short deliveries 2, papers 1) + Site 3 (an RFI 1, worker papers 2). The widget's rows: Sameer T. (estimate v2 sent Tue; call today) · Faisal K. (bedroom tile colour due Mon 2 Nov; reminder sent Mon) · P-097 final account ₹3,40,000, 41 days, promised Fri 6 Nov · M-sand supplier (0.6 m³ short on GRN-0609; no reply) · RFI-014 (consultant's answer due Fri 30 Oct) · Rasheed M. (insurance renewal by Tue 3 Nov).

### 2.5 Money: the India company (rupees, Indian grouping)

- **Received in October (1 to 28):** **₹67,87,920** = P-102 RA-06 net ₹41,61,200 (Fri 9 Oct) + P-103 CB-02 ₹13,02,720 (Tue 6 Oct) + P-103 CB-03 part ₹5,00,000 (Mon 26 Oct) + P-097 part ₹2,00,000 (Thu 15 Oct) + P-105 advance ₹6,24,000 (Sat 24 Oct).
- **Still to receive: ₹63,40,180 on 6 bills** = P-101 brickwork stage ₹12,27,200 (due Fri 30 Oct) + P-102 RA-07 ₹38,98,600 (due Sat 21 Nov) + P-103 CB-03 balance ₹6,39,880 + P-097 final account ₹3,40,000 + P-095 final bill ₹1,86,500 + P-089 ₹48,000. **By age:** 0 to 30 days ₹57,65,680 · 31 to 60 ₹3,40,000 · 61 to 90 ₹1,86,500 · over 90 ₹48,000. **Past 30 days: 3 bills, ₹5,74,500.** Separately, **retention held by clients ₹12,94,500** (P-102, not yet due).
- **To pay this week (Wed 28 Oct to Tue 3 Nov): ₹15,04,075** = wages Sat 31 Oct (estimate) ₹2,78,400 + cement dealer (September bills) ₹2,36,980 + steel, Supplier C (September PO) ₹6,84,200 + M-sand supplier ₹84,000 + RA-05 Rasheed M. ₹1,70,495 + petty cash top-ups ₹50,000.
- **Cash and bank today: ₹48,62,310.**
- **Cash for the next 8 weeks** (in, out, closing balance):

| Week | In | Out | Closing |
|---|---|---|---|
| 1: 28 Oct to 3 Nov | ₹18,67,080 (P-101 brickwork stage + P-103 balance) | ₹15,04,075 (above) | ₹52,25,315 |
| 2: 4 to 10 Nov | ₹3,40,000 (P-097) | ₹15,77,500 (wages ₹2,78,400 + staff salaries ₹9,86,500 + suppliers ₹3,12,600) | ₹39,87,815 |
| 3: 11 to 17 Nov | ₹0 | ₹14,92,680 (wages + suppliers ₹6,40,800 + P-101 tiles PO ₹4,86,000 + GST ₹87,480) | **₹24,95,135 (lowest)** |
| 4: 18 to 24 Nov | ₹38,98,600 (P-102 RA-07) | ₹10,87,100 (wages + suppliers ₹4,12,300 + subcontractors ₹3,96,400) | ₹53,06,635 |
| 5: 25 Nov to 1 Dec | ₹25,55,880 (P-101 plastering stage ₹9,81,760 + P-103 final bill ₹15,74,120) | ₹12,81,000 (wages + suppliers ₹7,92,000 + GST and TDS deposits ₹2,10,600) | ₹65,81,515 |
| 6: 2 to 8 Dec | ₹4,65,000 (P-106 advance) | ₹16,70,100 (wages + staff salaries + suppliers ₹4,05,200) | ₹53,76,415 |
| 7: 9 to 15 Dec | ₹9,81,760 (P-101 wiring and plumbing stage) | ₹10,87,200 (wages + suppliers ₹6,12,000 + subcontractors ₹1,96,800) | ₹52,70,975 |
| 8: 16 to 22 Dec | ₹26,66,400 (P-102 RA-08) | ₹12,70,700 (wages + suppliers ₹7,40,000 + subcontractors ₹2,52,300) | ₹66,66,675 |

### 2.6 The villa, P-101, in numbers

- **Contract:** ₹1,04,00,000 (3,200 sq ft at ₹3,250) + CO-01 rooftop pergola and solar provision ₹1,85,000 (approved Mon 14 Sep) + CO-02 floor tile upgrade to 1200 × 1200 vitrified ₹1,25,000 (approved Tue 6 Oct) = **₹1,07,10,000**. **CO-03 glass stair railing** +₹1,48,000 and +4 days is waiting; once Faisal K. approves it, the contract becomes **₹1,08,58,000**.
- **Stage plan (% of ₹1,04,00,000):** Advance 10 · Foundation and plinth 12 · Ground floor roof slab 13 · First floor roof slab 13 · Brickwork 10 · Plastering 8 · Wiring and plumbing (wires pulled, pipes tested) 8 · Flooring and tiling 10 · Doors and windows 6 · Painting and finishing 6 · Handover 4 = 100. Changes are billed with their stage (CO-01 with painting, CO-02 with flooring).
- **Billed ₹60,32,000** (stages 1 to 5) · **paid ₹49,92,000** (stages 1 to 4: Advance ₹10,40,000 paid Wed 4 Feb; Foundation and plinth ₹12,48,000 paid Sat 18 Apr; GF slab ₹13,52,000 paid Fri 12 Jun; FF slab ₹13,52,000 paid Fri 14 Aug) · **due:** Brickwork ₹10,40,000 + GST at the sample 18% ₹1,87,200 = **₹12,27,200**, raised Tue 20 Oct, due Fri 30 Oct · still to bill ₹43,68,000 + changes. Next: Plastering stage ₹8,32,000 + GST = ₹9,81,760, planned Wed 18 Nov.
- **Value of work done ₹58,16,000** (54.3% of ₹1,07,10,000), by package (contract value × % done):

| Package | Contract value | Done | Value done |
|---|---|---|---|
| Site preparation and setting out | ₹1,20,000 | 100% | ₹1,20,000 |
| Foundation and substructure | ₹11,80,000 | 100% | ₹11,80,000 |
| Frame and slabs | ₹22,60,000 | 100% | ₹22,60,000 |
| Masonry and block work | ₹9,40,000 | 100% | ₹9,40,000 |
| Roofing and waterproofing | ₹3,60,000 | 40% | ₹1,44,000 |
| Plumbing and drainage | ₹5,80,000 | 35% | ₹2,03,000 |
| Electrical | ₹7,20,000 | 30% | ₹2,16,000 |
| Plastering | ₹6,40,000 | 55% | ₹3,52,000 |
| Flooring and tiling | ₹10,60,000 | 0% | ₹0 |
| Doors, windows and joinery | ₹8,20,000 | 15% | ₹1,23,000 |
| Painting | ₹4,60,000 | 0% | ₹0 |
| Kitchen, wardrobes and fit-out | ₹6,40,000 | 0% | ₹0 |
| External works | ₹3,80,000 | 10% | ₹38,000 |
| Design, approvals and fees | ₹2,40,000 | 100% | ₹2,40,000 |
| **Total** | **₹1,04,00,000** | | **₹58,16,000** |

  So the client has paid ₹49,92,000 for work worth ₹58,16,000 (₹8,24,000 of work ahead of payments). Billed is ₹2,16,000 ahead of work done because the first 10% was an advance; the portal says this in one line.
- **Inside (the company only): budget ₹91,04,000** (the approved estimate's cost ₹88,40,000 + the two changes' cost ₹2,64,000), planned margin **15.0%**. **Actual to date ₹49,17,440** (54.0% of budget; 15.5% margin on work done). **Committed, not yet billed: ₹11,82,000** (plumbing work order balance ₹1,92,000 + electrical work order balance ₹2,46,000 + vitrified tiles PO ₹4,86,000 + uPVC windows PO ₹2,58,000). **Forecast final cost ₹92,04,800**, forecast margin **14.1%** (₹1,00,800 over budget = frame and slabs ₹72,840 + plastering ₹18,460 + electrical ₹9,500; contingency ₹2,00,000 not used yet).

| Package | Budget | Actual to date |
|---|---|---|
| Site preparation and setting out | ₹98,000 | ₹96,300 |
| Foundation and substructure | ₹9,52,000 | ₹9,47,600 |
| Frame and slabs | ₹18,20,000 | **₹18,92,840 (over ₹72,840, 4.0%)** |
| Masonry and block work | ₹7,58,000 | ₹7,49,800 |
| Roofing and waterproofing (with CO-01) | ₹4,48,000 | ₹1,12,400 |
| Plumbing and drainage | ₹4,68,000 | ₹1,58,600 |
| Electrical | ₹5,80,000 | ₹1,71,200 |
| Plastering | ₹5,16,000 | ₹2,92,700 |
| Flooring and tiling (with CO-02) | ₹9,60,000 | ₹0 |
| Doors, windows and joinery | ₹6,62,000 | ₹1,04,000 |
| Painting | ₹3,70,000 | ₹0 |
| Kitchen, wardrobes and fit-out | ₹5,16,000 | ₹0 |
| External works | ₹2,86,000 | ₹31,600 |
| Design, approvals and fees | ₹2,10,000 | ₹2,08,000 |
| Site running (shared) | ₹2,60,000 | ₹1,52,400 |
| Contingency | ₹2,00,000 | ₹0 |
| **Total** | **₹91,04,000** | **₹49,17,440** |

- **Actual by cost type (same ₹49,17,440):** materials ₹27,46,180 · own labour ₹8,06,400 · subcontract ₹7,62,300 · equipment and fuel ₹2,42,160 · site running ₹1,52,400 · design and consultants ₹98,000 · permits, fees and taxes ₹1,10,000 · contingency used ₹0.
- **Why frame and slabs went over (₹72,840):** steel 11.6 t bought at ₹64,400 a tonne against ₹61,500 budgeted = ₹33,640 · props hired 9 extra days in the monsoon at ₹2,400 a day = ₹21,600 · a concrete pump for the first floor slab, 8 hours at ₹2,200 = ₹17,600 (not in the budget).
- **Schedule (Gantt rows):** site setup 2 to 10 Feb · excavation and foundation 11 Feb to 20 Mar · plinth 21 Mar to 8 Apr · GF columns and roof slab 9 Apr to 2 Jun (slab cast 28 May) · FF columns and roof slab 3 Jun to 6 Aug (slab cast Sat 1 Aug) · brickwork 7 Aug to 15 Oct planned, **done Mon 19 Oct (4 days late: rain 2 days in the monsoon, fewer masons 2 days)** · conduits and concealed pipes 1 Oct to 6 Nov (in progress) · plastering 12 Oct to 18 Nov (55%) · wires pulled and pipes tested 9 to 30 Nov · roof waterproofing and pergola 19 Nov to 5 Dec · flooring and tiling 1 Dec to 10 Jan · doors and windows 1 Dec to 15 Jan · kitchen and wardrobes 1 Jan to 10 Feb · painting 5 Jan to 25 Feb · external works 15 Dec to 10 Mar · snags and handover 11 to 31 Mar 2027. **Health:** schedule amber, cost green, cash amber (the ₹12,27,200 due Fri).
- **Risk ahead:** the bedroom floor tile colour is not chosen (asked Wed 21 Oct); decide by Mon 2 Nov or flooring may start late.

### 2.7 Kochi, P-102: RA bills and a subcontractor bill

- **Value done ₹2,80,44,000 (41.0%)** = RA-01 to RA-07 (work to 30 Sep) ₹2,58,90,000 + October work so far ₹21,54,000 (RA-08 at month end).
- **Client's deductions on each RA bill** (contract terms; GST at the sample 18%; TDS 2% because Sample Builders is not an individual or HUF: Income-tax Act 2025 s. 393, rules-india.md §2.1 [search extract]): **RA-07** (September) gross ₹38,60,000 + GST ₹6,94,800 − retention 5% ₹1,93,000 − advance recovery 10% ₹3,86,000 − TDS 2% ₹77,200 = **₹38,98,600**, certified Thu 22 Oct, due Sat 21 Nov. **RA-06** (August) gross ₹41,20,000 → net ₹41,61,200, received Fri 9 Oct. RA-08 (October, estimate) gross ₹26,40,000 → net ₹26,66,400.
- **To date:** mobilisation advance ₹34,20,000 (5%), recovered ₹25,89,000, balance ₹8,31,000 · retention held ₹12,94,500 · TDS deducted ₹5,17,800 (6 of 7 bills matched with the tax credit statement; RA-07 pending).
- **Inside:** budget ₹5,88,24,000 (planned margin 14.0%), actual ₹2,43,10,600 (41.3% used), forecast final ₹5,92,60,000 (margin 13.4%). **6 days behind:** fewer masons 3 days, sand late 2 days, rain 1 day.
- **RA-05, Rasheed M.** (block work and plaster, labour only, WO-0207; not GST registered; TDS 1% as an individual):

| Item | Rate | Previous | This bill | To date | This bill amount |
|---|---|---|---|---|---|
| Block work 200 mm (labour) | ₹1,100 a m³ | 212.4 m³ | 64.8 m³ | 277.2 m³ | ₹71,280 |
| Internal plaster 12 mm (labour) | ₹140 a m² | 2,640 m² | 1,180 m² | 3,820 m² | ₹1,65,200 |
| **Gross** | | ₹6,03,240 | **₹2,36,480** | ₹8,39,720 | |

  Less retention 5% ₹11,824 · advance recovery 20% ₹47,296 · TDS 1% ₹2,365 · back-charge for debris cleaning (with 2 photos) ₹4,500 = **net ₹1,70,495**. Advance ₹2,00,000: recovered ₹1,67,944 to date, ₹32,056 left. Retention held ₹41,986. Insurance ends Tue 3 Nov.

### 2.8 Interiors, P-103: cost plus

- Fee 15% on cost; GST at the sample 18% on cost plus fee. **CB-01** (August) cost ₹8,60,000 + fee ₹1,29,000 + GST ₹1,78,020 = ₹11,67,020 (paid in September) · **CB-02** (September) ₹9,60,000 + ₹1,44,000 + ₹1,98,720 = ₹13,02,720 (paid Tue 6 Oct) · **CB-03** (1 to 18 Oct) ₹8,40,000 + ₹1,26,000 + ₹1,73,880 = ₹11,39,880; ₹5,00,000 paid Mon 26 Oct; balance ₹6,39,880.
- Cost to date ₹35,20,000 (billed ₹26,60,000 + not yet billed ₹8,60,000, mostly the modular kitchen delivered this week) of the ₹38,50,000 budget (91.4%). Forecast final cost ₹38,20,000; the final bill (cost ₹11,60,000 + fee ₹1,74,000 + GST ₹2,40,120 = ₹15,74,120) goes out Mon 16 Nov after handover on Sat 14 Nov.
- **Snags: 14 = 9 closed + 5 open** (kitchen shutter out of line · scratch on a wardrobe handle · hairline crack in the false ceiling near the AC · silicone gap in bath 2 · a switch plate not level).
- This is the one sample project where the client sees real cost with bills (features.md §8.4).

### 2.9 Dubai, P-104 (Sample Builders LLC, AED)

- Contract AED 1,186,000 + VAT 5% (UAE standard rate, rules-gcc.md §1.1 [primary, extract]). **Value done AED 403,240 (34%).** Advance 20% AED 237,200 + VAT AED 11,860 = AED 249,060, received Thu 10 Sep. **IPC-01** (September): work AED 168,000 − advance recovery 20% AED 33,600 − retention 10% AED 16,800 = AED 117,600 + VAT AED 5,880 = **AED 123,480**, certified Thu 8 Oct, due Mon 9 Nov. IPC-02 (October work so far AED 235,240) at month end. VAT on retention is raised later, when its date of supply comes (rules-gcc.md §1.1 [search extract]); the VAT setup is the company's tax adviser's.
- Inside: budget AED 1,008,100 (planned margin 15.0%), cost to date AED 318,400 (31.6%).
- **Workers 20 on the roster, 18 on site.** October wages AED 46,850 through WPS, **due by Sun 1 Nov** (UAE rule from 1 Jun 2026: wages due by the first day of the next month, 85% paid on time; rules-gcc.md §1.3 [search extract]). File checked: 20 of 20 workers have a labour card number and an IBAN or salary card. Visas ending in 60 days: Imran H. (Fri 4 Dec), Ram B. (Sat 19 Dec), Mark D. (Tue 22 Dec). Midday break: off season.

### 2.10 Leads and the estimate

- **October leads: 47** = Meta lead ads 16 + WhatsApp 10 + website 9 + referrals 6 + Google ads 4 + walk-ins 2. **Won 2** (P-105, P-106). **Lost 7** = price 3 + chose another builder 2 + plot or loan issue 2.
- **Open pipeline: 24 leads, ₹15,37,42,440 at quick-estimate values** = New 6 (₹3,28,00,000) + Contacted 5 (₹2,74,50,000) + Site visit 4 (₹3,06,40,000) + Requirement taken 3 (₹2,12,80,000) + Estimate sent 4 (₹2,86,20,000) + Negotiation 2 (₹1,29,52,440 = Sameer T. ₹73,92,440 + a 2,000 sq ft house at Ramanattukara ₹55,60,000).
- **Sameer T.'s timeline:** Fri 9 Oct 7:42 pm Meta lead ad → WhatsApp welcome at once (AR-01) · Sat 10 Oct 10:15 am call by Haris C. · Wed 14 Oct 4:00 pm site visit (GPS check-in, 9 plot photos) · Fri 16 Oct requirement sheet and quick estimate: 2,850 sq ft × ₹2,600 (standard plus) = ₹74,10,000 · Wed 21 Oct estimate v1 ₹76,48,960 · he asks to drop the home theatre and use vitrified tiles, not marble, in the living room · Tue 27 Oct estimate v2 **₹73,92,440** · today: follow-up call.
- **Quick estimate rates (the company's own, sample):** standard ₹2,250 · standard plus ₹2,600 · premium ₹3,100 · luxury ₹3,800 a sq ft. For 2,850 sq ft: ₹64,12,500 · ₹74,10,000 · ₹88,35,000 · ₹1,08,30,000.
- **EST-2026-031 v2:** direct cost ₹63,40,000 + overhead 6% ₹3,80,400 + profit 10% ₹6,72,040 = **₹73,92,440** (₹2,594 a sq ft); margin (overhead and profit) **14.2%**; the company's floor is 12% (at 7% profit the margin falls to 11.8% and a warning shows). Package prices (direct × 1.166): site preparation ₹60,632 · foundation ₹8,27,860 · frame and slabs ₹15,85,760 · masonry ₹6,76,280 · roofing and waterproofing ₹2,44,860 · plumbing ₹4,54,740 · electrical ₹5,48,020 · plastering ₹4,60,570 · flooring ₹7,46,240 · doors and windows ₹5,94,660 · painting ₹3,43,970 · kitchen and wardrobes ₹5,01,380 · external works ₹1,84,228 · design and approvals ₹1,63,240 = ₹73,92,440.
- **v1 against v2:** v1 direct ₹65,60,000 → ₹76,48,960 (₹2,684 a sq ft). Removed: home theatre room (₹1,98,220 at price) and marble in the living room swapped for vitrified (₹58,300 at price): v2 is ₹2,56,520 less.
- **Rate analysis, RCC M25 for slabs and beams, a m³ (no steel or shuttering):** cement 8 bags × ₹395 = ₹3,160 · M-sand 0.44 m³ × ₹2,200 = ₹968 · 20 mm aggregate 0.88 m³ × ₹1,800 = ₹1,584 · admixture and water ₹186 · labour ₹1,350 · mixer and vibrator ₹252 = ₹7,500 direct + overhead 6% ₹450 + profit 10% ₹795 = **₹8,745 a m³**; 58.4 m³ in v2 = ₹5,10,708.
- **Payment plan from the estimate:** the villa's 11-stage plan; the advance (10%) is ₹7,39,244; the last stage takes the rounding.

### 2.11 Procurement and stores

- **MR-0418 (P-102, Fasil A., Mon 26 Oct):** TMT steel Fe 500D 12 mm 6.2 t + 16 mm 4.8 t + 8 mm 1.6 t = **12.6 t**, needed by Fri 6 Nov for the 4th floor columns and the roof slab. BOQ steel left: 48.2 t, so within budget.
- **Comparison (a tonne, before GST):** Supplier A ₹63,800 + freight ₹600 = ₹64,400, 15 days' credit, 2 days to deliver, rating 4.5 · Supplier B ₹63,200 + freight ₹1,100 = ₹64,300, 7 days, 3 days, rating 4.1 · Supplier C ₹64,400 with freight, 30 days, 2 days, rating 4.7. **Picked C:** B is lower by ₹100 a tonne (₹1,260 on 12.6 t), but C gives 30 days' credit and delivered on time the last 5 times. **PO-2026-1187:** 12.6 t × ₹64,400 = **₹8,11,440** + GST, waiting for the MD.
- **GRN-0612 (P-101, today 10:05 am):** cement 150 of 150 bags, delivery slip photo, vehicle KL-11-••-2231, value ₹59,250, so an e-way bill number is on it (goods over ₹50,000 a consignment; rules-india.md §1.7 [search extract]); synced 10:12 am; matched to PO-2026-1166 and the dealer's bill (three-way match). **GRN-0609 (P-101, Tue 27 Oct):** M-sand ordered 6.0 m³, received 5.4 m³, **0.6 m³ short** (AR-34 sent the supplier a WhatsApp with photos; no reply yet).
- **P-101 store now:** cement 212 bags (100 at 8 am + 150 in − 38 used) · steel 1.8 t · M-sand 8.4 m³ · 25 mm conduit 140 m · bedroom tiles not ordered (waiting for the colour).
- **Cement check, P-101, whole project to Sun 25 Oct (the Monday run, AR-36):** the work done needs 1,768 bags; 1,842 were issued; 74 more (**4.2%**); allowed 3% (53 bags); **21 bags over the limit, about ₹8,295** at ₹395 a bag.
- **Returnables:** shuttering plates 420 and props 260 at P-102; none left at P-101.

### 2.12 Equipment and fleet

- **Register: 14** = owned 11 (backhoe loader EQ-01, KL-11-••-6612 · two concrete mixers · builder's hoist · generators 62.5 kVA and 15 kVA · tipper KL-11-••-3051 · pickups KL-11-••-7720 and KL-07-••-1846 · plate compactor · 4 needle vibrators as one set) + hired 3 (concrete pump, booked Thu 29 Oct 7:00 am at P-102, ₹2,200 an hour, 8 hours minimum · 25 t mobile crane, one day on Thu 22 Oct · scissor lift at P-104, AED 450 a day since 1 Oct).
- **Backhoe loader in October:** working 118 h (P-102 96 h = ₹1,39,200 and P-101 22 h = ₹31,900 at the internal rate of ₹1,450 an hour), idle 22 h, breakdown 6 h (hydraulic hose, Wed 14 Oct). Mon 26 Oct: 6.0 h and 57.6 litres = **9.6 litres an hour, 28% above its normal 7.5** (AR-44). Service at 2,500 h; now 2,463 h (37 h to go).
- **Generator 62.5 kVA:** service due at 1,000 h; now 1,012 h, **12 h overdue**.
- **Papers:** tipper insurance ends Mon 9 Nov (12 days) · pickup KL-11-••-7720 pollution certificate ended Sun 25 Oct (the pickup is blocked from trips) · the 25 t crane's hire papers are filed.
- **Pump hire bill (October):** 46 h billed, 41.5 h logged; **4.5 h × ₹2,200 = ₹9,900** in question.

### 2.13 Workforce and payroll

- **India roster 92 = own workers 50 + subcontractors' workers 42.** Today: present 79 (own 43 + subcontractors' 36), absent 8, on leave 5. Languages on the roster: Malayalam 51, Hindi 19, Bengali 11, Assamese 6, Odia 3, Tamil 2. **Guest workers 41:** Athidhi ID on file 37; not yet registered 4 (2 arrived this week).
- **By site today:** P-101 24 = masons 6, helpers 11, carpenters 2, electricians 3 (Ameen K.), plumbers 2 (Joseph D.) · P-102 46 = Rasheed M.'s gang 12 of 13 (foreman Raju K.) + bar benders 10 of 10 (Subhash M.) + shuttering carpenters 8 of 9 + helpers 14 of 16 + electricians 2 of 2 (Ameen K.), taken by Fasil A. at 7:58 am with a group photo and GPS inside the site · P-103 9 = carpenters 5 (Prakash C.) + painters 2 (Biju P.) + helpers 2.
- **Weekly wages** are paid on Saturday, the last working day before the weekly holiday (rules-india.md §3.2 [search extract]). Sample daily rates (the company's own): mason and carpenter ₹1,150, helper ₹850. Overtime at twice the normal rate after 8 hours a day (rules-india.md §3.2 [search extract]). This week (26 to 31 Oct) estimate ₹2,78,400.
- **Rakesh M.'s slip, 19 to 24 Oct (sent Sat 24 Oct in Hindi):** 6 days × ₹1,150 = ₹6,900 + overtime 4 h × ₹287.50 = ₹1,150 − advance recovery ₹1,000 = **₹7,050**, paid to his bank account. **Slips sent that Saturday: 47** of 50 own workers (Malayalam 15, Hindi 14, Bengali 8, Assamese 5, Odia 3, Tamil 2); 3 without WhatsApp got printed slips.
- **Staff payroll:** 21 staff, October gross ₹9,86,500, paid Thu 5 Nov.
- **Dubai:** section 2.9. Languages on the roster: Malayalam 5, Hindi 5, Urdu 4, Bengali 3, Nepali 2, Tagalog 1.

### 2.14 Quality, safety, drawings and snags (P-102 unless noted)

- **IN-0331, slab steel before the pour, 4th floor deck (grids A to F, 1 to 6):** 18 checks = 15 passed + 2 open (cover blocks missing at grid C/4; chair bars short at the east cantilever) + 1 not needed. **Hold point:** the pour (Thu 29 Oct 7:00 am, M25 ready-mix 64 m³ = 8 trucks × 8 m³, the pump booked) waits until both pass. 12 cubes to be cast (6 for 7 days, 6 for 28 days).
- **Pour register:** last pour Thu 1 Oct, 3rd floor deck, 58 m³ M25; 7-day cubes (Thu 8 Oct) average 19.6 N/mm²; 28-day cubes are tested Thu 29 Oct.
- **Safety:** toolbox talk today 8:10 am, "Working at the slab edge", 41 of 46 (5 came late) · near miss NM-0019, Mon 26 Oct 3:40 pm: a plywood sheet fell from the 3rd floor east edge into a fenced area; no one hurt; toe boards and edge netting fitted Tue 27 Oct; closed · permit to work PTW-0088, hot work (welding a hoist bracket) 9:00 am to 1:00 pm today, fire watcher named · helmets issued 46 of 46.
- **Drawings: 86** = architectural 34 + structural 28 + MEP 24. **STR-204** (4th floor deck reinforcement) **Rev C**, for construction, Wed 21 Oct; Rev B superseded (extra bars at the cantilever); the site sees Rev C only. **RFI-014** (Fri 23 Oct): roof beam RB-12 at grid C/4 clashes with the 300 mm AC duct on M-305 Rev A; can the duct pass through a sleeve? Answer due Fri 30 Oct; "cost or time impact: maybe". RFI-013 (lift pit waterproofing detail) answered Tue 20 Oct.
- **Snags:** P-103, section 2.8.

### 2.15 Cameras

- **7 cameras, 6 online:** P-101 3 (Gate, client sees: off, people are close · Front, east face, client sees: live · Terrace, client sees: live) · P-102 3 (Gate, **offline since 10:52** · North face, client sees: live · 4th floor deck, staff only) · P-104 1 (Office floor, client sees: time-lapse only, people work close by) · P-103 none (inside a family's home).
- **P-101 time-lapse:** 269 days since Mon 2 Feb; a snapshot every 15 minutes, 8 am to 6 pm = 40 a day = 10,760 snapshots; whole project as one frame a day at noon = 269 frames, **11.2 seconds at 24 frames a second**; about 4.3 GB of snapshots for this camera (at about 400 KB each, features.md §7.3 [verify]). Milestone marks: foundation 20 Mar · GF slab 28 May · FF slab 1 Aug · brickwork done 19 Oct.
- **Viewing log today:** Deepa R. 8:40 am (3 min) · Faisal K. 9:05 to 9:12 am (7 min) · Anil K. now. Live uses the camera's sub-stream at about 1 Mbps, about 0.45 GB an hour watched (features.md §7.3, our sum).

### 2.16 Automations (50 rules: 45 in the core, 5 with add-ons; 43 on in the sample)

- On: 41 core rules + AR-27 (midday break, waiting for next season) and AR-47 (salary file) from the Gulf payroll pack. Off: AR-05 (cold lead check-in), AR-11 (client site visit), AR-40 (retention release), AR-43 (hired machine idle), and AR-48 to AR-50 (developer sales add-on, not bought).
- **Runs today by 11:40: 41** = morning plan 9 (AR-19, 7:30 am) + overdue cards 7 (AR-21, 9:00 am) + quote requests 6 (AR-31) + new enquiries 3 (AR-01) + quotation follow-ups 3 (AR-04) + papers expiring 3 (AR-26) + site visit reminders 2 (AR-03) + hand-offs 2 (AR-22) + deliveries due 2 (AR-33) + PO sent 1 (AR-32) + low stock 1 (AR-35) + inspection called 1 (AR-24, P-102, 10:20 am) + camera offline 1 (AR-28, 11:07 am).
- **This week (Mon 26 to Wed 28, 11:40):** 214 sent, 209 delivered, 171 read, 38 replies, 5 failed. Payment reminders (AR-13) 5 sent; 1 paid (P-103, ₹5,00,000 on Mon 26 Oct).
- **Featured rule, AR-06 weekly progress:** When every Saturday · If the project is active and the PM approved this week's update · Send WhatsApp to the client: % done, three photos, next week's plan, the portal link · At 5:00 pm Kozhikode time (3:30 pm in Dubai), never 9:00 pm to 8:00 am in the client's time zone. **This Saturday's draft for Faisal K.** (English; the Malayalam chip shows the company's Malayalam template): "Hello Faisal, here is this week's update on your home at Chevayur. Done: 54%. This week: ground floor plaster finished, first floor plaster started. Next week: first floor plaster, wiring in bedroom 4. Please choose the bedroom floor tile colour by Mon 2 Nov. 3 photos below. Live view and accounts: [portal link]. Sample Builders." Status: waiting for Deepa R. to approve.
- **Other previews:** AR-13 payment due to Faisal K. ("Brickwork stage bill ₹12,27,200 with GST is due Fri 30 Oct. Pay here: [pay link]. Your receipt comes on WhatsApp.") · AR-45 wage slip to Rakesh M. in Hindi ("राकेश जी, 19 से 24 अक्टूबर की मज़दूरी: 6 दिन × ₹1,150 = ₹6,900; ओवरटाइम 4 घंटे ₹1,150; अग्रिम कटौती ₹1,000; कुल ₹7,050, आपके बैंक खाते में भेजा गया। Sample Builders" [verify with a native speaker]) · AR-34 short delivery to the M-sand supplier ("GRN-0609, Chevayur villa, 27 Oct: ordered 6.0 m³, received 5.4 m³, short 0.6 m³. Photos attached. Please send the balance or correct the bill.").
- WhatsApp templates are tagged utility or marketing; Meta decides the category at review and charges per delivered template (ai-agents facts.md §3: India utility ₹0.115 a message plus GST from 1 Oct 2026 [rates secondary, read 9 and 10 Oct 2026]).

### 2.17 Ask Lintora's answers (equal to the rows above)

- **"Which projects are behind schedule?"** → 2 of 4. P-102 Kochi: 6 days (fewer masons 3 days, sand late 2 days, rain 1 day). P-101 villa: 4 days (rain 2 days, fewer masons 2 days). P-103 on time; P-104 2 days ahead. Looked up: schedule · 4 active projects · baseline against forecast · delay log. Actions: open the delay log; plan Saturday overtime at Kochi.
- **"Why is the villa's frame and slabs package over budget?"** → ₹72,840 over (4.0%): steel price ₹33,640, props hired 9 extra days ₹21,600, a concrete pump not in the budget ₹17,600. Looked up: project cost · P-101 · frame and slabs · bills, POs, hire logs.
- **"How much is still to collect?"** → ₹63,40,180 on 6 bills; 3 past 30 days, ₹5,74,500 (P-097 ₹3,40,000, P-095 ₹1,86,500, P-089 ₹48,000); the largest, P-102 RA-07 ₹38,98,600, is due Sat 21 Nov; plus retention held ₹12,94,500, not yet due. Action: send reminders to the 3 past 30 days (Confirm).
- **"Draft this week's update for Faisal K."** → the AR-06 text above, built from this week's approved daily reports, with 3 photos picked; a Confirm card **"Send to Deepa R. to approve"** (it never messages a client itself, AI-08). After Confirm: "Sent to Deepa R. for approval."

### 2.18 Tax lines

The GST on the sample bills is the sample company's setting ("rates as set by your accountant": 18%), because the rate for some works contracts, such as a single house, is not confirmed after 22 Sep 2025 (rules-india.md §1.1 [verify]). TDS 1% and 2% (rules-india.md §2.1), UAE VAT 5% (rules-gcc.md §1.1) and the e-way bill limit (rules-india.md §1.7) are the facts we print, with their sources there.

---

## 3. The sixteen screens (the viewer's order)

Every laptop, browser and tablet screen sits on the kit's **1280 by 760** desk canvas (the night rail from x 12 to 208, the page body from x 224, y 84; the tablet adds its status bar above); the phone on **390 by 844** (`README-kit.md`). Frames are the kit's: `LaptopFrame`, `DesktopFrame` (a browser bar), `TabletFrame rugged` (the site tablet) and `PhoneFrame`. The "Rail" column names the kit's `NAV` key that lights. Clocks: the desk top bar and the site tablet show 11:40 am; the client's phone shows 10:10 (Dubai), not the kit's default 10:42. All are pure components that draw a given state, so the viewer, the print sheets and the tour share them. "Live in the viewer" means canned, deterministic interactions with no network.

| # | Id | Rail | Role | Frame | What it shows | Live in the viewer |
|---|---|---|---|---|---|---|
| 1 | today | today | Owner | Laptop | Projects, money, labour, alerts, approvals, follow-ups, cash for 8 weeks | Company switch, follow-up tabs, approve, open a project |
| 2 | leads | leads | Sales | Desktop browser | Pipeline board, sources, Sameer T.'s timeline, quick estimate | Drag a card, source chips, finish chips |
| 3 | estimate | estimates | QS and estimator | Laptop | EST-2026-031 v2: packages, rate analysis, margin, versions, payment plan | Internal or client view, profit slider, v1 or v2 |
| 4 | schedule | projects | PM | Laptop | P-101 Gantt with baseline, milestones tied to bills, health, delay log, look-ahead | Baseline toggle, drag a bar, milestone pop-up |
| 5 | boards | boards | Team lead | Desktop browser | P-101's boards for civil, MEP, finishing, procurement, design; a hand-off | Team tabs, drag a card, "Ready for MEP", Show to client |
| 6 | site-report | siteReports | Site engineer | Site tablet (rugged) | Today's daily report, offline, in English, Malayalam or Hindi | Steppers, add photo, offline toggle, language |
| 7 | cameras | cameras | Owner and PM | Laptop | Camera wall, live view, time-lapse, privacy panel, viewing log | Pick a camera, live or time-lapse, scrub, client switch |
| 8 | procurement | procurement | Purchase officer | Laptop | Request, supplier comparison, PO, GRNs, stock, cement check | Tabs, pick a supplier, send PO |
| 9 | subcontractors | subcontractors | QS | Laptop | Work orders and RA-05 with measurements and every deduction | Edit a measurement, deductions, approve and send |
| 10 | equipment | equipment | Fleet manager | Laptop | Machines by site, hours, fuel, service, papers, hire bills | Owned or hired, open a machine, move to site |
| 11 | workforce | workforce | HR and supervisor | Laptop (phone inset) | Attendance by gang, guest worker IDs, wage sheet, a wage slip, Dubai WPS | Site chips, slip language, approve, create WPS file |
| 12 | accounts | accounts | Accounts and owner | Laptop | Bills and receipts, money owed by age, project cost by package and type, cash flow, client view preview | Package or cost type, contract type preview, ageing bar |
| 13 | automations | automations | Owner and PM | Laptop | Rules, a rule in four parts, run log, WhatsApp previews | Switches, open a rule, template chips, language |
| 14 | quality | quality | QA/QC and safety | Site tablet (rugged) | Hold point checklist, pour register, safety, drawings and RFIs, snags | Tick checks, revision chip, snag pins |
| 15 | ask | ask | Owner (add-on) | Laptop | The chat with four chips, what it looked up, the Confirm card | Chips, Confirm |
| 16 | client-portal | none (phone) | Client | Phone | Faisal K.'s portal: progress, live view, money, where it went, an approval | Tabs, approve with OTP, ₹ or AED, language |

### 3.1 Today (`today`)

- **Role:** owner. **Frame:** laptop.
- **Shows:** "Good morning, Anil" with Wed 28 Oct 2026, 11:40 am; the company switch (India · Dubai · Group). **Project cards:** P-101 54% · 4 days behind · budget used 54.0% · to collect ₹12,27,200 (due Fri) · lights amber, green, amber; P-102 41% · 6 days behind · 41.3% · ₹38,98,600 (Sat 21 Nov) · amber, amber, green; P-103 92% · on time · 91.4% · ₹6,39,880 · handover Sat 14 Nov · all green; P-104 34% · 2 days ahead · 31.6% · AED 123,480 (Mon 9 Nov) · all green; a strip "Starting soon: P-105 Mon 16 Nov · P-106 Wed 2 Dec". **Money cards:** received in October ₹67,87,920 · still to receive ₹63,40,180 (age bar; ₹5,74,500 past 30 days) · to pay this week ₹15,04,075 · cash and bank ₹48,62,310 with an 8-week line that dips to ₹24,95,135 in week 3. **Labour on site:** 79 (24 · 46 · 9) and Dubai 18. **Alerts (6)** and **Approvals (7)** as section 2.4. **Today's follow-ups:** 18, 5 done, tabs Leads 9 · Clients 3 · Suppliers and subs 3 · Site 3, with the six rows of section 2.4, each with Call, WhatsApp or Done.
- **Interactions:** (1) company chips: India shows rupees; Dubai shows P-104 in AED with the WPS card; Group shows both, never adding rupees and dirhams together. (2) Follow-up tabs and a Done tick (13 left becomes 12). (3) Approve CO-03 in the approvals list: a sheet shows the change, then "Sent to Faisal K. for approval" (it feeds screen 16). (4) Click a project card to open its schedule (screen 4).

### 3.2 Leads and sales (`leads`)

- **Role:** sales executive (Haris C.) or owner. **Frame:** desktop browser.
- **Shows:** the pipeline board with counts and values (New 6 ₹3,28,00,000 · Contacted 5 ₹2,74,50,000 · Site visit 4 ₹3,06,40,000 · Requirement taken 3 ₹2,12,80,000 · Estimate sent 4 ₹2,86,20,000 · Negotiation 2 ₹1,29,52,440; open ₹15,37,42,440). Cards show name and initial, place, sq ft, source icon, owner's initials and days in stage; the newest New card: "Nihal R., Kunnamangalam, 1,900 sq ft house, Meta ad, 11:12 am". Source chips with October counts (Meta 16 · WhatsApp 10 · Website 9 · Referral 6 · Google 4 · Walk-in 2). The lead drawer for **Sameer T.**: plot pin, requirement sheet, the timeline of section 2.10, consent ticks (WhatsApp yes, calls yes, marketing no), the quick-estimate box. A footer: won 2 · lost 7 (price 3, another builder 2, plot or loan 2).
- **Interactions:** (1) drag Sameer T.'s card to Won: a Confirm sheet "Create project P-107 from EST-2026-031 v2?" → "P-107 created: budget and payment plan copied". (2) Source chips filter the board. (3) Quick-estimate finish chips (standard, standard plus, premium, luxury) change the figure (₹64,12,500 to ₹1,08,30,000). (4) Open the timeline and tap "WhatsApp" to see the AR-04 follow-up text.

### 3.3 Estimate and BOQ (`estimate`)

- **Role:** QS and estimator (Sreeja V.). **Frame:** laptop.
- **Shows:** EST-2026-031 v2, Sameer T., Feroke, 2,850 sq ft. Left: the 14 packages with price and ₹ a sq ft (section 2.10), one opened to its items (frame and slabs: RCC M25 58.4 m³ × ₹8,745 = ₹5,10,708; steel; shuttering). Right: **margin panel** (direct ₹63,40,000 · overhead 6% ₹3,80,400 · profit 10% ₹6,72,040 · price ₹73,92,440 · margin 14.2% · floor 12%), **versions** (v1 ₹76,48,960 · v2 ₹73,92,440 · difference −₹2,56,520 with the two lines that changed), **payment plan** (11 stages from the estimate; advance ₹7,39,244), **approval** (prepared by Sreeja V., approved by Anil K. above ₹50 lakh). A drawer: the rate analysis of section 2.10.
- **Interactions:** (1) "Internal view" or "Client view" switch: the client view hides rates, overhead and profit and shows package totals only (ES-09). (2) Profit slider: at 7% the margin reads 11.8% and an amber box says "Below your 12% floor". (3) v1 or v2 chips highlight what changed. (4) Click a rate to open its analysis.

### 3.4 Project and schedule (`schedule`)

- **Role:** PM (Deepa R.). **Frame:** laptop.
- **Shows:** P-101's Gantt, Feb 2026 to Mar 2027, rows of section 2.6, baseline bars in grey under the actual bars, the critical path in red (the kit's `Gantt`), a red "today" line at 28 Oct, and **payment diamonds** on milestones (paid ones filled, the brickwork one marked "Billed, due Fri", plastering "Wed 18 Nov, ₹8,32,000 + GST"). A header: 54.3% done · 4 days behind · forecast finish Wed 31 Mar 2027 holds: 10 days of float left in the finishing. **Health lights:** schedule amber, cost green (forecast margin 14.1% against 15.0%), cash amber. **Delay log:** rain 2 days, fewer masons 2 days. **Look-ahead, next 2 weeks:** FF plaster (6 masons, 9 helpers, cement 180 bags), conduits in bedroom 4 and bath 3 (3 electricians), loft slab steel and pour Fri 30 Oct.
- **Interactions:** (1) Baseline on or off. (2) Drag the "Roof waterproofing" bar 4 days later: the pergola (CO-01) and painting move, and a note says "Handover still Wed 31 Mar: 6 days of float left". (3) Click a payment diamond for its stage, amount and status. (4) Chip "Critical path only".

### 3.5 Team boards (`boards`)

- **Role:** team lead or PM. **Frame:** desktop browser.
- **Shows:** P-101's boards as tabs with open cards: **Civil 14** · **MEP 11** · **Finishing 6** · **Procurement 5** · **Design 3** (39 in all), and a view switch (Kanban · List · Calendar · Gantt). **Civil:** To do 5 · In progress 4 · Waiting inspection 1 ("Loft slab steel, store room: check before pour Fri 30 Oct") · Ready for next team 1 ("FF bedroom 4 and bath 3: block walls done", 3 photos with time, GPS and initials) · Done this week 3 (one, "GF plaster finished", has **Show to client: on**, approved by Deepa R. Mon 26 Oct). **MEP columns:** Conduits 4 · First fix 3 · Testing 2 · Second fix 2 · Commissioning 0. A **linked card** on Civil: "FF plaster, bedroom 4 and bath 3" waits for MEP's "FF conduits, bedroom 4 and bath 3" (a chain icon and "Do not start before conduits"). A **recurring card:** "Curing: sunshade slab, day 4 of 7". A **blocked card** on Design: "Bedroom floor tile colour: waiting for the client since Wed 21 Oct (7 days)", with its follow-up.
- **Interactions:** (1) Tap "Ready for MEP" on the hand-off card: it flies to the MEP tab's Conduits column (MEP 12, Civil 13) and a toast says "Ajmal T. told, with 3 photos" (AR-22). (2) Drag a card between columns. (3) Try to drag the linked plaster card to In progress: an amber box says "Conduits are not done yet". (4) The "Show to client" switch on a done card (it shows "Waits for PM approval").

### 3.6 Daily site report (`site-report`)

- **Role:** site engineer (Jithin P.). **Frame:** site tablet (rugged), landscape, simple mode (56 px buttons).
- **Shows:** "P-101 · Wed 28 Oct · report in progress", language chips (English · മലയാളം · हिन्दी), an amber banner **"Offline: 7 photos waiting. They will send when the network is back."** Cards in the Procore-style order: **Weather** cloudy 29°C (typed 8:00 am), "rain likely after 3 pm" · **Labour** 24 from attendance (masons 6, helpers 11, carpenters 2, electricians 3, plumbers 2) · **Work done** FF internal plaster, bedroom 2: 46 of 86 m²; GF conduit chasing, kitchen and utility: 38 m; FF door frames: 2 of 6; curing sunshade, day 4 of 7 · **Materials** in: cement 150 bags (GRN-0612, 10:05 am); used: cement 38 bags · **Machines** mixer 3.5 h · **Hindrances** none today (yesterday: rain 2:30 to 4:10 pm stopped outside plaster) · **Visitors** Hamza K. (client's father), 10:30 am · **Photos** 12, each stamped with time, GPS and "JP". A big "Send for approval" button, greyed until 5:00 pm.
- **Interactions:** (1) − and + steppers on quantities (plaster m² moves the "% done" bar for bedroom 2). (2) "Add photo" adds a stamped tile (sample image) to the waiting count. (3) An offline or online toggle: going online runs the sync bar to "All sent 11:41 am". (4) Language chips switch the labels (Malayalam and Hindi labels marked "translation to be checked" until a native speaker signs them off).

### 3.7 Site cameras (`cameras`)

- **Role:** owner and PM (the client's view is in screen 16). **Frame:** laptop.
- **Shows:** the camera wall of section 2.15 (7 tiles, 6 live dots, "P-102 Gate: offline since 10:52, site in-charge told 11:07"). The big player (the kit's `CameraFeed` illustration, "Sample" label): P-101 "Front, east face", **Live**, a muted-speaker icon with "Audio always off", a line over the video "Viewed by Anil K. · 11:40", "Stops after 5 minutes without a touch". **Time-lapse tab:** "2 Feb to today · 269 days · 0:11", a scrubber with marks at foundation, GF slab, FF slab and brickwork. **Privacy panel:** client can see (live, time-lapse only, off), client hours 8 am to 6 pm, 2 privacy masks (neighbour's window, the road), audio off (locked), recordings stay on the site's recorder. **Viewing log** (section 2.15).
- **Interactions:** (1) Pick a camera tile. (2) Live or Time-lapse chips; play the 11-second film. (3) Drag the scrubber, or the before-and-after slider (Sat 1 Aug against today). (4) The "Client can see" switch (on the Gate camera it explains "People are close to this camera").

### 3.8 Procurement and stock (`procurement`)

- **Role:** purchase officer (Muneer K.). **Frame:** laptop.
- **Shows:** tabs Requests · Comparison · POs · Deliveries (GRN) · Stock · Material check. **Comparison** open on MR-0418 (section 2.11): three supplier columns, landed rate a tonne, credit days, days to deliver, rating, the pick (C) with its reason, and a budget line "BOQ steel left 48.2 t; this request 12.6 t". **PO-2026-1187** ₹8,11,440 + GST "Waiting for Anil K.". **Deliveries:** GRN-0612 (150 of 150 bags, slip photo, e-way bill number, three-way match tick) and GRN-0609 (0.6 m³ short, supplier told). **Stock:** P-101 store (section 2.11). **Material check:** the cement row in amber (need 1,768, issued 1,842, 4.2% against 3%, 21 bags, ₹8,295), steel and sand in green.
- **Interactions:** (1) Tabs. (2) Pick another supplier column: the reason box asks for a note. (3) "Send PO on WhatsApp" (after approval in the sample) shows the AR-32 toast. (4) Open the cement row to see its weekly trend.

### 3.9 Subcontractors (`subcontractors`)

- **Role:** QS (Sreeja V.); the payment is approved by the owner. **Frame:** laptop.
- **Shows:** the list of 9 subcontractors (trade, projects, open work orders, billed to date, retention held, rating, papers) with Rasheed M.'s insurance row in amber ("ends Tue 3 Nov; payments hold that day"). Open: **RA-05, Rasheed M., WO-0207, 1 to 27 Oct** with the measurement table of section 2.7 (each measurement with the engineer's photo and the QS's tick), and the bill: gross ₹2,36,480 · retention 5% −₹11,824 · advance recovery 20% −₹47,296 · TDS 1% −₹2,365 · back-charge −₹4,500 (2 photos) · **net ₹1,70,495**; side cards for the advance (₹1,67,944 of ₹2,00,000 recovered) and retention (₹41,986 held, released after the defect period).
- **Interactions:** (1) Change "This bill" block work from 64.8 to 60.0 m³: every deduction and the net work out again. (2) Switch a deduction off to see its effect (the back-charge needs a reason to remove). (3) "Approve and send payment advice" shows the AR-38 WhatsApp with each deduction listed. (4) Tabs: Work orders · RA bills · Retention · Papers.

### 3.10 Equipment and fleet (`equipment`)

- **Role:** fleet manager (Rafeeq O.). **Frame:** laptop.
- **Shows:** the 14 machines in a list grouped by site (with owned or hired chips), each with today's hours, status (working, idle, breakdown) and next service. Open: **EQ-01 backhoe loader**, at P-102: October 118 h working, 22 h idle, 6 h breakdown; a fuel chart in litres an hour with Mon 26 Oct's 9.6 bar in amber against a normal line at 7.5; service at 2,500 h (2,463 now); charge-out P-102 ₹1,39,200 and P-101 ₹31,900. Cards: generator 12 h overdue for service · papers (tipper insurance Mon 9 Nov; pickup pollution certificate ended Sun 25 Oct, blocked) · hire bills (pump: 46 h billed, 41.5 h logged, ₹9,900 in question) · tomorrow's booking (pump at P-102, 7:00 am).
- **Interactions:** (1) Owned · Hired · All chips. (2) Open a machine. (3) "Move to site" on the plate compactor (P-101 to P-105, with a gate pass). (4) Hover the fuel chart for each day's litres and hours.

### 3.11 Workforce, attendance and payroll (`workforce`)

- **Role:** HR and payroll (Sanjay B.). **Frame:** laptop, with a worker's phone as an inset showing the wage slip.
- **Shows:** site chips (All India 79 of 92 · P-101 24 · P-102 46 · P-103 9 · Dubai 18 of 20). P-102 open: the gangs of section 2.13, each with present against roster, the group photo thumbnail (staff only, never on the client's side), the GPS pin "inside site" and 7:58 am. **Guest workers:** 41, Athidhi ID on file 37, 4 to register (a list with "Help register" tasks). **Languages:** a bar (Malayalam 51, Hindi 19, Bengali 11, Assamese 6, Odia 3, Tamil 2). **This week's wage sheet** (26 to 31 Oct, estimate ₹2,78,400, paid Sat 31 Oct). The phone inset: **Rakesh M.'s wage slip in Hindi** (section 2.13). **Dubai card:** WPS October, 20 workers, AED 46,850, due Sun 1 Nov, file checked 20 of 20, 3 visas ending in 60 days, midday break "Off season".
- **Interactions:** (1) Site chips. (2) Slip language chips (English, हिन्दी, বাংলা, অসমীয়া, ଓଡ଼ିଆ, தமிழ், മലയാളം; every script, Hindi included, marked "translation to be checked" until a native speaker signs it off). (3) "Approve wage sheet" (available Saturday; in the demo it shows what will happen). (4) "Create WPS file" shows the checks passing and a file name.

### 3.12 Accounts and billing (`accounts`)

- **Role:** accounts (Lakshmi P.) and owner. **Frame:** laptop.
- **Shows:** tabs Bills · Receipts · Payables · Project cost · Cash flow · Tax. **Bills** open on P-101's brickwork stage bill: ₹10,40,000 + GST ₹1,87,200 = ₹12,27,200, due Fri 30 Oct, UPI QR and bank details, "Reminder sent Tue 27 Oct (AR-13)". **Money owed by age** (section 2.5). **Project cost, P-101:** the table of section 2.6 (budget and actual by package; committed ₹11,82,000 and forecast final ₹92,04,800 as totals), frame and slabs in amber, with a switch to **by cost type**. **Cash flow:** the 8-week bars and closing line, week 3 marked lowest. **Client view preview:** chips "Lump sum (this contract)" · "Cost plus" show what Faisal K. would see under each (features.md §8.4): lump sum shows value of work done by package; cost plus would show the real spend by cost type and a fee line. A tax card: TDS deducted by clients ₹5,17,800 (6 of 7 matched), GST TDS: none (no government client in the sample).
- **Interactions:** (1) By package or by cost type. (2) Contract type preview chips. (3) Click an age band to list its bills. (4) Hover a cash-flow week for its ins and outs.

### 3.13 Automations and WhatsApp (`automations`)

- **Role:** owner and PM. **Frame:** laptop, with a phone-shaped WhatsApp preview inside the page.
- **Shows:** the rules list grouped as features.md §6.1 (Sales, Clients, Money, Staff and site, Procurement, Subcontractors, Equipment, Workforce, Developers), each with an on or off switch, runs today and last run (section 2.16; 43 on, 41 runs today). Open: **AR-06 weekly progress** in four parts (When · If · Send · At) with its guards (consent, quiet hours, a weekly limit, stop on reply, PM approval), the template tagged "utility", and its run log (last 4 Saturdays: 4 sent, 4 read, 1 reply). The preview: Faisal K.'s draft (section 2.16) with 3 photo tiles and "Waiting for Deepa R.". A week strip: 214 sent · 209 delivered · 171 read · 38 replies · 5 failed.
- **Interactions:** (1) Switch a rule on or off (AR-43 on shows "Starts tomorrow at 10:00 am"). (2) Open another rule. (3) Template chips (AR-06, AR-13, AR-45, AR-34) change the preview. (4) Language chips on the preview (English, Malayalam, Hindi; Arabic (add-on)).

### 3.14 Quality, safety and drawings (`quality`)

- **Role:** QA/QC engineer (Gopika N.) and safety officer at P-102. **Frame:** site tablet (rugged).
- **Shows:** tabs Quality · Safety · Drawings and RFIs · Snags. **Quality:** IN-0331 (section 2.14) with 18 checks, 2 open in red with photos and grid tags, and a banner **"Hold point: the pour Thu 7:00 am waits for this check"**; the pour register (last pour, cubes, 28-day test tomorrow). **Safety:** today's toolbox talk (41 of 46), NM-0019 closed with before and after photos, PTW-0088 valid until 1:00 pm. **Drawings:** STR-204 Rev C (current) with Rev B struck through, RFI-014 open with a pin on the drawing, RFI-013 answered. **Snags:** P-103's plan with 14 pins (9 green, 5 red).
- **Interactions:** (1) Tick the 2 open checks (with a photo each): the banner turns green, "Hold point cleared · consultant told (AR-24) · pour can go ahead". (2) Revision chips Rev B and Rev C show what changed. (3) Tap a snag pin for its photo, owner and due date. (4) "Turn into RFI" on an open check.

### 3.15 Ask Lintora, the AI assistant (`ask`, add-on)

- **Role:** owner. **Frame:** laptop. An "Add-on" tag sits by the title.
- **Shows:** a chat with four chips (section 2.17). Each answer has a short table, a **"What I looked up"** line (the report and filters, each a link) and action buttons. The fourth answer ends in a **Confirm card**: "Send this draft to Deepa R. to approve" with the draft text and 3 photos. A footer line: "Answers come from your own records and only what your role can see. It never approves bills, moves money or messages a client by itself."
- **Interactions:** (1) The four chips. (2) Confirm on the fourth answer → "Sent to Deepa R. for approval". (3) Click a "What I looked up" link to jump to that screen (for example screen 12's frame and slabs row).

### 3.16 Client portal (`client-portal`)

- **Role:** client (Faisal K., in Dubai). **Frame:** phone.
- **Shows:** a header "Your home at Chevayur" with "10:10 am your time · 11:40 am at the site". Tabs: **Home** (54% done ring; "Now: plastering and wiring"; "Next: plastering complete, Wed 18 Nov"; "4 days behind: rain 2 days, fewer masons 2 days. We plan to catch up by flooring."; a card "Choose your bedroom floor tile colour by Mon 2 Nov"; the timeline: Mon 26 Oct "Ground floor plaster finished" with 3 photos · Mon 19 Oct "All brickwork done" · Sat 10 Oct "Wiring pipes started on the ground floor" · Sat 1 Aug "First floor roof slab cast") · **Live** (Front, east face, the `CameraFeed` illustration with LIVE and "Sample", audio off, "You are watching as Faisal K."; Terrace; time-lapse 0:11; viewing hours 8 am to 6 pm site time) · **Money** (contract ₹1,04,00,000 · approved changes ₹3,10,000 · total ₹1,07,10,000 · billed ₹60,32,000 · paid ₹49,92,000 · **due ₹12,27,200 with GST by Fri 30 Oct** · Pay button; **Where your money went:** "You have paid ₹49,92,000. Work done so far is worth ₹58,16,000", then the package bars of section 2.6, and the one-line note on the advance) · **Approvals (1)** (CO-03 glass stair railing, +₹1,48,000, +4 days, a drawing and a sample photo, "Approve" or "Ask a question") · **Documents** (agreement, building permit, released drawings, 4 receipts).
- **Interactions:** (1) Tabs. (2) Approve CO-03 with a 6-digit OTP: the money card's total becomes ₹1,08,58,000 and the timeline gets "You approved CO-03". (3) A ₹ or AED chip: AED figures at the company's sample rate of ₹26.00 for AED 1 (labelled "for reference only, set by Sample Builders"): paid AED 192,000 (changed 11 Oct 2026 at build: ₹24.00 sat about 9% under FBIL's ₹26.3477 of 8 Oct 2026, plan.md §9 fix 2). (4) English or മലയാളം.

---

## 4. The tour (about 75 seconds, 16 scenes, 1280 by 720, deterministic)

One working day across the company, from the owner's morning screen to the client's phone in Dubai. Times sit on a 125 BPM grid (a beat every 0.48 s, as Odanta's tour), 157 beats = **75.36 s**; the real cut is set to the recorded voice at build. The caption lines are the captions now and the voice-over script later (at about 2.9 words a second each line fits its scene, with room to breathe). "Sample data" sits on every product frame; no prices of ours appear anywhere. The stage would be `/dev/proposal-tour?kit=construction` with `window.__tourSeek(ms)` and `window.__tourDuration`, as the pets kit has. The lead adds the voice and music on the Mac.

| # | Start (s) | Scene | What the camera does | Caption |
|---|---|---|---|---|
| 1 | 0.00 | Title card | Still; the tile scales in, the two posts rise, the beam drops onto them, then "lintora" and the descriptor fade in (brand.md §2.3) | Meet Lintora: one system for your whole construction company. |
| 2 | 3.84 | Today | Wide on the bento, then eases onto the project cards, the money cards and the alerts strip | Every site, every team and every bill, on one screen. |
| 3 | 9.12 | Leads to estimate | Holds on the pipeline; Sameer T.'s card lifts; cut to the estimate as the margin panel counts up to 14.2% | An enquiry from an ad becomes a site visit, a BOQ and a quote. |
| 4 | 14.40 | Schedule | Slow pan along the Gantt to the red today line; a ring on the brickwork payment diamond | Win the job, and the estimate becomes the budget and schedule. |
| 5 | 18.72 | Team boards | Zooms on the "Ready for MEP" card; follows it as it flies to the MEP tab; the toast | Each team has its own board. Civil hands work to MEP in one tap. |
| 6 | 24.00 | Daily site report (tablet) | The tablet slides in; zooms on the offline banner, then the sync bar fills to "All sent" | Site engineers file the daily report on a tablet, even offline. |
| 7 | 28.80 | Site cameras | Zooms into the live player ("Audio always off"), then the time-lapse plays 2 Feb to today with milestone marks | Watch the site live from its own cameras, or nine months in seconds. |
| 8 | 34.08 | Procurement and stock | Rings each supplier column in turn, lands on the pick; then the cement row turns amber | Compare quotes, send the order, and catch cement waste early. |
| 9 | 38.88 | Subcontractors | Zooms on RA-05's deductions as they stack and the net counts to ₹1,70,495 | Subcontractor bills work out retention, advance and TDS for you. |
| 10 | 43.20 | Equipment | Eases onto the backhoe's fuel chart; the 9.6 bar rings amber | Every machine: where it is, its hours and its fuel. |
| 11 | 47.04 | Workforce and payroll | Gang rows fill with ticks; the phone inset shows the Hindi wage slip | Attendance by gang, and wage slips in each worker's own language. |
| 12 | 51.84 | Accounts | Zooms on frame and slabs in amber, then the cash line dips at week 3 | See cost by package, money owed and cash for eight weeks. |
| 13 | 56.64 | Automations | Rings When, If, Send, At in turn; the WhatsApp preview slides up | Automations send WhatsApp updates to clients, staff and suppliers. |
| 14 | 61.44 | Ask Lintora | The question types in; the answer and "What I looked up" land; a cursor taps Confirm | Ask a question in plain words. It acts only when you confirm. |
| 15 | 66.72 | Client portal (phone) | Big words left ("Progress." "Live." "Payments."), the phone right: Home, Live, then Money with "Where your money went"; CO-03 approved | Clients see progress, live work, payments and where the money went. |
| 16 | 71.52 | End card | Still; the white lockup on night, then the line | Built for your company, by Marketlube. |

**Scene lengths (beats):** 8 · 11 · 11 · 9 · 11 · 10 · 11 · 10 · 9 · 8 · 10 · 10 · 10 · 11 · 10 · 8. Quality, safety and drawings is in the viewer and the print sheets, not the tour; its hold point shows in scene 2's alert strip. A shorter cut (14 scenes, about 67 s) drops scenes 10 and 12.

---

## 5. Open points for the lead

1. **Name and mark.** Lintora is provisional (brand.md §1); if it changes, `brand.ts` and brand.md §2.4 carry the switch, and this file's text follows. The kit's `TopBar` default user is a full name ("Arjun Menon"); the screens pass the sample people as a first name and an initial (Anil K., Deepa R.), as section 2 does.
2. **Native speakers** must check every Malayalam, Hindi, Bengali, Assamese, Odia, Tamil, Urdu, Nepali, Tagalog and Arabic string before the viewer shows it; until then those chips show "translation to be checked".
3. **The GST rate** on the villa's bills is the sample company's setting (18%), not a claim about single-house works contracts (rules-india.md §1.1 [verify]).
4. **The ₹26.00 for AED 1** on the portal is a sample setting, labelled so; it is not a market rate (₹24.00 until 11 Oct 2026, changed at build).
5. **A follow-up research run** (new search budget) should open: Procore, Autodesk Forma Build, Fieldwire and Buildertrend help pages on field and portal design; the W3C, Apple and Material target size and contrast pages; a source on Gulf site worker languages; and Linear's own pages, before section 1 is quoted on the site.
6. **Saudi sites:** a client's live view needs a legal check first (features.md §7.4); the sample has no Saudi project.
7. **Site screen sizes.** The site tablet screens (6 and 14) ask for 56 px buttons and 64 px rows in simple mode, larger than the kit's desk defaults (rows 44, dense 36), and for a "Bright light" switch (section 1.3). Both are additions to the kit, not in it today.

---

## 6. Sources

**This run's attempts (11 Oct 2026):** WebSearch, three queries, all "budget used up" (shared limit of 200 calls per turn); WebFetch https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html failed, "getaddrinfo ENOTFOUND www.w3.org".

**Outside sources reused** (each read 11 Oct 2026 as search result text by this folder's features, SEO or rules stage, unless a different date is given; this file did not re-read them):

- **U1** Procore's tool groups: Software Finder, "Procore", https://pm.softwarefinder.com/?p=605 ; G2, "Procore Features", https://g2.com/products/procore/features ; Carahsoft, "Procore Federal Feature Guide", https://static.carahsoft.com/concrete/files/7017/8118/9958/Procore_Federal_Feature_Guide.pdf [search extract]
- **U2** Procore daily log fields: TrustRadius, Procore review, https://trustradius.com/reviews/procore-2019-03-15-09-18-36 [search extract, user review]
- **U3** Procore Helix: SMACNA, "Meet Procore Helix: AI that builds with you", https://www.smacna.org/news/products-and-services-updates/article/2026/04/17/meet-procore-helix--ai-that-builds-with-you [search extract]
- **U4** Autodesk's rename: Autodesk, "Bringing Autodesk Construction Cloud into Autodesk Forma", https://www.autodesk.com/blogs/construction/autodesk-construction-cloud-is-now-forma/ [search extract]
- **U5** Forma Build workflows: Autodesk, "Project Management Workflows in Forma Build", https://www.autodesk.com/blogs/construction/project-management-workflows-in-forma-build/ ; ONES, "Autodesk Build for construction PM", https://ones.com/blog/autodesk-build-for-construction-pm-features-workflow-setup-guide/ [search extract]
- **U6** Fieldwire: ProjectManager, "What Is Fieldwire?", https://www.projectmanager.com/blog/what-is-fieldwire ; project-management.com, "Fieldwire review", https://project-management.com/fieldwire-review/ ; GetApp, "Fieldwire", https://www.getapp.com/construction-software/a/fieldwire/ [search extract]
- **U7** Buildertrend: SoftwareConnect, "Buildertrend", https://softwareconnect.com/home-builder/buildertrend/ ; Buildertrend, "Construction Client Portal", https://badge.buildertrend.com/communication/construction-client-portal/ [search extract]
- **U8** Kyro: Capterra India, "Kyro", https://www.capterra.in/software/1061076/kyro ; TrustRadius, "Kyro features", https://www.trustradius.com/products/kyro/features [search extract]
- **U9** Powerplay: Peak XV Surge, "Powerplay", https://surge.peakxv.com/startups/powerplay ; Powerplay, case study "Powerplay helped us stick to our 90 day home construction commitment", https://www.getpowerplay.in/resources/case-studies/powerplay-helped-us-stick-to-our-90-day-home-construction-commitment/ [search extract]
- **U10** Brick & Bolt: App Store, "Brick&Bolt Customer", https://apps.apple.com/app/id1617259254 ; Brick & Bolt, remote project monitoring post, https://answers.bricknbolt.com/task/blog/home-construction-companies-india-remote-project-monitoring [search extract]
- **U11** Webcam feeds for buyers: Housing.com, "Site visits: can developers bar home buyers from checking construction progress?", https://housing.com/news/site-visits-can-developers-bar-home-buyers-from-checking-construction-progress/ [search extract]
- **U12** CCTV pushback: PropNewsTime, "Ahmedabad's construction site CCTV mandate faces resistance over privacy issues", https://propnewstime.com/latestnewsstories/MTE0NTg=/ahmedabad-s-construction-site-cctv-mandate-faces-resistance-over-privacy-issues [search extract]
- **U13** Camera services: OxBlue, "Job site management with Procore", https://www.oxblue.com/blog/job-site-management-procore ; GlobeNewswire, "EarthCam Unveils Next-Generation Procore Integration", https://www.globenewswire.com/fr/news-release/2020/10/27/2115268/0/en/EarthCam-Unveils-Next-Generation-Procore-Integration.html ; Wikipedia, "Evercam", https://en.wikipedia.org/wiki/Evercam [search extract]
- **U14** Streams in browsers: SmartRTSP, "RTSP to WebRTC", https://www.smartrtsp.com/guides/rtsp-to-webrtc ; bluenviron, "MediaMTX" (GitHub), https://github.com/bluenviron/mediamtx ; ThingsBoard, "Build a public stream URL", https://thingsboard.io/docs/reference/widgets/video/deploy/ [search extract]
- **U15** Kerala guest workers: Gulf Times, "Kerala has 2.5mn migrant labourers: study", https://www.gulf-times.com/story/342276/kerala-has-25mn-migrant-labourers-study [search extract; 2013 figures, contested]
- **U16** Kerala Kaumudi, editorial "Construction sector in crisis", https://keralakaumudi.com/en/en/editorial/editorial/construction-sector-in-crisis-1747872 [search extract]
- **U17** Athidhi: HR Katha, "Kerala launches Athidhi portal to register migrant workers", https://www.hrkatha.com/news/kerala-launches-athidhi-portal-to-register-migrant-workers/ ; Onmanorama, 4 Sep 2024, "Registration of migrant workers: Kerala govt to launch unified portal, mobile app", https://onmanorama.com/news/kerala/2024/09/04/migrant-workers-registration-mandatory-in-kerala-govt-to-launch-unified-portal-mobile-app.html [search extract]
- **U18** Midday breaks: Morgan Lewis, "The GCC midday sun rule: what employers need to know across the Gulf" (Jun 2026), https://www.morganlewis.com/blogs/shiftingsandsoflaborlaw/2026/06/the-gcc-midday-sun-rule-what-employers-need-to-know-across-the-gulf ; Clyde & Co, "Understanding the GCC midday work ban" (Jun 2026), https://www.clydeco.com/en/insights/2026/06/understanding-the-gcc-midday-work-ban [search extract]
- **U19** UAE WPS from 1 Jun 2026: Deloitte Middle East, "UAE introduces a new rule for WPS effective 1 June 2026", https://www.deloitte.com/middle-east/en/services/tax/perspectives/uae-introduces-a-new-rule-for-wps-effective-1-june-2026.html ; EY, "UAE introduces enhanced Wage Protection System, effective 1 June 2026", https://www.ey.com/en_gl/technical/tax-alerts/uae-introduces-enhanced-wage-protection-system-effective-1-june-2026 [search extract]
- **U20** WhatsApp charges: Meta, "Pricing on the WhatsApp Business Platform", https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing [primary, read 9 and 10 Oct 2026 by the AI agents research]; Free Press Journal, 30 Sep 2026, "How much does India have to pay for WhatsApp messages from October 1", https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 [secondary, same dates]
- **Tax and labour facts printed in the sample** (their sources are in those files): GST on works contracts and the e-way bill limit, rules-india.md §1.1 and §1.7 (CBIC, "E-way bill rules", https://cbic-gst.gov.in/ewaybill-rules.html; GST Council FAQ, https://gstcouncil.gov.in/sites/default/files/2025-09/faq.pdf); TDS on contractors, rules-india.md §2.1 (Income Tax Department, "Section 393", https://incometaxindia.gov.in/w/section-393-5); overtime and weekly pay day, rules-india.md §3.2 (Ministry of Labour and Employment, "Additional FAQs on Labour Codes (As on 16.03.2026)", https://labour.gov.in/static/uploads/2026/03/a4ccf4c6d97c4f1f36a6d83f8c64213d.pdf, and "Compliance Handbook for Employers Under the Four Labour Codes", https://labour.gov.in/static/uploads/2026/02/83978455025732b99b0165def80ab171.pdf); UAE VAT 5%, rules-gcc.md §1.1 (UAE Ministry of Finance, VAT page, https://mof.gov.ae/vat); retention VAT timing, rules-gcc.md §1.1 (BDO UAE, "VAT update: changes to the real estate guide", https://ae-www.bdo.global/en-gb/news/news/vat-update-changes-to-the-real-estate-guide). All [search extract] or [primary, extract] as marked there.

**In the repo:**

- **U21** `docs/research/design-direction.md` §0 and §1.2: Linear's surface ladder, 8% hairline, radii and easing, read from linear.app's production CSS on 28 Sep 2026; the "mid-range Android on 4G" baseline.
- **U22** `docs/MOBILE-DESIGN-PLAN.md` §3.4: 44 px controls, 48 px rows, the WCAG 2.5.8 inline exception.
- This folder's `features.md` (§3, §5, §7, §8, §11, §12, §14), `rules-india.md`, `rules-gcc.md`, `seo.md`, `name.md`; Tailora's `screens.md` and `brand.md` §3; Odanta's `screens.md` §9.

**General knowledge, to verify before printing:** WCAG 2.2 target sizes (24 × 24 CSS px AA, 44 × 44 AAA) and contrast ratios (4.5:1, 7:1); Apple's 44 pt and Material's 48 dp targets; gloves and touch screens; Linear's command menu and keyboard-first habits; Tamil workers on Kerala sites; Gulf site workers' languages.
