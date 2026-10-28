# Concept w01: Fustuq, a group of three neighbourhood kitchens in Dubai

Write-up slug: `restaurant-website-dubai`. Demo folder: `public/demos/restaurant-website-dubai/`. Live URL: `/projects/restaurant-website-dubai/live`.
Concept build by Marketlube. Fustuq is a fictional brand: its people, prices and details are made up for this demo.

## 1. Brand

- **Brand:** Fustuq
- **Arabic name:** فستق (fustuq), the everyday Arabic word for pistachio. It is short, easy to say in English and Arabic, and it gives the site its colour: pistachio green blocks on tahini cream, with tomato red reserved for prices and buttons.
- **Tagline:** Grill, bread and mezze, made round the corner.
- **Hero line (h1):** Hot off the charcoal, round the corner from you.
- **The group:** three kitchens of about 40 covers each, in Jumeirah (Al Wasl), Business Bay and JLT. Same menu, same prices, one grill habit.

### Name check (28 Oct 2026)

| Candidate | Searches | Verdict |
| --- | --- | --- |
| Kizbara (كزبرة, coriander) | `"Kizbara" restaurant` | Rejected. One vowel from Kuzbara, a listed falafel and vegetarian restaurant on Wanderlog, and close to Kazbar (Singapore) and KIZA (Dubai, DIFC). |
| Qamh (قمح, wheat) | `"Qamh" restaurant OR kitchen OR bakery UAE` | Rejected. Near-identical to قمحة (Qamha), a bakery with an active Snapchat account (qamha1) in the Gulf. |
| Lawz (لوز, almond) | `"Lawz" restaurant OR kitchen Dubai`; `"Lawz" bakery OR cafe OR restaurant Gulf`; `"Lawz" company Dubai OR Riyadh OR Kerala` | Clear of restaurants, but close to Lawzana, a Dubai lawyer directory. Kept as the reserve name. |
| Mahleb (محلب) | `"Mahleb" OR "Mahlab" restaurant OR bakery Dubai` | Not chosen: the word is mostly a spice listing, and it sits too near Al Hallab, a real Lebanese chain in Dubai, when spoken. |
| **Fustuq (فستق)** | see below | **Chosen.** No restaurant, café, bakery, food brand or other business of this name found in the UAE, the wider GCC or Kerala, and no famous global brand. |

Searches that cleared Fustuq:

1. `"Fustuq" brand OR cafe OR shop` (name alone): no business. Results are Fust, a Swiss appliance retailer (different word), and unrelated pages.
2. `"Fustuq" restaurant Dubai` (name plus city): no venue. The only hit on the word is Wikipedia's page on Mahmoud Fustuq, a person (surname), not a business.
3. `"Fustuq" Saudi OR Kuwait OR Qatar OR Bahrain OR Oman OR Kerala` (name plus region): nothing by that name.
4. `"Fustuq" talabat OR deliveroo OR noon food OR zomato` (delivery apps): no listing.
5. `"Fustuq" kitchen OR house OR lane` (name plus industry): only Fust (Swiss kitchens).
6. `"Fustuk" restaurant OR bakery OR cafe Dubai OR Beirut OR Riyadh` (spelling variant): no venue. Nearest results are Allo Beirut and Café Beirut, different names. (Fustukiyyeh, a pistachio chicken recipe, and an audio title called "Fustuk" by Robert Apelian turned up in the domain search: a dish and a title, not a trading business.)
7. `مطعم فستق دبي` and `كافيه فستق الرياض OR الكويت OR الدوحة` (Arabic, restaurant and café): no venue named فستق in Dubai, Riyadh, Kuwait or Doha.
8. `fustuq.com OR fustuq.ae OR "fustuqkitchen"` (likely domains): no business site indexed.

The demo uses `fustuq.example`, which can never resolve. Not close to any existing concept brand (Leyl, Rawahil, Sanbouk, Ilanchira, Corvale, Padavu, Fasht, Matanah, Qirmiz, Hasik, Lanternfield, Mukhappu).

## 2. Audience

1. **Neighbours ordering dinner**: residents of Jumeirah, Business Bay, Downtown, JLT and the Marina who order two or three times a week. They want the menu, the price with VAT, the delivery fee and the time, without opening an app.
2. **Office lunches and groups**: admin teams and team leads in Business Bay, DIFC and JLT towers ordering for 10 to 60 people, and families booking trays for a majlis or a birthday. They need per-person prices and a clear lead time.
3. **Ramadan hosts**: families and companies planning iftar for a crowd, and night owls ordering suhoor. They need the Ramadan hours and the iftar tray before anything else.
4. **Walk-ins and bookers**: people who want a table on a Thursday night and need to know where to park.

## 3. Positioning

Fustuq is the corner kitchen with a proper website. The menu is printed like a board in the window: every dish with its photo, its Arabic name, its price including VAT, its allergens and a calorie field. You can order delivery or pickup from the nearest of three kitchens, see the fee and minimum for your area before you start, and pay by card, Apple Pay or cash on delivery. Ordering direct keeps the whole bill with the kitchen, and the site says so plainly.

Against the delivery apps: the same food, the restaurant's own fees and its own people on the phone. Against the big chains: three kitchens where the grill cook knows the regulars.

## 4. Voice

Warm, plain and a little hungry. Short sentences, numbers up front, the way a good manager talks across the counter. Arabic dish names sit beside English where a regular would use them (manousheh, kunafa, machboos). No "best", "authentic", "famous" or "loved by thousands". No exclamation marks. Prices written "AED 26"; times "11 am to 1 am".

## 5. Palette

| Role | Hex | Use |
| --- | --- | --- |
| Hero sage | `#B9C7B1` | The tabletop green of the hero photo, used as the hero block so photo and block meet without a seam. Charred black on it is 9.9:1. |
| Pistachio (the big colour) | `#A8B57A` | The big colour: category bar, delivery band, Ramadan band, CTA band, grill tiles and the mark. Next to the hero it takes over at the first section edge. Charred black on it is 7.96:1. |
| Tahini cream | `#F1E7D6` | Page background, dish tile cards, the order ticket. Charred black on it is 14.3:1. |
| Charred black | `#1C1917` | Text, header, sticky order bar, the mark ground. |
| Tomato | `#D9452B` | Buttons only, with cream text set large and bold (cream `#FFF8EE` on tomato at 600 weight; for small button text the darker tomato below is used). |
| Tomato ink | `#A93220` | Prices and small red text on cream (5.4:1). Hover state of buttons. |
| Pomegranate | `#6E1F2C` | Footer and the catering band. Cream on it is 9.0:1. |
| Olive ink | `#3B4220` | Secondary text on pistachio (4.8:1). |
| Warm grey | `#5B5249` | Secondary text on cream (6.2:1). |
| Rule | `#D8CAB0` | Hairlines, the ticket's dotted tear line, table borders. |

The rule from the seed holds: tomato appears only on prices and buttons, never as a block. No gradients anywhere.

## 6. Fonts (Google Fonts, `display=swap`, preconnect)

- **Display: Bricolage Grotesque**, variable `opsz 12..96`, `wght 400..800`. Headlines at 800 with tight tracking (`-0.03em`) and optical size 96; dish names on tiles at 700, opsz 24. Wordmark at 800.
- **Text: DM Sans**, variable `wght 400..700`. Menus, prices (tabular numerals), forms, body.
- **Arabic: IBM Plex Sans Arabic** 500, loaded with `&text=` holding only the Arabic letters used on the page (dish names, branch names, the wordmark), so the download stays a few kilobytes.

CSS: `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=DM+Sans:opsz,wght@9..40,400..700&display=swap`, plus the Plex Arabic subset request.

Type scale: h1 `clamp(2.6rem, 1.2rem + 6.2vw, 6.75rem)`, h2 `clamp(2rem, 1.3rem + 3vw, 3.9rem)`, h3 `clamp(1.15rem, 1.05rem + 0.5vw, 1.45rem)`, body `clamp(1rem, 0.96rem + 0.2vw, 1.125rem)`, prices `1.05rem` DM Sans 700 tabular.

## 7. Logo

`public/demos/restaurant-website-dubai/mark.svg`: a charred-black rounded square holding an opened pistachio drawn from three lens shapes: a pistachio-green shell with a split at its tip, a black gap, and the green kernel inside, tilted 35 degrees. Two colours (`#1C1917`, `#A8B57A`), no text, readable at 16 px as the favicon. The wordmark is "Fustuq" in Bricolage Grotesque 800 beside an inline copy of the mark, followed by "فستق" in IBM Plex Sans Arabic 500.

## 8. Homepage sections and copy

### 0. Header and nav (sticky at `top: var(--mlc-h)`, charred black)

- Left: mark + "Fustuq" + "فستق".
- Nav: Menu, Delivery, Branches, Ramadan, Catering, Book a table.
- Right: order count chip ("Order · 2 items · AED 54") that opens the ticket, and "Order now" (tomato button).
- Mobile: "Menu" button with `aria-expanded`, full-height pistachio sheet with large Bricolage links and the three branch phone lines (blocked by the kit). Esc and link click close it, focus returns to the button.

### 1. Hero (hero sage block, full-bleed overhead photo `hero` on the right)

- Eyebrow: Three kitchens: Jumeirah, Business Bay, JLT
- **H1: Hot off the charcoal, round the corner from you.**
- Sub: Mezze, charcoal grills, rice and pistachio sweets, cooked to order in three Dubai neighbourhoods. Order delivery or pickup here, book a table, or send us the headcount for the office lunch.
- Buttons: "Start an order" (tomato), "Book a table" (outline, charred black).
- Three facts on a ruled strip: "Delivery from AED 7" / "Every price includes 5% VAT" / "Open till 1 am in Business Bay, Friday and Saturday".

### 2. The menu board (cream ground, strict tile grid)

- Eyebrow: The menu board
- **H2: Pick from the board. We fire the grill.**
- Intro: Every price includes 5% VAT. Allergens are listed on each dish. Calorie figures on this concept are sample placeholders.
- Category bar (pistachio, `role="tablist"`): All, Mezze, Grill, Rice and wraps, Sweets. Filtering re-flows the tiles with GSAP Flip.
- Tile grid: 2 columns on phones, 3 on tablets, 4 on wide screens. Each tile: a full-bleed overhead dish photo on a flat colour block (cream for mezze, pistachio for grills and sweets), English name in Bricolage 700, Arabic name in Plex Arabic, one line of description, price in tomato ink, allergen chips, "kcal: sample" field, and an "Add" button that turns into a minus / count / plus stepper.

| Category | Dish | Arabic | Description | AED (VAT incl.) | Allergens | kcal (sample) |
| --- | --- | --- | --- | --- | --- | --- |
| Mezze | Hummus, house style | حمص | Whipped chickpeas, tahini, lemon, a pool of olive oil and paprika. | 26 | Sesame | 410 |
| Mezze | Moutabal | متبل | Charcoal-smoked aubergine with tahini and pomegranate seeds. | 28 | Sesame | 290 |
| Mezze | Fattoush | فتوش | Cucumber, tomato, radish, purslane, sumac and crisp fried bread. | 29 | Gluten | 330 |
| Mezze | Falafel, three large | فلافل | Fried to order, with tahini sauce and parsley. | 19 | Sesame | 340 |
| Mezze | Za'atar manousheh | منقوشة زعتر | Our flatbread from the oven, za'atar and olive oil. | 18 | Gluten, sesame | 520 |
| Mezze | Cheese rolls, three | رقاقات بالجبن | Akkawi and halloumi in crisp pastry. | 24 | Gluten, milk, egg | 390 |
| Grill | Mixed grill for one | مشاوي مشكلة | Shish tawook, lamb kofta, charred tomato, toum and bread. | 72 | Gluten, milk | 980 |
| Grill | Shish tawook | شيش طاووق | Chicken in yoghurt and garlic, two skewers, fries, toum. | 49 | Milk, gluten | 760 |
| Grill | Lamb kofta | كفتة لحم | Hand-pressed lamb, two skewers, on bread with sumac onion and a charred tomato. | 56 | Gluten | 690 |
| Grill | Grilled sea bream | دنيس مشوي | Whole fillet, lemon, garlic and coriander, with rice. | 84 | Fish | 610 |
| Rice and wraps | Chicken machboos | مجبوس دجاج | Spiced rice, loomi and baharat, toasted almonds and raisins. | 46 | Tree nuts | 840 |
| Rice and wraps | Chicken shawarma wrap | شاورما دجاج | Garlic sauce, pickles and fries in thin saj bread. | 22 | Gluten, egg | 590 |
| Sweets | Kunafa with pistachio | كنافة بالفستق | Warm, stretchy cheese under crisp shredded pastry and syrup. | 32 | Gluten, milk, tree nuts | 640 |
| Sweets | Pistachio muhallabia | مهلبية بالفستق | Cool milk pudding, rose water, ground pistachio. | 21 | Milk, tree nuts | 310 |

All dishes, recipes and prices are the fictional brand's own. The kcal column is labelled "sample" everywhere it appears.

### 3. The order ticket (torn-ticket summary, sticky beside the board on desktop, bottom sheet on phones)

- A cream receipt with a zigzag torn top and bottom edge (CSS mask, no image), dotted tear line, DM Sans tabular figures.
- Heading: **Your order**
- Toggle: Delivery / Pickup.
- Delivery: area select (grouped by the kitchen that serves it); the ticket shows the serving kitchen, the minimum order and the fee for that area. Pickup: kitchen select and ready time ("ready in about 20 minutes").
- Lines: dish, quantity, line total. Subtotal, delivery fee ("free over AED 150"), **total in AED**, and "includes VAT of AED x" (total × 5 / 105).
- Minimum order check: "Add AED 14 more to reach the AED 50 minimum for Business Bay."
- Payment, as text radio buttons: Card, Apple Pay, Cash on delivery (pickup shows "Pay at the counter" instead of cash on delivery).
- Button "Place order" (tomato). It never takes payment: it opens a demo confirmation dialog, "Demo order FQ-2817. Nothing was charged and no kitchen received it. On a live site this is where the order goes to the kitchen screen."
- Under the button: "Rather send it on WhatsApp?" link (`https://wa.me/97140000000`, blocked by the kit) with the order text prepared.

### 4. Delivery or pickup (pistachio block, area table)

- Eyebrow: Delivery and pickup
- **H2: From the nearest kitchen, in about 35 minutes.**
- Copy: Each area is served by one kitchen, so your food travels the shortest way. Delivery runs during kitchen hours. Free delivery on orders over AED 150. Pickup is free and ready in about 20 minutes.
- Area table (one row group per kitchen):

| Kitchen | Areas | Minimum order | Fee |
| --- | --- | --- | --- |
| Jumeirah | Jumeirah 1, 2 and 3, Al Wasl, Al Safa, City Walk, Al Satwa | AED 50 | AED 7 |
| Jumeirah | Umm Suqeim, Al Quoz | AED 80 | AED 12 |
| Business Bay | Business Bay, Downtown | AED 50 | AED 7 |
| Business Bay | DIFC, Za'abeel, Al Jaddaf | AED 70 | AED 10 |
| JLT | JLT, Dubai Marina, JBR | AED 50 | AED 7 |
| JLT | Barsha Heights, Al Sufouh, JVC | AED 80 | AED 12 |

- Photo `counter` beside the table: a bag handed across the pickup counter.

### 5. Why order direct (charred-black band, one statement)

- **H2: Order here, and the whole bill stays with the kitchen.**
- Copy: When you order on this site or on WhatsApp, no platform sits between you and the people cooking. That is how we keep our delivery fees low and the portions the same as at the table. You still get the same food on the apps, if that suits you better.
- No commission figures, no app names, no app logos.

### 6. Branches, hours and parking (cream, three tiles plus a stylised map)

- Eyebrow: Branches
- **H2: Three kitchens, three neighbourhoods.**
- A hand-drawn SVG map (no map tiles): the coastline as one pistachio line, Sheikh Zayed Road as a charred-black spine, three tomato pins labelled Jumeirah, Business Bay and JLT. Choosing a branch tile highlights its pin.
- **Fustuq Jumeirah** (فستق جميرا), Al Wasl, Jumeirah 1. Daily 8 am to 11:30 pm, breakfast manousheh until noon. Parking: paid street parking on the side roads, and four customer bays behind the kitchen.
- **Fustuq Business Bay** (فستق الخليج التجاري), Business Bay. Sunday to Thursday 11 am to midnight, Friday and Saturday 11 am to 1 am. Parking: building basement, first two hours free with a stamped ticket.
- **Fustuq JLT** (فستق أبراج بحيرات جميرا), JLT. Daily noon to midnight. Parking: paid podium parking in the cluster, five minutes' walk from the metro.
- Each tile: "Call" (+971 4 000 0000, blocked), "Directions: drawn above" (no external map link).

### 7. Ramadan (pistachio band, photo `iftar`)

- Eyebrow: Ramadan
- **H2: Iftar at sunset. Suhoor until late.**
- Copy: In Ramadan the kitchens open for dine-in at sunset with the iftar tray: lentil soup, dates, fattoush, hummus, a main from the grill and laban or jallab. Suhoor runs until 3 am in Business Bay and 2 am in Jumeirah and JLT. Delivery and pickup start at noon. Exact times follow the moon sighting, and we post them here the day before Ramadan starts.
- Small table: Iftar dine-in: sunset to 10 pm. Suhoor: 10 pm to 2 am (Business Bay to 3 am). Delivery and pickup: noon to closing.
- Iftar tray: AED 75 per person, minimum two, order by 3 pm for delivery at sunset.

### 8. Catering and group orders (pomegranate band, photo `iftar` or `grill`)

- Eyebrow: Catering and groups
- **H2: Trays for the office, the majlis and the whole family.**
- Copy: From 10 to 200 people. We deliver hot in insulated boxes, set out the trays, and collect them the next day.
- Three solid cream cards:
  - **Mezze table**, AED 65 per person: five mezze, bread, a grill skewer each, one sweet.
  - **Grill table**, AED 95 per person: four mezze, mixed grill, machboos rice, kunafa.
  - **Iftar table**, AED 85 per person, in Ramadan: soup, dates, mezze, lamb ouzi rice, muhallabia, jallab.
- Lead time: 48 hours for up to 50 people, 5 days above that.
- **Enquiry form** (no action, intercepted by the kit): name, company or occasion, date, time, guests (number), package (select), area, dietary notes, "We reply within one working day."

### 9. Book a table (cream, two columns: copy left, form right)

- **H2: Keep a table for you.**
- Copy: Tables for up to 10 can be booked here. For more, use the catering form and we will set up a long table. We hold a booking for 15 minutes.
- Form: branch, date, time (30-minute slots inside the branch's hours, regenerated when the branch changes), guests (stepper 1 to 10), name, mobile, notes (high chair, birthday). Button "Request a table" (tomato). Note: "We confirm by message within 30 minutes during opening hours."

### 10. What's in it (cream, three columns)

- **H2: What's in it, said plainly.**
- **Allergens.** Every dish lists the allergens it contains: gluten, milk, egg, sesame, tree nuts, peanuts, fish, crustaceans, soy and mustard. Our kitchens handle all of them, so traces are possible in any dish. Tell us about an allergy when you order and the cook will read it before firing.
- **Calories.** The calorie field on each dish is a placeholder on this concept, with sample figures. On a live site the figures come from the restaurant's own recipe calculation, as Dubai Municipality's guide for calorie declaration describes.
- **Prices and VAT.** Every price on this site includes UAE VAT at 5%. The Federal Tax Authority requires prices shown to consumers to include VAT, and your receipt shows the VAT amount.
- Neutral slot: "Food safety and halal documents: listed here on a live site."

### 11. Questions (accordion of `details`)

- **H2: Questions people ask at the counter.**
1. **How long does delivery take?** About 35 minutes in the nearest areas, up to 50 at dinner peaks. The ticket shows which kitchen is cooking.
2. **Can I pay cash?** Yes, cash on delivery, or card and Apple Pay online. At pickup, pay at the counter.
3. **Is the menu the same at every branch?** Yes, and so are the prices. Breakfast manousheh is Jumeirah only.
4. **Can you make it without nuts?** Most dishes, yes. The machboos and the sweets contain nuts. Add a note and the cook will check every item.
5. **Do you cater on the same day?** For up to 20 people, often yes. Call the nearest kitchen before 11 am.
6. **Where do I park?** See each branch above. Business Bay validates two hours.

### 12. CTA band (pistachio block; tomato stays on the button only)

- **H2: The grill is already lit.**
- Sub: Order for delivery or pickup, or send your order on WhatsApp.
- Buttons: "Start an order" (tomato), "Order on WhatsApp" (outline, blocked).

### 13. Footer (pomegranate)

- Wordmark lockup + tagline.
- Columns: Eat (Menu, Delivery, Ramadan, Catering), Visit (Branches, Book a table, Parking), Contact.
- Contact: +971 4 000 0000 (tel, blocked), hello@fustuq.example (mailto, blocked), WhatsApp +971 4 000 0000 (blocked). Kitchens in Jumeirah, Business Bay and JLT, Dubai.
- Payment methods as text: "We take card, Apple Pay and cash on delivery."
- Slot line: "Trade licence, food safety and halal documents: listed here on a live site."
- Concept line: "Concept build by Marketlube. Fustuq is a fictional brand: its people, prices and details are made up for this demo." with "About this concept build" linking to `/projects/restaurant-website-dubai` (`target="_top"`).

## 9. Features and interactions

- **Menu board with live order**: tiles filter by category (Flip), "Add" swaps to a stepper, the ticket updates with each change; state kept in memory and in `localStorage` (try/catch) so a refresh keeps the order.
- **Torn-ticket order summary**: sticky on desktop; on phones a bottom bar ("2 items · AED 54 · View order") opens it as a sheet with focus management and Esc to close.
- **Delivery logic**: area select sets kitchen, fee and minimum; free over AED 150; minimum shortfall message; VAT share shown as total × 5 / 105; `aria-live="polite"` summary.
- **Demo checkout**: payment choice (card, Apple Pay, cash on delivery or pay at counter) and a `<dialog>` confirmation that states nothing was charged.
- **WhatsApp fallback**: builds a prefilled `wa.me/97140000000?text=` link from the order; blocked by the kit.
- **Branch map**: SVG pins highlight from the branch tiles (buttons); keyboard focus works the same as hover.
- **Table booking**: time slots built from the chosen branch's hours.
- **Catering enquiry**: package select shows the per-person price × guests as an estimate.
- **Motion** (inside `gsap.matchMedia()` under `(prefers-reduced-motion: no-preference)`; hidden states only under `html.motion` set by an inline head script): hero headline SplitText line reveal after `document.fonts.ready`; hero photo eases from scale 1.05; tiles stagger in once; the ticket prints in with a short translateY; the price total ticks with a quick count; Lenis smooth scroll wired to ScrollTrigger and exposed as `window.lenis`. Reduced motion: no Lenis, nothing hidden.
- **Honesty kit**: `/demos/_kit/concept.css` and `/demos/_kit/concept.js` first in head; robots `noindex, nofollow`; header sits under the bar.

## 10. Trust items and how each is handled honestly

| What a real restaurant site shows | What Fustuq shows instead |
| --- | --- |
| Google, Talabat, Deliveroo or Zomato ratings and review counts | None. No stars, no "most loved", no order counts. |
| Dubai Municipality food safety grade or inspection result | None. Neutral slot: "Food safety and halal documents: listed here on a live site." |
| Halal certificate, certifying body, MoIAT or ESMA marks | None. Covered by the same neutral slot. |
| Michelin, Time Out, Gault and Millau or other awards | None. No "best", "#1", "leading" or "top" anywhere. |
| Delivery app logos ("Order on talabat") | None. The direct-ordering line names no app and gives no commission figures. |
| Calorie figures | Shown as "kcal: sample" placeholders; the write-up points to Dubai Municipality's calorie declaration guide rather than stating a current legal requirement. |
| Allergen statement | Per-dish allergen chips, labelled sample data for this concept, plus a cross-contact note. |
| VAT | All prices VAT inclusive, with the FTA rule cited and the VAT share shown on the ticket. |
| Real phone, email, address, embedded map | +971 4 000 0000, hello@fustuq.example, areas only (Al Wasl Jumeirah 1, Business Bay, JLT); stylised SVG map; tel, mailto and WhatsApp links blocked by the kit. |
| Payment | Named as text (card, Apple Pay, cash on delivery). No payment form fields, no card logos, and the order ends in a demo dialog. |

### Sources checked for the rules the site mentions (28 Oct 2026)

- **VAT-inclusive prices:** the Federal Tax Authority has said that businesses must display prices to consumers inclusive of VAT (WAM, "FTA: Businesses must display VAT inclusive prices to avoid penalties", March 2018: https://www.wam.ae/en/article/hszr6ptm-fta-businesses-must-display-vat-inclusive-prices; Gulf News explainer: https://gulfnews.com/living-in-uae/ask-us/is-vat-already-included-in-uae-prices-or-added-at-checkout-1.500323158). Penalty figures differ between reports, so the site states only the rule, not a fine.
- **Calories on menus:** Dubai Municipality's Food Safety Department issued a 2019 circular asking food outlets to show calories beside each item at the point of sale (Gulf News, 21 May 2019: https://gulfnews.com/uae/dubai-municipality-clarifies-heres-how-dubai-eateries-must-display-calories-on-menus-1.64070408), then deferred the mandatory phase by two years (Gulf News: https://gulfnews.com/uae/calorie-display-in-dubai-menus-delayed-for-two-years-1.65352261). Its "Guide for Calorie Declaration in Food Establishments" (v30, 22 Nov 2020: https://dmpmedia.dm.gov.ae/uploads/2021/04/Guide-for-Calorie-Declaration-in-Food-Establishments-v30-22-Nov-2020.pdf) sets out the method. I found no 2025 or 2026 source that confirms the current status, so the site makes no claim that calories are required: it shows a placeholder field and says a live site would use the restaurant's own calculation. A real client build must confirm the current rule with Dubai Municipality before launch.
- **Ramadan hours:** stated as the brand's own plan; dates "follow the moon sighting". No claim about daytime dining rules.

## 11. Images

Seven Higgsfield `nano_banana_pro` jobs at 2k (2 credits each, 14 credits in all, no retries; the seventh, `grid-c`, was added in the review round; one job first failed on an expired session before it was submitted and was simply re-run). Each was checked by eye for hands, faces, warped geometry, fake text and logos. The account is shared with other concept builds running at the same time, so the account balance (184.37 before, 43.37 after) does not measure this concept alone; the count above is per job.

Shared prompt tail: "Photographed on a full-frame camera with a 50mm lens, natural daylight, real textures, true-to-life colour, editorial food photography for a printed menu, slight film grain. No text, no lettering, no signage, no logos, no labels or printing on any packaging, no watermarks, no glow, no neon, no lens flare."

| Name | Use | Ratio | Prompt (before the shared tail) | Notes |
| --- | --- | --- | --- | --- |
| `hero` | Hero, full bleed (AVIF + WebP, preloaded) | 16:9 (2752 x 1536) | Overhead flat-lay photograph shot straight down onto a matte painted tabletop in a soft muted pistachio green. A shared Levantine and Gulf meal: a dented steel tray of charcoal-grilled chicken shish and lamb kofta skewers with charred tomatoes and green chillies, a round of blistered flatbread, a shallow bowl of smooth hummus with olive oil and paprika, a plate of tabbouleh, a small bowl of pink pickled turnips, a dish of spiced rice with toasted almonds. Two hands reach in from the right edge, one tearing bread, one lifting a skewer: a woman's hand with a thin gold ring and a man's hand with a white sleeve cuff, natural relaxed fingers. All dishes clustered on the right two thirds, the left third of the green tabletop clear and empty. Soft window daylight from the left, gentle natural shadows. | Kept. Left 45% is empty green for the headline. The table green is a cooler sage than #A8B57A, so the hero block uses the photo's own green (about `#B9C7B1`, charred black on it about 10:1) behind the text, so the photo sits on a flat block of the same colour with no fade or overlay. |
| `grid-a` (cropped to `hummus`, `moutabal`, `fattoush`, `falafel`, `manousheh`, `rolls`) | Mezze tiles on the menu board | 3:2 source (2528 x 1696), six 784 px square crops | Overhead food photograph shot straight down onto a flat matte warm cream surface the colour of tahini. Six separate plates in a neat grid of three columns and two rows, each plate fully inside its own cell: hummus with chickpeas and paprika; aubergine moutabal with pomegranate; fattoush with fried bread and sumac; three falafel with tahini and parsley; a za'atar flatbread; golden fried cheese rolls. Simple handmade ceramic plates in off-white and charcoal. Soft daylight from the top left. | Kept. One job gives six matching tiles on the same cream block. The menu copy follows the photo: three falafel, three cheese rolls. Bottom-row crops moved down so no slice of the top-row plates shows. |
| `grid-b` (cropped to `mixedgrill`, `machboos`, `shawarma`, `seabream`, `kunafa`, `muhallabia`) | Grill, rice and wraps, and sweets tiles | 3:2 source, six square crops of 708 to 784 px | Same set-up on a flat matte soft muted pistachio-green surface: a steel tray of mixed grill with chicken shish, lamb kofta and a charred tomato; chicken machboos with toasted almonds and raisins; a chicken shawarma wrap cut in half; a grilled white fish fillet with lemon and herbs; a square of kunafa with crushed pistachio; a glass bowl of milk pudding with ground pistachio and dried rose petals. | Kept. The mixed grill tray also shows lamb cubes, which suits "mixed grill". |
| `grid-c` (cropped to `tawook`, `kofta`) | Shish tawook and lamb kofta tiles (review round, replacing 2.1x zoomed crops of the mixed grill photo) | 3:2 source (2528 x 1696), two 1320 px square crops | Same set-up on the pistachio-green surface: left, two skewers of grilled chicken shish tawook with thin fries and a little bowl of toum on an off-white plate; right, two lamb kofta skewers on flatbread with parsley, sumac red onion and a charred tomato on a charcoal plate. | Kept. Both dishes now match their menu copy and are as sharp as the other tiles. |
| `grill` | Order or delivery section, portrait | 4:5 (1856 x 2304) | Inside the open kitchen of a small neighbourhood restaurant in Dubai. A long charcoal grill with rows of lamb kofta and chicken skewers over red-hot coals, a little smoke. A cook, a South Asian man in his thirties in a plain charcoal t-shirt and plain black apron, turns two skewers with one hand; framed from the side and tight on forearms, hands and grill. Stainless steel worktop with a tray of flatbread. Warm side-window daylight mixed with the orange of the coals. | Kept. Hands and skewers read correctly; the lower half of his face shows in profile, which is fine. |
| `counter` | Delivery and pickup section | 4:5 (1856 x 2304) | Pickup counter of a small neighbourhood restaurant in Dubai, late afternoon. Across a plain cream stone counter, a young Arab woman on staff in a plain dark green apron, long-sleeved black top and black headscarf hands a folded brown paper takeaway bag with no printing to a delivery rider, a South Asian man in a plain grey jacket with no logos holding an unmarked dark helmet. Framed at chest height, faces partly cropped. | Kept. Bag and helmet are blank; no app colours or marks anywhere. |
| `iftar` | Ramadan and catering sections | 3:2 (2528 x 1696) | Overhead photograph straight down onto a long low table laid for a shared evening meal in a Dubai home during Ramadan: a large platter of lamb ouzi rice with toasted nuts, bowls of lentil soup, dates, fattoush, hummus, flatbreads, small glasses of laban and jallab with pine nuts. Hands of family members of different ages reach in to share, modest long sleeves. Warm low evening light from one side, plain cream tablecloth. | Kept. Busy frame with many hands; every hand checked, none malformed at display size. Used cropped (object-position centre) so the platter leads. |

Files in `public/demos/restaurant-website-dubai/img/`: `hero-{640,1024,1600,2400}.{avif,webp}`; `{grill,counter,iftar}-{640,1024,1600}.webp`; dish tiles `{hummus,moutabal,fattoush,falafel,manousheh,rolls,mixedgrill,seabream,tawook,kofta}-{480,720}.webp` and `{machboos,shawarma,kunafa,muhallabia}-{480,708}.webp` (crops are not upscaled). Raw files and job records: the session scratchpad, `concepts/restaurant-website-dubai/raw/`.

## 12. Build notes (28 Oct 2026)

- Homepage built by hand: `public/demos/restaurant-website-dubai/index.html`, `styles.css`, `main.js` (own code about 139 KB). QA rounds b1 to b3: no console errors, no failed or foreign requests, no overflow from 360 to 1440 px, nothing hidden with or without reduced motion.
- Signature interaction, branch-aware ordering: choose Delivery (type an area, or a quick pick) or Pickup (choose a kitchen). The board greys out dishes that kitchen does not make, the ticket recalculates the area's fee and minimum, free delivery over AED 150, the VAT share, and the earliest ready or delivery time in Dubai time from that kitchen's hours, with a Today or Tomorrow slot strip to schedule.
- To make the branch logic real, the FAQ now says the menu is "nearly" the same: za'atar manousheh is Jumeirah only (bread oven), and grilled sea bream is not served at JLT. Prices are the same everywhere.
- Shish tawook and lamb kofta now have their own photo (`grid-c`), so no tile reuses another dish's picture.

## 13. Review round (28 Oct 2026, captures c1 to c3)

A creative director and QA pass on the b3 build found and fixed:

- Shish tawook and lamb kofta tiles were 2.1x zoomed crops of the mixed grill tray (soft, and each showed the other dish). New dedicated photo, cropped to two tiles.
- Arabic dish names sat beside the English name on some tiles and below it on others. They now always sit on their own line under the name; branch cards do the same on phones.
- The drawn map put "Dubai Marina" and "Deira" in the sea, the JLT pin sat on Sheikh Zayed Road, the "Jumeirah" label crossed the road, and every label was 6 to 9 px on a phone. Labels now sit on land (Marina follows the coast, Jumeirah follows the road), Deira is dropped, JLT moved inland, label colours meet AA, and phones get larger map type.
- Catering package cards had their titles at different heights. They share rows now (CSS subgrid), so number, name, price and note line up.
- The catering form left an empty cell in its second row on wide screens. Package now spans two columns.
- Phone hero: the 4:3 photo showed mostly empty table, and the eyebrow broke inside "Business Bay". The photo is square and framed on the food; the eyebrow breaks after the colon.
- Phone category tabs hid "Sweets" completely off-screen. Tighter tabs let it peek in, which shows the bar scrolls.
- A cream strip showed under the footer on phones (space kept for the order bar). The footer now holds that space in its own colour, and shows the Arabic wordmark again.
- The disabled "Place order" button label was 3.5:1. Darker grey, now 5.3:1.
- The hero image (LCP) was set to decode async; that hint is removed. Quick-pick area buttons grew to 40 px tap targets. The area placeholder no longer truncates on phones.
- If a visitor switches reduced motion on mid-visit, the motion class is now removed in the matchMedia cleanup, so nothing can be left hidden.
- The 14 empty availability notes are created by the script only when a dish is greyed out, which keeps our own code under 140 KB.

