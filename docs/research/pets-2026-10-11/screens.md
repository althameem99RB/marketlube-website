# Tailora: the sample world, the twelve screens and the tour (11 Oct 2026)

The spec the kit was built from (`src/components/proposals/pets/`: `data.ts` holds every figure below, and `scripts/pets-kit.test.mjs` checks the sums). Every screen and tour frame says "Sample data". Every pet, parent and staff member is made up; parents show as a first name and an initial with initials avatars and masked phones (`+91 98••• ••214`); pets are drawn as geometric avatars. No real business, vet, groomer, brand or supplier is named. Medicines and food by kind, never by brand.

## 1. The sample world

### 1.1 Time, place, team

- **Sample Pet Care, Nadakkavu, Kozhikode:** one branch running a vet clinic (2 consult rooms, a surgery, a ward of 4), a grooming salon (2 tables), boarding (14 dog kennels K1 to K14, 6 cat condos C1 to C6), daycare (12 places) and a pet shop. Mon to Sat 9:00 am to 8:00 pm, Sun 10:00 am to 1:00 pm; boarding staffed day and night.
- **Today:** Wednesday 28 October 2026, 11:40 am. Saturday is 31 October.
- **Team:** Dr. Anjali (owner, vet, Consult 1), Dr. Rahul (vet, Consult 2); groomers Sinan and Merin; boarding staff Joby (lead), Asha, Fahad (nights); the front desk and two in the shop by role. 10 on the roster, 8 on shift now (2 vets, 2 groomers, 2 boarding, the front desk and one in the shop; Fahad starts at 8:00 pm and one shop assistant is on leave).

### 1.2 Pets and parents (all fictional)

| Pet | Kind | Parent | Notes |
|---|---|---|---|
| Bruno | Labrador Retriever, male, neutered, 4 y 2 m, 31.2 kg | Arjun M., +91 98••• ••214 | Chip ending 4417. Allergy: chicken. Alert: nervous with nail trims. Rabies booster due Mon 2 Nov. Last groom 12 Sep (every 6 weeks: due 24 Oct). Booked by Ask Tailora for Sat 31 Oct, 11:00 am |
| Kiwi | Budgie, 1 y | Arjun M. | Bruno's family |
| Luna | Persian cat, female, spayed, 3 y | Meera N., +91 94••• ••386 | Boarding in C2, Mon 26 Oct to Sun 1 Nov; the parent app's pet |
| Pepper | Rabbit (Holland Lop), female, 2 y | Meera N. | Luna's family; nail trim Sat 7 Nov |
| Max | German Shepherd, male, 7 y, 38.4 kg | Joseph K. | In Consult 2 with Dr. Rahul at 11:30 (limping on the left back leg since Sunday) |
| Simba | Indie dog, male, 1 y 3 m | Nikhil R. | Neutered Mon 26 Oct; after-surgery call today 10:00 am, fine; stitches check Mon 2 Nov |
| Coco | Shih Tzu, female, 6 y | Divya S. | Groom today 11:00 (Merin), in the bath |
| Oreo | Beagle, male, 5 y | Fathima K. | Boarding K4, 19 to 28 Oct (9 nights); goes home today 5:00 pm |
| Zara | Dachshund, female, 3 y | Anand V. | Boarding check-in today 4:00 pm, K7 |
| Leo | British Shorthair cat, male, 2 y | Hiba A. | Vet visit today 3:00 pm, not confirmed |
| Bella | Labrador, female, 3 y | Neha J. (new) | Booked by Tailora Voice at 11:38 for 4:30 pm |
| Rocky | Rottweiler, male, 6 y | Vivek P. | Balance ₹6,800 on INV-2026-0861 (24 Sep), 34 days |
| Tiger | Indie cat, male, 4 y | Sana F. | Tricat vaccine overdue since 10 Oct |
| Toffee | Cocker Spaniel, female, 5 y | Sneha G. | Groom due (7 weeks since the last); rabies booster due 31 Oct |
| Bolt | Indie dog, male, 2 y | Irfan M. | Rabies booster overdue since 25 Oct; no reply to two WhatsApps |
| Ginger | Golden Retriever, female, 4 y | Ajay T. | Rabies booster due 29 Oct; groom today 4:00 pm (Sinan) |
| Daisy | Pomeranian, female, 8 y | Lakshmi R. | Groom today 2:30 pm (Merin) |
| Milo | Golden Retriever, male, 2 y | Rohan P. | Daycare today |
| Mittens | Indie cat, female, 6 y | Ali H. | Boarding C5, goes home today 6:00 pm |
| Shadow | Bombay cat, male, 3 y | Priya D. | Boarding check-in today 5:30 pm, C6 |

### 1.3 Today at Nadakkavu (11:40 am)

- **Vet: 14 visits** = 6 done + 1 in consult (Max) + 1 waiting + 5 to come + 1 missed. To come includes Leo 3:00 pm (not confirmed) and Bella 4:30 pm (booked by AI).
- **Grooming: 9** = 2 picked up (Pixie, Tommy) + 1 ready (Bubbles) + 1 style (Snowy) + 1 dry (Muffin) + 1 bath (Coco) + 1 checked in (Chikku) + 2 booked (Daisy 2:30, Ginger 4:00).
- **Boarding:** 17 last night. Check-outs today 4 (2 done; Oreo 5:00 pm and Mittens 6:00 pm to come); check-ins 3 (1 done; Zara 4:00 pm and Shadow 5:30 pm to come). Now 16 of 20 (80%): dogs 12 of 14 (K7 and K12 free), cats 4 of 6 (C4 and C6 free). Tonight 17 − 4 + 3 = 16: dogs 12, cats 4.
- **Daycare:** 11 of 12 places.
- **Report cards:** 9 of 16 sent at 10:30 am.

### 1.4 Follow-ups today (45, 3 done)

Confirm visits 9 (3 today, 6 tomorrow) + vaccines due 17 + grooms due 8 + unpaid bills 6 + calls 5 (3 to make, 2 missed calls to return) = 45. The widget's rows: Leo (confirm 3:00 pm, waiting, Let AI call) · Bruno (rabies booster Mon 2 Nov, reminder sent, Book) · Toffee (groom due, 7 weeks, Book) · Rocky (₹6,800, 34 days, link sent, Pay link) · Simba (after-surgery check, done by AI 10:00 am) · Tiger (tricat overdue since 10 Oct, Call) · a missed call from +91 97••• ••560 at 10:52 (Call back).

### 1.5 Money (rupees, Indian grouping)

- **Today:** collected ₹38,640 = UPI ₹24,380 + cash ₹9,860 + card ₹4,400; billed ₹46,950.
- **Still to collect:** ₹1,86,400 on 23 bills = 0 to 30 days ₹1,21,300 + 31 to 60 ₹38,600 + 61 to 90 ₹17,900 + over 90 ₹8,600. Past 30 days: 6 bills, ₹65,100 (the follow-up list's 6).
- **October (1 to 28) billed ₹9,84,300** = vet ₹4,12,600 + grooming ₹1,96,400 + boarding ₹1,68,800 + daycare ₹71,500 + shop ₹1,35,000; collected ₹8,71,950.
- **Six months, billed / collected:** May ₹8,62,400 / ₹8,40,100 · Jun ₹8,05,900 / ₹7,92,300 · Jul ₹7,88,200 / ₹7,70,400 · Aug ₹9,12,700 / ₹8,95,600 · Sep ₹9,46,300 / ₹9,21,800 · Oct ₹9,84,300 / ₹8,71,950 (to the 28th).
- **September profit:** income ₹9,46,300 − expenses ₹7,58,900 = ₹1,87,400 (19.8%); expenses = salaries ₹2,96,000 + stock and medicines ₹2,14,500 + rent ₹95,000 + groomer commissions ₹25,200 + power and water ₹41,600 + other ₹86,600.
- **Groomer commissions (12%):** September Sinan ₹13,440 on ₹1,12,000 + Merin ₹11,760 on ₹98,000 = ₹25,200; October to date Sinan ₹12,552 on ₹1,04,600 + Merin ₹11,016 on ₹91,800 = ₹23,568 (on October's grooming ₹1,96,400).
- **Simba's bill INV-2026-0942** (Mon 26 Oct; vet lines exempt): consultation ₹500 + neutering surgery ₹6,500 + anaesthesia and monitoring ₹1,800 + medicines to take home ₹640 = ₹9,440; cone collar (shop) ₹350 + GST 18% ₹63 = ₹413; total ₹9,853; advance ₹3,000 (Mon) + UPI ₹4,000 (today) = ₹7,000 paid; balance ₹2,853, with a UPI QR for that amount.
- **Oreo's stay** (K4, 9 nights × ₹1,100 = ₹9,900 + GST 18% ₹1,782 = ₹11,682); deposit ₹3,000 at booking; ₹8,682 due at pickup.
- **Luna's stay** (C2, 6 nights × ₹700 = ₹4,200 + GST 18% ₹756 = ₹4,956); deposit ₹1,500; ₹3,456 at pickup.
- The tax rates on the sample bills are the sample business's own settings ("rates as set by your accountant"); only the vet treatment exemption is a fact we print (rules.md §1.5).

### 1.6 Stock and the shop

Stock value ₹2,84,600. Low (4): rabies vaccine (14 doses, reorder at 20; batch RB2611, expires 30 Apr 2027), oatmeal shampoo 5 L (1, reorder at 2), adult dog food chicken 10 kg (3 bags, reorder at 6), ear cleaner 120 ml (4, reorder at 8). Expiring: deworming tablets batch DW2512 (140, 30 Nov 2026, 33 days), tricat vaccine batch FT2605 (9, 15 Dec 2026, 48 days). Draft PO-2026-077: rabies vaccine 20 × ₹310 = ₹6,200 + dog food 6 × ₹2,450 = ₹14,700 + ear cleaner 10 × ₹260 = ₹2,600 = ₹23,500 before GST.

The counter (Meera N.): kitten food 1.5 kg ₹890 + cat litter 10 L 2 × ₹540 = ₹1,080 + feather toy ₹249 = ₹2,219, prices including GST (GST in it ₹338.49 at the sample 18%); a food reminder set for 30 days.

### 1.7 Tailora Voice today (19 calls by 11:40)

In 12 = booked 4 + moved 2 + questions 3 + handed to the team 3. Out 7 = vaccine reminders 3 (2 booked, 1 no answer) + boarding pickups 2 (confirmed) + after-surgery check 1 (Simba, fine) + unpaid bill 1 (Rocky: will pay on Friday). English 14, Malayalam 5. Lined up: 1:00 pm Leo's parent (confirm 3:00 pm), 5:30 pm three "pickup tomorrow" calls, tomorrow 10:00 am Bolt's parent (second try). The call window: 9 am to 6 pm; at most once a day and twice a week; never after a "no"; no offer calls.

The featured call (11:38 am, English, a transcript marked "Sample call"): the AI opens with the business's name, says it is the centre's AI assistant and that the call is recorded, and offers a person; books Bella's first visit for 4:30 pm with Dr. Anjali; when Neha J. says Bella was sick on a walk, it says it cannot give medical advice and hands the call to the front desk with a summary.

### 1.8 Ask Tailora's answers (equal to the rows above)

- "Which dogs are due for rabies boosters this month?" → 4 dogs: Ginger (29 Oct), Max (30 Oct), Toffee (31 Oct) and Bolt (overdue since 25 Oct, no reply to two WhatsApps). Looked up: vaccines · rabies · dogs · due 1 to 31 Oct · not given. Actions: book all 4; ask Tailora Voice to call Bolt's parent.
- "Book Bruno for grooming on Saturday at 11" → a Confirm card: Bruno (Labrador, Arjun M.), full groom, Sat 31 Oct 11:00 am, Merin, 90 minutes, ₹1,400, WhatsApp confirmation; Bruno's alert shown ("nervous with nail trims"). After Confirm: booked, message sent.
- "How much is still to collect?" → ₹1,86,400 on 23 bills; 6 past 30 days (₹65,100); the largest Rocky's ₹6,800.
- "Who is in boarding tonight?" → 16: 12 dogs, 4 cats; still to come today 2 check-outs (Oreo, Mittens) and 2 check-ins (Zara, Shadow).

### 1.9 Automations (34 rules: 32 in the core, 2 with add-ons; 29 on in the sample)

The rules in `data.ts` follow features.md §4 (vaccine due 7 days before, deworming every 3 months, grooming every 6 weeks, boarding pickup tomorrow, after-surgery check-in call, balance due, birthday by message only, and the rest). This week: vaccine reminders 41 sent, 29 booked; grooming due 23 sent, 14 booked; pickup reminders 12, all confirmed; balance reminders 9, ₹38,200 paid.

## 2. The twelve screens (the viewer's order)

| # | Id | Role | Frame | What it shows | Live in the viewer |
|---|---|---|---|---|---|
| 1 | today | Owner | Desktop | The bento: today by service, the kennel gauge, money, vaccines due, staff, low stock, Today's follow-ups | Follow-up tabs, Done, Let AI call |
| 2 | ask-tailora | Owner (add-on) | Desktop | The chat with four chips, what it looked up, the Confirm card | Chips, Confirm |
| 3 | money | Owner | Desktop | Bills, a bill with deposit and part payments and a UPI QR, money owed by age, six months billed and collected, the profit split | Bill list, billed or collected |
| 4 | calendar | Front desk | Desktop | The day by vet, groomer and room, coloured by service; the booking drawer; walk-ins | Drag to move, open a booking |
| 5 | tailora-voice | Front desk (add-on) | Desktop | Today's calls, the featured transcript, lined-up calls, the call rules | Tabs, a call's summary |
| 6 | automations | Front desk | Desktop | The rules list with runs, a rule's When · If · Send · At, its log | Switches, open a rule |
| 7 | shop | Front desk | Tablet | The counter (cart, UPI QR) beside stock with batches and alerts | Add to cart, quantities |
| 8 | pet-profile | Vet | Desktop | Bruno: weight chart, chip, allergies and alerts, vaccines, visits, documents, family | Tabs |
| 9 | consultation | Vet | Desktop | Max's visit notes and vitals, the plan and estimate, the vaccine and deworming grid | Grid filter |
| 10 | grooming | Groomer | Tablet | The board from booked to picked up, groomers, photo slots | Drag a card |
| 11 | boarding | Boarding staff | Desktop | The kennel map, today's arrivals and departures, feeding and medicine times, report cards | Pick a kennel |
| 12 | parent-app | Pet parent | Phone | Meera N.'s app: Luna's boarding photo and report, vaccine card, visits, bills, booking, English or Malayalam | Tabs, language |

Every desktop and tablet screen sits on a 1280 by 760 canvas (the rail at the left, the page body to the right); the phone on 390 by 844. All are pure components that draw a given state, so the viewer, print and the tour share them.

## 3. The tour (about 70 seconds, 14 scenes, 1280 by 720, deterministic)

| # | Scene | Zoom keyframes |
|---|---|---|
| 1 | Title card: the paw builds, "tailora", the tagline | none |
| 2 | Today: the bento | the service tiles, the kennel gauge, money |
| 3 | Tailora Voice: the sample call | the AI's opening line, "Booked", "Handed to the front desk" |
| 4 | Calendar: Bella's booking lands; a groom is dragged | the new block, the drag |
| 5 | Pet record: Bruno | the weight chart, the alerts, vaccines |
| 6 | Visit notes and vaccines | the notes, the vaccine grid |
| 7 | Grooming board: Coco moves to Dry | the card, the message toast |
| 8 | Kennels: Oreo's kennel | K4, the feeding times, report cards |
| 9 | Bills: Simba's bill | the deposit, the UPI QR |
| 10 | Stock and the shop counter | the cart, an expiring batch |
| 11 | Automations | the vaccine rule, its log |
| 12 | Ask Tailora: "Book Bruno for grooming on Saturday at 11" | the answer, the Confirm card, Confirm |
| 13 | The pet parent app | today's boarding photo, the vaccine card |
| 14 | End card: the lockup, "Built for your pet business, by Marketlube" | none |

The stage at `/dev/proposal-tour?kit=pets` (record mode `&record=1`) exposes `window.__tourSeek(ms)` and `window.__tourDuration`. No voice or music in the repo: the lead adds both on the Mac. "Sample data" sits on every product frame; no prices of ours appear anywhere in the tour.
