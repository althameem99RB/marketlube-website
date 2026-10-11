# Wagly feature map: pet care business software (features stage, 11 Oct 2026)

> **Name note (11 Oct 2026):** written under the brief's working name, Wagly. The product is now **Tailora** (Wagly is taken by pet software: `brand.md` §1), so read "Wagly" here as Tailora, "Ask Wagly" as Ask Tailora and "Wagly Voice" as Tailora Voice.

**What this is.** The features stage of the Wagly proposal. Wagly is pet care business software that Marketlube, a growth partner in Calicut, Kerala, will build for clients in India and the Gulf. It serves vet clinics, grooming salons, boarding and daycare centres, pet shops, and the pet parents who use them. This file maps every area into one module tree, marks each feature **core**, **add-on** or **later**, and lists 34 starter automation rules.

**How it was made.** Researched and written on 11 Oct 2026. Method and limits are in §1. Nothing else in the repo was changed. Planning only.

**House rules.** Wagly does not exist yet. It is a system we build, with a ready scope and design, never a product with users. No invented clients, figures or reviews. No medical or diagnostic claims: the vet enters every diagnosis. Plain English, no "best", "top" or "#1". Marketlube is a "growth partner", never anything else.

---

## 0. The short version

1. **16 modules and 232 features** (§3, counts in §3.17): 172 core, 37 add-on, 23 later as first tagged. Plus 34 starter automation rules (§4). **Review, 12 Oct 2026:** the two Arabic features (AU-12 templates, APP-15 the parent app) are the priced Arabic extra, so they are tagged A now: 172 core, 39 add-on, 21 later here, and 166, 44, 21 and 1 rule as the page prints them (plan §3 moves the branch features and counts AI-09 as a rule). The tables in §3.17 keep the first tags' sums. MN-23 stays one "later" feature: its Saudi half is quoted in the Saudi pack, its UAE half waits.
2. **One product, five kinds of business.** Leading tools split in two: vet software (ezyVet, Provet Cloud, Vetspire, Digitail, Shepherd) and grooming, boarding and daycare software (Gingr, MoeGo, DaySmart Pet). Few do both well. Wagly puts the vet desk, grooming table, kennel and pet shop counter on one pet profile, one bill and one calendar.
3. **The pet is the centre.** One pet profile carries weight, microchip, allergies, vaccines, deworming, grooming history, boarding notes and shop purchases. One parent can own many pets.
4. **The vet always decides.** SOAP notes, diagnosis and prescriptions are entered or approved by the vet. AI drafts, a person confirms. AI never diagnoses.
5. **Money is one ledger:** invoices, advances, boarding deposits, packages, memberships, part payments and what is still to come in, with ageing. UPI QR on every bill. GST in India, VAT in the Gulf, dinars to three decimals.
6. **Automations are readable rules** with a trigger, conditions, a channel (WhatsApp, SMS, email or AI call), timing and a run log. 34 starter rules in §4. Birthdays and offers are messages only, never an AI call.
7. **Two AI add-ons:** Ask Wagly (a chat that answers from the business's own data and acts only after a person confirms) and Wagly Voice (an AI receptionist that answers and makes reminder calls, says it is an AI, and hands over to a person).
8. **Pet parent app in English and Malayalam** at launch; Arabic is "later".
9. **The gap (§5):** the global tools we read show no sign of UPI, GST invoices, Malayalam, WhatsApp-first messaging or three-decimal dinars. The Indian tools we found are clinic-only or service-only. The Gulf options we found are consumer booking apps, not business software.

---

## 1. Method and how to read this file

**What we did.** WebSearch on 11 Oct 2026 for each named product and for Indian and Gulf systems. We tried WebFetch and curl on the vendors' own pages first (ezyvet.com, provet.cloud, vetspire.com, digitail.com, shepherd.vet, petdesk.com). **All of them failed** from this environment: WebFetch returned "getaddrinfo ENOTFOUND" for each host, and curl to www.ezyvet.com was refused by the network proxy (403). So every product note below rests on **search result text** that quotes vendor pages, help centres and review listings (Capterra, GetApp, Software Advice, FitGap, CostBench). We did not open the pages themselves. A later stage should open the vendor pages from a normal browser to confirm. Where sources disagree (mostly on price), we show both.

| Mark | Meaning |
|---|---|
| **C** (core) | In the base build. The business cannot run well without it. |
| **A** (add-on) | Priced on top: AI, voice, country packs, extra channels, heavier modules. |
| **L** (later) | Phase 2 or 3, or on request. |
| **Seen at** | Products where search results showed the feature (codes in §2). "None seen" means not in what we read, not proof that no product has it. |

---

## 2. Products studied (product by product)

All sources were read on 11 Oct 2026 as search result text (see §1). Prices are what listings showed; they are not quotes and often disagree.

| Code | Product | Who it is for | What it does (from what we read) | Pricing seen |
|---|---|---|---|---|
| EZV | ezyVet (IDEXX) | Vet hospitals: primary care, emergency, specialty referral | Cloud system: scheduling and online booking, inventory, clinical record, "automated billing capture", client communications, reporting, telemedicine. Customer portal to book, see clinical data and financial history. Reminders by SMS, email and postcard. E-signature forms. Help centre documents hospital sheets (treatments, vitals; a boarding sheet type too) and consent form templates for procedures and euthanasia. Works with IDEXX VetConnect Plus. | A listing shows from USD 245 a month; check with the vendor |
| PRV | Provet Cloud | Vet clinics and multi-site groups | AI Scribe writes SOAP or narrative notes during the consult; history summaries; discharge notes. Online booking with client self sign-up; SMS and email reminders; payments by terminal, card on file and pay-by-link with reconciliation; inventory; reporting; "150+ integrations" and an open REST API. A dedicated pet parent app was not confirmed. | Not public in what we read; an Indian guide lists "₹10,000+ a month" |
| VSP | Vetspire | Vet clinics and groups | Records, scheduling, reminders, patient portal, inventory, financial reporting, payments, two-way messaging, online booking, mobile app, API. | Not on Capterra; FitGap shows USD 249 and USD 299 per vet a month (conflicting) |
| DGT | Digitail | Vet clinics | AI assistant "Tails": AI intake before the visit, history summaries, dictation into SOAP. Pet parent app: records, appointments, treatment plans, two-way chat. Online booking into the calendar; telemedicine as an appointment type; automatic invoicing with down payments, split payments and refunds. A listing puts a boarding calendar and room management in the "Growth" tier. Nothing on grooming. | Listings: from USD 289 a user a month; CostBench: USD 149 (mobile) and USD 300 (clinic) per vet a month |
| SHP | Shepherd | Vet clinics | Scheduling, records, SOAP notes, treatment plans, billing where "invoices are created as users administer treatments", patient whiteboard, exam templates, SMS and reminders, image upload, lab and pharmacy links. | USD 299 a month for one vet plus USD 99 for vets two and three, USD 49 each after (Software Advice); Capterra says USD 299 for unlimited users (conflicting) |
| PDK | PetDesk | Vet clinics (add-on to their main system) | Pet parent app (vendor says over 7 million pet parents), reminders by email, SMS and push two days before visits, refill requests, "PetDesk Phones" with caller details from the clinic system, "PetDesk Scribe" for SOAP notes. No AI receptionist found. | Custom quote |
| GNG | Gingr | Boarding, daycare, grooming | Online reservations, pet profiles, vaccine tracking, payments, staff schedules, time clock, marketing, portal for parents to pay and upload vet records. Report cards by email, SMS or print with photos. Lodging calendar showing free and full kennels, transfer and missing-lodging reports. Feeding schedules (amount, food type, house or owner food) and medication schedules with given or missed logs. | Tiers Spa, Play, Stay: USD 95 to 155 a month by listing; Gingr's own comparison page: USD 105 to 180 a month plus USD 300 setup |
| MOE | MoeGo | Groomers (salon and mobile), also boarding | Smart Schedule (less driving for mobile vans), conflict checks across groomers, online booking, MoeGo Pay, pet parent app, two-way messaging, report card, review collection. An agency blog says its AI receptionist "Marvin" books by text and call (not confirmed on a vendor page). | Conflicting: USD 59 a month, or USD 49, 99 and 159 per van |
| DSP | DaySmart Pet | Grooming, boarding, daycare | Online booking, digital forms, reminders, records, reporting, staff, marketing, two-way texting, card payments, mobile app, separate daycare and boarding calendars, check-in and check-out, printable kennel cards with meds and instructions, add-on services during a stay. Report cards not confirmed. | From USD 29 a month (Capterra); FitGap shows a USD 199 Premium tier and USD 25 add-on calendars |
| VTP | VETport | Vet clinics, launched in India | Cloud records on PC or phone, custom exam forms, PDF export; listing names billing, calendar, reminders, imaging, inventory, patient portal, prescriptions, treatment planning. Indian guide says no native WhatsApp. | "Multiple, flexible pricing options"; no figure |
| PFY | Petofy OPHR | Vet clinics, India | Pet health records, visit reminders, vaccine and deworming alerts to owners, online prescriptions, video consults, billing, staff, boarding, inventory, uploads of lab reports and X-rays; Android app. Indian guide rates it with GST and WhatsApp. | Listings: about USD 22 a month; Indian guide: free tier, Pro ₹2,000 to ₹4,500 a month |
| VBD | VETbuddy | Vet clinics | SOAP, treatment plans, prescriptions, imaging, e-signatures, client portal, video consults, membership cards, coupons, loyalty points, purchase orders, stock with expired items, QuickBooks and Xero. | From USD 75 "per feature" a month (Capterra) |
| VPM | VetPMS | Vet clinics, India | Appointments, billing, pet records, inventory, follow-ups, WhatsApp reminders aimed at missed revisits and vaccine drop-offs. | Not shown |
| PAL | PetAladdin | Vet clinics, India | A G2 reviewer names appointments, vaccine and deworming reminders, stock, billing; listing mentions GST billing. | Indian guide: ₹1,500 to ₹4,000 a month |
| PBD | PetBoard | Boarding, daycare, training, grooming, India | Intake forms with vaccines and feeding, per-pet care schedules and medicine reminders, GST invoices, photo and video updates sent on WhatsApp from the operator's own number with no parent app. | Listings: ₹199, ₹499 and ₹999 a month |
| VQR | VetQure | Vet clinics, Thiruvananthapuram (founded 2019) | Records, appointments, inventory, billing (from a company profile only). Malayalam not confirmed. | Not shown |
| Others | Pemilyy (India, from ₹15,000), Koko (India, ₹999 to ₹3,500 a month per Indian guide), Happy Grooming and Happy Boarding (Happy Pet Tech; English only), Invoay (salon and pet shop POS, ₹899 a month per outlet), VetlinkPRO (offices in Dubai and Riyadh; Arabic claimed by one listing, not by another) | | | |
| Gulf apps | The Petshop Super App (UAE, launched Feb 2026: grooming, boarding, relocation in one booking journey), BookMyPet (UAE and Saudi: grooming, boarding, vet, pet taxi), PetRepublic (Abu Dhabi: pet passport subscription), PetBae, Pet Watch | Pet parents | Consumer booking marketplaces, not business software for the clinic or salon | Not shown |
| STL | Supertails | Indian pet retailer moving offline | Supertails+ clinics in Bengaluru with consultation, radiology, grooming, diagnostics and pharmacy; at-home vet visits; online pet supplies. Raised USD 30 million (Series C, Feb 2026). A sign that India's pet market is joining clinic, grooming and shop. Its software is not public. | n/a |

**What the set tells us.** Vet products lead on clinical depth and AI scribes. Grooming and boarding products lead on report cards, kennels, feeding and meds schedules. The Indian products lead on price and WhatsApp but are thin. Nobody in what we read joins all five businesses with Indian and Gulf money rules.

---

## 3. The Wagly module tree

```
Wagly
├── Today (TD): today's visits, grooms, check-ins and check-outs; money cards; follow-ups widget; alerts
├── Calendar (CA): by vet, groomer, room, kennel; day, week; walk-ins; online booking; waitlist
├── Pets and parents (PP): pet profile, weight chart, microchip, allergies, vaccine timeline,
│                          multi-pet families, documents, tags, consents per channel
├── Clinical (CL): SOAP, vitals, vet-entered diagnosis, treatment plans and estimates,
│                  prescriptions, lab and imaging, surgery and ward, consent, vaccine and deworming grid
├── Grooming (GR): kanban board, services and packages, before and after photos, groomer commissions
├── Boarding and daycare (BD): kennel map, check-in and out, feeding and meds schedules,
│                              daily report card, deposits, daycare passes
├── Money (MN): invoices, advances, deposits, packages, memberships, receivables ageing,
│               UPI QR, GST and VAT, expenses, P&L, cash and bank
├── Stock and pet shop POS (ST): batches, expiry, purchase orders, low stock, barcode POS,
│                                food reorder reminders
├── Automations (AU): rules (trigger, conditions, channel, timing), run log, templates
├── Ask Wagly (AI) [add-on]: chat over the business's own data, acts after confirm
├── Wagly Voice (VO) [add-on]: AI receptionist for incoming and reminder calls
├── Pet parent app (APP): English and Malayalam; bookings, records, bills, report cards, shop
├── Reports (RP)
├── Branches (BR)
├── Roles (RL): owner, front desk, vet, groomer, boarding staff (and accounts)
└── Settings (SG)
```

**A pet's journey through Wagly:** first call or WhatsApp (front desk or Wagly Voice) → booking (CA) → arrival and weight (PP) → vet visit (CL) or groom (GR) or stay (BD) → bill with UPI QR (MN) → shop items at the counter (ST) → reminders for the next vaccine, groom or food bag (AU) → the parent sees it all in the app (APP).

### 3.1 Today dashboard (TD)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| TD-01 | Today at a glance: vet visits, grooms, boarding check-ins and check-outs, daycare pets on site | C | GNG, DSP (separate calendars) | one screen for all services |
| TD-02 | Status counts: booked, arrived, with vet or groomer, ready for pickup, done, no-show | C | SHP (whiteboard) | |
| TD-03 | Follow-ups widget: today's calls and messages to make, overdue, done, with one-tap call, WhatsApp, book, pay link, snooze | C | none seen as one widget | fed by automations, Voice and staff |
| TD-04 | Money cards: collected today, pending to receive, advances and deposits held, expenses today | C | none seen as one set | |
| TD-05 | Alerts strip: low stock, expiring batches, vaccines overdue for pets in boarding, kennels full tomorrow | C | none seen as one strip | |
| TD-06 | Home screen per role: owner, front desk, vet ("my patients"), groomer ("my board"), boarding staff ("feeding and meds now") | C | none seen | |
| TD-07 | Ward and boarding "due now" list: meds and feeds due in the next hour | C | GNG (feeding and meds reports), EZV (hospital sheets) | |
| TD-08 | Branch switcher with all-branch totals | C | VBD (multi-location, reviewer) | |
| TD-09 | Wagly Voice card: calls answered, booked, handed over today | A | none seen | with VO |
| TD-10 | Owner's daily summary on WhatsApp at a set time | A | none seen | rule AR-34 |
| TD-11 | Week ahead: kennel occupancy and groom slots free | L | GNG (occupancy report) | |

### 3.2 Calendar (CA)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| CA-01 | Day and week views; columns by vet, groomer, room or table | C | EZV, SHP, MOE, DSP | |
| CA-02 | Appointment types with default length and price (consult, vaccine, groom by size and coat, surgery) | C | general | |
| CA-03 | Book, drag to move, resize, cancel with reason, mark no-show | C | MOE (conflict checks) | |
| CA-04 | Clash warnings for staff, room and pet | C | MOE | |
| CA-05 | Staff hours, breaks, leave, blocked time | C | GNG (staff schedules) | |
| CA-06 | Walk-ins with a token and a live queue | C | none seen named | common in Kerala clinics |
| CA-07 | Multi-pet booking: one parent, three pets, back to back | C | none seen named | |
| CA-08 | Combined visit: vaccine then groom in one booking | C | DSP (add-on services) | Wagly's joined-up edge |
| CA-09 | Boarding and daycare calendar by kennel, linked to the kennel map | C | GNG, DSP, DGT (Growth tier) | see BD |
| CA-10 | Status flow: booked, confirmed, arrived, in progress, ready, done, billed | C | general | drives Today |
| CA-11 | Confirmation list: tomorrow's bookings not yet confirmed | C | general | feeds follow-ups |
| CA-12 | Online booking page and booking from the parent app, as requests or auto-confirm by rule | C | EZV, PRV, DGT, MOE, DSP, GNG | |
| CA-13 | Deposit to hold a booking (UPI or card link) | C | DGT (down payments) | |
| CA-14 | Waitlist; freed slots offered automatically | A | none seen named | rule AR-07 |
| CA-15 | Recurring bookings (grooming every 6 weeks, daycare Mon, Wed, Fri) | C | none seen named | |
| CA-16 | Day list per vet or groomer to print or share | C | general | |
| CA-17 | Working days, hours and holidays per branch (Friday weekends in the Gulf) | C | general | |
| CA-18 | Mobile grooming van route view | L | MOE (Smart Schedule) | |
| CA-19 | Video consult slots | L | EZV, DGT, PFY, VBD | |
| CA-20 | Google Calendar sync for staff | L | none seen | |

### 3.3 Pets and parents (PP)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| PP-01 | Add a parent and pet in seconds: phone, parent name, pet name, species; rest later | C | general | |
| PP-02 | Pet profile: species, breed, sex, neutered, date of birth or age, colour, photo | C | all vet products | |
| PP-03 | Weight log with a chart over time; weight entered at each visit | C | none seen named | |
| PP-04 | Microchip number, with search by chip | C | none seen named | |
| PP-05 | Allergies and alerts (bites, anxious, aggressive, drug allergies) shown on every screen | C | general | |
| PP-06 | Vaccination timeline: given, due, overdue, with batch and vet | C | GNG (vaccine tracking), PFY, PAL | |
| PP-07 | Deworming and tick and flea timeline | C | PFY, PAL | |
| PP-08 | Multi-pet families: one parent, many pets; shared bills; household view | C | general | |
| PP-09 | Second parent or carer on the pet (spouse, driver, house help) with pickup rights | C | none seen named | boarding pickup safety |
| PP-10 | One pet timeline: visits, grooms, stays, purchases, messages, payments | C | none seen across all services | |
| PP-11 | Documents and photos: old vet records, lab PDFs, uploads by parents | C | GNG (parents upload vet records), PFY | |
| PP-12 | Diet and food brand on file (links to food reorder, ST-10) | C | PBD (feeding instructions) | |
| PP-13 | Tags: breed group, coat type, VIP, rescue, behaviour | C | general | |
| PP-14 | Channel consent per parent: WhatsApp, SMS, email, calls, AI calls, marketing, with date and source | C | none seen this granular | needed for India and Gulf rules |
| PP-15 | Preferred language (English, Malayalam; Arabic later) | C | none seen | |
| PP-16 | Merge duplicate parents or pets | C | general | |
| PP-17 | Deceased flag that stops all reminders at once | C | none seen named | a must for kindness |
| PP-18 | Pet ID card and QR tag with the parent's contact | L | PetRepublic (pet passport) | |
| PP-19 | Pet insurance details | L | none seen | rare in India today |
| PP-20 | Referral source and referred-by | C | general | |
| PP-21 | Pet licence or municipal registration number field | L | none seen | |

### 3.4 Clinical (CL)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| CL-01 | SOAP notes with templates per visit type | C | SHP, VBD, PRV, DGT | |
| CL-02 | Vitals: weight, temperature, heart rate, respiration, body condition score | C | EZV (vitals chart) | |
| CL-03 | Diagnosis entered by the vet from a pick list or free text; never suggested by AI | C | general | house rule |
| CL-04 | Treatment plans with line items and a printable estimate | C | SHP, VTP, VBD | |
| CL-05 | Estimate approval by the parent (sign on screen or WhatsApp link) and an advance against it | C | EZV (e-signature forms) | |
| CL-06 | Charges added as treatment is given, flowing to the bill | C | SHP, EZV ("billing capture") | stops missed charges |
| CL-07 | Prescriptions: drug, dose by weight, route, duration; letterhead PDF; WhatsApp to parent | C | VTP, VBD, PFY | |
| CL-08 | Allergy warning when prescribing | C | none seen named | |
| CL-09 | Dispense from stock on the prescription (batch deducted) | C | none seen named | links ST |
| CL-10 | Lab orders and results: in-house and outside labs, PDF upload, result values over time | C | EZV (IDEXX link), PFY | |
| CL-11 | Imaging: X-ray and ultrasound files and photos on the visit; no AI reading | C | VTP, VBD, PFY | |
| CL-12 | Surgery: booking, pre-op checklist, anaesthesia record, surgery notes | C | DGT (anaesthesia in Growth tier) | |
| CL-13 | Ward and hospital sheet: treatment tasks by hour, given or missed, by whom | C | EZV (hospital sheets), SHP (whiteboard) | |
| CL-14 | Consent forms: surgery, anaesthesia, euthanasia, boarding; signed on screen | C | EZV (consent templates) | |
| CL-15 | Vaccine and deworming grid: pets as rows, vaccines as columns, due and overdue colour | C | none seen as a grid | the front desk's recall tool |
| CL-16 | Vaccine certificate PDF with batch, date, vet signature | C | none seen named | needed for travel and boarding |
| CL-17 | Discharge and care instructions in English or Malayalam | C | PRV (discharge notes) | |
| CL-18 | Next visit date set by the vet ("review in 5 days") | C | general | rule AR-05 |
| CL-19 | Referral letter to a specialist | C | general | |
| CL-20 | Voice to note draft for the vet to check and sign | A | PRV (AI Scribe), DGT (AI Dictation), PDK (Scribe) | |
| CL-21 | Pre-visit intake form sent to the parent | A | DGT (AI intake), PBD (intake forms) | |
| CL-22 | Telemedicine consult notes | L | DGT, EZV | |
| CL-23 | Travel and pet export paperwork checklist | L | none seen | Gulf relocations |
| CL-24 | Notes locked after signing; changes as addenda | C | general | |

### 3.5 Grooming (GR)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| GR-01 | Kanban board: waiting, bathing, drying, styling, ready for pickup | C | none seen as a kanban | drag cards; parent gets "ready" message |
| GR-02 | Service menu with price by size, breed and coat | C | MOE, DSP | |
| GR-03 | Add-ons (nail trim, teeth, de-shedding, tick bath) | C | DSP (add-on services) | |
| GR-04 | Grooming packages: 5 baths prepaid, used visit by visit | C | none seen named | links MN-07 |
| GR-05 | Before and after photos, sent to the parent | C | MOE (testimonial mentions them) | |
| GR-06 | Groom notes: style, blade number, behaviour, skin issues seen | C | general | |
| GR-07 | Vaccine check at booking: warn if rabies or core vaccines overdue | C | GNG (vaccine tracking) | |
| GR-08 | Groomer commissions: percent or fixed per service, monthly statement | C | none seen | for payroll |
| GR-09 | Groomer assignment and workload per day | C | MOE | |
| GR-10 | Grooming report card (coat, skin, ears, nails, mood) | A | MOE (report card) | |
| GR-11 | Skin or ear issue flagged to the vet in one tap | C | none seen | joined-up edge |
| GR-12 | Tips recorded per groomer | L | none seen | |
| GR-13 | Mobile van grooming jobs | L | MOE | |

### 3.6 Boarding and daycare (BD)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| BD-01 | Kennel map: rooms and kennels by size and type, free or full by date | C | GNG (lodging calendar), DSP (kennel counts) | |
| BD-02 | Reservation with dates, kennel, food and meds plan, pickup person | C | GNG, DSP | |
| BD-03 | Deposit at booking, rest at check-out | C | none seen named | |
| BD-04 | Check-in: vaccine check, weight, belongings list with photos, parent signature | C | DSP (check-in), PBD (intake) | |
| BD-05 | Check-out: bill, belongings returned, weight, report card | C | DSP | |
| BD-06 | Feeding schedule: food, amount, times, house or own food; ate all, half or refused log | C | GNG (feeding report) | |
| BD-07 | Medicine schedule: dose, time; given or missed log with staff name | C | GNG (medication report), PBD | |
| BD-08 | Daily report card with photos and video to the parent on WhatsApp | C | GNG (report cards), PBD (WhatsApp updates) | |
| BD-09 | Daycare passes: 10 days, monthly, used per visit | C | none seen named | |
| BD-10 | Daycare attendance and play group | C | DSP (daycare calendar) | |
| BD-11 | Kennel move during a stay, with a record | C | GNG (transfer report) | |
| BD-12 | Printable kennel card with feeding, meds and alerts | C | DSP | |
| BD-13 | Extra services during a stay (bath before pickup, walk) | C | DSP | |
| BD-14 | Incident log (fight, injury, illness) with a vet referral | C | none seen named | |
| BD-15 | Peak season pricing (Onam, Diwali, Eid, summer) | A | none seen | |
| BD-16 | Live camera link for parents | L | none seen | |
| BD-17 | Training sessions and progress | L | PBD, GNG (customer story) | |

### 3.7 Money (MN)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| MN-01 | Invoice across services: vet, groom, stay, shop, on one bill | C | none seen across all | |
| MN-02 | Part payments and split payments | C | DGT | |
| MN-03 | Advances against a treatment plan | C | DGT (down payments) | |
| MN-04 | Boarding deposits, held and applied | C | none seen named | |
| MN-05 | Refunds and credit notes | C | DGT | |
| MN-06 | Pending to receive, by parent, with ageing (0 to 30, 31 to 60, 61 to 90, over 90 days) | C | none seen named | |
| MN-07 | Packages (grooming, vaccine) sold upfront and used per visit | C | none seen named | |
| MN-08 | Memberships (yearly wellness plan, daycare monthly) with renewals | C | VBD (membership cards) | |
| MN-09 | UPI QR on screen and on the printed bill, amount filled in | C | none seen | India |
| MN-10 | Pay links by WhatsApp (UPI, cards) | C | PRV (pay-by-link) | |
| MN-11 | GST tax invoices with HSN or SAC codes, GSTIN, place of supply | C | PAL, PBD (GST invoices) | rates set by the client's CA |
| MN-12 | VAT invoices for the Gulf (UAE, Saudi, Bahrain, Oman) | A | none seen | country pack |
| MN-13 | Dinars to three decimals (KWD, BHD, OMR) and per-branch currency | A | none seen | country pack |
| MN-14 | Day close: cash, UPI, card counted against the system | C | none seen named | |
| MN-15 | Expenses with categories and bills attached | C | none seen named | |
| MN-16 | Profit and loss by month and branch | C | VSP (financial reporting) | |
| MN-17 | Cash and bank book, with bank deposits | C | none seen named | |
| MN-18 | Staff payouts: groomer commissions, visiting vet shares | C | none seen | |
| MN-19 | Discounts with a reason and a limit per role | C | general | |
| MN-20 | Loyalty points and coupons | L | VBD | |
| MN-21 | Export to Tally or Zoho Books | A | VBD (QuickBooks, Xero) | |
| MN-22 | Card terminal link | L | PRV, SHP | |
| MN-23 | Saudi ZATCA and UAE e-invoicing | L | none seen | when the client needs it |

### 3.8 Stock and pet shop POS (ST)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| ST-01 | Items: medicines, vaccines, consumables, food, accessories | C | all | |
| ST-02 | Batches and expiry dates; first to expire used first | C | VBD (expired items) | |
| ST-03 | Low stock alerts at a reorder level | C | general | |
| ST-04 | Purchase orders, goods received, supplier bills | C | VBD | |
| ST-05 | Suppliers and what is owed to them | C | none seen named | |
| ST-06 | Use per service (shampoo per groom, syringe per vaccine) | A | none seen | |
| ST-07 | Barcode POS counter with fast sale and UPI QR | C | Invoay (pet shop POS) | |
| ST-08 | Sale linked to a pet, so the food brand is remembered | C | none seen | |
| ST-09 | Stock count and adjustments with a reason | C | general | |
| ST-10 | Food reorder reminder: bag size and daily amount give the run-out date | C | none seen | rule AR-24 |
| ST-11 | Stock transfer between branches | A | none seen | |
| ST-12 | Schedule H or controlled drug register | L | none seen | check Indian rules for vets first |
| ST-13 | Online shop orders from the parent app, pickup or delivery | L | STL (online supplies) | |

### 3.9 Automations (AU)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| AU-01 | Rules list: on or off, last run, runs today, failures | C | none seen with a run log | own route /automations |
| AU-02 | Rule editor: trigger, conditions, channel, timing, quiet hours, limits | C | none seen | |
| AU-03 | Channels: WhatsApp (official API), SMS, email, in-app push | C | PDK (email, SMS, push), VPM (WhatsApp) | |
| AU-04 | AI call as a channel (with Wagly Voice) | A | none seen | never for promotion |
| AU-05 | Run log per rule and per pet: sent, delivered, read, replied, failed, cost | C | none seen | |
| AU-06 | 34 starter rules (§4) ready to switch on | C | EZV, PDK, PFY, PAL, VPM (reminders) | |
| AU-07 | Templates in English and Malayalam, with pet name and parent name | C | none seen in Malayalam | |
| AU-08 | Guards: consent, quiet hours, max messages a week, stop on reply or booking, deceased flag | C | none seen | |
| AU-09 | Test mode and preview on a sample pet | C | none seen | |
| AU-10 | Escalation: no reply leads to a follow-up or an AI call | C | none seen | |
| AU-11 | Describe a rule in a sentence; AI drafts it for a person to check | A | none seen | with Ask Wagly |
| AU-12 | Arabic templates | A | none seen | the priced Arabic extra (plan W9); tagged L until the review of 12 Oct 2026 |

### 3.10 Ask Wagly AI chat (AI), add-on

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| AI-01 | Chat screen that answers from the business's own data ("which dogs are due for rabies this month?") | A | none seen for pet business data | |
| AI-02 | Shows its working: the list or report it used, with links | A | none seen | |
| AI-03 | Actions after a confirm: create a follow-up list, draft a WhatsApp, book a slot | A | none seen | never sends on its own |
| AI-04 | History summary of a pet before a visit | A | PRV, DGT | |
| AI-05 | Reply drafts for parent messages | A | none seen | |
| AI-06 | Malayalam questions and answers | A | none seen | |
| AI-07 | Role limits: staff see only what their role allows | A | none seen | |
| AI-08 | Log of every question and action | A | none seen | |
| AI-09 | Never diagnoses, never suggests medicines or doses | A | n/a | a rule, counted as a feature of the add-on |

### 3.11 Wagly Voice AI receptionist (VO), add-on

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| VO-01 | Answers incoming calls: hours, prices, location, booking | A | MOE ("Marvin", per an agency blog only) | |
| VO-02 | Books, moves and cancels into the real calendar | A | none seen on a vendor page | |
| VO-03 | Says it is an AI at the start of every call | A | n/a | |
| VO-04 | Hands over to a person, or makes a follow-up when no one is free | A | none seen | |
| VO-05 | Reminder and confirmation calls from rules (vaccine due, pickup tomorrow, post-surgery check) | A | none seen | service calls only |
| VO-06 | Missed call callback | A | none seen | |
| VO-07 | Call summary and recording on the pet's timeline | A | PDK (call summaries, per a review) | |
| VO-08 | English and Malayalam; Arabic later | A | none seen | |
| VO-09 | Urgent words ("bleeding", "not breathing", "poisoned") go straight to a person | A | none seen | |
| VO-10 | Calling windows and consent checks from AU guards | A | none seen | |

### 3.12 Pet parent app (APP)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| APP-01 | English and Malayalam, switchable | C | none seen in Malayalam | |
| APP-02 | Login by phone OTP | C | general | |
| APP-03 | My pets: profile, weight chart, allergies, microchip | C | DGT, PDK | |
| APP-04 | Vaccine and deworming timeline with certificates to download | C | PFY | |
| APP-05 | Book vet, groom, boarding, daycare | C | PDK, MOE, GNG, DGT | |
| APP-06 | Prescriptions, visit summaries, lab PDFs | C | EZV (portal), DGT | |
| APP-07 | Bills, pay with UPI, see what is pending | C | GNG (pay invoices) | |
| APP-08 | Boarding report cards and grooming before and after photos | C | GNG, MOE | |
| APP-09 | Packages and memberships left | C | none seen | |
| APP-10 | Chat with the business | C | DGT, VSP (two-way messaging) | |
| APP-11 | Upload old vet records | C | GNG | |
| APP-12 | Push reminders | C | PDK | |
| APP-13 | Medicine refill request | A | PDK (refills) | |
| APP-14 | Shop: reorder the same food | L | STL | |
| APP-15 | Arabic | A | none seen | the priced Arabic extra (plan W9); tagged L until the review of 12 Oct 2026 |
| APP-16 | Works as a web app first; store apps later | C | n/a | ours: lower first cost |

### 3.13 Reports (RP)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| RP-01 | Revenue by service, vet, groomer, branch | C | VSP, EZV | |
| RP-02 | Pending to receive and ageing | C | none seen named | |
| RP-03 | Vaccines due, given and missed | C | none seen named | |
| RP-04 | Kennel occupancy by night | C | GNG | |
| RP-05 | Groomer commissions and output | C | none seen | |
| RP-06 | No-shows and cancellations | C | general | |
| RP-07 | New and returning parents and pets | C | general | |
| RP-08 | Stock value, expiry and slow movers | C | none seen named | |
| RP-09 | GST and VAT summaries for filing | C | none seen named | |
| RP-10 | Automation results: sent, replies, bookings made, cost | C | MOE (review workflow claim) | |
| RP-11 | Package and membership liability (paid, not yet used) | C | none seen | |
| RP-12 | Export to Excel and PDF | C | general | |
| RP-13 | Wagly Voice report: calls, booked, handed over | A | none seen | |
| RP-14 | Custom report builder | L | EZV (customisable reporting) | |

### 3.14 Branches (BR)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| BR-01 | Many branches, one parent and pet record | C | VBD (multi-location), EZV | |
| BR-02 | Prices, staff, kennels and stock per branch | C | none seen named | |
| BR-03 | Invoice number series per branch | C | general | |
| BR-04 | Tax registration per branch (GSTIN per state; Gulf TRN) | C | none seen | |
| BR-05 | Branch type: clinic, grooming, boarding, shop, or a mix | C | none seen | |
| BR-06 | Owner view across all branches | C | general | |
| BR-07 | Branches in two countries with their own currency and tax | A | none seen | India plus a Gulf branch |

### 3.15 Roles (RL)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| RL-01 | Owner: everything | C | general | |
| RL-02 | Front desk: calendar, parents, billing, POS, follow-ups; no P&L | C | general | |
| RL-03 | Vet: clinical, prescriptions, own calendar; no money totals | C | general | |
| RL-04 | Groomer: grooming board, photos, own commissions | C | none seen | |
| RL-05 | Boarding staff: kennel map, feeding and meds logs, report cards | C | none seen | |
| RL-06 | Accounts: money and reports | C | general | |
| RL-07 | Custom roles with tick-box permissions | C | EZV (role-based access) | |
| RL-08 | Audit log: who changed what and when | C | general | |
| RL-09 | Two-step login for owners | C | general | |
| RL-10 | Staff attendance and time clock | L | GNG (time clocks) | |

### 3.16 Settings (SG)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| SG-01 | Business profile, logo, letterhead | C | general | |
| SG-02 | Services and price lists | C | general | |
| SG-03 | Tax setup: GST rates and codes; VAT | C | general | |
| SG-04 | Vaccine and deworming schedules per species (set by the clinic's vets) | C | none seen named | |
| SG-05 | Message templates and languages | C | general | |
| SG-06 | Hours, holidays, weekends per branch | C | general | |
| SG-07 | Kennel and room setup | C | GNG (areas and lodgings) | |
| SG-08 | WhatsApp Business API number connection | C | none seen | |
| SG-09 | Data export and backups | C | general | |
| SG-10 | Data import from Excel or an old system | C | none seen | |
| SG-11 | Consent form templates | C | EZV | |
| SG-12 | Hosting region per country (India; UAE when needed) | A | none seen | |

### 3.17 Feature counts

| Module | Core | Add-on | Later | Total |
|---|---|---|---|---|
| Today (TD) | 8 | 2 | 1 | 11 |
| Calendar (CA) | 16 | 1 | 3 | 20 |
| Pets and parents (PP) | 18 | 0 | 3 | 21 |
| Clinical (CL) | 20 | 2 | 2 | 24 |
| Grooming (GR) | 10 | 1 | 2 | 13 |
| Boarding and daycare (BD) | 14 | 1 | 2 | 17 |
| Money (MN) | 17 | 3 | 3 | 23 |
| Stock and POS (ST) | 9 | 2 | 2 | 13 |
| Automations (AU) | 9 | 2 | 1 | 12 |
| Ask Wagly (AI) | 0 | 9 | 0 | 9 |
| Wagly Voice (VO) | 0 | 10 | 0 | 10 |
| Pet parent app (APP) | 13 | 1 | 2 | 16 |
| Reports (RP) | 12 | 1 | 1 | 14 |
| Branches (BR) | 6 | 1 | 0 | 7 |
| Roles (RL) | 9 | 0 | 1 | 10 |
| Settings (SG) | 11 | 1 | 0 | 12 |
| **Total** | **172** | **37** | **23** | **232** |

---

## 4. Starter automation rules

Each rule can be edited or switched off. Every rule obeys the guards in AU-08: channel consent, quiet hours (no messages 21:00 to 08:00 local time by default), a weekly limit per parent, stop on reply, booking or payment, and the deceased flag. **An AI call is only used for service reminders about the pet's own care, booking or bill, never for promotion.** Birthdays, offers and win-back go by message only. WhatsApp category is our guess; Meta decides each template's category when it reviews it.

| ID | Rule | Trigger | Condition | Channel | Timing | WhatsApp category |
|---|---|---|---|---|---|---|
| AR-01 | Booking confirmation | booking made | any service | WhatsApp, else SMS | at once | utility |
| AR-02 | Please confirm | before a booking | not yet confirmed | WhatsApp with Confirm and Change buttons; no reply: AI call (if on) or follow-up | 24 hours before | utility |
| AR-03 | Day-of reminder | before a booking | confirmed | WhatsApp | 3 hours before | utility |
| AR-04 | No-show | booking time passed | not arrived after 30 minutes | WhatsApp with booking link; next day follow-up | 30 minutes after start | utility |
| AR-05 | Next visit date set by vet | vet sets a review date | not booked | WhatsApp with slots; AI call if no booking | 3 days before the date | utility |
| AR-06 | Vaccine due | vaccine due date | pet alive, not booked | WhatsApp; then AI call; then follow-up | 7 days before; call on the due date; follow-up 7 days after | utility |
| AR-07 | Freed slot | a booking cancelled | waitlist has pets | WhatsApp to waitlist in order | at once | utility |
| AR-08 | Vaccine overdue | due date passed | not given | WhatsApp; follow-up for front desk | 14 and 30 days after | utility |
| AR-09 | Deworming due | deworming due date | not booked | WhatsApp | 3 days before | utility |
| AR-10 | Tick and flea dose due | last dose plus product interval | product sold or given | WhatsApp | on the due date | utility |
| AR-11 | Grooming every 6 weeks | last groom date | no groom booked; interval per pet, 6 weeks default | WhatsApp with slots | 6 weeks after the last groom | utility or marketing (Meta decides) |
| AR-12 | Groom ready for pickup | kanban card moved to "ready" | | WhatsApp with the after photo | at once | utility |
| AR-13 | Before and after photos | groom closed | photos attached | WhatsApp | at once | utility |
| AR-14 | Boarding check-in reminder | before a stay | booked | WhatsApp: vaccine card, food, meds, belongings list | 2 days before | utility |
| AR-15 | Vaccines not valid for stay | boarding booked | core vaccine expires before check-out | WhatsApp to parent; alert front desk | at booking and 3 days before | utility |
| AR-16 | Daily report card | 18:00 each day of a stay | report card filled | WhatsApp with photos | 18:00 | utility |
| AR-17 | Boarding pickup tomorrow | day before check-out | | WhatsApp with time, balance and pay link | 18:00 the day before | utility |
| AR-18 | Medicine missed in boarding | dose marked missed or not marked | 30 minutes after the time | alert boarding staff and owner (internal) | 30 minutes after | internal |
| AR-19 | Post-surgery check-in | surgery closed | | WhatsApp "Reply 1 if fine, 2 if worried"; a 2 or no reply: AI call (if on), then urgent follow-up for the vet | next day 10:00; call at 14:00 | utility |
| AR-20 | Stitch removal | surgery date | stitches noted | WhatsApp to book | 10 days after (set by the vet) | utility |
| AR-21 | Medicine course ending | prescription end date | repeat allowed by vet | WhatsApp: book a review or ask for a refill | 2 days before end | utility |
| AR-22 | Lab results ready | result uploaded and signed by vet | vet ticked "share" | WhatsApp to call the clinic or view in app | at once | utility |
| AR-23 | After-visit summary | visit closed | | WhatsApp: summary, prescription PDF, next date | at once | utility |
| AR-24 | Food reorder | food run-out date (bag size and daily amount) | bought at the shop | WhatsApp with "reorder" button | 5 days before run-out | utility or marketing (Meta decides) |
| AR-25 | Balance due | invoice with a balance | balance above zero | WhatsApp with UPI link; AI call; follow-up to accounts | 3 days after; call on day 10; follow-up day 20 | utility |
| AR-26 | Package nearly used | package uses left | 1 left | WhatsApp | after the second last use | utility |
| AR-27 | Membership renewal | membership end date | | WhatsApp with pay link | 14 and 3 days before | utility |
| AR-28 | Receipt | payment received | | WhatsApp or email | at once | utility |
| AR-29 | Feedback and review | visit, groom or stay closed | to every parent, not only happy ones | WhatsApp with Google review link | 2 hours after | utility |
| AR-30 | Pet birthday | date of birth | marketing consent | WhatsApp message only; never an AI call | on the day, 10:00 | marketing |
| AR-31 | Win-back | no visit in 12 months | marketing consent, pet alive | WhatsApp message only; never an AI call | once | marketing |
| AR-32 | Missed call | a call went unanswered | in hours | AI callback (if on), else follow-up "call back" | within 10 minutes | none (a call) |
| AR-33 | Low stock and expiring batches | stock below reorder level; batch 60 and 30 days from expiry | | draft purchase order; notify purchase person (internal) | at once; 60 and 30 days | internal |
| AR-34 | Owner's daily summary | each day | | WhatsApp to owner: collected, pending, tomorrow, kennels full, open follow-ups | 21:00 | utility, to staff |

**Note on Indian call rules.** Our dental features file (`docs/research/dental-2026-10-11/features.md`, §7, read 11 Oct 2026) reads TRAI's 18 Sep 2026 amendment as treating reminders about a service the customer booked as a "Service Call", while offers are promotional, and any AI-made call as an "A2P call" that must be declared to the telecom provider. We did not re-read TRAI for this file. That is why AR-30 and AR-31 never use an AI call, and why AI calls in Wagly are limited to the pet's own care, booking or bill.

---

## 5. Gaps in the market Wagly can fill

1. **One system for clinic, grooming, boarding and shop.** The vet products we read focus on the clinic (Digitail shows a boarding calendar only in a higher tier and nothing on grooming). The grooming and boarding products have no clinical record. Kerala and Gulf pet businesses often run a clinic with a grooming room and a shop counter, as Supertails+ clinics do in Bengaluru. Wagly joins them on one pet profile and one bill.
2. **UPI first.** No global product we read mentions UPI. Wagly prints a UPI QR on every bill and sends UPI pay links on WhatsApp.
3. **GST and VAT done right.** GST tax invoices for India (PetAladdin and PetBoard mention GST; the global tools we read do not). VAT invoices for the Gulf as a country pack, with e-invoicing later.
4. **Dinars to three decimals.** Kuwaiti, Bahraini and Omani dinars use three decimal places (fils or baisa). None of the products we read mentions this. Wagly handles it per branch. (This is the ISO 4217 standard; we did not re-read it today.)
5. **WhatsApp as the main channel.** The global tools lead with SMS, email, push or postcard. An Indian guide says VETport and Provet Cloud lack native WhatsApp. Wagly uses the official WhatsApp Business API for every rule, with SMS as backup.
6. **Malayalam.** We found no pet software with a Malayalam interface or templates, including VetQure in Thiruvananthapuram (not confirmed either way). Wagly ships the parent app, templates and discharge notes in English and Malayalam.
7. **Arabic later.** VetlinkPRO is the only business tool we found claiming Arabic, and listings disagree. Arabic is "later" in Wagly, built on the same language layer.
8. **Readable automations with a run log.** The tools we read describe reminders, not rules a business owner can read and audit.
9. **A follow-ups widget for people and the AI together.** Not seen as one place anywhere.
10. **An AI receptionist that respects the rules.** The only pet AI receptionist we saw named (MoeGo's, per an agency blog) is US-focused. Wagly Voice says it is an AI, keeps to service calls, and hands over to a person.
11. **Gulf business software, not just apps.** The UAE options we found (The Petshop Super App, BookMyPet, PetRepublic) are consumer booking apps. The salons and clinics behind them still need their own system.
12. **Price fit.** Global tools list USD 95 to 300 a month per facility or per vet. Indian tools list ₹199 to ₹4,500 a month but are thin. Wagly is a build for a client, priced by the pricing stage, not a per-seat subscription.

---

## 6. What we could not verify

- Every vendor's own page: direct fetches failed (§1). All product notes rest on search result text.
- Exact prices: listings disagree for Vetspire, Digitail, Shepherd, Gingr and MoeGo.
- MoeGo's AI receptionist "Marvin": seen only in an agency blog.
- Whether DaySmart Pet has report cards, and whether any product has groomer commissions.
- Whether Provet Cloud has a pet parent app.
- Malayalam support in VetQure or VetPMS.
- GST rates for vet services, grooming and boarding: for the client's CA to confirm.
- Indian rules on controlled drug registers for vet clinics (ST-12).

---

## 7. Sources (all read 11 Oct 2026, as search result text unless stated)

**Direct fetch attempts (failed, 11 Oct 2026):** https://www.ezyvet.com/features ; https://www.provet.cloud/ ; https://vetspire.com/ ; https://digitail.com/ ; https://www.shepherd.vet/ ; https://www.petdesk.com/ (WebFetch: "getaddrinfo ENOTFOUND"; curl to www.ezyvet.com: proxy 403).

**ezyVet:** https://software.idexx.com/products (read 11 Oct 2026) ; https://ezyvet.com/veterinary-practice-management-software (read 11 Oct 2026) ; https://www.ezyvet.com/uk (read 11 Oct 2026) ; https://getapp.com.au/software/103877/ezyvet (read 11 Oct 2026) ; https://www.softwareadvice.com.au/software/133723/ezyvet (read 11 Oct 2026) ; https://docs.ezyvet.com/browse-documentation/vet-radar/patient-whiteboard/patients/make-a-hospital-sheet (read 11 Oct 2026) ; https://docs.ezyvet.com/browse-documentation/vet-radar/patient-whiteboard/patient-sheets (read 11 Oct 2026) ; https://docs.ezyvet.com/browse-documentation/ezyvet/appointments/send-appointment-messages-forms-and-reminders/set-the-templates-that-ezyvet-automatically-uses-for-consent-forms (read 11 Oct 2026)

**Provet Cloud:** https://provet.com/product/features (read 11 Oct 2026) ; https://www.provet.cloud/blog/introducing-provet-clouds-ai-tools (read 11 Oct 2026) ; https://www.getapp.co.uk/software/104737/provet-cloud (read 11 Oct 2026)

**Vetspire:** https://capterra.com/p/187469/Vetspire/ (read 11 Oct 2026) ; https://us.fitgap.com/products/059552/vetspire (read 11 Oct 2026) ; https://www.goodfirms.co/software/vetspire (read 11 Oct 2026)

**Digitail:** https://digitail.com/?p=1520 (read 11 Oct 2026) ; https://www.getapp.com/all-software/a/digitail/ (read 11 Oct 2026) ; https://www.softwareadvice.com/veterinary/digitail-profile/ (read 11 Oct 2026) ; https://costbench.com/software/veterinary-software/digitail/ (read 11 Oct 2026) ; https://digitail.io/features (read 11 Oct 2026) ; https://digitail.com/blog/meeting-pet-parent-demands-in-2025-key-trends-for-clinics/ (read 11 Oct 2026)

**Shepherd:** https://www.softwareadvice.com/veterinary/shepherd-profile (read 11 Oct 2026) ; https://www.capterra.com/p/172485/Shepherd-App/ (read 11 Oct 2026) ; https://costbench.com/software/veterinary-software/shepherd/ (read 11 Oct 2026) ; https://www.g2.com/products/shepherd-veterinary-software/pricing (read 11 Oct 2026)

**PetDesk:** https://petdesk.com/llms.txt (read 11 Oct 2026) ; https://petdesk.com/?p=264696 (read 11 Oct 2026) ; https://www.puppilot.co/phone-systems/petdesk (read 11 Oct 2026) ; https://www.getapp.com/all-software/a/petdesk/ (read 11 Oct 2026)

**Gingr:** https://www.gingrapp.com/gingr-faqs (read 11 Oct 2026) ; https://www.gingrapp.com/kennel-software (read 11 Oct 2026) ; https://www.gingrapp.com/case-study-master (read 11 Oct 2026) ; https://www.gingrapp.com/blog/webinar-recap-highlights-from-holiday-efficiency-with-gingr-areas-lodgings-transfers (read 11 Oct 2026) ; https://www.gingrapp.com/blog/webinar-recap-highlights-from-mastering-record-keeping-in-gingr (read 11 Oct 2026) ; https://www.gingrapp.com/gingr-versus-runloyal (read 11 Oct 2026) ; https://us.fitgap.com/products/024153/gingr (read 11 Oct 2026) ; https://www.trustradius.com/products/gingr/pricing (read 11 Oct 2026) ; https://toolradar.com/tools/gingr/pricing (read 11 Oct 2026)

**MoeGo:** https://www.moego.pet/customer-experience (read 11 Oct 2026) ; https://www.getapp.com/industries-software/a/moego (read 11 Oct 2026) ; https://capterra.com/p/165732/MoeGo/ (read 11 Oct 2026) ; https://www.rapidevelopers.com/md/ai-implementation/ai-solution-for-pet-grooming-salon (read 11 Oct 2026; an agency with its own interest) ; https://sagnikbhattacharya.com/blog/pet-grooming-software-ai-compared (read 11 Oct 2026)

**DaySmart Pet:** https://capterra.com/p/93413/DaySmart-Pet/ (read 11 Oct 2026) ; https://us.fitgap.com/products/daysmart-pet (read 11 Oct 2026) ; https://www.daysmart.com/pet/dog-boarding-software/ (read 11 Oct 2026) ; https://www.daysmart.com/pet/?p=2047 (read 11 Oct 2026)

**India:** https://vetport.com/VETport-Launched-in-India (read 11 Oct 2026) ; https://www.capterra.in/software/92897/vetport (read 11 Oct 2026) ; https://www.capterra.in/software/1017580/ophr (read 11 Oct 2026) ; https://alternativeto.net/software/petofy-ophr/about (read 11 Oct 2026) ; https://www.getapp.com/veterinary-software/a/ophr (read 11 Oct 2026) ; https://codingclave.com/guides/best-veterinary-clinic-software-india-2026 (read 11 Oct 2026; a developer's own guide, used only for which products exist and listed prices) ; https://vetpms.com/vetpms-demo.php (read 11 Oct 2026) ; https://www.g2.com/sellers/sata-ventures (PetAladdin, read 11 Oct 2026) ; https://www.capterra.com/p/10042328/petboard/ (read 11 Oct 2026) ; https://www.capterra.in/software/1097074/petboard (read 11 Oct 2026) ; https://jobs.weekday.works/founding-partner-sales-at-petboard-wkdyo68rg6 (read 11 Oct 2026) ; https://prospeo.io/c/vetqure-revenue (VetQure, read 11 Oct 2026) ; https://www.capterra.in/software/1078163/Petsoft (read 11 Oct 2026; Petsoft is a boarding tool, not an Indian clinic product) ; https://www.capterra.ca/software/1077389/Pemilyy (read 11 Oct 2026) ; https://www.capterra.in/software/1075781/Happy-Grooming (read 11 Oct 2026) ; https://invoay.com/ad-pet-shop/ (read 11 Oct 2026) ; https://www.capterra.com/p/180482/VETbuddy/ (read 11 Oct 2026) ; https://trustradius.com/products/vetbuddy (read 11 Oct 2026)

**Supertails:** https://yourstory.com/2025/02/pet-care-startup-supertails-offline-space-first-clinic-bengaluru (read 11 Oct 2026) ; https://www.businesstoday.in/amp/technology/story/supertails-raises-30-million-in-funding-led-by-venturi-partners-515355-2026-02-10 (read 11 Oct 2026) ; https://supertails.com/pages/supertails-clinic-locations (read 11 Oct 2026)

**Gulf:** https://zoftwarehub.com/en-ae/products/vetlinkpro/overview (read 11 Oct 2026) ; https://www.capterra.ae/software/1079235/vetPMS (read 11 Oct 2026) ; https://tbreak.com/petshop-super-app-uae-pet-care (read 11 Oct 2026) ; https://www.24-7pressrelease.com/press-release/498501/revolutionizing-pet-care-with-bookmypet-the-revolutionary-platform-changing-the-way-we-care-for-our-furry-friends (read 11 Oct 2026) ; https://mena.entrepreneur.com/starting-a-business/with-his-abu-dhabi-based-venture-petrepublic-mohamed/472898 (read 11 Oct 2026) ; https://apps.apple.com/app/id6449693002 (PetBae, read 11 Oct 2026) ; https://apps.apple.com/app/id6462990002 (Pet Watch, read 11 Oct 2026) ; https://www.capterra.com.au/software/1076570/Happy-Boarding (read 11 Oct 2026)

**In the repo:** `docs/research/dental-2026-10-11/features.md` (structure model; §7 TRAI reading), read 11 Oct 2026.
