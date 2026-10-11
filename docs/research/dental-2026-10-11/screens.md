# Dental clinic software: the screens plan

**Stage:** screens (desktop and phone), the interactive viewer's picks and the narrated tour. **Written:** 11 Oct 2026, IST, for the founder's dental software brief and his addition about AI (both of 11 Oct 2026). **Planning only:** nothing in the repo, the live site or any account was changed; SafarDesk's code was read, never edited.

**The product's name is not chosen here.** Every screen, line and file below says `[Product]`. In the build it is one constant (`PRODUCT` in the sample data, as SafarDesk's `data.ts` has), so the brand stage's name lands everywhere at once. The same goes for the product mark (a slot is sized for it in §2.6).

**Contents:** 0 the short version · 1 what I read · 2 the look · 3 reusing SafarDesk's machinery · 4 the sample world · 5 the screens, one by one · 6 rules the AI and reminder screens must follow, by country · 7 every area of a dental clinic, and where it lives · 8 the interactive viewer (10 screens) · 9 the narrated tour (12 moments, about 69 seconds) · 10 build notes, checks and effort · 11 decisions for the founder · 12 sources and what I could not verify

---

## 0. The short version

- **The look** comes straight from the six references: a light app on a soft ground, white bento cards with big radii, pill tabs, a charcoal icon rail (ref-4, ref-6), solid colour blocks in periwinkle `#9BA0FC` and mint `#A1E79F` (ref-4, ref-5), a dashed "add" card (ref-4), a patient list beside a bento profile (ref-1), alert and warning boxes and tag chips (ref-2), a month calendar with dots (ref-3, ref-6) and gauge arcs (ref-6). Two rules from the contrast check: **never white text on periwinkle (2.38:1) and never slate `#8495AC` for small text (3.05:1)**; charcoal on periwinkle is 6.03:1 and a darker slate `#5B677A` is 5.73:1 (§2.2).
- **What we never copy from the references:** photos of people (initials and drawings instead), "AI diagnosis" and confidence bars (no medical claims), frosted glass and glows (the founder's standing rule), and any real brand.
- **Machinery:** a new kit at `src/components/proposals/dental/`, built the way SafarDesk's is (design pixels via `--sdpx`, one `p` intro progress per screen, server-safe pieces shared by the viewer, the print sheets and the tour, a deterministic tour drawn from time `t`). `transport/` stays untouched (§3).
- **The sample world:** "Sample Dental Clinic" in Kakkanad, Kochi (4 chairs) with a second branch in Edappally (2 chairs), six dentists (three visiting, each paid a share), **today = Monday 26 October 2026, 11:40 am**, money in rupees with Indian grouping. Patients have fictional Kerala names and initials avatars, phone numbers are always masked, and every figure that sits beside another adds up (§4).
- **17 screens are specified** for desktop and phone (§5), including the four AI additions: the **AI assistant** (answers from the clinic's own records, shows what it looked up, acts only after a confirm, never gives medical advice), the **AI receptionist** (answers and makes calls, says it is an AI and that the call is recorded, hands over to a person when asked, on pain or bleeding, or when unsure), the **Automations route** (every task a rule: trigger, conditions, action by WhatsApp, SMS, email or AI call, timing, run log) and the **follow-up widget** on the dashboard.
- **The viewer's 10 screens** (§8): Clinic dashboard, Ask [Product] (AI assistant), Calendar, AI receptionist, Automations, Patients, Chart and treatment plan, Bills and accounts, Stock, Patient app (phone). Every ask in the founder's brief is in one of them.
- **The tour** (§9): 12 moments in about 69 seconds, told as one day at the clinic: dashboard, follow-ups, a call the AI answers, the calendar, the patient, the chart, the bill, the accounts, the stock, the automations, the owner asking the AI, the patient's app. Same pipeline as SafarDesk (Gemini voice, licensed bed, synthesised effects, keyframe zooms on the words, captions).
- **Rules by country** for reminder and follow-up calls are in §6 (India's A2P call rule and DPDP; the UAE's telemarketing rules; Qatar and Kuwait as far as I could check; WhatsApp's AI and opt-in rules). Two scope warnings for the Gulf pages: **Dubai has required an EMR in every licensed facility, dental clinics included, since a 2021 policy, and connection to NABIDH is described as mandatory**; **Abu Dhabi is described as requiring a connection to Malaffi** (§6.4; partly secondary, for the rules stage to confirm). A custom build there either connects (a scoped, tested step) or runs the clinic's operations beside a connected EMR.
- **Proof under the AI screens** must follow the consent register: the Skymark Education receptionist line is today allowed only on `/services/ai-automation`, one sentence on `/services/crm-development` and `/pricing` (CONSENT-REGISTER §1), so using it on the dental page needs a new register row first, and how it works is never described until G27d is answered (§5.12).

---

## 1. What I read (11 Oct 2026)

- **The six references**, each opened with the Read tool: `source-media/dental-refs/ref-1.png` to `ref-6.png` (§2.1 says what each gives us).
- **SafarDesk, read only:** `src/components/proposals/transport/` (all 21 files' structure; `kit.tsx`, `registry.tsx`, `TransportScreens.tsx`, `frames.tsx`, `format.ts`, `data.ts`, `charts.tsx`, `office-a.tsx` in part, `phone.tsx` in part, `TourStage.tsx`, `tour-timeline.ts`, `TransportTour.tsx` lines 1 to 420 and its scene code, `sd.module.css` tokens, `tour.module.css`, `TransportScreensPrint.tsx`), `src/content/proposals/types.ts` and `index.ts`, the SafarDesk content file's head and `screens`, `src/app/proposals/_components/kits.tsx` and `TourPlayer.tsx`, `src/content/films.ts` (the `safardeskTour` entry), and `~/marketlube-video/safardesk-tour/README.md`.
- **The AI agents research:** `docs/research/ai-agents-2026-10-09/facts.md` (§1 India, §2 UAE, §3 WhatsApp, §7 safe wording, §8 open items).
- **House rules on proof:** `docs/CONSENT-REGISTER.md` (the Skymark and Xale rows), `docs/TASKS.md` (D66, D82, G27d), `docs/research/it-founder-answers-2026-10-08.md`, and the memory notes on positioning, no AI look, no em dashes, silent test browsers and no app links in tests.
- **Web checks** for this plan (cited in §12): the reference font, WhatsApp template categories and opt-in, GST on health care in India, VAT on health care in the UAE, NABIDH and Malaffi, ABDM's milestones, FDI tooth numbering, Qatar's and Kuwait's marketing consent rules, Kerala's October 2026 holidays, and public price ranges for dental treatment in Kochi (to keep the sample price list plausible).
- **Sibling stages** are working in the same folder (`rules-work/`, `seo-work/`, `work/`). I did not read or change their files; where my plan touches their ground (rules, the font, the name), I say so.

---

## 2. The look, from the six references

### 2.1 What each reference gives us

| Ref | What it shows | What we take | What we leave |
|---|---|---|---|
| ref-1 | "Medica": a white app on a blue gradient frame, a top row of pill tabs (active pill charcoal with a lime icon dot), round icon buttons, "Hi Renata," then a big page title, a charcoal "+ Add New Patients" pill, a search pill with Filter and Sort, a patient list of pill rows (name, condition, status chip, date, chevron) beside a bento profile (photo card with message and call buttons, a 2 by 2 "Treatment" tile grid, "Detailed Diagnosis", "Test" chips, a pale blue "Next visit 10/21" block, a heart illustration card) | The Patients screen almost as drawn: list on the left, bento profile on the right; the big "Next visit" date block; the 2 by 2 treatment tiles; status chips; the greeting plus big title page head; charcoal pill buttons | The photo of a real person (an initials monogram on a solid tint instead); cardiac content |
| ref-2 | Three phones on a soft teal and peach ground: "AI Diagnosis" (a red-flag banner, risk chips, confidence sliders), a medicine card (a photo of a pill bottle, dose line, an amber warning box, "Based on symptoms", PDF / Share / Save), patients as cards with tag chips (allergy chip in pink), age, sex and blood group chips, edit and delete icons | The phone app's look: back button circles, centred titles, big rounded primary buttons, soft vertical tint at the top; the alert banner (for medical alerts); the amber warning box (for the allergy check on prescriptions); the medicine card with PDF, Share and Save; tag chips with allergies in rose | AI diagnosis, risk scores and confidence bars (no medical or diagnostic claims, ever); the photo; teal as a colour |
| ref-3 | A royal blue sidebar of icons, "Good Morning Dr. Kim!" with the name in colour, a hero card "Visits for Today 104" with New and Old patient sub-cards and delta chips, a patient list with initials avatars and coloured visit types and time chips, a consultation card, a month calendar with red dots, "Upcoming" | The greeting with the name in colour; the visits hero with two sub-tiles; initials avatars in pastel circles; time chips; the month calendar with dots | The doctor photo; the "Daily read" article card; the saturated blue (our accent is periwinkle) |
| ref-4 | A laptop: a charcoal icon rail with a periwinkle top tile, "Good morning Dr Luke", a dashed card "12 Patient appointments" with a charcoal "+ Add new appointment" pill, a mint card "2.2k Inbound Calls / 856 Problems Solved", a periwinkle card "Must to listen", Weekly / Monthly / All time tabs, a bar chart of grey bars with one periwinkle bar and a dot, a week strip with today ringed, "Today Schedule" rows with call and video icons, a pale yellow "Must to read" card | The desktop shell (charcoal rail); the dashed "add" card; the mint calls card (the AI receptionist's card on our dashboard); the periwinkle card (our "Ask [Product]" card); the bar chart with one highlighted bar; the week strip; schedule rows with call buttons (our follow-up rows) | White text on periwinkle (it fails contrast: §2.2) |
| ref-5 | The type and palette: "Luxora Grotesk"; `#9BA0FC`, `#A1E79F`, `#2A2A2A`, `#8495AC`, `#FFFFFF` | The five colours as the base of the palette; the font, or a free near match (§2.3) | |
| ref-6 | A laptop: top pill tabs (active blue), a left rail of rounded icon tiles (active black), a patient details card, three gauge cards (84%, 91%, 58% arcs with deltas and an arrow button), "Patient Demographics" as stepped soft bars, a patient table with status chips ("Visited", "Canceled"), a month calendar with coloured dots and a legend | Gauge arcs (chair use, recall booked, plans accepted); the stepped bar chart (new patients by source); the table style with status chips; the calendar dot legend (we colour by visit type) | The photos |

### 2.2 Palette, tints and contrast

Measured with the WCAG formula (script: `screens-work/contrast.py`). AA needs 4.5:1 for small text and 3:1 for large text and icons.

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--ink` | `#2A2A2A` (charcoal) | All main text, the rail, charcoal pills, the active state | 14.35 on white |
| `--ink-2` | `#5B677A` | Small secondary text (dates, notes, labels) | 5.73 on white, 5.26 on the ground |
| `--slate` | `#8495AC` | Icons, borders, large numbers' units, chart axes only, **never small text** | 3.05 on white (large text and icons only) |
| `--peri` | `#9BA0FC` | Solid blocks and fills (the Ask card, the active rail tile, highlighted bars), **always with charcoal text** | charcoal on it 6.03; white on it 2.38 (fails) |
| `--mint` | `#A1E79F` | Solid blocks and fills (the receptionist card, "paid", "done"), charcoal text | charcoal on it 9.87 |
| `--ground` | `#F4F5F9` | The app's background | |
| `--card` | `#FFFFFF` | Cards | |
| `--line` | `#E7E9EF` | Hairlines | |

Soft tints for chips, visit blocks and status, each with its deep ink (all pass AA for small text):

| Tint | Background | Ink | Contrast | Meaning |
|---|---|---|---|---|
| peri | `#EEEFFF` | `#4349C9` | 6.07 | Root canal; "booked by AI" tags; links on white (`#4349C9` is 6.92 on white) |
| mint | `#E6F8E5` | `#1E6B2B` | 5.93 | Cleaning; confirmed; paid; done |
| sky | `#E3F1FF` | `#1A5C99` | 6.03 | Check-up and consultation; waiting |
| butter | `#FAF5C6` | `#665500` | 6.61 | Filling; not confirmed yet; expiring soon |
| rose | `#FFE6E4` | `#B42318` | 5.54 | Extraction and surgery; allergies; missed; overdue |
| peach | `#FFEADD` | `#A23C0F` | 5.66 | Crowns, bridges and dentures; lab work |
| lilac | `#F3E9FF` | `#6A2BAE` | 6.97 | Braces and aligners |
| grey | `#F0F2F5` | `#475467` | 6.85 | Cancelled; blocked time; neutral |

Deeper tones for data marks (bars, dots, stacks), to be checked with the dataviz skill's validator at build: peri `#7C82F5`, mint `#4FBF5A`, sky `#5AA3F0`, butter `#D8B70F`, rose `#EF5F57`, peach `#F28A4E`, lilac `#A779EE`, slate `#8495AC`. Colour is never the only signal: every visit block carries its type in words, every status chip its word, every chart a legend or labels.

**Ground and gradients.** Cards are solid white and blocks are solid tints. The only gradient is a soft vertical tint at the top of the phone app (periwinkle-soft to white), as in ref-2. No frosted glass, blur, glows or neon lines anywhere (the founder's standing rule for our design; ref-2's translucent cards become solid).

### 2.3 Type

- **Luxora Grotesk** (ref-5) is a commercial family: MyFonts lists it under Fontastica, and a search summary of Fontspring gives "14 fonts from $89.00", designed by Jean Johnson and published by Designova (MyFonts and Fontspring, seen in search results on 11 Oct 2026; Fontspring's page returned HTTP 403 to WebFetch, so the web licence terms are **not verified**).
- **Recommendation:** use **Figtree** (Google Fonts, open licence, weights 400 to 700 confirmed on fonts.googleapis.com on 11 Oct 2026): a geometric grotesk with a double-storey "a" and round forms, close to the ref-5 sample. Load it with `next/font/google` inside the dental kit only, as `--font-product`, so the rest of marketlube.in keeps Poppins. If the founder or the brand stage wants Luxora itself, buy the web licence and swap one variable.
- Sizes (design pixels on the 1280 wide desktop): page title 28/600, greeting 22/600, card title 15/600, body 13/400, small 11.5/500, big numbers 30 to 44/600 with tabular figures. Phone (390 wide): title 20/600, body 14/400, big date 40/600.

### 2.4 Shapes, cards, charts and icons

- Radii: cards 24, tiles 16, pills 999, the rail 28, phone buttons 20. Shadows: one soft shadow on cards (as SafarDesk's `--shadow`), none on blocks.
- Cards: title row (title, small sub, an arrow button at the top right as in ref-6), content, no inner borders except hairlines in tables.
- Charts (plain SVG, drawn to scale, `p` from 0 to 1, as `charts.tsx`): reuse **Bars** (6 months billed and collected, one bar highlighted as in ref-4), **Donut** (call outcomes, expenses), **Spark**; new **Gauge** (ref-6 arcs: chair use, recall booked, plans accepted), **StackBar** (money owed by age, today's visits by status), **SteppedBars** (ref-6: new patients by source), **WeekStrip** (ref-4) and **MiniMonth** (ref-3 and ref-6, dots under days).
- Icons: lucide-react 1.48.0, already installed. It has no tooth icon (checked in `node_modules`), so the kit draws its own tooth glyphs (a molar, a premolar, an incisor, mirrored; also used in the chart, §5.5). Useful lucide names that exist: `phone-incoming`, `phone-outgoing`, `phone-missed`, `headset`, `mic`, `languages`, `workflow`, `bot-message-square`, `calendar-clock`, `calendar-check`, `pill`, `pill-bottle`, `syringe`, `package`, `scan-barcode`, `flask-conical`, `file-signature`, `receipt-indian-rupee`, `wallet`, `hand-coins`, `gauge`, `users-round`, `baby`, `shield-check`, `send`.
- No WhatsApp or UPI logos: a message icon and the word "WhatsApp", the word "UPI".

### 2.5 Navigation

- **Desktop (1280 by 760 screen):** a charcoal rail, 84 wide, inset 12 from the edges, rounded 28 (ref-4), with the product mark tile on top and 12 items, each an icon with a tiny label under it (10.5 px, so viewers can read it): Today, Calendar, Patients, Bills, Accounts, Stock, Lab, Automations, Calls, Ask, Reports, Settings. The active item is a periwinkle tile with a charcoal icon (6.03:1). A top bar holds the greeting or page title, the branch switch ("Kakkanad"), a search pill ("Search patients, phone numbers, bills"), an "Ask [Product]" pill (periwinkle, charcoal text), the bell with a dot, and the profile chip (initials, name, role). Sub-views are pill tabs under the title (ref-1, ref-6).
- **Phone, clinic side (390 by 844):** a bottom tab bar: Today, Calendar, Patients, Ask, More; screens stack as cards; tables become lists.
- **Phone, patient app:** a bottom tab bar: Home, Visits, Bills, Records, Profile; back circles and centred titles (ref-2).
- **Tablet (chairside charting):** the desktop layout at 1024 wide with the rail collapsed to icons; the chart gets the whole width.

### 2.6 The product mark slot

A rounded tile (32 in the rail, 48 on the patient login, 96 on the tour's title card) and a wordmark in charcoal. Until the brand stage delivers, the kit draws a periwinkle tile with a charcoal tooth glyph, like SafarDesk's `Mark` (a made-up product, no real brand).

---

## 3. Reusing SafarDesk's machinery

SafarDesk proved the pattern on 10 Oct 2026. The dental kit copies it into `src/components/proposals/dental/` and adapts it; nothing in `transport/` changes (it is live). Shared helpers can be pulled into a common folder later, once both kits are stable.

| SafarDesk piece | What it does | In the dental kit |
|---|---|---|
| `sd.module.css`, `.app { --sdpx: calc(100cqw / 1280) }` | Every length in design pixels, so a screen scales as one picture in any frame, in print and in the tour, with no JavaScript | Same idea, new tokens (§2.2), new file `dn.module.css`; phone at 1/390 |
| `frames.tsx` | Desktop browser frame (1280 by 800 with a 40 bar) and phone frame (414 by 868 around 390 by 844); the address pill says "SafarDesk, {title}" | Same frames; the pill reads "[Product], {title}" |
| `kit.tsx` | AppShell (sidebar, top bar), Card, Pill, IconTile, Btn, Skel, `ringStyle` for the tour's highlight, PageHead, Money, PhoneApp | New shell (charcoal rail, §2.5) and new atoms: StatusChip, VisitBlock, Avatar (initials), ToothGlyph, AlertBox, WarnBox, FlowStep, ChatBubble, ConfirmCard, TranscriptLine, MaskedPhone, Inr (rupee amount with Indian grouping). `ringStyle` and `Skel` copied as they are |
| `format.ts` | Hand-written number formats (no `Intl`, so server, browser and recorder print the same), easing, `span`, `countUp` | Copy; add `inr(1248600)` → "12,48,600" (Indian grouping by hand) and `rupees()` → "₹12,48,600" |
| `charts.tsx` | Area, Donut, Bars, Spark; `p` draws them; print-safe flat fills | Copy Bars, Donut, Spark; add Gauge, StackBar, SteppedBars, WeekStrip, MiniMonth (§2.4) |
| `data.ts` | All sample data, with the sums written in its header | New `data.ts` (§4), with the same header of sums, and a test that checks them |
| `registry.tsx` | Screen ids, which frame, whose login, `renderScreen()` | New ids (§8), roles Owner, Front desk, Dentist, Accounts and stock, Patient or family |
| `TransportScreens.tsx` | The viewer: role chips and screen tabs (tablists with arrow keys), Previous and Next, crossfade, count-up on view, swipe on tablets, sideways pan for desktop screens on phones, "Sample screen with made-up data" on every caption | Copy as `DentalScreens.tsx`; add the interactive states of §8.3 |
| `TransportScreensPrint.tsx` | All screens two to an A4 page for the PDF | Copy as `DentalScreensPrint.tsx` (10 screens, 5 sheets; 4 optional extras, §8.4) |
| `TransportTour.tsx`, `tour-timeline.ts`, `TourStage.tsx` | The tour as a pure function of `t`: camera shots eased onto boxes, rings, kinetic labels, sound-effect moments, a recorder hook (`window.__tourSeek`) | Copy as `DentalTour.tsx` with its own timeline from the new voice-over; a separate dev stage route (for example `/dev/dental-tour`), so SafarDesk's stage stays as it is |
| `kits.tsx` (proposal route) | Wires a slug to its Screens, ScreensPrint and film | One more line when the page's slug exists |
| `~/marketlube-video/safardesk-tour/` | Voice (Gemini, voice Puck), the music bed and its beat map, 14 synthesised effects, the audio check, the recorder | A sibling folder for the new film (§9.5) |

---

## 4. The sample world (`data.ts`)

Everything here is made up for the sample screens and the tour. Every screen says "Sample data".

### 4.1 Time, place, people

- **Today:** Monday 26 October 2026; **now:** 11:40 am. (The holidays around it are Gandhi Jayanti on 2 Oct and, in Kerala, Mahanavami on Tue 20 Oct and Vijayadashami on Wed 21 Oct, per Onmanorama's 2026 list, seen through a search summary; 26 Oct is an ordinary working day.) If the build week moves, move `TODAY` and every date in §4 by the same number of days and keep the weekdays (Dr. Faisal's Mondays and Thursdays, Dr. Ann's Tuesdays and Fridays, Dr. Hari's Saturdays).
- **Clinic:** "Sample Dental Clinic" (the word "Sample" is part of the name on purpose: no real clinic is imitated). Branches: **Kakkanad** (main, 4 chairs, Mon to Sat 9:00 am to 7:00 pm, lunch 1:00 to 2:00 pm, closed Sunday) and **Edappally** (2 chairs, Mon to Sat 10:00 am to 8:00 pm). Patients on file: 3,486 at Kakkanad and 1,212 at Edappally. File numbers look like `KKD-2318`.
- **Dentists** (first names only, initials avatars, no photos):

| Dentist | Work | Days | Paid |
|---|---|---|---|
| Dr. Nisha | Owner; general and cosmetic | Mon to Sat | Owner |
| Dr. Joel | General | Mon to Sat | Salary |
| Dr. Sara | Children | Mon, Wed, Fri, Sat | Salary |
| Dr. Faisal | Root canals (visiting) | Mon, Thu | 40% of his fees collected |
| Dr. Ann | Braces and aligners (visiting) | Tue, Fri | 45% |
| Dr. Hari | Implants (visiting) | Sat | 35% |

  Today's chairs: Chair 1 Dr. Nisha, Chair 2 Dr. Faisal, Chair 3 Dr. Joel, Chair 4 Dr. Sara (the children's chair).
- **Staff** appear by role only ("Front desk", "Accounts"), as SafarDesk did.
- **Labs and suppliers** are named by what they do ("Lab A: crowns and bridges", "Lab B: dentures", "Aligner lab", "Supplier: dental materials", "Supplier: medicines"), never a business name.
- **Medicines** by generic name only (ibuprofen, paracetamol, chlorhexidine, lignocaine), never a brand.
- **Phone numbers** are always masked: `+91 98••• ••214`. No `tel:`, `mailto:` or WhatsApp links anywhere in the mock (buttons are spans; memory rule: test browsers must never open apps on the founder's Mac).

### 4.2 Patients (fictional; initials avatars only)

Names are common Kerala names chosen so that none is, to my knowledge, a well-known person's (I swapped six first picks that matched or came close to the names of people in public life, among them an actor, a film director and a politician). **Before publishing, search each full name with "Kochi" and swap any that belongs to a public figure or a dentist.**

| Patient | Age, sex | File | Where they are | Alerts | Next |
|---|---|---|---|---|---|
| **Athira Varghese** (the tour's patient) | 34, F | KKD-2318 | Root canal 36 done (Dr. Faisal, 12 and 19 Oct); crown prep today; zirconia crown at Lab A, due Mon 2 Nov | **Allergy: penicillin** (rash, 2019) | Crown fit, Tue 3 Nov, 11:00 am, Dr. Nisha |
| Tony Varghese (Athira's husband) | 38, M | KKD-2319 | Check-up today 12:00, waiting since 11:35 | None | |
| Ivana Tony (their daughter) | 7, F | KKD-2320 | Sealants on 36 and 46 today 4:00 pm, Dr. Sara; consent given by Athira | None | Recall Apr 2027 |
| Shihab Ali | 52, M | KKD-1194 | Implant 46, second stage | **Diabetes (type 2)** | Sat 31 Oct, Dr. Hari |
| Sneha Thomas | 27, F | KKD-2876 | Aligners, set 9 of 22 | None | Fri 6 Nov (moved by the AI receptionist from Tue 3 Nov) |
| Joseph Kurian | 61, M | KKD-0457 | Complete dentures, try-in | **On a blood thinner** | Wed 28 Oct |
| Fathima Rinsha | 19, F | KKD-3102 | Braces, monthly review | None | Fri 13 Nov, Dr. Ann |
| Arun Pillai | 41, M | KKD-0981 | Cleaning recall due since 12 Oct, not booked | None | None |
| Lakshmi Amma | 68, F | KKD-0213 | Extraction 18 on Sat 24 Oct; check-in call today | **High blood pressure** | Review Sat 31 Oct |
| Navas K | 45, M | KKD-1650 | Fillings 24 and 25 today 5:00 pm; old balance ₹1,200 | None | Today |
| Neha Joseph | 31, F | KKD-3355 | Whitening session 2 done today (cosmetic) | None | |
| Sajan George | 50, M | KKD-1402 | Bridge 14 to 16 at Lab A, due Sat 24 Oct, **2 days late** | None | Fit to book when it's back |
| Aysha Hiba | 24, F | KKD-3410 | Wisdom tooth 38 consult today 3:00 pm, not confirmed; asked for a callback at 10:12 | None | Today |
| Kiran Das | 36, M | KKD-2001 | Missed his 10:30 filling (47) today | None | To rebook |
| Bincy Mohan | 44, F | KKD-1733 | Gum treatment, 2 of 4 quarters done | None | Today 2:00 pm |
| Haris | 29, M | new | Called at 11:38; the AI booked a cleaning today 4:30 pm with Dr. Joel | None | Today |

### 4.3 Today at Kakkanad (34 visits)

Statuses at 11:40 am. Times are start to end.

| Chair, dentist | Visits |
|---|---|
| Chair 1, Dr. Nisha | 9:00 Devika Suresh, check-up (done) · 9:30 Neha Joseph, whitening session 2 (done) · 10:30 Kiran Das, filling 47 (**missed**) · 11:00 to 12:00 **Athira Varghese, crown prep 36 (in chair)** · 12:00 Tony Varghese, check-up (**waiting**, checked in 11:35) · 2:00 pm Bincy Mohan, deep cleaning, upper left (confirmed) · 3:00 pm Aysha Hiba, wisdom tooth consult (**not confirmed**) · 5:00 pm Navas K, fillings 24 and 25 (confirmed) · 6:00 pm Lijo Paul, check-up (**not confirmed**) |
| Chair 2, Dr. Faisal | 9:00 Shabna P, root canal 11, visit 1 (done) · 10:00 Nikhil Babu, root canal 26, visit 3 (done) · 11:00 to 12:00 Jithin Raj, root canal 46, visit 2 (in chair) · 12:00 Rinsa K, root canal 15, visit 1 (confirmed) · 2:00 pm Haneef M, root canal 36, visit 2 (confirmed) · 3:00 pm Anitha Paul, root canal 24, visit 1 (confirmed) · 5:00 pm Bindu Ramesh, root canal 37, visit 1 (**not confirmed**) |
| Chair 3, Dr. Joel | 9:00 Gopika S, check-up (done) · 9:30 Faris M, cleaning (done) · 10:00 Joseph Kurian, dentures bite record (done) · 10:45 Anoop K, walk-in, toothache check (done) · 11:15 to 11:45 Sruthi V, cleaning (in chair) · 11:45 Rahul P, filling 16 (**waiting**, checked in 11:32) · 12:15 Sameer Ali, extraction 48 review (confirmed) · 2:00 pm Divya Raj, cleaning (confirmed) · 2:30 pm Jose Antony, crown fit 16 (confirmed) · 4:30 pm **Haris, cleaning (booked by AI at 11:39)** · 5:30 pm Ramesh T, check-up (confirmed) · 6:00 pm Vineeth S, filling 36 (confirmed) |
| Chair 4, Dr. Sara | 9:30 Aadhi (5), walk-in, tooth pain check (done) · 12:30 Aadhya (6), fluoride (confirmed) · 4:00 pm Ivana Tony (7), sealants 36 and 46 (confirmed) · 4:30 pm Rayan (9), filling 75 (confirmed) · 5:00 pm Krish (11), braces consult (confirmed) · 5:30 pm Nivedya (8), check-up (**cancelled**, rebooked to Wed) |

**Sums:** 9 done + 3 in chair + 2 waiting + 18 to come + 1 missed + 1 cancelled = **34** (two walk-ins). New patients today: 4 (Haris, Anoop K, Aadhi, Krish); returning 30. Not confirmed among those still to come: 3 (Aysha, Bindu, Lijo). Tomorrow (Tue 27 Oct): 28 visits, 19 confirmed by WhatsApp, **9 not yet** (the AI receptionist calls them at 5:00 pm). Free slots that matter: Chair 3 at 3:30 and 5:00 pm (the AI offers "4:30 or 5:00" before Haris takes 4:30); Chair 1 at 6:30 pm (where Aysha's consult is dragged in the tour).

Week (Mon 26 to Sat 31 Oct), visits a day: 34, 28, 30, 31, 29, 24. October: closed on Sundays, 2 Oct and 20 Oct (Mahanavami).

### 4.4 Money (rupees, Indian grouping)

| Figure | Value | How it adds up |
|---|---|---|
| Billed today | ₹61,200 | |
| Collected today | **₹48,350** | UPI ₹27,850 + cash ₹12,500 + card ₹8,000 |
| Billed in October (1 to 26 Oct) | **₹12,48,600** | |
| Paid on October's bills | ₹9,32,100 | new money ₹8,22,100 + advances used ₹1,10,000 |
| Still to collect on October's bills | ₹3,16,500 | 12,48,600 minus 9,32,100 |
| Older bills still unpaid | ₹1,42,300 | |
| **Money owed now (all open bills)** | **₹4,58,800** | 3,16,500 + 1,42,300 |
| By age | 0 to 30 days ₹3,38,700 · 31 to 60 ₹72,400 · 61 to 90 ₹31,900 · over 90 ₹15,800 | = 4,58,800 (the 0 to 30 bucket is October's 3,16,500 plus ₹22,200 from late September) |
| **Advances held** (deposits not yet used) | **₹2,40,000** | of which received in October ₹75,000 |
| Cash in during October | ₹9,51,100 | 8,22,100 + 75,000 advances + 54,000 on older bills |
| Last 6 months, billed / collected | May 11,84,200 / 11,52,000 · Jun 12,26,900 / 11,98,400 · Jul 12,05,300 / 11,86,900 · Aug 13,10,800 / 12,74,300 · Sep 13,62,400 / 13,05,800 · Oct (to the 26th) 12,48,600 / 9,51,100 | |

**September 2026 (closed month):** income (billed) ₹13,62,400; expenses ₹11,38,500; **profit ₹2,23,900 (16.4%)**. Expenses: salaries ₹3,42,000 · visiting dentists' share ₹2,08,600 · lab bills ₹1,86,400 · materials and medicines ₹1,52,300 · rent ₹1,20,000 · marketing ₹45,000 · power, water and internet ₹38,700 · equipment upkeep ₹21,500 · other ₹14,200 · software and messages ₹9,800 (sum 11,38,500).

**Visiting dentists' share, September:** Dr. Ann 45% of ₹2,12,000 = ₹95,400 · Dr. Faisal 40% of ₹1,74,500 = ₹69,800 · Dr. Hari 35% of ₹1,24,000 = ₹43,400 · total ₹2,08,600 (paid 5 Oct).

**Bills with a balance** (7 of 64 open bills; these are the dashboard's 7 "Payments" follow-ups):

| Patient | Bill | Total | Paid | Balance | Next step |
|---|---|---|---|---|---|
| Athira Varghese | INV-2026-1043 | ₹18,500 | ₹11,000 | ₹7,500 | At the crown fit, 3 Nov |
| Joseph Kurian | INV-2026-0998 | ₹28,000 | ₹14,000 | ₹14,000 | Reminder 27 Oct, before the try-in |
| Sneha Thomas | INV-2026-0712 | ₹1,20,000 | ₹80,000 | ₹40,000 | Plan: 4 × ₹10,000, next 6 Nov |
| Shihab Ali | INV-2026-0954 | ₹47,000 | ₹25,000 | ₹22,000 | AI call 29 Oct |
| Sajan George | INV-2026-1021 | ₹21,000 | ₹10,000 | ₹11,000 | At the fit (to book) |
| Bincy Mohan | INV-2026-0987 | ₹8,000 | ₹4,000 | ₹4,000 | Payment link sent 24 Oct |
| Navas K | INV-2026-1012 | ₹3,600 | ₹2,400 | ₹1,200 | AI call today 3:00 pm |

Balances shown sum to ₹99,700. Athira's bill: root canal 36 ₹7,500 (Dr. Faisal) + zirconia crown 36 ₹11,000 (Dr. Nisha) = ₹18,500; advance ₹5,000 (UPI, 12 Oct, used on this bill) + part payment ₹6,000 (card, today) = ₹11,000 paid; balance ₹7,500 due at the fit. The bill prints "Health care services: GST exempt" (India exempts health care services by a clinical establishment under S. No. 74 of Notification 12/2017, except cosmetic and plastic surgery that is not reconstructive: secondary sources, §12). Neha's whitening carries a tax class the clinic's accountant sets; the sample shows "Tax: set by your accountant" on that line.

### 4.5 The AI receptionist's morning (23 calls by 11:40)

- **Incoming 14:** handled by the AI 10 (booked 4, moved 2, questions answered 4: timings, parking, prices from the price list), handed to the team 3 (Aysha: pain; Shihab: an insurance question; a caller who asked for Dr. Nisha by name), hung up 1.
- **Outgoing 9:** 4 confirmations (all confirmed), 1 post-op check-in (Lakshmi Amma: fine), 1 missed call returned (booked a check-up Wed 28 Oct, 10:00 am), 2 recall calls (1 booked, 1 no answer), 1 missed-visit call (Kiran Das: no answer).
- **So:** 23 calls, **8 visits booked or moved**, 4 confirmed, **3 handed to the team**, 2 no answer.
- **Queue:** 1:00 pm Bindu Ramesh (confirm today's 5:00 pm) · 3:00 pm Navas K (balance) · 4:00 pm Kiran Das (third try) · 5:00 pm tomorrow's 9 unconfirmed visits.

### 4.6 Follow-ups today (43)

Confirmations 12 (3 today, 9 tomorrow) · Recalls 18 (cleaning due 1 to 26 Oct, not booked; 6 had a WhatsApp and did not reply) · Payments 7 (the table above) · Calls 6 (Aysha's callback; Kiran's missed visit; Bindu's confirmation; Navas's balance; Lakshmi Amma's check-in, done; the missed call returned, done). 12 + 18 + 7 + 6 = 43.

### 4.7 Stock, lab, reports

- **Stock value** at cost ₹3,86,450. **Expiring within 30 days (3 batches):** etchant 37% batch E0326, 7 syringes, 15 Nov · lignocaine 2% with adrenaline batch LA2409, 14 cartridges, 20 Nov · fluoride varnish batch FV2604, 9 tubes, 24 Nov. **Low (2 items):** composite A2 (2 syringes, reorder at 5) · rotary files F1 to F3 (2 packs, reorder at 3). **Draft order** PO-2026-118 to "Supplier: dental materials": composite A2 × 10 at ₹780, rotary files × 4 packs at ₹1,650, lignocaine × 2 boxes of 50 at ₹1,250 = ₹16,900 before GST (GST as on the supplier's bill).
- **Lab cases (5):** Athira, zirconia crown 36, shade A2, Lab A, sent 26 Oct, due 2 Nov, fit booked 3 Nov · Sajan George, PFM bridge 14 to 16, Lab A, sent 14 Oct, due 24 Oct, **2 days late** (alert) · Joseph Kurian, complete dentures try-in, Lab B, due 27 Oct · Sneha Thomas, aligner sets 10 to 14, Aligner lab, due 5 Nov · Shihab Ali, implant crown 46, after stage 2.
- **September report:** 812 visits; 96 new patients (Google 38, Instagram 21, referrals 19, walk-in 12, other 6); 49 missed visits (6.0%); estimates 74 sent, 47 accepted (64%); chair use: Chair 1 84%, Chair 2 71%, Chair 3 79%, Chair 4 58%; recalls 52 due, 34 booked (65%).

### 4.8 Sample prices (Kakkanad, INR, made up within public ranges)

Consultation ₹300 · scaling and polishing ₹1,500 · deep cleaning, per quarter ₹2,000 · tooth-coloured filling ₹1,800 · root canal: front ₹4,500, premolar ₹5,500, molar ₹7,500 · extraction ₹1,000, surgical wisdom tooth ₹4,500 · crown: metal-ceramic ₹7,000, zirconia ₹11,000 · implant (fixture and abutment) ₹35,000, implant crown ₹12,000 · complete dentures (both jaws) ₹28,000 · braces, metal, full course ₹45,000 · aligners, full course from ₹1,20,000 · whitening, in clinic ₹8,000 · sealant per tooth ₹800 · fluoride ₹600 · IOPA X-ray ₹200.

Checked against public ranges for Kochi and India read on 11 Oct 2026 (WhatClinic's Kochi listings: zirconia crowns from ₹6,020, ₹6,000 to ₹8,000 at one clinic and ₹12,000 to ₹40,000 at a hospital; magicpin's India guide: molar root canals ₹5,000 to ₹11,000, scaling ₹600 to ₹2,500, an implant ₹28,000 to ₹70,000; secondary). They are sample prices for a mock, never quoted as what treatment costs.

---

## 5. The screens, one by one

Each screen: what it is for, desktop layout (1280 by 760 design pixels inside the rail and top bar of §2.5), phone layout (390 by 844), widgets and charts, sample data, and states. "Viewer" marks the 10 screens of §8; "tour" marks those the film uses.

### 5.1 Clinic dashboard (`/today`) · viewer 1 · tour

**For:** the owner and the front desk, first thing in the morning and all day.

**Desktop layout**
- **Top bar:** "Good morning, **Dr. Nisha**" (the name in `#4349C9`, as ref-3 colours the name) and "Monday, 26 October 2026 · Kakkanad"; branch switch, search, Ask pill, bell, profile chip.
- **Row 1, four tiles (height 156):**
  - **A, dashed card (ref-4):** calendar icon, **34** "visits today", a StackBar by status (9 done, 3 in chair, 2 waiting, 18 to come, 2 missed or cancelled) with a small legend, "4 new · 30 returning", and a charcoal pill "+ New appointment".
  - **B, mint block (ref-4's calls card):** phone icon in a white circle, **23** "calls today", "8 visits booked or moved", a hairline, "3 handed to your team", and a small "AI receptionist" label. On a live call, a charcoal dot and "On a call now".
  - **C, periwinkle block (ref-4's "Must to listen"):** kicker "Ask [Product]", a sample question in large type, "Who owes more than ₹5,000?", and a charcoal arrow button.
  - **D, white card:** "Collected today" **₹48,350**, a three-part bar (UPI ₹27,850, cash ₹12,500, card ₹8,000), "Billed today ₹61,200".
- **Row 2, left (two thirds): "Chairs now"**, four chair cards: chair and dentist, the patient's initials avatar and name, the work and tooth, a time bar (40 of 60 minutes), and the next patient ("Next: Tony Varghese, waiting"). Chair 1 Athira Varghese, crown prep 36 · Chair 2 Jithin Raj, root canal 46 visit 2 · Chair 3 Sruthi V, cleaning (next: Rahul P, waiting) · Chair 4 free until 12:30 (Aadhya, fluoride). Under them, **an alerts strip** of three chips and "2 more": "3 batches expire within 30 days" (butter) · "Low: composite A2, rotary files" (butter) · "Lab A: Sajan George's bridge is 2 days late" (rose); in the "more": "Consent form not signed: Shihab Ali, implant stage 2 on Sat 31 Oct" and "This week's sterilisation spore test is not logged".
- **Row 2 and 3, right (one third, full height): "Today's follow-ups"** (the founder's widget, §5.1a).
- **Row 3, left:** "Billed and collected, last 6 months" (Bars; October's pair highlighted in periwinkle with a dot and a tag, as ref-4) and "Money owed to you" **₹4,58,800** (StackBar by age with four legend rows) with "Advances held ₹2,40,000" under it.

**5.1a The follow-up widget**
- Title "Today's follow-ups" and a count, **43**. Pill tabs with counts: **All 43 · Confirm 12 · Recalls 18 · Payments 7 · Calls 6**.
- Each row (ref-4's "Today Schedule" rows): initials avatar, name, the reason in plain words, a status chip, and one action button.

| Patient | Reason | Status | One tap |
|---|---|---|---|
| Aysha Hiba | Asked for a callback about her wisdom tooth (10:12) | Waiting for you (rose) | Call back |
| Kiran Das | Missed his 10:30 filling | AI tried at 11:05, no answer · next try 4:00 pm (butter) | Call now |
| Bindu Ramesh | Today's 5:00 pm root canal is not confirmed | WhatsApp at 9:00, no reply · AI calls at 1:00 pm (butter) | Let AI call now |
| Arun Pillai | Cleaning recall, two weeks late | WhatsApp on 19 Oct, no reply (grey) | Send WhatsApp |
| Navas K | Balance ₹1,200, 15 days | Payment link sent 18 Oct · AI call at 3:00 pm (butter) | Send link again |

- Footer: "Tomorrow's 9 unconfirmed visits: the AI receptionist calls at 5:00 pm" and a "Change" link. A "See all" link opens the full Follow-ups list (the same rows, filterable by type, owner and status, with bulk actions).
- **States:** each tab; a row after its action ("Done" in mint, struck through, slides to the bottom); "Let AI call" turns into "AI calling…" then an outcome chip; empty ("All follow-ups done for today"); the AI receptionist off (the AI actions read "Call" and go to staff).

**Phone layout (the owner's phone):** greeting and date; the dashed visits card; the mint calls card; collected today; the follow-ups card (tabs as a scrolling pill row, 3 rows and "See all 43"); "Chairs now" as a sideways-scrolling row of cards; alerts as a list; bottom tabs Today, Calendar, Patients, Ask, More.

**States:** viewer default as above (counts and charts count up and draw on view); tour states (counts from zero; Bindu's row turning to "AI calling…" at the end of line 3-1); morning before opening (all "to come", collected ₹0 as a soft skeleton, never a zero); branch switched to Edappally (its own numbers); front desk login (money tiles show collected today but not the 6-month chart or money owed, which need the Accounts or Owner role).

### 5.2 Calendar (`/calendar`) · viewer 3 · tour

**For:** the front desk all day; dentists for their own day.

**Desktop layout**
- **Page head:** "Calendar", pill tabs **By chair · By dentist · Week · Month**, date nav "‹ Mon 26 Oct 2026 ›", "Today", a filter button, a charcoal "+ New appointment".
- **Left column (250):** MiniMonth (October 2026; a dot under each day sized by load; Sundays, 2 Oct and 20 Oct greyed "Closed"); the colour key (§2.2: check-up and consultation sky, cleaning mint, filling butter, root canal peri, extraction and surgery rose, crowns, bridges and dentures peach, braces and aligners lilac, blocked grey with hatching); "Waiting now (2)": Tony Varghese 11:35 for Chair 1, Rahul P 11:32 for Chair 3, each with "Send in"; "Not confirmed (3)": Aysha 3:00, Bindu 5:00, Lijo 6:00.
- **Grid (about 880):** four chair columns with headers (Chair 1 · Dr. Nisha; Chair 2 · Dr. Faisal, visiting; Chair 3 · Dr. Joel; Chair 4 · Dr. Sara, children), rows 9:00 am to 7:00 pm at 30 per half hour, lunch 1:00 to 2:00 hatched, a charcoal "now" line at 11:40 with a time pill.
- **Visit blocks:** the type's tint with a 3 wide deep bar on the left; name (12/600), work and tooth (11/500), and a status glyph with its word on hover: ✓ confirmed, ? not confirmed, clock waiting, filled dot in chair, × missed, line-through cancelled. A small rose dot when the patient has an alert. A periwinkle "AI" tag on blocks the receptionist booked (Haris, 4:30 pm). Done visits fade to 70%.
- **Hover card:** masked phone, balance due ("₹7,500 at the fit"), alerts, last visit, buttons Check in, Move, Message, Cancel.
- **Drag to move:** pick up a block (it lifts, a ghost stays), valid slots tint as it passes, a conflict shows a rose outline and "Chair 1 is busy 6:00 to 6:30"; on drop, a toast: "Moved to 6:30 pm. Send Aysha a WhatsApp?" Send / Not now. Keyboard: select a block, press M, pick a slot from a list (the viewer must not depend on dragging).
- **Week view:** Mon to Sat columns (Sunday closed), rows by time, blocks narrow and coloured by type; a capacity bar per day ("34 of 40 chair hours"); Dr. Ann's Tuesday and Friday braces clusters in lilac; Saturday's implants in rose.
- **Month view:** a grid with each day's count ("34 visits"), dots by type, visiting dentists' days as small chips (Faisal Mon and Thu, Ann Tue and Fri, Hari Sat), closed days greyed.
- **By dentist:** columns are dentists (today the same four, Dr. Ann and Dr. Hari shown as "Not in today").

**Phone layout:** a week strip at the top (ref-4, today ringed); an agenda list by time with chair chips and the type's tint; a "+" button; a tap opens a bottom sheet (Check in, Move, Call, WhatsApp, Cancel); Move shows the free slots as chips (no drag on phones).

**States:** viewer default: by chair at 11:40 with Haris's AI booking; interactive: drag a not-started block to a free slot (Aysha to 6:30 pm is the intended demo), click an empty slot to open the booking drawer (§5.3), switch tabs to Week and Month (static); tour: the AI block drops into 4:30 pm, then Aysha's consult is dragged to 6:30 pm; others: a holiday banner ("Closed: Mahanavami"), a dentist on leave (column greyed), double-booking prevented, a visit cancelled by the patient on WhatsApp (struck, with "Cancelled by patient on WhatsApp, 9:14").

### 5.3 Booking and check-in (drawer and queue) · inside the calendar · tour

**Booking drawer (desktop, 420 wide, over the calendar):**
- Patient: search by name, phone or file number ("98••• 214"); results show family members together; "+ New patient" opens the quick form (name, phone with country code, age, sex, how they heard of the clinic), with a duplicate check ("A patient with this phone exists: Tony Varghese. Same family?").
- Visit type (chips in the colour key), or "Next step from the plan" (for Athira: "Crown fit 36"), which fills type, length and dentist.
- Dentist and chair (suggested free), date, free time chips ("3:30 · 4:30 · 5:00"), length, notes.
- Messages: "Send confirmation" by WhatsApp (shows "Opted in 12 Oct"), SMS, email; the reminder rules that will run (§5.11).
- Warnings, in boxes: the patient's alerts (rose), a balance due (butter: "₹7,500 due at this visit").
- "Book" (charcoal pill). After booking: a mint toast "Booked. WhatsApp sent." and the block appears.

**Check-in (front desk):** in the calendar's "Waiting now" and on the dashboard. "Check in" asks two things when they are due: "Update medical history?" (every 6 months, or on a new medicine; the patient fills it on a tablet or on their phone from a link) and "Sign consent?" (for a planned procedure). A checked-in patient gets a token (A-14) and the dentist sees "Waiting 8 min".

**Walk-in:** "+ Walk-in" puts the patient into the first free chair that suits the visit type.

**Online booking:** from the patient app or a booking link (OTP on the phone); lands as "Requested" for the front desk to accept, or confirmed straight away, by setting.

**Phone layout:** the drawer as a full-screen sheet; check-in from the agenda.

**States:** empty drawer, a patient picked, a new patient, a conflict, a warning, booked; check-in with history due; a walk-in.

### 5.4 Patients: list and profile (`/patients`) · viewer 6 · tour

**For:** the front desk (find, add, book) and dentists (the whole record).

**Desktop layout (ref-1 almost as drawn)**
- **Page head:** "Hi Front desk," small, then "Patients" big; a settings circle; a charcoal "+ Add patient".
- **A search pill** across the page ("Search by name, phone or file number") with Filter (in treatment, recall due, balance due, missed visit; dentist; alert type) and Sort.
- **Left, the list (about 430):** 15 pill rows from §4.2: initials avatar in a pastel circle, name and "34 · F · KKD-2318", a status chip (In treatment peri, Recall due butter, Balance due rose, Today sky, Done mint), the next date, a chevron. The selected row is grey (ref-1).
- **Right, the bento profile of Athira Varghese:**
  - **Identity card** (where ref-1 has a photo): a solid periwinkle block with a large "RV" monogram, "Athira Varghese", "34 years · F · KKD-2318 · since Mar 2021", masked phone, white circle buttons for message and call (ref-1), "WhatsApp: opted in".
  - **Alerts card** (ref-2's banner): rose "**Allergy: penicillin** (rash, 2019)"; "Medical history: no other conditions · no regular medicines"; "Confirmed by the patient on 12 Oct 2026".
  - **Treatment tiles** (ref-1's 2 by 2): "36 · Root canal · done 19 Oct" · "36 · Zirconia crown · prep today" · "Plan total ₹18,500" · "Balance ₹7,500".
  - **Next visit** (ref-1's pale blue block): "Next visit", **3 Nov**, "Tue · 11:00 am · Crown fit · Dr. Nisha".
  - **Tooth card** (where ref-1 has a heart drawing): a small drawn lower arch with 36 marked (§5.5's glyphs).
  - **Family card:** "Tony Varghese, husband · Ivana Tony, daughter, 7" with "One login for the family's app · One bill, if they want".
  - **Tabs under the bento:** Overview · Visits · Chart · Plans · Prescriptions · Bills · Documents · Messages. Visits shows a timeline: 26 Oct crown prep (Dr. Nisha) · 19 Oct root canal 36, visit 2 (Dr. Faisal) · 12 Oct root canal 36, visit 1, X-ray (Dr. Faisal) · 10 Apr 2026 cleaning (Dr. Joel). Documents: "X-ray 36, 12 Oct" (a drawn placeholder: a dark grey tile with a soft white tooth shape, never a real X-ray), "Consent: root canal, signed 12 Oct", "Estimate, 12 Oct", "Bill INV-2026-1043", "Prescription RX-2026-0877". Messages: the WhatsApp and call history with the automations that sent them.
- **Add patient (drawer):** name, phone, date of birth or age, sex, area, how they heard of us (Google, Instagram, a friend, walk-in), medical history checklist (diabetes, blood pressure, heart condition, bleeding disorder, blood thinners, pregnancy, allergies, other medicines), consents as separate boxes (keep my records; reminders by WhatsApp, SMS or email; offers and news, off by default), and "link to a family". "Send the form to the patient's phone instead" is the default for new bookings.

**Phone layout:** the list as cards with tag chips (ref-2's patients screen: condition and allergy chips, age and sex chips, the name row); the profile as stacked cards in the same order; "+" for a new patient.

**States:** viewer default: Athira selected; interactive: four rows open full profiles (Athira, Shihab Ali with a diabetes alert, Ivana Tony with "Consent given by Athira, mother", Joseph Kurian with "On a blood thinner"), the rest are not clickable; others: no alerts, a duplicate warning on add, a patient who asked for a copy of their records (a task), a child's record (parent's consent shown), front desk login (clinical notes hidden, alerts visible).

### 5.5 Chart: teeth, gums, notes, images (`/patients/:id/chart`) · viewer 7 (with §5.6) · tour

**For:** dentists, chairside, on a desktop or a tablet.

**Desktop layout**
- **Patient strip:** avatar, name, age, and the alert chips always visible ("Penicillin" rose).
- **Pill tabs:** Teeth · Gums · Notes · Images. A switch **FDI · Universal** (FDI by default: two digits, quadrant then tooth, 11 to 48 for adult teeth and 51 to 85 for milk teeth; ISO 3950) and **Adult · Child · Mixed**.
- **The chart (Teeth):** two arches, upper 18 to 11 | 21 to 28 and lower 48 to 41 | 31 to 38, numbers above and below. Each tooth is a drawn glyph (molar, premolar, canine, incisor; four paths, mirrored) over a five-part surface diagram (mesial, distal, buccal or labial, lingual or palatal, occlusal or incisal). Marks: existing work in slate, planned work as a periwinkle outline, done today in mint, a filling as a filled surface, a root canal as a line in the root, a crown as a cap, an implant as a screw, a missing tooth greyed with a cross, decay recorded by the dentist as a rose surface. A legend under the chart.
- **Athira's chart:** 36 root canal done (19 Oct), crown prepared today, zirconia crown planned; 46 old filling (2023); 17 filling (2024); 28 missing (removed 2022).
- **Right panel, the selected tooth:** "36 · Lower left first molar"; findings ("Deep decay, distal: recorded 12 Oct, Dr. Faisal" · "Root canal finished 19 Oct, Dr. Faisal" · "Crown prepared 26 Oct, Dr. Nisha"); "Add finding" chips (decay, filling, root canal, crown, bridge, extraction, implant, missing, fracture, mobility) with surface buttons M O D B L; "Add to plan".
- **Notes:** a note per visit (complaint, findings, what was done, next step) from templates ("Root canal, visit 2", "Crown prep"), signed by the dentist with the time, locked after 24 hours (changes become dated additions).
- **Gums:** a pocket chart, 6 sites a tooth, with bleeding dots, recession, mobility and a summary ("6 sites of 5 mm or more").
- **Images:** X-rays and photos by date (drawn placeholders in the mock), compare two side by side, "Open in your X-ray software" (a bridge we scope, §7).
- **Words:** the chart records what the dentist finds. Nothing in it detects, suggests or diagnoses (house rule: no "AI detects caries").

**Phone layout:** read only (a compact chart and the findings list); charting is done on a desktop or a tablet. **Tablet:** the chart full width with the rail folded.

**States:** a tooth selected; several teeth for a bridge (14 to 16, Sajan George); a child's chart (Ivana: 51 to 85 with 36 and 46 erupted, sealants); planned against done; "chart as it was on 12 Oct" (a date slider); gums tab.

### 5.6 Treatment plan and estimate (`/patients/:id/plans`) · viewer 7 (with §5.5) · tour

**Layout (under the chart in the viewer, or its own tab):**
- **Plan lines in steps:** Step 1 "Save the tooth": 36 root canal, molar, Dr. Faisal, ₹7,500, **Done** · Step 2 "Restore": 36 zirconia crown, Dr. Nisha, ₹11,000, **In progress** (an "Option" switch shows the alternative: metal-ceramic crown ₹7,000) · Step 3, optional: whitening ₹8,000, not chosen.
- **Totals:** ₹18,500 for the chosen steps; discount ₹0 (a discount over the clinic's limit needs the owner's approval).
- **Payment plan:** advance ₹5,000 at the start · ₹6,000 at the crown prep · ₹7,500 at the fit. Each becomes a due date the payment rule follows (§5.11).
- **Actions:** "Send estimate" (a PDF on the clinic's letterhead by WhatsApp or email), "Patient accepted" (by OTP on the patient's phone or a signature on a tablet), "Book next step".
- **States:** draft, sent, accepted (with the date and how), partly done, done; an option picked; discount waiting for approval; for Gulf clinics, an insurance pre-approval step (scoped per clinic, never drawn).

**Phone layout:** the patient sees the estimate in the app with "Accept" (OTP); the dentist's phone shows the plan read only.

### 5.7 Prescriptions (`/patients/:id/prescriptions`) · in the patient app (viewer 10) · print extra

**Desktop (a drawer over the chart):**
- Medicine search from the clinic's own list (generic name, strength, form), dose presets in the Kerala style "1-0-1 after food × 3 days" (morning, noon, night), templates ("After a root canal", "After an extraction", "Gum treatment"), advice lines, and a language switch for the printed instructions (English, and Malayalam such as "ഭക്ഷണത്തിന് ശേഷം", "after food": to be checked by the team before the build).
- **Athira's RX-2026-0877, 19 Oct, Dr. Faisal:** ibuprofen 400 mg tablet · 1-0-1 after food · 3 days; paracetamol 650 mg tablet · 1 if in pain, up to 3 a day · 3 days; advice: "Avoid chewing hard food on the left side until your crown is fitted."
- **The allergy check (ref-2's amber box, here rose):** adding amoxicillin shows "Athira's record lists a penicillin allergy. Amoxicillin is in the penicillin group. Choose another medicine, or record why." The dentist decides. The groups come from the clinic's own medicine list; the wording describes a match with the record, never advice.
- **Output:** a PDF on the letterhead with the dentist's name, qualifications and registration number (a placeholder "Reg. no. XXXX" in the mock), the patient's details and allergies, the date; sent to the patient's app and by WhatsApp.

**Phone (patient app):** the medicine card of ref-2's middle screen: name and strength, the dose line, dates, the instructions in the chosen language, and PDF, Share and Save; a drawn tablet strip instead of a photo.

**States:** writing, the allergy warning, signed, sent; active against past prescriptions in the app.

### 5.8 Bills: invoice, advance, part payment, money owed by age (`/bills`) · viewer 8 (with §5.9) · tour

**Invoice (a side sheet; the viewer opens it from a bill row):**
- Letterhead "Sample Dental Clinic, Kakkanad, Kochi"; bill INV-2026-1043; Athira Varghese.
- Lines: 12 Oct · 36 root canal, molar · Dr. Faisal · ₹7,500 / 26 Oct · 36 zirconia crown · Dr. Nisha · ₹11,000. Total ₹18,500. "Health care services: GST exempt".
- Payments: 12 Oct advance ₹5,000, UPI (used on this bill) · 26 Oct part payment ₹6,000, card. Paid ₹11,000 (a mint bar at 59%). **Balance ₹7,500, due at the crown fit, 3 Nov.**
- **Record a payment** panel: amount, method chips (UPI, cash, card, bank transfer; in the Gulf: card, cash, bank transfer, payment link), "Use advance (₹0 left)", "Send receipt on WhatsApp" (on), and "Send a payment link" (through a payment gateway, set up per clinic).
- **States:** paid in full (a mint "Paid" stamp), part paid, overdue (rose, with its age), refunded, credit note, cancelled (a "Cancelled" watermark, kept in the series), the end-of-day cash count (cash counted against the system, with the difference).

**Money owed (the receivables list):** every open bill: patient, bill, date, total, paid, balance, age in days, last reminder, next step ("AI call 29 Oct"); filters by dentist and branch; a StackBar by age; "Send reminders" to a selection, which first shows what will go ("7 WhatsApp messages, payment reminder template"), and only the patients who agreed to reminders.

**Advances:** each advance held: patient, amount, received on, for what (braces, implants), used so far; "Refund" needs the owner's approval.

**Phone:** the owner's money-owed summary and the list; payment taking stays on the desktop.

### 5.9 Accounts: expenses, profit, dentists' share (`/accounts`) · viewer 8 (with §5.8) · tour

**The viewer's combined screen, "Bills and accounts":**
- **Four tiles:** Billed in October **₹12,48,600** · Paid on them **₹9,32,100** (with "₹1,10,000 from advances") · Money owed **₹4,58,800** (with "October ₹3,16,500 + older bills ₹1,42,300", so nobody reads it as billed minus paid) · Advances held **₹2,40,000**.
- **Left (wide): "Bills with a balance"**, the 7 rows of §4.4 with a paid bar each, a balance, a due date and a next-step chip; header "7 of 64 bills" and a "Send reminders (7)" button. A row opens the invoice sheet (§5.8).
- **Right top: "Money owed, by age"** (StackBar and four legend rows).
- **Right bottom: "September: profit"**: income ₹13,62,400, expenses ₹11,38,500, profit **₹2,23,900 (16.4%)**, a Donut of the five biggest expenses (salaries, visiting dentists' share, lab bills, materials and medicines, rent) with "Other" as the sixth slice, and a line "Visiting dentists' share ₹2,08,600: Dr. Ann ₹95,400, Dr. Faisal ₹69,800, Dr. Hari ₹43,400 (paid 5 Oct)".

**The full Accounts module (spec; not in the viewer):** tabs Overview · Expenses · Profit and loss · Dentists' share · Cash and bank · Export. Expenses: list with category, vendor, amount, how paid, a photo of the bill, GST paid where it applies; "Add expense" (the phone's camera). Profit and loss by month with a "billed or collected" switch. Dentists' share: per visiting dentist, the fees billed and collected, their percentage, the share, approved, paid. Lab bills flow in from lab orders (§5.14) as money to pay. Export: Excel, and Tally (a file Tally imports; the format is set with the clinic's accountant).

**Phone:** the profit card and "Add expense" by camera.

**States:** a month closed; a month open (to date); a share waiting for approval; an expense without a bill photo (butter).

### 5.10 Stock: items, batches and expiry, orders (`/stock`) · viewer 9 · tour

**Desktop layout**
- **Tiles:** Stock value ₹3,86,450 · Expiring within 30 days: 3 batches · Low: 2 items · Orders: 1 draft.
- **Left (wide), the stock table:** item, group (anaesthetics, restorative, root canal, impression, disposables, medicines, implants, braces), in stock, reorder level, a status chip (OK, Low, Out), last used. Rows: lignocaine 2% with adrenaline (cartridges) 164, reorder 100 · composite A2 (4 g syringe) **2**, reorder 5, **Low** · composite A3 6 · glass ionomer 3 packs · gutta-percha points F2 4 packs · rotary files F1 to F3 **2 packs**, reorder 3, **Low** · alginate 450 g 5 · nitrile gloves M 12 boxes · ibuprofen 400 mg 40 strips · chlorhexidine 0.2% mouthwash 18 bottles · implants 4.0 × 10 mm 3 (lots recorded) · etchant 37% 7.
- **Right top, "Use these first":** the three batches of §4.7 with days left (butter), FEFO order (first to expire, first out); an expired batch shows rose and cannot be used or dispensed.
- **Right bottom, the draft order PO-2026-118:** the three lines and ₹16,900 before GST; Send (PDF by WhatsApp or email); when goods arrive, "Receive" asks for each batch number and expiry date.
- **Per-procedure kits:** "A root canal uses 2 gutta-percha points, a share of a rotary file pack…", so stock goes down when the dentist marks the work done (the clinic sets the kits).
- **Implant lots:** "Implant 4.0 × 10 mm, lot 2409-1182, placed in Shihab Ali, 46, 12 Aug 2026" (traceable both ways).

**Phone:** a count mode (scan a barcode or search, enter the count), and the low and expiring lists.

**States:** low, out, expiring soon, expired (blocked), an order drafted, sent, part received, received; a count that does not match (a task for the manager).

### 5.11 Automations (`/automations`), the dedicated route · viewer 5 · tour

**For:** the owner sets them up; the front desk watches them run.

**Desktop layout**
- **Page head:** "Automations", "Every reminder and follow-up runs as a rule", tabs **Rules · Run log · Message templates · Schedules**, a charcoal "+ New rule", and a periwinkle box "Describe a rule in your words" (for example "When a crown comes back from the lab, offer the patient times for the fit"): the AI drafts the rule, the owner reviews it and switches it on (as Xale drafts automations from plain words, in xale.in's description).
- **Left, the rules (360 wide), grouped,** each a card with a switch, its channels as small chips (WhatsApp, SMS, Email, AI call), and this week's numbers:

| Rule | When | What it does | This week |
|---|---|---|---|
| Confirm visits | 24 hours before a visit | WhatsApp "Please confirm"; no reply in 4 hours → AI call (9 am to 7 pm); no answer → a task for the front desk | 142 sent · 118 confirmed · 9 moved · 3 cancelled · 12 waiting |
| Same-day reminder | 2 hours before | SMS | 131 sent |
| Missed visit | 30 minutes after a no-show | AI call; then WhatsApp with free times; then a task | 6 · 3 rebooked |
| Next step not booked | 3 days after a plan step is done, if the next one is not booked | WhatsApp with free times; 2 days later an AI call; then a task | 11 · 7 booked |
| After surgery check-in | The day after an extraction or implant, 10 am | AI call: "Any pain, swelling or bleeding?" Any yes → hands over to the dentist | 5 · 1 handed over |
| Cleaning recall | 6 months after the last cleaning | WhatsApp; 7 days later an AI call (only patients who agreed to calls) | This month: 41 due · 23 booked · 18 waiting |
| Braces review | 3 days before the monthly review | WhatsApp | 22 |
| Payment due | 7 days after a visit with a balance, or on an instalment date | WhatsApp with a payment link; 7 days later an AI call; at 30 days the owner's list | 19 sent · ₹62,400 paid |
| Lab work back | When the lab marks it delivered | Offers fit times by WhatsApp | 4 |
| Low stock | Below the reorder level | Adds it to the draft order and tells the manager | 3 items |
| Feedback | 1 day after a treatment ends | WhatsApp asking how it went | On |
| Birthday wishes | On the birthday | WhatsApp; only patients who agreed to offers and news | **Off** by default |

- **Right, the selected rule ("Confirm visits") as a flow** (FlowStep blocks joined by plain lines, no glow): **Trigger** "24 hours before a visit" → **Check** "Not yet confirmed · agreed to WhatsApp" → **WhatsApp** template `visit_confirm` (utility) with a preview bubble ("Hi {name}, this is Sample Dental Clinic. Your {visit} with {dentist} is on {day} at {time}. Reply 1 to confirm or 2 to change.") → **Wait** 4 hours → **AI call** (9 am to 7 pm; "says it is an AI and that the call is recorded") → outcomes: Confirmed (marks the visit) · Wants another time (offers 3 free times, moves the visit) · Cancels (frees the slot, offers the waitlist) · No answer (a task for the front desk). Under the flow: "About 142 utility messages this week" and the run log for this rule.
- **Run log (plain English, newest first):**
  - 11:05 · Missed visit · Called Kiran Das about the 10:30 filling he missed. No answer after two tries. Will try again at 4:00 pm.
  - 10:00 · After surgery check-in · Called Lakshmi Amma (extraction on Saturday). No pain or bleeding. Marked fine.
  - 09:20 · Missed call · Returned a missed call from +91 97••• ••118. Booked a check-up for Wed 28 Oct, 10:00 am.
  - 09:00 · Confirm visits · Sent 28 WhatsApp confirmations for Tue 27 Oct. 19 confirmed so far.
  - 08:30 · Cleaning recall · Sent 6 recall messages. 1 booked.
  - 08:00 · Low stock · Added composite A2 to order PO-2026-118 (draft).
  - Failures read the same way: "WhatsApp template `recall_due` is paused by Meta. Sent by SMS instead." · "AI call failed: the line was busy. Retrying at 11:20."
- **Message templates:** WhatsApp (name, category, Meta's approval status, languages English and Malayalam, a preview), SMS (the DLT template ID and the 6-letter header, both registered by the clinic in India), email (subject and body). Category is Meta's call on review: a reminder or confirmation of a booked visit fits "utility" (specific to the patient's booking); recall invitations, offers and birthday wishes may be classed "marketing"; anything that mixes the two is "marketing" (Meta's template categorisation page, §12).
- **Schedules:** quiet hours (no messages 9 pm to 8 am), call windows per country (§6), at most 2 call tries a day and 2 a week by default, skip holidays, stop on "No" or "Don't call".
- **Consent everywhere:** a rule reaches only patients who agreed to that channel; offers and birthday wishes need the separate "offers and news" consent; each run logs which consent it relied on.

**Phone layout:** the rules as a list with switches and this week's numbers; the run log.

**States:** viewer default: "Confirm visits" selected; interactive: switches toggle; picking another rule shows its flow and log; tour: the flow's steps light up in order (a ring, no glow) and log lines land one by one; others: a draft drafted by the AI ("Review and switch on"), a paused rule (template rejected), a test send to the owner's own phone, an error.

### 5.12 AI receptionist (`/calls`) · viewer 4 · tour

**For:** the front desk (watching, taking over) and the owner (settings, results).

**What it does:** answers the clinic's calls and makes the calls the rules ask for: books, confirms and moves visits, follows up on next steps and recalls, chases balances, checks in after surgery, takes messages. It always says it is the clinic's AI assistant and that the call is recorded, and hands the call to a person when the caller asks, when it hears pain, swelling, bleeding or an injury, on a complaint or a billing dispute, or when it is unsure. It never gives medical advice, never quotes a price that is not in the clinic's price list, and never talks about another patient.

**Desktop layout**
- **Head:** "AI receptionist", a mint pill "On · answers 8:00 am to 8:00 pm · hands over to the front desk", tabs **Live · Today's calls · Lined up · Settings**.
- **Left column, today:** 23 calls (14 in, 9 out); a Donut of outcomes: booked or moved 8 · confirmed 4 · questions answered 4 · handed over 3 · no answer 2 · other 2 (one hung up, one post-surgery check-in); "Languages today: English 17, Malayalam 6".
- **Centre, the live call (viewer default):** "New caller · +91 98••• ••731 · 01:12 · English", a speaking indicator, and the transcript (sample, in English):
  - AI: "Hello, this is Sample Dental Clinic in Kakkanad. I'm the clinic's AI assistant, and this call is recorded. How can I help?"
  - Caller: "Hi, I'd like to get my teeth cleaned. Anything this evening?"
  - AI: "Yes. Dr. Joel is free at 4:30 or 5:00 pm today. Which suits you?"
  - Caller: "4:30, please."
  - AI: "Done: a cleaning with Dr. Joel today at 4:30 pm. May I have your name?"
  - Caller: "Haris."
  - AI: "Thank you, Haris. Shall I send the details and our location on WhatsApp from Sample Dental Clinic?"
  - Caller: "Yes, please."
- **Right of the call, "What it's doing":** Understood "Book a cleaning, this evening" → Checked "2 free times with Dr. Joel" → Booked "4:30 pm, Chair 3, Dr. Joel · new patient file: Haris" → Consent "WhatsApp opt-in on this call (recorded)" → Queued "WhatsApp: `visit_booked`". Buttons: **Take over the call** (charcoal), Listen, End.
- **Under it, today's calls (8 of 23):** time, in or out arrow, who, why, outcome chip, length, a play button for the recording, "Summary".

| Time | | Who | Why | Outcome |
|---|---|---|---|---|
| 11:38 | In | New caller | Cleaning this evening | On the call · booked 4:30 pm |
| 11:05 | Out | Kiran Das | Missed visit | No answer (2 tries) |
| 10:41 | In | Jose Antony | Timings and parking | Answered |
| 10:12 | In | Aysha Hiba | Wisdom tooth pain for two days | Handed to the front desk (pain) |
| 10:00 | Out | Lakshmi Amma | Check-in after extraction | Fine, no bleeding |
| 09:48 | In | Sneha Thomas | Move her aligner review | Moved to Fri 6 Nov |
| 09:31 | In | Shihab Ali | Insurance question | Handed to the front desk |
| 09:20 | Out | +91 97••• ••118 | Returned a missed call | Booked Wed 28 Oct, 10:00 am |

- **Lined up:** 1:00 pm Bindu Ramesh (confirm) · 3:00 pm Navas K (balance) · 4:00 pm Kiran Das (third try) · 5:00 pm 9 confirmations for tomorrow. Each says which rule queued it.
- **Settings (drawer):** the greeting with the disclosure lines **locked on** ("I'm the clinic's AI assistant", "this call is recorded"); languages (English, Malayalam; others scoped and tested per clinic); voice; hours; call windows per country (§6); the handover number and when to hand over; recording on or off and how long recordings are kept; the emergency line per country (in an emergency, it gives the local number and alerts the team; for example 112 in India: numbers to be checked at build); what it may answer (timings, address, parking, the price list, the clinic's own FAQ).

**Phone layout (the owner):** today's numbers, the live call card with "Take over" (rings the owner's phone), the calls list with summaries.

**States:** idle; ringing; on a call (AI speaking, caller speaking); handed over (the person sees the AI's summary: "Aysha Hiba · wisdom tooth pain for two days · wants to come today"); after the call (summary, outcome, recording); a missed call (a callback lined up); out of hours (takes a message and books if it can); the telephony line down (calls go straight to the front desk number, a rose banner); a caller who says "Don't call me again" (the patient is marked "no calls", every rule skips them).

**Proof under this screen (the page's job, consent-checked):** Xale's AI telecaller, "an AI voice agent built into Xale CRM" that "runs the call in Malayalam or English" (xale.in/ai-telecaller, in its own words, read 9 Oct 2026), and Xale AI answering from the CRM's data in Malayalam or English, "live for Xale's customers, who use it every day, by text or by voice (reported by our team)", never a count or a customer name (facts.md §7). Xale is "built by the team behind Marketlube". **The Skymark Education line** ("the AI receptionist we have in place for Skymark Education", reported by our team) is allowed today only on `/services/ai-automation`, one sentence on `/services/crm-development` and `/pricing`; putting it on the dental page needs a new CONSENT-REGISTER row first, and how it works (calls or WhatsApp, languages, since when) is never described until G27d is answered.

### 5.13 AI assistant, "Ask [Product]" (`/ask`) · viewer 2 · tour

**For:** the owner first; every login, within its own permissions.

**What it does:** answers questions in plain words from the clinic's own records (visits, patients, bills, stock, calls, automations), shows what it looked up, and can act (book, move, remind, call, send) only after the person confirms. It follows the asker's permissions (a front desk login cannot ask for profit), as Xale's answers follow the asking user's visibility (xale.in/ai-crm). It does not give medical advice or diagnose.

**Desktop layout**
- **Left (about 560), the conversation:** a greeting card the first time ("Ask about your clinic. Try one:") with suggestion chips: "Which payments are pending?" · "Who missed their cleaning recall?" · "Move Lijo Paul's check-up to tomorrow evening" · "What did we prescribe Athira last time?" · "How much did we collect today?" · "Which batches expire this month?". The input bar: "Ask about your clinic…", a mic button for voice, a language switch **English · മലയാളം**, Send.
- **Right (about 560), the answer's working area:** the table or chart the answer came from, and a line in small type: **"What I looked up:** patients with a cleaning recall due 1 to 26 Oct 2026 · no visit booked · Kakkanad" (as Xale shows "what it looked up, with the filters it used, so a number can be checked", xale.in/ai-crm).
- **Viewer default conversation:**
  - Dr. Nisha: "Who missed their cleaning recall this month?"
  - [Product]: "18 patients were due for a cleaning between 1 and 26 October and haven't booked. 6 of them got a WhatsApp reminder and didn't reply." The table on the right: Arun Pillai (due 12 Oct, last cleaning 12 Apr, WhatsApp 19 Oct, no reply), Shameer A (3 Oct), Rinu Mathew (8 Oct), Anitha K (14 Oct), Albin Joy (17 Oct), Nandana P (20 Oct), and "12 more". Buttons: "Remind all 18 on WhatsApp" · "Have the receptionist call the 6".
  - Dr. Nisha: "Have the receptionist call the 6 tomorrow morning."
  - **Confirm card:** "Call 6 patients tomorrow, Tue 27 Oct, between 10 am and 12 pm, about their cleaning recall. All 6 agreed to reminder calls. The receptionist says it is an AI and offers the next free times." **Confirm** (charcoal) · Change · Cancel.
- **The other canned answers (interactive chips):**
  - "Which payments are pending?" → "64 bills are open, ₹4,58,800 in all. These 7 need a follow-up from us, ₹99,700; the largest is Sneha Thomas's aligner plan, ₹40,000. Two are due at the patient's next visit." + the table + "Send payment reminders to the other 5?" (confirm card).
  - "Move Lijo Paul's check-up to tomorrow evening" → "Dr. Nisha is free tomorrow at 5:30 pm or 6:00 pm." [5:30 pm] [6:00 pm] → confirm card "Move Lijo Paul's check-up from today 6:00 pm to Tue 27 Oct, 5:30 pm. He gets a WhatsApp." → "Moved."
  - "What did we prescribe Athira last time?" → "On 19 Oct, Dr. Faisal prescribed ibuprofen 400 mg (1-0-1 after food, 3 days) and paracetamol 650 mg if in pain. Her record lists a penicillin allergy." + the prescription card.
  - "How much did we collect today?" → "₹48,350 so far: UPI ₹27,850, cash ₹12,500, card ₹8,000." + a small bar chart by method.
  - "Which batches expire this month?" → none this month; "3 batches expire within 30 days" + the three rows.
- **Guardrail line** under the input: "Answers come from your clinic's records. [Product] does not give medical advice."

**Phone layout (the owner on the move):** full-screen chat, the mic button large, answers as cards (tables become short lists with "See all"), the confirm card as a bottom sheet.

**States:** empty (the chips); thinking ("Looking up: bills…"); an answer with a table; an answer with a chart; a confirm card; done ("Done. 6 calls lined up for 10:00 am. You'll see them under Calls."); a question outside its permission ("Profit is visible to the owner and accounts. Ask Dr. Nisha."); a medical question ("I can't give medical advice. I can book the earliest visit or connect you to the dentist on duty."); not found ("I couldn't find 'Athra'. Did you mean Athira Varghese?"); a voice question in Malayalam with the typed transcript shown.

### 5.14 Lab orders (`/lab`) · print extra

- **Board (desktop):** columns To send · At the lab · Trial · Back · Fitted. Cards: patient, tooth, the work (zirconia crown 36, shade A2), lab, sent and due dates, the fit visit (booked or not), the lab's charge (₹3,200 for Athira's crown), a status chip; late cards rose (Sajan George's bridge).
- **Card detail:** work type (crown, bridge, denture, aligners, night guard, implant crown), material (zirconia, metal-ceramic, lithium disilicate), shade (VITA classic scale), impression (scan file or physical), photos, instructions, due date, courier, trial date, redo with a reason; the lab's bill goes to Accounts as money to pay.
- **Phone:** the dentist's list; the patient's app shows "Your crown is being made. Ready by 2 Nov."
- **States:** late, needs a trial, redo, back but no fit booked (the "Lab work back" rule catches it).

### 5.15 Reports (`/reports`) · print extra

- **Library of cards:** Daily collection (by method and by staff) · Visits (booked, done, missed, cancelled, with reasons) · Plans accepted (sent against accepted, value) · Dentist production (billed and collected per dentist) · Chair use · Recalls (due, reminded, booked) · New patients by source · Money owed by age · Stock used and expiring · Lab turnaround · AI receptionist (calls, outcomes, handovers, languages) · Automations (messages and calls sent, results).
- **"September 2026 at a glance" (open):** tiles: 812 visits · 96 new patients · 6.0% missed · 64% of estimates accepted; Gauges (ref-6) for chair use (Chair 1 84%, Chair 2 71%, Chair 3 79%, Chair 4 58%, with the note "The children's chair has room on weekday mornings"); SteppedBars (ref-6) for new patients by source (Google 38, Instagram 21, referrals 19, walk-in 12, other 6); recalls 52 due, 34 booked.
- **Export** to Excel and PDF; a monthly email to the owner.
- **Phone:** the month at a glance.

### 5.16 Settings (`/settings`) · print extra (one sheet)

Sections, each a card list: **Clinic and branches** (Kakkanad: 4 chairs and hours; Edappally: 2 chairs) · **Chairs** · **Dentists and staff** (roles, days, visiting dentists' share %, registration numbers for prescriptions) · **Price list** (§4.8: procedure, price, length, tax class, lab cost, stock kit) · **Messages** (WhatsApp number, SMS header and DLT IDs, email sender) · **AI receptionist** (§5.12) · **Payments** (methods, gateway, bill and receipt series) · **Letterheads** (bills, estimates, prescriptions) · **Roles and permissions** · **Data and privacy** (consents by channel, how long records and recordings are kept, export a patient's data, deletion requests, the access log: who opened or changed which record) · **Integrations** (Tally export; X-ray software; ABHA in India and NABIDH or Malaffi in the UAE, each scoped per clinic, §7) · **Language and currency** (INR, AED, QAR, KWD, SAR; English, Malayalam, Arabic as scoped) · **Backups**.

**Phone:** the owner can change hours and holidays, switch the AI receptionist on or off, and approve a new staff login; the rest stays on the desktop.

**States:** a dentist added; a price changed (applies to new plans only); a role edited; a data request in progress.

### 5.17 Patient app (phone; the patient portal) · viewer 10 · tour

**For:** patients and families. Opens from a link on WhatsApp or the web and installs on the home screen like an app (no app store needed; store apps are an extra, as SafarDesk's proposal said for its own app).

**Screens (390 by 844, soft periwinkle-to-white top as in ref-2, white cards, bottom tabs Home · Visits · Bills · Records · Profile):**
- **Log in:** "Log in with your phone number" → a one-time code by WhatsApp or SMS → "Who's using the app?" (Athira, Tony, Ivana; a parent manages a child's record).
- **Home (viewer default):** "Hi Athira"; the **next visit** block (ref-1's big date): **3 Nov**, "Tue · 11:00 am · Crown fit · Dr. Nisha · Kakkanad", buttons **Confirm** and Change, and "Directions"; **your treatment** progress (36: root canal ✓, crown prep ✓, crown fit next) as a three-step bar; **balance** "₹7,500 due 3 Nov" with **Pay** (a payment link, per clinic); quick tiles: Prescriptions, Bills, Documents, Book a visit, Family. A lab line: "Your crown is being made. Ready by 2 Nov."
- **Visits:** upcoming (3 Nov), past with "what was done" in plain words (26 Oct crown prep; 19 Oct root canal, visit 2; 12 Oct root canal, visit 1, X-ray; 10 Apr cleaning), "Add to my calendar".
- **Bills:** INV-2026-1043: ₹18,500, paid ₹11,000, balance ₹7,500; receipts as PDFs; "Pay balance".
- **Records:** prescriptions (the ref-2 medicine card of §5.7 for RX-2026-0877, with PDF, Share, Save), documents (X-ray placeholder, consent signed 12 Oct, estimate), "Download all".
- **Book a visit:** reason chips (Check-up, Cleaning, Braces or aligners review, Other; **"Pain or a broken tooth"** says "Call the clinic now" and shows the clinic's number as text, because urgent problems go to a person), dentist or "Any", the week strip (ref-4), free time chips, Confirm → "Requested. The clinic will confirm on WhatsApp."
- **Profile:** reminders by WhatsApp, SMS, email (switches), offers and news (off, separate), language (English, മലയാളം), family members, "Download my records", "Ask the clinic to delete my data".

**Viewer notes beside the phone (as SafarDesk's):** "A phone number and a one-time code" · "Opens from a WhatsApp link or the browser, and installs like an app".

**States:** viewer default: Home; interactive: tabs to Visits, Bills and Records; Confirm turns into "Confirmed ✓"; tour: the next-visit block lands, the prescription card, the bill; others: the code screen, no upcoming visit ("Your last check-up was 7 months ago. Book one?"), all paid ("All paid ✓"), a booking requested then confirmed, offline (a grey banner, the last data shown).

---

## 6. Rules the AI and reminder screens must follow, by country

This is the screen-facing summary: what the receptionist's settings, the automations' schedules and the consent switches must enforce. It reuses `docs/research/ai-agents-2026-10-09/facts.md` (sources read 9 Oct 2026) and adds this stage's checks of 11 Oct 2026. The rules stage (`rules-work/`) owns the full legal reading; where this table and that stage differ, theirs wins. Not legal advice.

### 6.1 What every country gets (our defaults, locked on)

Say who is calling, that it is the clinic's AI assistant, why it is calling, and that the call is recorded, at the start · a person on request at any point · no medical advice · calls only inside the window set per country · at most 2 tries a day and 2 a week · stop at "no" or "don't call" and mark the patient · log every call with the consent it relied on · reminders only to patients who agreed to that channel; offers only with the separate "offers and news" consent.

### 6.2 By country

| Country | Reminder and follow-up calls (confirmations, next steps, recalls, balances) | Messages | Patient data |
|---|---|---|---|
| **India** | Calls placed by software are **"A2P calls"** under TRAI's Third Amendment of 18 Sep 2026 (definition covers "artificial voice technologies"): the clinic **declares A2P calling and its number ranges to its telecom provider** before use, from 60 days after the Gazette date (not found; "mid-November 2026 at the earliest"); undeclared calls count as spam, with barring and disconnection. Promotional calls (offers) only on the **140xx** series. Service calls by sectors other than banking, finance, insurance and government move to **1601xx** as TRAI phases sectors in (first phase: utilities, logistics, courier; health is not in it), so ordinary numbers for now (an assumption from TRAI's memorandum). Calls that rely on an enquiry: **within 7 days** of a written or digital enquiry kept as proof. Explicit consent for transaction-completing service calls lasts 7 days (renewable). **Recalls months after a visit cannot lean on an enquiry**: record the patient's consent to reminder calls and ask the telecom provider how to register it before launch (our reading). An AI that only **answers** incoming calls is not placing A2P calls (our reading of the definition). No TRAI rule found that requires saying "I am an AI": we say it anyway. | WhatsApp needs opt-in (a phone call can collect it if the business name and "WhatsApp messages" are said clearly: Meta's opt-in page lists IVR). SMS needs a registered header and DLT template. | **DPDP Act 2023:** notice and consent duties from **13 May 2027**; call recordings and transcripts are personal data; withdrawal as easy as consent; logs kept at least one year; a child's data needs a parent's verifiable consent (Ivana's record shows Athira's consent). |
| **UAE** | Cabinet Resolutions 56 and 57 of 2024 (Ministry of Economy and TDRA, 29 Aug 2024): **marketing calls 9 am to 6 pm**, from company-registered local numbers, with prior approval, never to numbers on the **Do Not Call Register**; automated systems allowed, but the consumer is **asked whether to continue** before any marketing; **recording announced at the start**; the company's identity and purpose stated; no call after a refusal; unanswered, not more than once a day and twice a week; fines AED 10,000 to 150,000. Calls the consumer asked for are not penalised (secondary). Reminders about a booked visit are not marketing (our reading), but the defaults apply the same hours and openings; a recall or offer call is treated as marketing. (Banks and insurers have a stricter Central Bank rule; not a clinic's case.) | WhatsApp opt-in as above. | PDPL (Federal Decree-Law 45 of 2021): consent is the main basis; executive regulations' status unclear. Health records: see §6.4. |
| **Qatar** | No call-specific rule checked here. PDPPL (Law No. 13 of 2016), Art. 22: **no electronic direct marketing without prior consent**, and messages must identify the sender and give a way to stop (secondary sources, 2016 to 2020). Visit reminders are not direct marketing (our reading); recalls and offers need the consent. | As left. | PDPPL; health data may be a special category (not verified here: rules stage). |
| **Kuwait** | No general rule on automated calls found. CITRA's Data Privacy Protection Regulation (No. 26 of 2024, in force 1 Jan 2025) binds CITRA-licensed telecom and internet providers, not clinics (secondary). Our defaults apply. | As left. | Not checked here (rules stage). |
| **Saudi Arabia** | Not checked here (rules stage: PDPL's direct marketing article and the telecom regulator's rules). | | |
| **WhatsApp, everywhere** | A clinic's own assistant is allowed; general-purpose AI assistants as the product are banned (Meta's terms §4.7, 23 Sep 2026). Bots for bookings and reminders stay allowed. Since 1 Oct 2026 Meta charges service messages after 1,000 free a month per number and charges utility messages inside the 24-hour window (₹0.115 to Indian numbers plus GST; AED 0.0576 to UAE numbers plus VAT: secondary rates). | | |

### 6.3 Where the screens show it

Receptionist Settings: the locked disclosure lines, the window per country, tries, the handover rules, recording and retention · Automations Schedules: quiet hours and windows, holidays, tries · each rule card: the channels and the consent it needs · the patient profile: consents by channel with their dates and how given (form, WhatsApp, recorded call) · the run log: the consent each step relied on · Settings, Data and privacy: retention, export, deletion, the access log.

### 6.4 Two Gulf scope warnings (for the page and pricing stages)

- **Dubai:** a DHA policy of January 2021 "required the implementation of EMR in all healthcare facilities, including hospitals, outpatient clinics, dental clinics, pharmacies, labs, and rehabilitation facilities" (Abdulrahman and others, Healthcare Informatics Research, 30 Apr 2024, PMC11098773), and connection to **NABIDH**, Dubai's health information exchange, is described as mandatory for every DHA-licensed facility (compliance vendors' pages, secondary; DHA's own NABIDH standards PDF exists, not read).
- **Abu Dhabi:** connecting to **Malaffi** is described as mandatory for DoH-licensed facilities, with an EMR able to connect (Al Tamimi's article title and a search summary; the page itself redirected and was not read).
- **So:** for a Dubai or Abu Dhabi clinic, either the custom build connects (a scoped step with its own testing and timeline, never promised in a mock) or it runs appointments, billing, reminders, stock and AI beside the clinic's connected EMR. In India, **ABHA** linking is a similar choice: NHA's sandbox needs two milestones (for example ABHA creation and linking care records) before production (vendor guides, secondary), so "ABDM-certified" is never claimed until it is true.

---

## 7. Every area of a dental clinic, and where it lives

The founder asked for "all areas". This is the checklist: what the product covers, where, and whether the mock draws it.

| Area | What's in it | Where | Drawn? |
|---|---|---|---|
| Appointments | Day by chair and dentist, week, month, colours by type, drag to move, waitlist, double-booking guard | Calendar | Viewer, tour |
| Front desk | Check-in, tokens, walk-ins, waiting times, medical-history refresh, consent prompt | Calendar, dashboard | Viewer (waiting list), tour |
| Online booking | Patient app and a booking link, OTP, requested or auto-confirmed | Patient app | Viewer |
| Waiting-room screen | A TV page with tokens and "now serving" | Settings (a display link) | Spec only |
| Patient records | Profile, alerts, medical history, family, documents, messages, consents | Patients | Viewer, tour |
| Clinical charting | Odontogram (FDI or Universal, adult and child), findings by surface, notes with templates, locked after 24 hours | Chart | Viewer, tour |
| Gums | Pocket depths at 6 sites, bleeding, recession, mobility | Chart, Gums tab | Spec |
| Images | X-rays and photos by date, compare, a bridge to the X-ray software | Chart, Images tab | Spec (placeholders) |
| Treatment plans | Steps, options, estimate, acceptance by OTP or signature, payment plan | Chart and plan | Viewer, tour |
| Consent forms | Templates per procedure, signed on a tablet or phone, stored | Patients, Documents | Spec |
| Prescriptions | Clinic medicine list, presets, allergy match warning, bilingual instructions, PDF | Chart drawer, patient app | Patient app card in the viewer |
| Braces and aligners | Stages (set 9 of 22), monthly reviews, lab sets | Plans, lab, automations | Sample data |
| Implants | Stages, lot numbers placed per patient | Plans, stock | Sample data |
| Lab work | Orders, shades, due dates, trials, redo, lab bills | Lab | Print extra |
| Sterilisation | Autoclave cycles, spore tests, pack labels (an infection-control log) | Stock (a log tab) | Alert only |
| Billing | Bills, advances, part payments, payment plans, refunds, credit notes, receipts, payment links, end-of-day cash | Bills | Viewer, tour |
| Money owed | By age, reminders, the owner's list at 30 days | Bills and accounts | Viewer, tour |
| Accounts | Expenses with bill photos, profit and loss, visiting dentists' share, lab bills to pay, Tally and Excel export | Accounts | Viewer (combined), tour |
| Insurance | Pre-approval and claims, mainly in the Gulf (and some corporate tie-ups in India) | Bills (scoped per clinic) | Spec only |
| Stock | Items, batches, expiry (first to expire, first out), reorder, orders, receiving, kits per procedure, counts | Stock | Viewer, tour |
| Reminders and follow-ups | Rules by WhatsApp, SMS, email, AI call; templates; schedules; run log | Automations; dashboard widget | Viewer, tour |
| AI receptionist | Incoming and outgoing calls, handover, summaries, recordings | Calls | Viewer, tour |
| AI assistant | Questions on the clinic's own data, actions after a confirm | Ask | Viewer, tour |
| Leads and marketing | Enquiries from Google, Instagram and WhatsApp with their source, conversion to a first visit, reviews and feedback requests, referrals | Reports, automations (a small Enquiries list) | Spec only |
| Reports | The library of §5.15 | Reports | Print extra |
| Multi-branch | Branch switch, per-branch hours, chairs, prices, stock | Everywhere, Settings | Branch switch |
| Staff and roles | Owner, dentist, front desk, accounts, visiting dentist; per-branch access | Settings | Role chips in the viewer |
| Data protection | Consents by channel, masked phone numbers, the access log, export, deletion, retention | Settings, profile | Masking and consent lines |
| Patient app | Visits, prescriptions, bills, documents, booking, family, preferences | Patient app | Viewer, tour |
| Integrations | WhatsApp Business Platform, SMS (DLT), email, payment gateway, Tally, X-ray software, ABHA (India), NABIDH or Malaffi (UAE) | Settings | Spec only (scoped per clinic) |
| Devices | Desktop web app, tablet for the chair, phone web app, TV screen | | Frames in the viewer |

---

## 8. The interactive viewer: 10 screens

### 8.1 Picks, roles and captions

Role chips (a tablist, as SafarDesk's): **Owner · Front desk · Dentist · Accounts and stock · Patient or family**. Captions are plain English and match what each screen draws. Each caption block starts with "Sample screen with made-up data".

| # | Id | Role | Frame | Title | Caption |
|---|---|---|---|---|---|
| 1 | `clinic-dashboard` | Owner | Desktop | Clinic dashboard | Today at a glance: every chair, every visit, the day's collections, money still owed, alerts, and one list of follow-ups to act on. |
| 2 | `ai-assistant` | Owner | Desktop | Ask [Product] | Ask in plain words and get answers from your own records, with what it looked up. It books, moves or reminds only after you confirm. |
| 3 | `calendar` | Front desk | Desktop | Calendar | The day by chair or by dentist, the week and the month, coloured by visit type. Drag a visit to move it. |
| 4 | `ai-receptionist` | Front desk | Desktop | AI receptionist | It answers and makes calls: books, confirms and moves visits, follows up on recalls and balances. It says it is an AI and hands over to your team. |
| 5 | `automations` | Front desk | Desktop | Automations | Every reminder and follow-up is a rule: when it runs, who it reaches by WhatsApp, SMS, email or an AI call, and a log of what happened. |
| 6 | `patients` | Dentist | Desktop | Patients | Each patient's alerts, family, documents, visits and bills, next to a list you can search by name, phone or file number. |
| 7 | `chart-plan` | Dentist | Desktop | Chart and treatment plan | Chart every tooth and surface, plan the treatment in steps, and send the estimate to the patient. |
| 8 | `bills-accounts` | Accounts and stock | Desktop | Bills and accounts | Bills with advances and part payments, money owed by age, expenses, profit, and each visiting dentist's share. |
| 9 | `stock` | Accounts and stock | Desktop | Stock | Medicines and materials with batches and expiry dates, low-stock alerts and purchase orders. |
| 10 | `patient-app` | Patient or family | Phone | Patient app | Patients log in with their phone number to see visits, prescriptions, bills and documents, and to book a visit. |

**Coverage of the founder's words:** patient login portal with prescriptions, visits and bills (10) · clinic management and the day's scheduled visits (1, 3) · appointments in calendar view (3) · revenue and accounting with expenses (8) · revenue pending from bills raised, advances and part payments (8) · adding patients and patient management (6) · reminders on WhatsApp, SMS and email and next-visit automations (5) · stock of medicines (9) · the AI chat screen (2) · the voice AI receptionist (4) · the dedicated automations route (5) · the follow-up widget on the dashboard (1) · and dental work itself (7).

### 8.2 Why these 10 and not others

Prescriptions live in the patient app (10) and the AI assistant's answer (2); booking and check-in live inside the calendar (3); the invoice opens from a bill row (8); lab orders, reports and settings are shown as print extras (§8.4) and named in the page's scope, because they matter less to a first look than the founder's explicit asks.

### 8.3 What is interactive (all canned, deterministic, no network)

| Screen | Interaction |
|---|---|
| 1 Dashboard | The follow-up tabs; "Mark done" on a row (it ticks and slides down); counts and charts animate once on view |
| 2 Ask | The six suggestion chips each play their canned question and answer; the confirm card's Confirm turns into "Done" (Change and Cancel return to the card) |
| 3 Calendar | Drag a not-started block to a free slot (snap, conflict outline, toast); keyboard: select and press M for a slot list; click an empty slot to open the booking drawer; tabs to Week and Month |
| 4 AI receptionist | Tabs (Live, Today's calls, Lined up, Settings); a call row opens its summary; "Take over the call" switches the live card to "You're on the call" |
| 5 Automations | Rule switches; picking a rule shows its flow and log |
| 6 Patients | Four rows open full profiles; the profile tabs (Overview, Visits, Documents) |
| 7 Chart and plan | Tap any tooth to see its findings (or "No findings"); the plan's option switch (zirconia or metal-ceramic) updates the total; "Send estimate" shows a toast |
| 8 Bills and accounts | A bill row opens the invoice sheet with the part payment; "Send reminders" shows the preview |
| 9 Stock | Hover rows; "Add to order" on a low item adds it to the draft order |
| 10 Patient app | Bottom tabs; Confirm on the next visit |

Rules from SafarDesk that carry over: a tablist for roles and one for screens, Previous and Next walk all ten, a soft crossfade, a sideways swipe on tablets, office screens shown at a readable size with a sideways pan on phones ("Swipe to see the whole screen"), counts and charts once on view, nothing animated under reduced motion, every control a real button with a label, no `tel:`, `mailto:` or WhatsApp links. **Option (v2):** on phones, show the phone layouts of the dashboard and the AI assistant instead of panning their desktop versions.

### 8.4 Print and PDF

All 10, two to an A4 sheet (5 sheets; two desktop screens stack, the phone sits beside a desktop screen with its caption), on white paper with flat frames, as `TransportScreensPrint`. Optional extra sheets (cheap once the pieces exist): the invoice with its part payment, the prescription, lab orders and reports (2 more sheets).

---

## 9. The narrated tour: 12 moments, about 69 seconds

### 9.1 Story and stage

One day at the clinic, morning to evening: the owner's dashboard, the follow-ups, a call the AI answers, the calendar, the patient, the chair, the bill, the books, the stock, the automations, the owner asking the AI, and the patient's app. 1280 by 720 stage (recorded to 1920 by 1080, plus a 720p copy), the desktop frame 1000 wide as SafarDesk's, the phone scene with big words on the left and the phone on the right.

**Stage look:** a solid charcoal `#2A2A2A` ground (the product's own colour; no gradient, no glow), the light app in its frames, feature labels as **mint blocks with charcoal words** (bottom left, as SafarDesk's lime labels), "Sample data" top right throughout, bottom middle and bottom right kept clear for the player's captions and controls. Title card: a solid periwinkle block with the mark and wordmark in charcoal. End card: Marketlube's navy with "Built by Marketlube".

### 9.2 Script (162 words; Gemini, voice Puck, as SafarDesk's tour, for one Marketlube voice across proposals)

Plain English, no em dashes, no medical claims. About 2.9 words a second (SafarDesk's measured pace: 135 words in 46.3 seconds of speech) gives about 56 seconds of speech in a 69 second film; every scene in §9.3 is at least its line's length plus a 0.3 second lead (checked with `screens-work/check.py`).

| Line | Words | Text |
|---|---|---|
| 1-1 | 9 | Meet [Product]: your whole dental clinic, in one place. |
| 2-1 | 11 | See every chair, every visit and today's collections at a glance. |
| 3-1 | 12 | Follow-ups sit in one list: visits to confirm, recalls and unpaid bills. |
| 4-1 | 20 | The AI receptionist answers calls, says it's an AI, books the visit, and hands over to your team when asked. |
| 5-1 | 12 | It lands in the calendar, by chair or dentist. Drag to move. |
| 6-1 | 9 | Each patient's alerts, family and history, one click away. |
| 7-1 | 10 | Chart the teeth, plan the treatment, and send the estimate. |
| 8-1 | 11 | Take an advance, then part payments. The balance is always clear. |
| 9-1 | 9 | Expenses, money owed and monthly profit, in one view. |
| 10-1 | 7 | Stock and expiry dates stay in view. |
| 11-1 | 13 | Automations send reminders and next-visit follow-ups by WhatsApp, SMS, email or AI call. |
| 12-1 | 19 | Ask in plain words: who missed a recall? It answers from your records and acts only when you confirm. |
| 13-1 | 10 | And patients get their own app: visits, prescriptions and bills. |
| 14-1 | 10 | Built for your clinic by Marketlube. Start your project today. |

Line 1-1 is the title card and 14-1 the end card; lines 2-1 to 13-1 are the 12 moments. A shorter cut (11 moments, about 64 seconds) merges 9-1 and 10-1 into one scene: "Stock, expiry dates and profit, all in step."

### 9.3 Moments, timings, zooms and moves

Draft times on a 125 BPM grid (a beat every 480 ms, as SafarDesk's bed); the real cut is set from the recorded voice's word times, every cut on a beat, as `tour-timeline.ts` was. "Zoom" names the box the camera eases onto (a fast ease-out, a short hold with a slow drift, as `camAt` does), with a ring on the subject; boxes are measured from the rendered screens at build.

| # | Scene (s) | Screen | Zooms (on the word) | On-screen moves (on the word) | Label | Effects |
|---|---|---|---|---|---|---|
| 1 | 0 to 5.76 | Title card | None | Mark lands, wordmark wipes in, "Dental clinic software, built for your clinic" | | tap_soft_low; the drop at 5.76 |
| 2 | 5.76 to 10.56 | Dashboard | "chair": Chairs now ×1.8 · "visit": the visits card ×2.0 · "collections": collected today ×2.1 | 34 counts up; the status bar fills; ₹48,350 counts up | Dashboard | zoom_in ×3, count ticks |
| 3 | 10.56 to 15.36 | Dashboard, follow-up widget | "list": the widget ×1.7 · "confirm" / "recalls" / "unpaid": each tab's ring in turn ×1.75 | Tabs light in turn; a cursor taps "Let AI call now" on Bindu's row → "AI calling…" | Follow-ups | tap_soft_mid ×3, toggle_on |
| 4 | 15.36 to 23.04 | AI receptionist, live call | "receptionist": the live card ×1.6 · "says it's an AI": the first AI line ×2.0 · "books": "What it's doing" ×1.9 · "hands over": the Take over button ×2.1 | A soft synthesised ring, then the transcript types in line by line; "Booked 4:30 pm" lands; the ring moves to "Take over" | AI receptionist | phone_ring_soft (new), count ticks as typing, success_ping |
| 5 | 23.04 to 27.84 | Calendar | "calendar": Chair 3's column ×1.5 · "drag": Aysha's block ×1.8 | Haris's block drops into 4:30 pm with its AI tag; then the cursor lifts Aysha's consult from 3:00 to 6:30 pm in Chair 1, the toast "Moved to 6:30 pm" | Calendar | tap_soft_low, drag lift and drop (new), success_ping |
| 6 | 27.84 to 31.68 | Patients | "alerts": the alerts card ×2.0 · "family": the family card ×2.0 · "history": the visit timeline ×1.8 | The penicillin chip rings; the family names land | Patients | zoom_in ×2 |
| 7 | 31.68 to 36.00 | Chart and plan | "teeth": the lower arch ×1.9 · "plan": the plan lines ×1.8 · "estimate": the total and Send ×2.0 | Tap 36 → its panel; plan lines stack; ₹18,500 counts up; "Estimate sent on WhatsApp" toast | Chart and plan | tap_soft_high, count ticks, send pop (new) |
| 8 | 36.00 to 40.32 | Bills, invoice sheet | "advance": the advance line ×2.0 · "part payments": the payment panel ×1.9 · "balance": the balance ×2.2 | ₹6,000 by card is recorded; the paid bar grows to 59%; the balance counts down ₹13,500 → ₹7,500 | Bills | success_ping, count ticks |
| 9 | 40.32 to 44.16 | Bills and accounts | "money owed": the age bar ×1.8 · "profit": the profit card ×1.9 | The age bar draws; profit ₹2,23,900 counts up | Accounts | zoom_in, count ticks |
| 10 | 44.16 to 47.04 | Stock | "expiry": "Use these first" ×1.9 | The lignocaine batch turns butter with "25 days left"; composite A2 shows "Low" | Stock | tap_soft_mid |
| 11 | 47.04 to 52.32 | Automations | "reminders": the rules list ×1.5 · "follow-ups": the flow ×1.6 · "AI call": the AI call step ×2.0 | The flow's steps ring in order; three run-log lines land | Automations | tap_soft ×3 |
| 12 | 52.32 to 59.52 | Ask [Product] | "Ask": the input ×1.8 · "answers": the table ×1.6 · "confirm": the Confirm button ×2.2 | The question types in; the answer and "What I looked up" land; the confirm card slides up; a cursor taps Confirm on the word "confirm" → "Done. 6 calls lined up." | AI assistant | count ticks as typing, tap_soft_high, success_ping |
| 13 | 59.52 to 63.84 | Patient app (phone scene) | Phone at rest, then ×1.4 on the next visit, ×1.6 on the prescription card | Big words left in step with the voice: "Their visits." "Their prescriptions." "Their bills." Home → Records → Bills | Patient app | tap_soft ×3 |
| 14 | 63.84 to about 68.9 | End card | None | "Built for your clinic" · "by Marketlube" · "marketlube.in" | | endcard_hit |

### 9.4 Rules for the film

"Sample data" on every product frame; the page's caption says the voice-over is AI-made (as SafarDesk's: "The voice-over is AI-made"); the AI receptionist's call is shown as a **transcript, not a second voice** (a heard AI voice on a "call" could pass for a real recording; an optional 3-second sample in a second voice, labelled "Sample call", is the founder's call, §11); no price on the end card (the film serves every country; the page prints each currency); no medical claims in words or on screen; captions file (WebVTT) from the script; poster frame: the dashboard at about 7 seconds.

### 9.5 Pipeline (reuse)

A sibling of `~/marketlube-video/safardesk-tour/`: `vo/` (Gemini TTS, voice Puck, the same `tts.py`, `check.py`, `brand_check.py`, `build.py`; the brand-word check for "Marketlube" and the product's name), `music/` (a licensed Mixkit bed edited to the film's length with the existing scripts; a calmer track suits a clinic, picked by the same ear-map method, or "Friday Routine" rebuilt at 69 s if time is short; its licence note kept), `sfx/` (the 14 existing effects plus three made in code the same way: a soft two-tone phone ring, a send pop and a drag lift and drop, none copied from any app), `check/` (word onsets keyed for the zooms), then the frame-by-frame recorder on the new dev stage, one heavy process at a time and always muted (memory: the 8 GB Mac and silent test browsers).

---

## 10. Build notes, checks and effort

- **Files:** `src/components/proposals/dental/` with `data.ts`, `format.ts`, `dn.module.css`, `kit.tsx`, `charts.tsx`, `frames.tsx`, screen files grouped like SafarDesk's (`office-a.tsx`: dashboard, calendar, patients; `office-b.tsx`: chart and plan, bills and accounts, stock; `office-c.tsx`: automations, receptionist, assistant; `phone.tsx`: patient app), `registry.tsx`, `DentalScreens.tsx`, `DentalScreensPrint.tsx`, `DentalTour.tsx`, `tour-timeline.ts`, `index.ts`; a dev stage route; one line in `kits.tsx` once the page's slug exists; a film entry in `films.ts`.
- **Tests (as SafarDesk's):** a data test that every sum in §4 holds (visits by status, follow-ups, money identities, ageing, profit, shares, calls by outcome); a lint that no `[Product]` placeholder survives once the name is set; the dash check (no em dashes, no spaced en dashes) on all copy in the kit; a check that no `href` with `tel:`, `mailto:` or `wa.me` exists in the kit; the dataviz palette validator on the data tones.
- **Visual checks:** every screen at 1280 and inside the viewer at 390, 768 and 1440; the print sheets; reduced motion; keyboard paths for the calendar move and the chips.
- **Honesty checks:** "Sample data" on every screen and frame; no real person, photo, clinic, lab, supplier or medicine brand; the name check of §4.2; no "detects", "diagnoses" or "suggests treatment"; the AI lines say it is an AI; the Skymark line only after its register row.
- **Effort (estimate, from SafarDesk's one-day parallel build):** the kit and 10 screens with their interactions, about 2 builder lanes for 1.5 days; the tour (script, voice, bed, effects, timeline, recording, captions) about 1 day, overlapping; reviews and fixes about half a day. Roughly 1.5 to 2 times SafarDesk's build, because there are more screens, richer interactions and 12 moments instead of 8.

---

## 11. Decisions for the founder (defaults in brackets)

1. **The product's name** (the brand stage's pick; one constant).
2. **The font:** Figtree, free, as the stand-in for Luxora Grotesk [Figtree]; or buy Luxora's web licence.
3. **One currency in the screens** [Kochi, INR]. Option: region data sets (AED for Dubai, QAR for Doha, KWD for Kuwait), with each city page showing its own currency, tax line, phone format and working week; it gives each city page facts only it has, at about half a day's extra build per region.
4. **A heard sample of the receptionist's voice** in the tour [no: a transcript only].
5. **Stock in the viewer** [yes, as screen 9]; the alternative is lab orders or reports in that slot.
6. **The Skymark receptionist line on the dental page** [not until its consent register row is added; G27d still open].
7. **Malayalam lines** in the mock (the prescription instruction, the language switch) [checked by the team before the build].

---

## 12. Sources, and what I could not verify

### 12.1 Read for this plan (11 Oct 2026, IST)

- Luxora Grotesk: [MyFonts, "luxora grotesk"](https://myfonts.com/fonts/fontastica/luxora-grotesk) and [Fontspring, "14 fonts from $89.00"](https://fontspring.com/fonts/fontastica/luxora), both through a search summary (designer and publisher as quoted there); Fontspring's page itself returned HTTP 403.
- Figtree and Plus Jakarta Sans on Google Fonts: the CSS API answered for both (`fonts.googleapis.com/css2?family=Figtree…`, Figtree v9).
- WhatsApp template categories: [Meta, Template categorization](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization) (utility: "non-promotional" and "specific to or requested by the user"; mixed content is marketing; "Effective April 16, 2025" for its latest changes; no appointment example on the page) and the older [new template guidelines page](https://developers.facebook.com/docs/whatsapp/updates-to-pricing/new-template-guidelines); appointment reminders as utility in [egrow's guide](https://help.egrow.com/en/article/whatsapp-template-category-guide-how-to-keep-your-templates-in-the-utility-category) (secondary).
- WhatsApp opt-in: [Meta, Get opt-in for WhatsApp](https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in.md) (dated November 2024: state that the person is opting in and the business's name; methods include "By phone (using an interactive voice response (IVR) flow)").
- GST on health care in India: [TaxGuru, "GST on health care services"](https://taxguru.in/goods-and-service-tax/gst-health-care-services.html) and [TaxGuru's detailed analysis](https://taxguru.in/goods-and-service-tax/health-care-services-gst-detailed-analysis.html) (S. No. 74 of Notification 12/2017-Central Tax (Rate), 28 Jun 2017; the cosmetic and plastic surgery exclusion), secondary.
- VAT on health care in the UAE: [PwC, "How VAT impacts you: healthcare"](https://www.pwc.com/m1/en/tax/vat-in-the-middle-east/pdf/implementation-flyers/how-vat-impacts-you-healthcare.pdf) and [Gulf News, "Will health care services be taxed in UAE?"](https://gulfnews.com/your-money/taxation/will-health-care-services-be-taxed-in-uae-1.2145772) (treatment and preventive care zero-rated; cosmetic and elective at 5%), secondary.
- Dubai EMR policy: Abdulrahman M, El-Hassan O, Al Redha MA, Almalki M, ["Adoption of Electronic Medical Records in Healthcare Facilities in the Emirate of Dubai"](https://pmc.ncbi.nlm.nih.gov/articles/PMC11098773), Healthcare Informatics Research, 30 Apr 2024; NABIDH mandatory per [GlobalCert's NABIDH page](https://www.glocertinternational.com/services/healthcare-assessments/nabidh) and search summaries (secondary); DHA's own [NABIDH Policies and Standards PDF](https://www.dha.gov.ae/uploads/102022/NABIDH%20Policies%20&%20Standards%20-%20Technical%20and%20Operational%20Standards20221049100.pdf) seen in results, not read.
- Malaffi: [Al Tamimi, "Malaffi EMR integration required for all Abu Dhabi healthcare facilities"](https://tamimi.com/news/malaffi-emr-integration-required-for-all-abu-dhabi-healthcare-facilities) (title and search summary; the page redirected) and [Pabau, "What is Malaffi"](https://pabau.com/blog/what-is-malaffi/) (secondary).
- ABDM milestones: [Nirmitee, M1 to M4 guide](https://nirmitee.io/blog/abdm-integration-milestones-m1-m2-m3-m4-multi-software-guide) and [the two-milestone rule](https://nirmitee.io/blog/abdm-m1-only-certificate-minimum-two-milestones-rule/) (vendor blogs, secondary).
- FDI numbering: [Wikipedia, FDI World Dental Federation notation](https://en.wikipedia.org/wiki/FDI_World_Dental_Federation_notation) and [anatomy.app, ISO 3950](https://anatomy.app/article/dental-notation-systems/iso-3950-dental-notation-system).
- Qatar: [Mondaq, "New national privacy law in Qatar"](https://www.mondaq.com/privacy-protection/544052/new-national-privacy-law-in-qatar) and [Qatar Tribune](https://www.qatar-tribune.com/article/31687/FIRSTPAGE/New-law-on-personal-data-protection) on PDPPL Art. 22 (secondary).
- Kuwait: [Clym, Data Privacy Protection Regulation Kuwait](https://www.clym.io/regulations/data-privacy-protection-regulation-kuwait) and [Access Partnership](https://accesspartnership.com/access-alert-kuwaiti-regulator-introduces-new-data-protection-regulation) (scope: CITRA licensees; secondary).
- Kerala holidays 2026: [Onmanorama, 29 Oct 2025](https://www.onmanorama.com/news/kerala/2025/10/29/kerala-public-holidays-2026-full-list.html) (Mahanavami 20 Oct, Vijayadashami 21 Oct), seen through a search summary.
- Dental prices in Kochi and India: [WhatClinic, zirconia crowns in Kochi](https://www.whatclinic.com/dentists/india/kochi/zirconia-crown) and [magicpin, dental treatment cost in India](https://magicpin.com/blog/dental-treatment-cost-india) (secondary, through a search summary).
- lucide-react 1.48.0 icon names: the installed package's `dist/esm/icons` folder.

### 12.2 Reused from earlier research (read 9 Oct 2026; see that file's §9 for each link)

TRAI's Third Amendment (18 Sep 2026) and its press release; TCCCPR 2018 and the 2025 amendment; the DPDP Act 2023 and Rules 2025; the UAE Ministry of Economy and TDRA announcement (29 Aug 2024), Clyde & Co and Khaleej Times on Resolutions 56 and 57; Meta's WhatsApp terms (§4.7, 23 Sep 2026) and pricing pages; xale.in/ai-crm and xale.in/ai-telecaller as quoted there. All in `docs/research/ai-agents-2026-10-09/facts.md`.

### 12.3 What I could not verify

- Luxora Grotesk's web licence terms and price for web use (Fontspring 403; MyFonts not opened).
- Whether Meta classes **recall** invitations (not tied to a booked visit) as utility or marketing: its own page gives no dental or appointment example; I wrote "Meta's call on review".
- The UAE VAT treatment of each dental procedure (secondary sources only; the FTA's own guide not read).
- NABIDH's mandatory connection in DHA's own words (vendor pages and a 2024 paper on the EMR policy only), Malaffi's in DoH's own words (the Al Tamimi page redirected), and what either costs or takes for a custom EMR.
- ABDM milestone rules in NHA's own words (vendor blogs only).
- Qatar's PDPPL Art. 22 in the law's own text, whether Qatar treats health data as needing a permit, and any Qatari, Kuwaiti or Saudi rule specific to automated calls (left to the rules stage).
- The Gazette date of TRAI's Third Amendment (still not found, as facts.md §8 says), and how a clinic should register consent for recall calls with its telecom provider.
- Emergency numbers per country (112 in India and Kuwait; 999 and 998 in the UAE; 999 in Qatar; 911 or 997 in Saudi Arabia, from memory): check at build.
- That none of the fictional names belongs to a public figure or a Kochi dentist (the check in §4.2 is a build step).
- The Malayalam instruction line (to be checked by the team).
