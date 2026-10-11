# Lintora feature map: the construction ERP (features stage, 11 Oct 2026)

> **Name note:** the product name is not chosen yet. This file says "Lintora" or "the construction ERP". "Ask Lintora" is the AI chat add-on.

**What this is.** The features stage of the construction ERP proposal. Lintora is software that Marketlube, a growth partner in Calicut (Kozhikode), Kerala, will build for construction companies in India (Kerala first) and the GCC (UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain). It serves contractors, builders and developers, and interior fit-out firms, plus their clients, staff, subcontractors and suppliers. This file maps every area into one module tree, tags each feature **core**, **add-on** or **later**, lists 50 starter automation rules, sets out how the client portal shows live CCTV and money, and lists what the founder's brief did not name.

**How it was made.** Researched and written on Sunday 11 Oct 2026 by one researcher of the planning team. Method and limits are in §1. Only this file was written. Planning only.

**House rules.** Lintora does not exist yet. It is a system we build for each company from a ready design, scope and price, never a product with users. No invented clients, figures, reviews or certifications. Plain, easy English. No "best", "top" or "#1" in any title. Marketlube is a "growth partner", never anything else. No prices of other products in this file (the pricing file does prices).

---

## 0. The short version

1. **25 modules and 380 features** (§5, counts in §5.26): **279 core, 72 add-on, 29 later.** Plus 50 starter automation rules (§6), of which 45 run in the core. (Before the review of 11 Oct 2026 it was 367: 267, 71 and 29. The review retagged the Gulf rows to one meaning of the Gulf pack, settled the worker languages, and added 13 rows: §5.24's note, §5.26, §5.27.)
2. **Every ask in the brief is in the core:** leads and CRM, projects with **their own board for each team** (civil, MEP, finishing, procurement, design, sales or any team the company adds), accounts, automations, WhatsApp updates, the client login portal (work status, **live view from the site's own CCTV**, amounts paid, **where the money went** by package and by cost type, change order approvals), estimating and preconstruction, procurement and subcontractors, equipment and fleet, and workforce, payroll and HR (§2 maps each ask).
3. **What the brief missed (§9):** change orders and variations, RFIs and submittals, drawing control, daily progress reports, quality and safety, snag lists and handover, permits, warranty and defect liability, material reconciliation and wastage, site petty cash, retention and advances, tax deductions on contractor bills, real estate sales and RERA reports for developers, cash flow, multi-company, roles, audit log, offline mode and worker languages. Most go in the core; developer sales and RERA are an add-on.
4. **Boards that hand work across teams.** The tools we read keep one task list per project (Fieldwire shows kanban, Gantt and calendar views of one task list [search extract]). Lintora gives each team its own board inside each project, and a card moves from civil ("ready for MEP") to the MEP board on its own (TB-05). We saw this in none of the products we read.
5. **The client sees the truth, set by the contract.** On a cost-plus or owner's project, the portal shows real spend with bills. On a lump sum or item-rate contract, it shows value of work done by package and what was billed and paid, never the contractor's own margins (§8).
6. **Live view without new cameras.** Most sites already have a Hikvision, CP Plus or Dahua recorder (NVR). A small relay box on site pulls the camera's RTSP stream and sends it out to our server only while someone is watching; snapshots every 10 to 30 minutes build a time-lapse. Audio is always off; the client sees only their own project, in site hours (§7).
7. **WhatsApp is the main channel** for clients, staff, subcontractors and suppliers, through the official WhatsApp Business Platform. Every template is tagged utility or marketing; marketing needs a recorded opt-in (§6.2).
8. **Kerala and the Gulf built in:** GST, TDS and GST TDS on contractor bills, UPI, RA bills and measurement books, Kerala's K-SMART permits, guest worker (Athidhi) and BOCW fields, English, Malayalam and Hindi on the site app and the wage slip. For a Gulf company, the core holds VAT tax invoices in the company's currency, three-decimal dinars and a bilingual Arabic and English invoice and receipt; the Gulf payroll pack (one country: WPS or Mudad file, gratuity, midday break windows) and Arabic screens are priced add-ons; e-invoicing connections are quoted (§5.24's note; `pricing.md` §5.15).
9. **The gap (§10):** global suites are deep but are sold for large firms and lead with English, AIA billing or FIDIC paperwork; the Indian apps we read are site apps (attendance, materials, expenses) or older ERPs; we found none that joins team boards, a client portal with live CCTV and money, and WhatsApp-first rules.

---

## 1. Method and how to read this file

**What we did.** WebSearch on 11 Oct 2026 for each named product and for Indian and Gulf vendors, then for the rules a construction system must follow (RERA, GST, labour codes, WPS, midday break, e-invoicing, CCTV laws) and for how site cameras reach a web app. We first tried to open vendor pages directly. **Every fetch failed** from this environment: WebFetch returned "getaddrinfo ENOTFOUND" for www.procore.com and www.getpowerplay.in, and curl to www.procore.com was refused by the network proxy (HTTP 403). So **every outside fact in this file was read from search result text** that quotes vendor pages, help centres, law firm notes, news and review listings. Those facts carry **[search extract]**. Facts we could not confirm carry **[verify]**. Our own reasoning carries **[ours]**. A later stage should open the pages from a normal browser before anything is printed on the site.

| Mark | Meaning |
|---|---|
| **C** (core) | In the base build. A construction company cannot run well without it, or the brief asked for it. |
| **A** (add-on) | Priced on top, or quoted where the notes say so: AI, the Gulf payroll pack, Arabic screens, developer sales, heavier modules, extra apps, hardware links, worker languages beyond English, Malayalam and Hindi. |
| **L** (later) | Phase 2 or 3, or on request. |
| **Seen at** | Products where search results showed the feature (codes in §3). All "Seen at" notes rest on §3's [search extract] notes. "None seen" means not in what we read, not proof that no product has it. |

---

## 2. The founder's asks, mapped

| The brief said | Where it lives in Lintora | Tag |
|---|---|---|
| Manage leads | Leads and CRM (LD), §5.2 | C |
| Manage projects | Projects and schedule (PJ), §5.4; daily progress (DP), §5.6 | C |
| Projects with their own boards for each team | Team boards (TB), §5.5 | C |
| Manage accounts | Accounts (AC), §5.15 | C |
| Automations | Automations (AU), §5.19, and 50 starter rules, §6 | C |
| WhatsApp updates | WhatsApp and messages (WA), §5.20, §6.2 | C |
| Client login portal | Client portal (CP), §5.17, §8 | C |
| Review work status | CP-02, CP-03, CP-12 | C |
| View live work (sourced from CCTV) | Live site view (CV), §5.18, §7 | C |
| View accounts and amounts paid by clients | CP-05, CP-08, CP-19 | C |
| Where that cost went, cost breakdown | CP-06 and §8 (by package and by cost type) | C |
| 3. Estimating and preconstruction | Estimating and preconstruction (ES), §5.3 | C |
| 4. Supply chain, procurement and subcontractor management | Procurement (PR), §5.10; site stores (ST), §5.11; subcontractors (SC), §5.12 | C |
| 5. Equipment and fleet management | Equipment and fleet (EQ), §5.13 | C |
| 6. Workforce, payroll and HR | Workforce, payroll and HR (HR), §5.14 | C (India); Gulf payroll as the Gulf payroll pack, one country (A) |
| "Make sure if I missed something, then add it" | §9, 40 items, each with why and a tag; §5.27, 12 more after the review | mixed |
| Great UI and UX, Poppins | Outside this file (brand and screens files). §12 lists 17 demo screens; the build shows sixteen (`screens.md` §3; `plan.md` §4) | |

---

## 3. Products studied (competitor feature scan)

All read 11 Oct 2026 as search result text (§1). What each covers, from what we read. No prices here.

### 3.1 Global

| Code | Product | Who it is for | What it covers (from what we read) |
|---|---|---|---|
| PCR | Procore | General contractors, owners, specialty trades | Groups its tools as Project Management (RFIs, submittals, drawings, meetings), Quality and Safety (inspections, observations, incident reporting) and Financials (budgets, change orders, commitments, invoicing) [search extract]. Daily log with weather, workforce, deliveries, inspections, accidents, visitors [search extract, user review]. Bid invitations, bid forms and side-by-side bid comparison; timecards in the field app [search extract]. AI layer "Helix" with ready-made agents and an Agent Builder; July 2026 release notes describe a "Digital Coworker" package [search extract]. Opened a MENA office in Dubai in Sep 2022 after a 2021 expansion with Mubadala [search extract]. |
| ADK | Autodesk Forma Build (was Autodesk Build, in Autodesk Construction Cloud) | Contractors and owners | Autodesk Construction Cloud was renamed Autodesk Forma, effective 24 Mar 2026; Autodesk Build became Forma Build; the platform itself did not change [search extract]. RFIs and submittals linked; a field issue turns into an RFI; submittals sync to mobile for offline use; cost management with budgets, change orders, payment applications and forecasts; a change can be raised from an RFI; daily reports [search extract]. |
| ACX | Oracle Aconex | Owners, consultants and contractors on large projects | Mail (one project inbox for all correspondence), Documents with version control and review comments, Field (ITPs, inspections, daily reports, punch lists), Models (3D, 2D, point clouds), Supplier Documents (shows missing and overdue supplier documents), Cost (contracts, changes, payments) [search extract, Oracle help pages]. Gulf job adverts in Abu Dhabi, Dubai and Riyadh ask for Aconex transmittals, submittals and workflows [search extract]. |
| P6 | Oracle Primavera P6 | Planners on large projects | Critical path scheduling, many stored baselines, resource levelling and histograms, activity codes, earned value (CPI, SPI) [search extract, third-party guides]. A Qatar Ashghal project profile shows P6 schedules sent weekly and monthly [search extract]. |
| BTR | Buildertrend | Home builders and remodellers | Lead tracking (web form, Excel import, mobile), proposals with e-sign, bids, takeoff on uploaded plans, estimates that flow into the budget, purchase orders and bills, time clock, daily logs with voice-to-text, to-dos and punch lists, change orders, selections with deadline alerts, a client portal (selections, messages, approvals, e-signatures, online payments), warranty claims tracked through the portal [search extract]. |
| FWR | Fieldwire (Hilti) | Field teams | Plans on web and mobile with versions and offline markups; tasks by plan and trade shown as kanban, Gantt or calendar from one task list; punch lists on the drawing; inspections; forms for daily reports, timesheets, inspection requests and RFIs; PDF and CSV reports [search extract]. |
| RIB | RIB Software (RIB 4.0, iTWO costX, RIB Candy) | Estimators and enterprise contractors | Procurement from needs assessment to quotation requests, price comparison, orders, delivery notes and invoice checks; links to BIM 5D and estimating [search extract, RIB page]. costX: 2D takeoff, 5D BIM, spreadsheets live-linked to drawings [search extract]. Candy: takeoff, estimating, planning, subcontract management, forecasting, cash flow, on-site valuations, earned value [search extract]; listed at a RICS event in Saudi Arabia for takeoff and estimates [search extract]. |
| TVP | Trimble Viewpoint (Vista, Spectrum) | Mid to large contractors | Accounting-first ERP: job cost with committed cost, change orders and payroll burden, budget entry, cost to complete; payroll with time capture; equipment ownership cost, use, maintenance and charge-out to jobs; a reviewer says equipment rentals are weak [search extract]. |
| SGE | Sage (Intacct Construction, 300 CRE) | Contractors in the US and UK | Job costing, progress billing by milestone or percent complete, retainage withheld on each bill, AIA-style billing [search extract]. |
| TGL | Togal.AI | Estimators | AI takeoff of areas, lines and counts on drawings, for an estimator to check; no pricing inside; exports quantities to estimating tools [search extract, Togal help centre]. |
| CAM | Construction camera services: EarthCam, OxBlue, Evercam | Contractors, owners | OxBlue: time-lapse and real-time images, a Procore link since 2014. EarthCam: images in Procore daily logs; AI object recognition for visual audits (2021). Evercam: live view, time-lapse, 4K recordings, BIM compare, a "gate report" of vehicles in and out, links to Procore, Autodesk, Bentley [search extract]. |
| BDT | Buildots | Large contractors | Helmet-mounted 360 cameras; AI compares site progress against the BIM schedule; links to Procore and P6 [search extract]. No Gulf project found [search extract]. |

### 3.2 India

| Code | Product | Who it is for | What it covers (from what we read) |
|---|---|---|---|
| PWP | Powerplay | Builders, contractors, site teams | "Mobile-first, vernacular" site app (investor profile); labour attendance to payroll; GPS time clock; material requests, purchases and inventory; daily progress reports; tasks and issues; budgeting and BOQ; vendor payments and daily expenses for owners [search extract]. Vendor case studies say it replaced WhatsApp for site talk [search extract]. |
| ONS | Onsite (Onsite Teams, Delhi) | Contractors | Tasks, labour, raw material, site expenses, attendance, design viewing, progress and analytics reports ("a digital construction diary") [search extract]. |
| RDH | RDash | Builders, developers, fit-out firms | From pre-sales to handover: CRM (leads, client quotations, prospect to project), activity schedules, design files, BOQs, daily progress reports, site surveys, snag lists, variations, progress claims, approval hierarchies "that follow Indian construction practice" [search extract, vendor copy]. |
| HRS | Highrise ERP (Kanix Infotech) | Contractors and builders | Estimation from CAD drawings, PERT/CPM scheduling, cost control at budget, estimate and actual, re-estimate at latest market rates; contractor registration and grading, tenders and bids, comparative statements, work orders; purchase and inventory, quality control, sales, accounts, HR, lease and tender management [search extract, vendor copy]. |
| SER | StrategicERP (Mumbai) | Builders and developers | Construction management, real estate ERP and real estate CRM modules; billing, liaison and engineering modules; mobile apps [search extract]. Booking and demand letter features not confirmed for this vendor [search extract]. |
| FRV | Farvision ERP (Gamut Infosystems) | Real estate and infrastructure companies | Web ERP joining finance, sales, procurement and inventory; "implemented in several hundred companies" (vendor text) [search extract]. |
| KYR | Kyro | Contractors (listed on Capterra India; origin [verify]) | Voice updates from the field "in any language"; OCR to help build schedules; plan markups; punch lists; photos; change orders; timesheets [search extract]. A reviewer reports sync trouble on weak LTE [search extract]. |
| SRX | Sirex | Contractors and builders | Worker and staff attendance; wages due against wages paid; a register, attendance record and running bill account for each subcontractor; petty cash, expenses, vendor bills and client invoices per site [search extract, launch news]. |
| SXP, HJB | SiteExpensify; HajariBook | Small contractors | Labour, attendance, salary, petty cash, vendors, procurement, inventory (SiteExpensify); labour attendance, materials and petty cash (HajariBook) [search extract]. |
| SLD | Sell.Do | Real estate developers and channel partners | Lead capture from portals and ad platforms, site visit slots and WhatsApp reminders, live unit inventory, bookings, booking forms and allotment letters, channel partner logins and commissions [search extract, mostly vendor pages]. |
| BNB | Brick & Bolt customer app (a builder's own app, not software for sale) | Home owners | Progress, deliverables, payments, queries, inspection and weekly reports; invoices approved in the app [search extract, vendor app listing and blog]. Its blog contrasts this with "WhatsApp photos" [search extract]. |
| KER | Kerala sellers: Buildsmart (Astral Ites LLP); CloudHouse Technologies (custom ERP builds, Thrissur) | Kerala builders | Listings only, no feature detail we could check [search extract]. A Kochi builder is hiring an ERP coordinator for a construction ERP rollout [search extract]. |
| Others | CONWORX (Concord ERP, named for Delhi NCR civil contractors), Ramco, PlanSwift (takeoff) | | Named in Indian roundups by a site that sells consulting [search extract]; not studied further. |

### 3.3 Vendors seen in the GCC

| Code | Product | What it covers (from what we read) |
|---|---|---|
| EPR | ePROMIS (ePROMIS MEA) | Cost reporting, profitability, progress, budget control, earned value, cost-value reconciliation, subcontract management; at UAE contractors also procure to pay, inventory, assets, HR and payroll, VAT compliance, multi-company [search extract, Middle East Construction News]. |
| XPD | Xpedeon | Accounts, procurement, contract and change order management, cost-value reconciliation, supply chain, subcontracting, site mobile app; syncs subcontract work orders and payment certificates with Procore [search extract]. A Jeddah job advert asks for Xpedeon implementation skills [search extract]. |
| FBT | FirstBit ERP | Sold to mid-size contractors in the UAE and GCC by subscription (vendor's own blog) [search extract]. Its guide names VAT reports, WPS payroll files, BOQ and progress billing as UAE must-haves [search extract]. |
| ZEP | Zepth | Dashboard across projects, cost control, inspections, video calls; a 2026 "AI operating system" press release (Dubai dateline) says AI co-workers forecast delays, cost overruns and claims, across the GCC, India and the Americas [search extract]. |
| WHT | WhiteHelmet (Saudi, a KAUST company) | Remote monitoring of works, documenting construction stages, site inspections; won a 2023 award [search extract]. |
| CNS | Construcllo (Jordan) | Called "the first Arabic construction management software"; tendering to handover [search extract]. |
| Also seen | Procore (Dubai office), Oracle Aconex and Primavera P6 (asked for in Gulf job adverts), RIB Candy (Saudi RICS event), Microsoft Dynamics partners selling contracting ERPs in Dubai | [search extract] |

**What the set tells us.** The global suites are deep in document control, RFIs, cost and compliance, but they lead with US or FIDIC paperwork and English. The Indian apps are strong on the site (attendance, materials, petty cash) and weak on the client side. Developer tools (Sell.Do, Farvision, StrategicERP) handle bookings, not the site. Only one consumer-facing example (a builder's own app, BNB) shows payments and progress to the home owner. Nobody in what we read joins team boards, a client portal with live CCTV and a cost breakdown, and WhatsApp-first automations, with Indian and Gulf money and labour rules.

---

## 4. The module tree

```
Lintora
├── Home (HM): projects at a glance, money cards, alerts, approvals, follow-ups, labour on site
├── Leads and CRM (LD): capture, pipeline, site visits, quick estimate, proposal, won to project
├── Estimating and preconstruction (ES): BOQ, rate analysis, cost library, takeoff, tender,
│                                        payment stages, permits, baseline budget
├── Projects and schedule (PJ): WBS, Gantt, milestones, look-ahead, delays, health, close-out
├── Team boards (TB): a board per team per project, hand-offs, dependencies, client-visible cards
├── Site diary and daily progress (DP): DPR, photos, hindrances, pour register, monthly report
├── Drawings, documents, RFIs, submittals (DC)
├── Change orders and variations (CO): cost and time impact, client e-approval, selections
├── Quality, safety and snags (QS): checklists, hold points, NCRs, HSE, permits to work,
│                                    snag list, handover, warranty and defect liability
├── Procurement and supply chain (PR): material request, RFQ, comparison, PO, GRN, 3-way match
├── Site stores and materials (ST): issue to work, transfers, reconciliation, wastage, returnables
├── Subcontractors (SC): work orders, measurement, RA bills, retention, back-charges, compliance
├── Equipment and fleet (EQ): register, hours, fuel, maintenance, hire-in, documents, GPS
├── Workforce, payroll and HR (HR): workers, attendance, gangs, wages, payroll, compliance
├── Accounts (AC): client billing, retention, advances, GST and TDS, payables, petty cash,
│                  project cost, cost to complete, cash flow, P&L
├── Real estate sales (RE) [add-on]: units, bookings, payment plans, demand letters, RERA
├── Client portal (CP): status, live view, money, where it went, approvals, documents
├── Live site view (CV): cameras per project, on-demand live, snapshots, time-lapse, privacy
├── Automations (AU): When, If, Send, At; run log; guards
├── WhatsApp and messages (WA): official API, templates, shared inbox
├── Reports (RP)
├── Company, roles and audit (AD)
├── Site app, offline and languages (MB)
├── Settings and country packs (SG)
└── Ask Lintora (AI) [add-on]
```

**A project's journey through Lintora:** enquiry on WhatsApp or the website (LD) → site visit and requirement → quick estimate, then BOQ and quotation (ES) → won: the estimate becomes the budget and the payment stages become the billing plan (PJ, AC) → boards for each team (TB) → daily progress from site (DP), materials ordered and received (PR, ST), subcontractors measured and paid (SC), labour and machines logged (HR, EQ) → milestones reached, client billed and paid (AC) → the client follows it all, live, on the portal and WhatsApp (CP, CV, WA) → snags, handover and the defect liability period (QS).

---

## 5. Feature tables, module by module

### 5.1 Home (HM)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| HM-01 | Owner's home: every project as a card with % done, days ahead or behind, budget used, money to collect | C | ZEP (dashboard across projects), PWP (many projects) | |
| HM-02 | Money cards: received this month, still to receive (with ageing), to pay this week, cash and bank today | C | none seen as one set | |
| HM-03 | Alerts strip: delays, cost overruns, low stock for planned work, expiring permits and documents, safety incidents, cameras offline | C | none seen as one strip | |
| HM-04 | Approvals inbox: material requests, POs, bills, change orders, petty cash, leave waiting for me | C | RDH (approval hierarchies) | one place to approve |
| HM-05 | Follow-ups widget: today's calls and messages (new leads, clients with dues, late suppliers, open RFIs), one tap to call, WhatsApp, mark done | C | none seen | fed by rules and people |
| HM-06 | Home per role: PM (my projects), site engineer (today's tasks, DPR), purchase (open requests), accounts (bills due), HR (attendance), sales (leads) | C | none seen | |
| HM-07 | Labour on site today, by site and trade, from attendance | C | PWP, ONS | |
| HM-08 | Cash flow for the next 8 weeks: expected client receipts against planned payments | C | RIB (Candy: cash flow) | |
| HM-09 | Owner's evening summary on WhatsApp | C | none seen | rule AR-29 |
| HM-10 | Company switcher with group totals | A | EPR (multi-company) | with AD-02 |
| HM-11 | Sites on a map with status colours | L | none seen | |

### 5.2 Leads and CRM (LD)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| LD-01 | Lead capture: website form, Meta and Google lead ads, WhatsApp, calls, walk-ins, referrals | C | SLD (portals, Meta and Google lead ads), BTR (web form, Excel import, mobile) | |
| LD-02 | Lead record: name, phone, plot location (map pin), plot size, work type (house, villa, commercial, fit-out, renovation), budget range, start date, source | C | general | |
| LD-03 | Pipeline board: new, contacted, site visit, requirement taken, estimate sent, negotiation, won, lost (stages editable) | C | BTR, RDH | |
| LD-04 | Auto-assign by rule (area, work type, turn by turn) | C | none seen named | |
| LD-05 | Calls, WhatsApp messages and notes on one lead timeline; tap to call | C | SLD (WhatsApp link) | |
| LD-06 | Site visit and plot inspection booking with reminders, GPS check-in and plot photos | C | SLD (visit slots, reminders) | rule AR-03 |
| LD-07 | Requirement sheet: floors, rooms, built-up area, finish level (standard, premium, luxury), sketches | C | none seen named | |
| LD-08 | Quick estimate from a rate per sq ft or sq m by finish level, before the full BOQ | C | none seen named | how Kerala builders quote first [ours] |
| LD-09 | Proposal PDF on letterhead: scope, specs, payment stages, validity; accept by e-sign or WhatsApp link | C | BTR (proposals, e-sign), RDH (client quotations) | |
| LD-10 | Lost reasons (price, time, chose another builder, plot or loan issue) with a report | C | general | |
| LD-11 | Won lead becomes a project in one step: estimate to budget, payment stages to billing plan | C | RDH (prospect to project), BTR (estimate flows to budget) | |
| LD-12 | Duplicate check by phone number | C | general | |
| LD-13 | Consent per channel (WhatsApp, SMS, email, calls, marketing) with date and source | C | none seen this detailed | |
| LD-14 | Referral tracking (client, architect, engineer) with a thank-you rule | C | SLD (who sourced a lead) | |
| LD-15 | Sales targets, conversion by person and by source | C | general | |
| LD-16 | Architects and consultants as partners, with jobs referred | A | SLD (channel partners) | |
| LD-17 | Drip messages for cold leads (marketing, opt-in only) | A | none seen | rule AR-05 is the single core step |
| LD-18 | Tender register for company and government work: notice, due date, earnest money deposit, documents, result | A | HRS (tender management) | |
| LD-19 | Lead scoring by AI | L | SLD (AI lead scoring, per a profile) | |

### 5.3 Estimating and preconstruction (ES)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| ES-01 | BOQ builder: packages, items, unit, quantity, rate, amount | C | HRS, RIB, RDH | |
| ES-02 | Rate analysis per item: materials, labour, equipment, overhead and profit | C | HRS (estimation and costing), RIB (Candy estimating) | |
| ES-03 | Cost library: the company's own items and rates; items from CPWD DSR or Kerala PWD schedules loaded where the company uses them | C | none seen named | DSR 2023 and Kerala PWD SOR exist [search extract]; the company loads its own copy |
| ES-04 | Material and labour rate list with date, supplier and district; re-price open estimates to today's rates | C | HRS (re-estimate at latest market rates) | |
| ES-05 | Estimate templates by job type (house, villa, G+3 commercial, office fit-out, kitchen) | C | none seen named | |
| ES-06 | Versions and side-by-side compare (v1, v2, client's changes) | C | none seen named | |
| ES-07 | Margin view: cost, overhead %, profit %, tax, price; warning below the lowest allowed margin | C | none seen named | |
| ES-08 | Specification options (tile, sanitary, electrical, paint levels) with the price difference | C | BTR (selections) | feeds CO-10 |
| ES-09 | Client quotation from the estimate: package totals only, internal rates hidden | C | RDH | |
| ES-10 | Payment stage plan from the estimate (advance, foundation, plinth, each slab, brickwork, plaster, finishing, handover) | C | none seen named | |
| ES-11 | Tender pricing: import the client's BOQ from Excel, price it, export in the client's format | C | HRS (tenders), RIB | |
| ES-12 | Excel import and export of any BOQ | C | general | |
| ES-13 | Estimate approval: the QS prepares, a manager approves above a set value | C | general | |
| ES-14 | Baseline budget: the approved estimate becomes the project budget by package and cost type | C | BTR (estimate to budget), TVP (budget entry) | |
| ES-15 | Preconstruction checklist: survey, soil test, drawings, structural design, permit, utilities, insurance, site setup | C | none seen named | |
| ES-16 | Permit tracker: application, fees, dates, approval, expiry (Kerala K-SMART, municipality, Dubai Municipality, Saudi Balady) | C | none seen | K-SMART took over permits from 1 Jan 2024 in cities and from Apr 2025 in panchayats [search extract] |
| ES-17 | Supplier and subcontractor quotes inside the estimate (three quotes, pick one) | A | PCR (bid comparison), BTR (bids) | |
| ES-18 | Quantity takeoff on PDF drawings (area, length, count), linked to BOQ lines | A | BTR (takeoff), RIB (costX 2D) | |
| ES-19 | Cost per sq ft benchmark from the company's past projects | A | none seen | |
| ES-20 | AI-assisted takeoff that drafts quantities for an estimator to check | L | TGL | AI drafts, a person confirms |
| ES-21 | BIM model quantities (IFC) | L | RIB (5D BIM) | |
| ES-22 | Value engineering options with savings | L | none seen | |

### 5.4 Projects and schedule (PJ)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| PJ-01 | Project record: client, site address and map pin, contract type (lump sum, item rate, cost plus, labour only), value, dates, team | C | general | contract type drives CP-06 |
| PJ-02 | Work breakdown: packages, activities, tasks, linked to BOQ items | C | P6, HRS | |
| PJ-03 | Gantt schedule with links, critical path, baseline against actual | C | P6 (CPM, baselines), HRS (PERT/CPM), RDH (activity schedule) | |
| PJ-04 | Milestones tied to payment stages and client updates | C | none seen named | |
| PJ-05 | % done per activity from the quantities in daily reports | C | PWP, RDH | |
| PJ-06 | Look-ahead: the next two weeks' tasks with labour and material needed | C | none seen named | drives AR-35 |
| PJ-07 | Delay log with cause (rain, client decision, drawing, material, labour, permit) and days | C | none seen named | evidence for time claims |
| PJ-08 | Project health: schedule, cost and cash as red, amber, green | C | P6 (SPI, CPI), EPR (earned value) | |
| PJ-09 | Project team and roles per project | C | general | |
| PJ-10 | Project calendar: holidays, Friday weekends in the Gulf, monsoon, midday break windows | C | none seen named | |
| PJ-11 | Blocks and phases (Tower A, Villa 1 to 20, Floor 3) | C | none seen named | |
| PJ-12 | Project templates: copy a past project's WBS, boards and checklists | C | general | |
| PJ-13 | Close-out checklist: as-builts, manuals, warranties, final account, retention release | C | FWR (closeout reports) | |
| PJ-14 | Resource view: labour and machines needed against available, by week | A | P6 (resource histograms) | |
| PJ-15 | Earned value report (planned value, earned value, actual cost) | A | P6, EPR, RIB (Candy) | |
| PJ-16 | Import and export Primavera P6 (XER) and MS Project files | L | P6 | large Gulf clients ask for P6 schedules [verify] |

### 5.5 Team boards (TB)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| TB-01 | Each project has its own boards, one per team: civil, MEP, finishing, procurement, design, sales handover, safety, or any team the company adds | C | none seen per team per project | the brief's ask |
| TB-02 | Views of the same tasks: kanban, list, calendar, Gantt | C | FWR (kanban, Gantt, calendar from one task list) | |
| TB-03 | Task card: title, location (block, floor, room, grid), assignee, due date, checklist, photos, drawing pin, linked BOQ item | C | FWR (tasks on plans with priority, due date, assignee) | |
| TB-04 | Columns set per team (MEP: conduits, first fix, testing, second fix, commissioning) | C | none seen | |
| TB-05 | Hand-off between teams: civil marks "ready for MEP" and the card appears on the MEP board with photos | C | none seen | rule AR-22 |
| TB-06 | Links across boards (plaster waits for conduits) with a warning if started early | C | none seen named | |
| TB-07 | Comments, mentions, voice notes, before and after photos | C | KYR (voice updates) | |
| TB-08 | Photos stamped with time, GPS and the user | C | none seen named | trust in site photos |
| TB-09 | Blocked flag with a reason (waiting for drawing, material, client decision) that opens a follow-up | C | none seen named | |
| TB-10 | Team lead view: my team's cards across all projects | C | none seen | |
| TB-11 | Board templates by job type | C | general | |
| TB-12 | "Show to client" switch on a card, so it appears on the portal timeline after PM approval | C | none seen | |
| TB-13 | Recurring cards (curing every day for 7 days, weekly safety walk) | C | none seen named | |
| TB-14 | Card moves can fire rules (AU) | C | none seen | |
| TB-15 | Subcontractor guests who see only their own cards | A | PCR (deficiencies sent to subcontractors) | with SC-10 |
| TB-16 | Workload: cards per person per day | A | FWR (crew scheduling) | |

### 5.6 Site diary and daily progress (DP)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| DP-01 | Daily progress report (DPR) on the phone: work done with quantities, labour by trade, machine hours, materials in and used, weather, visitors, hindrances, photos | C | PCR (daily log), ADK, BTR, PWP, RDH, ACX (Field) | |
| DP-02 | Works offline and sends when the network returns | C | FWR (offline markups), ADK (offline submittals) | MB-02 |
| DP-03 | PM approves the DPR; client updates are built from approved DPRs only | C | none seen | |
| DP-04 | Photo diary with time, GPS and location tags | C | general | |
| DP-05 | Hindrance register: what stopped work, how long, whose side | C | none seen named | |
| DP-06 | Concrete pour register: grade, quantity, slump, cubes taken, 7-day and 28-day results | C | none seen named | |
| DP-07 | Site instructions from the consultant or client, with photo or signature | C | none seen named | |
| DP-08 | Visitor log | C | PCR (visitors in daily log) | |
| DP-09 | Monthly progress report PDF from the month's DPRs (for clients, banks, RERA) | C | none seen named | |
| DP-10 | DPR from a voice note: AI fills the fields for the engineer to check | A | KYR (voice), BTR (voice-to-text) | with AI |
| DP-11 | Weather filled in from a weather service, with manual change | A | PCR (weather in daily log) | |
| DP-12 | 360 photos and drone images pinned to the plan | L | BDT (360 cameras) | |

### 5.7 Drawings, documents, RFIs and submittals (DC)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| DC-01 | Drawing register: discipline, number, title, revision, date, status (for approval, for construction, superseded) | C | FWR, ACX, ADK | |
| DC-02 | Site sees only the latest "for construction" revision; older ones are marked superseded | C | FWR (versions) | stops building from old drawings |
| DC-03 | Drawing viewer on the phone with markups and pins for tasks and snags | C | FWR | |
| DC-04 | Project document library: contract, permits, approvals, soil report, insurance, warranties | C | general | |
| DC-05 | RFIs: question, drawing reference, photo, due date, answer, "cost or time impact" flag | C | PCR, ADK | |
| DC-06 | An RFI with impact opens a change order | C | ADK (change from RFI), PCR | |
| DC-07 | Submittals: material approval requests (tile sample, pump data sheet) with status approved, approved as noted, rejected | C | ADK, PCR, ACX | |
| DC-08 | Meeting minutes whose action points become board cards | C | PCR (meetings) | |
| DC-09 | Expiry reminders for permits, insurance, NOCs and guarantees | C | none seen named | rule AR-26 |
| DC-10 | Handover pack: as-built drawings, manuals, warranties | C | ACX (handover documents in Gulf job adverts) | |
| DC-11 | Transmittals: formal issue of documents with a register and acknowledgement | A | ACX (transmittals) | GCC consultant work |
| DC-12 | Consultant and architect logins to answer RFIs and review submittals | A | ACX | |
| DC-13 | Correspondence register (letters in and out with reference numbers) | A | ACX (Mail) | |
| DC-14 | BIM model viewer | L | ACX (Models), ADK | |

### 5.8 Change orders and variations (CO)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| CO-01 | Change request from the client, the site or an RFI: what, why, drawings, photos | C | BTR, PCR, ADK, RDH (variations) | |
| CO-02 | Cost and time impact: BOQ lines added or removed, rates, days added | C | PCR, ADK | |
| CO-03 | Client approval on the portal or a WhatsApp link: e-sign with name, time and device | C | BTR (approvals, e-signatures) | rule AR-09 |
| CO-04 | "No work before approval": a warning when a card linked to an unapproved change starts | C | none seen | stops unpaid extra work |
| CO-05 | An approved change updates contract value, budget, payment stages and schedule | C | TVP (change orders feed job cost), SGE (approved changes on bills) | |
| CO-06 | Change register: pending, approved, rejected, with totals | C | PCR | |
| CO-07 | Back-to-back change to the subcontractor | C | XPD (contract and change management) | |
| CO-08 | Extra items and quantity changes on item-rate contracts | C | none seen named | |
| CO-09 | Client selections (finishes) with the price difference raising a change | C | BTR (selections) | rule AR-10 |
| CO-10 | Claims log (extension of time, cost claims) with links to delays, hindrances and letters | A | ZEP (claims forecast) | |

### 5.9 Quality, safety and snags (QS)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| QS-01 | Inspection checklists by activity (shuttering, steel, pour, block work, plaster, waterproofing, wiring) | C | PCR, ACX (ITPs), FWR | |
| QS-02 | Hold points: the next card waits until the inspection passes | C | ACX (ITPs) | rule AR-24 |
| QS-03 | Non-conformance reports with cause, fix and close-out photos | C | PCR (deficiencies), HRS (quality control) | |
| QS-04 | Material test register (cubes, steel certificates, soil compaction) | C | none seen named | |
| QS-05 | Snag list on drawings with photos, assignee and due date; the client can add snags at handover through the portal | C | RDH (snag lists), FWR (punch), PCR, BTR (punch lists) | |
| QS-06 | Safety observations and toolbox talks with attendance | C | PCR (observations) | |
| QS-07 | Incident and near-miss reports: photos, person, first aid, cause, actions | C | PCR (incident reporting) | rule AR-25 |
| QS-08 | Permit to work (hot work, height, excavation, confined space) with approval and expiry | C | none seen named | |
| QS-09 | PPE issued per worker | C | none seen named | |
| QS-10 | Safety induction and training per worker, with expiry | C | none seen named | |
| QS-11 | Handover inspection with client sign-off | C | BTR (final walkthrough) | |
| QS-12 | Warranty and defect liability: period per project and per item, complaint log, assign, fix, close | C | BTR (warranty claims) | rule AR-18 |
| QS-13 | Legal defect windows shown on the handover record: 5 years in India (RERA s.14(3)), 10 years in the UAE (decennial liability) | C | none seen | sources in §9 |
| QS-14 | Heat rules: midday break window per Gulf country and season on the site calendar, with a water and rest log | A | none seen | Gulf payroll pack (`pricing.md` §5.5); rule AR-27 |
| QS-15 | Safety score per site and per subcontractor | A | none seen | |
| QS-16 | AI check of site photos (missing helmet) | L | PCR (photo intelligence) | |

### 5.10 Procurement and supply chain (PR)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| PR-01 | Material request (indent) from site, linked to the BOQ item and card, with a need-by date | C | PWP (material requests), RIB (needs) | |
| PR-02 | Check against budget: quantity asked against BOQ quantity left; warning if over | C | none seen named | |
| PR-03 | Approval chain by value and item type | C | RDH (approval hierarchies) | |
| PR-04 | Request for quotes to several suppliers by WhatsApp or email, with a link to quote | C | RIB (quotation requests), HRS (tenders) | rule AR-31 |
| PR-05 | Comparative statement: suppliers side by side (rate, tax, freight, credit days, delivery) with the pick and the reason | C | HRS (comparative statements), RIB (price comparison) | |
| PR-06 | Purchase order PDF with terms, site, delivery dates; sent on WhatsApp | C | BTR (POs), RIB | rule AR-32 |
| PR-07 | Rate contracts for a period (cement, steel, sand, blocks) | C | none seen named | |
| PR-08 | Goods received note at site: photo of the delivery slip, vehicle number, quantity received, short, rejected | C | RIB (delivery notes), PWP | rule AR-34 |
| PR-09 | Three-way match: PO, GRN and supplier bill before payment | C | RIB (invoice check), EPR (procure to pay) | |
| PR-10 | Supplier list: GSTIN or TRN, bank, categories, documents | C | general | |
| PR-11 | Supplier rating after each delivery (time, quality, rate) | C | none seen named | |
| PR-12 | Price history per item and supplier | C | none seen named | |
| PR-13 | Quick site purchase with a bill photo for small local buys | C | ONS (site expenses), SRX | |
| PR-14 | Deliveries due today and late | C | none seen named | rule AR-33 |
| PR-15 | e-way bill number on GRNs and transfers (India; each consignment over ₹50,000) | C | none seen | GST Council flyer [search extract] |
| PR-16 | Advance to a supplier, set off against bills | C | none seen named | |
| PR-17 | Supplier portal: quote, accept PO, upload bill | L | none seen | |
| PR-18 | Imported items (Gulf fit-out) with landed cost | L | none seen | |

### 5.11 Site stores and materials (ST)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| ST-01 | Stock per site store: received, issued, balance | C | PWP (inventory), ONS | |
| ST-02 | Issue to a card, floor or activity (who took what, for which work) | C | none seen named | |
| ST-03 | Transfer between sites with a gate pass | C | none seen named | |
| ST-04 | Material reconciliation: what the work done should have used (BOQ quantity done × standard use) against what was issued, for cement, steel, sand, aggregate, blocks, tiles | C | none seen named | |
| ST-05 | Wastage % per item with an allowed limit; alert above it | C | none seen | rule AR-36 |
| ST-06 | Returnables (shuttering, scaffolding, props): count and where they are | C | none seen named | |
| ST-07 | Stock count with reasons for differences | C | general | |
| ST-08 | Reorder level per site, checked against the look-ahead | C | none seen | rule AR-35 |
| ST-09 | Client-supplied (free issue) materials kept apart | C | none seen named | |
| ST-10 | Scrap sales (steel scrap, packaging) | A | none seen | |
| ST-11 | Central yard plus site stores | A | none seen | |
| ST-12 | QR labels for tools and returnables | L | none seen | |

### 5.12 Subcontractors (SC)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| SC-01 | Subcontractor list: trade, rates, GSTIN or TRN, labour licence, insurance, bank, documents with expiry | C | SRX (register), HRS (registration and grading) | |
| SC-02 | Work orders: scope, BOQ items, rates, retention %, advance, dates | C | HRS (work orders), XPD (subcontract work orders) | rule AR-37 |
| SC-03 | Labour-only and labour-with-material contracts | C | none seen named | |
| SC-04 | Measurement book: the engineer enters measurements with photos; the QS checks | C | none seen named | Indian practice [ours] |
| SC-05 | Running (RA) bills: this bill, previous, to date; less retention, advance recovery, TDS, materials issued, back-charges | C | SRX (running bill account), XPD (payment certificates) | |
| SC-06 | Back-charges (damage, cleaning, rework) with photos | C | none seen named | |
| SC-07 | Subcontractor's labour attendance on our sites | C | SRX | |
| SC-08 | Retention ledger and release at the end of the defect period | C | SGE (retainage) | rule AR-40 |
| SC-09 | Subcontractor rating (quality, time, safety) | C | HRS (grading) | |
| SC-10 | Payment hold when insurance or labour licence has expired | C | none seen | rule AR-39 |
| SC-11 | Subcontract bids and comparison | C | PCR (bid comparison), HRS | |
| SC-12 | Payment advice on WhatsApp | C | none seen | rule AR-38 |
| SC-13 | Subcontractor app: see work orders, send bills, answer snags | A | none seen | |

### 5.13 Equipment and fleet (EQ)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| EQ-01 | Register of owned and hired machines and vehicles (excavator, crane, mixer, vibrator, generator, tipper, pickup), with photos and documents | C | TVP (equipment), EPR (assets) | |
| EQ-02 | Where it is: site allocation and transfer log | C | TVP (charge-out to jobs) | |
| EQ-03 | Daily log: hours or km (start, end), operator, work done, idle hours | C | none seen named | |
| EQ-04 | Fuel log: fuel issued, litres per hour or per km, alert on abnormal use | C | none seen named | rule AR-44 |
| EQ-05 | Maintenance: service plan by hours or km, job cards, parts, cost | C | TVP (maintenance) | rule AR-41 |
| EQ-06 | Breakdowns and downtime | C | none seen named | |
| EQ-07 | Hire-in: rate per hour, day or month, minimum hours; hire bills checked against logs | C | none seen strong (a TVP reviewer calls rentals weak) | rule AR-43 |
| EQ-08 | Machine cost charged to projects at an internal rate | C | TVP | |
| EQ-09 | Documents and expiry: insurance, fitness, permit, pollution certificate (India), registration (Mulkiya in the UAE), operator licence | C | none seen named | rule AR-42 |
| EQ-10 | Use report: working, idle and breakdown hours per machine | C | TVP (utilisation) | |
| EQ-11 | Small tools issued to workers | C | none seen named | |
| EQ-12 | Driver trips for material runs between sites | C | none seen named | |
| EQ-13 | GPS tracker link (AIS 140 devices in India, or any tracker with an API) for location and engine hours | A | fleet tracker vendors (not ERPs) | AIS 140 is required on Indian commercial vehicles [search extract] |
| EQ-14 | Hire-out to others, with billing | A | none seen | |
| EQ-15 | Depreciation per machine, to accounts | A | EPR (assets) | |

### 5.14 Workforce, payroll and HR (HR)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| HR-01 | Worker register: name, photo, trade, skill, phone, home state or country, language, ID (Aadhaar in India; passport, visa, Emirates ID or iqama in the Gulf), bank, emergency contact | C | PWP, ONS, SXP | |
| HR-02 | Attendance on the site app by the supervisor, gang by gang, with photo, GPS and time | C | PWP (GPS time clock), HJB, ONS | works offline |
| HR-03 | Gangs and labour contractors (the foreman and his workers) | C | SRX (subcontractor attendance) | |
| HR-04 | Wage rules: daily rate, piece rate, overtime, half day, night shift, holiday pay | C | PWP (payroll) | |
| HR-05 | Advances and loans, recovered from wages | C | SRX (wages due against paid) | |
| HR-06 | Weekly or monthly wage sheets, paid by bank transfer or another electronic mode, with proof; no cash wages | C | PWP, SRX, HJB | India: contractors pay wages by bank transfer or electronic mode (`rules-india.md` §3.4); Bahrain: all salaries through LMRA's WPS (`rules-gcc.md` §6.2); a bank upload file per pay run [ours] |
| HR-07 | Staff payroll (engineers, office): salary parts, allowances, leave, deductions | C | EPR, TVP | |
| HR-08 | India statutory: PF, ESI, professional tax, TDS on salary, welfare funds, registers under the four labour codes | C | none seen named | codes in force from 21 Nov 2025 [search extract] |
| HR-09 | Labour cost to project and activity (attendance × wage) | C | TVP (payroll in job cost) | feeds AC-12 |
| HR-10 | Leave and holidays per country, with approvals | C | general | |
| HR-11 | Worker documents with expiry (visa, ID, medical, safety cards) | C | none seen named | rule AR-46 |
| HR-12 | Kerala guest worker (Athidhi) registration ID and status | C | none seen | §9 |
| HR-13 | Construction worker welfare board (BOCW) registration number; 1% cess tracked per project | C | none seen | §9 |
| HR-14 | Wage slips on WhatsApp in English, Malayalam or Hindi, the language each worker picks | C | none seen | rule AR-45; Bengali, Assamese, Odia, Tamil and other worker languages are MB-07 and MB-10 (add-on, quoted) |
| HR-15 | Face attendance on a shared phone or tablet at the gate | A | none seen named | with consent; never shown to clients |
| HR-16 | Gulf payroll pack, one country: UAE WPS SIF file, Saudi Mudad file, Qatar, Oman, Bahrain and Kuwait salary files; end of service gratuity; leave salary; air tickets; Ramadan hours; nationals counts | A | EPR (payroll at UAE contractors), FBT (WPS files named) | rule AR-47; priced per country (`pricing.md` §5.5); Kuwait quoted until KWPS is read |
| HR-17 | Midday break and overtime rules for the Gulf summer | A | none seen | with QS-14; Gulf payroll pack |
| HR-18 | Labour camp: rooms, beds, who stays where, transport | A | none seen | |
| HR-19 | Employee self-service (leave, payslips) | A | EPR (employee self-service) | |
| HR-20 | Hiring and onboarding for staff | L | none seen | |
| HR-21 | Staff appraisals | L | none seen | |

### 5.15 Accounts (AC)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| AC-01 | Client contract ledger per project: contract value, approved changes, billed, received, retention held, balance | C | SGE, TVP | feeds CP-05 |
| AC-02 | Client billing by stage (milestone) or by measurement (RA bill in India; interim payment certificate in the Gulf) | C | SGE (progress billing), XPD (payment certificates) | rule AR-12 |
| AC-03 | Retention receivable with release dates | C | SGE (retainage) | |
| AC-04 | Mobilisation advance and its recovery % from each bill | C | none seen named | |
| AC-05 | GST tax invoices for works contracts (SAC, GSTIN, place of supply); e-invoice number when turnover is over ₹5 crore | C | none seen named | e-invoice threshold ₹5 crore from 1 Aug 2023 [search extract] |
| AC-06 | TDS deducted by clients on contractor bills, and 2% GST TDS on government contracts, tracked and reconciled | C | none seen named | §9 |
| AC-07 | Payables: supplier and subcontractor bills, due dates, payments, ageing | C | SRX (vendor bills), PWP (vendor payments) | |
| AC-08 | Receipts by UPI, bank transfer, cheque (with clearing date) and cash; UPI QR on bills | C | none seen | AR-14 |
| AC-09 | Cash and bank book; bank reconciliation from a statement file | C | general | |
| AC-10 | Site petty cash: an imprest per engineer, expenses with bill photos, top-up requests, approval | C | SRX, SXP, HJB (petty cash), ONS (site expenses) | |
| AC-11 | Budgets with approved revisions and reasons | C | TVP (budget entry) | |
| AC-12 | Project cost: committed (POs, work orders) and actual (bills, wages, petty cash, machines) against budget, by package and by cost type | C | TVP (committed cost), HRS (budget, estimate, actual) | feeds CP-06 |
| AC-13 | Cost to complete and forecast final cost and margin per project | C | TVP (cost to complete), XPD and EPR (cost-value reconciliation) | |
| AC-14 | Cash flow forecast per project and for the company | C | RIB (Candy: cash flow) | |
| AC-15 | Profit and loss per project and for the company | C | EPR (profitability) | |
| AC-16 | Bank guarantees (advance, performance) with expiry | C | none seen named | rule AR-26 |
| AC-17 | Payment approvals: two people above a set amount | C | general | |
| AC-18 | Every money entry in the audit log (who, when, before and after) | C | general | with AD-07 |
| AC-19 | Gulf VAT tax invoices in the company's currency (UAE, Saudi Arabia, Oman and Bahrain; invoices without VAT in Qatar and Kuwait), with a VAT code per line and the retention VAT event, on a bilingual Arabic and English invoice and receipt | C | EPR (VAT compliance) | Gulf core (`pricing.md` PD6, §5.15); retagged from A on 11 Oct 2026; e-invoicing split out to AC-25; §9 |
| AC-20 | The company's own currency in every amount, report and file; KWD, OMR and BHD to three decimals | C | none seen | Gulf core (PD6); retagged from A on 11 Oct 2026; a reference figure in another currency is CP-18 |
| AC-21 | Export to Tally | A | none seen | |
| AC-22 | Office overheads shared out to projects | A | none seen | |
| AC-23 | Interest on late client payments as the contract says | A | none seen | |
| AC-24 | Escrow ledger for developers (RERA 70% account in India; project escrow in Dubai) | A | none seen | with RE |
| AC-25 | E-invoicing connections: the UAE through the company's Accredited Service Provider, Saudi Arabia through its Fatoora solution, Oman through Fawtara | A | EPR (VAT compliance) | quoted (`pricing.md` §5.11); split from AC-19 on 11 Oct 2026; Lintora hands invoices to the company's provider, never its own engine (`rules-gcc.md`) |

### 5.16 Real estate sales for developers (RE), add-on

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| RE-01 | Unit grid by tower and floor: available, on hold, booked, sold, registered; price list with floor rise, view and parking | A | SLD (live inventory) | |
| RE-02 | Booking form, allotment letter and agreement drafts | A | SLD (booking forms, allotment letters) | |
| RE-03 | Payment plans: construction-linked, time-linked, down payment, custom | A | none seen named | |
| RE-04 | Demand letters raised only after the engineer certifies the stage | A | none seen | early demands lead to RERA complaints [search extract]; rule AR-48 |
| RE-05 | Buyer ledger with taxes, receipts and interest on delay | A | none seen named | rule AR-49 |
| RE-06 | Home loan disbursements by bank, against each demand | A | none seen | |
| RE-07 | Channel partners and brokers with commissions | A | SLD | |
| RE-08 | RERA quarterly progress report draft: units booked, approvals, construction status | A | none seen | rule AR-50 |
| RE-09 | 70% separate account tracking: deposits, and withdrawals in step with progress, with engineer, architect and CA certificates | A | none seen | §9 |
| RE-10 | Buyer portal: unit, payments, demands, progress photos, documents (the CP portal for buyers) | A | BNB | |
| RE-11 | Possession and handover per unit: snags, keys, documents, defect period start | A | none seen named | |
| RE-12 | Buyer change requests as change orders | A | none seen | |
| RE-13 | Cancellations and refunds | A | none seen | |
| RE-14 | Dubai off-plan fields: Oqood number, project escrow account, milestone releases | L | none seen | §9 |
| RE-15 | Leasing after completion | L | HRS (lease) | |

### 5.17 Client portal (CP)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| CP-01 | Login by phone OTP; a web app first, store apps later | C | general | |
| CP-02 | My project: % done, current stage, next milestone and date, on time or late | C | BTR, BNB | |
| CP-03 | Progress timeline: PM-approved updates with photos and short notes | C | BNB (weekly reports) | from DP-03 and TB-12 |
| CP-04 | Live site view and the latest snapshots and time-lapse (CV) | C | CAM | §7 |
| CP-05 | Accounts: contract value, approved changes, billed, paid, balance, next amount due, receipts to download | C | BTR (online invoice payments), BNB (payments) | |
| CP-06 | Where the money went: by package and by cost type, set by contract type | C | none seen | §8 |
| CP-07 | Approve change orders and selections with e-sign | C | BTR | |
| CP-08 | Pay online: UPI, card, pay link, bank details | C | BTR | the UPI QR and bank details are core; card payments and pay links need the online payments add-on (`pricing.md` §5.8) |
| CP-09 | Documents: drawings released to the client, agreement, permits, warranties, handover pack | C | BTR, BNB | |
| CP-10 | Raise a query or snag with a photo and follow its status | C | BNB (queries) | |
| CP-11 | Book a site visit | C | none seen named | rule AR-11 |
| CP-12 | Inspection and quality reports the PM shares | C | BNB (inspection reports) | |
| CP-13 | Chat with the PM (also on WhatsApp) | C | BTR (messages) | |
| CP-14 | English and Malayalam | C | none seen | |
| CP-15 | Several projects for one client | C | general | |
| CP-16 | Family members and co-owners with roles (view only, can approve) | C | none seen | |
| CP-17 | Warranty claims after handover | C | BTR (warranty via portal) | |
| CP-18 | Owners abroad: times shown in their own time zone; amounts in rupees with a reference figure in their currency | C | none seen | Kerala homes built for owners in the Gulf [ours] |
| CP-19 | Monthly statement PDF on WhatsApp | C | none seen | rule AR-15 |
| CP-20 | Arabic | A | CNS (Arabic construction software) | the Arabic add-on, priced on its own (`pricing.md` §5.6); the bilingual invoice and receipt are already in the Gulf core (AC-19) |

### 5.18 Live site view (CV)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| CV-01 | Cameras per project with names (gate, slab, east face) and a "client can see" switch | C | none seen | |
| CV-02 | Live view on demand through the on-site relay; the stream stops when no one is watching | C | none seen | §7.2 |
| CV-03 | Snapshot every 10 to 30 minutes in site hours, saved to the project's photo timeline | C | CAM (scheduled images) | §7.2 |
| CV-04 | Daily, weekly and whole-project time-lapse from snapshots | C | CAM (OxBlue, EarthCam, Evercam time-lapse) | |
| CV-05 | Client viewing hours (site hours only) | C | none seen | §7.4 |
| CV-06 | Viewing log: who watched which camera, when, for how long | C | none seen | |
| CV-07 | Audio always off | C | n/a | §7.4 |
| CV-08 | Privacy masks over neighbours' windows and roads, set at the camera or NVR | C | none seen | |
| CV-09 | Camera or relay offline alert to the site in-charge | C | none seen | rule AR-28 |
| CV-10 | Works with Hikvision, CP Plus, Dahua and any camera that gives RTSP or ONVIF | C | none seen | |
| CV-11 | Link to construction camera services (EarthCam, OxBlue, Evercam) | A | PCR (camera partner links) | their API terms [verify] |
| CV-12 | Staff save a clip of an incident to the cloud | A | none seen | |
| CV-13 | Pan, tilt and zoom control for staff only | L | none seen | |
| CV-14 | AI on cameras (vehicle count at the gate, PPE check, progress) | L | CAM (Evercam gate report), BDT | |
| CV-15 | Compare a snapshot with the drawing or BIM model | L | CAM (Evercam BIM compare) | |

### 5.19 Automations (AU)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| AU-01 | Rules list: on or off, last run, runs today, failures | C | none seen with a run log | its own route /automations |
| AU-02 | Rule editor in four parts: When (trigger), If (conditions), Send (channel, template, who), At (timing, quiet hours) | C | PCR (Agent Builder, a different idea: AI agents) | |
| AU-03 | Channels: WhatsApp (official API), SMS, email, app push, internal alert | C | general | |
| AU-04 | Run log per rule, project and person: sent, delivered, read, replied, failed, cost | C | none seen | |
| AU-05 | 50 starter rules (§6) ready to switch on | C | none seen as a set | |
| AU-06 | PM approval step before client messages about delays or money | C | none seen | |
| AU-07 | Guards: consent, quiet hours, a weekly limit per person, stop on reply or payment, do-not-message list | C | none seen | |
| AU-08 | Templates in English and Malayalam, Hindi for workers, with fields (name, project, amount, date) | C | none seen | |
| AU-09 | Test mode with a sample project | C | none seen | |
| AU-10 | Escalation: no reply leads to a second message, then a task for a person | C | none seen | |
| AU-11 | Write a rule in a sentence; AI drafts it for a person to check | A | PCR (Agent Builder) | with AI |
| AU-12 | Webhooks to other systems | L | none seen | |

### 5.20 WhatsApp and messages (WA)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| WA-01 | The company's own number on the official WhatsApp Business Platform | C | SLD (WhatsApp Business API) | |
| WA-02 | Template library tagged utility or marketing, with Meta's approval status | C | none seen | §6.2 |
| WA-03 | Shared inbox: replies from clients, suppliers and subcontractors land on the right project and person | C | none seen | |
| WA-04 | Send any document (PO, work order, bill, receipt, wage slip, DPR summary) in one tap | C | none seen | |
| WA-05 | Marketing only with a recorded opt-in; one-tap opt-out | C | none seen | |
| WA-06 | Message cost report by month and category | C | none seen | |
| WA-07 | SMS backup (DLT-registered templates in India) | A | none seen | |
| WA-08 | Click-to-WhatsApp ad leads straight into CRM | A | SLD (Meta lead ads) | |
| WA-09 | Posting into WhatsApp groups | L | none seen | official API support [verify]; we send one-to-one |
| WA-10 | Incoming site voice notes turned into text | L | KYR (voice updates) | |

### 5.21 Reports (RP)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| RP-01 | Project status report PDF (progress, cost, cash, issues) | C | general | |
| RP-02 | Budget against committed against actual, by package and cost type | C | TVP, HRS | |
| RP-03 | Receivables ageing by client; payables ageing by supplier and subcontractor | C | general | |
| RP-04 | Material reconciliation and wastage | C | none seen named | |
| RP-05 | Labour output: quantity per worker-day by trade | C | none seen named | |
| RP-06 | Machine use and fuel | C | TVP (utilisation) | |
| RP-07 | Subcontractor bills and retention | C | SRX | |
| RP-08 | Sales funnel and conversion by source | C | SLD | |
| RP-09 | GST and TDS summaries | C | none seen named | |
| RP-10 | Safety numbers (incidents, near misses, worker-hours) | C | PCR | |
| RP-11 | Automation results: sent, replies, payments after reminders | C | none seen | |
| RP-12 | Export to Excel and PDF; scheduled reports by email or WhatsApp | C | FWR (scheduled PDF reports) | |
| RP-13 | VAT summaries | C | EPR (VAT) | Gulf core, with AC-19; retagged from A on 11 Oct 2026 |
| RP-14 | Custom report builder | L | none seen | |
| RP-15 | Data export for BI tools | L | ZEP, EPR (built-in BI) | |

### 5.22 Company, roles and audit (AD)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| AD-01 | One company, many projects | C | general | |
| AD-02 | Many companies in a group (an Indian firm with a UAE sister company), separate books, shared lists | A | EPR (multi-company) | |
| AD-03 | Branches or regions | A | none seen | |
| AD-04 | Roles with tick-box permissions (§11) | C | general | |
| AD-05 | Project-level access: staff see only their projects | C | general | |
| AD-06 | Approval matrix by amount and document type | C | RDH (approval hierarchies) | |
| AD-07 | Audit log: who changed what, when, with before and after values | C | general | |
| AD-08 | Two-step login for owners and accounts | C | general | |
| AD-09 | Devices list and remote sign-out for a lost phone | C | none seen | |
| AD-10 | Data export and backups; the company owns its data | C | general | |
| AD-11 | Hosting region per country (India; UAE when needed) | A | none seen | |
| AD-12 | Single sign-on (Google, Microsoft) | L | none seen | |

### 5.23 Site app, offline and languages (MB)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| MB-01 | One installable web app for staff that runs on low-cost Android phones | C | PWP (mobile-first) | |
| MB-02 | Offline mode for DPR, attendance, photos, GRN and petty cash; syncs later and flags clashes | C | FWR, ADK (offline) | a reviewer of KYR reports sync trouble on weak LTE [search extract] |
| MB-03 | Simple mode with big buttons for supervisors | C | none seen | |
| MB-04 | English, Malayalam and Hindi on the site app at launch | C | PWP (vernacular) | |
| MB-05 | Photo compression and a low-data mode | C | none seen | |
| MB-06 | Voice notes on any record | C | KYR, BTR | |
| MB-07 | Worker-facing screens (attendance, wage slip) in Bengali, Assamese, Odia or Tamil | A | none seen | quoted per language, each written with a native speaker and tested with workers (`pricing.md` §5.11); the core has English, Malayalam and Hindi (MB-04, HR-14); §9 |
| MB-08 | Arabic for Gulf staff, site teams and clients | A | CNS | the Arabic add-on (`pricing.md` §5.6); Urdu moved to MB-10 on 11 Oct 2026 |
| MB-09 | Store apps (Play Store, App Store) | A | general | |
| MB-10 | Other worker languages (Urdu, Nepali and others) | A | none seen | on MB-07's terms: quoted per language, with a native speaker; retagged from L on 11 Oct 2026 |

### 5.24 Settings and country packs (SG)

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| SG-01 | Company profile, letterheads, number series per document | C | general | |
| SG-02 | Lists: items, units, cost codes, packages, cost types, trades | C | general | |
| SG-03 | Tax setup: GST rates, SAC and HSN, TDS | C | general | rates set by the company's CA |
| SG-04 | WhatsApp number connection | C | none seen | |
| SG-05 | Payment gateway and UPI | C | none seen | the UPI QR is core; a card gateway comes with the online payments add-on (`pricing.md` §5.8) |
| SG-06 | Import from Excel: projects, BOQ, suppliers, workers, opening balances | C | general | |
| SG-07 | Email sending | C | general | |
| SG-08 | Gulf country settings per company: currency, VAT codes, weekend, the bilingual invoice and receipt templates (UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain) | C | none seen as a pack | Gulf core; retagged from A on 11 Oct 2026. Payroll files and the midday break moved to the Gulf payroll pack (HR-16, HR-17, QS-14); Arabic screens to the Arabic add-on (CP-20, MB-08) |
| SG-09 | Google Calendar sync | L | none seen | |
| SG-10 | Open API | L | XPD (Procore connector), CAM (API links) | |

**The Gulf, one meaning (11 Oct 2026).** The review (`critic.md` must fix 3) found "the Gulf pack" used three ways. From now on, in every file of this folder:

- **Gulf core** (in Lintora Core for any Gulf company, `pricing.md` PD6): VAT tax invoices in the company's currency with the retention VAT event and VAT summaries, three-decimal dinars and rials, and a bilingual Arabic and English invoice and receipt (AC-19, AC-20, RP-13, SG-08), plus the Gulf fields that ride on core rows: the UAE's 10-year liability date (QS-13), the Saudi withholding tax field on foreign supplier bills (AC-07), health insurance per worker (HR-11), UAE corporate tax fields (AC-28) and post-dated cheques (AC-30).
- **Gulf payroll pack**, priced per country (`pricing.md` §5.5): the salary file, gratuity, leave salary, air tickets, the midday break, Ramadan hours and nationals counts (HR-16, HR-17, QS-14, AR-27, AR-47). Kuwait is quoted until KWPS's rules are read (PD10).
- **Arabic**, priced on its own (`pricing.md` §5.6): right-to-left screens and the other Arabic documents (CP-20, MB-08).
- **Quoted:** e-invoicing connections (AC-25), hosting inside a Gulf country (AD-11), Dubai off-plan fields (RE-14), worker languages beyond the core three (MB-07, MB-10).

The full table, with the `rules-gcc.md` §14 rows placed, is `pricing.md` §5.15.

### 5.25 Ask Lintora AI chat (AI), add-on

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| AI-01 | Chat that answers from the company's own data ("which projects are behind?", "how much cement did Site 3 lose last month?") | A | PCR (Helix), ZEP (AI co-workers) | |
| AI-02 | Shows its working: the report and filters it used, with links | A | none seen | |
| AI-03 | Acts only after Confirm: draft a message, a material request, a card | A | none seen | |
| AI-04 | Explain a cost overrun: the bills, changes and wastage behind a package going over budget | A | ZEP (AI forecasts cost overruns) | answers from AC-12 and ST-04 |
| AI-05 | Weekly client update drafted from DPRs and photos, for the PM to approve | A | none seen | |
| AI-06 | Role limits: staff get answers only from what their role can see | A | none seen | |
| AI-07 | Log of every question and action | A | none seen | |
| AI-08 | Never approves bills, moves money or messages a client on its own | A | n/a | a rule, counted as part of the add-on |
| AI-09 | Read a tender PDF and draft the BOQ lines for an estimator to check | L | TGL (AI takeoff, a related idea) | |

### 5.26 Feature counts

| Module | Core | Add-on | Later | Total |
|---|---|---|---|---|
| Home (HM) | 9 | 1 | 1 | 11 |
| Leads and CRM (LD) | 15 | 3 | 1 | 19 |
| Estimating and preconstruction (ES) | 16 | 3 | 3 | 22 |
| Projects and schedule (PJ) | 13 | 2 | 1 | 16 |
| Team boards (TB) | 14 | 2 | 0 | 16 |
| Site diary and daily progress (DP) | 9 | 2 | 1 | 12 |
| Drawings, documents, RFIs and submittals (DC) | 10 | 3 | 1 | 14 |
| Change orders and variations (CO) | 10 | 2 | 0 | 12 |
| Quality, safety and snags (QS) | 13 | 2 | 1 | 16 |
| Procurement and supply chain (PR) | 16 | 0 | 2 | 18 |
| Site stores and materials (ST) | 9 | 2 | 1 | 12 |
| Subcontractors (SC) | 12 | 1 | 0 | 13 |
| Equipment and fleet (EQ) | 12 | 3 | 0 | 15 |
| Workforce, payroll and HR (HR) | 14 | 5 | 2 | 21 |
| Accounts (AC) | 26 | 6 | 1 | 33 |
| Real estate sales for developers (RE) | 0 | 13 | 2 | 15 |
| Client portal (CP) | 19 | 1 | 0 | 20 |
| Live site view (CV) | 10 | 2 | 3 | 15 |
| Automations (AU) | 10 | 1 | 1 | 12 |
| WhatsApp and messages (WA) | 6 | 2 | 2 | 10 |
| Reports (RP) | 13 | 0 | 2 | 15 |
| Company, roles and audit (AD) | 9 | 4 | 1 | 14 |
| Site app, offline and languages (MB) | 6 | 4 | 0 | 10 |
| Settings and country packs (SG) | 8 | 0 | 2 | 10 |
| Ask Lintora AI chat (AI) | 0 | 8 | 1 | 9 |
| **Total** | **279** | **72** | **29** | **380** |

**Recounted 11 Oct 2026, after the review.** Before it: 267 core, 71 add-on, 29 later, 367 in all. The changes:

1. **The Gulf, one meaning** (§5.24's note): AC-19, AC-20, RP-13 and SG-08 move from add-on to core (core +4, add-on -4); AC-25 (e-invoicing connections, quoted) is split out of AC-19 (add-on +1).
2. **Worker languages:** MB-10 moves from later to add-on (add-on +1, later -1); HR-14 and MB-07 are reworded, not retagged.
3. **Gaps a buyer will ask about** (§5.27): 12 rows, 8 core, 3 add-on, 1 later, counted under AC, CO and AD above.

So 279 = 267 + 4 + 8; 72 = 71 - 4 + 1 + 1 + 3; 29 = 29 - 1 + 1; 380 = 367 + 1 + 12. The page prints AI-08 ("never approves bills, moves money or messages a client on its own") as one standing rule, as Tailora's page did, so it shows **279 core, 71 add-on, 29 later, 1 rule, 380 in all**. `pricing.md` §5.12's other splits (CP-08, SG-05: the UPI QR core, cards and pay links with online payments) are noted on those rows and keep their count. Starter rules: 50 in §6.1; 45 run in the core, and 5 come with add-ons (AR-27 and AR-47 with the Gulf payroll pack; AR-48 to AR-50 with developer sales).

### 5.27 Gaps a buyer will ask about (added 11 Oct 2026, after the review)

The critic's review (`critic.md` must fix 10 and §2, gaps G1 to G6) found seven things a contractor's accountant, banker or lawyer will ask about that no row covered. Each is a row below, tagged like every other row and counted in §5.26 under its module. Law and standard names marked **[verify: general knowledge]** come from our own knowledge (to June 2026), not from a source read today: read them at source before any page or post names them. Lintora records, works out and reminds; the company's accountant, tax adviser and lawyer decide.

| ID | Feature | Tag | Seen at | Notes |
|---|---|---|---|---|
| AC-26 | Work in progress and unbilled revenue per project at each month end: value of work done to date (approved progress or certified measurement) against billed to date, showing work done but not yet billed, and bills raised ahead of the work | C | none seen named | built from AC-01, AC-12 and PJ-05; the accountant's month-end list [ours] |
| AC-27 | Percentage of completion schedule for the accounts: revenue and margin per contract per period, by cost incurred or by certified work, with the method the company's accountant chooses | A | XPD and EPR (cost-value reconciliation) | quoted (`pricing.md` §5.11). The standards an accountant may name: Ind AS 115 or AS 7 for Indian books, ICDS III for income tax, IFRS 15 in the Gulf [verify: general knowledge]. Lintora shows the figures; the accountant books them |
| AC-28 | UAE corporate tax fields: the company's corporate tax registration number and tax period, and a yearly export of profit per project and for the company, for the tax adviser | C | none seen | Gulf core. Rates and rules come from the adviser, never from Lintora [verify: general knowledge]; Lintora files nothing |
| AC-29 | Saudi zakat fields and a year-end summary for the zakat adviser | L | none seen | after the rules are read at source [verify: general knowledge] |
| AC-30 | Post-dated cheques: a register of cheques received from clients and issued to suppliers and subcontractors (bank, number, date, amount, project); the cheques due each week, for the bank and for the cash forecast (HM-08); a bounced cheque with its reason, a new task and an alert to accounts | C | none seen as a register | Gulf vendors stress them (`seo.md` §1.3, S53); many Kerala firms use them too [ours]; with AC-08 |
| AC-31 | Insurance and guarantee register per project: contractor's all risks, employees' compensation for workers outside ESI, third party, plant and vehicles (insurer, policy number, cover, excess, dates, claims), with the bank guarantees of AC-16 and their reduction schedule in the same list | C | none seen named | reminders through AR-26; Gulf clients ask for all-risks policies [ours] |
| AC-32 | GST input credit check: import the GSTR-2B file the company downloads each month and match it to purchase bills by GSTIN, bill number, date and tax; lists of bills missing from 2B, bills that differ, and 2B lines with no bill, for the accountant before credit is taken | C | none seen named | a file import, no GST portal connection; RP-09 keeps the summaries |
| AC-33 | TDS certificates: the company's TDS on subcontractor and supplier payments by PAN and quarter, with each certificate the company downloads from the tax portal stored and sent to the payee on WhatsApp; and clients' TDS on our bills matched to the company's tax credit statement | C | none seen named | s. 393(1) of the Income-tax Act, 2025 from 1 Apr 2026, s. 194C of the 1961 Act before (`rules-india.md` §2.1); the new form names are unsettled (same section) |
| CO-11 | Price variation (escalation): per contract, the base index and date for steel, cement, fuel and labour, the contract's own formula, and the claim for each bill period from index figures the company enters; the same for subcontracts | A | none seen named | quoted (`pricing.md` §5.11). Formula clauses of the CPWD kind in public works, and price adjustment clauses in FIDIC contracts [verify: general knowledge]; index figures are entered and dated by the company, never fetched as fact |
| CO-12 | Liquidated damages: the rate and cap per contract on both sides (the client contract and each subcontract), the days late from the schedule and the delay log (PJ-07), and the amount at risk on the PM's and the owner's screens; a deduction from a subcontractor's bill only after approval | C | none seen named | the evidence for more time sits in PJ-07, DP-05 and CO-10 |
| AD-13 | Approval evidence: every OTP or link approval (change orders, selections, proposals, handover sign-off) keeps the person's name and phone, the time, the device, the exact text and figures approved and a fingerprint of the document, in a PDF record the company can show later | C | BTR (approvals, e-signatures) | for CO-03, CP-07, LD-09 and QS-11. An OTP click is a record of consent; whether it binds in a dispute is for the company's lawyer. The laws to read: India's Information Technology Act, 2000 (electronic signatures and Aadhaar eSign), and the electronic transactions laws of the UAE and Saudi Arabia [verify: general knowledge]. Never called a legal e-signature on a page |
| AD-14 | A licensed e-signature for contracts and large changes: Aadhaar eSign through a licensed provider in India, or a licensed trust service provider in the Gulf | A | none seen | quoted (`pricing.md` §5.11); each through the provider's own terms [verify] |

---

## 6. Automations and WhatsApp

### 6.1 Starter automation rules (When / If / Send / At)

Each rule can be edited or switched off, and every run is logged (AU-04). **Guards on every rule** (AU-07): channel consent; quiet hours 9:00 pm to 8:00 am local time, except AR-25 (safety), so no starter rule sends at 9:00 pm or later; a weekly limit per person; stop on reply, approval or payment; the do-not-message list. **Client messages about delays or money disputes wait for the PM's approval** (AU-06). **Marketing goes only to people with a recorded opt-in, and never to workers.** The WhatsApp category is our reading of Meta's rules (§6.2); Meta decides each template's category when it reviews it. Lintora makes no AI phone calls in this plan.

**Sales and leads**

| ID | Rule | When | If | Send | At | WhatsApp category | Tag |
|---|---|---|---|---|---|---|---|
| AR-01 | New enquiry | a lead arrives from any source | the phone number is new | WhatsApp to the lead: thanks, who will call, company profile PDF; alert to the assigned sales person | at once (or 8:00 am if it came in quiet hours) | utility, or marketing if Meta decides | C |
| AR-02 | Lead not called | the lead is 2 hours old | no call or note logged | alert to the sales lead | 2 hours after it arrived | internal | C |
| AR-03 | Site visit reminder | a plot or office visit is booked | the visit is confirmed | WhatsApp to the lead with time, map pin and staff name; push to the staff member | 1 day and 2 hours before | utility | C |
| AR-04 | Quotation follow-up | a quotation is sent | not accepted, no reply | WhatsApp in the sales person's name; a follow-up task | 3 and 7 days after | utility, or marketing if Meta decides | C |
| AR-05 | Cold lead check-in | no activity for 30 days | marketing opt-in; not lost to another builder | one WhatsApp message | once | marketing | C |

**Clients: progress and decisions**

| ID | Rule | When | If | Send | At | WhatsApp category | Tag |
|---|---|---|---|---|---|---|---|
| AR-06 | Weekly progress | every Saturday | project active; the PM approved this week's update | WhatsApp to the client: % done, three photos, next week's plan, portal link | 5:00 pm | utility | C |
| AR-07 | Milestone reached | the PM marks a milestone done | the milestone is client-visible | WhatsApp with photos and the next milestone | at once, after approval | utility | C |
| AR-08 | Delay notice | a milestone's forecast date slips more than 7 days | the PM approves the text | WhatsApp: the reason and the new date | at once, after approval | utility | C |
| AR-09 | Change order waiting | a change order is sent to the client | not yet approved | WhatsApp with the approval link; alert to the PM | 2 and 5 days after | utility | C |
| AR-10 | Selection due | a selection (tiles, sanitary, paint) has a decide-by date | not chosen | WhatsApp with the options link | 7 and 2 days before | utility | C |
| AR-11 | Client site visit | the client books a visit on the portal | | WhatsApp: time, site contact, safety rules (helmet, shoes, no children) | at once and 2 hours before | utility | C |

**Clients: money**

| ID | Rule | When | If | Send | At | WhatsApp category | Tag |
|---|---|---|---|---|---|---|---|
| AR-12 | Bill raised | a stage bill or RA bill is approved | | WhatsApp with the PDF, amount, due date, pay link | at once | utility | C |
| AR-13 | Payment due | the bill's due date | balance above zero | WhatsApp to the client; then a follow-up task for accounts | 3 days before, on the day, 7 days after; task at 15 days | utility | C |
| AR-14 | Receipt | a payment is recorded | | WhatsApp receipt PDF | at once | utility | C |
| AR-15 | Monthly statement | the first day of the month | project active | WhatsApp statement PDF: billed, paid, balance, changes | 10:00 am | utility | C |

**Clients: handover and after**

| ID | Rule | When | If | Send | At | WhatsApp category | Tag |
|---|---|---|---|---|---|---|---|
| AR-16 | Snags closed | all client snags are closed | | WhatsApp asking the client to check and sign off on the portal | at once | utility | C |
| AR-17 | Feedback | handover is done | to every client, not only happy ones | WhatsApp with a feedback form and a review link | 7 days after handover | utility (feedback on a service) | C |
| AR-18 | Defect period ending | the defect liability end date | | WhatsApp asking for any defects; task to the PM | 30 days before | utility | C |

**Staff and site**

| ID | Rule | When | If | Send | At | WhatsApp category | Tag |
|---|---|---|---|---|---|---|---|
| AR-19 | Morning plan | each working day | the team lead has cards due today | push or WhatsApp to each team lead: today's cards | 7:30 am | utility (to staff) | C |
| AR-20 | DPR missing | 7:00 pm on a working day | the engineer has not sent today's DPR | push and WhatsApp to the engineer; then to the PM | 7:00 pm; PM at 8:30 pm (moved from 9:00 pm on 11 Oct 2026, so it stays outside the quiet hours) | utility (to staff) | C |
| AR-21 | Card overdue | a card's due date passes | not done | the assignee and the team lead | next morning, 9:00 am | utility (to staff) | C |
| AR-22 | Ready for the next team | a card moves to a hand-off column ("ready for MEP") | | the next team's lead gets the card with photos | at once | internal | C |
| AR-23 | RFI answer due | an RFI's due date | not answered | email or WhatsApp to the consultant; alert to the PM | 1 day before and on the day | utility | C |
| AR-24 | Inspection called | a hold-point card is marked ready | | the QA/QC engineer and the consultant | at once | utility | C |
| AR-25 | Safety incident | an incident is logged | high severity, or anyone hurt | the safety officer, the PM and the owner | at once, any hour | internal | C |
| AR-26 | Papers expiring | a permit, insurance policy, bank guarantee, NOC or labour licence nears expiry | | admin and the PM | 30, 15 and 7 days before | internal | C |
| AR-27 | Midday break | the midday break window starts | a Gulf site, in season (§9, item 11) | push to site supervisors to stop outdoor work; log who confirmed | at the start and the end of the window | internal | A (Gulf payroll pack) |
| AR-28 | Camera offline | a camera or the relay stops answering | in site hours | the site in-charge | after 15 minutes offline | internal | C |
| AR-29 | Owner's evening summary | each day | | WhatsApp to the owner: DPRs in, labour on site, cash in and out, incidents, approvals waiting | 8:30 pm (moved from 9:00 pm on 11 Oct 2026, so it stays outside the quiet hours) | utility (to staff) | C |

**Procurement and stores**

| ID | Rule | When | If | Send | At | WhatsApp category | Tag |
|---|---|---|---|---|---|---|---|
| AR-30 | Request approved | a material request is approved | | the purchase officer | at once | internal | C |
| AR-31 | Quote request | a request for quotes is created | | WhatsApp or email to each supplier with a quote link | at once; again after 24 hours if no quote | utility | C |
| AR-32 | PO sent | a PO is approved | | WhatsApp PO PDF to the supplier | at once | utility | C |
| AR-33 | Delivery due | a PO's delivery date is tomorrow | not received | the supplier and the store keeper | 9:00 am the day before | utility | C |
| AR-34 | Short or rejected delivery | a GRN shows short or rejected quantity | | the supplier and the purchase officer, with photos | at once | utility | C |
| AR-35 | Low stock for planned work | site stock is below what the next 7 days of cards need | | the store keeper, with a draft material request | at once | internal | C |
| AR-36 | Material overuse | the weekly reconciliation runs | issued is more than the allowed % above what the work needed (the company sets the % per item) | the PM and the QS | Monday 9:00 am | internal | C |

**Subcontractors**

| ID | Rule | When | If | Send | At | WhatsApp category | Tag |
|---|---|---|---|---|---|---|---|
| AR-37 | Work order issued | a work order is approved | | WhatsApp PDF to the subcontractor | at once | utility | C |
| AR-38 | Bill certified or paid | a subcontractor bill is certified or paid | | WhatsApp with amounts and each deduction | at once | utility | C |
| AR-39 | Subcontractor papers expiring | insurance or labour licence nears expiry | | the subcontractor and the PM; payments hold on the expiry day | 30 and 7 days before | utility | C |
| AR-40 | Retention release due | a subcontract's defect period ends | no open snags | accounts and the subcontractor | on the day | utility | C |

**Equipment and fleet**

| ID | Rule | When | If | Send | At | WhatsApp category | Tag |
|---|---|---|---|---|---|---|---|
| AR-41 | Service due | hours or km reach 90% of the service interval | | the fleet manager and the operator | at once | internal | C |
| AR-42 | Vehicle papers expiring | insurance, fitness, permit, pollution certificate or registration nears expiry | | the fleet manager | 30 and 7 days before | internal | C |
| AR-43 | Hired machine idle | a hired machine logs no work hours | 2 days in a row | the PM | 10:00 am on day 3 | internal | C |
| AR-44 | Fuel use high | a fuel entry is saved | litres per hour more than 20% above the machine's normal | the fleet manager | at once | internal | C |

**Workforce**

| ID | Rule | When | If | Send | At | WhatsApp category | Tag |
|---|---|---|---|---|---|---|---|
| AR-45 | Wage slip | wages or payroll are approved | the worker has WhatsApp | WhatsApp wage slip in the language the worker picked: English, Malayalam or Hindi in the core; other languages with MB-07 or MB-10 | at once | utility | C |
| AR-46 | Worker papers expiring | a visa, ID, medical or safety card nears expiry | | HR and the worker's supervisor | 60, 30 and 7 days before | internal | C |
| AR-47 | Salary file due | each month | a Gulf company | HR: build and check the WPS or Mudad file | 3 working days before the due date | internal | A (Gulf payroll pack) |

**Developers (with the RE add-on)**

| ID | Rule | When | If | Send | At | WhatsApp category | Tag |
|---|---|---|---|---|---|---|---|
| AR-48 | Demand letter | the engineer certifies a stage (for example the 4th floor slab) | the buyer is on a construction-linked plan; accounts approves | WhatsApp and email with the demand letter PDF and due date | at once, after approval | utility | A (RE) |
| AR-49 | Instalment overdue | an instalment's due date passes | balance above zero | WhatsApp reminder, with interest as the agreement says; task for the CRM team | 3 and 10 days after | utility | A (RE) |
| AR-50 | RERA report due | a quarter ends | the project is RERA-registered | the compliance person gets a draft quarterly report (units booked, stage progress) | on the quarter end, and 3 days before the state's deadline [verify Kerala's date] | internal | A (RE) |

### 6.2 WhatsApp updates by audience

| Who | Utility messages (no promotion) | Marketing messages (opt-in only) |
|---|---|---|
| Leads | enquiry thanks (AR-01, Meta may call it marketing), visit reminders (AR-03), quotation follow-ups (AR-04) | drip messages (LD-17), cold lead check-in (AR-05) |
| Clients | weekly progress, milestones, delays, change orders, selections, visits, bills, reminders, receipts, statements, snag sign-off, feedback, defect period (AR-06 to AR-18) | festival greetings with offers, new project launches, referral offers, home maintenance offers to past clients |
| Buyers (developers) | demand letters, overdue reminders, construction updates (AR-48, AR-49) | new launch offers |
| Staff | morning plan, DPR missing, overdue cards, owner's summary (AR-19 to AR-29); in-app push is the cheaper default | never |
| Subcontractors | work orders, bills, payment advice, papers expiring, retention (AR-37 to AR-40) | never |
| Suppliers | quote requests, POs, deliveries, short deliveries (AR-31 to AR-34) | never |
| Workers | wage slips (AR-45), safety alerts | never |

**What decides the category.** Utility templates are for non-promotional messages tied to a customer's action, request, account, order, transaction or service; marketing templates promote, persuade or try to win back; a template that mixes both is treated as marketing; Meta can re-classify a template, which changes its cost [search extract: Exotel, LINK Mobility and Spur help pages]. Our dental features file read Meta's own template guidelines on 11 Oct 2026: utility covers transaction updates, payment reminders and feedback on past engagements, and a birthday greeting is Meta's own marketing example; it also records Meta's per-message charges and India and UAE rates (`docs/research/dental-2026-10-11/features.md` §7, read in the repo 11 Oct 2026). So Lintora keeps every offer out of utility templates, and builds offers as separate marketing templates [ours].

**Other WhatsApp rules we build in.** The official WhatsApp Business Platform only (no personal-number tools) [ours]. Messages are one-to-one; posting into the site's WhatsApp groups through the official API is [verify]. Outside the 24-hour window after a person's last message, a business sends only Meta-approved templates [verify against Meta's current docs]. Opt-in and opt-out are recorded per channel (LD-13, WA-05). The pricing file decides how message costs pass to the client.

---

## 7. Live site view from CCTV

### 7.1 What sites already have

Most sites run IP cameras into a network video recorder (NVR) from a common brand (Hikvision, CP Plus, Dahua). Owners watch on the brand's phone app, which uses the brand's own cloud (P2P) so no router setup is needed: CP Plus says its iCMOB app offers "InstaOn" cloud viewing and its ezyFi app gives P2P live view; P2P setups use a QR code or the recorder's serial number [search extract: App Store listings; a non-official Cal Poly page]. These apps are for one owner with full access. They are not built to show one client only their own project inside another company's portal [ours].

### 7.2 Ways to bring cameras into Lintora

| Route | How it works | Good for | Limits | Tag |
|---|---|---|---|---|
| **A. On-site relay (our default)** | A small always-on computer on the site network pulls the camera's RTSP stream from the NVR (Hikvision's form is `rtsp://<address>:<port>/Streaming/Channels/<id>`) and pushes it **out** to our media server only while someone has the live view open. The server turns it into WebRTC (low delay) or HLS (more delay) for the browser. | Any brand; no port opening on the site router; works behind carrier-grade NAT, which is common on 4G routers | Needs power and the site's internet; the relay box is hardware the company buys | C |
| **B. Brand cloud or partner API** | Hikvision offers partner routes: Hik-Partner Pro OpenAPI (sites, devices, alarms), a native SDK with live view and playback, and HikCentral Professional OpenAPI (live view and playback, on the same network as its server) [search extract: Hikvision partner documents]. We found no public API to embed Hik-Connect live view [search extract]. | Staff use; companies already on HikCentral | Partner terms and brand lock-in [verify]; not for client views | L |
| **C. Snapshots only** | Pull a still image every 10 to 30 minutes, for example Hikvision's `/ISAPI/Streaming/channels/101/picture` on an NVR (forum reports; a firmware update broke it for one user until "Virtual Host" was turned on) or the ONVIF snapshot address [search extract]. Store, then build the time-lapse. | Weak 4G sites; time-lapse; the portal's "latest photo" | Not live | C |
| **D. Construction camera services** | EarthCam, OxBlue or Evercam units (time-lapse, live, links to Procore and others; Evercam adds a gate report and BIM compare) [search extract] | Large or high-rise sites | Their own fees and API terms [verify] | A |
| **E. Port-forward the NVR to the internet** | Open a port on the site router | Nothing | Unsafe, and breaks behind carrier-grade NAT [search extract: ThingsBoard notes carrier-grade NAT breaks public access] | never |

**The standards underneath.** Nearly every IP camera gives an RTSP stream, usually on port 554; ONVIF Profile S covers finding the camera and live H.264 video, and Profile T adds H.265 and events; check the ONVIF conformant products list, not the logo [search extract: Video Experts Group, IPVM and SmartRTSP glossaries]. Browsers cannot open `rtsp://` addresses, so a gateway converts the stream (go2rtc, RTSPtoWeb or MediaMTX; MediaMTX takes in SRT, WebRTC, RTSP and RTMP and serves WebRTC and HLS) [search extract: SmartRTSP guide, NetActuate, MediaMTX on GitHub]. Use H.264 for browser playback; H.265 plays only in some browser and system pairs [search extract: ThingsBoard]. So the relay asks the NVR for its H.264 sub-stream, not the H.265 main stream [ours].

### 7.3 What it costs to run

The data rule: **GB per day = Mbps × 86,400 ÷ 8 ÷ 1,000**; a 2 MP (1080p) camera is about 2.2 Mbps on H.265 and about 4.0 Mbps on H.264 at 30 frames a second; H.265 needs about half the data of H.264 [search extract: IP Security Depot calculator; Zosi; VMukti]. The sums below are ours.

| What | Data | Cost note |
|---|---|---|
| Live view on a 1 Mbps sub-stream (our setting) [verify per camera] | 0.45 GB per hour watched, sent once from the site to our server; each extra viewer adds 0.45 GB an hour from our server | If a client watches 30 minutes a day, about 6.75 GB a month leaves the site per camera |
| The same stream left on all day | 10.8 GB a day, about 324 GB a month per camera | why live view is on demand only |
| Snapshots, one every 15 minutes for 12 site hours, about 400 KB each [verify] | 48 a day, about 19 MB a day, about 0.58 GB a month per camera | about 10.4 GB per camera over an 18-month project. At Cloudflare R2's listed USD 0.015 per GB-month (no egress fee) [search extract: Cloudflare pricing page], that is under USD 0.16 a month even at the end. One example store, not a choice |
| Full cloud recording of the 1080p main stream at 2.2 Mbps | about 23.8 GB a day; about 713 GB for 30 days per camera | about USD 10.7 a month per camera in R2 storage alone, plus a constant 2.2 Mbps upload. So **recording stays on the site's NVR**; the cloud keeps snapshots, time-lapse and saved clips only |
| Our media server and the relay box | a small cloud server shared by all sites; one small computer per site | sized and priced in the pricing file |
| Site internet | at least 1 Mbps of upload for each camera being watched at the same time, plus room for DPR photos | on-demand live and snapshots keep a 4G plan small |

### 7.4 Privacy limits

| Limit | What Lintora does | Why |
|---|---|---|
| No audio | Audio is never pulled from the stream (CV-07) | Workers talk on site; one Saudi guide says cameras that record audio are barred in public places without special permits [search extract, one source; verify] |
| Notice boards | The company puts a board at every gate in English, Malayalam and Hindi (Arabic and Urdu in the Gulf): cameras in use, who runs them, why, a contact | India's DPDP Rules notice duties start 13 May 2027 [search extract]; a commentator notes CCTV captures personal data but the Act has no CCTV-specific consent path [search extract: MediaNama]. The UAE PDPL stresses openness and applies outside DIFC and ADGM [search extract] |
| Own project only | A client sees only cameras on their own project marked "client can see" (CV-01); login needed; the viewer's name and the time are shown over the video | [ours] |
| Site hours only | Clients see live view in site hours (CV-05) | Nights show guards and stored material, not work [ours] |
| Places never filmed | No camera on labour camps, toilets, changing or rest areas; privacy masks over neighbours' windows and roads (CV-08) | Saudi Arabia's camera law bans cameras in changing rooms, restrooms and similar places, fine SR 10,000 [search extract: Arab News, Lexis Middle East] |
| No recordings to clients | Clients get live view, snapshots and time-lapse, never recorded footage; staff clip saves are logged (CV-12) | Saudi Arabia bans transferring or publishing camera recordings without approval, fine SR 20,000 [search extract: Gulf News, Saudi Gazette, Lexis Middle East]. **Client live view on Saudi sites needs a legal check first [verify]** |
| Retention | The NVR keeps recordings as local rules say; Lintora keeps snapshots and time-lapse for the project and its defect period, then deletes them (company setting); live streams are not stored | Dubai: at least 31 days under SIRA's rules [search extract: Al Tamimi]; Saudi Arabia: 90 days per one law firm blog [search extract; verify]; India: no CCTV period found [search extract] |
| Viewing log | Who watched which camera, when, for how long (CV-06) | [ours] |
| Workers' faces | No face recognition on any client view; face attendance (HR-15) is a separate HR feature with consent | [ours] |

---

## 8. Where the money went: the client's view

### 8.1 The money card (CP-05)

Contract value + approved changes = revised value. Then: billed to date, paid to date, balance due, next amount and date, retention held (if any). Every figure links to its bill, receipt or approved change (AC-01). Amounts show only after accounts approves them [ours].

### 8.2 Packages (default list; the company can rename)

1. Site preparation and setting out
2. Foundation and substructure
3. Frame and slabs
4. Masonry and block work
5. Roofing and waterproofing
6. Plumbing and drainage
7. Electrical
8. HVAC and fire (where used)
9. Plastering
10. Flooring and tiling
11. Doors, windows and joinery
12. Painting
13. Kitchen, wardrobes and fit-out
14. External works (compound wall, paving, landscape)
15. Design, approvals and fees
16. Contingency

### 8.3 Cost types

Materials · own labour · subcontract · equipment and fuel · site running costs (power, water, security, site office, petty cash) · design and consultants · permits, fees and taxes · contingency used.

### 8.4 The contract type decides what the client sees (CP-06)

| Contract type (PJ-01) | What "where the money went" shows | Hidden |
|---|---|---|
| Cost plus, or a project the company manages for the owner | Real spend with bill photos, by package and by cost type; the company's fee on its own line; budget left per package | nothing about the client's own money |
| Lump sum | Value of work done per package (from approved progress), against billed and paid | the company's own costs, rates and margins |
| Item rate (BOQ) | Quantity done × the agreed rate per item, grouped by package, with measurement sheets | the company's own costs and margins |
| Labour only, with client-bought materials | Labour bills by package; the client's materials: bought, received on site, used for which work, left on site (ST-09) | the company's own wage rates |
| Buyers of units (RE add-on) | Payments against stages and the stage progress | all cost data |

The company picks the view per project; the PM approves what is published; every figure traces back to a bill, measurement or approved change [ours]. We found no product that shows a client a cost breakdown this way (§3).

---

## 9. What the brief missed

Features a construction company in India or the GCC expects that the brief did not name. Each is in the module tables above.

| # | Feature | Why it matters | Where | Tag |
|---|---|---|---|---|
| 1 | Change orders and variations | Extra work done without a signed price is how contractors lose money and clients lose trust. A priced change with the client's e-sign, before work starts, protects both [ours] | CO-01 to CO-08 | C |
| 2 | Client selections (finishes) | Tile, sanitary and paint choices change the price and hold up work if late | CO-09, ES-08, AR-10 | C |
| 3 | RFIs | Site questions to the architect need a record, a due date and a link to any cost they cause | DC-05, DC-06, AR-23 | C |
| 4 | Submittals and transmittals | Gulf consultants approve materials and documents through formal registers; Gulf document controller adverts ask for Aconex transmittals and submittals [search extract] | DC-07 (C), DC-11 (A) | C/A |
| 5 | Drawings and document control | Building from an old revision is costly rework; the site must see only the current one | DC-01, DC-02 | C |
| 6 | Daily progress reports | The owner's and the client's main window on the site; the source of % done, labour and material facts | DP-01 to DP-09 | C |
| 7 | Delay and hindrance records | Evidence for extension of time and against penalties | PJ-07, DP-05, CO-10 | C |
| 8 | Quality inspections and hold points | Pouring concrete before steel is checked cannot be undone | QS-01 to QS-03 | C |
| 9 | Material tests | Cube results at 7 and 28 days prove the concrete | DP-06, QS-04 | C |
| 10 | Safety (HSE): observations, incidents, permits to work, PPE, inductions | Sites are dangerous; Gulf clients and consultants check safety records [ours] | QS-06 to QS-10, AR-25 | C |
| 11 | Heat rules in the Gulf | Midday outdoor work bans: UAE 12:30 to 3:00 pm, 15 Jun to 15 Sep, fines up to AED 50,000 (concrete pours that cannot wait are exempt); Saudi Arabia 12:00 to 3:00 pm, 15 Jun to 15 Sep; Qatar 10:00 am to 3:30 pm, 1 Jun to 15 Sep; Kuwait 11:00 am to 4:00 pm, 1 Jun to 31 Aug; Oman 12:30 to 3:30 pm, 1 Jun to 31 Aug; Bahrain 12:00 to 4:00 pm, about mid-June to late August or mid-September [search extract: Clyde & Co and Morgan Lewis, June 2026; People Matters; Bahrain dates verify] | QS-14, HR-17, AR-27 | A (Gulf payroll pack) |
| 12 | Snag lists and handover | Handover with open snags means unpaid final bills and unhappy owners | QS-05, QS-11, AR-16 | C |
| 13 | Permits and approvals | Work cannot start without them. In Kerala, K-SMART replaced the old permit software in cities from 1 Jan 2024 and reached all panchayats in Apr 2025; small low-risk buildings (under 3,000 sq ft, up to 10 m) get permits fast online [search extract: Kerala Kaumudi, The Week, Esri India] | ES-15, ES-16 | C |
| 14 | Warranty and defect liability | India: under RERA s.14(3) the promoter fixes structural and workmanship defects reported within 5 years of possession, within 30 days [search extract: TaxGuru, Housing.com, a MahaRERA order]. UAE: Civil Code Art. 880 makes the contractor and architect liable for 10 years for collapse or defects that threaten safety, and Art. 882 voids clauses that limit it [search extract: Al Tamimi, Fenwick Elliott]; the UAE has a newer civil law, so check the current text [verify] | QS-12, QS-13, AR-18 | C |
| 15 | Material reconciliation and wastage | Cement and steel are the largest material costs; theft and waste hide in the gap between what the work needed and what was issued [ours] | ST-04, ST-05, AR-36 | C |
| 16 | Returnable shuttering and scaffolding | Expensive, moves between sites, goes missing | ST-06 | C |
| 17 | Site petty cash | Every site spends cash daily; Indian site apps lead with it (SRX, SXP, HJB, ONS) [search extract] | AC-10 | C |
| 18 | Retention and mobilisation advances | FIDIC-style contracts commonly hold 5 to 10% of each bill; under the 1999 Red Book half is released at taking over and half after the defects period [search extract: practitioner notes; check the official clause] | AC-03, AC-04, SC-05, SC-08 | C |
| 19 | Bank guarantees | Advance and performance guarantees expire and must be renewed; Gulf clients often ask for 10% performance security [search extract, practitioner note] | AC-16, AR-26 | C |
| 20 | Tax deducted from contractor bills | Government buyers deduct 2% GST TDS on contracts above ₹2.5 lakh, deposited within 10 days after the month with GSTR-7; mismatches have drawn scrutiny notices [search extract: Masters India, TaxGuru, TheTaxCorp]. Clients also deduct income tax TDS on contractor payments: from 1 Apr 2026 under s. 393(1), Table Sl. No. 6(i), of the Income-tax Act, 2025 (s. 194C of the 1961 Act for payments before that), 1% for an individual or HUF and 2% for others (`rules-india.md` §2.1) [primary, search extract] | AC-06, RP-09, AC-33 | C |
| 21 | e-invoicing | India: GST e-invoices once turnover passes ₹5 crore (from 1 Aug 2023) [search extract]. UAE: pilot from 1 Jul 2026, mandatory from 1 Jan 2027 for revenue of AED 50 million or more, 1 Jul 2027 for the rest [search extract: EY]. Saudi Arabia: ZATCA Phase 2 in waves (Wave 24 by 30 Jun 2026; Wave 25 from 1 Feb 2027) [search extract: Cleartax, EY] | AC-05 (C); Gulf VAT invoices AC-19 (C, Gulf core); e-invoicing connections AC-25 (A, quoted) | C/A |
| 22 | e-way bills | Moving materials over ₹50,000 a consignment needs one [search extract: GST Council flyer] | PR-15 | C |
| 23 | VAT by country | UAE 5%, Saudi Arabia 15%, Bahrain 10%, Oman 5%; no VAT yet in Qatar and Kuwait [search extract: tax adviser guides] | AC-19, SG-08 | C (Gulf core) |
| 24 | Budgets, cost to complete and cash flow | Contractors run out of cash before they run out of work [ours]; owners need a forecast, not only a ledger | AC-11 to AC-14, HM-08 | C |
| 25 | Real estate sales for developers | Developers sell units before and during building: inventory, bookings, payment plans, brokers | RE-01 to RE-13 | A |
| 26 | RERA reports and the 70% account | India's RERA Act: 70% of buyers' money goes into a separate account, drawn in step with progress on engineer, architect and CA certificates (s.4(2)(l)(D)); quarterly updates on units booked, approvals and construction status (s.11), due 7 to 15 days after the quarter by state; Karnataka set a penalty floor of ₹25,000 a quarter in Jan 2026 [search extract: WIRC-ICAI, TaxGuru, Bihar RERA, PropNewz]. Kerala's own deadline not found [verify] | RE-08, RE-09, AR-50 | A |
| 27 | Demand letters only after the stage is done | A Haryana RERA complaint turned on demands raised before the plinth was reached [search extract] | RE-04, AR-48 | A |
| 28 | Dubai off-plan rules | Law No. 8 of 2007: a project escrow account; projects in Dubai Land Department's Oqood system; money released after an approved engineer checks each stage [search extract: broker and legal blogs] | RE-14 | L |
| 29 | Indian labour codes | The four codes came into force on 21 Nov 2025 and replaced 29 laws; the OSH Code replaces the Contract Labour Act and the BOCW Act; state rules are still coming [search extract: Mondaq, JSA, TaxGuru, Labour Law Reporter] | HR-08 | C |
| 30 | BOCW cess and worker registration | The 1% cess on construction cost (land left out) continues under the Code on Social Security; one source dates the central notification 8 May 2026; work on a person's own house costing up to ₹50 lakh is outside it (`rules-india.md` §3.5) [search extract; verify] | HR-13 | C |
| 31 | Kerala guest worker registration | The Athidhi portal (Aug 2023) gives guest workers an ID needed for benefits; contractors should register them; a unified portal was announced in Sep 2024 [search extract: HR Katha, Onmanorama; current status verify] | HR-12 | C |
| 32 | Gulf payroll: WPS and gratuity | UAE: Ministerial Resolution 340 of 2026 from 1 Jun 2026; pay by the first day of the next month; compliant if 85% of wages are paid on time [search extract: EY, 26 May 2026]. Saudi Arabia: Mudad upload window cut to 30 days from 1 Mar 2025 [search extract: Deloitte]. UAE gratuity: 21 days' basic pay a year for the first 5 years, 30 days after, capped at 2 years' pay [search extract: Morgan Lewis, Afridi & Angell] | HR-16, AR-47 | A (Gulf payroll pack, one country) |
| 33 | Multi-company | Many Kerala groups run a construction firm, a developer firm and a Gulf sister company [ours]; ePROMIS lists multi-company for a UAE contractor [search extract] | AD-02, HM-10 | A |
| 34 | Roles and project access | A site engineer should not see margins or payroll | AD-04 to AD-06, §11 | C |
| 35 | Audit log | Money and quantities change hands many times; every change needs a name and a time | AD-07, AC-18 | C |
| 36 | Offline mode on site | Basements, rural plots and steel frames block signal; a Kyro reviewer blames sync trouble on weak LTE [search extract] | MB-02, DP-02 | C |
| 37 | Worker languages | Kerala's guest workers came from West Bengal (20%), Bihar (18.1%), Assam (17.8%), Uttar Pradesh (14.8%) and Odisha (6.7%) in a 2013 state study, and about 60% work in construction (a GIFT study) [search extract: Gulf Times; older figures]. Decided 11 Oct 2026: English, Malayalam and Hindi on the site app and the wage slip in the core; Bengali, Assamese, Odia, Tamil and other worker languages an add-on, quoted, each written with a native speaker | MB-04, HR-14 (C); MB-07, MB-10 (A) | C/A |
| 38 | Owners who live abroad | Many Kerala homes are built for owners working in the Gulf; they need the portal, time zones and WhatsApp more than anyone [ours] | CP-18, CV | C |
| 39 | Machine papers and GPS | AIS 140 trackers are required on Indian commercial vehicles and are a condition for fitness certificates and permits [search extract: FleetX, May 2026; verify deadlines] | EQ-09, EQ-13, AR-42 | C/A |
| 40 | AI help | Voice-to-DPR in Malayalam or Hindi and a chat over the company's own data save the PM hours; AI drafts, a person confirms | AI-01 to AI-08, DP-10 | A |

---

## 10. Gaps in the market Lintora can fill

1. **A board for each team, inside each project, with hand-offs.** Fieldwire shows one task list in several views [search extract]; we saw no product that gives civil, MEP and finishing their own boards and passes a card from one to the next.
2. **A client portal that shows money honestly.** Buildertrend's portal covers approvals, selections and payments [search extract]; a builder's own app (Brick & Bolt) shows payments and progress [search extract]. None we read shows "where the money went" by package and cost type, set by contract type.
3. **Live view from the cameras the site already has.** Construction camera services sell their own units [search extract]; we found no ERP that pulls the site's existing NVR, on demand, with client-safe limits.
4. **WhatsApp as the channel, not the enemy.** Indian vendors pitch themselves as replacing WhatsApp [search extract: Powerplay, Brick & Bolt]. Lintora keeps WhatsApp for what people already do there, with templates, a log and an approval step, and keeps the record in the system.
5. **Readable rules with a run log.** We saw AI agents (Procore) [search extract] but no list of plain When / If / Send / At rules an owner can read.
6. **India and the Gulf in one system.** GST, TDS, RA bills, UPI, K-SMART and Athidhi for Kerala; for the Gulf, VAT invoices, three-decimal dinars and a bilingual invoice in the core, with WPS, gratuity and the midday break in the Gulf payroll pack and Arabic screens priced on their own; one group, two countries (AD-02).
7. **Malayalam for owners and supervisors; Hindi for workers in the core, and eastern languages as a quoted add-on.** Powerplay says "vernacular" [search extract]; we found no Malayalam construction software.
8. **Built for the company, not a seat licence.** The global suites are sold as subscriptions to large firms; Lintora is built per company from a ready design (the pricing file sets the terms).

---

## 11. User roles

| Role | Sees and does | Does not see |
|---|---|---|
| Owner or MD | Everything, all companies; final approvals | |
| Project manager | Own projects: schedule, boards, DPR approval, change orders, client updates, budgets; approves requests up to a limit | company P&L, payroll detail |
| Site engineer or supervisor | Site app: DPR, attendance, GRN, material requests, petty cash, cards, snags, photos | rates, margins, client money |
| Team lead (civil, MEP, finishing, design, procurement, sales or any team) | Their team's board across projects; hand-offs | money beyond their cards |
| Quantity surveyor or estimator | Estimates, BOQ, measurements, subcontractor bills, client bill drafts, reconciliation | payroll |
| Purchase officer | Quote requests, comparisons, POs, supplier list | payroll, client money |
| Store keeper | GRN, issues, transfers, stock counts for assigned stores | prices (optional) |
| QA/QC engineer | Checklists, hold points, NCRs, tests | money |
| Safety officer | Observations, incidents, permits to work, inductions | money |
| Accounts | Billing, receipts, payables, petty cash, tax, reports | |
| HR and payroll | Workers, staff, attendance, payroll, documents | project margins |
| Fleet manager (operators log hours on the app) | Machines, fuel, maintenance, papers | client money |
| Sales executive | Leads, visits, quick estimates, quotations | project costs |
| Client (portal) | Own projects only: status, live view, money, approvals, documents, snags | other projects, internal costs (per §8.4) |
| Subcontractor (add-on app) | Own work orders, bills, snags, cards | everything else |
| Consultant or architect (add-on) | RFIs, submittals, drawings for their projects | money |
| Supplier (later portal) | Quote requests, POs, their bills | everything else |
| Buyer (RE add-on) | Own unit, payments, demands, progress | cost data |
| Worker (no login) | Attendance at the gate; wage slip on WhatsApp | |
| Auditor | Read-only, for a set period | |

---

## 12. The 17 screens a demo must show

1. **Owner's home:** every project's progress and health, money cards, alerts, approvals and today's follow-ups.
2. **Leads pipeline:** a kanban of enquiries with a lead's timeline, site visit and quick estimate.
3. **Estimate and BOQ:** packages, rate analysis, margin, and the client quotation it produces.
4. **Project overview:** Gantt with milestones, % done, budget against actual and the health lights.
5. **Team boards:** the civil, MEP and finishing boards of one project, with a card handed from civil to MEP.
6. **Daily progress report (phone):** quantities, labour, materials, photos, hindrances, sent offline.
7. **Drawings and RFIs:** the register with the current revision and one RFI thread tied to a drawing.
8. **Change order:** cost and time impact, the client's e-sign status and the updated contract value.
9. **Quality, safety and snags:** an inspection with a hold point, an incident, and snags pinned on a plan.
10. **Procurement:** material request, supplier comparison, PO and GRN, with the site store's cement reconciliation.
11. **Subcontractor RA bill:** measurements, this bill and to date, retention, advance recovery, TDS and back-charges.
12. **Equipment and fleet:** machines by site, hours, fuel per hour, service due and papers expiring.
13. **Workforce and payroll:** gang attendance with photos and GPS, the wage sheet and a wage slip in Hindi.
14. **Accounts:** project cost by package and cost type, receivables ageing and the 8-week cash flow.
15. **Automations and WhatsApp:** the rules list, one rule in When / If / Send / At, its run log and the template.
16. **Client portal (phone):** progress timeline, live camera, money card, where the money went, and a change order to approve.
17. **Developer sales (add-on):** unit grid, a buyer's payment plan, a demand letter and the RERA quarterly draft.

(Drop screen 17 for a 16-screen demo when the company is not a developer.)

**What the build shows (11 Oct 2026):** sixteen screens (`screens.md` §3), not this list: drawings and RFIs sit in the quality screen, the change order sits in the client portal (and in the approvals on Today), developer sales, reports and settings have no screen of their own, and the site cameras and Ask Lintora (add-on) get one each. `plan.md` §4 has the list.

---

## 13. What we could not verify

- Every vendor page: direct fetches failed (§1). All product notes rest on search result text, much of it vendor copy.
- Kyro's home country; whether StrategicERP has bookings and demand letters; Highrise's live feature set.
- An API to embed Hik-Connect live view; Hikvision partner terms; the APIs and terms of EarthCam, OxBlue and Evercam.
- Typical sub-stream bitrate per camera model and real snapshot sizes (we assumed 1 Mbps and 400 KB).
- Whether the official WhatsApp API can post into groups today; the current 24-hour window rule on Meta's own pages.
- Kerala RERA's quarterly report deadline and penalties; Kerala's rule on CCTV retention (none found).
- Saudi rules on audio and on retention (90 days from one blog); whether a client live view counts as "transferring" recordings under Saudi law.
- The table numbering of s. 393 of the Income-tax Act, 2025 for contractor payments (`rules-india.md` §2.1 has the rates from search extracts of the department's pages); the exact date of the BOCW cess notification; the status of Kerala's unified guest worker portal.
- The laws and standards named in §5.27 (revenue on long contracts, UAE corporate tax, Saudi zakat, price variation clauses, e-signature laws): all from general knowledge, none read today.
- Bahrain's midday break dates; AIS 140 deadlines; the current UAE civil code text on decennial liability.
- Whether Gulf government clients require Primavera P6 files (PJ-16).

---

## 14. Sources (all read 11 Oct 2026 as search result text unless stated)

**Direct fetch attempts (failed, 11 Oct 2026):** https://www.procore.com/platform and https://www.getpowerplay.in/ (WebFetch: "getaddrinfo ENOTFOUND"); https://www.procore.com/ by curl (proxy: HTTP 403).

**In the repo (read 11 Oct 2026):** `docs/research/pets-2026-10-11/features.md` (format model); `docs/research/dental-2026-10-11/features.md` §7 (WhatsApp template categories and rates; India call rules).

**For the review changes (11 Oct 2026, no new search: the budget was used up):** `critic.md` in this folder (must fix 2, 3, 10, 13; §2 gaps G1 to G6); `rules-india.md` §2.1 (s. 393 of the Income-tax Act, 2025, from the Income Tax Department's FAQs as search extracts), §3.4 (wages by bank or electronic mode, from PIB and the Labour Ministry's handbook as search extracts) and §3.5 (the cess under the Code on Social Security); `rules-gcc.md` §6.2 (Bahrain's LMRA WPS); `pricing.md` PD6, §5.5, §5.6, §5.11. Everything else in §5.27 is our design [ours] or general knowledge [verify: general knowledge].

**Procore:** Software Finder, "Procore", https://pm.softwarefinder.com/?p=605 ; TrustRadius, Procore review, https://trustradius.com/reviews/procore-2019-03-15-09-18-36 ; Carahsoft, "Procore Federal Feature Guide", https://static.carahsoft.com/concrete/files/7017/8118/9958/Procore_Federal_Feature_Guide.pdf ; G2, "Procore Features", https://g2.com/products/procore/features ; SoftwareConnect, "Procore", https://softwareconnect.com/construction/procore-construction-project-management-software ; Procore, "July 2026" release notes, https://support.procore.com/product-releases/weekly-release-notes/july-2026 ; SMACNA, "Meet Procore Helix", https://www.smacna.org/news/products-and-services-updates/article/2026/04/17/meet-procore-helix--ai-that-builds-with-you ; Business Wire, "Procore Expands into the Middle East North Africa...", https://www.businesswire.com/news/home/20210706005056/en/Procore-Expands-into-the-Middle-East-North-Africa-Through-Strategic-Partnership-with-Existing-Investor-Mubadala ; Business Wire, "Procore Opens First MENA Office in Dubai", https://www.businesswire.com/news/home/20220925005027/en/Procore-Opens-First-MENA-Office-in-Dubai-to-Reinforce-Industry-Commitment

**Autodesk:** Autodesk, "Project Management Workflows in Forma Build", https://www.autodesk.com/blogs/construction/project-management-workflows-in-forma-build/ ; Autodesk, "Bringing Autodesk Construction Cloud into Autodesk Forma", https://www.autodesk.com/blogs/construction/autodesk-construction-cloud-is-now-forma/ ; Eagle Point, "Autodesk Construction Cloud Rebrands to Autodesk Forma", https://eaglepoint.com/blog/autodesk-construction-cloud-rebrands-to-autodesk-forma/ ; Eagle Point, "Daily reports", https://eaglepoint.com/workflow/project-management-with-autodesk-construction-cloud-build/daily-reports ; ONES, "Autodesk Build for construction PM", https://ones.com/blog/autodesk-build-for-construction-pm-features-workflow-setup-guide/ ; civil3d blog, "Autodesk Construction Cloud Becomes Forma", https://civil3d.wordpress.com/2026/03/23/autodesk-construction-cloud-becomes-forma-what-it-means-for-end-users/

**Oracle Aconex and Primavera:** Aconex Support Central, "What's included with your Aconex service", https://help.aconex.com/implementation/whats-included-with-your-aconex-service/ ; Oracle, "Aconex", https://www.oracle.com/aconex/ ; Egis job advert, https://jobs.egis-group.com/job/document-controller-in-amman-jid-8037 ; Foundit Gulf, Alemco Abu Dhabi advert, https://www.founditgulf.com/job/senior-document-controller-alemco-abu-dhabi-61428239 ; Parsons, Riyadh advert, https://jobs.parsons.com/jobs/document-controller-saudi-national-riyadh-r-184692-jobs--administration-- ; Talentmate, Dubai advert, https://www.talentmate.com/jobs/uae/dubai/document-controller/2609-7325-230 ; Cleverence, "P6 Professional User Guide", https://www.cleverence.com/articles/oracle-documentation/p6-professional-user-guide-4831/ ; Schedule Reader, "Resource management with Primavera P6", https://www.schedulereader.com/resource-management-with-primavera-p6/ ; Planning Planet, Al Khor Expressway profile, https://planningplanet.com/users/301540-mustafa-sipka/view/experience/812707

**Buildertrend:** SoftwareConnect, "Buildertrend", https://softwareconnect.com/home-builder/buildertrend/ ; Supergood, "Buildertrend API", https://supergood.ai/docs/buildertrend-api ; Association of Professional Builders, "Buildertrend Review", https://blog.associationofprofessionalbuilders.com/buildertrend-review ; ProjectManager, "What Is Buildertrend?", https://www.projectmanager.com/blog/what-is-buildertrend ; project-management.com, "Buildertrend Review", https://project-management.com/buildertrend-software-review/ ; Buildertrend, "Builder software", https://buildertrend.com/builder-software/ ; Buildertrend, "Construction Client Portal", https://badge.buildertrend.com/communication/construction-client-portal/

**Fieldwire:** ProjectManager, "What Is Fieldwire?", https://www.projectmanager.com/blog/what-is-fieldwire ; project-management.com, "Fieldwire review", https://project-management.com/fieldwire-review/ ; GetApp, "Fieldwire", https://www.getapp.com/construction-software/a/fieldwire/ ; Fieldwire help, https://help.fieldwire.com/hc/en-us/articles/202176374

**RIB, Trimble, Sage, Togal:** RIB Software, "Procurement", https://www.rib-software.com/en/group/home/procurement ; Software Advice, "iTWO costX", https://www.softwareadvice.com/construction/itwo-costx-profile/ ; TrustRadius, "RIB Candy", https://www.trustradius.com/products/rib-candy ; Verdantix, "RIB Software", https://atlas.verdantix.com/vendors/rib-software ; RICS, "Bid Preparation" (Saudi Arabia), https://www.rics.org/training-events/networking-events/mastering-winning-strategies-in-cost-commercial-proposals ; SoftwareConnect, "Vista by Viewpoint", https://softwareconnect.com/general-contractor/vista-by-viewpoint/ ; ERP Research, "Viewpoint Vista", https://erpresearch.com/en-us/trimble-viewpoint-vista ; ERP Research, "Sage Intacct for Construction", https://erpresearch.com/en-us/sage-intacct-for-construction ; eBizCharge, "Construction Payment Processing with Sage Intacct", https://ebizcharge.com/blog/construction-payment-processing-with-sage-intacct-complete-guide/ ; Togal help centre, "The Togal button", https://help.togal.ai/en/articles/15602961-the-togal-button-togal-s-automated-takeoff ; Beck Technology, "Togal in DESTINI Estimator", https://www.beck-technology.com/blog/togal-automated-quantity-takeoff-in-destini-estimator

**Construction cameras and Buildots:** OxBlue, "Job site management with Procore", https://www.oxblue.com/blog/job-site-management-procore ; GlobeNewswire, "EarthCam Unveils Next-Generation Procore Integration", https://www.globenewswire.com/fr/news-release/2020/10/27/2115268/0/en/EarthCam-Unveils-Next-Generation-Procore-Integration.html ; EarthCam press release 599, https://www.earthcam.com/press/press_details.php?id=599 ; Wikipedia, "Evercam", https://en.wikipedia.org/wiki/Evercam ; ensun, "Evercam", https://ensun.io/company/evercam-649d7904aa1ade8c897305a9 ; Geo Week News, "Evercam's 4D View", https://www.geoweeknews.com/?p=42665 ; PR Newswire, "Buildots announces $30 million Series B", https://prnewswire.com/il/news-releases/buildots-announces-30-million-series-b-as-their-ai-for-construction-technology-reaches-12-countries-871282778.html ; AEC Magazine AI directory, https://aidirectory.aecmag.com/?p=373

**India:** Powerplay, https://www.getpowerplay.in/generic/ ; https://www.getpowerplay.in/labour-management/ ; https://www.getpowerplay.in/material-management/ ; https://getpowerplay.in/resources/?p=9189 ; https://www.getpowerplay.in/resources/case-studies/powerplay-helped-us-stick-to-our-90-day-home-construction-commitment/ ; Peak XV Surge, "Powerplay", https://surge.peakxv.com/startups/powerplay ; BuiltWorlds, "Onsite Teams", https://builtworlds.com/companies/onsite-teams ; Design India, "Onsite Construction Diary", https://design-india.com/?p=5380 ; RDash, https://rdash.io/?p=25581 and https://rdash.io/?p=31765 ; GetApp, "RDash", https://www.getapp.com/construction-software/a/rdash/ ; Y Combinator, "RDash", https://www.ycombinator.com/companies/rdash ; G2, "Kanix Infotech" (Highrise), https://www.g2.com/sellers/kanix-infotech ; Techimply, "StrategicERP", https://www.techimply.com/profile/strategicerp ; Construction Placements, "Top construction ERP software India", https://www.constructionplacements.com/top-construction-erp-software-india/ ; Capterra India, "Farvision ERP", https://www.capterra.in/software/139632/farvision-erp ; TrustRadius, "Farvision ERP", https://www.trustradius.com/products/farvision-erp ; Capterra India, "Kyro", https://www.capterra.in/software/1061076/kyro ; TrustRadius, "Kyro features", https://www.trustradius.com/products/kyro/features ; Oneindia, "Sirex construction management software launch", https://www.oneindia.com/in-the-news/sirex-construction-management-software-contractors-builders-launch-india-012-8178997.html ; Capterra UK, "SiteExpensify", https://www.capterra.co.uk/software/1104175/SiteExpensify ; App Store, "HajariBook", https://apps.apple.com/us/app/-/id1661537437 ; Sell.Do, https://sell.do/real-estate-crm ; https://sell.do/real-estate-crm/collaboration-software ; https://www.sell.do/blog/how-automation-helps-real-estate-channel-partners-save-time-close-faster ; Built In, "Sell.Do", https://builtin.com/company/sell-do ; Spur, "Sell.Do integration", https://www.spurnow.com/en/integrations/sell-do ; App Store, "Brick&Bolt Customer", https://apps.apple.com/app/id1617259254 ; Brick & Bolt blog, https://answers.bricknbolt.com/task/blog/home-construction-companies-india-remote-project-monitoring ; IndiaMART, Astral Ites, https://m.indiamart.com/astraltechnologies/erp-solutions.html ; CloudHouse Technologies, https://cloudhousetechnologies.com/services/erp-development-kerala ; Weekday, BuildOwn Developers advert, https://jobs.weekday.works/erp-coordinator-at-buildown-developers-wkdy0serg7 ; Construction Estimator India roundups, https://constructionestimatorindia.com/?p=12050 and https://constructionestimatorindia.com/?p=12160

**GCC vendors:** Middle East Construction News on ePROMIS: https://meconstructionnews.com/30674/seidco-overcomes-operational-challenges-through-epromis-erp-software/amp ; https://meconstructionnews.com/30639/epromis-erp-upgrade-is-progressing-at-darwish-engineering-emirates/amp ; https://meconstructionnews.com/26537/ngcg-implements-construction-specific-epromis-erp-software ; https://meconstructionnews.com/24453/dubai-based-al-ashram-contracting-selects-latest-epromis-erp-software ; FitGap, "Xpedeon", https://us.fitgap.com/products/061306/xpedeon ; BuiltWorlds, "Xpedeon Connector", https://builtworlds.com/?p=34178 ; Sabbar, Jeddah advert, https://sabbar.com/en/jobs/c-jeddah-r-business-consultant-engineering-erp-implementation/id-d4d87537-57e7-4498-b18e-8800262d95b0 ; FirstBit, "Top ERP systems for the construction industry", https://firstbit.ae/blog/guides/top-erp-systems-for-the-construction-industry/ ; Dynamics Axis, "Construction ERP software in Dubai", https://www.dynamicsaxis.com/construction-erp-software-in-dubai-uae/ ; Zawya, "Zepth unveils the AI operating system for construction", https://www.zawya.com/en/press-release/companies-news/zepth-unveils-the-ai-operating-system-for-construction-426638 ; Capterra India, "Zepth", https://www.capterra.in/software/204376/zepth ; BuiltWorlds, "Zepth", https://builtworlds.com/companies/zepth/ ; Sharikat Mubasher, "Saudi WhiteHelmet wins award", https://sharikatmubasher.com/news/article/21380410/saudi_whitehelmet_wins_best_construction_management_platform_award_2023 ; Flat6Labs, Amman demo day (Construcllo), https://www.flat6labs.com/?p=26506

**Cameras, streaming and storage:** Hikvision Technology Partner Program, https://tpp.hikvision.com/tpp/IntegrationCenter and https://tpp.hikvision.com/tpp/HPCIntegration ; Hikvision, "Overview of 3rd Party Integration" (webinar deck), https://www.hikvision.com/content/dam/hikvision/vn/webinar/Thang3_Hikvision_Tich_Hop_He_Thong_Overview-of-3rd-Party-Integration.pdf ; IPCamTalk, "Get still image through URL from Hikvision NVR", https://ipcamtalk.com/threads/get-still-image-through-url-from-hikvision-nvr-solved.6279/post-64099 ; openHAB community, https://community.openhab.org/t/ipcamera-simplify-code-and-resources/164006 ; App Store, "iCMOB", https://apps.apple.com/vg/app/icmob/id551876751 ; App Store, ezyFi, https://apps.apple.com/us/app/-/id1479662843 ; IT Voice, "CP Plus ezyKam cloud storage", https://www.itvoice.in/embrace-the-future-upgrade-to-cloud-storage-with-cp-plus-ezykam ; Cal Poly page on CP Plus P2P (not official), https://grandavehousing.calpoly.edu/news/cp-plus-cctv-live-view ; SmartRTSP, "RTSP to WebRTC", https://www.smartrtsp.com/guides/rtsp-to-webrtc ; SmartRTSP, "RTSP vs ONVIF", https://www.smartrtsp.com/guides/rtsp-vs-onvif ; ThingsBoard, "Build a public stream URL", https://thingsboard.io/docs/reference/widgets/video/deploy/ ; NetActuate, "RTSPtoWeb", https://www.netactuate.com/marketplace/rtsptoweb ; MediaMTX on GitHub, https://github.com/bluenviron/mediamtx ; Product Hunt, "RTSP.KZ", https://www.producthunt.com/p/rtsp-kz ; Video Experts Group, "ONVIF Profile S", https://www.videoexpertsgroup.com/glossary/onvif-profile-s ; Video Experts Group, "ONVIF Profile T", https://www.videoexpertsgroup.com/glossary/onvif-profile-t ; IPVM report 1908, https://ipvm.com/reports/1908 ; IP Security Depot, "Video Retention & Storage Calculator", https://www.ipsecuritydepot.com/guides/calculators/video-retention-storage/ ; Zosi, "Comparing H.265 and H.264 IP Cameras", https://blog.zositech.com/comparing-h-265-and-h-264-ip-cameras-which-is-better/?amp=1 ; VMukti, "How much video storage do surveillance cameras need", https://www.vmukti.com/answers/how-much-video-storage-do-surveillance-cameras-need ; Cloudflare, Workers pricing (R2), https://workers.cloudflare.com/pricing/.md

**Camera privacy:** Al Tamimi, "Surveillance cameras in Dubai", https://tamimi.com/law-update-articles/surveillance-cameras-in-dubai ; Gulf News, "Saudi Arabia announces SR20,000 fine for misuse of CCTV footage", https://gulfnews.com/world/gulf/saudi/saudi-arabia-announces-sr20000-fine-for-misuse-of-cctv-footage-1.100584971 ; Lexis Middle East, "Penalties for Violating Security Surveillance Cameras Law Clarified", https://www.lexis.ae/2024/01/23/ksa-security-camera-law-clarity/ ; Arab News, "Saudi Interior Ministry confirms ban on transferring or publishing security surveillance camera recordings", https://www.arabnews.com/node/2585487/saudi-arabia ; Saudi Gazette, https://saudigazette.com.sa/article/648406 ; Saudipedia, "Law of the Use of Security Surveillance Cameras", https://saudipedia.com/en/law-of-the-use-of-security-surveillance-cameras-in-saudi-arabia ; Safe Security, "Surveillance Cameras New Regulation" (90 days), https://www.safesecurity.sa/en/media-center/blogs/Pages/Surveillance-Cameras-New-Regulation-.aspx ; Ghazzawi Law Firm, "Saudi CCTV legal framework" (audio), https://www.ghazzawilawfirm.com/insights/new-mandatory-surveillance-camera-system-law-in-saudi-arabia/ ; MediaNama, "DPDP", https://www.medianama.com/dpdp ; DPDP Wiki, "Rule 3", https://dpdp.myndsolution.com/wiki/rules/rule-3/ ; Freshfields, "UAE's new data protection law", https://riskandcompliance.freshfields.com/post/102hk68/uaes-new-data-protection-law-provides-more-transparency-and-enhanced-rightsmean ; UAE Ahead, "UAE data protection law compliance", https://uaeahead.com/uae-data-protection-law-compliance/

**WhatsApp templates:** Exotel, "WhatsApp Template Categories", https://developer.exotel.com/docs/whatsapp-support/template-categories ; LINK Mobility, "The WhatsApp Business template categories", https://www.linkmobility.com/blog/the-whatsapp-business-template-categories ; Spur, "Template categories explained", https://help.spurnow.com/en/articles/12130076-template-categories-explained

**India rules:** WIRC-ICAI, "RERA compliances for builders", https://old.wirc-icai.org/images/material/Rera-Compliances-Builders-Parikshit.pdf ; TaxGuru, "Importance of RERA compliances", https://taxguru.in/corporate-law/importance-rera-compliances-real-estate-project-registration.html ; Bihar RERA slides, https://rera.bihar.gov.in/images/3-27.pdf ; Bihar RERA FAQ, https://rera.bihar.gov.in/FAQs/FAQQ.pdf ; Realty Hunting, "RERA quarterly progress report", https://realtyhunting.com/rera-quarterly-progress-report ; PropNewz, "K-RERA quarterly report penalties", https://www.propnewz.com/blog/k-rera-quarterly-report-penalties-karnataka-2026 ; TaxGuru, "Defect liability period under RERA", https://taxguru.in/corporate-law/defect-liability-period-rera.html ; Housing.com, "Compensation for defects after possession under RERA", https://housing.com/news/compensation-for-defects-in-construction-after-possession-under-rera/ ; MahaRERA order, https://livelaw.in/pdf_upload/maharashtra-rera-542896.pdf ; Realty Hunting, "What is a demand letter", https://realtyhunting.com/what-is-a-demand-letter-in-real-estate ; Haryana RERA order, https://haryanarera.gov.in/assistancecontrol/viewOrderPdf/MTAxMzc5 ; Masters India, "GST TDS and TCS", https://www.mastersindia.co/blog/gst-tds-and-tcs-sections-51-52/ ; TaxGuru, "GST TDS on supply to government entities", https://taxguru.in/goods-and-service-tax/gst-tds-2supply-government-entities-w-e-f-1st-oct-2018.html ; TheTaxCorp, "GST TDS under Section 51", https://thetaxcorp.in/article/gst-tds-under-section-51-decoding-the-gross-value-vs-taxable-value-confusion-in ; GST Council flyer, chapter 18 (e-way bill), https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/51_GST_Flyer_Chapter18.pdf ; TaxNinja, "e-invoicing threshold reduced to ₹5 crore", https://taxninja.in/blog/gst-e-invoicing-threshold-limit-reduced-to-rs-5-crores ; Mondaq, labour codes, https://www.mondaq.com/article/1730372 ; JSA, "Labour codes summary, November 2025", https://www.jsalaw.com/corporate/labour-codes-summary-november-2025/ ; TaxGuru, labour codes, https://taxguru.in/?p=1003576 ; Labour Law Reporter, https://labourlawreporter.com/labourcodes.asp and https://labourlawreporter.com/bocw.asp ; TaxHeal, "1% construction cess under the Code on Social Security", https://www.taxheal.com/notification-to-be-published-in-gazette-of-india-for-levy-and-collection-of-bocw-cess-at-the-rate-of-1-per-cent-under-section-100-1-of-code-on-social-security-2020.html ; HR Katha, "Kerala launches Athidhi portal", https://www.hrkatha.com/news/kerala-launches-athidhi-portal-to-register-migrant-workers/ ; Onmanorama, "Registration of migrant workers", https://onmanorama.com/news/kerala/2024/09/04/migrant-workers-registration-mandatory-in-kerala-govt-to-launch-unified-portal-mobile-app.html ; Gulf Times, "Kerala has 2.5mn migrant labourers: study", https://www.gulf-times.com/story/342276/kerala-has-25mn-migrant-labourers-study ; Policy Circle, "Migrant worker exodus", https://www.policycircle.org/opinion/migrant-worker-exodus-keralas/amp/ ; Kerala Kaumudi, "Building permit applications through K Smart", https://keralakaumudi.com/en/news/news-amp.php?id=1218362 ; The Week, "K-SMART services rolled out across Kerala's panchayats", https://www.theweek.in/wire-updates/national/2025/04/10/mes7-kl-k-smart-panchayats.html ; Esri India, "Transforming urban construction in Kerala", https://www.esri.in/en-in/esri-news/publications/arcindia-news/customer-speak/transforming-urban-construction-in-kerala-through-gis-driven-systems ; Infralens, "State-wise SOR India 2026", https://infralens.in/knowledge/state-wise-sor-india-2026 ; Infralens, "Kerala SOR", https://infralens.in/sor/kerala ; FleetX, "AIS 140 full guide (May 2026)", https://blog.fleetx.io/blog-ais140-guide/

**GCC rules:** Dubizzle, "Legal checklist for off-plan property in Dubai", https://www.dubizzle.com/blog/property/dubai-off-plan-property-legal-checklist/ ; Oliva, "Dubai escrow accounts", https://joinoliva.com/en/learn/blog/dubai-escrow-accounts-how-your-money-is-protected ; Al Tamimi, "Decennial liability in the UAE", https://tamimi.com/law-update-articles/decennial-liability-in-the-uae-a-commentary ; Fenwick Elliott, "Limitations on liability in the UAE", https://www.fenwickelliott.com/knowledge-hub/international-quarterlies/issue-7/limitations-on-liability-in-the-uae-beware/ ; LinkedIn post on FIDIC 14.9 retention, https://ae.linkedin.com/in/sajithmjm ; Planning Planet forum on retention, https://planningplanet.com/comment/21299 ; EY, "UAE introduces enhanced Wage Protection System, effective 1 June 2026", https://www.ey.com/en_gl/technical/tax-alerts/uae-introduces-enhanced-wage-protection-system-effective-1-june-2026 ; Deloitte, "Update on wage protection system file uploading period", https://www.deloitte.com/middle-east/en/services/tax/perspectives/update-on-wage-protection-system-file-uploading-period.html ; HRSD, "Wage protection file upload service", https://www.hrsd.gov.sa/en/ministry-services/services/wage-protection-file-upload-service ; ZenHR, "WPS salary transfers in the GCC", https://blog.zenhr.com/en/wps-salary-transfers-in-the-gcc-ksa-uae-bahrain-qatar ; Morgan Lewis, "United Arab Emirates updates federal labour law", https://www.morganlewis.com/pubs/2021/12/united-arab-emirates-updates-federal-labour-law ; Afridi & Angell alert, https://afridi-angell.com/?p=5344 ; Clyde & Co, "Understanding the GCC midday work ban", https://www.clydeco.com/en/insights/2026/06/understanding-the-gcc-midday-work-ban ; Morgan Lewis, "The GCC midday sun rule", https://www.morganlewis.com/blogs/shiftingsandsoflaborlaw/2026/06/the-gcc-midday-sun-rule-what-employers-need-to-know-across-the-gulf ; People Matters, "UAE to begin midday work ban from June 15", https://me-origin.peoplemattersglobal.com/news/wellbeing/uae-to-begin-midday-work-ban-from-june-15-violators-face-fines-of-up-to-dh50000-50149 ; EY, "UAE Ministry of Finance publishes Ministerial Decisions on e-invoicing", https://globaltaxnews.ey.com/news/2025-1964-uae-ministry-of-finance-publishes-ministerial-decisions-on-e-invoicing ; Middle East Briefing, "UAE e-invoicing pilot is live", https://www.middleeastbriefing.com/news/uae-e-invoicing-pilot-voluntary-adoption-penalties/ ; Cleartax, "ZATCA Wave 24", https://www.cleartax.com/sa/zatca-wave24-einvoicing-in-saudi-arabia ; EY, "Saudi Arabia announces 25th wave of Phase 2 e-invoicing integration", https://globaltaxnews.ey.com/news/2026-1705-saudi-arabia-announces-25th-wave-of-phase-2-e-invoicing-integration ; Kintsugi, "Sales tax guides for the Middle East", https://trykintsugi.com/sales-tax-guides/middle-east ; Sovereign Group, "Comparison of taxes across GCC", https://sovereigngroup.com/dubai/corporate-services/comparison-of-taxes-across-gcc ; Kitt, "Kuwait VAT rates 2026", https://kitthq.com/countries/kuwait/kuwait-vat-rates
