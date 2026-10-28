# Concept w06: Dayyin Jewellers, gold and pearl jeweller in Manama, Bahrain

Write-up slug: `jewellery-website-bahrain`. Demo folder: `public/demos/jewellery-website-bahrain/`. Live URL: `/projects/jewellery-website-bahrain/live`.

Concept build by Marketlube. Dayyin Jewellers is a fictional brand: its people, prices and details are made up for this demo.

## 1. Brand

| Item | Value |
| --- | --- |
| Brand | Dayyin Jewellers (logo wordmark: Dayyin) |
| Arabic name | مجوهرات ديّين (logo lockup uses ديّين, set in Aref Ruqaa) |
| Meaning | The *dayyin* (الديّين) is the net bag of rope a pearl diver hung around his neck. On each dive he filled it with oysters, then it was hauled up and opened on deck, in front of everyone. The idea for the shop: what you buy is opened, weighed and counted in front of you. |
| Tagline | Weighed in front of you. |
| Arabic tagline (footer) | يُوزن أمامك |
| Location | Manama Souq, near Bab Al Bahrain, Manama (area and city only) |
| Contact (demo-safe) | +973 0000 0000, hello@dayyin.example, WhatsApp link to +973 0000 0000 (blocked by the kit) |

### Name checks (28 Oct 2026)

Candidates, all drawn from Gulf pearling and gold-trade words:

| Candidate | Result |
| --- | --- |
| Hayrat (the pearl beds) | Rejected. The Fasht concept (c07) already found it one letter from Hayat Institute in Dubai, and the Hayrat Foundation is a real Turkish education and aid body. |
| Mithqal (the old unit for weighing gold, about 4.25 g) | Rejected. "Mesghal (مثقال)" is a live gold-price app on the App Store, and the word is in use for gold-trading products; too close for a gold brand. |
| Jiwan (a fine pearl grade) | Rejected. No jeweller found under that exact name, but Jiwan, Jeevan and Jivan are common Indian personal and shop names, so a Kerala or Gulf shop by a near-identical name is too likely. |
| Lulwa, Danat | Not considered: common names, and Danat is Bahrain's national pearl institute. |
| **Dayyin (the diver's net bag)** | **Chosen.** No jeweller, shop, school, academy, contractor or rental firm by that name in Bahrain, the wider GCC or Kerala, no near-identical name, no global brand, nothing on the likely domain. |

Searches that cleared Dayyin:

1. `"Dayyin" OR "Al Dayyin" jewellery OR company OR restaurant`: no entity named Dayyin; nearest hits were Yiwu Danyin (a Chinese e-commerce trademark owner) and DY Jewelry, neither close in a Gulf context.
2. `"Dayyin" Bahrain OR Manama OR Kerala OR dayyin.com`: nothing named Dayyin and no site on dayyin.com; results were general Bahrain and Kerala news.
3. `"Dayyin" Dubai OR Riyadh OR Doha OR Kuwait OR Muscat OR Instagram`: no business or account by that name; only generic influencer and hashtag lists.
4. `"Jiwan" jewellers OR jewellery OR gold Bahrain OR Dubai OR Kuwait OR Doha` (Bahrain jeweller listings for the industry check): the Manama souk names that surface are Al Zain, Asia, Liali, Jawhara, Malabar and Joyalukkas; none is close to Dayyin.

Not checked: Sijilat (Bahrain's commercial register) needs an interactive search, so it could not be queried from here. The web, listings and domain checks above found nothing; a live build would confirm on Sijilat before launch.

## 2. Audience

- Bahraini families buying for a wedding: the bride, her mother and sisters choosing the set; the groom's family buying the gold for the *dazza* (the gifts sent to the bride before the wedding). They know gold, they ask for the rate first, and they compare making charges shop by shop.
- Expatriate residents of Manama, Juffair and Riffa (Indian, Pakistani, Filipino, Egyptian, British) buying 22K and 21K for themselves or to take home, who want the weight and the charge printed before they walk in.
- Saudi visitors from the Eastern Province who cross the causeway at weekends to shop the souk, often on a Thursday evening or a Friday afternoon.
- Pearl buyers, a smaller and more particular group: they want to know what kind of pearl they are holding, not a story.

What they care about: today's rate per gram, the making charge on its own line, VAT shown before the till, whether old gold can be exchanged, and whether someone will hold a set for them.

## 3. Positioning

A souk jeweller that prints the arithmetic. Every piece on the site, and on the velvet in the shop, carries a small receipt: code, karat, weight in grams, gold value at today's rate, making charge, VAT and total, in dinars to the fils. Most shops in the souk will tell you all of this if you ask; Dayyin's point is that you never have to ask. The rest follows from the name: pieces weighed on the counter in front of you, old gold tested in front of you, pearls described plainly as natural or cultured.

## 4. Voice

Calm, exact and warm, like a jeweller who has served the same families for years and does not need to sell hard. Short sentences. Numbers before adjectives. British spelling. No em dashes, no superlatives, no "since" dates, no claims about anyone else's verification. The site never says "certified", "guaranteed natural" or "hallmarked"; it says "weighed", "tested in front of you" and "printed".

Sample lines: "Karat, grams, making charge. Then VAT. Then the total." / "The rate is set once each morning and printed with the time." / "We weigh your old gold on the same scale, in front of you."

## 5. Palette

| Token | Hex | Role |
| --- | --- | --- |
| `--velvet` | `#121011` | Main dark block (hero, pieces, exchange), body text on light blocks (15.7:1 on bone) |
| `--bone` | `#EFE9DF` | Page background and text on dark blocks |
| `--lapis` | `#233C7A` | The one deep colour block: bridal and dowry section, the CTA focus ring on dark (bone on lapis 8.7:1) |
| `--oyster` | `#D9D4CC` | Alternate light block (price explainer, custom orders, receipts on bone) |
| `--rose` | `#B7826B` | The only metallic, always flat: the mark, hairline rules, the rate figures and receipt totals on velvet (5.8:1 on velvet). Never used as text on bone or lapis. |
| `--rose-ink` | `#8A5843` | Rose-toned text and links on bone (4.9:1) |
| `--muted` | `#5C5450` | Secondary text on bone (6.1:1) and oyster (5.0:1) |
| `--muted-dark` | `#A9A29C` | Secondary text on velvet (7.5:1) |

Rules: solid blocks only. No gradients, no shadows beyond a 1 px rule, no sparkle, glints or glows on the gold. Rose gold appears as flat colour or a 1 px line, never as a metallic gradient. The photographs carry the shine.

## 6. Typography

| Use | Family | Weights | Notes |
| --- | --- | --- | --- |
| Display (headings, wordmark, piece names, big rate figures) | Cormorant Garamond | 500, 600, italic 500 | Large and tight: h1 at `clamp(2.6rem, 1.6rem + 4.6vw, 5.6rem)`, line-height 1.02. |
| Body, tables, forms, receipts | Mulish | 400, 600, 700 | `font-variant-numeric: tabular-nums lining-nums` on every rate, weight and price so receipts line up like a printed slip. Small caps labels at 0.75rem, letter-spacing 0.12em. |
| Arabic (logo and footer tagline) | Aref Ruqaa | 400, 700 | Loaded with the Google Fonts `text=` parameter for only the glyphs in ديّين and يُوزن أمامك, so it costs a few kilobytes. |

All from Google Fonts with `preconnect` and `display=swap`.

## 7. Homepage sections and copy

### 0. Header and nav (sticky, under the kit bar at `top: var(--mlc-h)`)

- Left: inline mark plus the wordmark "Dayyin" in Cormorant Garamond 600 and "ديّين" in Aref Ruqaa beside it.
- Nav: Today's rate, Pieces, Bridal, Pearls, Exchange, Visit.
- Right: "Book a visit" button (velvet on bone, inverted on dark).
- Mobile: a "Menu" button with `aria-expanded`, a full-height bone panel with the same links in Cormorant at 2rem, Esc and link click close it, focus returns to the button.
- A thin strip under the nav on desktop: "21K today: BHD 42.400 per gram. Sample rate, set 28 Oct 2026, 09:30." linking to the rate section.

### 1. Hero: one piece on velvet (velvet block)

- Eyebrow: "Gold and pearls, Manama Souq"
- H1: "Gold and pearls, weighed in front of you."
- Lede: "Every piece in our showroom carries its karat, its weight in grams and its making charge on separate lines, with VAT added before you reach the counter. No asking, no rounding."
- Buttons: "See today's rate" (rose fill, velvet text) and "Book a showroom visit" (bone outline).
- The piece: the bangle photograph (`hero`) centred in a large oyster-grey block, with a hallmark-receipt table beside it on desktop and under it on mobile:

| DY-2104 · Shamsa bangle | |
| --- | --- |
| Karat | 21K |
| Weight | 24.80 g |
| Gold value at today's rate | BHD 1,051.520 |
| Making charge (BHD 4.500 per g) | BHD 111.600 |
| Subtotal | BHD 1,163.120 |
| VAT 10% | BHD 116.312 |
| **Total** | **BHD 1,279.432** |

- Under the receipt: "Ask about DY-2104 on WhatsApp" (wa.me link with the code prefilled; the kit blocks it in the demo) and the note "Prices follow the sample rate below. On a live site they update when the rate is set each morning."

### 2. Today's gold rate (bone block, id `rate`)

- H2: "Today's rate, per gram"
- Badge in a solid velvet chip: "Sample rate for this demo. Not live market data."
- Rate table (Mulish tabular figures, rates in Cormorant at 2.4rem):

| Karat | Purity | Selling rate per gram |
| --- | --- | --- |
| 24K | 999 | BHD 48.200 |
| 22K | 916 | BHD 44.300 |
| 21K | 875 | BHD 42.400 |
| 18K | 750 | BHD 36.300 |

- Line under it: "Set on Wednesday 28 October 2026 at 09:30 Bahrain time. We set the rate once each morning from the international gold price, converted to dinars, and it holds until we close. If the market moves sharply in the day, we reprint it here and in the shop with the new time."
- Interaction, the price calculator: choose karat (four radio chips), enter weight in grams, enter the making charge per gram (prefilled 4.500), and it prints a receipt live: gold value, making charge, subtotal, VAT 10%, total, all in BHD to three decimals. Heading: "Work out a piece before you come in."
- Small print: "Rates and prices in Bahraini dinars (BHD). 1 dinar = 1,000 fils."

### 3. How a price is built (oyster block)

- H2: "Three lines, then the total."
- Three numbered columns:
  1. "Gold value." "Weight in grams times today's rate for that karat. A 24.80 g bangle in 21K at BHD 42.400 is BHD 1,051.520."
  2. "Making charge." "The work: casting, chasing, setting, polishing. We print it per gram and as a total, on its own line, so you can compare it with any shop in the souk."
  3. "VAT." "Bahrain's standard VAT rate is 10%, from 1 January 2022. The slips on this page show it on the gold and the making charge together. Gold, jewellery, loose pearls and investment bars each follow the National Bureau for Revenue's rules, and your receipt shows exactly which lines were taxed."
- Source line (neutral): "VAT rate: National Bureau for Revenue, nbr.gov.bh. The sample slips are worked examples, not tax advice."
- Review note (28 Oct 2026): the first draft said VAT on gold jewellery is charged on the full price. Bahrain has at times been reported to tax jewellery on the making charge (value added) only, and this could not be confirmed in review (search budget used up, nbr.gov.bh refused the fetch), so the copy now states only the 10% rate and keeps the slips as worked examples. Confirm the NBR's gold and jewellery guide before any live use and, if VAT falls on the making charge only, change `price()` in main.js to `vat = round(mk / 10)` for gold pieces.

### 4. Bridal and dowry sets (lapis block, id `bridal`)

- Eyebrow: "For the wedding and the dazza"
- H2: "Bridal sets, priced piece by piece."
- Copy: "A full set is a big decision, usually made by three generations at once. We lay every piece of the set on the velvet, weigh each one separately and give you a receipt per piece, so the family can take the collar and earrings and leave the ring, or the other way round." (The set has no bracelets; the copy matches the checkbox slip.)
- The piece: bridal photograph (`bridal`) centred in a velvet frame, with its receipt:

| DY-2211 · Ghalya bridal collar set (collar, drop earrings, ring) | |
| --- | --- |
| Karat | 22K |
| Weight | 86.40 g in total (collar 68.10 g, earrings 12.90 g, ring 5.40 g) |
| Gold value at today's rate | BHD 3,827.520 |
| Making charge (BHD 6.800 per g) | BHD 587.520 |
| Subtotal | BHD 4,415.040 |
| VAT 10% | BHD 441.504 |
| **Total** | **BHD 4,856.544** |

- Three short rows of practice:
  - "Rate lock. Pay 20% and we fix that morning's rate on the set for 30 days."
  - "Private room. Bridal appointments are in a separate room with seating for eight, Saturday to Thursday."
  - "Dazza planning. Tell us the budget in dinars and the pieces you need, and we prepare two or three sets at different weights to compare."
- Button: "Book a bridal appointment".

### 5. Pearls (bone block, id `pearls`)

- H2: "Natural and cultured, said plainly."
- Lede: "Bahrain's pearl banks were fished for centuries, and pearls are still at the heart of the souk. Both kinds are real pearls made by an oyster. The difference is how they started."
- Photograph (`pearls`) centred in an oyster block.
- Comparison table:

| | Natural pearl | Cultured pearl |
| --- | --- | --- |
| How it starts | An irritant enters the oyster by chance and the oyster coats it in nacre over years. | A person places a bead or tissue in the oyster, which then coats it in nacre. |
| Shape | Often slightly irregular; perfectly round ones are rare. | Can be very round and even, since the bead sets the shape. |
| How to tell | Not reliably by eye. Telling them apart needs laboratory X-ray examination. | The same: a laboratory test, not a look or a bite. |
| Price | Higher, set pearl by pearl. | Lower, often priced by the strand or the pair. |

- Our practice: "We label every pearl piece as natural or cultured as we bought it, and we say which on the receipt. We do not issue certificates on this site. If you want an independent report, take any pearl from us to a gem laboratory of your choice before you decide, and we will hold the piece for you for 7 days."
- Piece receipt: DY-1803 · Pearl drop earrings (renamed from "Seed pearl", since seed pearls are not priced as a drop pair): 18K, 6.20 g gold, gold value BHD 225.060, making charge BHD 32.240 (BHD 5.200 per g), pearls (cultured, priced as a pair) BHD 145.000, subtotal BHD 402.300, VAT 10% BHD 40.230, total BHD 442.530.

### 6. Exchange and buy-back (velvet block, id `exchange`)

- H2: "Bring your old gold. We weigh it with you."
- Three columns:
  - "Exchange within 7 days." "Unworn, with the receipt: exchange for any piece at the original gold value and making charge."
  - "Old gold for new." "Any gold, from any shop. We test the karat and weigh it on the counter in front of you, then credit it at that morning's buying rate against a new piece."
  - "Buy-back." "Dayyin pieces with the receipt: we buy back at that morning's buying rate for the karat. The making charge and VAT are not refunded, since the work and the tax were real."
- Note: "Buying rates are set with the selling rates each morning and printed beside them in the shop. Bring a photo ID for any sale of gold to us."

### 7. Custom orders (oyster block, id `custom`)

- Photograph (`bench`) centred in a velvet frame.
- H2: "Made at our bench, from your sketch."
- Copy: "A name pendant, a ring to match your mother's, a bangle widened for a grown wrist. Our goldsmiths work in the workshop behind the showroom."
- Steps: "1. Tell us the piece, the karat and a budget. 2. We draw it and quote the weight range and making charge. 3. You approve and pay a 30% deposit. 4. Ready in 10 to 21 days, weighed with you on collection; you pay for the actual weight at the rate on the day you approved."
- Form (no action, collects nothing): Piece type (select: ring, bangle, pendant, earrings, set, other), Karat (18K, 21K, 22K), Budget in BHD, Describe it (textarea), Name, Phone. Button: "Send the request". Under it: "Or send a photo of your sketch on WhatsApp."

### 8. Visit the showroom (bone block, id `visit`)

- Photograph (`counter`) beside the booking form.
- H2: "Come to the counter."
- Address: "Manama Souq, near Bab Al Bahrain, Manama."
- Hours table: "Saturday to Thursday: 9:30 to 13:00 and 16:30 to 21:30. Friday: 16:30 to 21:30."
- Stylised SVG map: a few souk lanes as bone lines on oyster, Bab Al Bahrain as a velvet square, Dayyin as a rose dot. No embedded map.
- Booking form: purpose (radio chips: Bridal set, Pearls, Custom order, Exchange or buy-back, Just looking), date, time slot (radio chips generated for the chosen day within opening hours), name, phone, piece code (optional, e.g. DY-2104). Button: "Request the appointment". Help text: "We hold the pieces you name on the velvet for your visit."
- Contact line: "+973 0000 0000 · hello@dayyin.example · WhatsApp with a piece code".

### 9. Questions at the counter (oyster block)

- H2: "Before you come in."
- "Is the rate on this page the rate in the shop?" "Yes on a live site: the same rate, printed at the same time. In this demo it is a fixed sample."
- "Can I see the weight myself?" "Every piece is weighed on the counter scale, facing you."
- "Do you price by the gram or by the piece?" "Gold by the gram plus a making charge. Pearls by the piece, the pair or the strand."
- "Can I pay in instalments?" "For bridal sets: a 20% deposit locks the rate for 30 days, with the balance by the end of it."
- "Do you deliver?" "Within Bahrain, insured, for orders over BHD 300. Most families prefer to collect."

### 10. CTA band (rose block, velvet text)

- H2: "Bring the piece code. We will have it on the velvet."
- Buttons: "Book a showroom visit" and "Ask on WhatsApp".

### 11. Footer (velvet)

- Mark, Dayyin wordmark, ديّين, tagline "Weighed in front of you. يُوزن أمامك".
- Columns: Shop (Today's rate, Pieces, Bridal, Pearls), Services (Exchange and buy-back, Custom orders, Book a visit), Visit (Manama Souq, near Bab Al Bahrain, Manama; hours; +973 0000 0000; hello@dayyin.example).
- Neutral slot: "Trade registration: listed here on a live site."
- Required line: "Concept build by Marketlube. Dayyin Jewellers is a fictional brand: its people, prices and details are made up for this demo." with a link to `/projects/jewellery-website-bahrain` (`target="_top"`).

## 8. Features and interactions

- **Rate engine**: one `RATES` object (24K, 22K, 21K, 18K selling rates, set time, sample flag) drives the rate table, the header strip, every piece receipt and the calculator. Figures in BHD to three decimals with `Intl.NumberFormat("en-BH", { minimumFractionDigits: 3 })`.
- **Calculator**: karat radio chips, weight and making-charge inputs (`inputmode="decimal"`), output in an `aria-live="polite"` receipt.
- **WhatsApp enquiry per piece**: a link to `https://wa.me/97300000000?text=` with "Hello, I would like to ask about piece DY-2104" encoded; the kit blocks it and shows its note.
- **Booking form**: purpose chips, date input (min today), time chips generated from opening hours for the chosen weekday (Friday evening only); submit is intercepted by the kit.
- **Custom order form**: as above, no action attribute.
- **Mobile menu**: button with `aria-expanded`, Esc closes, focus is managed.
- **Motion** (GSAP 3.15.0, ScrollTrigger, SplitText, Lenis 1.3.26, all self-hosted; inside `gsap.matchMedia()` under `(prefers-reduced-motion: no-preference)`): headings split into masked lines that rise; each piece photograph settles from scale 1.06 to 1 inside its block as it enters; receipt rows count in one by one (opacity and y only), totals tick up once; the rate figures roll from the previous digit. All reveals `once: true`. Reduced motion: nothing hidden, Lenis off, figures shown final.

## 9. Trust items and how they are handled honestly

| Real-site item | Concept handling |
| --- | --- |
| Live gold rate | A fixed sample figure with the date and time it was "set", labelled "Sample rate for this demo. Not live market data." next to the table and in the header strip. |
| Hallmark, assay or purity certificate | Not claimed. Karat and purity are stated as the shop's own description; the practice shown is "weighed and tested in front of you". No testing marks of the Ministry of Industry and Commerce or any lab. |
| Pearl certificate (for example from the national pearl institute) | Not claimed and the institute is not named. The pearl section explains natural and cultured neutrally and invites the buyer to use any gem laboratory of their choice. |
| VAT | Stated with the National Bureau for Revenue named in neutral explanatory text, with the date read (28 Oct 2026). |
| Heritage dates, awards, royal warrants, celebrity buyers | None. The brand story is the meaning of the word, not an age. |
| Reviews, ratings, testimonials | None. |
| Commercial registration (CR) number | Neutral slot: "Trade registration: listed here on a live site." |
| Contact | +973 0000 0000, hello@dayyin.example, area and city only, stylised SVG map. |

## 10. Images (generated 28 Oct 2026, Higgsfield nano_banana_pro, 2k)

All five kept on first generation (10 credits, no retries). Raw files in the scratch folder `concepts/jewellery-website-bahrain/raw/`; converted with `scripts/agent-tools/demo-images.mjs`.

| Name | Ratio | Use | Alt | Prompt |
| --- | --- | --- | --- | --- |
| `hero` (AVIF and WebP, 640 to 1856 w) | 4:5 | Hero piece DY-2104 | A wide yellow gold bangle with hand-engraved flowers and fine dotted borders, standing on black velvet in soft window light. | Macro product photograph of a single wide hand-engraved 21 karat yellow gold bangle in traditional Gulf Arabian style, standing upright and centred on a deep black velvet cloth, soft natural window light from the left, gentle falloff into shadow, real velvet pile texture visible, the gold has a warm buttery satin finish with fine hand-chased floral engraving and small granulation, shot on a full-frame camera with a 50mm macro lens at f/5.6, shallow depth of field, true to life colour, editorial jewellery photography. No sparkle, no lens flare, no glow, no text, no logo, no hallmark stamp, no reflections of people. |
| `pearls` (640 to 2048 w) | 1:1 | Pearl section | A small group of loose cream pearls with rosy tones on grey linen, beside an opened oyster shell holding one pearl. | Close-up photograph of about a dozen loose natural Gulf pearls of slightly irregular sizes and shapes, creamy white with faint rose and silver overtones, resting in a loose group on a warm oyster grey linen cloth with visible weave, a few slightly baroque, one opened rough pearl oyster shell to the side, soft overcast daylight from a window, full-frame camera with a 50mm macro lens at f/4, natural shadows, true to life, quiet editorial still life. No sparkle effects, no glow, no lens flare, no text, no logo. |
| `bridal` (640 to 1760 w, recropped in review to remove a light corner wedge) | 4:5 | Bridal and dowry section, piece DY-2211 | A gold bridal collar of hammered square plaques with gold drops and tiny pearls, laid on blue velvet with matching drop earrings and a ring. | Overhead product photograph of a traditional Gulf Arabian bridal set in 21 karat yellow gold: a wide collar necklace made of hinged gold plaques with small hanging gold drops and seed pearl accents, a matching pair of drop earrings and a ring, laid flat and centred on a deep lapis blue velvet cloth with visible pile, soft even natural daylight from a large window, gentle shadows, real metal texture with hand-made irregularities, full-frame camera with a 50mm lens, true to life colour, quiet editorial jewellery still life. No sparkle effects, no lens flare, no glow, no text, no logo, no hallmark stamps. |
| `counter` (640 to 2400 w) | 3:2 | Visit and booking section | Across a wooden shop counter, a jeweller in a white thobe slides a thin gold band onto the hand of a woman in a black abaya, with two gold bangles resting on a velvet tray. | Documentary photograph inside a small traditional gold jewellery shop in Manama, Bahrain: close crop on the hands of a Bahraini woman in a plain black abaya sleeve trying on a plain 22 karat yellow gold bangle across the shop counter, the older male shopkeeper's hands in a white thobe sleeve gently easing the bangle over her knuckles, a dark wooden counter top with a folded black velvet pad and two other gold bangles resting on it, warm natural afternoon light, faces out of frame, real skin texture and natural fingers with correct anatomy, full-frame camera with a 35mm lens at f/2.8, shallow depth of field, true to life colour. No text, no signage, no logos, no price tags, no sparkle, no glow. |
| `bench` (640 to 2400 w) | 3:2 | Custom orders section | A goldsmith in a grey work shirt files a gold ring against a worn wooden bench pin, with pliers, coiled gold wire and gold filings on a leather apron below. | Documentary photograph at a goldsmith's workbench in a small workshop in Manama, Bahrain: close view of a craftsman's hands, a South Asian man in a plain grey work shirt with rolled sleeves, holding a half-finished 21 karat gold ring against a worn wooden bench pin with a hand file, small hand tools, pliers, a scrap of gold wire and fine gold filings on a leather apron tray below, warm natural window light, real worn wood and metal textures, face out of frame, correct hand anatomy, full-frame camera with a 50mm lens at f/2.8, shallow depth of field, true to life colour. No text, no logos, no brand names on tools, no glow, no sparkle. |

Review notes: no text, logos or signage in any frame; hands are anatomically sound; the counter image shows a thin band going onto the hand rather than a wide bangle, so its alt says exactly that. The images total about 2.5 MB across all widths on disk; a phone loads only the 640 and 1024 widths, well under the page budget.

## 11. Logo

`public/demos/jewellery-website-bahrain/mark.svg`: a velvet rounded square with a rose-gold pearl above a rose-gold half-disc, the diver's net bag, crossed by two velvet bands that read as the rope weave. Two colours, no text, legible at 16 px as the favicon. The wordmark "Dayyin" is set in Cormorant Garamond 600 in HTML beside an inline copy of the mark, with ديّين in Aref Ruqaa.

## 12. Build notes (homepage, 28 Oct 2026)

Files: `public/demos/jewellery-website-bahrain/index.html`, `styles.css`, `main.js` (about 100 KB together). QA rounds b1 and b2 (scratch `demo-shots/jewellery-website-bahrain/`): no console errors, no failed or foreign requests, no horizontal overflow from 360 to 1440 px, nothing left hidden, bar and noindex present.

Added to the brief's sections: a **Pieces** section (velvet, id `pieces`) that carries the signature interaction. Every piece slip is a live calculator from the one `RATES` object: change the karat chip or the size (bangle size, ring sizes, chain length, wrist size; for the bridal set, tick which pieces stay on the slip) and the gold value, making charge, subtotal, VAT and total rework line by line, with "Rate set 28 Oct 2026, 09:30" printed on each slip. "Add to compare" puts up to three pieces (or the calculator's own result) in a fixed drawer that compares them by all-in price per gram and marks the lowest; a fourth is refused with a note. Exercised in a temporary capture page (since deleted): 18K bands total BHD 443.190, bridal set without the ring 81.00 g, BHD 4,553.010.

Three more images for the pieces (Higgsfield nano_banana_pro, 2k, 4:5, 6 credits, all kept first time):

| Name | Piece | Alt |
| --- | --- | --- |
| `band` (640 to 1856 w) | DY-1307 Rafeef court bands, pair: 18K, 21K or 22K; sizes J and Q 9.60 g, L and S 10.20 g, N and U 10.80 g; making BHD 3.200 per g; default 22K L and S, total BHD 532.950 | Two plain polished gold wedding bands, one wide and one slim, resting together on grey linen by a window. |
| `pendant` (640 to 1856 w) | DY-1522 Shams disc pendant and chain: 21K or 22K; 40, 45 or 50 cm (8.60, 9.30, 10.00 g); making BHD 5.000 per g; default 21K 45 cm, total BHD 484.902 | A round gold pendant chased with a sunburst and a dotted border, on a fine gold chain curving across black velvet. |
| `bracelet` (640 to 1856 w) | DY-1611 Habbat link bracelet: 21K or 22K; wrist 16, 17 or 18 cm (18.40, 19.50, 20.60 g); making BHD 4.800 per g; default 21K 17 cm, total BHD 1,012.440 | A gold bracelet of small square links with a dotted, granulated surface, laid in an open loop over folded grey linen. |

The hero bangle DY-2104 also takes 22K and sizes 2.4 (23.10 g), 2.6 (24.80 g) and 2.8 (26.60 g); the defaults print the brief's figures exactly.

## 13. Review (c1 to c3, 28 Oct 2026)

Creative and QA review after the b2 build. Fixed:

- LCP: the hero bangle sat under a clip-path reveal, so LCP waited for JS (2.1 s). The hero image now paints at once and only settles in scale; LCP is about 0.4 s.
- Mobile length: 19,750 px, over the 16,384 px full-page capture limit, so b2's mobile and reduced shots repeated the hero and never showed the visit section or footer. The pieces are now a swipe rail under 700 px (scroll snap, paint-contained so it never widens the page), with tighter mobile spacing, paired form fields from 380 px, and square hero and bridal crops on phones: about 16,250 px.
- Hero: the rate facts moved into the empty space beside the headline as a small rate board on desktop; the note sits under the buttons. On phones the headline breaks "Gold and pearls, / weighed in front / of you." instead of leaving "weighed" alone.
- Figures: Cormorant's old-style figures made a 1 read as an I in the numbered steps and prices; lining figures forced everywhere.
- VAT wording hedged (see section 7.3 note); bridal copy no longer mentions bracelets; pearl lede no longer overclaims; DY-1803 renamed.
- Map: labels were about 7 px; redrawn at 320 by 150 with legible labels, full width of the visit column (max 560 px), directions in the caption.
- Accessibility: the calculator announced every row on every keystroke (aria-live on the whole slip); it now has one polite summary line like the other slips. Small rose text on the oyster pearl slip was 4.0:1; darkened to 5.4:1.
- Bridal photo recropped to remove a light wedge in the bottom-left corner.
