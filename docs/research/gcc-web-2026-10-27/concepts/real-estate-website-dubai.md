# Concept w02: Lintel, a boutique real estate brokerage in Dubai

Write-up slug: `real-estate-website-dubai`. Demo folder: `public/demos/real-estate-website-dubai/`. Live URL: `/projects/real-estate-website-dubai/live`.
Concept build by Marketlube. Lintel is a fictional brand: its people, prices and details are made up for this demo.

## 1. Brand

- **Brand:** Lintel (in full, "Lintel Real Estate")
- **Arabic name:** لينتل للعقارات (Lintel lil-ʿaqārāt, "Lintel Real Estate"). Dubai brokerages usually register an English name with a transliterated Arabic trade name, so the Arabic follows that pattern. The lockup shows "لينتل" only.
- **Why the name:** a lintel is the beam over a doorway, the piece that holds a house's front door up. It reads like a house, not a family, and it gives the mark its shape.
- **Tagline:** The numbers left in.
- **Hero line (H1):** Dubai homes, with the numbers left in.

### Name check (28 Oct 2026)

| Candidate | Searches | Verdict |
| --- | --- | --- |
| Ardmoor | "Ardmoor" property Dubai OR UAE; "Ardmoor" real estate OR properties OR brokerage | Rejected. One letter from Ardmore Properties (UK company register) and the many Ardmore brokerages and streets in North America; too easy to confuse. |
| Wrenhall | "Wrenhall" real estate; "Wrenhall" Dubai OR UAE OR Saudi OR Qatar OR Kerala; site search on propertyfinder.ae, bayut.com, dubailand.gov.ae, dubizzle.com | Not used. No business found, but it echoes Wren Hall and Wrenshall (English and US place names) and sits close in sound to Lannhill Real Estate, a real Dubai brokerage that surfaced in a related search. |
| **Lintel** | see below | **Chosen.** No brokerage, developer, contractor, school, rental firm or other business of this name found in any GCC country or Kerala, and no famous global brand. |

Searches that cleared Lintel:

1. `"Lintel" real estate Dubai`: no firm or project of that name. Nearest was Linden Residences, a project in International City, a different word.
2. `"Lintel Real Estate" OR "Lintel Properties" OR "Lintel Property"`: no business. UK register hits for Linden, Linton and Linc, all different words.
3. `"Lintel" company UAE OR Dubai OR Saudi OR Qatar OR Oman OR Kuwait OR Bahrain`: no company. Results are the building product (steel lintels). One unrelated hit outside the GCC: Lintel Investments, a retailer in Malé, Maldives (not real estate, not GCC, not Kerala).
4. `"Lintel LLC" OR "Lintel FZE" OR "Lintel FZCO" OR "Lintel Trading"` (UAE company forms): none. Only the Maldives retailer and a Chinese display maker.
5. `Lintel real estate broker agency`, restricted to propertyfinder.ae, bayut.com, dubailand.gov.ae and dubizzle.com (the portals and DLD): no agency listed.
6. `lintel.ae OR lintelproperty.com OR lintelrealestate.com` (likely domains): no business site; only dictionary and construction pages.
7. `"لينتل" عقارات` (Arabic): no company.
8. `"Lintel" Kerala OR Calicut OR Kochi builders OR realty OR interiors`: no firm of that name.

Also checked against the existing concept brands (Leyl, Rawahil, Sanbouk, Ilanchira, Corvale, Padavu, Fasht, Matanah, Qirmiz, Hasik, Lanternfield, Mukhappu) and the developer names to avoid (Emaar, Damac, Sobha, Nakheel, Binghatti, Meraas): no overlap. The DLD broker and company search is an app behind a form that cannot be queried from here; the site search on dubailand.gov.ae and the two portals stands in for it.

The demo uses `lintel.example`, which can never resolve.

## 2. Audience

1. **Residents buying their first Dubai home.** Families and couples who have rented for years and now compare buying with renting. They want the full cost, not the headline price: transfer fee, service charge, mortgage registration.
2. **Buyers abroad looking at off-plan.** Gulf, Indian, European and Russian-speaking buyers who will not see the site until handover. They need the payment plan in dirhams and dates, and plain words on what happens at each stage.
3. **Tenants moving to Dubai or within it.** New hires and families who need to know the rent, the number of cheques, the deposit and what Ejari is, before they spend a Saturday on viewings.
4. **Owners who want to sell or let.** A smaller audience reached through a quiet "List with us" line.

## 3. Positioning

Lintel lists fewer homes and shows more of each. Every listing carries the service charge per square foot, the handover quarter, the number of cheques and a floor plan, on the first screen, not behind a "request details" button. The site explains the costs of buying and renting in Dubai with the official sources linked, so a buyer can check every figure without asking us.

Against the large portals: a short, edited index of homes we have walked through, by people who work six communities, not sixty. Against other small brokerages: the numbers are on the page, and so is the gap where the advertising permit belongs.

Lintel's own terms (fictional): 2% plus VAT from buyers on resale homes; no buyer fee on off-plan, where the developer pays the brokerage; 5% of the annual rent plus VAT from tenants, minimum AED 5,000.

## 4. Voice

Quiet, exact, a little literary in the headlines and strictly factual in the tables. Writes like a good property magazine: short paragraphs, one idea each, numbers set in tabular figures. Never promises returns, growth, yields or visas. Never uses "luxury living", "dream home", "best", "leading" or "top". Prices are written "AED 2,450,000", sizes "1,320 sq ft", service charges "AED 21 per sq ft a year", quarters "Q4 2028". No exclamation marks, no em dashes.

## 5. Palette

| Role | Hex | Use |
| --- | --- | --- |
| Ivory (ground) | `#F4F0E8` | Page background, index rows, floor plan paper. |
| Ink (text and lines) | `#111111` | Body text, headlines, floor plan lines, the mark's ground, the footer block. |
| Desert rose (the one accent) | `#C4877A` | Active tab rule, prices on hover, the permit gap's hatching, the mark's lintel, one CTA band. Never as body text on ivory (about 2.6:1): text on rose is ink (about 7:1). |
| Rose deep (accessible accent text) | `#8E5245` | Accent text and links on ivory (about 5.9:1), focus ring. |
| Olive slate (blocks) | `#5B6150` | Solid colour blocks: off-plan payment plans, the areas guide header, the CTA band. Ivory text on olive is about 6.3:1. |
| Stone (tables) | `#D6CFC2` | Table header rows, spec strips, broker monogram tiles, the BRN and permit gap fields. Ink on stone about 13:1. |
| Paper shade | `#EAE4D8` | Alternate band background (costs, renting), form fields. |
| Ink soft | `#4A4740` | Secondary text and captions on ivory (about 8.5:1). |
| Rule | `#BDB4A4` | Hairline rules in the index and tables (decorative, not text). |

## 6. Fonts (Google Fonts, display=swap, preconnect)

- **Display: Instrument Serif** 400 regular and 400 italic. Headlines large and tight (letter-spacing -0.01em); community names always in italic ("*Dubai Marina*"); the wordmark "Lintel".
- **Text and figures: Inter Tight**, 400, 500, 600, with `font-variant-numeric: tabular-nums` in every spec strip, table and price. Small caps style labels set in Inter Tight 500, 0.75rem, letter-spacing 0.08em, uppercase.
- **Arabic face: Noto Naskh Arabic** 500, loaded with `&text=لينتل` so only the five glyphs of the lockup download. Used in the header lockup and the footer.

CSS URLs: `https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&display=swap` and `https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@500&text=%D9%84%D9%8A%D9%86%D8%AA%D9%84&display=swap`.

Type scale (clamp): h1 `clamp(2.75rem, 1.2rem + 6.4vw, 7rem)` (line-height 0.98), h2 `clamp(2rem, 1.2rem + 3.4vw, 4.25rem)`, h3 `clamp(1.35rem, 1.1rem + 0.9vw, 1.9rem)` (serif), body `clamp(1rem, 0.96rem + 0.2vw, 1.0625rem)`, spec figures `clamp(0.95rem, 0.9rem + 0.25vw, 1.1rem)`.

## 7. Logo

`public/demos/real-estate-website-dubai/mark.svg`: an ink rounded square holding a desert-rose doorway seen face on: a wide lintel beam across the top, two posts under it and a thin threshold line at the foot. Two colours (`#111111`, `#C4877A`), no text, readable at 16 px as the favicon. The wordmark is "Lintel" in Instrument Serif (regular, about 1.6rem) beside an inline copy of the mark, with "لينتل" in Noto Naskh Arabic 500 after a thin rule. Footer lockup adds "Real Estate · Dubai" in Inter Tight small caps.

## 8. Homepage sections and copy

Page order: header, hero with search, the index (listings), floor plans, off-plan payment plans, the cost of buying, renting, areas guide, brokers, how to check a listing, enquiry, CTA band, footer.

### 0. Header and nav (sticky at `top: var(--mlc-h)`, ivory with a 1px ink rule under it)

- Left: mark + "Lintel" + thin rule + "لينتل".
- Nav (Inter Tight 500): Buy, Rent, Off-plan, Areas, Costs, Brokers. Buy, Rent and Off-plan jump to the index and select that tab.
- Right: "WhatsApp a broker" (text link with a small outline phone glyph drawn in CSS, `https://wa.me/97140000000`, blocked by the kit) and "Request a call" (ink button, jumps to the enquiry form).
- Mobile: "Menu" button with `aria-expanded`, full-height ivory sheet with large Instrument Serif links numbered like a magazine contents page (01 Buy ... 06 Brokers), Esc and link click close it, focus returns to the button.

### 1. Hero (split: copy on ivory left, photo `hero` right, bleeding to the edge; on mobile the photo sits under the copy at 4:3)

- Eyebrow (small caps): Lintel Real Estate · Dubai
- **H1: Dubai homes, with the numbers left in.**
- Sub: We list fewer homes and show more of each. Service charge, handover quarter, cheques and floor plan sit on every listing, before you ask.
- **Search block** (solid stone panel, square corners): tabs Buy, Rent, Off-plan (`role="tablist"`); fields: Community (select of the twelve communities in the index), Bedrooms (Studio, 1, 2, 3, 4+), Price up to (select that changes with the tab: sale prices in AED, or annual rents). Button "Show homes" filters the index below and scrolls to it. Under the button: "12 homes in the index this week. All fictional, for this concept."
- Photo caption under the image (Inter Tight, small): "Living room, two-bedroom apartment. Morning light."

### 2. The index (ivory, magazine contents style)

- Eyebrow: The index
- **H2: Twelve homes, read in a line.**
- Intro: Each row is one home. The photo, then the facts we would want first: bedrooms, size, service charge, and when you can move in.
- Controls: tabs Buy (5), Rent (4), Off-plan (3); a Community filter; Bedrooms filter; Sort (Price low to high, Price high to low, Size). The count updates ("Showing 5 of 12"). Filtering animates with GSAP Flip.
- **Row layout** (wide horizontal rows separated by ink hairlines): number (Instrument Serif, "No. 01"), photo left (3:2 crop), then the community in italic serif and a one-line description, then a **spec strip** on a stone background in tabular figures with labelled cells: Beds, Baths, Size (sq ft), Price (AED, or AED a year with cheques for rentals), Service charge (AED per sq ft a year), Status (Ready or Off-plan), Handover. On mobile the strip becomes a two-column definition grid under the photo.
- Under every strip, a **permit field** set as a marked gap: a 56 px square with diagonal rose hatching labelled "QR", and beside it "DLD advertising permit: no. and QR appear here on a live listing." Plus Lintel's own reference ("Ref. LT-B01"), which is fine because it is the fictional brand's own code.
- Each row has "View floor plan" (opens section 3 with that plan), "Shortlist" (toggle, stored per viewer in localStorage with try/catch) and "Ask about this home" (pre-fills the enquiry form with the reference).

**Listings (all fictional; no tower, project or developer names; prices invented for the demo):**

| Ref | Tab | Community | Home | Beds / baths | Size | Price | Service charge | Status / handover | Photo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LT-B01 | Buy | *Dubai Marina* | Corner apartment on a high floor, marina-side, two balconies | 2 / 3 | 1,320 sq ft | AED 2,450,000 | AED 21 | Ready, vacant on transfer | `marina` |
| LT-B02 | Buy | *Business Bay* | Canal-facing one-bedroom with a study nook | 1 / 2 | 815 sq ft | AED 1,480,000 | AED 18 | Ready, tenanted to Q2 2027 | `canal` |
| LT-B03 | Buy | *Jumeirah Village Circle* | End-of-row townhouse beside a park | 3 / 4 | 2,400 sq ft | AED 3,150,000 | AED 5 | Ready, vacant | `street` |
| LT-B04 | Buy | *Al Furjan* | Four-bedroom townhouse with a maid's room and garden | 4 / 5 | 3,050 sq ft | AED 4,200,000 | AED 4.50 | Ready, vacant in 60 days | `kitchen` |
| LT-B05 | Buy | *Dubai Silicon Oasis* | Quiet one-bedroom over a courtyard | 1 / 1 | 760 sq ft | AED 865,000 | AED 13 | Ready, vacant | `facade` (balcony crop) |
| LT-R01 | Rent | *Umm Suqeim* | Four-bedroom villa, five minutes' walk to the beach | 4 / 5 | 4,600 sq ft | AED 420,000 a year, 2 cheques | Paid by the landlord | Ready, from 1 Dec | `kitchen` (garden crop) |
| LT-R02 | Rent | *Jumeirah Lake Towers* | Two-bedroom with a lake view, unfurnished | 2 / 3 | 1,180 sq ft | AED 145,000 a year, 4 cheques | Paid by the landlord | Ready, now | `hero` (sofa crop) |
| LT-R03 | Rent | *Mirdif* | Three-bedroom villa with a shaded majlis room | 3 / 4 | 3,000 sq ft | AED 230,000 a year, 2 cheques | Paid by the landlord | Ready, from 15 Nov | `street` (house crop) |
| LT-R04 | Rent | *Al Barsha* | One-bedroom, furnished, near the metro | 1 / 2 | 850 sq ft | AED 102,000 a year, 6 cheques | Paid by the landlord | Ready, now | `facade` |
| LT-O01 | Off-plan | *Al Jaddaf* | Two-bedroom in a creek-side mid-rise of 38 homes | 2 / 2 | 1,150 sq ft | from AED 2,280,000 | AED 17 (developer's estimate) | Off-plan, Q4 2028 | `creek` |
| LT-O02 | Off-plan | *Dubai South* | Three-bedroom townhouse in a row of twelve | 3 / 4 | 2,150 sq ft | from AED 2,350,000 | AED 4 (developer's estimate) | Off-plan, Q2 2028 | `street` (wide crop) |
| LT-O03 | Off-plan | *Jumeirah Village Triangle* | One-bedroom in a seven-storey block with a roof garden | 1 / 2 | 780 sq ft | from AED 1,190,000 | AED 14 (developer's estimate) | Off-plan, Q3 2027 | `facade` (upper crop) |

Line under the index: "Sale prices exclude the DLD transfer fee and other buying costs, set out in full under Costs. Rents are per year."

### 3. Floor plans (ivory, ink line drawings)

- Eyebrow: Floor plans
- **H2: Read the plan before the photos.**
- Copy: Photos sell light. Plans tell you whether the sofa fits. Every Lintel listing has a measured plan, drawn the same way, so two homes can be compared side by side.
- A plan viewer with three plans drawn as inline SVG in plain ink lines on ivory (walls 3 px, doors as quarter arcs, windows as double lines, room names and sizes in Inter Tight small caps): LT-B05 one-bedroom (760 sq ft), LT-B01 two-bedroom (1,320 sq ft), LT-B03 townhouse (2,400 sq ft, Ground and First floor switch).
- Controls: plan picker (radio group), "sq ft / m²" toggle that converts every room size (1 m² = 10.764 sq ft), and on the townhouse a Ground / First toggle. Hover or focus on a room name in the side list highlights that room with a stone fill.
- Room list beside the plan for LT-B01: Living and dining 22 ft 4 in by 13 ft 1 in; Kitchen 9 ft 10 in by 8 ft 6 in; Bedroom 1 15 ft 9 in by 12 ft 2 in, en suite; Bedroom 2 12 ft 6 in by 11 ft 2 in; Balconies 2, 96 sq ft in total. Note: "Sizes on the plan are internal. The size in the index is the title deed area, which includes walls and balconies."

### 4. Off-plan payment plans (olive slate block, ivory text)

- Eyebrow: Off-plan
- **H2: What you pay, and when.**
- Copy: An off-plan price is a schedule, not a number. Pick a home to see every instalment in dirhams, with the quarter it falls due. Dates follow construction milestones, so they can move; the percentages do not.
- Picker: LT-O01, LT-O02, LT-O03 (segmented control). Output: a horizontal bar split by stage (booking, construction, handover, after handover) in ivory, stone and rose, and a table beneath:

**LT-O01, Al Jaddaf, AED 2,280,000, handover Q4 2028. Plan 10 / 50 / 40.**
| Stage | Share | Amount | When |
| --- | --- | --- | --- |
| Booking | 10% | AED 228,000 | On signing |
| DLD registration fee | 4% | AED 91,200 | With the booking |
| Construction, 5 instalments | 5 × 10% | AED 228,000 each | Q2 2027, Q4 2027, Q2 2028, Q3 2028, Q4 2028 (milestone based) |
| Handover | 40% | AED 912,000 | Q4 2028 |

**LT-O02, Dubai South, AED 2,350,000, handover Q2 2028. Plan 20 / 40 / 40.** Booking 20% AED 470,000; DLD fee 4% AED 94,000 with the booking; construction 4 × 10% AED 235,000 each (Q2 2027, Q3 2027, Q4 2027, Q1 2028); handover 40% AED 940,000.

**LT-O03, Jumeirah Village Triangle, AED 1,190,000, handover Q3 2027. Plan 10 / 50 / 10 / 30, with 30% after handover.** Booking 10% AED 119,000; DLD fee 4% AED 47,600 with the booking; construction 5 × 10% AED 119,000 each; handover 10% AED 119,000; after handover 30% AED 357,000 over 24 months, AED 14,875 a month.

- Plain-words notes in three short columns:
  - **Who registers it.** On off-plan, the developer registers your purchase with the Dubai Land Department and collects the 4% fee from you. Budget for it with the first payment.
  - **Escrow.** Instalments are paid into the project's escrow account, not to Lintel and not to a personal account. Ask for the account details in writing and check they match the sale agreement.
  - **If dates move.** Construction dates can slip. The sale agreement, not this page, sets what happens if handover is late.
- Small print: "Payment plans are fictional examples for this concept. A real plan is the developer's, and it is in the sale agreement."

### 5. The cost of buying (paper shade, calculator left, sources right)

- Eyebrow: Costs
- **H2: The price, and everything after it.**
- Copy: The listed price is not what leaves your account. Here is the rest, with the source for each official fee. Change the price and the method and the total follows.
- **Calculator:** price (number input, default AED 2,450,000, prefilled from a row's "Ask about this home" or "Costs" link); Ready or Off-plan; Cash or Mortgage (with loan amount, default 80% of the price). Output, line by line, with a running total and a sum that counts up:

| Item | Rule | On AED 2,450,000, cash |
| --- | --- | --- |
| DLD transfer fee | 4% of the price | AED 98,000 |
| Registration trustee office | AED 4,000 + VAT (AED 2,000 + VAT under AED 500,000) | AED 4,200 |
| Title deed | AED 250 | AED 250 |
| Map fee, apartment or villa | AED 250 | AED 250 |
| Knowledge and innovation fees | AED 10 + AED 10 | AED 20 |
| Lintel's fee (resale only) | 2% + VAT | AED 51,450 |
| **Total added to the price** | | **AED 154,170** |
| **Total to complete** | | **AED 2,604,170** |

  With a mortgage, one more line: "Mortgage registration, 0.25% of the loan" (AED 4,900 on a loan of AED 1,960,000). Off-plan removes Lintel's fee and the trustee line and shows "Developer registration: the 4% is collected by the developer at booking." A note under the output: "Bank arrangement fees, valuation and insurance vary by lender and are not included."

- **Sources (right column, read 28 Oct 2026, each a link that opens in a new tab):**
  - The 4% fee and the 2% / 2% split between seller and buyer, the AED 250 title deed, the AED 250 map fee for villas and apartments, the AED 10 knowledge and AED 10 innovation fees, and the service partner fee of AED 4,000 + VAT (AED 2,000 + VAT under AED 500,000): DLD, Property Sale Registration, `https://dubailand.gov.ae/en/eservices/property-sale-registration/`.
  - The 0.25% mortgage registration fee and the 4% of the sale value on a mortgaged sale: DLD, Registering the Sale of a Mortgaged Property, `https://dubailand.gov.ae/en/eservices/registering-the-sale-of-a-mortgaged-property/`.
  - On who pays: DLD's 31 May 2021 notice says the 4% "is to be paid based on the agreement concluded between the seller and the buyer": `https://dubailand.gov.ae/en/news-media/dld-calls-on-developers-to-pay-property-registration-fees-within-60-days/`.
  - Copy beside the sources: "DLD's page splits the 4% as 2% from the seller and 2% from the buyer. The sale agreement can say otherwise, and in many Dubai sales the buyer pays all of it. Our calculator assumes the buyer pays the full 4%, so the total is never smaller than it turns out."
  - "Fees change. The DLD pages are the authority, not this one."

### 6. Renting (ivory, photo `facade` left, copy right)

- Eyebrow: Renting
- **H2: A year's rent, in one cheque or twelve.**
- Copy: Dubai rents are quoted by the year and paid by post-dated cheques. Fewer cheques usually mean a lower rent, because the landlord is paid sooner. Every Lintel rental shows the number of cheques the landlord accepts.
- **Cheque splitter:** rent (select a rental from the index or type a figure) and cheques (1, 2, 4, 6 or 12) return the amount per cheque and the dates (every 12, 6, 3, 2 or 1 months from the start date), plus the move-in cash: first cheque, security deposit, Lintel's fee and Ejari. Example for LT-R02: AED 145,000 in 4 cheques of AED 36,250; deposit AED 7,250 (5% unfurnished, the landlord's term on this listing); Lintel's fee AED 7,612.50 (5% + VAT); Ejari about AED 178.
- **Three facts in a row:**
  - **Ejari.** Ejari is the Dubai Land Department's system for registering tenancy contracts; your contract has to be registered there. Link: "How Ejari registration works, on dubailand.gov.ae" (`https://dubailand.gov.ae/en/eservices/register-renew-ejari-contract/`). DLD lists AED 177.75 in total through the app or website and AED 220 at a trustee centre (read 28 Oct 2026).
  - **Deposit.** On the landlords we list, the deposit is 5% of a year's rent unfurnished and 10% furnished, returned when you leave the home as you found it, less agreed repairs.
  - **Notice.** Contracts run for a year. If either side wants to change terms or not renew, the contract says how much notice to give; we put that clause on the first page of the offer letter so it is not missed.

### 7. Areas guide (olive slate header band, then ivory notes and a stylised map)

- Eyebrow: Areas
- **H2: Six communities we know by the street.**
- Intro: Notes, not slogans. What each place is like on a Tuesday, how you get out of it, and who tends to live there.
- **Stylised map** (inline SVG, no tiles): the coastline as one ink line, the creek as a second, Sheikh Zayed Road and Al Khail Road as two rose lines, and a numbered dot for each community. Hover or focus on a note highlights its dot; clicking a dot scrolls to the note.
- **Notes** (community in italic serif, then three or four plain lines; photo `creek` with Al Jaddaf, `street` with the villa communities):
  1. *Dubai Marina.* Apartments around a long man-made marina, with a promenade along the water. The Dubai Tram runs through it and Red Line metro stations sit along Sheikh Zayed Road on its edge. Busy at weekends. A freehold area, so foreign buyers can own here.
  2. *Business Bay.* Offices and apartments along the Dubai Water Canal, next to Downtown. Business Bay metro station is on the Red Line. Good for people who want to walk to work; quieter at night than the Marina. Freehold.
  3. *Jumeirah Village Circle.* An inland community of mid-rise apartment blocks, townhouses and parks, arranged around a ring road off Al Khail Road. No metro station, so most residents drive. Popular with young families. Freehold.
  4. *Al Furjan.* Villas, townhouses and low-rise apartments near Jebel Ali, with a station on the metro's Route 2020 line. Wider streets and more parking than central areas. Freehold.
  5. *Al Jaddaf.* On the west bank of Dubai Creek, south of Oud Metha. Newer mid-rise buildings, a creek-side walk, and a Green Line metro station. Close to the old city and the airport. Freehold.
  6. *Umm Suqeim and Jumeirah.* Low-rise villa streets a few minutes from the beach. Most homes here sit outside the freehold areas, so our listings in these streets are rentals.
- Line under the notes: "We also list in Jumeirah Lake Towers, Mirdif, Al Barsha, Dubai Silicon Oasis, Dubai South and Jumeirah Village Triangle. Ask for notes on any of them."

### 8. Brokers (ivory, four cards on a stone grid)

- Eyebrow: Brokers
- **H2: Four people, six communities, one phone number.**
- Copy: Each broker works a small patch and walks every home before it is listed. Message the one who knows your area, or use the shared number and we will pass you on.
- Cards (no portraits: a stone tile with initials set large in Instrument Serif italic; name; role; areas; languages; a "Message" link to WhatsApp, blocked by the kit; a **BRN field as a marked gap**: rose-hatched box labelled "BRN" with "Broker registration no.: shown here on a live site"):
  - **Rania T.** Sales, apartments. Dubai Marina, Jumeirah Lake Towers, Business Bay. Arabic, English, French.
  - **Rohan M.** Off-plan. Al Jaddaf, Dubai South, Jumeirah Village Triangle. English, Hindi, Malayalam.
  - **Noura S.** Leasing. Umm Suqeim, Jumeirah, Mirdif, Al Barsha. Arabic, English.
  - **Daniel K.** Sales, villas and townhouses. Al Furjan, Jumeirah Village Circle, Dubai Silicon Oasis. English, Polish, Russian.
- Photo `viewing` runs full width under the cards with the caption "A Saturday viewing. We walk the home with you and leave the plan behind."

### 9. How to check a listing (paper shade, numbered blocks)

- Eyebrow: Before you call
- **H2: Four checks for any listing, ours included.**
- **01 The advertising permit.** In Dubai, every property advert needs a permit from the Dubai Land Department, with its number and a QR code on the advert. Scan the QR and DLD's own page tells you whether the advert is valid and who placed it. Link: "About DLD's Madmoun ad check" (`https://dubailand.gov.ae/en/news-media/dubai-land-department-provides-madmoun-service-to-verify-validity-of-real-estate-ads-via-qr-codes`). Beside it, the same hatched gap used on every listing: "On this concept, the permit and QR are left as a marked gap. A live Lintel listing shows them here."
- **02 The broker.** Brokers in Dubai carry a registration card with a number you can check. Ask to see it at the viewing. Our cards keep a marked space for it.
- **03 The service charge.** Ask for the latest service charge per sq ft and what it covers. We put the figure on the listing; the owners' association budget is the source.
- **04 Where the money goes.** Deposits for resale go to the trustee office or as the agreement sets out; off-plan instalments go to the project's escrow account. Never to a broker's personal account.
- Neutral note box, titled **"Residency and property"**: "UAE residence linked to property is decided by the federal and Dubai residency authorities, not by brokers. The UAE government portal lists a five-year residence for real estate investors with a minimum of AED 2 million (u.ae, Golden visa, read 28 Oct 2026). Rules and thresholds change, and the official pages are the only place to check them. No Lintel listing comes with a visa promise." Link: `https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa`.
- Slot line: "Brokerage registration (ORN) and trade licence: listed here on a live site."

### 10. Enquiry (ivory, two columns: WhatsApp left, callback form right)

- **H2: Ask about a home, or ask for a call.**
- **Left, WhatsApp:** "The quickest way. Send the reference (it looks like LT-B01) and a broker replies, 9 am to 9 pm, Saturday to Thursday." Button "Message us on WhatsApp" (`https://wa.me/97140000000?text=...` with the shortlist references prefilled, blocked by the kit). Under it: "+971 4 000 0000".
- **Right, callback form** (no `action`, kit intercepts): Name; Mobile (with +971 prefix shown); I want to (Buy, Rent, Off-plan, Sell or let my home); Reference (prefilled from a row, optional); When to call (Morning, Afternoon, Evening); Message (optional). Checkbox "Message me on WhatsApp instead". Button "Request a call". Note: "We call once, at the time you choose. No mailing list."
- Shortlist summary above the button when the viewer has shortlisted homes: "Your shortlist: LT-B01, LT-R02" with remove buttons.

### 11. CTA band (desert rose block, ink type)

- **H2: Tell us the street. We will tell you the numbers.**
- Sub: Service charge, cheques, handover and the full cost of buying, before the first viewing.
- Buttons: "Request a call" (ink) and "WhatsApp a broker" (outline ink, blocked by the kit).

### 12. Footer (ink block, ivory type)

- Lockup with "Real Estate · Dubai" and the tagline "The numbers left in."
- Columns: Homes (Buy, Rent, Off-plan, Floor plans), Guides (Costs of buying, Renting, Areas, Before you call), Contact.
- Contact: +971 4 000 0000 (tel, blocked), hello@lintel.example (mailto, blocked), WhatsApp (blocked). Office: Al Quoz, Dubai. Saturday to Thursday, 9 am to 9 pm; viewings on Fridays by appointment.
- Slot line: "Brokerage registration (ORN), trade licence and advertising permits: listed here on a live site."
- Concept line: "Concept build by Marketlube. Lintel is a fictional brand: its people, prices and details are made up for this demo." with a link "About this concept build" to `/projects/real-estate-website-dubai` (`target="_top"`).

## 9. Features and interactions

- **Index tabs and filters** (vanilla JS from one listings array in `main.js`): Buy / Rent / Off-plan tabs (`role="tablist"`, arrow keys move between tabs), community and bedroom filters, sort, live count in an `aria-live="polite"` region; GSAP Flip for re-ordering. The hero search sets the same state.
- **Shortlist**: toggle per row (`aria-pressed`), count in the header, list in the enquiry section; localStorage wrapped in try/catch, the page works without it.
- **Floor plan viewer**: inline SVG plans, radio group to switch plans, sq ft / m² toggle, Ground / First on the townhouse, room highlight on hover and focus. Lines draw in once (stroke-dashoffset is not a transform, so instead the plan fades and lifts with opacity and transform only).
- **Payment plan picker**: segmented control re-renders the stage bar (widths set by `transform: scaleX` on each segment) and the instalment table; amounts formatted with `Intl.NumberFormat('en-AE')`.
- **Cost calculator**: price, ready or off-plan, cash or mortgage, loan; line items and totals update on input; total counts up (text only); every fee line carries its source in a footnote link.
- **Cheque splitter**: rent and cheques return per-cheque amounts, dates from a chosen start date and move-in cash.
- **Areas map**: SVG dots and notes linked both ways, keyboard focusable.
- **Mobile menu**: button with `aria-expanded`, Esc closes, focus trapped while open, returns to the button.
- **Motion** (inside `gsap.matchMedia()` under `(prefers-reduced-motion: no-preference)`; hidden states only under an `html.motion` class set by an inline head script): H1 SplitText line reveal after `document.fonts.ready`; hero photo eases from scale 1.04 to 1; index rows rise 16 px and fade in one after another (`once: true`); section numerals and headings reveal by line; the off-plan stage bar grows with scaleX; Lenis smooth scroll wired to ScrollTrigger and exposed as `window.lenis`. With reduced motion: nothing hidden, Lenis off.
- **Honesty kit**: `/demos/_kit/concept.css` and `/demos/_kit/concept.js` first in head; robots `noindex, nofollow`; header under the bar at `top: var(--mlc-h)`.

## 10. Trust items and how each is handled honestly

| What a real Dubai brokerage site shows | What Lintel shows instead |
| --- | --- |
| DLD advertising permit number and Madmoun QR on each listing | A rose-hatched gap on every listing labelled "QR" with "DLD advertising permit: no. and QR appear here on a live listing." No number, no QR, nothing that could pass for one. |
| Broker BRN on each broker card | A hatched "BRN" gap: "Broker registration no.: shown here on a live site." |
| RERA ORN and trade licence in the footer | Slot line: "Brokerage registration (ORN), trade licence and advertising permits: listed here on a live site." RERA and DLD appear only in neutral explanatory text, never as Lintel's licence or approval. |
| Developer logos, tower and project names, "authorised agent of" | None. Off-plan homes are described by community and building size only ("a creek-side mid-rise of 38 homes"). |
| Client testimonials, Google rating, review counts | None. Section 9 lists checks a buyer can make on any listing instead. |
| Awards, "top broker", transaction volumes, "AED X billion sold" | None. No "best", "#1", "leading", "top" or "world-class" anywhere. |
| ROI, rental yield, capital growth, "Golden Visa guaranteed" | None. The residency note is neutral, sourced to u.ae, and says no listing comes with a visa promise. |
| Fees quoted from memory | Every official fee is linked to the DLD page it came from, read 28 Oct 2026, with a line that DLD's pages are the authority. |
| Real phone, email, office address, Google Map | +971 4 000 0000, hello@lintel.example, "Al Quoz, Dubai" (area only); stylised SVG map; tel, mailto and WhatsApp links blocked by the kit. |
| Broker headshots | Initials tiles; the only people in photos are a generated viewing scene and street scenes. |
| Chat widget, portal badges | None. |

## 11. Images

All generated with Higgsfield `nano_banana_pro` at 2k (6 jobs, 12 credits, no retries), checked by eye at full size. Shared prompt tail: "Photographed on a full-frame camera with a 35mm lens, natural daylight, real textures, true-to-life colour, quiet editorial interiors-magazine style, slight film grain, straight verticals. No text, no signage, no logos, no brand marks, no watermarks, no readable number plates, no glow, no neon, no CGI render look."

| Name | Use | Ratio | Prompt (before the shared tail) | Notes |
| --- | --- | --- | --- | --- |
| `hero` | Hero (AVIF + WebP, preloaded); LT-B01 and LT-R02 crops | 16:9 (2752 x 1536) | Morning daylight in the living room of a real, lived-in apartment in Dubai. Ivory lime-plaster walls, pale oak floor, a low linen sofa in oatmeal, a dark walnut side table with a ceramic jug and dry palm fronds, a wool rug in stone and faded rose. A tall window with sheer linen curtains half drawn; through it, at the same height, the sand-coloured facade of a neighbouring mid-rise building with shaded balconies and the top of a date palm, soft hazy blue sky. Soft side light falls across the floor. No people. Calm, quiet, uncluttered, wide composition with space on the left. | Kept as generated. |
| `facade` | Renting section; LT-B05, LT-R04, LT-O03 crops | 3:2 (2528 x 1696) | Street-level view of a six-storey residential building in a Dubai neighbourhood in mid-morning. Sand and warm stone coloured facade with deep shaded balconies, timber-look screens and a few potted plants on the balconies; a row of date palms and a shaded pavement in front with interlocking pavers. A woman in a plain black abaya and loose beige headscarf, an Arab resident in her forties, walks along the pavement carrying a paper grocery bag, small in the frame. Clear pale sky, crisp shadows. Shot from across the street at eye level, 35mm. | Kept. The grocery bag carried a short line of invented red lettering; it was patched with plain bag texture from just above it before conversion (`facade-clean.png`). |
| `street` | Areas guide (villa communities); LT-B03, LT-R03, LT-O02 crops | 3:2 (2528 x 1696) | Early morning on a quiet residential street of two-storey townhouses in a Dubai suburban community. Warm off-white and pale sand rendered walls, flat roofs, timber garage doors, low boundary walls with bougainvillea and a young ghaf tree, neat interlocking-paver pavements. A father in a white kandura walks beside his young son, about seven, who rides a small bicycle, both seen from a distance, mid-ground. Long soft shadows, low sun from the side, pale sky. No parked cars with visible plates. Eye-level view down the street, 35mm. | Kept. The small wall plaque by the first gate is blank. |
| `viewing` | Brokers section, full width; LT-B02 crop | 3:2 (2528 x 1696) | A bright, empty, newly painted two-bedroom apartment in Dubai in late morning daylight. A property broker, an Arab woman in her thirties in a dark olive long blazer, wide trousers and a plain cream headscarf, stands by the open-plan kitchen island explaining the layout to a couple in their thirties of Indian origin, the woman in a simple cotton kurta with a cardigan, the man in a light blue shirt; he holds a blank folded sheet of paper. Pale stone kitchen counter, pale oak floor, white walls, tall window with soft daylight. Natural relaxed expressions, hands relaxed, candid moment, medium-wide shot at chest height, 35mm. | Kept. Hands and faces checked at full size; the sheet is blank. |
| `kitchen` | LT-B04 and LT-R01 rows | 3:2 (2528 x 1696) | Afternoon daylight in the kitchen and dining room of a family townhouse in Dubai. A long pale oak dining table with six simple wooden chairs, a plain linen runner and a bowl of lemons; behind it a kitchen with matte warm-white cabinets and a honed travertine counter. A wide glass sliding door stands open to a small private garden with a young olive tree, a low rendered wall and a shaded timber pergola. Soft shadows of the pergola fall across the floor. Lived-in but tidy, no people. Wide, calm, interiors-magazine composition. | Kept. Invented lettering on a small box by the sink and on two bottle labels was softened with a local blur (`kitchen-clean.png`); unreadable at any display size. |
| `creek` | Areas guide (Al Jaddaf note); LT-O01 row | 3:2 (2528 x 1696) | Early morning on a wide waterside promenade beside Dubai Creek in a residential district. Mid-rise apartment buildings in sand and off-white set back behind a row of palms and shade trees; stone paving, a few benches, a low railing along calm water with a moored traditional wooden dhow in the distance. A man in his fifties in a white kandura walks slowly, and a woman in a modest long cardigan and trousers jogs past, both small in the frame. Soft hazy light, pale sky, no towers lit up, no skyline drama. Eye-level view along the promenade, 35mm. | Kept. A tiny blank sign on a far building was softened. |

| `marina` | LT-B01 row (added in review, 28 Oct) | 3:2 (2528 x 1696) | Late afternoon in the living room of a corner apartment on a high floor in Dubai Marina. A wide glass sliding door stands open to a narrow balcony with a simple metal railing; beyond it, far below, the calm water of a long man-made marina with small white boats moored in rows, and on the far side a line of residential towers softened by warm haze. Inside: pale oak floor, a low cream boucle armchair, a small travertine side table, sheer linen curtain. No people. | Kept. Replaces the hero crop, so the first listing no longer repeats the hero photo. |
| `canal` | LT-B02 row (added in review, 28 Oct) | 3:2 (2528 x 1696) | Morning in a compact one-bedroom apartment in Business Bay, Dubai. A small study nook by a tall window: a slim oak desk, a black task lamp, a woven chair, a few books stacked. Through the window, a straight landscaped water canal with a pedestrian bridge and mid-rise buildings on the far bank under a pale hazy sky. No people. | Kept. Invented lettering on the book spines was blurred (`canal-clean.png`). Replaces the viewing crop, so no listing photo shows the broker and clients. Three more listing photos (courtyard, lake view, furnished bedroom) were planned but the Higgsfield account ran out of credits; LT-B05, LT-R02 and LT-R04 keep their crops. |

Files in `public/demos/real-estate-website-dubai/img/`: `hero-{640,1024,1600,2400}.{avif,webp}` and `{facade,street,viewing,kitchen,creek}-{640,1024,1600}.webp` plus `{marina,canal}-{640,1024,1600}.webp` (about 2 MB on disk in total; a mobile visit loads only the 640 and 1024 widths it needs). Index row photos are crops of these six pictures via `object-fit: cover` and `object-position`, so twelve rows need no extra downloads. Raw files: the session scratchpad, `concepts/real-estate-website-dubai/raw/`.

## 12. Sources read for this brief (28 Oct 2026)

- DLD, Property Sale Registration: `https://dubailand.gov.ae/en/eservices/property-sale-registration/` (2% seller, 2% buyer; AED 250 title deed; AED 250 map for villas and apartments; AED 10 knowledge and AED 10 innovation fees; service partner AED 4,000 + VAT, or AED 2,000 + VAT under AED 500,000; the Real Estate Registration Trustee named as the channel).
- DLD, Registering the Sale of a Mortgaged Property: `https://dubailand.gov.ae/en/eservices/registering-the-sale-of-a-mortgaged-property/` (4% of the sales value; mortgage fee 0.25% of the mortgage value).
- DLD news, 31 May 2021: `https://dubailand.gov.ae/en/news-media/dld-calls-on-developers-to-pay-property-registration-fees-within-60-days/` (4% paid as agreed between seller and buyer; developer registers off-plan sales).
- DLD, Register / Renew Tenancy Contract (Ejari): `https://dubailand.gov.ae/en/eservices/register-renew-ejari-contract/` (AED 177.75 through the app or website; AED 220 at a trustee centre).
- DLD, Real Estate Ad Permit and the Madmoun QR notice: `https://dubailand.gov.ae/en/eservices/real-estate-ad-permit/` and `https://dubailand.gov.ae/en/news-media/dubai-land-department-provides-madmoun-service-to-verify-validity-of-real-estate-ads-via-qr-codes` (permit number and QR on every property advert).
- UAE government portal, Golden visa: `https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa` (investors in real estate: 5 years, minimum capital of AED 2 million). DLD's FAQ gives other figures for other residence routes, so the page states only the u.ae line and points readers to the official pages.

## 13. Review round (28 Oct 2026)

A creative-director and QA pass after the build. Changes:

- The off-plan notes faded in only when the renting facts reached the screen (one shared scroll trigger), so they sat invisible while a reader was on the off-plan block. Each group now has its own trigger.
- The cost panel inside a listing now spans the photo and text columns on wide screens, with the timeline and key on the left and the line-by-line table on the right; it no longer leaves a tall empty column under the photo.
- LT-B01 and LT-B02 have their own photos (`marina`, `canal`); the first listing no longer repeats the hero picture, and no listing photo shows people.
- Hero crop moved right on desktop and mobile so the window, palm and sofa lead and the cut-off side table drops out.
- Mobile: listing buttons sit in an even two-column grid; the plan picker is a three-column control with the reference over the home type, instead of a wrapped bar with broken borders; cheque dates sit two to a row.
- The renting heading said one to six cheques while the splitter offers twelve; it now reads "A year's rent, in one cheque or twelve."
- Lost spaces in the off-plan picker ("LT-O01 ·Al Jaddaf") fixed.
- Map: the Jumeirah Village Circle dot now sits inland of Al Khail Road, where the community is.
- Section rules above the floor plans and brokers, and less dead space after the areas list.
- The desktop nav appears from 1200 px (it was tight at 1100 to 1199 px with the WhatsApp link and button).
- Floor plans: the small rooms (powder room, linen, laundry, wardrobe, store) had no label at all on desktop; they now carry their number, and three door swings were moved so they no longer cross a label. On LT-B05 the entrance hall is labelled "Hall" so the name fits the room.
- Cheque dates read "1 Sep 2027" (the browser wrote "Sept").
- Mobile broker cards put the initials tile beside the name instead of a full-width block, which cuts the section by about half.
- The enquiry WhatsApp column gained a short list (viewings, office, languages, shortlist) so it no longer sits half empty beside the form.
- Motion set-up is wrapped so that if a scroll trigger ever fails, every hidden state is cleared and nothing stays invisible.

Still open: three listing photos (LT-B05, LT-R02, LT-R04) remain crops of section photos because the image account ran out of credits during the review; only three of the twelve listings have a drawn plan, as the plans section says.

