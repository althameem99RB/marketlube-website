# Concept c02: Rawahil, car rental in Riyadh

Concept build by Marketlube. Rawahil is a fictional brand: its people, prices and details are made up for this demo.

- Write-up slug: `car-rental-website-riyadh`
- Demo folder: `public/demos/car-rental-website-riyadh/` (index.html in English, ar.html in Arabic, RTL)
- Live URL: `/projects/car-rental-website-riyadh/live`
- Mark: `/demos/car-rental-website-riyadh/mark.svg`

## 1. Brand

| | |
|---|---|
| Brand (English) | **Rawahil** (full name on first use: Rawahil Car Rental) |
| Arabic name | **رواحل** (full: رواحل لتأجير السيارات) |
| Meaning | Rawahil is the plural of rahila: in old Najd, the strong riding camels picked for long journeys. A car is the modern rahila, so the name says "the ones you travel on" without saying "car". |
| Tagline (EN) | Keys ready. Riyadh ahead. |
| Tagline (AR) | مفتاحك جاهز، والرياض أمامك. |
| Domain used in the demo | rawahil.example (emails only: hello@rawahil.example, business@rawahil.example) |
| Phone used in the demo | +966 11 000 0000 (reserved all-zero pattern, blocked by the kit) |

### Name checks (all run 27 Oct 2026 with WebSearch)

Candidates and why they were kept or dropped:

| Candidate | Searches | Result |
|---|---|---|
| Nafal (نفل) | "Nafal" car rental Riyadh | Rejected: An Nafal is a Riyadh district, and rental aggregators list cars by it. It would read as a place, and clash with our branch list. |
| Rimth (رمث) | "Rimth" Saudi company | Rejected: near-identical to Rimthan (a Saudi growth services firm) and Rimath Hospitality (listed on NOMU). |
| Talh (طلح) | "Talh" car rental Saudi Arabia; "Talh" brand Riyadh company | Rejected: Talh is a dates brand shown at Gulfood (a GCC trading company), and a place in Oman. |
| Arta (أرطى) | "Arta" rent a car Saudi | Dropped: no rental firm found, but Arta is a Greek city and a common global trade name, and the Arabic is hard to read for non-Najdi audiences. |
| Shurfa (شرفة) | "Shurfa" rent a car Riyadh; "Shurfa" company Saudi OR UAE OR Kerala | Rejected: Shurfah Holding is a Riyadh real estate group (founded 1944). |
| **Rawahil (رواحل)** | "Rawahil"; "Rawahil" car rental; "Rawahil" Saudi Arabia company; rawahil.com OR rawahil.sa; "Rawahel" OR "Rawahil" Riyadh OR Dubai OR Doha OR Kuwait OR Kerala; رواحل لتأجير السيارات; "رواحل" شركة الرياض | **Cleared.** No business, rental firm, school, contractor or brand under this name or spelling in any GCC country or Kerala. The only hits are unrelated similar words (Rawaes Car Rental in Madinah is spelled and pronounced differently: روائس; Rawafid, Rawabi, Rawasi are different roots). No site found on rawahil.com or rawahil.sa. |

## 2. Audience

1. **Residents of Riyadh on a monthly car**: expat professionals and families on an iqama who need a car for the commute and school runs without buying one, and Saudi citizens between cars.
2. **Companies**: SMEs, contractors and project offices that need three to thirty cars or pickups on one monthly invoice with VAT, plus drivers on some of them.
3. **Visitors and business travellers**: landing at King Khalid International Airport for a week of meetings, a family visit or an event season, who want a car waiting at arrivals or a chauffeur for the trip.
4. **Saudi families on weekends and Eid**: a seven-seater for a trip out of the city.

## 3. Positioning

A Riyadh rental firm that behaves like a good neighbour: the price on the screen is the price on the contract (VAT included, kilometres stated, deposit stated), the car comes to you, and a person who knows the city answers. Not a marketplace, not a luxury showroom. Calm, exact, local.

Three promises, repeated across the site:
- **The price you see is the price you sign.** VAT, kilometres, deposit and excess are on every car card.
- **We bring the car.** To your door anywhere in Riyadh, or to arrivals at King Khalid International Airport.
- **One call fixes it.** A replacement car within four hours inside the city if anything goes wrong.

## 4. Voice

Confident, short sentences, practical. Speaks like a Riyadh local who has done this for years: mentions real things (Olaya traffic at five, the airport road, the weekend drive to the escarpment) without clichés about "luxury" or "unforgettable journeys". No superlatives. Numbers wherever possible. In Arabic: Modern Standard Arabic with a warm Saudi register (for example "حيّاك" in the greeting, "سيارتك توصلك لين عندك" style kept light and only in headlines), never stiff translation.

## 5. Palette

| Hex | Name | Role |
|---|---|---|
| `#F5EEE2` | Cream | Page background, text on dark blocks |
| `#E8D9C1` | Sand | Secondary blocks, booking card base, table stripes |
| `#A9482A` | Terracotta | Primary accent: buttons, mark, active filters, the CTA band (cream text on it is 5.3:1) |
| `#24463A` | Palm green | Large dark blocks (chauffeur, requirements), footer |
| `#1C1A17` | Ink | Body text and headings on cream (15:1) |
| `#C98B3C` | Ochre | Small details only: pattern strokes, map pins, rules. Never text on cream. |

Rules: solid colour blocks, no gradients, no glows, no glass. The Najdi pattern (stepped crenellations and the triangular vent openings from mud-brick walls) is used three times only: a crenellation edge at the top of the fleet block, a thin band under the hero and the footer border.

## 6. Fonts (Google Fonts, display=swap, preconnect)

- **Archivo** (variable, weights 400, 500, 600, 800; width axis 100 to 125): display headings set semi-expanded (font-stretch 118%) at 800, labels and UI at 600, body at 400.
- **Readex Pro** (400, 500, 700): the Arabic face for ar.html (headings 700, body 400). Its geometric, slightly squared letterforms match Archivo's grotesque shapes. Also used for the Arabic wordmark رواحل in the English header.

Type scale: clamp() steps from 0.875rem to 5.5rem. Headline line height 0.98 to 1.05, body 1.6.

## 7. Homepage sections and copy

### 7.1 Header and nav
Sticky under the kit bar (`top: var(--mlc-h)`), cream background with a hairline rule.
- Left: inline mark + wordmark "Rawahil" (Archivo 800, expanded) with "رواحل" small beside it.
- Nav: Fleet, Daily, Monthly, Chauffeur, Branches, FAQ.
- Right: "العربية" link to /demos/car-rental-website-riyadh/ar.html (lang="ar" hreflang), and the button "Book a car".
- Mobile: a "Menu" button (aria-expanded, aria-controls), full-screen sand panel, Esc and link clicks close it, focus returns to the button.

### 7.2 Hero (split, with the booking card)
Left column on cream, right column the photograph (hero image, 4:5, fetchpriority high).
- Eyebrow: "Car rental in Riyadh, since 2011" (fictional)
- H1: **"Riyadh is a driving city. Start with the right car."**
- Lead: "Daily rental, monthly leasing and chauffeurs from five branches across Riyadh. We deliver to your door or to arrivals at King Khalid International Airport, and every price includes VAT."
- Booking card (sand block, overlapping the photo edge on desktop, full width on mobile):
  - Tabs (real tablist with arrow keys): **Daily** / **Monthly** / **Chauffeur**
  - Daily fields: Pick-up (select: Al Olaya branch, Al Malqa branch, Al Rawdah branch, Al Suwaidi branch, Al Aziziyah branch, King Khalid International Airport arrivals, Deliver to my address), Pick-up date, Return date, Driver: Citizen / Resident / Visitor.
  - Monthly fields: Car class, Term (1, 3, 6, 12 months), For: Me / My company.
  - Chauffeur fields: Service (Hourly, Full day, Airport transfer), Date, Passengers.
  - Button: "Show cars and prices" (scrolls to the fleet, applies the chosen mode). A line under it: "No payment now. Free cancellation up to 24 hours before pick-up."
- Under the hero, a thin Najdi crenellation band, then a facts strip (4 items): "From SAR 119 a day" / "Monthly from SAR 2,450" / "Delivery across Riyadh" / "Open daily, 7 am to midnight".

### 7.3 Fleet (with filters)
Headline: **"Eight classes. One honest price on each."**
Intro: "Every car is automatic, under three years old and cleaned between every rental. Prices include 15% VAT and comprehensive insurance with a stated excess. Daily rentals include 300 km a day."
- Price period toggle (segmented buttons): Day / Week / Month. Prices animate between values.
- Filter chips (aria-pressed): All, Economy, Sedan, SUV, Family, Executive, Work.
- Sort select: Lowest price / Most seats.
- Result count, live region: "Showing 8 classes".
- Car cards (no real car makes; class names and specs only, with "or similar" honesty note at the top: "Cars are shown by class. The exact model depends on the branch on the day."):

| Class | Category | Seats | Bags | Day | Week | Month | Deposit |
|---|---|---|---|---|---|---|---|
| City sedan | Economy | 5 | 2 | SAR 119 | SAR 720 | SAR 2,450 | SAR 1,000 |
| Compact SUV | SUV | 5 | 3 | SAR 165 | SAR 990 | SAR 3,200 | SAR 1,500 |
| Midsize sedan | Sedan | 5 | 3 | SAR 179 | SAR 1,080 | SAR 3,450 | SAR 1,500 |
| Family SUV | SUV, Family | 5 | 4 | SAR 239 | SAR 1,450 | SAR 4,600 | SAR 2,000 |
| Seven-seat MPV | Family | 7 | 4 | SAR 269 | SAR 1,620 | SAR 5,100 | SAR 2,000 |
| Double-cab pickup | Work | 5 | Open bed | SAR 219 | SAR 1,320 | SAR 4,100 | SAR 2,000 |
| Large 4x4 | SUV, Family | 7 | 5 | SAR 389 | SAR 2,350 | SAR 7,400 | SAR 3,000 |
| Executive saloon | Executive | 5 | 3 | SAR 449 | SAR 2,700 | SAR 8,900 | SAR 3,000 |

  Each card: class name, category, a simple line drawing silhouette of the body type (inline SVG, ink on sand, no brand), seats, bags, "Automatic", "300 km a day" (monthly: "3,000 km a month"), price for the chosen period, deposit, button "Choose" that fills the booking card and scrolls back to it.
- Filtering animates with GSAP Flip.
- A wide photograph (fleet image) sits above the grid in a terracotta frame.

### 7.4 Three ways to rent (solid colour blocks)
Headline: **"By the day, by the month, or with a driver."**
Three blocks side by side on desktop, stacked on mobile:
- **Daily rental** (cream on terracotta): "From one day to four weeks. 300 km a day included, then SAR 0.60 a km. Add a second driver free if they are your spouse or a family member on the same booking. Return to any branch in Riyadh at no charge." Link: "See daily prices".
- **Monthly leasing** (cream on palm green): "One to twelve months, for residents and companies. Maintenance, tyres, insurance and a replacement car are in the monthly price. Swap to another class once a quarter." Link: "Work out a monthly price".
- **Chauffeur service** (ink on sand): "A driver who knows the city, in Arabic, English or Urdu. Hourly from SAR 120 an hour (four hour minimum), a full ten-hour day for SAR 950, and airport transfers from SAR 260." Link: "Book a chauffeur".

### 7.5 Monthly leasing, for residents and companies (with calculator)
Headline: **"A car on a monthly price, without buying one."**
Two columns: copy left, calculator right. Leasing photograph (woman walking to her SUV in a villa driveway).
- Residents copy: "On an iqama, or between cars? Take any class for one to twelve months. The longer the term, the lower the month: 6% off for three months, 12% off for six, 18% off for twelve. We service the car at your door every 10,000 km."
- Companies copy: "For three to three hundred cars. One contract, one monthly invoice with VAT, and one account manager who answers the phone. Add drivers to any car, move cars between staff, and see every car's kilometres and service dates in a monthly report."
- Calculator (form with no action, all client side): Class (select), Term (radio buttons 1 / 3 / 6 / 12 months), Kilometres a month (3,000 / 4,500 / unlimited, +SAR 0 / +SAR 250 / +SAR 600), Number of cars (stepper 1 to 50). Output (aria-live): "SAR 3,036 a month per car, SAR 36,432 for the term, VAT included." with a line "A company quote also includes a fleet discount from five cars." Button: "Ask for this quote" (blocked by the kit, shows its notice).

### 7.6 Chauffeur service
Palm green block with the chauffeur photograph.
Headline: **"Sit in the back. We know the roads."**
Copy: "For a week of meetings in the financial district, a wedding, or family visiting from abroad. Every driver has at least five years on Riyadh roads, wears a suit, and waits without the meter running for the first 30 minutes."
Price list (definition list):
- Hourly, four hours minimum: SAR 120 an hour, executive saloon
- Full day, ten hours: SAR 950
- Airport transfer, one way: from SAR 260
- Event or delegation, three cars or more: priced per day on request

### 7.7 Airport delivery
Headline: **"Landing at King Khalid International? Your car meets you."**
Airport photograph (handover at an arrivals kerb).
Copy: "Send your flight number when you book. A Rawahil agent waits at arrivals at your terminal with the car, checks your licence there, and you are on the airport road in about fifteen minutes. If your flight is late, we wait."
Three facts: "SAR 75 each way, free on rentals of seven days or more" / "All terminals, every day, every hour" / "Return at the airport or at any branch".
Honesty note in small type: "We deliver to the public arrivals area. Rawahil is not an airport operator or concession."

### 7.8 Branches across Riyadh (stylised map)
Headline: **"Five branches, and a car that comes to you."**
A simple SVG map: a cream field, the ring road drawn as a terracotta loop, Wadi Hanifa as a palm green line, the airport marked to the north. Pins in ochre. A list beside it; hovering or focusing a branch highlights its pin (and the reverse).
- **Al Olaya**, central Riyadh. Daily 7 am to midnight. "Our first branch, two streets from the business district."
- **Al Malqa**, north Riyadh. Daily 7 am to midnight. "Closest to the airport road."
- **Al Rawdah**, east Riyadh. Daily 8 am to 11 pm.
- **Al Suwaidi**, west Riyadh. Daily 8 am to 11 pm.
- **Al Aziziyah**, south Riyadh. Daily 8 am to 11 pm. "Home of the work vehicle yard."
- **King Khalid International Airport**: delivery point at arrivals, around the clock (not a branch).
Line under the map: "Door delivery anywhere inside the Riyadh ring roads: SAR 50, free on monthly rentals."

### 7.9 What you need to rent (requirements tabs)
Headline: **"What to bring, whoever you are."**
Tabs: Citizens / Residents / Visitors (tablist, arrow keys).
- **Citizens**: "Your national ID. A valid Saudi driving licence. A card in your name for the deposit (credit card, or mada debit card for economy to SUV classes). Minimum age 21, or 25 for the executive saloon and large 4x4."
- **Residents**: "Your valid iqama. A valid Saudi driving licence. A card in your name for the deposit. Minimum age 21, or 25 for the executive saloon and large 4x4. Company leasing: your company signs; we only need each driver's iqama and licence."
- **Visitors**: "Your passport with a valid visa or entry stamp. Your home country driving licence, with an International Driving Permit if your licence is not in Arabic or English. GCC licences are accepted as they are. A credit card in your name for the deposit. Minimum age 21."
Common footnote: "We check every document at hand-over and register the rental on the official traffic system before you drive. Deposits are released within five working days of return."

### 7.10 Insurance options (comparison table)
Headline: **"Choose your cover. See the excess before you sign."**
Intro: "Every rental includes the compulsory insurance required in the Kingdom and comprehensive cover. What changes is how much you pay if something happens."

| | Standard (included) | Plus | Full |
|---|---|---|---|
| Price | SAR 0 | + SAR 35 a day | + SAR 59 a day |
| Your excess per incident | SAR 2,500 | SAR 750 | SAR 0 |
| Tyres and windscreen | Not covered | Covered | Covered |
| Replacement car in Riyadh | Within 4 hours | Within 4 hours | Within 2 hours |
| Personal accident for driver and passengers | No | No | Yes |
| Monthly leasing | Included | Included | + SAR 690 a month |

The table becomes stacked cards under 640 px. A line: "Cover is arranged with licensed insurers in the Kingdom. On a live site, the insurer and policy documents are listed here."

### 7.11 How it works (three steps)
Headline: **"Booked in two minutes. Driving in fifteen."**
1. "Book online or by phone. Pick a class, dates and where you want the car."
2. "Show your documents at hand-over. We check them and register the rental."
3. "Drive. Call one number for anything, day or night."

### 7.12 FAQ (accordion, details/summary)
Headline: **"Questions we hear every week."**
1. Do your prices include VAT? "Yes. Every price on this site includes 15% VAT. The total on your booking is the total on your contract."
2. What happens if I go over the kilometres? "Daily rentals include 300 km a day and monthly rentals 3,000 km a month. Extra kilometres are SAR 0.60 each, or you can choose a higher monthly band in advance."
3. Can I drive the car outside Riyadh? "Yes, anywhere in the Kingdom. Tell us before you leave and we note it on the contract. Crossing into another country needs written approval and extra cover."
4. Can someone else drive? "Add any driver who meets the requirements. A spouse or family member on the same booking is free, other drivers are SAR 20 a day."
5. How does the deposit work? "We hold an amount on your card at hand-over, from SAR 1,000 to SAR 3,000 by class. Traffic fines and fuel are settled from it, and the rest is released within five working days."
6. What about traffic fines? "Fines registered during your rental are passed on at cost, with the fine notice attached. We add no handling fee."
7. Can I cancel? "Free up to 24 hours before pick-up. Later than that, we charge one day."
8. Is a child seat available? "Yes, SAR 15 a day, fitted before the car reaches you."
9. Do you offer cars for women drivers with home delivery and hand-over at home? "Yes. Any booking can be delivered and handed over at your door, and you can ask for a female agent for the hand-over in the Al Olaya and Al Malqa areas."

### 7.13 CTA band
Terracotta block with the road photograph (21:9) as a full-bleed band above it.
Headline: **"Your car can be waiting before your flight lands."**
Copy: "Book now, pay at hand-over, cancel free up to a day before."
Buttons: "Book a car" (to the booking card) and "Company leasing" (to 7.5). Phone line shown as text: "+966 11 000 0000, 7 am to midnight".

### 7.14 Footer
Palm green, crenellation border at the top.
- Mark, wordmark, tagline.
- Columns: Rent (Daily, Monthly, Chauffeur, Airport delivery), Help (Requirements, Insurance, FAQ), Branches (five areas), Contact (+966 11 000 0000, hello@rawahil.example, business@rawahil.example, WhatsApp link: all blocked by the kit).
- Design slot: "Licences and registrations" with "Listed here on a live site."
- Language link: العربية.
- Honesty line: "Concept build by Marketlube. Rawahil is a fictional brand: its people, prices and details are made up for this demo." with a link to /projects/car-rental-website-riyadh (target="_top").
- Small print: "© 2026 Rawahil (fictional). Prices in Saudi riyals and include VAT."

## 8. Arabic version (ar.html)

`<html lang="ar" dir="rtl">`, Readex Pro throughout, mirrored layout (logical properties: margin-inline, inset-inline), numbers kept in Western digits for prices (common on Saudi rental sites) with "ر.س" after the amount. Same sections, written in Arabic, not machine translated. Key headlines:
- H1: "الرياض مدينة سيارة. ابدأ بالسيارة المناسبة."
- Fleet: "ثماني فئات، وسعر واضح لكل واحدة."
- Ways: "باليوم، بالشهر، أو مع سائق."
- Leasing: "سيارة بقسط شهري، بدون ما تشتريها."
- Chauffeur: "اجلس في الخلف، الطرق علينا."
- Airport: "واصل مطار الملك خالد الدولي؟ سيارتك تنتظرك."
- Branches: "خمسة فروع، وسيارة توصل لين عندك."
- Requirements: "وش تحتاج للاستئجار، مهما كنت."
- Insurance: "اختر تغطيتك، واعرف قيمة التحمل قبل التوقيع."
- FAQ: "أسئلة نسمعها كل أسبوع."
- CTA: "سيارتك ممكن تكون بانتظارك قبل ما تهبط طيارتك."
- Footer line: "نموذج تصميم من Marketlube. رواحل علامة خيالية: الأشخاص والأسعار والتفاصيل فيها غير حقيقية."
Header link back: "English".

## 9. Features and interactions

- Booking card tabs (ARIA tablist, arrow keys, Home/End), date inputs default to tomorrow and the day after, return date cannot be before pick-up; "Show cars and prices" sets the fleet period (Daily to Day, Monthly to Month) and scrolls with Lenis.
- Fleet filters with Flip, period toggle with a short number roll (transform only), sort, live result count.
- "Choose" on a car fills the booking card's class and scrolls back to it.
- Monthly calculator: instant, client-side, aria-live output.
- Branch map: list and pins linked on hover and focus, keyboard usable.
- Requirements tabs.
- Insurance table to cards under 640 px.
- FAQ with details/summary, smooth height on open where motion is allowed.
- Motion: SplitText line reveals on section headlines, hero photo slow scale from 1.06 to 1 on load, image parallax of at most 6% inside frames, scroll reveals once. All inside gsap.matchMedia "(prefers-reduced-motion: no-preference)". With reduced motion: no Lenis, nothing hidden.
- Mobile menu with focus handling and Esc.

## 10. Trust items and honest handling

| What a real rental site would show | How the concept handles it |
|---|---|
| Customer reviews, star ratings, Google rating | Not shown. Replaced by the three promises (price you see, we bring the car, one call fixes it) and exact terms. |
| Ministry or transport authority licence number, CR number | Design slot in the footer: "Licences and registrations: listed here on a live site." No numbers. |
| Insurer logos and names | Not shown. "Cover is arranged with licensed insurers in the Kingdom. On a live site, the insurer and policy documents are listed here." |
| Airport counter or concession | Not claimed. Delivery to the public arrivals area, with the note that Rawahil is not an airport operator or concession. |
| Car makes and models | Shown by class only with simple silhouettes. Photos have badges and emblems removed (small emblems on wheel hubs and a boot badge retouched), plates unreadable. |
| Corporate client logos | Not shown. Company leasing is described by what is included. |
| Payment provider logos (mada, cards, BNPL) | Not shown as logos; payment is written in text ("credit card, or mada debit card") as a method, with no partnership implied. |
| "Since 2011", fleet size | Fictional, stated as the brand's own and covered by the footer disclaimer. No "largest" or "leading" claims. |
| Official traffic system registration | Described as a practice ("we register the rental on the official traffic system"), no system brand or partnership named. |
| Contact | +966 11 000 0000, hello@rawahil.example, areas only, no building or PO box, no embedded map. |

## 11. Images (generated with Higgsfield nano_banana_pro, 2 credits each, 6 images, no retries)

Raw files: `/private/tmp/claude-501/-Users-althameem-Marketlube-website/6440a47b-db85-4545-a902-9c1b3afe2f63/scratchpad/concepts/car-rental-website-riyadh/raw/`. Converted to `/demos/car-rental-website-riyadh/img/`.

| Name | Ratio | Use | Prompt |
|---|---|---|---|
| hero (webp + avif, 640/1024/1600) | 4:5 (1856 x 2304) | Hero right column, preload, fetchpriority high | Documentary photograph, full-frame camera, 50mm lens, late afternoon natural sunlight in Riyadh. A Saudi man in his thirties wearing a white thobe and a red and white checked shemagh stands beside a clean white mid-size SUV parked in a calm courtyard with warm terracotta-coloured smooth plaster walls and a tall date palm casting soft shadows. He holds a car key in one relaxed hand and looks toward the street with a quiet smile. Real textures, slight dust on the ground, honest colour, shallow depth of field. The SUV has no badge, no logo and no visible number plate. No text, no signs, no watermark, no glow. (Wheel hub emblem retouched.) |
| fleet (640 to 2400) | 16:9 | Fleet section banner | Editorial photograph, full-frame camera, 35mm lens, soft morning light. Three clean unbranded cars parked side by side in a quiet open-air lot in Riyadh: a pearl white compact sedan, a silver family SUV and a dark grey seven-seat minivan, facing the camera at a gentle angle. Behind them a plain sand-coloured wall with simple stepped triangular crenellations along the top in the traditional Najdi style, and one date palm. Real reflections, fine dust, true-to-life paint. Badges removed, grilles plain, number plates blank and unreadable. No people, no text, no signs, no logos, no watermark, no glow. |
| chauffeur (640/1024/1600) | 3:2 | Chauffeur block | Documentary photograph, full-frame camera, 50mm lens, early evening blue hour with soft ambient light, no glow. A Saudi chauffeur in his forties in a neat dark navy suit, white shirt and no tie, short beard, stands holding open the rear door of a polished black executive sedan on a quiet tree-lined boulevard in Riyadh, waiting calmly for a passenger. Modern limestone buildings softly out of focus behind him. Real fabric creases, true skin texture, natural posture. The car has no badge or logo and the number plate is not visible. No text, no signs, no watermark. |
| airport (640 to 2400) | 16:9 | Airport delivery section | Documentary photograph, full-frame camera, 35mm lens, bright midday light filtered through a large concrete canopy at an airport arrivals kerb in Riyadh. A young Saudi delivery agent in a plain sand-coloured polo shirt and dark trousers hands a car key to a traveller, a man in a casual jacket with a carry-on suitcase, beside a clean white unbranded sedan. Polished stone floor, big glass facade blurred in the background. Natural hands, real faces, believable moment. No readable signs, no text, no logos, no airline branding, number plates not visible, no watermark, no glow. (Two wheel cover emblems and a boot badge retouched.) |
| leasing (640/1024/1600) | 3:2 | Monthly leasing section | Documentary lifestyle photograph, full-frame camera, 35mm lens, soft early morning light. A Saudi woman in her thirties wearing a plain black abaya and a dark sand-coloured hijab walks toward a clean pearl white unbranded family SUV parked in the driveway of a modern cream-coloured villa in a quiet Riyadh neighbourhood, a laptop bag on her shoulder, ready for the commute. Bougainvillea over the wall, real concrete and paving textures, calm everyday moment, natural expression. Number plate not visible, no badges or logos, no text, no signs, no watermark, no glow. (Boot script badge and hub emblem retouched.) |
| road (640 to 2400) | 21:9 | Full-bleed band above the CTA | Wide landscape photograph, full-frame camera, 35mm lens, golden hour just before sunset. A straight empty two-lane desert highway outside Riyadh runs toward the long layered limestone cliffs of the Tuwaiq escarpment, with one small white SUV driving away from the camera in the middle distance. Warm terracotta and ochre sand, sparse low desert shrubs, clear pale sky, fine haze, true-to-life colour, real texture. No text, no road signs, no billboards, no logos, no watermark, no glow, no lens flare. |

Alt text:
- hero: "A Saudi man in a white thobe and red checked shemagh holds a car key beside a white SUV in a terracotta-walled courtyard under a date palm."
- fleet: "A white sedan, a silver SUV and a dark grey minivan parked in front of a sand-coloured wall with stepped Najdi crenellations."
- chauffeur: "A chauffeur in a navy suit stands at the rear door of a black sedan on a tree-lined Riyadh street at dusk."
- airport: "An agent in a sand-coloured polo hands a car key to a traveller with a suitcase beside a white sedan under an airport canopy."
- leasing: "A woman in a black abaya and sand hijab walks with a laptop bag toward a white SUV parked outside a cream villa."
- road: "A straight desert highway runs toward the layered cliffs of the Tuwaiq escarpment at golden hour, one white SUV in the distance."

Weight: the six images at the widths a phone loads (640 px, hero at 1024 px for 2x) total well under 1 MB.

## 12. Build (27 Oct 2026)

- Files: `public/demos/car-rental-website-riyadh/index.html` (English), `ar.html` (Arabic, RTL, Readex Pro), `styles.css` (shared, logical properties), `main.js` (shared, reads `lang` and `dir`).
- Own code per page: about 115 KB (English) and 123 KB (Arabic) of HTML, CSS and JS. Mobile page weight in QA: about 0.46 MB.
- Signature interaction: the fleet filter and sort reflow the eight class cards with GSAP Flip; the Day, Week and Month toggle rolls each price. "Choose" on a card fills the booking card and scrolls back to it.
- Other interactions: booking card tablist (arrow keys mirrored in Arabic, Home and End), dates default to tomorrow and the day after, monthly calculator (6, 12 and 18% term discounts; +SAR 0, 250 or 600 km bands; 1 to 50 cars), branch list and map pins linked on hover and focus with "Pick up here", requirements tabs, insurance table that becomes a swipe row of cards under 640 px, FAQ details.
- Motion: SplitText line reveals, curtain wipes on photos (transform only), small parallax, staggered cards, Lenis. All inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`; hidden start states only under the `js-motion` class added in `<head>`.
- Honesty: kit bar and footer line on both pages, all contact links blocked by the kit, no maps or embeds, no reviews, logos, licence numbers or insurer names. The only QA flag is the WhatsApp link (wa.me), which the kit blocks.

## 13. Review and fixes (28 Oct 2026)

A creative director and QA pass on both pages (captures c1, c1-ar, then c2, c2-ar, c3, c3-ar). Interactions were driven in Chrome on temporary test pages (deleted afterwards): filters, sort, Day/Week/Month, Choose, booking tabs with arrow keys and Home, date rules, calculator and stepper limit, quote submit blocked by the kit, Pick up here, branch hover, requirements tabs, FAQ, mobile menu (open, Esc, link click) and Show cars and prices. All passed in English and Arabic at 1440 and 390. A containment check at 360, 375, 390, 414, 600, 768 and 1024 px found nothing spilling out of cards.

Fixed:
- SplitText line masks clipped Arabic descenders (for example in "مع" and "تحتاج"): the masks now have room above and below.
- A global `[hidden]{display:none !important}` stopped Flip from fading out cards that leave on filter: cards are now exempt.
- Car cards: four spec pills wrapped into a ragged second row. Wider cards now show a quiet 2x2 spec list. On phones the price rule spans the card.
- Three ways to rent: text started at different heights because one headline wrapped. The cards now share rows (subgrid).
- Double section padding between Three ways and Monthly leasing (about 280 px of empty cream): removed.
- Chauffeur on desktop: the photo floated in a tall palm block. It now fills the column height and loads a sharper source.
- Airport: the headline ran to five lines in a narrow column. It now sits above the copy and photo like the other sections.
- Booking card on phones: the dates sit side by side (stacked again under 380 px), with a guard against date inputs pushing past the card.
- Branches on phones: the Pick up here button squeezed the text into a narrow column (worst in Arabic). It now sits beside the branch name.
- Facts strip on phones: "From SAR 2,450" wrapped and items drifted. Smaller type, items aligned to the top.
- Najdi crenellation bands were 14 px tall and read as a zigzag. They are now 21 px and read as stepped merlons.
- Eyebrow rule centred between two lines when the eyebrow wrapped: it now aligns to the first line.
- Insurance swipe cards: Plus and Full had no Price row. Added, with "Lower excess" and "No excess" tags as in the table.
- Promise headings were h3 under an h3 title: now h4. Paragraphs use text-wrap: pretty.
- Mobile menu: the page behind the open panel stays out of the tab order (inert).
- Map key: the Branches swatch is now a dot, matching the pins. Removed `decoding="async"` from the LCP image and a stray `aria-hidden="false"`.
- Arabic copy: "الأسعار تشمل ضريبة القيمة المضافة 15% وتأمينًا شاملًا", "ونجري صيانة السيارة عند بابك", "لفئتي السيدان التنفيذية والدفع الرباعي الكبيرة" and "ومجانًا عند التأجير سبعة أيام أو أكثر".

Known and accepted: QA lists the footer WhatsApp link (wa.me) as leaving the site. The brief asks for it, and the kit blocks the click. The fleet photo shows unbadged cars with shapes like common models. The class-only cards and the "or similar" note cover this.

Size after the review: own code about 120 KB for the English page and 128 KB for the Arabic page. Mobile page weight is about 0.47 MB. Mobile page height is 16,250 px.
