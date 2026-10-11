# [Product] feature map: every area of a dental clinic system (features stage, 11 Oct 2026)

**What this is.** The features stage of the dental software proposal plan (the founder's brief of 11 Oct 2026 and his addition a few minutes later). It maps every area of dental practice software into one module tree, tags each feature, notes which products we saw offering it, and specifies the AI layer he added: the AI assistant screen, the voice AI receptionist, the Automations route and the follow-up widget. "[Product]" stands for the product name, which another stage chooses.

**How it was made.** Researched 11 Oct 2026, about 02:05 to 02:30 IST; written and checked 02:30 to 02:45 IST. WebSearch, WebFetch and curl only, one request at a time per host; no browser automation; no mailto, tel, sms or WhatsApp links opened. Reused, not re-researched: the AI agents facts and proof files in `/Users/althameem/Marketlube website/docs/research/ai-agents-2026-10-09/` (`facts.md`, read 9 Oct 2026 by that stage; `proof.md`) and TRAI's saved regulation text from that stage. Downloads and extracted text for this file are in `features-work/` (DHA PDFs and their text, the Saudi CST page). Nothing in the repo, the live site or any account was changed. Planning only.

**House rules applied throughout.** No invented clients, figures, testimonials or certifications. This product does not exist yet: every page calls it a system we build for a clinic, with a ready design and scope, never a product with users. Sample screens and the tour carry "Sample data". No medical or diagnostic claims. Plain English, no em dashes, no "best", "top" or "#1". "Growth partner", never "studio".

---

## 0. The short version

1. **All areas are covered:** 31 modules and 277 features, from the chair calendar to sterilisation logs (§4, §5). Tags: 152 must-have, 73 strong differentiators, 50 later, and two standing rules (no AI reading of X-rays; no diagnosis), counted from the tables in §5; some tags change by country (NABIDH is a must-have only in Dubai). 30 rows carry the founder's brief [F] and 12 his addition [F+]; all of them are must-haves.
2. **Everything the founder asked for is a must-have** and carries [F] or [F+] (§3). His money view (invoices raised, payments received, advances, part payments, and what is still to be received) is one ledger, not four screens (BL-03 to BL-05, AC-03, TP-05).
3. **The AI layer (his addition), specified in §6:** an AI assistant screen that answers from the clinic's own data and acts only after a confirmation; a voice AI receptionist that answers and makes calls, says it is an AI, and hands over to a person; an Automations route where every task is a readable rule with a run log; and a follow-up widget on the dashboard. Eight more realistic AI features sit beside them (voice-to-note drafts, a WhatsApp booking assistant, smart recall lists and others). **The AI never diagnoses**, reads X-rays or suggests treatment or medicines (§6.6).
4. **What sets it apart from the tools a Kerala or Gulf clinic already sees** (Practo Ray, Clinicia, BestoSys, Clinicea): one money ledger; automations you can read and audit; one follow-up queue for people and the AI; an assistant that shows its working; and dental depth their public pages seldom describe: perio charts, implant records by lot and sterilisation logs.
5. **Rules for reminder and follow-up calls differ by country (§7).** In India, reminders about a visit the patient booked fit TRAI's "Service Call", which needs no explicit consent (our reading of the 18 Sep 2026 text); offers and win-back calls are promotional (140xx numbers, consent, DND); and any AI-made call is an "A2P call" that must be declared to the telecom provider before use (from mid-November 2026 at the earliest). In the UAE, marketing calls run 9 am to 6 pm on company numbers, ask before marketing, and announce recording. Qatar requires prior consent for electronic marketing and special handling of health data.
6. **Dubai changes the scope.** DHA's licensing manual asks a clinic for "evidence of the installation of Electronic Medical Record (EMR) system that complies with the NABIDH Minimum Data Set, connectivity requirements, and other NABIDH standards" and a "Copy of approval email for tested connectivity with NABIDH" (DHA, 20 Nov 2024, primary). A Dubai clinic cannot run on a system without NABIDH: it is a must-have for any Dubai deal, quoted as a country pack (§8).
7. **UAE health data stays in the UAE.** Federal Law No. 2 of 2019, Article 13 bars storing or processing health data from UAE services outside the country unless an exception applies (law-firm summaries; the law's text was not read). This touches hosting, call recordings and every AI model call for a UAE clinic (§8, §12).
8. **Proof stays narrow (§6.7).** We may cite Xale's assistant and telecaller in xale.in's words, and the Skymark receptionist only in one exact sentence. There is no clinic, no Arabic voice build and no Gulf AI build on file; automation-started outgoing calls have no proof (Xale's telecaller is a call a person starts).
9. **Sample screens:** 14 proposed (§10), styled from the six reference designs. Ref-2's "AI Diagnosis" phone screens are the one thing we must not copy; the AI assistant and the prescription card take their place.
10. **Base build versus add-ons** is the pricing stage's call (§11). The must-have list is larger than a typical ₹1,00,000 build, so the starting price needs a defined starter scope (open question Q1).

---

## 1. How to read this file

| Mark | Meaning |
|---|---|
| **M** | Must-have: the clinic cannot run without it, or the founder asked for it. In the core build. |
| **D** | Strong differentiator: what makes [Product] stand out against the tools clinics already see. Shown in the proposal and tour; built in phase 1 or 2. |
| **L** | Later: phase 2 or 3, a country pack, or on request. |
| **[F]** | In the founder's brief (11 Oct 2026). |
| **[F+]** | In the founder's addition (11 Oct 2026): the AI screen, the AI receptionist, the Automations route, the follow-up widget. |
| **Seen at** | Products where we saw the feature. A plain code means the vendor's own page or documentation, read 11 Oct 2026. A code with * means a review site, a third-party listing or search-result text only. "None seen" means not on the pages we read, which is not proof that no product has it. Core features every product has (a calendar, patient records, invoices) are marked on the vendors where we saw them, not checked one by one. |
| **[primary]**, **[secondary]**, **[ours]** | A regulator's or vendor's own text; news, law firm or reseller; our reading or arithmetic. |

---

## 2. Products studied

| Code | Product | Maker, market | What we read (11 Oct 2026 unless stated) |
|---|---|---|---|
| DXA | Dentrix Ascend | Henry Schein One, US, cloud | dentrixascend.com/ai (AI features page); search results for the 30 Apr 2026 "Next Generation Clinical Workflow Built with AWS" release; Distribution Strategy, 3 Mar 2026 |
| DTX | Dentrix (desktop) | Henry Schein One, US | listings only (Dental Compare; search summaries) |
| DLY | Dentally | Henry Schein One, UK, Ireland, Australia, cloud | dentally.com/en-gb features page; dentally.com/en-au home; the charting article (insights hub, screenshots from mid-2025); the patient journey page (en-ie); search results on Portal payments |
| CRV | Curve Dental (Curve Hero) | Curve Dental, US and Canada, cloud | curvedental.com/feature-overview; curvedental.com/flo-ai (now the Curve+ AI Suite page); search results on Curve Care+ (launched 14 Jul 2026) |
| ODL | Open Dental | Open Dental Software, US, open source, desktop and cloud | opendental.com/site/features.html; the Online Manual index, version 243, read in two parts through WebFetch |
| CSD | Carestream Dental: Sensei Cloud, CS R4+, WinOMS | Carestream Dental | search-result text only (gosensei.com, Dental Products Report, the WinOMS help page title) |
| CSK | CareStack | CareStack, US | carestack.com implant tracker page and its menu |
| PRY | Ray by Practo | Practo, India | practo.com/ray; Capterra, FitGap and Codingclave listings* |
| CLN | Clinicia | Clinicia Technologies, India | clinicia.com home; App Store listing text* |
| DNT | Dentee | Dentee, Mumbai | dentee.com (reads as a dentist directory and booking site; "Dentee Manage" is named without a feature list); Capterra summary* |
| BST | BestoSys | BestoSys, Pune, with UAE clinics | bestosys.com/faq; search-result text on NABIDH, membership plans and growth tools* |
| CLA | Clinicea | Clinicea, Dubai | clinicea.com/nabidh-clinic-software-dubai; clinicea.com/clinic-management-software-dubai |
| ZVS | ClinicSoft with Zavis | UAE | zavis.ai/integrations/clinicsoft |
| Others* | Adrine, Smart Dental Desk, Medical365, Dentolize, Dentsoftware, MocDoc (India); Arini (US AI receptionist); Edesy (AI receptionist pages, Kerala and Arabic); MyClinics (listed for Kuwait, Qatar and Saudi Arabia, maker not identified) | various | Codingclave's guide (Ashish Sharma, 9 Jun 2026), vendor and directory search results; facts.md §5.1 for Edesy |

A note on the Indian and Gulf set: their public pages describe features in one line each, so many cells for them rest on listings (*). The US and UK products publish full manuals, so their cells are firmer. Neither tells us how well a feature works.

---

## 3. The founder's asks, mapped

| His words (11 Oct 2026) | Where it lives |
|---|---|
| "patient login portal to see their prescriptions, dental visits, bill, etc." | PP-01 to PP-05, PP-07 |
| "clinic management, patient portal" | the whole tree (§4); PP |
| "scheduled visits for the day, appointments, all these in calendar view" | DB-01, FD-01 to FD-09, FD-17 |
| "revenue, accounting module, with expenses" | AC-01, AC-02, AC-05, AC-06, RP-02 |
| "revenue pending based on invoices raised and payment received as advances and pending calculated to be received" | BL-04, BL-05, AC-03, TP-05, DB-02, RP-07 |
| "part payment collections" | BL-03, BL-06, BL-11 |
| "adding patients, Patient management system" | PT-01 to PT-21 |
| "set reminders on whatsapp, sms, email" | CM-01 to CM-03, AU-04 (rules AR-01 to AR-03, AR-13, AR-14) |
| "send next visit date automations, reminders etc." | AU-04 (AR-06 to AR-08), FD-12, PT-17 |
| "stocks for medicines, etc." | IN-01 to IN-12, RX-06 |
| "make sure all areas of dental software is covered ... Like all areas" | §4 and §5 (31 modules) |
| (addition) "ai feature screen too, for chatting and getting whatever they want" | AI-01, §6.1 |
| (addition) a voice AI receptionist that handles incoming and outgoing calls, schedules and confirms appointments and follows up on next visits | AI-02, AI-07, §6.2 |
| (addition) "dedicated automations route for all these tasks" | AU-01 to AU-08, §6.3 |
| (addition) "a followup widget in the dashboard too" | DB-03, FU-01 to FU-06, §6.4 |

---

## 4. The module tree (one screen)

```
[Product]
├── Dashboard (DB): today's visits, money cards, follow-up widget [F+], alerts, AI call card
├── Front desk (FD): calendar (day, week, month; chairs and dentists), booking, walk-ins and queue,
│                    check-in, confirmations, waitlist, unbooked treatment, recalls, online requests
├── Patients (PT): fast add, file number, medical alerts, family accounts, documents, photos,
│                  consents, one timeline, merge, tags, referrals, next-visit card, children
├── Clinical
│   ├── Dental chart (CH): FDI, Universal or Palmer; per tooth and surface; existing, planned, done
│   ├── Gums (PE): six-point perio chart, screening scores, exam comparison, voice perio (later)
│   ├── Notes (NT): templates, voice-to-note drafts, signing and addenda, codes where needed
│   ├── Treatment plans (TP): phases, sittings, options, estimates, advances, progress, acceptance
│   ├── Procedures (PC): catalogue, fees, materials, dentist share, multi-sitting work
│   ├── Prescriptions (RX): templates, allergy match, letterhead PDF, two languages, dispensing
│   ├── X-rays and images (IM): RVG or IOPA, OPG, CBCT files, photos, viewer, sharing; no AI reading
│   ├── Lab work (LB): orders, status, due dates, lab bills, "ready to fit" messages
│   ├── Braces and aligners (OR): ortho cases, tray tracking, package billing, progress photos
│   ├── Implants (IP): records by brand and lot, stages, lot search
│   └── Sterilisation (SZ): cycle log, weekly spore tests, batch-to-patient tracing, checklists
├── Money
│   ├── Billing (BL): invoices, part payments, advances, pending and ageing, plans, refunds,
│   │                 pay links, tax invoices, day close, memberships, company and insurance billing
│   └── Accounting (AC): revenue, expenses, cash and bank, P&L, dentist commissions and payouts
├── Stock (IN): medicines and consumables, batches and expiry, purchases, alerts, use per procedure
├── Communication (CM): WhatsApp (official API), SMS, email, one inbox, templates, opt-outs
├── Automations (AU) [F+]: rules, run log, templates, settings (its own route, /automations)
├── Follow-ups (FU) [F+]: one queue for people and the AI; the dashboard widget
├── AI (AI) [F+]: assistant screen, voice receptionist, WhatsApp booking assistant, voice-to-note,
│                 smart recall lists, rule drafting, call summaries, reply drafts, owner briefing
├── Patient portal (PP): visits, prescriptions, bills, payments, appointments, documents, forms
├── Online booking (OB): booking page, real slots, deposits, WhatsApp booking
├── Branches (MB): chairs, prices, stock and numbering per branch; one patient record
├── Staff (HR): records and licences, attendance, rosters, payroll (later)
├── Reports (RP): chair use, revenue by dentist and procedure, no-shows, recalls, acceptance, AI
├── Marketing (MK): leads, review requests to every patient, win-back, referrals
├── Security (SE): roles, audit trail, two-step login, backups, consent records, hosting, AI log
├── Settings (SG): clinic profile, fees, taxes, templates, hours, number series, languages
├── Country packs (CP): India (GST, ABDM), UAE (VAT, NABIDH, Malaffi, Riayati, eClaimLink,
│                       e-invoicing), Saudi (ZATCA, NPHIES), Kuwait (KNET), Qatar
└── Running it (DH): web app and PWA, hosting per country, migration, monitoring, backups
```

### 4.1 The patient's journey and the clinic's day, mapped

Dentally's patient journey page names the same stages (self-booking, digital forms, appointment management, automated SMS and email reminders, payments and deposits, recalls); the table adds the dental work in between.

| Stage | What happens | Modules |
|---|---|---|
| Enquiry | a call, WhatsApp or web form; the AI receptionist or the front desk answers | AI-02, AI-03, CM, MK-01 |
| Booking | slot by chair and dentist; new patient in seconds | FD, PT-01, OB |
| Before the visit | confirmation, reminder, forms, directions | AU (AR-01 to AR-03), PP-08 |
| Arrival | check-in, token, alerts read | FD-07, FD-08, PT-06 |
| In the chair | chart, gums, images, notes (voice drafts), prescription | CH, PE, IM, NT, RX |
| Plan and money | plan with phases, estimate, advance, acceptance | TP, BL-04 |
| The sittings | procedures, lab work, implants or aligners, sterilised instruments traced | PC, LB, IP, OR, SZ |
| Paying | invoice, part payments, pay link, receipt, pending | BL, AR-12 to AR-14 |
| After the visit | summary, care instructions, next-day check-in, feedback to every patient | AR-09 to AR-11, AR-19 |
| Coming back | next sitting, next visit date, recall | AR-06 to AR-08, FD-12, PT-17 |

**The clinic's day:** morning (dashboard, today's follow-ups, steriliser checks), chairs running (calendar, queue, chart, billing), afternoon (the AI receptionist and automations working the follow-up list), closing (day close, stock entries, lab status), 21:00 (the owner's summary, AR-27).

---

## 5. Feature tables, module by module

### 5.1 Dashboard (DB)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| DB-01 | Today at a glance: visits for today by chair and dentist, with arrived, in chair, done and no-show counts | M [F] | ODL (appointment statuses, waiting room); ref-3 "Visits for Today" | first screen for the owner and the front desk |
| DB-02 | Money cards: collected today, pending to receive, advances held, expenses today | M [F] | none seen as one set | the founder's money view, on the home screen |
| DB-03 | Today's follow-ups widget | M [F+] | none seen as one widget; ZVS (no-show recovery), ODL (separate lists) | specified in §6.4 |
| DB-04 | A home screen per role: owner, dentist ("my patients today"), front desk, accounts | M | none seen | permissions decide what each card shows |
| DB-05 | Mini calendar with upcoming appointments | M | refs 3 and 6 | |
| DB-06 | New and returning patients, today and this month | M | ref-3 ("New Patients", "Old Patients") | |
| DB-07 | Alerts strip: low stock, items expiring, lab cases due, spore test due, licences expiring | D | none seen as one strip | each alert opens its list |
| DB-08 | AI receptionist card: calls answered, booked and handed to a person today | D | ref-4 ("Inbound Calls" card) | only when the receptionist is switched on; extends [F+] |
| DB-09 | Branch switcher with "all branches" totals | M | ODL (Clinics), BST | for clinics with more than one branch |
| DB-10 | Owner's daily summary on WhatsApp at a set time | D | none seen | built on the automation engine (AR-27) |

### 5.2 Front desk: calendar and appointments (FD)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| FD-01 | Calendar in day, week and month views | M [F] | ODL, CRV, DLY, CLN, CLA, PRY* | |
| FD-02 | A column per chair and per dentist; colour by dentist, status or procedure | M | ODL (operatories, appointment types) | multi-chair, multi-dentist |
| FD-03 | Dentist hours, breaks, leave and blocked time; visiting consultants on their set days | M | ODL (blockouts) | |
| FD-04 | Appointment types with a default length and linked procedures | M | ODL (appointment types) | scaling 30 minutes, root canal sitting 45, and so on, set by the clinic |
| FD-05 | Book, drag to move, stretch to resize, cancel with a reason, mark no-show | M | ODL, CRV | |
| FD-06 | Book every sitting of a treatment plan in one go | D | PRY ("scheduling for the entire treatment duration"), DLY (plans "broken down into appointments"), ODL* (planned appointments) | |
| FD-07 | Walk-ins with a token number and a live queue | M | CLN ("manage queue & tokens"), ODL (waiting room), PRY* | common in Kerala clinics |
| FD-08 | Status flow: booked, confirmed, arrived, in chair, done, billed | M | ODL (confirmation status) | drives the dashboard counts |
| FD-09 | Confirmation list: tomorrow's visits not yet confirmed | M | ODL (Confirmation List, eConfirmations) | feeds the follow-up widget |
| FD-10 | Waitlist for earlier slots; freed slots offered automatically | D | ODL (ASAP List, Web Sched ASAP), DLY ("Smart short notice scheduling") | rule AR-05 |
| FD-11 | Unbooked treatment list: planned work with no booking | D | ODL (Unscheduled List), DLY (Outstanding Treatment report) | feeds follow-ups |
| FD-12 | Recall list: patients due for a check-up or cleaning | M [F] | ODL (Recall List), DLY (recalls, Recall Effectiveness report) | rule AR-08 |
| FD-13 | Clash warnings for chair, dentist and patient | M | none seen named | |
| FD-14 | New patient from the booking box with just a name and phone | M | general | |
| FD-15 | Notes and pre-visit instructions on the appointment | M | general | |
| FD-16 | Online and WhatsApp booking requests arrive as "requested", or confirm by rules | D | DLY, ODL (Web Sched), CLA (24/7 online booking), PRY* (booking from Practo.com) | OB, AI-03 |
| FD-17 | Day list per dentist, to print or share | M | general | |
| FD-18 | Working days, hours and holidays per branch | M | general | weekends differ between India and the Gulf |
| FD-19 | Recurring visits (monthly ortho reviews) | D | none seen named | |
| FD-20 | Rooms and machines as bookable resources (OPG, CBCT, surgery room) | L | none seen | |
| FD-21 | Video consultation slots | L | PRY*, MocDoc* | |

### 5.3 Patients (PT)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| PT-01 | Add a patient in seconds: name, phone, age or date of birth, gender; the rest later | M [F] | all | |
| PT-02 | File number (patient ID) per clinic, with a branch prefix | M | DHA guideline 5.17.4 (MRN search, merge and demerge) [primary] | |
| PT-03 | Address, email, emergency contact, preferred language, how they found the clinic | M | general | |
| PT-04 | Channel preferences and consent per channel (WhatsApp, SMS, email, calls, AI calls), with the date and source of each consent | M | none seen this granular | needed for the rules in §7 |
| PT-05 | Medical history form: allergies, diabetes, blood pressure, heart conditions, bleeding disorders and blood thinners, pregnancy, bone medicines (bisphosphonates) | M | ODL (medications, allergies, diseases), DLY (medical history updates in Portal), CLN (vitals) | the list is the clinic's to edit |
| PT-06 | Alert chips on every patient screen; a banner to read before treatment or prescribing | M | ref-2 (chips such as "Sulfa drugs", "Penicillin") | shows what was recorded; never a judgement |
| PT-07 | Family accounts: one phone, many patients; one person pays for the family | M | ODL (Family module) | common in India and the Gulf |
| PT-08 | Documents: ID, insurance card, old reports, referral letters | M | CRV (Files and Letters), ODL (documents) | |
| PT-09 | Clinical photos tagged by tooth, date, before or after | M | CRV, DLY (imaging) | |
| PT-10 | Consent forms signed on a tablet or phone, saved as a PDF with the time and signer | M | ODL (Consent Form, eClipboard), CLN (Digital Consent), CLA (e-consent), CRV (Smart Forms) | DHA's 2024 guideline recommends an e-consent module (5.12) |
| PT-11 | One timeline: visits, procedures, notes, prescriptions, bills, payments, messages, calls | M | ODL (Commlog) | ref-1's patient page |
| PT-12 | Duplicate check and merge | M | ODL (Merge Patients); DHA guideline 5.17.4 | |
| PT-13 | Tags and groups: VIP, ortho, implant, corporate, insured | M | general | |
| PT-14 | Referrals in and out, with letters | D | ODL (Referrals) | |
| PT-15 | Search by name, phone, file number, last visit or dentist | M | general | |
| PT-16 | Import from Excel or old software | M | PRY (data migration support) | |
| PT-17 | Next-visit card on the profile | M [F] | ref-1 ("Next visit") | |
| PT-18 | Balance and advance in the profile header | M [F] | none seen | |
| PT-19 | Children: guardian details and guardian consent | M | DPDP Act s. 9: verifiable parental consent under 18 [primary, facts §1.5] | |
| PT-20 | Pre-visit forms by link | D | ODL (Web Forms), DLY (Portal forms), CRV (Smart Forms) | |
| PT-21 | Insurance details (Gulf): insurer, card, member number, co-pay, approvals | L (M for insured Gulf clinics) | ZVS; ODL and CRV for US insurance | country pack |

### 5.4 Dental chart (CH)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| CH-01 | Odontogram for adults (32 teeth), children (20) and mixed teeth; FDI two-digit numbering by default, Universal or Palmer as a display choice | M | DLY (mixed dentition charting), ODL, CRV | FDI is ISO 3950:2016; the US uses Universal (§14) |
| CH-02 | Charting per tooth and per surface: mesial, occlusal or incisal, distal, buccal or labial, lingual or palatal | M | ODL, CRV, DLY, PRY*, CLN* | |
| CH-03 | Conditions and work: decay, fillings, crowns, bridges, implants, root canals, missing, fractures, mobility, impacted teeth | M | general | as the dentist records them |
| CH-04 | Three layers (existing, planned, done) and a slider to see the mouth over time | D | ODL* (tooth chart with a time slider), DLY (base chart and planned treatment) | |
| CH-05 | Tap a tooth to see its full history | M | general | |
| CH-06 | A palette of the clinic's common findings | M | general | |
| CH-07 | Charting by voice ("36 MO composite") | L | CRV (Charting+), DXA (voice workflow) | after voice notes prove out |

### 5.5 Gums: periodontal charting (PE)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| PE-01 | Six points per tooth: pocket depth, recession, attachment level (worked out), bleeding, pus, plaque, mobility, furcation | M | ODL, CRV, DXA, CSD* | |
| PE-02 | Two exams side by side | D | none seen named | |
| PE-03 | Screening score by sextant (BPE or CPI) | M | DLY (BPE and BEWE) | |
| PE-04 | Hands-free perio charting by voice | L | ODL (Voice Perio Charting), DXA (Voice Perio), CRV (Perio+) | numbers in English first; Malayalam and Arabic after tests |

### 5.6 Notes and records (NT)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| NT-01 | Visit notes: complaint, history, findings, the dentist's diagnosis in the dentist's words, work done, advice | M | all | the software records; it never decides |
| NT-02 | Note templates per procedure (root canal sitting, extraction, scaling, crown preparation) | M | ODL (auto notes), CRV (templated notes) | |
| NT-03 | Voice-to-note drafts: the dentist speaks, AI drafts the note into the template, the dentist edits and signs | D | DXA (Voice Notes), CRV (Notes+), DLY ("AI notes"), Adrine* | AI-04 |
| NT-04 | Signed notes lock; later changes become dated addenda | M | ODL (audit trail) | |
| NT-05 | Diagnosis and procedure codes where a country needs them (ICD-10, CPT, CDT, SNOMED CT) | L (M for UAE insurance) | DHA guideline 5.11 names CPT, ICD and SNOMED-CT [primary] | |
| NT-06 | Vitals for surgical cases (blood pressure, sugar) | L | CLN (vitals) | |
| NT-07 | Form builder for exam sheets | L | ODL (Sheets) | |

### 5.7 Treatment plans and estimates (TP)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| TP-01 | Plan from the chart: procedures by tooth, fees from the price list, discounts | M | ODL, CRV, DLY | |
| TP-02 | Phases (urgent, phase 1, phase 2) and sittings, in order | M | ODL* (prioritise, multiple plans) | |
| TP-03 | Options side by side (an implant or a bridge) | D | ODL* (multiple plans) | |
| TP-04 | Estimate as a PDF on WhatsApp; the patient accepts and signs | M | general | |
| TP-05 | Advance against a plan, and a plan ledger: planned, done, billed, paid, balance | M [F] | none seen as one ledger | the founder's money view, per plan |
| TP-06 | Progress: sittings done out of planned | D | Medical365* (multi-sitting treatment trackers); ref-6 gauge | |
| TP-07 | Acceptance tracking: shown, accepted, declined, to follow up | D | DLY (Outstanding Treatment report) | |
| TP-08 | Insurance pre-approval (Gulf) | L | ODL (Preauthorization) | country pack |

### 5.8 Procedures and price list (PC)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| PC-01 | Procedure list: code, fee per branch, time, materials used, dentist's share | M | general | feeds billing, stock and payouts |
| PC-02 | Completing a procedure bills it and updates the chart | M | general | |
| PC-03 | Multi-sitting procedures (root canal, crown, implant stages) | M | general | |
| PC-04 | Warranty periods for crowns and implants | L | none seen | |

### 5.9 Prescriptions (RX)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| RX-01 | Prescription: medicine, strength, form, dose pattern (1-0-1), before or after food, days, quantity, notes | M [F] | CLN, ODL, PRY* | |
| RX-02 | Medicine list with favourites and ready sets (after extraction, after root canal) | M | CLN ("Preloaded meds"), PRY* (about 1 lakh medicines) | the clinic owns the list |
| RX-03 | Warning when a medicine matches a recorded allergy group (the penicillin group, for example) | D | ODL (drug interaction checks through its e-prescribing partners) | a lookup of what was recorded, from a group list the clinic approves; never advice |
| RX-04 | Letterhead PDF with the dentist's registration number and signature; sent on WhatsApp; in the portal | M [F] | CLN (digital signature), CLA ("e-Signed Prescriptions in Arabic and English") | |
| RX-05 | Instructions in two languages (English with Malayalam or Arabic) | D | CLA | |
| RX-06 | Dispense from clinic stock: batch picked, stock reduced, billed | D | none seen | links RX to IN; extends the founder's "stocks for medicines" (IN-01) |
| RX-07 | National e-prescription links where they exist | L | none seen | country pack |

### 5.10 X-rays and images (IM)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| IM-01 | File X-rays (RVG or IOPA, OPG, ceph), CBCT files (DICOM) and photos by tooth and visit | M | CRV, DLY, ODL (sensor compatibility) | |
| IM-02 | Viewer: zoom, side by side, brightness and contrast, plain notes | M | general | |
| IM-03 | CBCT 3D viewing in the browser | L | none seen in Indian or Gulf products | first: store the file and open it in the scanner maker's viewer |
| IM-04 | Bridge to sensor and scanner software (watch a folder) | L | ODL (sensor bridges) | |
| IM-05 | Share images with a lab or specialist by a link that expires | D | none seen | |
| IM-06 | **Rule: no AI reading of X-rays or photos**: no findings, no decay flags, no scores | rule | DXA ("FDA-cleared Detect AI highlights potential caries"), DLY (Vision: "AI adds precise condition detection") do this; we do not | §6.6 |

### 5.11 Lab work (LB)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| LB-01 | Lab order: lab, work type (crown, bridge, denture, aligner, night guard), teeth, shade, material, due date, notes, scans and photos | M | ODL (Lab Case), CLN ("Dental Lab Module"), PRY* (lab orders), BST* | |
| LB-02 | Status: sent, in progress, received, try-in, remake, fitted; alerts on due dates | M | ODL | |
| LB-03 | Lab bills and cost per case; margin per case | D | none seen | |
| LB-04 | The lab updates status from a link | L | none seen | |
| LB-05 | "Work received" sends the patient a message to book the fitting | D | none seen | rule AR-16 |

### 5.12 Braces and aligners (OR)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| OR-01 | Ortho case: start date, appliance, planned months, monthly reviews, wire changes | D | ODL (Ortho Chart, Ortho Case), BST* (ortho case sheets) | |
| OR-02 | Aligner tracking: tray number, change dates, refinements, tray reminders | D | CSD* ("aligner tracking") | rule AR-17 |
| OR-03 | Ortho fee as a package with monthly instalments | D | ODL (Ortho Case billing) | |
| OR-04 | Progress photos at fixed angles over time | D | none seen | |

### 5.13 Implants (IP)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| IP-01 | Implant record: brand and system, size, lot and reference numbers, tooth, dates, bone graft, membrane, abutment, healing cap, crown date, surgeon | D | CSK (implant tracker: implant system, abutment, membrane, bone graft, lot and reference numbers, dates) | |
| IP-02 | Find every patient with a given brand or lot | D | CSK | for maker recalls and warranty questions |
| IP-03 | Stages with reminders: placement, healing, impression, crown | D | none seen | |
| IP-04 | Implant stock by lot, linked to the record | D | none seen | IN-11 |

### 5.14 Sterilisation and infection control (SZ)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| SZ-01 | Steriliser log per cycle: date, cycle number, load, time, temperature, pressure, operator, indicator results | D | none seen in the practice software pages we read | CDC: "Mechanical monitoring should be conducted for every sterilizer load" and "A chemical indicator should be used inside every package" [primary] |
| SZ-02 | Weekly spore test log with a reminder; steps after a failed test | D | none seen | CDC: a spore test "at least weekly" and "for every load with an implantable device" [primary] |
| SZ-03 | Pouch or cassette batch labels, linked to the patient's visit | D | DLY* (Australia: sterilisation codes allocated to appointments, search text only) | lets a clinic trace a failed cycle to patients |
| SZ-04 | Daily checklists: surfaces, waterlines, PPE | L | none seen | |
| SZ-05 | Biomedical waste log | L | none seen | |
| SZ-06 | Equipment service log (chairs, compressor, suction, X-ray) | L | none seen | |
| SZ-07 | Staff vaccination records (hepatitis B) | L | none seen | |

### 5.15 Billing and payments (BL)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| BL-01 | Invoice from completed procedures, plus medicines and products; discounts by permission | M [F] | all | |
| BL-02 | Estimate becomes an invoice | M | general | |
| BL-03 | Part payments on an invoice, in several modes (cash, card, UPI, bank transfer, KNET, cheque) | M [F] | general | |
| BL-04 | Advances: money taken before treatment, used on later invoices; advance balance per patient | M [F] | DLY* (deposits) | |
| BL-05 | Pending to receive: invoices raised minus payments received, per patient, dentist and branch; ageing (0 to 30, 31 to 60, 61 to 90, over 90 days) | M [F] | ODL (Aging) | |
| BL-06 | Payment plans with due dates and reminders | M | ODL (Payment Plans), CRV (Patient Billing) | rule AR-14 |
| BL-07 | Receipts by PDF and WhatsApp; Arabic and English with a QR code in the Gulf | M (D for the Gulf) | CLA ("QR coded Bills and Receipts in English and Arabic") | |
| BL-08 | Refunds and credit notes with a reason and approval | M | general | |
| BL-09 | Pay-by-link: UPI and cards in India; KNET in Kuwait; local gateways in the UAE and Qatar | D | PRY ("Patients pay online"), DLY (Portal payments), CRV (Curve Pay) | |
| BL-10 | Tax invoices per country: GST lines (exempt or taxable) in India; VAT in the UAE (5%), Saudi Arabia (15%), Oman (5%), Bahrain (10%); none in Qatar and Kuwait | M | none seen as multi-country | §8 |
| BL-11 | Day close: opening cash, collections by mode, handover, short or excess | M | ODL (Deposit Slip) | |
| BL-12 | Write-offs with approval | M | general | |
| BL-13 | Membership plans: yearly fee, included visits, discounts, renewals | D | CRV (Membership Plans), CLN (Membership Plans), BST* | |
| BL-14 | Company billing: an employer or a TPA pays; monthly statement | L | none seen | |
| BL-15 | Insurance claims (Gulf): claim from the invoice, co-pay split, submission, remittance, rejections | L | ZVS (e-claims); ODL and CRV for US claims | country pack |
| BL-16 | Patient statements | M | ODL (Statements) | |
| BL-17 | Price lists per branch and per group (standard, corporate, member) | M | general | |
| BL-18 | One currency per clinic, shown correctly (KWD with three decimals) | M | general | |

### 5.16 Accounting (AC)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| AC-01 | Revenue by day, week and month; by dentist, procedure and branch; billed and collected | M [F] | DLY (Monthly Accounts report), ODL (Production and Income reports) | |
| AC-02 | Expenses by category (rent, salaries, lab bills, materials, power, marketing), with vendor, bill photo and paid status | M [F] | CLN ("Inventory & Expense Management") | |
| AC-03 | Pending to receive and advances held, as the founder described them | M [F] | none seen as one view | |
| AC-04 | Payables: lab and supplier bills due | D | none seen | |
| AC-05 | Cash and bank: cash drawer, bank, UPI or gateway settlements, transfers, matching | M | ODL (Accounting, Deposit Slip) | |
| AC-06 | Profit and loss by month and branch | M [F] | none seen in Indian products' own pages | |
| AC-07 | Dentist commissions and payouts: a share per procedure or per dentist, on billed or collected amounts, after lab cost; payout statements | D | none seen on vendor pages (one secondary guide describes the idea) | visiting consultants are common in Kerala |
| AC-08 | Petty cash | M | general | |
| AC-09 | Export to Tally, Zoho Books or QuickBooks | L | none seen | |
| AC-10 | Tax summaries (GST or VAT collected) | M | general | |
| AC-11 | Days lock after close; edits need the owner | M | none seen | |
| AC-12 | Targets per branch and dentist | L | none seen | |

### 5.17 Stock (IN)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| IN-01 | Items: medicines and consumables, units and pack sizes | M [F] | CLN (inventory), ODL (Supply Inventory), DTX* (Inventory Manager) | |
| IN-02 | Batches and expiry dates; the batch expiring first is used first | M | none seen named | |
| IN-03 | Stock in, stock out (used in procedures, given to patients, internal use), adjustments with reasons | M | general | |
| IN-04 | Low-stock alerts and reorder levels | M | CLN* (low-stock alerts) | |
| IN-05 | Expiry alerts at 60 and 30 days | M | none seen | rule AR-24 |
| IN-06 | Purchase orders, goods received, supplier bills, vendors, price history | M | CLN ("supplier purchases") | |
| IN-07 | Materials used per procedure deducted automatically | D | DTX* ("automatically tracks consumed materials with every completed procedure") | |
| IN-08 | Stock per branch and transfers | L (M for branches) | none seen | |
| IN-09 | Scan barcodes or QR codes with a phone camera | D | none seen | |
| IN-10 | Sell medicines to patients with the right tax | M | general | |
| IN-11 | Implant stock by lot, linked to implant records | D | none seen | |
| IN-12 | Stock value; use per dentist and procedure | D | none seen | |

### 5.18 Communication (CM)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| CM-01 | WhatsApp on the official Business Platform: approved templates, two-way chat per branch, opt-in records | M [F] | CLN ("WhatsApp-Integrated Patient Communication"), BST (commercial WhatsApp on the clinic's number), ZVS, CLA | §7 for template categories |
| CM-02 | SMS with registered sender IDs and templates (DLT in India; sender ID registration in the Gulf) | M [F] | PRY ("Automated appointment SMSes"), CLA ("Local Dubai SMS gateways"), DLY (SMS credits) | |
| CM-03 | Email for bills, statements and reminders | M [F] | DLY ("automated SMS and email reminders") | |
| CM-04 | One inbox: WhatsApp, SMS replies, email and web chat in the patient's thread | D | ZVS (unified inbox), ODL (Integrated Texting) | |
| CM-05 | Template library with fields and languages (English, Malayalam, Arabic, Hindi) | M | general | |
| CM-06 | Opt-outs and "do not call" honoured by every channel, rule and AI | M | general | |
| CM-07 | Click to call from the record through the clinic's phone line; calls logged | D | none seen | |
| CM-08 | Call recordings kept with retention rules | L | none seen | |
| CM-09 | Broadcasts to opted-in groups, with the cost shown first | L | BST* (campaign management) | |
| CM-10 | Internal notes and mentions on a patient | L | none seen | |

### 5.19 Automations, on its own route /automations (AU)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| AU-01 | Rules list: on or off, last run, runs today, failures | M [F+] | none seen with a run log like this | §6.3 |
| AU-02 | Rule editor: trigger, conditions, action, channel, timing, quiet hours, limits | M [F+] | none seen | |
| AU-03 | Run log per rule and per patient: delivery, replies, failures, cost | M [F+] | none seen | the clinic can see what ran and why |
| AU-04 | Ready-made rules: confirmations, reminders, no-shows, next visit, recalls, aftercare checks, dues, lab ready, stock, spore tests | M [F] [F+] | ODL (eReminders, eConfirmations, Automated Thank-Yous), CRV (Connect+ automates "scheduling, reminders, recall, and reactivation"), DLY, PRY, BST ("repeat visit generator"), ZVS (no-show recovery) | 27 starter rules in §6.3 |
| AU-05 | Test mode and a preview on a sample patient | M | none seen | |
| AU-06 | An approval step before sensitive sends | D | none seen | |
| AU-07 | Escalation: no reply leads to an AI call or a follow-up | M [F+] | none seen | |
| AU-08 | Describe a rule in a sentence; AI drafts it for a person to check and save | D | the Xale parallel (AG-P8, §6.7) | AI-06 |

### 5.20 Follow-ups (FU)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| FU-01 | One follow-up queue for people and the AI: type, patient, owner, due, status | M [F+] | ODL (separate lists and Tasks) | §6.4 |
| FU-02 | Today's follow-ups widget on the dashboard (DB-03) | M [F+] | none seen | |
| FU-03 | One-tap actions: call, let the AI call, WhatsApp, book, send pay link, done, snooze, reassign | M [F+] | none seen | |
| FU-04 | Created by automations, the AI receptionist, staff and the system (unpaid bills, unbooked plans, recalls due) | M | none seen | |
| FU-05 | Outcome and next step recorded when closed | M | none seen | |
| FU-06 | Team view: by person and branch; overdue; done today | D | none seen | |

### 5.21 AI (AI)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| AI-01 | AI assistant screen: ask in plain words, answers from the clinic's own data, actions after a confirmation | M [F+] | DXA ("Ascend MCP": "Ask questions in plain language, run pre-built agents, or build your own"); none seen in the Indian or Gulf products read | §6.1 |
| AI-02 | Voice AI receptionist: answers and makes calls; books, confirms, reschedules, follows up, chases dues; says it is an AI; hands over to a person | M [F+] | ZVS ("AI receptionist answers chat and calls ... books into the diary after hours"), CRV ("AI call summaries powered by Mango Voice"), CSK (VoiceStack), Arini* | §6.2 |
| AI-03 | WhatsApp booking assistant on the official API, with hand-over to a person | D | Meta's own Business AI on WhatsApp can "book appointments" (Meta, 14 May 2026, facts §3.1) | our offer AG-P26 |
| AI-04 | Voice-to-note drafts (NT-03) | D | DXA, CRV, DLY, Adrine* | the dentist signs |
| AI-05 | Smart recall and follow-up lists: who to contact first, with the reason shown | D | none seen | ranks by time overdue, past attendance, open treatment; never by health |
| AI-06 | Drafts automation rules from a sentence (AU-08) | D | Xale (AG-P8) | |
| AI-07 | Call summaries, outcomes and transcripts on the patient's timeline | M [F+] | CRV (AI call summaries) | part of AI-02 |
| AI-08 | Reply drafts and translation in the inbox (English, Malayalam, Arabic), sent only after a person approves | D | none seen | |
| AI-09 | Owner's briefing: yesterday's numbers and today's gaps, by text or voice | D | none seen | |
| AI-10 | Read a supplier bill or an insurance card photo into fields for a person to check | L | DXA* (Digital Forms reads cards from photos, Distribution Strategy) | |
| AI-11 | Draft replies to Google reviews for the owner to approve | L | DXA (Review Response AI) | |
| AI-12 | **Rule: never diagnosis, X-ray reading, treatment or medicine suggestions, dosing or symptom advice** | rule | | §6.6 |

### 5.22 Patient portal and app (PP)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| PP-01 | Login with a mobile number and a one-time code (SMS or WhatsApp); switch between family members | M [F] | none seen with family switching | |
| PP-02 | Appointments: upcoming and past; book, move or cancel within the clinic's rules | M [F] | DLY (Portal), ODL (Patient Portal), CLA | |
| PP-03 | Dental visits: what was done, and the next visit | M [F] | none seen as visit summaries | |
| PP-04 | Prescriptions, with PDFs | M [F] | PRY (patient health records sharing) | |
| PP-05 | Bills, receipts, balance and advances; pay online | M [F] | DLY (online payments), PRY | |
| PP-06 | Treatment plan and estimate; accept and sign | D | none seen | |
| PP-07 | Documents and the images the clinic chooses to share | M | PRY (records sharing) | |
| PP-08 | Forms: update medical history, sign consents before the visit | D | DLY, ODL (eClipboard, Web Forms), CRV | |
| PP-09 | Message the clinic (opens a WhatsApp chat) | D | none seen | |
| PP-10 | Aligner tray tracker and ortho progress | L | none seen | |
| PP-11 | Care instructions after treatment | D | none seen | |
| PP-12 | English, Malayalam and Arabic | L (D for the Gulf) | none seen | |
| PP-13 | Installs from the browser (PWA); store apps later | M (PWA), L (store apps) | the SafarDesk precedent | |

### 5.23 Online booking (OB)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| OB-01 | A booking page and a "Book" button for the clinic's website and Google profile | D | DLY, ODL (Web Sched), CLA | |
| OB-02 | Real free slots by treatment and dentist; optional deposit | D | DLY* (deposits) | |
| OB-03 | New patients verify by a one-time code | M | general | |
| OB-04 | Booking by WhatsApp (AI-03) | D | Meta Business AI (India) | |

### 5.24 Branches (MB)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| MB-01 | Branches with their own chairs, dentists, price lists, stock, number series and tax numbers | M (for multi-branch clinics) | ODL (Clinics), BST ("manage multiple clinic locations from a single account") | |
| MB-02 | One patient record across branches | M | general | |
| MB-03 | Reports per branch and combined | M | general | |
| MB-04 | Staff access per branch | M | general | |
| MB-05 | Stock transfers between branches | L | none seen | |

### 5.25 Staff, HR and payroll (HR)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| HR-01 | Staff records: role, registration or licence numbers and expiry dates, documents | M | none seen named | |
| HR-02 | Attendance by phone (clock in and out), leave | D | ODL (Time Clock) | |
| HR-03 | Duty roster and shifts | M | ODL (employee schedules) | |
| HR-04 | Payroll: salary, deductions, advances, payslips; commissions from AC-07 | L | Medicasimple* (payroll) | never claimed as past work (no published proof, per the SafarDesk content file) |
| HR-05 | Licence and registration expiry reminders (DHA licence, dental council registration) | D | none seen | rule AR-26 |
| HR-06 | Staff tasks | L | ODL (Tasks) | |
| HR-07 | Training records | L | none seen | |

### 5.26 Reports and analytics (RP)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| RP-01 | Daily summary | M | general | |
| RP-02 | Revenue by dentist, procedure and branch; billed and collected | M [F] | ODL, DLY, CRV, CLN | |
| RP-03 | Chair use: booked time against open time, per chair and day | M | none seen named | |
| RP-04 | No-shows and late cancellations: rate by dentist, weekday, and confirmed or not | M | none seen named | |
| RP-05 | Recall success: due against came | D | DLY (Recall Effectiveness report) | |
| RP-06 | Treatment acceptance | D | DLY (Outstanding Treatment report) | |
| RP-07 | Pending to receive and ageing; advances held | M [F] | ODL (Aging) | |
| RP-08 | New patients by source | D | none seen | |
| RP-09 | Patient mix by age group | M | ref-6 (demographics bars) | |
| RP-10 | Stock use and expiry losses | D | none seen | |
| RP-11 | Lab turnaround and remakes | D | none seen | |
| RP-12 | AI and automation report: calls answered, booked, handed over; messages sent, delivered, read; cost | D | none seen | |
| RP-13 | Export to Excel or PDF; scheduled reports to the owner | D | none seen | |

### 5.27 Marketing (MK)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| MK-01 | Leads from the website, Instagram, Google and WhatsApp, turned into patients | D | none seen | Xale CRM is the proof that we build lead handling |
| MK-02 | Campaigns to opted-in groups, with the cost shown first | L | BST* (campaign management) | |
| MK-03 | Review requests to every patient after a visit, never only the happy ones | D | DXA (Review Response AI) | Google bans "selectively solicit positive reviews from customers" [primary] |
| MK-04 | Refer-a-friend tracking | L | none seen | |
| MK-05 | Birthday wishes (opt-in, marketing template) | L | none seen | rule AR-20 |
| MK-06 | Win-back of patients not seen in 12 months | D | CRV (Connect+ "reactivation") | rule AR-21 |
| MK-07 | Source tracking (UTM links) | L | none seen | |

### 5.28 Security, privacy and audit (SE)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| SE-01 | Roles and permissions: owner, dentist, visiting consultant, front desk, accounts, assistant, lab coordinator, and the AI receptionist as a limited role | M | CLN ("Multi-User Role-Based Access"), ODL (User Groups), DLY ("User permissions") | |
| SE-02 | Audit trail: who opened or changed what and when (records, bills, discounts, deletions) | M | ODL (Audit Trail); DHA guideline 5.17.2 and 5.17.3 (audit trail; a view-only audit role) [primary] | |
| SE-03 | Two-step login, session timeouts, IP limits | M | PRY (two-factor, IP whitelisting), DLY ("IP restrictions"); DHA guideline 5.17.1 recommends MFA | |
| SE-04 | Encryption in transit and at rest; daily backups; restores tested | M | ODL (Encryption of Data at Rest, Backup Tool), PRY (automated backups) | |
| SE-05 | Consent records per patient and channel | M | none seen | §7 |
| SE-06 | Export: a patient's own record, and the clinic's whole data | M | DHA guideline 5.17.6 (clinical summary extract) | |
| SE-07 | Hosting in the right country (India; UAE health data in the UAE) | M | none seen stated | §8 |
| SE-08 | Emergency access with a reason ("break the glass") | L | DHA guideline 5.19 | |
| SE-09 | Retention and deletion rules per country | L | none seen | |
| SE-10 | Hide phone numbers from some roles | D | none seen | |
| SE-11 | AI log: every question, the records read, every action, who confirmed it | M | none seen | with AI-01 and AI-02 |

### 5.29 Settings (SG)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| SG-01 | Clinic profile, logo, letterhead, registration numbers | M | general | |
| SG-02 | Procedure fees, tax codes, currency | M | general | |
| SG-03 | Templates: notes, prescriptions, consents, messages, call scripts | M | general | |
| SG-04 | Hours, holidays, chairs | M | general | |
| SG-05 | Number series for bills, receipts and patients, per branch | M | general | |
| SG-06 | Languages, and right-to-left Arabic for staff screens | L | none seen | |

### 5.30 Country packs and integrations (CP)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| CP-01 | India: GST invoices; UPI and card gateway; DLT SMS; WhatsApp | M (India) | general | §8 |
| CP-02 | India: ABDM (ABHA linking, facility and professional registries) | L | PRY ("Unified Health Interface (UHI)" through ABDM) | voluntary |
| CP-03 | UAE: VAT invoices; e-invoicing for business invoices from 2027 | M (UAE) for VAT; L for e-invoicing | none seen | |
| CP-04 | Dubai: NABIDH connection, SSO and the minimum data set | M (Dubai clinics) | CLA ("NABIDH connected"), BST* (NABIDH integration), ZVS (ClinicSoft "built around DHA NABIDH") | DHA licensing needs it [primary] |
| CP-05 | Abu Dhabi: Malaffi; northern emirates: Riayati | L | ZVS (ClinicSoft names both) | |
| CP-06 | UAE claims: eClaimLink (Dubai), Shafafiya (Abu Dhabi) | L | ZVS (e-claims) | DHA's guideline names "eClaim" as a portal to connect [primary] |
| CP-07 | Saudi Arabia: ZATCA e-invoices; NPHIES claims | L | MocDoc* (NPHIES) | |
| CP-08 | Kuwait: KNET through a licensed gateway | D (Kuwait) | none seen | the SafarDesk facts list Tap Payments, MyFatoorah, UPayments, Hesabe |
| CP-09 | Qatar: local gateways; insurance | L | none seen | not researched in detail |
| CP-10 | Devices: sensors, intraoral scanner files (STL), CBCT (DICOM) | L | ODL (sensor bridges) | |
| CP-11 | Accounting exports; calendar sync for dentists | L | none seen | |
| CP-12 | An API, and an MCP server so staff can use [Product] from other AI apps with their own access | L | ODL (API, FHIR), DXA (Ascend MCP); Xale has an MCP server (AG-P12) | |

### 5.31 Running it: data, hosting, migration (DH)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| DH-01 | Web app for desktop and phone; installs from the browser | M | general | |
| DH-02 | Hosting region per country | M | none seen stated | India: Mumbai; UAE: inside the UAE (§8) |
| DH-03 | Migration from old software or Excel | M | PRY (data migration support) | |
| DH-04 | Offline mode (read, and queue changes) | L | Dentsoftware* (offline mode) | |
| DH-05 | Uptime checks and error alerts | M | general | |
| DH-06 | Daily backups of the data and of uploaded files (X-rays, PDFs) | M | ODL (Backup Tool), PRY | SafarDesk's note: some providers' backups leave out uploaded files |

---

## 6. The AI layer in detail (the founder's addition)

### 6.1 The AI assistant screen (AI-01), route /assistant

**What it is.** A chat screen where anyone on the team asks in plain words and gets an answer from the clinic's own records, and can ask it to do things, which it does only after they confirm. Also a side panel on every screen (a keyboard shortcut) and a mic button, like the Xale AI panel ("Ask about your data, build an automation, or learn how the CRM works", facts §0).

**Layout.** Left: the conversation, with suggested questions grouped as "Today", "Money", "Patients", "Stock" and "Learn [Product]". Right: the records the answer used, each one a link. Answers come as cards in the ref-4 and ref-5 style (a number, a short line, "see the records").

**What it answers (examples to show as chips; none are results):**

| Role | Example questions |
|---|---|
| Front desk | "Who hasn't confirmed for tomorrow?" · "Find a 45-minute slot with Dr. Meera next week after 5 pm" · "Who is due for a six-month check-up this week?" · "Who missed a recall last month?" |
| Dentist | "Show Ravi's last prescription" · "What was done on tooth 36, and when?" · "Which of my lab cases are late?" · "Which of my patients today have a penicillin allergy recorded?" |
| Owner | "How much did we collect today, and what's still to be received?" · "Revenue this month by dentist and by procedure" · "No-show rate by weekday this quarter" · "How much advance money are we holding?" |
| Accounts | "Unpaid balances over 30 days" · "UPI payments received today" · "Lab bills due this week" |
| Stock | "What runs out this week?" · "What expires in the next 60 days?" |
| Anyone | "How do I add a membership plan?" |

**What it can do, after a confirmation card that shows exactly what will change:** book, move or cancel an appointment; add a follow-up; send a WhatsApp message from an approved template; ask the AI receptionist to call one patient; draft an estimate or invoice for a person to issue; draft a purchase order or stock entry; draft an automation rule for a person to switch on (AG-P8's pattern); draft a clinical note from dictation for the dentist to sign. Nothing is sent, booked or charged without the click.

**Rules.**
- **Shows its working.** Each answer lists what it looked up and the filters it used, the way xale.in describes Xale AI ("Each answer shows what it looked up and the filters it used, so a number can be checked", AG-P6).
- **Answers follow the asker's permissions.** A front-desk login cannot ask for the month's profit if that role cannot see it.
- **No data, no guess.** If the records cannot answer, it says so.
- **Built on safe tools, not free queries.** The model calls a fixed set of read and write functions, each with its permission check. On the BIRD benchmark, the highest-scoring system that writes database queries from questions reached 82.95% against 92.96% for human experts (facts §6), which is why answers show their filters and actions need a click.
- **Languages:** English first; Malayalam and Arabic typed or spoken, answering in the asker's language; tested on the clinic's own names and numbers before launch (Malayalam speech recognition makes more mistakes than Hindi: 32.3% against 13.6% average word errors in AI4Bharat's 2023 benchmark, facts §4.2).
- **Logged** (SE-11): every question, the records read, every action and who confirmed it; the owner can read the log.
- **Never clinical judgement** (§6.6). Asked "does this tooth need a root canal?", it says that is the dentist's call and offers what the chart records.
- **Hosting:** models from outside providers through their APIs. For a UAE clinic, health data sent to a model is "processing"; the provider's region and terms must fit Article 13 (§8, Q7). Never write "your data never leaves India" or "trained on your data" (AG-X7).

**Cost to run** (facts §5.4 C, our estimate of 9 Oct 2026): about ₹0.27 a question on a Flash-class model (6,000 tokens in, 400 out), about ₹162 a month at 20 questions a day; Malayalam text takes about 1.95 times the tokens of English on OpenAI's current tokenizer.

### 6.2 The voice AI receptionist (AI-02), route /receptionist

**When it answers.** The clinic chooses per branch: every call, after hours only, when the lines are busy, or during lunch.

**How every call opens** (the clinic approves the words): the clinic's name; "I'm the clinic's AI assistant"; "this call is recorded" when recording is on; "say 'person' at any time to speak to the team". The AI notice is our own rule (AG-P28); the caller's identity and the recording notice at the start are also what the UAE requires of marketing calls. In India no rule was found that requires an AI notice (facts §1.4), and we give it anyway.

**Incoming calls: what a caller can do**

| Caller wants | What the receptionist does |
|---|---|
| A new booking | asks the reason, preferred dentist and time; offers two or three real slots; books; sends a WhatsApp confirmation |
| To move or cancel | finds the booking after an identity check; offers new slots; frees the old one for the waitlist |
| To confirm, or to say they are running late | updates the status; tells the front desk |
| Hours, address, parking, directions | reads the clinic's approved answers |
| Fees | only the clinic's approved list or ranges, with "the dentist confirms the cost after checking" |
| Insurance accepted (Gulf) | reads the clinic's list |
| Lab work status | "Your crown is ready. Shall I book the fitting?" |
| Their balance | after the identity check, states it and sends a pay link on WhatsApp |
| A repeat prescription | takes the request and creates a task for the dentist; never approves anything |
| Pain, swelling, bleeding, an injury | reads the clinic's approved urgent-care message, offers the earliest urgent slot or transfers to the on-call number, and creates an urgent follow-up; never gives medical advice |
| A complaint, or anything unclear | hands over to a person |

**Identity check before anything personal:** the calling number matches the record, plus the patient's name and year of birth (or a family member's name). Otherwise it only takes a message.

**Outgoing calls** (started by an automation rule, or by staff for one patient). Default list, with the type each call is under India's rules (§7; our reading, not legal advice):

| Purpose | When | Type (India) | If not reached |
|---|---|---|---|
| Confirm tomorrow's visit | after the WhatsApp request gets no reply (AR-02) | service | follow-up "confirm by phone" |
| Book the next sitting | the plan has sittings left and none is booked (AR-06) | service | follow-up |
| Recall the dentist set for this patient | on the due date (AR-08) | service (our reading) | follow-up |
| Check in after surgery or an extraction | the next day, only if the WhatsApp check-in gets no reply (AR-11) | service | urgent follow-up |
| Balance or instalment due | about 10 days after the invoice (AR-13) | service | follow-up to accounts |
| Lab work ready | 2 days after the "ready" message if not booked (AR-16) | service | follow-up |
| Return a missed call | within 10 minutes, in hours (AR-22) | the patient called first | follow-up "call back" |
| Rebook a no-show | the next day (AR-04) | service | follow-up |
| Offer a freed slot | to waitlisted patients (AR-05) | the patient asked | next on the list |
| **Not by AI call, by default** | birthdays, offers, win-back campaigns | promotional | WhatsApp marketing templates to opted-in patients, or a person calls |

**Hand-over.** It hands over when the caller asks, when it is unsure (it did not catch the answer twice, or the question is outside its call flow), and when the caller is upset or describes an emergency. Warm transfer to the front desk or the on-call person; if nobody answers, it takes a message, creates an urgent follow-up with the transcript, and tells the caller when to expect a call. "Person" always works.

**After every call:** a summary, an outcome (booked, moved, confirmed, no answer, asked for a person, wrong number, do not call), the transcript and recording link when recording is on, and the next step on the patient's timeline (AI-07). A follow-up is created whenever a person is needed.

**Controls.** Calling hours per branch (default 10:00 to 19:00 local time for service calls; 9 am to 6 pm for any marketing call in the UAE); attempts (default at most two a day and three a week per patient; for UAE marketing calls, at most once a day and twice a week if unanswered); a do-not-call list and per-patient opt-out, honoured on the next call; holidays and quiet hours; voice and language per patient; scripts the clinic approves; a practice mode that rehearses a call without saving anything (Xale's telecaller has one: AG-P18).

**Screens.** Calls (live and recent, outcome chips, listen, transcript); Call flows (one per purpose: opening, questions, allowed answers, hand-over rules); Numbers and hours; Report (answered, booked, moved, confirmed, handed over, missed, average length, minutes and cost).

**Languages.** English. Malayalam for Kerala: Xale's telecaller is our proof that the team has built Malayalam voice (AG-P14, AG-P17). Arabic for the Gulf is new work: no Arabic build is on file (AG-X9), though Azure lists speech recognition and named neural voices for ar-AE, ar-KW and ar-QA (Microsoft's language page, updated 10 Sep 2026) [primary]. Hindi and Tamil later. Every language is tested on the clinic's own recordings, names and numbers before launch.

**Telephony.** India: a number from a licensed provider; Plivo requires KYC, an Indian business and its own numbers for caller ID; Twilio cannot make domestic outbound calls from Indian numbers (facts §1.4, §5.2). UAE: for marketing calls, local numbers registered to the company, from licensed telcos (Cabinet Resolution 56 of 2024). Qatar and Kuwait: local operators; not researched.

**Cost to run** (facts §5.4 A, our estimate of 9 Oct 2026, before GST, hosting and monitoring): our own build about ₹1.78 to ₹2.39 a minute including Indian telephony, so 1,000 calls of 3 minutes cost about ₹5,548 to ₹7,383 a month; published platform prices run from ₹4 to ₹6 a minute (Edesy, Ringg AI) up to $0.07 to $0.31 a minute (Retell). Billed at cost, in the clinic's own accounts (AG-P27).

**It never:** diagnoses or advises on symptoms or medicines; promises outcomes or prices the clinic has not approved; calls anyone who opted out; pretends to be a person; makes marketing calls without consent; dials lists in bulk (AG-X5).

### 6.3 The Automations route (/automations)

**Tabs:** Rules · Run log · Templates · Settings (quiet hours, limits, channels, monthly cost).

**A rule, as the clinic sees it.** "When a visit is booked, send a WhatsApp confirmation; 48 hours before, ask to confirm; if there is no reply by the next day, the AI calls; if it can't reach them, add a follow-up for the front desk." Each rule card shows: name; trigger; conditions; steps (action, channel, wait); send window; guards; on or off; and this month's numbers (sent, replies, bookings made, failures, cost).

| Part | Choices |
|---|---|
| Triggers | appointment booked, changed or cancelled; time before or after an appointment; visit closed; procedure completed; plan created or accepted; next visit due; recall due; invoice raised; payment overdue; instalment due; advance running low; lab status changed; stock low; batch expiring; spore test due; birthday; no-show; missed call; form submitted; AI call outcome; licence expiring; a set time each day |
| Conditions | branch, dentist, procedure, patient tags, balance above an amount, language, consent status, insured or not, age (children go to the guardian) |
| Actions | WhatsApp template; SMS; email; AI call (a call flow); create a follow-up; notify staff; change a status; wait; branch on the reply (a button, "1" or "2", a booking made) |
| Timing | relative to the event; send window; quiet hours; the branch's time zone |
| Guards (on every rule) | consent per channel; calling windows; at most N messages a day and a week per patient; one message per event; stop on reply, booking or payment; patient's language; template approval status; a cost estimate before a rule that reaches many patients; test mode |
| Run log | time, rule, patient, step, channel, template, status (queued, sent, delivered, read, replied, failed with the reason), reply, outcome, cost, the follow-up it created |

**Starter rules** (each can be edited or switched off; WhatsApp category per Meta's template guidelines, read 11 Oct 2026; Meta decides each template's category when it reviews it):

| ID | Rule | Trigger and timing | Steps | Stops when | WhatsApp category |
|---|---|---|---|---|---|
| AR-01 | Booking confirmation | on booking | WhatsApp (SMS if no WhatsApp): date, time, dentist, map link, add to calendar | | utility |
| AR-02 | Please confirm | 48 hours before | WhatsApp with Confirm and Change buttons; no reply in 24 hours: AI call (if on) or SMS; still none: follow-up "confirm by phone" | confirmed or moved | utility |
| AR-03 | Day-of reminder | 3 hours before | WhatsApp or SMS with directions | | utility |
| AR-04 | No-show | 30 minutes after the start, if not arrived | WhatsApp "we missed you" with a booking link; next day AI call; day 3 follow-up | rebooked | utility |
| AR-05 | Freed slot | on a cancellation | WhatsApp to waitlisted patients in order; the first to accept gets it | slot filled | utility |
| AR-06 | Next sitting not booked [F] | 1 day after a visit, when the plan has sittings left and none is booked | WhatsApp with booking link; day 3 AI call; day 7 follow-up | booked | utility |
| AR-07 | Next visit date [F] | when the dentist sets "review in 7 days" or "in 3 months" | book it, or offer slots, then AR-01; if not booked by the due date, AR-06's steps | booked | utility |
| AR-08 | Recall due | 14 days before the due date (interval per patient; six months by default) | WhatsApp with slots; due date AI call; 21 days after, follow-up; 60 days after, moves to win-back | booked | utility or marketing (Meta decides) |
| AR-09 | After-visit summary | visit closed | WhatsApp: what was done, prescription PDF, next visit, portal link | | utility |
| AR-10 | Care instructions | procedure completed (extraction, implant, root canal, whitening and others) | WhatsApp PDF in the patient's language | | utility |
| AR-11 | Next-day check-in | 10:00 the day after an extraction, implant or surgery | WhatsApp "Reply 1 if you're fine, 2 if you need us"; a "2", or no reply by 14:00, makes an urgent follow-up for the dentist and front desk; AI call optional | reply "1" | utility |
| AR-12 | Receipt | payment received | WhatsApp or email receipt | | utility |
| AR-13 | Balance due | 3 days after the invoice, balance above zero | WhatsApp with pay link; day 10 AI call; day 20 follow-up to accounts | paid | utility (payment reminder) |
| AR-14 | Instalment due | 2 days before the due date | WhatsApp with amount and link; 3 days late, follow-up | paid | utility |
| AR-15 | Advance running low | a plan's advance falls below the next sitting's fee | tell the front desk; message the patient before the visit | topped up | utility |
| AR-16 | Lab work ready | lab status "received" | WhatsApp to book the fitting; 2 days later, AI call | booked | utility |
| AR-17 | Aligner tray change | every N days per case | WhatsApp "time for tray 7" | case closed | utility |
| AR-18 | Estimate not accepted | 7 days after the estimate | a follow-up for the front desk: a person calls; no automatic sales message | accepted or declined | none |
| AR-19 | Feedback and review | 2 hours after the visit closes | WhatsApp asking how the visit went, with the Google review link, to every patient | | utility ("Collect feedback on previous orders, transactions, or engagements") |
| AR-20 | Birthday | on the day, 10:00 | WhatsApp greeting, no offer unless the clinic adds one | | marketing; opted-in patients only |
| AR-21 | Win-back | 12 months since the last visit, nothing booked | WhatsApp marketing template to opted-in patients; no AI call by default | booked | marketing |
| AR-22 | Missed call | a call to the clinic went unanswered | AI calls back within 10 minutes in hours, or a "call back" follow-up | reached | none (a call) |
| AR-23 | Low stock | item below its reorder level | draft purchase order; notify the purchase person | ordered | internal |
| AR-24 | Expiring batches | 60 and 30 days before expiry | notify; list to use first | used or returned | internal |
| AR-25 | Spore test due | weekly | notify the sterilisation staff; a failed result alerts the owner and flags the steriliser until a retest passes | test logged | internal |
| AR-26 | Licence expiring | 60 days before | notify the owner | renewed | internal |
| AR-27 | Owner's daily summary | 21:00 | WhatsApp to the owner: collected, pending, tomorrow's list, open follow-ups | | utility, to staff |

### 6.4 The follow-up widget and the Follow-ups page

**On the dashboard (DB-03), in the ref-4 "Today Schedule" list style:**
- **Header:** "Today's follow-ups", done out of total with a progress bar; filter chips (All, Mine, Calls, Payments, Recalls, Aftercare); branch.
- **Order:** urgent first (aftercare "need us", patients waiting for a call back), then due today, then overdue.
- **Each row:** a type icon and label; the patient (name and file number); one reason line ("₹4,500 unpaid since 2 Oct", "Root canal 2 of 3 not booked"); a status chip; the last attempt ("AI called 11:05, no answer"); one-tap buttons.

| Types | Statuses | One-tap actions |
|---|---|---|
| confirm a visit · recall due · next visit not booked · unpaid balance · instalment due · call to make (a missed call, an AI hand-over, a callback request) · call returned (the patient called back; the AI's summary attached) · aftercare needs attention · lab work ready to fit · estimate pending · no-show to rebook · custom task | to do · AI calling · waiting for a reply · no answer (count) · needs a person · booked · paid · done · snoozed | Call (from the clinic line; logged) · Let AI call (when the receptionist is on and the call type is allowed) · WhatsApp (an approved template, filled in) · Book (the calendar opens with the patient and procedure filled in) · Pay link · Done (asks the outcome) · Snooze · Assign · Open the record |

- **Where rows come from:** automation escalations, the AI receptionist (hand-overs and callback requests), staff, and the system (unpaid bills, unbooked plans, recalls due).
- **Empty state:** "All caught up", with tomorrow's count.
- **The full page, /follow-ups:** the same list with filters, bulk assign and history (FU-01, FU-06).
- **In the proposal and tour:** sample rows and counts only, labelled "Sample data"; never a completion rate presented as a result.

### 6.5 The other AI features, in one line each

- **AI-03 WhatsApp booking assistant:** books, moves and confirms visits and answers the clinic's approved questions on the official API; hands over to a person. Allowed by Meta for a business's own customers; general-purpose AI assistants are banned (Meta terms §4.7, last modified 23 Sep 2026, facts §3.1).
- **AI-04 Voice-to-note drafts:** the dentist speaks during or after the visit; the draft lands in the procedure's template; nothing is saved to the record until the dentist signs.
- **AI-05 Smart recall and follow-up lists:** ranks who to contact first by time overdue, past attendance, open treatment and balance, and shows why. Never ranks by health, and never decides who gets care.
- **AI-06 Rule drafting:** "Remind implant patients a day before their review" becomes a draft rule for a person to check and switch on.
- **AI-08 Reply drafts and translation:** suggests replies in the inbox in English, Malayalam or Arabic; a person sends them (AG-P28: "anything AI writes for a customer waits for a person to approve it").
- **AI-09 Owner's briefing:** a short text or voice note with yesterday's numbers and today's gaps (unconfirmed visits, dues, stock).
- **AI-10 and AI-11 (later):** reading bill and card photos into fields; review reply drafts for the owner.

### 6.6 What the AI never does

- **Never:** diagnosis; an "AI diagnosis" screen (ref-2's first two phone screens are exactly that, and we replace them); reading or scoring X-rays or photos; flagging decay or bone loss; suggesting treatment; suggesting medicines or doses; triaging symptoms (it routes to people); scoring a patient's health.
- **Why:** the house rule; and software that finds disease is a regulated medical device. Dentrix Ascend's page calls its tool "FDA-cleared Detect AI" (dentrixascend.com/ai, read 11 Oct 2026), and its 30 Apr 2026 release, as quoted in search results, calls it a detection aid used "alongside clinical judgment": a regulator's clearance, not something a custom build adds.
- **Allowed:** find, count, list, draft, schedule, remind, summarise what is recorded, translate, transcribe; each with a person in charge.
- **Copy never says:** "AI detects caries", "AI-powered diagnosis", "smart diagnosis", "AI dentist".

### 6.7 Proof we may cite, and claims we must not make

From `proof.md` (AI agents stage, 9 Oct 2026). Exact wording only:

| ID | Line we may use |
|---|---|
| AG-P1 | "Xale AI, the assistant inside Xale CRM, answers by chat or on a live voice call, as xale.in describes it." |
| AG-P6 | "Each answer shows what it looked up and the filters it used, so a number can be checked." |
| AG-P8 | "Describe a rule in plain English or Malayalam and Xale AI drafts it in the automation builder for a person to check and save." |
| AG-P14 | "Xale's telecaller is an AI voice agent built into Xale CRM that runs the call in Malayalam or English, as xale.in describes it." |
| AG-P15 | "Someone on the team opens it on one student and hands the phone over. In xale.in's words, "It is a call with that person, not a list being dialled."" (required wherever "AI calling agent" appears) |
| AG-P16 | "It says up front that it is an AI, and when the student asks for a person it books their own counsellor's follow-up and leaves the note." |
| AG-P20 | "Xale's customers use Xale AI every day, by text or by voice (reported by our team)." |
| AG-P25 | "We have an AI receptionist in place for Skymark Education (reported by our team)." Word for word; nothing about how it works. |
| AG-P26 | The offer: "We build AI agents for businesses: assistants that answer from your own data, WhatsApp chatbots on the official API that hand over to a person, and AI voice agents or AI receptionists, one call flow in English or Malayalam, on your existing telephony." |
| AG-P28 | "An AI that speaks to customers says up front that it is an AI and hands over to a person when asked, and anything AI writes for a customer waits for a person to approve it." |
| Xale | "built by the team behind Marketlube" (made by Xale Private Limited) |

**Must not write:** "Xale's AI receptionist" or "Xale answers incoming calls with AI" (AG-X3); anything about how Skymark's receptionist works (AG-X4); "bulk AI calls" or "AI autodialler" (AG-X5); Arabic, Hindi or Tamil voice agents as built (AG-X9); "AI agents for clinics" or for Gulf clients as past work (AG-X11, AG-X19); "answers every call", "replaces your receptionist", any percentage (AG-X16); "TRAI compliant" or "DPDP certified" (AG-X20). For this product: no dental client exists; the receptionist, assistant and automations are what we build for a clinic. **One honest gap:** the founder wants outgoing calls started by automations; Xale's proof is a call a person starts on one person. Outgoing automated calls are an offer without proof: describe them as "calls to the clinic's own patients about their own visits, bills and follow-ups, inside the hours you set", never with volumes.

---

## 7. Rules for reminder and follow-up calls and messages, by country

Our readings are marked; none of this is legal advice. The clinic confirms with its own adviser and telecom provider before go-live.

### India (Kerala: Kochi, Kozhikode and the rest)

| Situation | Rule | Source |
|---|---|---|
| Confirmations, reminders, next-sitting, payment-due and lab-ready calls and messages to the clinic's own patients | TRAI's amended definition: a "Service message or Service Call" is one sent "to its Customer to provide information pertaining to a product or service procured by such customer", including "information regarding delivery of goods or services", and "such messages or voice calls are not promotional in nature and do not require Explicit Consent". [ours] A visit the patient booked, and a recall the dentist set, fit this | TRAI, TCCCPR (Third Amendment) Regulations 2026, 18 Sep 2026, clause 2(bh) [primary, saved text] |
| Offers, birthday offers, win-back campaigns | Promotional: 140xx numbers only; customers can block health promotions ("Health, 4 BLOCK 4 *1909*4#"); consent must be verifiable and registered on the telcos' platform | TRAI 2026 regulation (Schedule II), facts §1.1 to §1.3 [primary] |
| Follow-up on a new enquiry (a website form about braces) | Allowed within 7 days of a written or digital enquiry kept "in a verifiable form" | clause 2(bb), facts §1.3 [primary] |
| Any call placed by AI or software | An "A2P call": declared to the telecom provider, with number ranges, before use; undeclared calls are treated as unsolicited commercial communication; this part starts 60 days after Gazette publication (date not found; mid-November 2026 at the earliest) | regulation 4, facts §1.3 [primary] |
| Number series for service calls | 1601xx for sectors other than banking and government, phased in (the first phase covers utilities, logistics and courier; healthcare is not in it); [ours] ordinary numbers for now | facts §1.3, §1.4 |
| Calls the AI answers | [ours] not A2P calls by the definition (not initiated by an application) | facts §1.4 |
| Saying it is an AI; announcing recording | no Indian rule found that requires either; we do both | facts §1.4, §1.6 |
| SMS | DLT-registered headers and templates | facts §1.1 [primary] |
| Patient data | DPDP Act: notice and consent duties from 13 May 2027; a recording is "processing"; verifiable parental consent under 18; logs kept at least a year | facts §1.5 [primary] |

### UAE (Dubai, Abu Dhabi, the northern emirates)

| Situation | Rule | Source |
|---|---|---|
| Marketing calls (offers, win-back, any call that promotes) | 9 am to 6 pm; local numbers registered to the company; prior approval for marketing activity; no calls to numbers on the Do Not Call Register; automated systems may be used, but "Consumers must be asked whether they want to complete the phone call before starting marketing"; recording announced "at the start of the call"; identity and purpose stated at the start; no new call after a refusal; if unanswered, at most once a day and twice a week; fines AED 10,000 to 150,000 | Ministry of Economy and TDRA, 29 Aug 2024, on Cabinet Resolutions 56 and 57 of 2024 [primary]; fines and the exemption below [secondary] |
| Reminders and confirmations to the clinic's own patients | [ours] not marketing; we still open with the AI notice and recording notice and keep to clinic hours. Calls "initiated at the consumer's request" are not penalised | Khaleej Times, 9 Jun 2024 [secondary] |
| The Central Bank's 2026 telemarketing rule | applies to banks, insurers and finance companies only, not clinics | facts §2.2 |
| Patient data | PDPL: consent is the main basis; people may object to automated decisions with serious effects; executive regulations not issued as of March 2026 | facts §2.3 [primary and secondary] |
| Health data | Federal Law No. 2 of 2019, Article 13: health data about services in the UAE may not be stored, processed or transferred outside the country unless allowed (exceptions in Ministerial Decision No. 51 of 2021). [ours] This covers call recordings, transcripts and AI model calls | law-firm summaries (Latham & Watkins, Al Tamimi, PwC) [secondary]; the law's text not read |

### Qatar

| Situation | Rule | Source |
|---|---|---|
| Electronic direct marketing | prior consent; messages must identify the sender and give a way to stop (PDPPL, Law No. 13 of 2016, Article 22); "consent for direct marketing communications must be explicit, unambiguous and a clear, affirmative statement" | search summaries of Article 22; Clyde & Co, 15 Mar 2021 [secondary] |
| Health data | "Authorisation from the CDP is required to process any data of a 'special nature', which includes data relating to health, religion, criminal convictions and children." | Clyde & Co, 15 Mar 2021 [secondary]; today's process to be checked |
| Spam rules | the CRA Spam Regulation (CRA President Decision No. 11 of 2016), under revision | Telecom Review; Lexis Middle East [secondary] |
| Reminders to own patients; AI calls | [ours] reminders are not direct marketing; no rule on AI or automated calls was found | |

### Kuwait

| Situation | Rule | Source |
|---|---|---|
| Data protection | CITRA's Data Privacy Protection Regulation (No. 26 of 2024) covers CITRA-licensed service providers (telecom and IT providers), with breach reports to CITRA "within 24 hours"; no general data protection law for clinics was found | Access Partnership, 19 Mar 2024 [secondary] |
| SMS | sender IDs registered with the operators; promotional sender IDs carry an "AD-" prefix; explicit consent and opt-out for marketing | SMS vendor guides (sent.dm, D7 Networks, 8x8, Telnyx) [secondary] |
| AI or automated calls | no rule found (absence of evidence) | |

### Saudi Arabia (only if SAR pricing brings Saudi clinics)

PDPL in force (September 2023, enforced from September 2024): marketing needs consent and health data is sensitive (Latham & Watkins, December 2023; CMS) [secondary]. CST's "Regulations for Curbing SPAM Messages and Calls", Decision 493/1444, dated 17/10/2022 (cst.gov.sa) [primary page; the PDF could not be fetched, text not read].

### WhatsApp, every country

- A business's own AI assistant is allowed; general-purpose AI assistants as the product are banned (Meta terms §4.7, last modified 23 Sep 2026) [primary, facts §3.1]. The policy asks for opt-in and an escalation path to a person [site quotes, facts §3.1].
- Template categories: utility covers transaction updates, payment reminders ("Reminder: Your monthly payment for {{service}} will be billed on {{date}}") and "Collect feedback on previous orders, transactions, or engagements with customers"; a birthday greeting is Meta's own marketing example (Meta's template guidelines page, read 11 Oct 2026, no date shown) [primary].
- Since 1 Oct 2026, service messages after the first 1,000 a month and utility messages inside the 24-hour window are charged [primary, facts §3.2]. Rates [secondary]: India utility ₹0.115 and marketing ₹0.8631 plus 18% GST; UAE utility AED 0.0576 and marketing AED 0.2115 plus 5% VAT.

### What [Product] builds in, so the clinic can follow these rules

Every rule is tagged service or marketing; marketing steps need a recorded opt-in for that channel; calling windows and attempt limits per country; a do-not-call list honoured everywhere; consent records with date and source (SE-05); the AI and recording notice in every call flow; an "A2P declaration" step on the India go-live checklist; UAE hosting and UAE-compliant AI processing for UAE clinics; marketing AI calls off by default.

---

## 8. Country packs: tax, health records, claims, payments, hosting

| Country | Tax and invoices | Health records and exchanges | Claims | Payments | Hosting | Languages |
|---|---|---|---|---|---|---|
| India (Kerala) | GST: health care services by a clinical establishment are exempt (Notification 12/2017-CT (Rate), entry 74), with cosmetic and plastic surgery excluded unless restoring anatomy or function after a defect or injury (taxguru summary) [secondary]; medicines and products sold may carry GST; the clinic's accountant sets the code per line | ABDM is voluntary (PRY names its "Unified Health Interface (UHI)") | rare for dental work; not researched | UPI and cards through a gateway | India (Mumbai region) | English, Malayalam; Hindi later |
| UAE | VAT 5%: treatment and preventive care are zero-rated, elective cosmetic work is standard-rated (Gulf News; BCL) [secondary]. E-invoicing on Peppol: pilot from 1 Jul 2026; businesses with revenue of AED 50 million or more go live 1 Jan 2027; the rest 1 Jul 2027; it covers business and government invoices, so invoices to insurers may be in scope (KPMG, Grant Thornton summaries) [secondary] | **Dubai: NABIDH.** DHA's licensing manual (v1.1, 20 Nov 2024) asks for "evidence of the installation of Electronic Medical Record (EMR) system that complies with the NABIDH Minimum Data Set, connectivity requirements, and other NABIDH standards" and a "Copy of approval email for tested connectivity with NABIDH" [primary]. DHA's EMR guideline (v1, effective 25 Sep 2024; its scope is facilities moving from one EMR to another, which is what a clinic switching to [Product] does) adds SSO to NABIDH, code sets (CPT, ICD, SNOMED-CT), audit trail, MRN merge, an e-consent module and "connectivity with all governmental portals including Nabidh, eClaim, and public health systems" [primary]. Abu Dhabi: Malaffi; northern emirates: Riayati [secondary] | eClaimLink (Dubai), Shafafiya (Abu Dhabi) | local gateways (not researched in detail) | inside the UAE for health data (Article 13) | English, Arabic |
| Saudi Arabia | VAT 15%; ZATCA e-invoicing | not researched | NPHIES (secondary) | not researched | not researched | Arabic, English |
| Qatar | no VAT; a Cabinet-approved e-invoicing law with a phased start from January 2027 appeared in one search summary only (unverified) | health data needs authorisation (PDPPL) | the mandatory health insurance law (Law No. 22 of 2021, named from memory, not checked) and its claims routes not researched | local gateways | not researched | Arabic, English |
| Kuwait | no VAT, none expected before 2028 (VATupdate, 24 Jul 2026) [secondary] | Ministry of Health rules not researched | not researched | KNET through Tap Payments, MyFatoorah, UPayments or Hesabe (SafarDesk facts) | not researched | Arabic, English; KWD with three decimals |
| Oman, Bahrain | VAT 5% and 10% | not researched | not researched | not researched | not researched | Arabic, English |

**What this means for the scope.** A Kerala clinic needs only CP-01. A Dubai clinic needs CP-03 (VAT), CP-04 (NABIDH, including DHA's onboarding and connectivity test), UAE hosting and, if insured patients matter, CP-06; we have never done a NABIDH integration (no proof on file), so it is quoted and timed separately. Kuwait and Qatar clinics need bilingual documents, KWD or QAR, and a local gateway; their health-record rules need research before a real deal.

---

## 9. App map: routes and roles

**Staff app routes:** `/dashboard` · `/calendar` · `/patients` · `/patients/[id]` (tabs: Overview, Chart, Gums, Plans, Notes, Prescriptions, Images, Lab, Ortho, Implants, Bills, Documents, Messages, Calls) · `/follow-ups` · `/automations` (Rules, Run log, Templates, Settings) · `/assistant` · `/receptionist` (Calls, Call flows, Numbers and hours, Report) · `/inbox` · `/billing` (Invoices, Payments, Advances, Pending) · `/accounts` (Expenses, Cash and bank, Profit and loss, Payouts) · `/stock` · `/lab` · `/sterilisation` · `/reports` · `/staff` · `/settings`.

**Patient portal:** `/portal` (Login, Home, Visits, Prescriptions, Bills and payments, Appointments, Documents, Forms).

| Role | Logs in to | Sees and does |
|---|---|---|
| Owner | staff app | everything; money; reports; automations; the AI log |
| Dentist | staff app | their day, chart, gums, notes, plans, prescriptions, images, lab, their payouts |
| Visiting consultant | staff app | only their days and their patients; their payouts |
| Front desk | staff app | calendar, patients, follow-ups, inbox, billing and collections; no profit and loss |
| Accounts | staff app | billing, pending, expenses, cash and bank, payouts, tax summaries |
| Assistant or nurse | staff app | stock, sterilisation, lab status, check-in |
| Lab coordinator (optional) | staff app or a link | lab orders and status |
| AI receptionist | a limited system role | calendar slots, booking and confirming, balances after the identity check, messages, follow-ups; no clinical notes |
| Patient or parent | `/portal` | their family's visits, prescriptions, bills, payments, appointments, documents, forms |

---

## 10. Sample screens for the proposal page and the tour

Built like SafarDesk's interactive screens: HTML in desktop and phone frames, every one labelled "Sample data", styled from the founder's references (ref-5's palette: #9BA0FC periwinkle, #A1E79F mint, #2A2A2A charcoal, #8495AC slate, #FFFFFF; bento cards; pill navigation).

| ID | Role | Frame | Shows | Modules | Borrows from |
|---|---|---|---|---|---|
| `clinic-dashboard` | owner or front desk | desktop | visits today, money cards, the follow-up widget, mini calendar, AI call card | DB, FU | ref-3 (greeting, visit cards), ref-4 (bento cards, today's list) |
| `calendar-day` | front desk | desktop | chairs as columns, statuses, a walk-in token, a waitlist offer | FD | ref-6 (calendar), ref-1 (pill navigation) |
| `patient-record` | dentist or front desk | desktop | alert chips, next-visit card, balance and advance, timeline | PT | ref-1 (patient page, "Next visit" card) |
| `dental-chart` | dentist | desktop | FDI odontogram, surfaces, existing, planned and done | CH | new |
| `treatment-plan` | dentist and front desk | desktop | phases, sittings, estimate, advance, progress gauge | TP | ref-6 (gauge cards) |
| `prescription` | dentist | phone | medicine card, dose pattern, the recorded-allergy check | RX | ref-2 middle phone (the medicine card), minus any diagnosis |
| `billing` | accounts | desktop | an invoice with part payments, advance used, pending, ageing | BL | ref-4 (cards) |
| `accounts` | owner | desktop | revenue against expenses, profit and loss, pending to receive | AC | ref-4 (bar chart) |
| `stock` | assistant | desktop | medicines and consumables, batches, expiry, low stock | IN | |
| `automations` | owner | desktop | rules list with one rule open and its run log | AU | ref-4 (dashed card for "add a rule") |
| `ai-assistant` | any role | desktop and phone | a question, an answer card with its filters, a confirmation card | AI-01 | ref-2's phone frame and the list style of its right-hand "Patients" phone; never its "AI Diagnosis" screens |
| `ai-receptionist` | owner or front desk | desktop | today's calls with outcomes, one transcript, a hand-over | AI-02 | ref-4 (green "Inbound Calls" card) |
| `patient-portal` | patient | phone | visits, prescriptions, bills, pay, next visit | PP | ref-2 (phone frames) |
| `reports` | owner | desktop | chair use, revenue by dentist and procedure, no-show rate, age groups | RP | ref-6 (demographics bars) |

**Sample data rules:** fictional patients shown with initials avatars, never stock photos of faces (refs 1 and 3 use photos; we do not); file numbers like "DC-24017"; one currency per screen set (₹ for the Kerala set; KWD with three decimals or AED for a Gulf set); no real clinic, dentist or brand names; no figure presented as a result. **Never on any screen:** an "AI Diagnosis" title, confidence bars on conditions, "Red flag detected", or anything that reads an X-ray (all on ref-2's first two phones).

**A tour order** (for the film stage to decide): dashboard, calendar, patient, chart, plan and estimate, bill with a part payment, the portal on a phone, automations, the AI assistant, a receptionist call with a hand-over, the follow-up widget, reports.

---

## 11. A suggested build split (for the pricing stage to decide)

- **Core build (the clinic runs on it):** the M rows, less the country-specific and AI rows: one branch; calendar and appointments; patients; dental chart; perio chart; notes; treatment plans and estimates; prescriptions; images; lab orders; billing with part payments, advances and pending; accounting with expenses and profit and loss; stock with batches and expiry; WhatsApp, SMS and email; the starter automations with the Automations route and run log; the follow-up queue and widget; the patient portal (PWA); security and backups.
- **The AI layer (founder's addition):** AI-01 (assistant) and AI-02 with AI-07 (receptionist). Part of the product and shown in the proposal and the tour. Whether they sit inside the starting price is the founder's call; our existing price rows put an assistant on your own data "from ₹1.5 lakh" and an AI receptionist, one call flow in English or Malayalam, "from ₹2 lakh" (AG-P27), with messages, call minutes and model usage billed at cost.
- **Differentiators (D):** phase 1 where cheap (alerts strip, membership plans, sterilisation log, implant records, lab margins), phase 2 for the rest.
- **Later (L):** on request.
- **Country packs:** quoted per country; Dubai's NABIDH work timed after DHA's onboarding steps are known.

---

## 12. Open questions

| # | Question | Default if nobody answers |
|---|---|---|
| Q1 | The founder's "starting at ₹1,00,000": which scope does it buy? The full must-have list is larger than that | a defined starter: one branch, core M rows, the starter automations, portal; everything else priced as phases and add-ons |
| Q2 | Are the AI assistant and receptionist inside the starting price, or priced from the existing `ai-assistant` and `ai-voice` rows? | add-ons from those rows; shown in every screen set and the tour |
| Q3 | Arabic voice for Gulf clinics: no Arabic build is on file (AG-X9) | "English first; Arabic after testing on the clinic's own calls", priced separately |
| Q4 | Outgoing calls started by automations have no proof (Xale's telecaller is a call a person starts) | offer them for the clinic's own patients' service calls only; no volumes |
| Q5 | Skymark's receptionist (G27d): can we say more? | AG-P25, word for word |
| Q6 | Dubai: is NABIDH inside a Dubai pack price, and who runs DHA's onboarding? | quoted separately, timed after DHA's steps are confirmed |
| Q7 | UAE hosting and AI processing under Article 13: which cloud and model regions? | a UAE region for data; AI features for UAE clinics switched on only after the provider's processing location is confirmed |
| Q8 | Sample data: fictional names or file numbers only? Which currency for the main screen set? | initials and file numbers; ₹ for the main set |
| Q9 | Arabic right-to-left staff screens and store apps: in the base or extras? | extras (as SafarDesk did) |
| Q10 | Payroll has no published proof | offer it as a feature, never as past work |
| Q11 | Do we name competitors on our pages? | never in the proposal; in posts only with facts and the date we read them |
| Q12 | Malayalam voice and chat accuracy on dental words (procedure and medicine names) | test on the clinic's own recordings before launch |

---

## 13. What I could not verify

1. **Dentrix (desktop)**: inventory and lab features come from a listing and search text only.
2. **Carestream (Sensei Cloud, CS R4+, WinOMS)**: search-result text only ("aligner tracking", "periodontal charting", "Tracking Implants").
3. **Practo Ray's dental chart, lab orders and inventory**: on listings, not on practo.com/ray.
4. **Dentee's practice software**: its site reads as a dentist directory; "Dentee Manage" is named without a feature list.
5. **Dentally's sterilisation tracking (Australia)**: a search snippet; the post redirected to the home page.
6. **BestoSys's NABIDH integration and membership plans**: search text, not its FAQ.
7. **AI receptionist vendors' claims** (Arini, Edesy, others): not used for anything but "they exist".
8. **UAE Federal Law No. 2 of 2019** and Ministerial Decision No. 51 of 2021: law-firm summaries only (the government sites were not tried again after the earlier stage's blocks; PwC returned 403; Al Tamimi redirected).
9. **UAE healthcare VAT zero-rating, UAE e-invoicing dates, Saudi rules**: advisory or news summaries. The VAT rates for Saudi Arabia, Oman and Bahrain are as widely published, not re-checked for October 2026.
10. **Qatar's e-invoicing law (May 2026)**: one search summary.
11. **Qatar PDPPL Article 22's text and today's authorisation process** for health data (the guidance read is from 2021).
12. **Kuwait's DPPR text and SMS rules**: secondary sources only.
13. **Saudi CST spam regulation text**: the PDF is served through an app and could not be fetched with plain requests.
14. **WhatsApp categories for recall reminders**: Meta decides per template on review.
15. **Azure speech and OpenAI availability in UAE regions**: Microsoft Q&A answers conflict; not settled.
16. **DHA circular CIR-2025-00000101** (May 2025, "Implementation of Electronic Medical Record System Compliant with NABIDH Integration Requirements and Single Sign-On (SSO) Authentication", title from a search result): the page returned 404.
17. **Google's review policy page** shows no date.
18. **Whether a clinic's AI reminder call counts as a "Service Call" under TRAI**: our reading of clause 2(bh); confirm with the telecom provider.
19. **Telephony for AI calls in Qatar and Kuwait**: not researched.
20. **Arabic and Malayalam accuracy on phone audio for dental words**: no published measure found.

---

## 14. Sources (read 11 Oct 2026, about 02:05 to 02:30 IST, unless stated)

**Competitors**
- Dentrix Ascend AI features: https://www.dentrixascend.com/ai/ (Henry Schein One; no date shown)
- "Dentrix Ascend Introduces Next Generation Clinical Workflow Built with AWS", 30 Apr 2026: https://www.nasdaq.com/press-release/dentrix-ascend-introduces-next-generation-clinical-workflow-built-aws-2026-04-30 (search result)
- "Henry Schein Deepens AI Push Across Dental Software Platform", Distribution Strategy, 3 Mar 2026: https://distributionstrategy.com/2026/03/henry-schein-deepens-ai-push-across-dental-software-platform/
- Dentrix G7 listing: https://www.dentalcompare.com/4455-Dental-Practice-Management-Software-Dental-Office-Software/33465-DENTRIX-G7-Dental-Practice-Management-Software/ (search summary)
- Dentally features: https://www.dentally.com/en-gb/dental-software-features ; Australia home: https://www.dentally.com/en-au ; charting article: https://www.dentally.com/en-gb/insights-hub/an-overview-of-charting-in-dentally (screenshots from May to June 2025) ; patient journey: https://www.dentally.com/en-ie/dental-software-features/patient-journey
- Curve Dental features: https://curvedental.com/feature-overview (© 2026) ; Curve+ AI Suite: https://www.curvedental.com/flo-ai ; Curve Care+ launch, 14 Jul 2026: https://www.drbicuspid.com/clinical/treatment-software/ai/article/15829798/curve-dental-curve-dental-launches-curve-care-clinical-ai-suite (search result)
- Open Dental features: https://www.opendental.com/site/features.html ; Online Manual v243 index: https://www.opendental.com/manual/manual.html
- Carestream: https://dentalproductsreport.com/view/carestream-dental-has-rebranded-its-care-management-platform-to-sensei-cloud ; https://gosensei.com/en-gb/?p=3152 ; https://help.carestreamdental.com/rh/web/server/WinOMS/projects_responsive/WinOMS_CS_OnlineHelp/Managing_Your_Practice/Tracking_Implants.htm (all search results)
- CareStack implant tracker: https://carestack.com/dental-software/features/implant-tracker
- Ray by Practo: https://www.practo.com/ray ; Capterra: https://www.capterra.com/p/167778/Ray/ (search result)
- Clinicia: https://www.clinicia.com
- Dentee: https://www.dentee.com ; Capterra: https://www.capterra.com/p/151615/Dentee/ (search result)
- BestoSys FAQ: https://bestosys.com/faq
- Clinicea: https://clinicea.com/nabidh-clinic-software-dubai ; https://clinicea.com/clinic-management-software-dubai
- ClinicSoft with Zavis: https://www.zavis.ai/integrations/clinicsoft
- Codingclave, "Best Dental Clinic Software India 2026", Ashish Sharma, 9 Jun 2026: https://codingclave.com/guides/best-dental-clinic-software-india-2026 (a developer's own guide; used only for which Indian products exist)

**Standards and clinical guidance**
- ISO 3950:2016, Dentistry: designation system for teeth and areas of the oral cavity (published March 2016): https://scc-ccn.ca/standardsdb/standards/8161556 (search result); FDI notation overview: https://en.wikipedia.org/wiki/FDI_World_Dental_Federation_notation
- CDC, "Sterilization Monitoring" (dental infection control FAQs), 15 May 2024: https://www.cdc.gov/dental-infection-control/hcp/dental-ipc-faqs/sterilization-monitoring.html
- Google, Maps "Prohibited & restricted content" (no date shown): https://support.google.com/contributionpolicy/answer/7400114?hl=en

**Rules and country facts**
- TRAI, TCCCPR (Third Amendment) Regulations 2026, 18 Sep 2026 (saved text from the AI agents stage): https://www.trai.gov.in/sites/default/files/2026-09/Regulation_18092026.pdf
- AI agents facts file (9 Oct 2026): `/Users/althameem/Marketlube website/docs/research/ai-agents-2026-10-09/facts.md` (§1 India, §2 UAE, §3 WhatsApp, §4 Malayalam, §5 costs, §6 analytics); proof file: `proof.md` in the same folder
- DHA, Manual for Licensing Health Facility, v1.1, issued 20 Nov 2024: https://www.dha.gov.ae/uploads/122024/Manual%20for%20Licesning%20Health%20Facility-202420241233143.pdf (text in `features-work/text/licensing-manual-2024.txt`)
- DHA, Guideline for Electronic Medical Record Transition in Healthcare Facilities, v1, issued 25 Jun 2024, effective 25 Sep 2024: https://dha.gov.ae/uploads/072024/EMR%20Transition%20Guidline2024727664.pdf (text in `features-work/text/emr-transition-2024.txt`)
- UAE health data law summaries: https://www.tamimi.com/news/health-data-transfers-outside-the-uae/ (29 Jun 2021, redirected, not read); https://lw.com/thoughtLeadership/lw-new-uae-law-regulates-healthcare-data ; https://www.pwc.com/m1/en/publications/healthcare-data-protection-in-the-uae.html (403) (search results)
- UAE e-invoicing: https://kpmg.com/ae/en/insights/tax-insights/implementation-of-the-electronic-invoicing-system-in-the-uae.html ; https://www.grantthornton.ae/insights/articles2/e-invoicing-in-the-uae-legal-foundations-phased-rollout-and-strategic-implications/ (search results)
- UAE healthcare VAT: https://gulfnews.com/your-money/taxation/will-health-care-services-be-taxed-in-uae-1.2145772 ; https://bcl.ae/blogs/zero-rated-vat-uae/ (search results)
- India GST on health care: https://taxguru.in/goods-and-service-tax/gst-health-care-services.html (search result)
- Qatar PDPPL: Clyde & Co, "Regulatory guidelines on the Qatar Personal Data Protection Law", Emma Higham and Lee Keane, 15 Mar 2021: https://www.clydeco.com/en/insights/2021/03/new-regulatory-guidelines-on-the-qatar-persona-1 ; CRA spam regulation consultation: https://www.telecomreview.com/?p=1535 (search result)
- Kuwait DPPR: Access Partnership, 19 Mar 2024: https://accesspartnership.com/access-alert-kuwaiti-regulator-introduces-new-data-protection-regulation ; Kuwait SMS rules: https://www.sent.dm/en/resources/sms-compliance/kuwait-sms-guide ; https://d7networks.com/sms/kuwait/sms-regulations/ (search results)
- Qatar and Kuwait VAT: https://www.vatupdate.com/2026/07/24/kuwait-keeps-vat-off-the-table-no-adoption-in-the-2026-2030-fiscal-plan/ ; https://www.fiscal-requirements.com/news/5769-qatar-vat-status (search results)
- Saudi: CST, Regulations for Curbing SPAM Messages and Calls, Decision 493/1444, 17/10/2022: https://www.cst.gov.sa/en/regulations-and-licenses/regulations/Document-522 (page saved in `features-work/dl/cst/`); Latham & Watkins, December 2023: https://www.lw.com/en/insights/2023/12/Saudi-Arabias-data-protection-law-enters-into-force (search result)
- Meta, WhatsApp template guidelines (no date shown): https://developers.facebook.com/docs/whatsapp/updates-to-pricing/new-template-guidelines
- Microsoft, Azure Speech language support, updated 10 Sep 2026: https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=stt
- UAE region availability: https://learn.microsoft.com/en-us/answers/a/1445919 ; https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-global-cross-region-inference-for-anthropics-claude-models-in-the-middle-east-regions (search results; conflicting, see §13)

**The founder's references:** `/Users/althameem/Marketlube website/source-media/dental-refs/ref-1.png` to `ref-6.png`, viewed with the Read tool, 11 Oct 2026, about 02:05 IST.
