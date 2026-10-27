# Concept c03: Sanbouk Car Leasing (Kuwait City, Kuwait)

Write-up slug: `car-rental-website-kuwait`. Demo folder: `public/demos/car-rental-website-kuwait/`. Live URL: `/projects/car-rental-website-kuwait/live`.

Sanbouk is a fictional brand. Its people, prices, fleet and details are made up for this Marketlube concept build.

## 1. Brand

- **Name:** Sanbouk Car Leasing (short form in the logo and copy: Sanbouk)
- **Arabic name:** سنبوك (Kuwaiti spelling of the dhow name; full form in the footer: سنبوك لتأجير السيارات)
- **Name story:** The sanbouk is one of the working dhows of the old Kuwaiti fleet: a fast, dependable boat that carried crews and cargo out across the Gulf and brought them home. The brand borrows that idea: a dependable vehicle that is always maintained, always ready, and always comes back to the yard for care.
- **Tagline:** Lease it monthly. We look after the rest.
- **Founded (fictional):** 2012, Kuwait City
- **Footprint (fictional):** office and handover yard in Sharq, Kuwait City; service yard in Shuwaikh; delivery across all six governorates

### Name checks (27 Oct 2026, WebSearch)

| Candidate | Searches | Result |
| --- | --- | --- |
| Sanbouk | "Sanbouk" alone; "Sanbouk" Kuwait; "Sanbouk" car rental leasing; "sanbouk.com" or "sanbouk.kw" or "sanbouk" rent a car; "Sambuk" car rental or leasing or rent a car Gulf; Arabic صنبوق لتأجير السيارات and سنبوك تأجير سيارات الكويت; "Sanbouk" or "Sambouk" plus Kerala, Dubai, Qatar, Oman, Bahrain, Riyadh | **Chosen.** Only the dhow type itself (Wikipedia "Sambuk"), a Tokyo bar called Sanbou and unrelated place names came back. No rental firm, school, contractor or company of that name in the GCC or Kerala, no domain in use found, not a global brand. |
| Nokhitha (ship captain) | "Nokhitha" or "Nokhatha" Kuwait company | **Rejected.** Nokhetha International for Web and Project Management Co WLL is a registered Kuwait City company. |
| Qafal (the pearl divers' homecoming) | "Qafal" car rental; "Qafal" Kuwait company; "Qafal Drive" or "qafal.com" or "Qaffal" company | **Rejected.** Al Qafela Car Rental trades in Deira, Dubai: too close in sound for a rental brand. "Qaffal" is also the Kuwait Sea Club's annual heritage season, an event name we should not borrow. |
| Dasha (the pearl divers' departure) | "Dasha Drive" or "Dasha Cars" or "Dasha Leasing" | **Rejected.** Dash Drive (vehicle rental, Cornwall UK) and Dash Rent a Car (US trademark) are near-identical in the same trade. |

## 2. Audience

1. **Residents on a monthly budget:** expatriate professionals, teachers, nurses and engineers new to Kuwait who need a car this month and do not want a bank loan, plus Kuwaiti families who need a second car.
2. **Companies:** HR and admin managers, fleet and procurement leads at contractors, clinics, schools and trading firms who lease 5 to 200 cars and pickups and want one invoice.
3. **Short stays:** visitors, families with relatives in town, people whose own car is in the garage. Daily and weekly rental.

## 3. Positioning

The monthly car with nothing to chase. One fixed price in KWD covers the car, servicing, insurance, registration renewal, roadside help and a replacement car if anything goes wrong. Delivered to your building. The site should feel like a calm Gulf morning on the corniche: clean, bright, generous, with big honest numbers. Not a booking-engine template crammed with filters, not a luxury supercar show-off.

## 4. Voice

Plain, warm and exact. Speaks like a helpful account manager who has answered these questions a thousand times. Numbers are stated, conditions are stated, nothing hides in small print. Short sentences, second person, British spelling. Local references used naturally: summer AC checks, the Friday beach run, Civil ID, the Fourth Ring Road, Jahra and Salmiya by name.

## 5. Palette

| Hex | Role |
| --- | --- |
| `#FFFFFF` | White: page background, cards on mist |
| `#F2F6F9` | Mist: secondary panels, FAQ, requirements background |
| `#DCEAF4` | Shallows: map sea, calculator panel, price board tint |
| `#0A4D8C` | Gulf blue: primary solid blocks, mark, links, headings accent (8.6:1 with white) |
| `#072A4A` | Deep Gulf: footer, corporate block, header on scroll (14.6:1 with white) |
| `#FF6F59` | Coral: buttons, price highlight block, map pins. Always with ink text (6.4:1), never white text on coral |
| `#B83A27` | Coral deep: coral-coloured text on white (5.7:1) |
| `#0E1B26` | Ink: body text and headings (17.5:1 on white) |
| `#5B6B78` | Slate: secondary text (5.5:1 on white, 5.1:1 on mist) |

## 6. Fonts (Google Fonts, display=swap, preconnect)

- **Display:** Urbanist 600, 700, 800. A rounded geometric sans with open round bowls: used for headings, the wordmark and the big monthly prices (tabular figures via `font-variant-numeric: tabular-nums`).
- **Text:** Figtree 400, 500, 600. Friendly geometric text face for body, nav, forms, tables.
- **Arabic:** Readex Pro 600, used only for سنبوك in the logo lockup and the footer (lang="ar", dir="rtl"), loaded with `text=` subset to keep it tiny.

## 7. Homepage sections and copy

### 7.0 Header and nav

- Sticky header under the kit bar (`top: var(--mlc-h)`), white, turns to a thin border on scroll.
- Logo: inline mark + "Sanbouk" (Urbanist 800) + "سنبوك" (Readex Pro) separated by a thin rule.
- Nav: Monthly leasing · Daily rental · Companies · Calculator · Delivery · FAQ. CTA button (coral): "Get my quote" (scrolls to calculator).
- Mobile: "Menu" button with aria-expanded, full-height sheet in Gulf blue, Esc closes, focus returns to the button.

### 7.1 Hero

- Eyebrow: "Car leasing in Kuwait, since 2012"
- **H1:** "One monthly price. The car, the service, the spare."
- Lede: "Lease a car for a month, a year or three. Servicing, insurance, registration and a replacement car are in the price, and we deliver it to your door anywhere in Kuwait."
- Price block (solid coral, ink text): "Saloon from" / "KWD 110" (huge) / "a month on a 12-month lease, all in".
- Buttons: "Build my lease" (calculator), "Rent by the day" (daily section).
- Quick facts row: "24 h: From documents to your door" · "4 h: To a replacement car" · "3,000 km: A month, in every lease" (review round: the first labels repeated their own numbers).
- Image: white SUV on the corniche at morning, full-bleed right side (hero.jpg).

### 7.2 Price board: "Pick a car. The number is the number."

Intro: "Prices for a 12-month lease, per month, with everything on the list below included. Shorter terms cost a little more; longer terms a little less."
Four solid tiles, big Urbanist numbers:

| Category | Example class | 12-month lease | Daily |
| --- | --- | --- | --- |
| City | 5-door hatchback, 4 seats | KWD 85 / month | KWD 7 / day |
| Saloon | Mid-size saloon, 5 seats | KWD 110 / month | KWD 9 / day |
| Pickup | Double-cab pickup, 5 seats | KWD 155 / month | KWD 14 / day |
| Family SUV | 7-seat SUV | KWD 230 / month | KWD 22 / day |

Each tile: a studio photo of the class (white, unbadged, pale blue backdrop), seats, bags, transmission (automatic), "or similar", link "Price this car" which preselects it in the calculator. On phones the four tiles become a swipe row with scroll snap and a "Swipe to see all four cars" hint, so the board stays one screen tall. Small print under the board: "Prices exclude fuel and traffic fines. Refundable deposit KWD 100 for personal leases."

### 7.3 What's included: "Everything a car needs, already paid for."

Six items in a two-column list with large numerals 01 to 06:
1. **Scheduled servicing.** Oil, filters, brakes and tyres on schedule. We collect the car and bring it back, or swap it for the day.
2. **A replacement car in 4 hours.** Breakdown, accident or service: a car of the same class reaches you within 4 hours in Kuwait City, Hawalli, Salmiya, Farwaniya and Mubarak Al-Kabeer, and the same day everywhere else. (Review round: Jahra was dropped from this list because the delivery table gives Jahra next-morning delivery.)
3. **Comprehensive insurance.** Third-party and own damage cover, with a KWD 150 excess you can reduce to zero for KWD 9 a month.
4. **Registration and renewals.** The annual registration, inspection and paperwork are ours to handle.
5. **24-hour roadside help.** Flat tyre at midnight on the Sixth Ring Road: one call and a truck is on its way.
6. **A summer AC check.** Every car gets an air-conditioning check before June, because July in Kuwait is not the month to find out.

### 7.4 Lease calculator: "Build your lease."

Interactive panel (shallows background):
- Car: City / Saloon / Pickup / Family SUV (radio cards).
- Term: 1, 3, 6, 12, 24, 36 months (segmented control). Multipliers: 1.25, 1.15, 1.08, 1.00, 0.95, 0.90.
- Kilometres a month: 3,000 included, or 5,000 (+KWD 12 a month).
- Extras (checkboxes): zero-excess cover (+KWD 9), second driver (+KWD 5), child seat (+KWD 4).
- Output (live, aria-live polite): big monthly price, "Total over N months", "Deposit KWD 100", a one-line summary. Button "Send me this quote" opens a short form (name, mobile, area select, Civil ID holder yes or no). Form has no action; the kit shows the demo note on submit.
- Copy: "Move the options. The price updates as you go, and the price you see is the price on your contract."

### 7.5 Daily rental: "Need it for the weekend?"

Split block with the hatchback photo (daily.jpg).
- Copy: "Daily and weekly rental for visitors, family in town, or the week your own car is at the garage. Minimum one day, and the seventh day is free."
- Mini list: "City from KWD 7 a day" · "Saloon from KWD 9" · "Family SUV from KWD 22" · "Weekly price = six days".
- Note: "Visitors drive on an international driving permit with their home licence. Delivery to the airport arrivals car park on request."
- Link: "See what you need to bring".

### 7.6 Delivery across Kuwait: "We bring it to your building."

Solid Gulf blue block with a stylised SVG map of Kuwait Bay (land in white at low contrast, sea in deep blue, coral pins).
- Copy: "Tell us the area and the time. A driver brings the car, walks you round it, and takes the paperwork back with him. No office visit needed."
- Area list with times (no addresses):
  - Kuwait City and Sharq: free, same day
  - Hawalli: free, same day
  - Salmiya: free, same day
  - Farwaniya: free, same day
  - Jahra: free, next morning
  - Ahmadi and Fahaheel: KWD 5, next morning
  - Mubarak Al-Kabeer: free, same day
  - Kuwait International Airport: KWD 5, at your flight time
- Photo: handover in Hawalli (handover.jpg), placed as an overlapping portrait.

### 7.7 Corporate fleet: "One invoice for the whole fleet."

Deep Gulf block, white text, fleet photo (fleet.jpg).
- Copy: "Saloons for your sales team, pickups for site crews, SUVs for managers. Lease 5 cars or 200 on one contract, with one monthly invoice and a named fleet desk."
- Four points: "Fleet from 5 vehicles, terms of 12 to 48 months" · "Replacement within 4 hours so crews keep working" · "Monthly usage and fines report for your admin team" · "Branding wraps and tracking on request".
- Small table: "Typical fleet quote: 10 saloons, 24 months, from KWD 99 per car per month."
- Button: "Ask for a fleet quote" (opens a form: company name, contact, number of cars, car types, start month).
- Honest slot: "Commercial registration and insurance details: listed here on a live site."

### 7.8 Requirements: "What you need to bring."

Tabs (keyboard arrow navigation): Residents · Companies · Visitors.
- **Residents:** Civil ID (both sides); a valid Kuwaiti driving licence; minimum age 21, with one year of driving; salary certificate or bank statement for leases of 12 months or longer; refundable deposit KWD 100 by card or K-Net.
- **Companies:** company commercial licence copy; authorised signatory's Civil ID; a purchase order or signed quote; driver list with licence copies (we check each one).
- **Visitors:** passport with entry visa; home driving licence plus an international driving permit; minimum age 23; a card hold of KWD 150, released on return.

### 7.9 How it works: "From quote to keys in four steps."

1. Build your lease or call us. 2. Send your documents by photo. 3. Pick a delivery time. 4. Sign on handover and drive.
Copy under: "Most personal leases are on the road within 24 hours of the documents arriving."

### 7.10 Maintenance proof row

Service photo (service.jpg) with a caption block: "Every car is checked in our Shuwaikh service yard before it leaves: tyres, brakes, fluids, AC and a full clean." Plus an honest practices list in place of awards: "Cars under 3 years old" · "Checked before every handover" · "No car leaves with a warning light".

### 7.11 Family / lifestyle band

Full-width family photo (family.jpg) with an overlay text block in white panel: "A second car for the school run, the Friday beach, the trip to Jahra to see family. Lease it for the months you need it."

### 7.12 FAQ: "Questions people ask before they sign."

Accordion (native `<details>`):
1. Can I end the lease early? "Yes, with 30 days' notice. If you leave before the term ends, we recalculate at the rate for the time you kept the car. No other penalty."
2. What happens if I have an accident? "Call us first, then the police as usual. We handle the insurance claim and bring a replacement car within 4 hours in the main areas. You pay the excess only if you were at fault, and nothing at all with zero-excess cover."
3. Who pays for traffic fines? "You do. We send each fine to you as it is registered, with the date and place, so there are no surprises when you hand the car back."
4. Can I drive to Saudi Arabia or another GCC country? "Yes, with 7 days' notice and a cross-border insurance add-on. We prepare the authorisation letter."
5. Can I change the car during the lease? "Yes, once a year at no fee, to any class. The monthly price changes to match."
6. What if I go above my kilometres? "Each extra kilometre costs 25 fils. We tell you halfway through the month if you are on track to go over."
7. Do you lease to new arrivals before the Civil ID is ready? "We can start a monthly rental on your passport and residence visa, then move it to a lease when the Civil ID arrives."

### 7.13 CTA band

Solid coral block, ink text.
- **Headline:** "Your car, at your door, tomorrow morning."
- Copy: "Send us your area and the car you want. We reply with a fixed price and a delivery time."
- Buttons: "Build my lease" and "Call +965 0000 0000" (tel link; the kit blocks it).

### 7.14 Footer

- Logo lockup with سنبوك لتأجير السيارات.
- Columns: Leasing (Monthly, Yearly, Companies, Calculator) · Rental (Daily, Weekly, Airport delivery) · Help (Requirements, FAQ, Delivery areas) · Contact: "Sharq, Kuwait City" · "+965 0000 0000" · "hello@sanbouk.example" · "fleet@sanbouk.example" · "Open Saturday to Thursday, 8 am to 9 pm. Roadside help 24 hours."
- Honest slot: "Licences and insurance: listed here on a live site."
- Required line: "Concept build by Marketlube. Sanbouk is a fictional brand: its people, prices and details are made up for this demo." linking to `/projects/car-rental-website-kuwait` (target="_top").

## 8. Features and interactions

- Lease calculator (vanilla JS, live, aria-live, keyboard usable, preselect from price board links via `data-car`).
- Requirements tabs with roving tabindex and arrow keys.
- FAQ with native `<details>`, animated height only when motion is allowed.
- Quote and fleet forms in `<dialog>` with focus trap by the browser, Esc closes; no action attribute, kit intercepts submit.
- Price numbers count up on first view (motion only, `once: true`); with reduced motion they render final values.
- Hero: SplitText line reveal on the H1, image slow scale from 1.06 to 1 (transform only).
- Map pins appear in sequence on scroll (opacity and scale).
- Header gains a border and compacts on scroll (class toggle, no layout animation).
- Lenis smooth scroll only when motion is allowed; anchor links use `lenis.scrollTo` with header offset.

## 9. Trust items and how they are handled honestly

| What a real rental site shows | What this concept does |
| --- | --- |
| Customer reviews, star ratings, Google review counts | None. Replaced with plain service promises (4-hour replacement, 24-hour delivery) stated as the fictional brand's own terms. |
| Corporate client logos | None. The corporate section describes kinds of clients (contractors, clinics, schools) with no names. |
| Ministry of Commerce licence, commercial registration number, insurance partner logo | Neutral slot: "Commercial registration and insurance details: listed here on a live site." |
| Car manufacturer logos and model names | None. Categories only ("Mid-size saloon or similar"), photos have no badges or readable plates. |
| Awards, "Kuwait's favourite" claims | None. Practices list instead: "Cars under 3 years old", "Checked before every handover". |
| Phone, WhatsApp, email, branch address | +965 0000 0000, hello@sanbouk.example, areas only (Sharq, Kuwait City; Shuwaikh service yard). No map embed; a stylised SVG map. |
| Payment logos (K-Net, Visa) | Mentioned in text as payment methods only, no logos. |

## 10. Images (Higgsfield nano_banana_pro, 2k)

Every prompt ended with: "Photographed on a full-frame camera, natural light, true-to-life colour, real textures, documentary editorial style, shallow depth of field. No text, no signage, no logos, no badges or emblems on any car, no readable number plates (plates blank or out of frame), no watermark, no glow, no neon, not CGI."

| File | Ratio | Use | Prompt |
| --- | --- | --- | --- |
| `img/hero-*` (WebP + AVIF) | 16:9 | Hero | A clean white mid-size unbadged SUV parked on an empty seaside corniche road in Kuwait City in soft early-morning light, the calm turquoise Arabian Gulf on one side, a low stone sea wall and a few date palms, pale clear sky, generous empty sky and sea for space on the left of the frame, the car on the right third, three-quarter front view, 35 mm lens, quiet and premium mood. |
| `img/handover-*` | 4:5 | Delivery section | On a residential street in Hawalli, Kuwait, a delivery driver in a plain navy polo shirt hands a car key to a smiling Kuwaiti man in his thirties wearing a white dishdasha, beside a white unbadged sedan, sand-coloured low-rise apartment buildings behind, warm late-afternoon sun, natural relaxed hands, 50 mm lens, waist-up framing. |
| `img/fleet-*` | 3:2 | Corporate fleet | A tidy covered company car park in Shuwaikh, Kuwait, with a neat row of identical white unbadged sedans and two white pickup trucks, a fleet manager, an Arab woman in a navy blazer and dark hijab, walking along the row holding a tablet at her side, soft daylight from the open side, clean concrete floor, 35 mm lens. |
| `img/service-*` | 4:3 | Maintenance row | A technician in plain navy coveralls kneels to check the front tyre of a white unbadged sedan in a bright, clean, organised car workshop in Kuwait, tools neatly on a wall, daylight through a large open roller door, focused calm expression, realistic hands on the tyre, 50 mm lens. |
| `img/family-*` | 4:5 | Lifestyle band | A young Kuwaiti family at golden hour beside a white family SUV parked on a palm-lined residential street in Salmiya, the sea glimpsed at the end of the road, seen from the side at a three-quarter rear angle: the father in a white dishdasha lifts a cool box into the open boot while the mother in a light beige abaya and shawl holds the hand of a small child carrying a beach ball, candid moment, 35 mm lens. The car is completely plain with a smooth tailgate, no model lettering, no emblem, no plate. Full-bleed photograph, no border or frame. (Regenerated once: the first take had garbled lettering on the tailgate and a white border. Two tiny unreadable marks on the new tailgate edge were softened with a feathered local blur.) |
| `img/car-city-*`, `car-saloon-*`, `car-pickup-*`, `car-suv-*` | 3:2 (cropped) | Price board tiles (added in the review round) | "Studio catalogue photograph of [class], white paint, ... completely unbadged ... three-quarter front view, the car facing left ... seamless pale powder-blue paper studio backdrop (close to #DCEAF4) ..." First takes of the saloon and SUV were rejected (one read as a well-known electric saloon, one as a premium Swedish SUV), and a second take looked twenty years old, which would contradict "Cars under 3 years old"; the final prompt asks for a brand-new, mainstream, generic design. The first pickup was an extra cab, so it was regenerated as a four-door double cab. 480 and 800 px WebP. |
| `img/daily-*` | 3:2 | Daily rental | A compact white unbadged hatchback parked on a quiet residential street in Kuwait with sand-coloured villa walls, a pink bougainvillea spilling over a wall, long late-afternoon shadows, clear blue sky, side three-quarter view, 50 mm lens, calm and bright. |

Sizes (WebP unless noted): hero 640/1024/1600/2400 plus AVIF, ratio 1.7917; handover and family 480/800/1200, ratio 0.8056; fleet and daily 640/1024/1600, ratio 1.4906; service 640/1024/1600, ratio 1.3393.

Credits: 14 for the build (7 jobs at 2 credits each, 1 regeneration), plus 18 in the review round for the four price-board cars (9 jobs: 4 first takes, 3 retakes, 2 final takes).

## 11. Logo

`mark.svg`: a Gulf blue rounded tile with a white lateen sail, mast and dhow hull. Two colours (#0A4D8C, #FFFFFF), no text; reads as a favicon at 16 px. The wordmark "Sanbouk" is set in Urbanist 800 beside an inline copy of the mark, with سنبوك in Readex Pro after a thin vertical rule.
