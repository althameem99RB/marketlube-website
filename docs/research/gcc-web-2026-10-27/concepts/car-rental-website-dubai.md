# Concept c01: Leyl, self-drive car rental in Dubai

> **Renamed 27 Oct 2026, after review: Rawah (رواح) became Leyl (ليل, "night", which suits the night-drive design).** Rawah sat too close to the Riyadh concept's Rawahil. Checks for Leyl, 27 Oct 2026: no car rental of that name in Dubai or the UAE (WebSearch "\"Leyl\" car rental OR rent a car Dubai UAE": general listings only), and no company or brand named exactly Leyl in the UAE, Saudi Arabia or Kerala (WebSearch "\"Leyl\" company OR brand UAE OR Dubai OR Saudi OR Kerala": near matches only, such as Ashok Leyland and Leyland Paints). Rejected on the way: Sayr (too close to Sayara Car Rental, a real Dubai firm).


Write-up slug: `car-rental-website-dubai`. Demo folder: `public/demos/car-rental-website-dubai/`. Live URL: `/projects/car-rental-website-dubai/live`.
Concept build by Marketlube. Leyl is a fictional brand: its people, prices and details are made up for this demo.

## 1. Brand

- **Brand:** Leyl
- **Arabic name:** ليل (rawāḥ). In classical Arabic, rawāḥ is setting off in the late afternoon or evening, the hour after the heat breaks. It fits a Dubai rental firm that delivers cars until midnight, and it gives the site its night-drive mood.
- **Tagline:** Self-drive, delivered.
- **Hero line:** Your car, at your door, by tonight.

### Name check (27 Oct 2026)

Candidates and verdicts:

| Candidate | Searches | Verdict |
| --- | --- | --- |
| Sayyar (سيّار, "the traveller") | "Sayyar" car rental | Rejected. Near-identical to SHAYAR Rent a Car (Dubai) and Sayara Car Rental (Dubai, Abu Dhabi, Sharjah). |
| Nahj (نهج, "the path") | "Nahj" rent a car Dubai | Rejected. One letter from Najd Rent-a-Car, a Dubai rental firm. |
| **Leyl (ليل)** | see below | **Chosen.** No rental firm, school, contractor or other business of this name found in the GCC or Kerala, and no famous global brand. |

Searches that cleared Leyl:

1. `"Leyl"` (name alone): only the Leyl Wilderness and Leyl Ranch in Colorado, USA. Not a GCC or Kerala business, not a rental firm, not a global brand.
2. `"Leyl" Dubai company`: nothing named Leyl. Nearest are Rawaat International (construction), Emirates Rawabi (dairy), Rawabi Holding. Different names.
3. `"Leyl" car rental UAE`: no firm. Results are aggregator pages for the place name Al Rawdah.
4. `"Leyl" rent a car / car hire, Saudi, Qatar, Kuwait, Oman, Bahrain`: no firm. Results are neighbourhoods (Ar Rawdah, Ar Rawabi, Ar Rabwah).
5. `ليل لتأجير السيارات` (Arabic, "Leyl car rental"): no firm. Nearest are Rawaes (روائس) Car Rental in Madinah and the Carwah (كروة) app in Saudi Arabia, both clearly different words.
6. `leyl.ae / leyl.com / leyldrive.com` (likely domains): no business site found.
7. `"Leyl" Kerala / Calicut / Kochi business`: nothing.

The demo uses the domain `leyl.example`, which can never resolve.

## 2. Audience

1. **Dubai residents between cars**: new arrivals waiting for a licence transfer or a car loan, families who need a second car for a month, people whose own car is in the garage. They compare monthly prices and want delivery to the building.
2. **Visitors and GCC weekenders**: tourists on a week's stay and Saudi, Omani and Kuwaiti families driving around the emirates. They need to know, fast, whether their licence works and what the deposit is.
3. **Business travellers**: two to five days, an executive saloon at the hotel door, an invoice with every Salik crossing listed.

## 3. Positioning

Leyl is the rental firm that tells you everything before you pay. Every price includes VAT and basic insurance. The quote shows delivery, deposit and cover before you book. Salik and fines are explained in plain words, not buried in the agreement. Cars come to you between 7 am and midnight, so the evening is never too late to start.

Against the big airport brands: friendlier, faster, delivered. Against the small "WhatsApp only" firms: clear prices, written deposit release dates and a photo walk-round at every handover.

## 4. Voice

Calm, direct and a little nocturnal. Short sentences. Numbers up front. It explains rules the way a good friend who lives in Dubai would: what it costs, why, and what to do. No hype, no "best" or "premium experience", no exclamation marks. Prices are written "AED 1,390" and times "7 am to midnight".

## 5. Palette

| Role | Hex | Use |
| --- | --- | --- |
| Night ink (primary) | `#0E1A2B` | Header, hero, fleet rail, CTA band, the mark's ground. Main dark colour block. |
| Deep night | `#08111D` | Footer and the sticky booking bar. |
| Signal amber (the one accent) | `#E8A33D` | Primary buttons, live quote total, active tabs, the mark. Never used for large fills except the quote button and one CTA band edge. Text on amber is night ink. |
| Warm sand | `#E9DCC4` | Light colour blocks: what you need, deposit and insurance. |
| Paper | `#F6F1E7` | Page background for light sections (prices, Salik, FAQ). |
| Dusk slate | `#A9B4C4` | Secondary text on night ink (about 8:1). |
| Ink grey | `#4E5869` | Secondary text on paper and sand (about 6:1 on paper). |
| Sand line | `#D3C3A6` | Hairline rules and table borders on paper and sand. |

Contrast: amber on night ink is about 7.9:1, night ink on amber the same, night ink on sand above 12:1. All body text pairs pass AA.

## 6. Fonts (Google Fonts, display=swap, preconnect)

- **Display: Archivo**, variable width and weight (`wdth 62..125`, `wght 500..800`). Headlines set condensed (wdth 72, wght 800, tight tracking) for the road-sign feel; prices and the wordmark set wide (wdth 118, wght 700).
- **Text: Instrument Sans**, 400, 500, 600. Body, forms, tables.
- **Arabic face: IBM Plex Sans Arabic** 600, loaded with `&text=ليل` so only the four glyphs of the brand name download. Used in the wordmark lockup and the footer.

CSS URL: `https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..800&family=Instrument+Sans:wght@400..600&display=swap` plus `https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@600&text=%D8%B1%D9%88%D8%A7%D8%AD&display=swap`.

Type scale (clamp): h1 `clamp(2.6rem, 1.4rem + 6vw, 6.5rem)`, h2 `clamp(2rem, 1.3rem + 3vw, 3.75rem)`, h3 `clamp(1.25rem, 1.1rem + 0.6vw, 1.6rem)`, body `clamp(1rem, 0.95rem + 0.2vw, 1.125rem)`.

## 7. Logo

`public/demos/car-rental-website-dubai/mark.svg`: a night-ink rounded square holding an amber half-sun on the horizon and an amber ground split by a road running toward it, with two lane dashes. Two colours (`#0E1A2B`, `#E8A33D`), no text, readable at 16 px as the favicon. The wordmark is "Leyl" in Archivo (wdth 118, wght 700) beside an inline copy of the mark, with "ليل" in IBM Plex Sans Arabic in dusk slate after a thin rule.

## 8. Homepage sections and copy

### 0. Header and nav (sticky at `top: var(--mlc-h)`, night ink)

- Left: mark + "Leyl" + "ليل".
- Nav: Fleet, Prices, Delivery, Monthly, Rules of the road, FAQ.
- Right: "Book on WhatsApp" (outline button, `https://wa.me/97140000000`, blocked by the kit) and "Get a quote" (amber, jumps to the quote widget).
- Mobile: "Menu" button with `aria-expanded`, full-height night-ink sheet with large Archivo links, Esc and link click close it, focus returns to the button.

### 1. Hero (full-bleed photo `hero`, night ink)

- Eyebrow: Self-drive car rental across Dubai
- **H1: Your car, at your door, by tonight.**
- Sub: Daily, weekly and monthly cars, delivered anywhere in Dubai from 7 am to midnight. Every price includes VAT and basic insurance, and your quote shows delivery, deposit and cover before you book.
- Three facts in a row under the sub: "From AED 89 a day" / "Delivery 7 am to midnight" / "Deposit back in 21 days, in writing".
- **Instant quote widget** (a solid paper card on the right on desktop, under the copy on mobile, never glass):
  - Pick-up: select of areas (Downtown and Business Bay, Dubai Marina and JLT, Jumeirah and Al Wasl, Deira and Bur Dubai, Al Barsha and Al Quoz, Mirdif, JVC and Arabian Ranches, DXB arrivals, DWC arrivals).
  - Return: "Same place" checkbox (on by default), or a second select.
  - Dates: pick-up date and time, return date and time (native inputs, defaults tomorrow 10:00 to three days later).
  - Class: Economy, SUV, Luxury (segmented control).
  - Handover: "Deliver to me" (default) or "Collect in Al Quoz".
  - Full cover toggle.
  - Live result: days, rate band applied (daily, weekly or monthly), car total, delivery and collection, full cover, VAT included, **total in AED**, deposit held. Button "Hold this price" (form submit, blocked by the kit) and a text link "or send it on WhatsApp".
  - Small print: "Quote is an estimate for the class. We confirm the exact car by message."
  - Rate ladder (desktop, under the fields): "1 to 6 days: daily rate, never more than the weekly price" / "7 to 27 days: weekly rate pro rata, never more than a month" / "28 days or more: monthly rate, pro rata after 30 days". The band that applies to the chosen dates is marked with an amber rule.

### 2. Sticky booking bar

When the hero widget scrolls out of view, a slim deep-night bar slides up from the bottom (mobile) or sits under the header (desktop): "Economy · 3 days · AED 327" summary from the widget state, a "Change" link back to the widget, and "Hold this price". It hides again when the quote widget or the footer is on screen.

### 3. Fleet rail (night ink)

- Eyebrow: The fleet
- **H2: Pick a class. We hold the car.**
- Intro: We book by class, not by badge. You get a car from that class, under three years old, cleaned and checked the morning it goes out. Tell us if you need a particular boot size or seat count and we will match it.
- Class tabs: All, Economy, SUV, Luxury (Flip animation when filtering).
- Horizontal rail (scroll-snap, drag on desktop, prev and next buttons, keyboard arrows) of nine cards. Each card: photo for the class, class tag, car type, seats, bags, gearbox, and the three prices.

| Class | Car type (or similar) | Seats / bags | Day | Week | Month |
| --- | --- | --- | --- | --- | --- |
| Economy | Small hatchback | 5 / 1 | AED 89 | AED 520 | AED 1,390 |
| Economy | Compact saloon | 5 / 2 | AED 99 | AED 580 | AED 1,550 |
| Economy | Mid-size saloon | 5 / 3 | AED 135 | AED 790 | AED 2,150 |
| SUV | Compact SUV | 5 / 2 | AED 155 | AED 920 | AED 2,490 |
| SUV | Mid-size SUV | 5 / 3 | AED 210 | AED 1,250 | AED 3,450 |
| SUV | Seven-seat SUV | 7 / 4 | AED 295 | AED 1,790 | AED 4,950 |
| Luxury | Executive saloon | 5 / 3 | AED 450 | AED 2,700 | AED 7,900 |
| Luxury | Large luxury SUV | 7 / 4 | AED 690 | AED 4,150 | AED 11,900 |
| Luxury | Grand tourer coupe | 4 / 2 | AED 890 | AED 5,350 | AED 15,500 |

All automatic. No car makes or model names are shown: "or similar" class descriptions only, so no real car brand is tied to Leyl.

### 4. Prices, in full (paper)

- **H2: The price on the page is the price you pay.**
- Copy: All prices include 5% VAT and basic insurance. Weekly rates start at 7 days and monthly rates at 28. Mileage included: 250 km a day, 1,500 km a week, 4,000 km a month. Extra kilometres cost AED 0.50 (Economy), AED 0.75 (SUV) or AED 1.50 (Luxury).
- Toggle: Daily, Weekly, Monthly. A table of the nine cars re-renders the price column with a short count-up.
- Line under the table: "No airport surcharge on delivery to your door. No cleaning fee unless the car comes back with sand in it."

### 5. Delivery and collection (night ink, split layout: stylised map left, copy right)

- Eyebrow: Delivery and collection
- **H2: We bring it. We pick it up.**
- Copy: Choose a one-hour slot between 7 am and midnight. A Leyl driver brings the car, walks round it with you, takes timestamped photos of every panel and sends them to you before handing over the key. Collection works the same way in reverse.
- Stylised SVG map (no real map tiles): the coast as one sand line, Sheikh Zayed Road as an amber spine, three zone rings drawn as solid tinted bands. Hover or focus on a zone list item highlights its band.
  - **Zone 1, central:** Downtown, Business Bay, DIFC, Jumeirah, Al Wasl, Al Barsha, Al Quoz. AED 40 each way, free for rentals of 3 days or more.
  - **Zone 2:** Dubai Marina, JLT, JBR, Palm Jumeirah, Dubai Hills, Deira, Bur Dubai, Al Nahda, Mirdif. AED 40 each way, free for weekly and monthly rentals.
  - **Zone 3:** JVC, Arabian Ranches, Silicon Oasis, International City, Dubai South, Dubai Investments Park. AED 60 each way, free for monthly rentals.
  - **Airports:** DXB arrivals AED 50, DWC arrivals AED 90. We track your flight, and the driver waits up to 60 minutes after landing at no charge.
  - Late slot after midnight: AED 75 surcharge, on request.
- Photo `delivery` beside the copy on desktop.

### 6. What you need to rent (sand, two columns)

- **H2: What you need to rent.**
- **If you live in the UAE:** Emirates ID, front and back. UAE driving licence. A credit card in the driver's name for the deposit (a debit card is fine on monthly plans).
- **If you are visiting:** Passport with your visa or entry stamp. Your home driving licence. Visitors from GCC countries and many others, including the UK, most of Europe, the US, Canada and Australia, can drive on their home licence. Others need an International Driving Permit alongside it. A credit card in the driver's name.
- **For everyone:** Drivers must be 21 or over and have held a licence for at least a year (25 and two years for Luxury). Extra drivers are free, with the same documents.
- Callout: "Not sure your licence works here? Send a photo and we will tell you within 15 minutes, 8 am to 11 pm." Button "Check my licence on WhatsApp" (blocked by the kit).

### 7. Deposit and insurance (sand continues, then a paper table)

- Eyebrow: Deposit and cover
- **H2: Deposit, cover and what happens if something goes wrong.**
- **Deposit**, held on your card as a pre-authorisation, never charged unless there is something to settle: Economy AED 1,000, SUV AED 1,500, Luxury AED 5,000. We release it 21 days after the car comes back, because Salik and fines can take that long to reach us. You get the release date in writing at collection.
- **No-deposit option:** AED 30 a day on Economy and SUV. You skip the hold, and tolls and fines are charged to your card as they arrive. Not available on Luxury.
- **Cover table** (three columns: Basic, included / Full cover):
  - Basic, included: comprehensive insurance, excess AED 1,500 (Economy), AED 2,500 (SUV), AED 5,000 (Luxury).
  - Full cover: AED 30 (Economy), AED 45 (SUV), AED 120 (Luxury) a day. Excess AED 0.
  - Both: tyres and windscreen after the excess, 24-hour roadside help, replacement car within 4 hours in Dubai.
- Plain-words note: "In the UAE, any damage needs a police report before it can be repaired. Report it on the Dubai Police app or at a station, then send us the report. Without a report the excess applies, whatever cover you chose."
- Neutral slot: "Insurer and policy wording: named here on a live site."

### 8. Salik, tolls and fines (paper, three numbered blocks)

- **H2: Salik and fines, explained before you drive.**
- **01 Salik tolls.** Every car has a Salik tag. Each time you pass a toll gate, Salik charges the tag at its rate for that hour. We pass on the exact charge plus AED 1 a crossing for handling, and your final invoice lists every gate with the time you passed it.
- **02 Abu Dhabi and beyond.** Driving to Abu Dhabi is fine on every plan. Darb tolls are passed on the same way. Taking the car to Oman needs our written permission and an Oman insurance add-on, arranged at least 48 hours ahead.
- **03 Fines.** Speed, parking and traffic fines reach us as the registered owner, sometimes weeks later. We pay them and charge the same amount plus AED 30 handling, with the fine reference so you can check it yourself. Where a fine carries black points, they go on the driver's licence file, as UAE law requires.
- Small worked example in a ruled box: "Say your week of school runs and office trips passes 10 toll gates. You pay Salik's charge for each of the 10, plus AED 10 handling. Nothing else." (Review c1: the first version named a Marina to Downtown commute as 10 crossings, but that route passes more than one gate each way, so the example no longer names a route.)

### 9. Monthly for residents (night ink, photo `monthly`)

- Eyebrow: Monthly
- **H2: A car for the month, not a loan for five years.**
- Copy: For residents who want a car without buying one. From AED 1,390 a month, delivered to your building.
- Included list: registration and insurance, servicing and tyres, 4,000 km a month, a replacement car within 4 hours, delivery and collection, free class change at each renewal.
- Terms, in a solid amber-edged block: Month to month after the first month, cancel with 7 days' notice. Pay by card or bank transfer. Commit longer and pay less: 3 months 5% off, 6 months 9% off, 12 months 14% off.
- Mini calculator: class select + term select returns the monthly price and the saving.
- Button "Start a monthly plan" (to quote widget with monthly dates preset).

### 10. How a rental goes (paper, four steps on a horizontal road line)

- **H2: Four messages, then you drive.**
- 1. **Quote.** Use the form or message us. You see the total, the deposit and the cover first.
- 2. **Documents.** Send photos of your ID and licence. We confirm the car and the slot.
- 3. **Handover.** The driver arrives in your slot, walks round the car with you and sends the photos.
- 4. **Return.** We collect, check the fuel and the photos, and send your invoice and deposit release date the same day.
- Below, "What you can check before you pay" (practices, not credentials): prices online with VAT included; a sample rental agreement ("Sample agreement: published here on a live site"); every Salik crossing itemised; deposit release date in writing.
- The trade licence slot sits once, in the footer (review c1 removed a second copy here).

### 11. FAQ (paper, accordion of `details`)

- **H2: Questions people ask us.**
1. **Can you deliver tonight?** Usually, yes. Book before 9 pm and we can deliver in a slot up to midnight in zones 1 and 2.
2. **Is fuel included?** The car comes with a full tank and goes back full. If it is not full, we charge the fuel at pump price plus AED 20.
3. **Can I pay the deposit in cash?** No. The deposit is a card hold so it can be released without a visit. On monthly plans we accept a debit card.
4. **What if the car breaks down?** Call the number on the key tag. Roadside help comes 24 hours a day, and we bring a replacement within 4 hours in Dubai.
5. **Can someone else drive?** Yes, add them free when you book. They need the same documents.
6. **Can I extend?** Message us before the return time. The new total recalculates at the lower weekly or monthly rate if you cross 7 or 28 days.
7. **Do you rent to drivers under 21?** No. Our insurance covers drivers aged 21 and over.
8. **How do I get my deposit back?** It is a hold, not a charge. It drops off your card 21 days after return, minus any tolls or fines, which we list for you.

### 12. CTA band (amber block, night-ink type)

- **H2: Tell us where to bring it.**
- Sub: Quote in a minute. Car at your door from 7 am to midnight.
- Buttons: "Get a quote" (night ink) and "Book on WhatsApp" (outline, blocked by the kit).

### 13. Footer (deep night)

- Wordmark lockup + tagline "Self-drive, delivered."
- Columns: Rent (Fleet, Prices, Monthly, Delivery), Rules (What you need, Deposit and cover, Salik and fines, FAQ), Contact.
- Contact: +971 4 000 0000 (tel link, blocked), hello@leyl.example (mailto, blocked), WhatsApp +971 4 000 0000 (blocked). Desk: Al Quoz, Dubai. Phones and deliveries 7 am to midnight, every day.
- Slot line: "Trade licence and registration: listed here on a live site."
- Concept line: "Concept build by Marketlube. Leyl is a fictional brand: its people, prices and details are made up for this demo." with a link "About this concept build" to `/projects/car-rental-website-dubai` (`target="_top"`).

## 9. Features and interactions

- **Instant quote widget** (vanilla JS): day count from the two datetimes (any part day over 2 hours counts as a day), rate band by length (1 to 6 days daily, 7 to 27 weekly pro rata, 28 and over monthly pro rata), delivery and collection fees by zone and length, full cover, no-deposit option, VAT shown as included. Total animates with a short count. Updates on every input; result region is `aria-live="polite"`. Submit is blocked by the kit and shows its note.
- **Sticky booking bar** driven by IntersectionObserver on the widget and footer; mirrors the widget state.
- **Fleet rail**: scroll-snap track, prev/next buttons, arrow keys when focused, mouse drag on fine pointers; class tabs (`role="tablist"`) filter with GSAP Flip.
- **Price toggle** (Daily, Weekly, Monthly) as a radio group re-rendering the table.
- **Delivery map**: zone list items are buttons; focus or hover highlights the matching band in the SVG; fee text shown beside.
- **Monthly calculator**: class and term selects return the monthly price and saving.
- **FAQ**: native `details` and `summary`, one-open behaviour optional.
- **Mobile menu**: button with `aria-expanded`, Esc closes, focus is trapped while open.
- **Motion** (all inside `gsap.matchMedia()` under `(prefers-reduced-motion: no-preference)`; hidden states only under an `html.motion` class set by an inline head script): hero headline SplitText line reveal after `document.fonts.ready`; hero photo slow scale from 1.06 to 1; section headings and cards reveal with `once: true`; the road line in "How a rental goes" draws by scaleX; Lenis smooth scroll wired to ScrollTrigger. Reduced motion: no Lenis, nothing hidden.
- **Honesty kit**: `/demos/_kit/concept.css` and `/demos/_kit/concept.js` first in head; robots `noindex, nofollow`; header under the bar.

## 10. Trust items and how each is handled honestly

| What a real rental site shows | What Leyl shows instead |
| --- | --- |
| Customer reviews, star ratings, review counts | None. "What you can check before you pay" lists practices: VAT-inclusive prices, photo walk-round, itemised Salik, written deposit release date. |
| RTA or DED trade licence number | Neutral slot: "Trade licence and registration: listed here on a live site." |
| Insurer logo and policy name | Neutral slot: "Insurer and policy wording: named here on a live site." |
| Car make logos and model names | Class descriptions with "or similar" only. Photos have no badges (one background emblem in the monthly photo was softened). |
| "Partner of" airline, hotel or bank logos | None. |
| Awards, "Dubai's favourite" claims | None. No "best", "#1", "leading" or "top" anywhere. |
| Real phone, email, office address | +971 4 000 0000, hello@leyl.example, "Al Quoz, Dubai" (area only). All tel, mailto and WhatsApp links blocked by the kit. |
| Embedded Google Map | Stylised SVG zone map drawn by hand. |
| Live chat widget | None. WhatsApp-style button only, blocked by the kit. |
| Salik, RTA, Dubai Police, Darb named in copy | Named only as the public systems a renter deals with, never as partners or approvers. |

## 11. Images

All generated with Higgsfield `nano_banana_pro` at 2k, then checked by eye. Shared prompt tail: "Photographed on a full-frame camera with a 35mm lens, natural light, real textures, true-to-life colour, quiet editorial documentary style, slight film grain. No text, no signage, no logos, no badges, no watermarks, no brand emblems or grille badges on any car, number plates blank or turned away so nothing is readable, no glow, no neon, no lens flare."

| Name | Use | Ratio | Prompt (before the shared tail) | Notes |
| --- | --- | --- | --- | --- |
| `hero` | Hero, full bleed (AVIF + WebP, preloaded) | 16:9 (2752 x 1536) | Blue hour in a quiet residential street in Dubai, about twenty minutes after sunset. A dark charcoal mid-size SUV with no badges is parked beside a warm sand-coloured villa boundary wall with a date palm behind it; the sky is deep ink blue fading to a thin band of warm amber at the horizon, warm porch lights glowing softly in the villa. A young Emirati man in a plain white kandura walks toward the driver door, seen from three-quarter behind, key in hand. Wide composition with the car and man on the right third and calm empty sky and wall on the left for headline space. | Kept. Left half is open sky and wall for the headline. |
| `delivery` | Delivery and collection section | 4:5 (1856 x 2270, cropped) | Late afternoon in the forecourt of a mid-rise residential building in Dubai. A delivery driver in a plain navy polo shirt, South Asian man in his thirties, hands a car key to a woman in a black abaya and loose sand-coloured headscarf, an Arab resident in her thirties; a clean white compact SUV with no badges behind them, door open. Natural hands, framed from waist up. | Kept. A white strip at the bottom edge was cropped off. |
| `economy` | Fleet card, Economy class | 3:2 | A clean pearl-white compact four-door saloon with no badges parked under the striped shade of a covered car park beside a sand-coloured residential building in Dubai, mid-morning, shade-cloth shadows across the bonnet. Three-quarter front, low height. | Kept. Grille has no badge, plate blank. |
| `suv` | Fleet card, SUV class | 3:2 | A sand-beige seven-seat SUV with no badges driving along an empty two-lane road through the Hajar mountains near Hatta, early morning golden side light, haze in the valley. 50mm look. | Kept. No badge, plate blank. |
| `luxury` (old) | Replaced in review c1 | 3:2 | Night in Dubai: a deep midnight-blue full-size executive saloon in clean side profile in a stone-paved hotel driveway, warm lamps, tall arched lobby window, date palms in terracotta planters, dark blue sky. Generic de-badged design, no emblem anywhere, plain wheel centres, no plate visible. 50mm look. | Regenerated once: the first take showed a real car maker's roundel on the boot and wheels and was rejected. |
| `luxury` | Fleet cards: Executive saloon (full frame) and Grand tourer coupe (close crop on the nose and wheel) | 3:2 (2528 x 1696) | Night in Dubai, a stone-paved hotel driveway with warm wall lamps, a tall arched lobby window and date palms in terracotta planters. A long, low, deep midnight-blue executive saloon in clean side profile ... a plain smooth front with a thin horizontal light bar instead of a grille. Large polished turbine-style alloy wheels with smooth blank centre caps. Wet stone reflecting the lamps. Tail: original fictional design, must not resemble any real maker, no kidney or spindle grille, no badges or lettering. | Review c1. The first take kept steel wheels (read as budget); a second take came back as a recognisable German saloon with its roundel and was rejected; this third take has no badge and no maker signature. |
| `luxsuv` | Fleet card, Large luxury SUV | 3:2 (1024 x 688, gpt_image_2_5) | Blue-hour photograph at a modern villa driveway in Dubai. A large luxury SUV of an original fictional design, gloss pearl white, rear three-quarter view ... smooth flush tailgate with one thin full-width tail-light strip ... blank centre caps. | Review c1. Replaces the reused hero photo (a mid-size SUV with a person) on this card. A nano_banana_pro take came back as a recognisable British luxury SUV with its grille badge and was rejected. |
| `hatch` | Fleet card, Small hatchback | 3:2 | Mid-morning on a quiet residential street in Al Barsha, Dubai. A small five-door city hatchback in a soft deep red, freshly washed, at the kerb, three-quarter front, beside a sand-coloured low-rise apartment building with neem trees. | Review c1, so the three Economy cards no longer show the same white car three times. No badge, plate blank. |
| `csuv` | Fleet card, Compact SUV | 3:2 | Late afternoon in an open-air car park beside a low sand-coloured community mall in Dubai, palm trees. A compact five-seat crossover SUV in slate grey-blue, freshly washed, three-quarter front. | Review c1, for the same reason in the SUV class. Badge area blank. |
| `monthly` | Monthly for residents | 4:5 | Early morning outside a residential tower in a Dubai neighbourhood, low sun. A man in his early thirties of Indian origin, pale blue office shirt, grey trousers, places a laptop bag on the back seat of a silver mid-size saloon with no badges, coffee cup on the roof. Side view, waist height. | Kept. One out-of-focus background car showed a small grille emblem; it was softened with a feathered blur. |

Files in `public/demos/car-rental-website-dubai/img/`: `hero-{640,1024,1600,2400}.{avif,webp}`, `{delivery,monthly}-{640,1024,1600}.webp` and `{economy,suv,luxury,luxsuv,hatch,csuv}-{640,1024}.webp` (cards never ask for more than 1024). Mobile page weight after review c3: about 0.5 MB; desktop about 0.58 MB.

## 12. Review c1 to c3 (27 Oct 2026)

Fixed: desktop quote date and time fields were cut off ("10:0") and the area selects truncated, because the left column ran four narrow columns; it is now two columns, and the spare space under the fields holds the rate ladder. Fleet photos: new hatchback and compact SUV pictures, a new de-badged luxury saloon and a new luxury SUV, so the rail shows six different cars across nine cards. Map: the Sheikh Zayed Road label now sits between the coast and the road instead of over "Marina", labels grow to a readable size on phones, and the selected zone is a lighter blue with an amber edge instead of a muddy brown fill. Times no longer break between the number and "am". The handover choice reads "Collect in Al Quoz" and no longer wraps badly on phones. The cover table lists the daily full-cover prices on three lines on phones. The deposit section got its eyebrow. The phone page is now 16064 px, under the screenshot limit. Screen readers get one short summary of the quote and the monthly price after each change instead of every count-up frame; the price table has one row group per class; the hero image no longer has decoding="async".
