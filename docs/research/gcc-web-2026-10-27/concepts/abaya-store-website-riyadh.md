# Concept w03: Sudul, an abaya house in Riyadh (fashion e-commerce)

Concept build by Marketlube. Sudul is a fictional brand: its people, prices and details are made up for this demo.

- Write-up slug: `abaya-store-website-riyadh`
- Demo folder: `public/demos/abaya-store-website-riyadh/` (index.html in English, ar.html in Arabic, RTL; one page each, see section 8 for how the Ramadan, Eid and checkout steps work without inner pages)
- Live URL: `/projects/abaya-store-website-riyadh/live`
- Mark: `/demos/abaya-store-website-riyadh/mark.svg`
- Kit attributes: `<html lang="en" data-concept="abaya-store-website-riyadh" data-concept-brand="Sudul">` on English pages; `<html lang="ar" dir="rtl" data-concept="abaya-store-website-riyadh" data-concept-brand="Sudul" data-concept-brand-ar="سُدول">` on Arabic pages.

## 1. Brand

| | |
|---|---|
| Brand (English) | **Sudul** (said "su-DOOL") |
| Arabic name | **سُدول** |
| Meaning | Sudul is the plural of sadl (سَدْل): the long folds of cloth that are let down and left to hang. Classical Arabic poetry speaks of the night "letting down its sudul" (أرخى الليل سدوله), its veils falling at dusk. For an abaya house it says two things at once: fabric that falls well, and the calm hour when Riyadh cools down. |
| Tagline (EN) | Cut to fall. Made to stay. |
| Tagline (AR) | تنسدل بهدوء، وتبقى معك. |
| Domain used in the demo | sudul.example (hello@sudul.example, orders@sudul.example) |
| Phone and WhatsApp used in the demo | +966 11 000 0000 (reserved all-zero pattern, blocked by the kit) |
| Address used in the demo | Studio and fitting room, Al Malqa, Riyadh (area and city only) |

### Name checks (run 28 Oct 2026 with WebSearch)

| Candidate | Searches | Result |
|---|---|---|
| Dujā (دجى, dusk) | "Duja" abaya; "دجى" عبايات; "Duja" Riyadh OR Saudi company OR store OR brand | **Rejected.** No abaya house found, but Duja Tower is a 53-storey landmark on Sheikh Zayed Road, Dubai, so the name already belongs to a real GCC property. |
| Sadeel (سديل, a let-down veil) | "Sadeel" abaya | **Rejected.** Near-identical to Sadeem Abaya (عبايات سديم), a real abaya shop in Al Munsiyah, Riyadh. |
| Ghasaq (غسق, twilight) | "Ghasaq" abaya OR brand OR store Saudi; "غسق" عبايات; "Ghasaq" company OR perfume OR store OR boutique | Dropped: no business found, but the "gh" opening is hard for English readers and the word sits close to Gissah, a Kuwaiti perfume house sold across the Gulf. |
| Fayy (فيء, shade) | "Fayy" OR "Fai'" abaya brand Riyadh | Dropped: no business found, but there is no stable Latin spelling (Fay, Fai, Fayy, Fei), which hurts search and the domain. |
| **Sudul (سُدول)** | "Sudul" OR "Sudool" abaya OR fashion OR company; "Sudul" Riyadh OR Saudi OR Dubai OR Kuwait OR Doha OR Kerala; "سدول" عبايات OR متجر OR ازياء; "سدول" الرياض; "Sudul" salla OR zid OR instagram abaya; sudul.com OR sudul.sa OR "sudul.store" OR "@sudul" | **Cleared.** No abaya house, store (Salla or Zid listings included), school, contractor or other business under this name or spelling in any GCC country or Kerala, no site found on sudul.com or sudul.sa, no Instagram handle surfaced, and no global brand. The nearest hits are unrelated words: Sadu (the Bedouin weaving craft) and Sudu (a shipping record name). |

Also clear of the existing concept brands (Leyl, Rawahil, Sanbouk, Ilanchira, Corvale, Padavu, Fasht, Matanah, Qirmiz, Hasik, Lanternfield, Mukhappu). Before any real launch the owner would still check the Saudi Business Center and SAIP trademark register directly; those registries are not searchable from here.

## 2. Audience

1. **Working women in Riyadh, 24 to 45**: in offices on King Fahd Road, at KAFD, in hospitals and universities. They buy three to five abayas a year, want one that survives a long day and the car seat, and judge a store on fabric and length before price.
2. **Mothers buying for Ramadan and Eid**: shopping for themselves and for daughters or sisters, often several pieces at once, with a gift box in mind and a hard delivery date before Eid.
3. **Women outside Riyadh** (Jeddah, Dammam, Khobar, Qassim, Abha) who follow Riyadh studios online and need clear delivery days and an easy return.
4. **Gift buyers**: husbands, brothers and friends who do not know the length and need the size guide to answer it for them, plus a gift card that says the length can be exchanged.

## 3. Positioning

A small Riyadh studio that makes calm, well-cut abayas in a few good fabrics, and says everything plainly: the length in inches and centimetres, what the fabric is and how to wash it, the price with VAT already in it, the day it arrives. Not a fast-fashion marketplace, not a couture atelier with hidden prices. Quiet colours, exact information, easy returns.

Three promises, repeated across the site:
- **Six lengths, two widths.** Every piece comes in 52 to 62 inches, so the hem sits where you want it.
- **The price you see is the price you pay.** VAT at 15% is already included, and delivery cost is shown before checkout.
- **Seven days to change your mind.** Returns follow the Saudi E-Commerce Law, and we collect them free.

## 4. Voice

Warm, precise and unhurried. Short sentences, real details (the fabric weight, how the sleeve sits, the hour the courier leaves). Never "luxurious", "exclusive", "must-have", never hype. Talks the way a good tailor talks to a regular customer. Numbers wherever they help.

Arabic is written first, not translated: Modern Standard Arabic with a soft Najdi warmth in headlines only (for example "حيّاك" in the help band, "توصلك اليوم" for same-day delivery), addressing the reader in the feminine (اختاري، اطلبي). English mirrors the meaning, not the words.

## 5. Palette

| Hex | Name | Role |
|---|---|---|
| `#F7F5F2` | Chalk | Page background; text on Mauve and Kohl blocks |
| `#151314` | Kohl | Body text and headings on Chalk (18:1); the dark spread blocks; footer |
| `#7A5C6B` | Mauve dusk | Lead block colour: hero caption column, CTA band, buttons, mark. Chalk text on it is 5.4:1 (AA). |
| `#A3A89A` | Sage grey | Secondary blocks: size guide, delivery panel, swatch ring. Kohl text on it is 7.6:1. |
| `#E9E3E5` | Mist | Quiet tint for cards, table stripes, the bag drawer |
| `#A88F55` | Thread gold | Thin rules (1px), the swatch selected ring, and price text on Kohl only (5.9:1). Never text on Chalk. |
| `#76622F` | Thread gold, deep | Price text on Chalk and Mist (5.4:1 on Chalk) |

Rules: solid colour blocks only. No gradients, glows, glass or shadows beyond a 1px rule. Gold appears as thread: rules, prices, the selected swatch ring, never as a fill. Photographs sit in plain 4:5 frames with no rounded corners.

## 6. Fonts (Google Fonts, preconnect, display=swap)

- **Italiana** (400): Latin display. Headings, look numbers, the "Sudul" wordmark. Set large (clamp 2.6rem to 6.5rem) with letter-spacing 0.01em; never below 1.5rem because it is a thin face.
- **Manrope** (400, 500, 600, 700): Latin body, UI, prices, tables.
- **Alexandria** (300, 400, 600): Arabic headings and the Arabic wordmark سُدول (used in the English header too).
- **Tajawal** (400, 500, 700): Arabic body and UI on Arabic pages.

Per page the load stays inside "two families plus an Arabic face": English pages load Italiana, Manrope and Alexandria (Alexandria only for the Arabic wordmark, subset with `text=سُدول` to keep it tiny). Arabic pages load Alexandria and Tajawal, plus Italiana subset to the Latin wordmark letters (`text=Sudul`).

Type scale: fluid clamp() steps from 0.875rem to 6.5rem. Display line height 1.0 to 1.08, body 1.65 (1.8 for Arabic body).

## 7. Homepage sections and copy (index.html, mirrored in ar.html)

### 7.1 Header and nav
Sticky under the kit bar (`top: var(--mlc-h)`), Chalk background, a 1px Thread gold rule underneath.
- Left (right in RTL): inline mark + wordmark "Sudul" in Italiana, with "سُدول" small in Alexandria beside it.
- Nav: Shop, Lookbook, Ramadan, Eid, Size guide, Delivery and returns. Language switch "العربية" / "English". Bag button with a count ("Bag, 0").
- Mobile: a "Menu" button (aria-expanded, Esc closes, focus returns to the button) opens a full-height Chalk panel with the same links set large in Italiana, the language switch and the WhatsApp line.

### 7.2 Hero (spread 00)
Two-column spread on desktop: left a 4:5 frame with the hero photograph (the mauve open abaya in the Najdi courtyard), right a Mauve caption column. On mobile the photo leads, the caption follows on Mauve.
- Eyebrow: "Autumn 2026, Riyadh"
- H1: **Abayas that fall the way they should.**
- AR H1: **عبايات تنسدل كما ينبغي.**
- Body: "Crepe, linen and nida, cut in our Al Malqa studio in six lengths from 52 to 62 inches. Every price includes 15% VAT. Same-day delivery in Riyadh, two to five days everywhere else."
- Buttons: "Shop the collection" (primary, Chalk on Kohl) and "Find your length" (text link with a gold underline).
- Caption column footer: "Look 01. Asr open abaya in mauve crepe, 56 in. SAR 489, VAT included." The price is set in Chalk on Mauve, with a 1px Thread gold rule above it (gold is never used as text on Mauve).

### 7.3 Three promises (thin band)
Three short columns separated by gold hairlines, on Chalk:
- "Six lengths, two widths." / "52 to 62 inches, with a regular and a roomy cut."
- "VAT is already in the price." / "What you see on the tag is what you pay at checkout."
- "Seven days to change your mind." / "We collect returns free, anywhere in the Kingdom."

### 7.4 Lookbook: one look per screen
Headline: **The autumn edit, four looks.** AR: **مختارات الخريف، أربع إطلالات.**
Each look is a full-width spread: the 4:5 photo on one side, a narrow caption column on the other (photo side alternates; in RTL the alternation mirrors). Caption column holds: look number in Italiana, piece name, one line on how it wears, fabric, lengths, price VAT included, swatches, "View piece".
- **Look 01, Asr open abaya** (`look-asr`, the sandstone colonnade, mauve crepe): "An open abaya for the hour after work. Matte crepe that moves when you walk and does not cling in the heat." SAR 489.
- **Look 02, Najd closed abaya** (studio image, kohl crepe): "Closed front, wide straight sleeves with a piped cuff. The one you reach for on a full day of meetings." SAR 549.
- **Look 03, Rawdah linen abaya** (Eid image, sage linen): "Washed linen that softens with every wash. Worn open over a cream dress, with a cotton knit wrap for cooler mornings." SAR 529.
- **Look 04, Qamra embroidered abaya** (`look-qamra`, a close studio crop that shows the black-on-black sleeve embroidery, kohl crepe with tone-on-tone sleeve embroidery): "Hand embroidery along the sleeve hem, black on black, so it shows only up close. Part of the Ramadan edit." SAR 790.
Interaction: on desktop each spread pins briefly while the caption column slides in (ScrollTrigger, once), and a small "01 / 04" counter in the margin updates. Reduced motion: plain stacked spreads.

### 7.5 Shop the pieces (product grid)
Headline: **Six pieces, each in six lengths.** AR: **ست قطع، كل قطعة بستة أطوال.**
Filter chips (buttons, aria-pressed): All, Open, Closed, Linen, Ramadan, Eid.
Product cards (4:5 image, name, fabric line, price, swatches, length select, "Add to bag"):

| Piece | Fabric | Colours (swatches) | Price (SAR, VAT included) | VAT inside the price |
|---|---|---|---|---|
| Asr open abaya | Matte crepe, 190 g/m², unlined | Mauve dusk, Kohl, Sage | 489 | 63.78 |
| Najd closed abaya | Heavy crepe, 220 g/m², half-lined in cupro at the shoulders | Kohl, Ink blue | 549 | 71.61 |
| Rawdah linen abaya | Washed linen, 170 g/m², unlined | Sage, Sand, Chalk | 529 | 69.00 |
| Qamra embroidered abaya | Matte crepe with tone-on-tone hand embroidery at the sleeve hem, fully lined in viscose | Kohl, Mauve dusk | 790 | 103.04 |
| Sahw everyday abaya | Nida, 150 g/m², unlined | Kohl, Stone | 389 | 50.74 |
| Fajr Eid set | Washed linen abaya with a cotton voile inner dress | Sage with Chalk, Mauve with Chalk | 890 | 116.09 |

Every price line reads "SAR 489, VAT included" with a small "i" toggle that expands "Includes SAR 63.78 VAT at 15%". Swatches are real buttons with the colour name as their accessible label; picking one updates the photo (where we have it) and the name under the price. The length select lists 52, 54, 56, 58, 60 and 62 inches with centimetres in brackets. "Add to bag" opens the bag drawer.

Every card leads with its own studio photograph (`p-asr` to `p-fajr`: same white backdrop, same light, full length from the shoulders down so the hem and feet show, which is what a length-led store needs). Colours without a photograph show a solid colour card with the colour name and the line "This shade is photographed on a live store"; the Qamra mauve colour shows a crop of the fabric close-up. Arabic names of the pieces: عصر، نجد، روضة، قمرة، صحو ("clear sky", not سهو, which means a lapse), فجر.

### 7.6 Fabric, lining and care
Headline: **What each piece is made of, and how to keep it.** AR: **ممّ صُنعت كل قطعة، وكيف تعتنين بها.**
Left: the fabric close-up (4:5). Right: an accordion (button + aria-expanded) with one panel per piece:
- **Asr, matte crepe.** Polyester crepe with a dry hand and no shine. Unlined. Hand wash cold or machine wash at 30°C on a delicate cycle inside a laundry bag. Hang to dry in shade. Low iron on the reverse.
- **Najd, heavy crepe.** Weightier crepe that holds a clean line. Half-lined at the shoulders in cupro so it slides over sleeves. Dry clean recommended; otherwise hand wash cold. Steam rather than iron.
- **Rawdah, washed linen.** 100% linen, pre-washed so it will not shrink further than 1%. Machine wash at 30°C, line dry, iron while slightly damp. Creases are part of linen; they soften with wear.
- **Qamra, crepe with hand embroidery.** Fully lined in viscose. Dry clean only, to protect the embroidery. Store on a padded hanger, embroidery facing in.
- **Sahw, nida.** Light, soft nida that drapes close. Unlined. Machine wash at 30°C, delicate cycle. Dries in an hour indoors.
- **Fajr set, linen with cotton voile.** Wash the two pieces separately at 30°C. The voile inner dress can be ironed on medium.
Footer note: "All pieces are cut and finished in our Al Malqa studio. Fabrics are sourced from mills we name on the product page of a live site."

### 7.7 Size guide (Sage block)
Headline: **Choose by length, not by letter.** AR: **اختاري بالطول، لا بالمقاس.**
Intro: "Measure from the top of your shoulder, beside the neck, straight down to where you want the hem, wearing the shoes you wear most. Most women choose a hem that just touches the top of the foot."
Table (in and cm, with a suggested height range):

| Length | cm | Suits a height of about |
|---|---|---|
| 52 in | 132 cm | 150 to 154 cm |
| 54 in | 137 cm | 155 to 159 cm |
| 56 in | 142 cm | 160 to 164 cm |
| 58 in | 147 cm | 165 to 169 cm |
| 60 in | 152 cm | 170 to 174 cm |
| 62 in | 157 cm | 175 to 180 cm |

Widths: "Regular fits chest up to 110 cm; Roomy fits chest up to 124 cm. Open styles (Asr, Rawdah) come in one relaxed width."
Sleeve notes: "Sleeves are 60 cm from the shoulder seam on 52 to 56 inch lengths and 63 cm on 58 to 62. Najd and Qamra have a wide straight sleeve (36 cm opening) that sits over a watch; Sahw has a narrower 28 cm cuff with a hidden snap."
Interaction: "Find your length" calculator: a height input in cm (with an inch toggle) and a heel choice (flat, low, high); it returns the suggested length and why ("At 163 cm in flats, 56 inches lands just on the top of the foot."). Pure client-side, nothing stored.
Custom length line: "Between two lengths, or taller than 180 cm? We cut to your measurement for SAR 60 and two extra working days. Custom-length pieces are made to your specification, so they cannot be returned for change of mind (see Returns)."

### 7.8 Ramadan edit (Kohl spread, opens the shop filtered to Ramadan)
Image: the Ramadan courtyard at dusk.
Headline: **For the evenings of Ramadan.** AR: **لأمسيات رمضان.**
Copy: "Deep kohl crepe, embroidery you only notice up close, sleeves that stay clear of the plate at iftar. Order by the 20th of Sha'ban for delivery before the first night."
Pieces listed: Qamra embroidered abaya, Najd closed abaya in Kohl, Sahw everyday abaya for taraweeh. Prices in Thread gold on Kohl.
Button: "Shop the Ramadan edit" (scrolls to the shop and presses the Ramadan filter chip).

### 7.9 Eid edit (Chalk spread with Sage caption, opens the shop filtered to Eid)
Image: the Fajr Eid set studio photograph (`p-fajr`); the garden courtyard picture is Look 03, so no editorial photograph repeats on the page.
Headline: **Eid, in linen and light.** AR: **العيد، بالكتان والنور.**
Copy: "Sage and sand linen for Eid morning visits, and the Fajr set with its own inner dress. Gift wrapping is free on Eid orders placed before the 25th of Ramadan."
Order-by table: "Riyadh: order by the 28th of Ramadan. Other cities: order by the 24th of Ramadan." (Dates written as rules relative to the Hijri month, so the demo never shows a stale calendar date.)
Button: "Shop the Eid edit" (scrolls to the shop and presses the Eid filter chip).

### 7.10 Gift wrapping
Image: the cream box with the mauve abaya and sage ribbon.
Headline: **Wrapped by hand, with a card you write.** AR: **تغليف يدوي، وبطاقة بكلماتك.**
Copy: "A cream box, unprinted tissue and a sage cotton ribbon, SAR 25. Write your message at checkout and we copy it by hand onto the card. Prices are never inside the box, and the gift receipt lets her exchange the length within seven days."
Interaction: a gift toggle in the bag drawer adds the line "Gift wrapping, SAR 25" and opens a 200-character message field (with a live count).

### 7.11 Delivery and payment (two-column Sage and Chalk block)
Headline: **When it arrives, and how you pay.** AR: **متى تصلك، وكيف تدفعين.**
Delivery table:

| Where | When | Cost |
|---|---|---|
| Riyadh | Same day for orders before 1 pm, Sunday to Thursday. Otherwise next working day. | SAR 25, free over SAR 400 |
| Jeddah, Makkah, Madinah, Dammam, Khobar, Dhahran | 2 to 3 working days | SAR 35, free over SAR 600 |
| All other cities and towns in the Kingdom | 3 to 5 working days | SAR 35, free over SAR 600 |
| Custom length | Add 2 working days to the above | As above |

Note: "Friday and Saturday orders leave on Sunday. During the last ten days of Ramadan we add a Saturday courier run in Riyadh."
Payment (text only, no logos): "Pay with mada, Visa, Mastercard or Apple Pay. Split into four interest-free instalments with a licensed instalment provider, chosen at checkout. Or pay cash on delivery for orders up to SAR 1,500 (SAR 15 fee, card on delivery accepted)."
VAT line: "All prices include Value Added Tax at 15%, as set by the Zakat, Tax and Customs Authority (ZATCA). Your tax invoice comes by email with our VAT number."

### 7.12 Returns and cancellation
Headline: **Seven days to change your mind.** AR: **سبعة أيام لتغيّري رأيك.**
Copy, written to the E-Commerce Law issued by Royal Decree No. M/126 (7/11/1440H, 10 July 2019) and its Implementing Regulations:
- **Change of mind, seven days.** "You can return any piece within seven days of receiving it, as long as it is unworn, unwashed and has its tags. Tell us on WhatsApp or from your order page, and a courier collects it free anywhere in the Kingdom. The refund goes back to your original payment method within five working days of the piece reaching us. Cash on delivery orders are refunded by bank transfer."
- **Late delivery, fifteen days.** "If your order has not reached you within fifteen days of ordering, or by the date we agreed with you, you can cancel it and we refund everything you paid, delivery included, unless the delay was caused by force majeure. If we expect a delay we tell you first."
- **Cancel before it ships.** "You can cancel any order free before it leaves the studio."
- **What cannot be returned for change of mind** (the law's exception for goods made to the consumer's specifications): "Custom-length pieces and pieces with personalised embroidery are cut for you, so the seven-day return does not apply to them."
- **Faults are always covered.** "If a piece arrives damaged, faulty or not as described, we replace or refund it whatever its length, even after the seven days. Faults are a separate right from the change-of-mind return."
- Sources line (small): "Saudi E-Commerce Law, Royal Decree M/126 of 2019; ZATCA for VAT at 15%. This summary is written for the demo; a live store would have its policy reviewed by a Saudi lawyer."
Build note: the law's exceptions were checked against Saudipedia's summary of the law and Mondaq's legal note (custom-made products, newspapers, magazines and books, software and recordings, catering and transport). Only the "made to your specification" exception applies to an abaya store. Who pays the return shipping was not confirmed at source, so the store chooses to collect returns free and the site makes no claim about the law on that point.

### 7.13 Help band (CTA band, Mauve)
Headline: **Not sure about the length? Ask us.** AR: **محتارة في الطول؟ حيّاك نساعدك.**
Copy: "Send your height and the shoes you wear most, and a stylist in our Riyadh studio replies on WhatsApp, Sunday to Thursday, 10 am to 10 pm, and after taraweeh in Ramadan."
Buttons: "Chat on WhatsApp" (wa.me link with the all-zero number, blocked by the kit) and "Email the studio" (hello@sudul.example).

### 7.14 Footer (Kohl)
- Mark and wordmark, the tagline in both languages.
- Columns: Shop (Asr, Najd, Rawdah, Qamra, Sahw, Fajr set), Help (Size guide, Delivery, Returns and cancellation, Gift wrapping, Care), Studio (Al Malqa, Riyadh; Sunday to Thursday 10 am to 10 pm by appointment; +966 11 000 0000; hello@sudul.example).
- Store details panel, each a labelled gap in a dashed box:
  - "Commercial Registration (CR): shown here on a live store"
  - "VAT registration number: shown here on a live store"
  - "Saudi Business Center listing: shown here on a live store"
- Payment methods as text: "mada, Visa, Mastercard, Apple Pay, instalments, cash on delivery."
- Line: "Prices in Saudi riyals, VAT included at 15%."
- Concept line: "Concept build by Marketlube. Sudul is a fictional brand: its people, prices and details are made up for this demo." linking to `/projects/abaya-store-website-riyadh` (target="_top").
- Robots: every page carries `<meta name="robots" content="noindex, nofollow">`.

## 8. Inner pages (not built: the concept is one page per language)

Review on 28 Oct 2026: links to ramadan.html, eid.html and checkout.html returned 404, so the concept stays one page per language. The Ramadan and Eid buttons open the shop with that filter on, and the bag's Checkout button shows the demo confirmation inside the drawer ("Demo order SD-DEMO-0001 confirmed. Nothing was charged and nothing was sent: Sudul is a concept build by Marketlube."); it is disabled while the bag is empty. The plans below stay as the brief for a fuller build.


- **ramadan.html / ramadan-ar.html**: Kohl page. Hero with the Ramadan image, headline "For the evenings of Ramadan.", three pieces with full detail (fabric, care, lengths, price), the order-by rule, a short "Iftar to taraweeh" styling note ("Najd in Kohl with a crepe shawl for iftar with family; Sahw for the walk to taraweeh, light enough for a warm night and quick to wash"), gift wrapping reminder, help band, footer.
- **eid.html / eid-ar.html**: Chalk and Sage page. Hero with the Eid image, headline "Eid, in linen and light.", Rawdah and the Fajr set with all colours, the order-by table for Riyadh and other cities, free gift wrapping before the 25th of Ramadan, the gift box image, footer.
- **checkout.html / checkout-ar.html**: three steps on one page (Details, Delivery, Payment), a summary column with lines for each piece (name, colour, length), gift wrapping, delivery, and "Total, VAT included" with the VAT amount shown below it. Payment choices are radio buttons labelled in text: mada, card, Apple Pay, instalments, cash on delivery (adds SAR 15). The form has no action; the "Place order" button shows a demo confirmation panel: "Demo order SD-DEMO-0001 confirmed. Nothing was charged and nothing was sent: Sudul is a concept build by Marketlube." The kit intercepts submit as well.

## 9. Features and interactions

1. Bag drawer (dialog with focus trap, Esc closes, returns focus): line items, length and colour per line, quantity stepper, gift toggle with message, subtotal VAT included, delivery estimate by city select (Riyadh / main cities / other), "Checkout". State lives in `sessionStorage` with try/catch, so the page still works without it.
2. Swatches (radio group semantics, arrow keys move between colours) that swap the image or the swatch block.
3. Length select with inch and cm, and the "Find your length" calculator.
4. Filter chips with Flip animation on the grid (reduced motion: instant).
5. VAT "i" toggle on every price (button, aria-expanded).
6. Lookbook spreads: SplitText line reveals on look titles, ScrollTrigger pin on desktop only, counter; once: true everywhere.
7. Language switch keeps the same section (#hash) between index.html and ar.html.
8. Mobile menu with aria-expanded and Esc.
9. Lenis smooth scroll on motion-allowed devices, off with reduced motion; `window.lenis` exposed.
10. RTL mirroring done with logical properties (margin-inline, inset-inline, text-align: start), so spreads flip correctly; numbers and SAR prices stay left-to-right inside `<bdi>`.

## 10. Trust items and how each is handled honestly

| What a real abaya store shows | On Sudul |
|---|---|
| Commercial Registration number | Labelled gap: "shown here on a live store". No number. |
| VAT registration number and ZATCA QR on invoices | Labelled gap. ZATCA is cited only for the 15% rate, never as an endorsement. |
| Saudi Business Center (formerly Maroof) badge or listing | Labelled gap, no badge. |
| "Saudi Made" logo | Not shown. The copy says "cut and finished in our Al Malqa studio" only. |
| Payment logos (mada, Apple Pay, BNPL providers) | Text names only; the instalment provider is not named ("a licensed instalment provider, named at checkout on a live store"). |
| Reviews, star ratings, review counts, "bestseller", "sold out in hours" | None. Product cards show fabric, care and lengths instead. |
| Influencer or celebrity wear | None. |
| Return and cancellation policy | Written to the E-Commerce Law (Royal Decree M/126 of 2019) with the source named and a note that a live store would have it legally reviewed. |
| Fabric mills and certifications | No mill names or certificates; "named on the product page of a live site". |
| Models | Generated images, shot from behind or cropped at the shoulder; no faces, no resemblance to real people. |
| Contact | +966 11 000 0000, hello@sudul.example, Al Malqa, Riyadh only. No map embed; a small stylised SVG of north Riyadh districts (Al Malqa, Hittin, Al Yasmin) marks the studio. |
| Checkout | Ends in a demo confirmation; nothing is collected. |

## 11. Images (generated 28 Oct 2026 with Higgsfield nano_banana_pro, 2k, 4:5; 6 jobs, 12 credits, no retries)

All converted with `scripts/agent-tools/demo-images.mjs` into `public/demos/abaya-store-website-riyadh/img/` (WebP 640, 1024, 1600 and full width; the hero also as AVIF). Raw files in the session scratchpad under `concepts/abaya-store-website-riyadh/raw/`.

| Name | Use | Alt text | Prompt (summary of the full prompt) |
|---|---|---|---|
| `hero` (AVIF + WebP, 1808 x 2256, cropped 24 px to remove a dark film border) | Hero spread only | A woman seen from behind walks through a sunlit mud-brick courtyard in a long mauve crepe open abaya and dark shawl, palm shadows on the wall. | Woman from behind in a Najdi courtyard in Riyadh, late afternoon, dusty mauve matte crepe open abaya over a cream dress, black chiffon shawl, sand mud-plaster walls with triangular openings, carved wooden door, palm shadow, low golden side light, 50 mm f/2.8, film grain, no text or logos. |
| `look-kohl` (1611 x 2014, cropped to remove the head and a light stand) | Look 02 Najd; product card | A long soft-black crepe abaya with wide piped sleeves, worn by a woman shown from the shoulders down in three-quarter back view against a white studio wall. | Seamless chalk-white studio, three-quarter back view cropped at the shoulder, closed abaya in deep soft-black matte crepe with wide straight sleeves and piped edge, soft window light, 50 mm, editorial lookbook, no face. |
| `eid` (1613 x 2016, cropped to remove the chin and hair) | Look 03 Rawdah | A sage linen open abaya over a cream dress, caught by a breeze in a shaded courtyard with olive trees and a stone bench. | Morning garden courtyard with olive trees and a pale stone bench, woman framed from the shoulders down, sage-grey washed linen open abaya over a cream dress, cream wrap, dappled sunlight, 50 mm f/2.8. |
| `ramadan` (1856 x 2304) | Ramadan spread | At dusk in a limestone courtyard, a woman in a long black abaya and shawl stands with her back to us near an arched wooden door, a candle lantern on the ledge and dates on a low table. | Riyadh home courtyard after sunset, blue dusk sky, woman from behind at an arched doorway, deep black crepe abaya with tone-on-tone sleeve embroidery, small brass candle lantern (not glowing), carpet runner, dates in a ceramic bowl, 35 mm f/2. |
| `fabric` (1856 x 2304) | Fabric and care section; crops for product cards without their own photo | Folds of black crepe, sage linen and mauve crepe on a white linen table, the mauve cuff edged with fine gold-toned embroidery. | Close-up of abaya fabrics in soft folds on a chalk linen table: black matte crepe, sage washed linen, dusty mauve crepe with a cuff showing tone-on-tone embroidery in muted gold thread and a piped hem, north window light, 50 mm macro. |
| `gift` (1856 x 2304) | Gift wrapping section; Eid page | An open cream gift box holding a folded mauve abaya in ivory tissue, with a sage ribbon, a blank folded card and an olive sprig on a stone table. | Top-down on a pale stone table, open plain cream gift box with a folded dusty mauve crepe abaya in unprinted ivory tissue, sage cotton ribbon, blank folded card, dried olive sprig, morning daylight, no text or logos. |

Review notes: all six checked at full size. No text, logos, signage or warped geometry; hands are natural. Two needed crops for honesty and taste (the studio model's hair and the Eid model's chin were in frame; both now cropped at the shoulder), and the hero had a dark film-frame border that is cropped out. In the Eid picture the "shawl" rendered as a cream cotton knit wrap, so the copy calls it that.

## 12. Build checklist for the page builder

- Kit first in `<head>`, robots noindex, footer concept line, own sticky header at `top: var(--mlc-h)`.
- Absolute paths (`/demos/abaya-store-website-riyadh/...`). Self-hosted GSAP 3.15.0, ScrollTrigger, SplitText, Flip, Lenis 1.3.26 from `/demos/_vendor/`.
- Motion class added by an inline head script only when `prefers-reduced-motion: no-preference`; all reveals `once: true`; transform and opacity only.
- Hero preload with `imagesrcset` (AVIF), `fetchpriority="high"`; everything else lazy and async.
- No em dashes, no "best", "leading", "top", "world-class", no Xale, no CRM.
- Page weight under 2.5 MB on mobile; own HTML, CSS and JS under 140 KB.

### Review round (28 Oct 2026): seven more images, 14 credits

The first build used six photographs for fifteen picture slots, so the hero, the Eid picture and the Ramadan picture each appeared three times (hero, Look 01 and the Asr card, and so on) and two product cards showed only fabric. Seven nano_banana_pro jobs (4:5, 2k) were added; two more (a new Rawdah and a new Qamra look) failed for lack of credits, so Look 04 uses a crop of the Qamra studio picture instead.

| Name | Use | Prompt (summary) |
|---|---|---|
| `look-asr` (1856 x 2304) | Look 01 Asr | Pale sandstone colonnade of a calm contemporary Riyadh building, late sun, deep column shadows; woman from behind in a long mauve crepe open abaya over a cream dress, black chiffon shawl, tan leather tote; 35 mm, film grain, no signage. |
| `p-asr`, `p-najd`, `p-rawdah`, `p-qamra`, `p-sahw`, `p-fajr` (each cropped to 1651 x 2064 from the top to remove the chin and hair) | Product cards; `p-fajr` also the Eid spread | One studio template: seamless warm chalk-white backdrop, soft window light from the left, woman facing camera, framed from below the collarbone to the floor so the hem and flat beige slides show, 70 mm f/8; only the garment line changes per piece. |
| `look-qamra` (1160 x 1450, a crop of `p-qamra`) | Look 04 Qamra | Torso, wide sleeves and hands, with the black-on-black sleeve embroidery visible. |
