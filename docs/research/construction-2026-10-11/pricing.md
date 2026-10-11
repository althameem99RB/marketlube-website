# Lintora price plan: the construction ERP (pricing stage, 11 Oct 2026)

> **Name note:** the product name is not chosen yet. This file says "Lintora" or "the construction ERP". "Ask Lintora" is the AI chat add-on. Every figure here is a proposal for the founder. None is on the site yet.

**What this is.** The pricing stage of the construction ERP open proposal. It sets the "from" prices in the seven markets the site prints (INR; one figure for AED, QAR and SAR; KWD, OMR and BHD), shows the arithmetic, lists what other construction software costs, names each founder decision with a default, gives sample costs for a contractor in Kerala and one in Dubai, and shows how the rows would land in `src/content/prices.ts`. Written on Sunday 11 Oct 2026 by one researcher of the planning team. Only this file was written.

**Models.** Odanta's pricing (`docs/research/dental-2026-10-11/plan.md` §6) and Tailora's (`docs/research/pets-2026-10-11/plan.md` §6; Tailora has no pricing file of its own, so its plan section is the model), and `src/content/prices.ts` as it stands on this branch (`claude/construction-erp`).

**House rules.** Lintora does not exist yet, and no construction company runs it. No invented clients, figures, reviews or certifications. Marketlube is a growth partner. Every price is "from" and before tax. No web address for the product.

---

## How the sources were read (please read this first)

**No page and no new search could be read today.**

- **Search:** the first WebSearch of this stage returned "this turn's web search budget is used up (limit: 200 WebSearch calls per turn, shared by every agent in it)". The tool says not to work around the limit, so no other search was tried.
- **Fetch:** WebFetch of `https://www.rbi.org.in/` failed with "getaddrinfo ENOTFOUND www.rbi.org.in" (11 Oct 2026). A direct request to `www.rbi.org.in` and `www.fbil.org.in` was refused by the network proxy (HTTP 403, "connect_rejected"). The features and GCC rules stages saw the same failures today (`features.md` §1, `rules-gcc.md`).

So **every outside fact below comes from a file in this repo that read it on a stated date.** The source list (§10) gives the original publisher, page title, URL, the date that file read it, and the file. Tags:

| Tag | Meaning |
|---|---|
| **[primary]** | An official page that the named repo file opened and read |
| **[search extract]** | Seen only as search result text by the named repo file. Never print it without reading the page |
| **[repo]** | A figure already in the site's code or an approved plan |
| **[verify]** | Not confirmed by any source in the repo. Our general understanding, written down so the gap is visible. Read it at the source before it shapes a price or a sentence |
| **[ours]** | Our arithmetic or our proposal |

Global vendors that no repo file priced (Buildertrend, Fieldwire, Autodesk, Onsite, StrategicERP) get the page to read in §3.3, not a figure.

---

## 0. The answer in one screen

### 0.1 The ladder (from, before tax)

| Row | India | UAE, Qatar, Saudi Arabia (AED, QAR, SAR) | Kuwait | Oman | Bahrain | Unit | Default |
|---|---|---|---|---|---|---|---|
| **Lintora Core** | **INR 1,40,000** | **5,500** | **KWD 450** | **OMR 550** | **BHD 550** | once | priced (the founder's "from USD 1,500") |
| Lintora care with hosting | INR 3,000 | 500 | KWD 40 | OMR 50 | BHD 50 | a month, from month 4 | priced |
| Each further branch | INR 25,000 | 1,500 | KWD 120 | OMR 150 | BHD 150 | once | priced (Odanta's rung) |
| Each further company in the group | INR 50,000 | 2,500 | KWD 200 | OMR 250 | BHD 250 | once | priced |
| Live site view: each further active site | INR 1,000 | 250 | KWD 20 | OMR 25 | BHD 25 | a month | priced; the first site is in the core |
| Gulf payroll pack, one country | (not printed) | 5,000 | KWD 400 | OMR 500 | BHD 500 | once | priced; Kuwait quoted until its new system is read |
| Lintora in Arabic | (not printed) | 10,000 | KWD 800 | OMR 1,000 | BHD 1,000 | once | priced |
| Developer sales (units, bookings, payment plans, RERA) | INR 2,00,000 | 10,000 | KWD 800 | OMR 1,000 | BHD 1,000 | once | priced |
| Online payments, one gateway | INR 25,000 | 1,500 | KWD 120 | OMR 150 | BHD 150 | once | priced (Odanta's rung) |
| Client app in the stores | INR 1,00,000 | 5,000 | KWD 400 | OMR 500 | BHD 500 | once | priced (Odanta's rung) |
| AI: Ask Lintora (`ai-assistant`, list row) | INR 1,50,000 | 8,000 | KWD 650 | OMR 800 | BHD 800 | once | on the page |
| AI: DPR from a voice note (`ai-step`, list row) | INR 50,000 | 2,500 | KWD 200 | OMR 250 | BHD 250 | once | on the page |
| AI: WhatsApp enquiry assistant (`ai-whatsapp`, list row) | INR 50,000 | 4,000 | KWD 330 | OMR 400 | BHD 400 | once | on the page |
| AI: voice agent (`ai-voice`, list row) | INR 2,00,000 | 10,000 | KWD 800 | OMR 1,000 | BHD 1,000 | once | off the page at launch (PD14) |
| Care with an AI add-on (`care-sw`, list row) | INR 10,000 | 500 | KWD 40 | OMR 50 | BHD 50 | a month | replaces Lintora care |

**Quoted, never "from":** e-invoicing connections (UAE, Saudi Arabia, Oman), hosting inside a Gulf country until a shared deployment runs there, Dubai off-plan escrow fields, links to construction camera services, GPS tracker links, face attendance, worker languages beyond English, Malayalam and Hindi (each written with a native speaker), Tally export (PD16), the percentage of completion schedule, price variation claims, a licensed e-signature provider (features.md §5.27), and any change beyond the ready design.

**The Gulf, in one meaning** (§5.15): the **Gulf core** (in Lintora Core) holds VAT tax invoices in the company's currency, three-decimal dinars and a bilingual Arabic and English invoice and receipt; the **Gulf payroll pack** is priced per country; **Arabic screens** are priced on their own; **e-invoicing connections** are quoted.

### 0.2 The core in four lines

1. **INR:** USD 1,500 × 96.7733 (FBIL, 8 Oct 2026) = INR 1,45,159.95, rounded down to **INR 1,40,000** (3.55% below). It holds for any rate from 93.34 to 98.24 rupees a dollar.
2. **AED, QAR, SAR:** USD 1,500 × 3.6725 = AED 5,508.75, rounded down to **5,500** (0.16% below), the same numeral in all three.
3. **KWD, OMR, BHD** from AED 5,500 by `DINAR_RULE`: **KWD 450, OMR 550, BHD 550.**
4. **USD is not printed** (§4.4). It stays in the rows' source line, so the review can re-set the rupee figure from it.

### 0.3 The decisions that matter most (all sixteen in §8)

1. **PD1:** build the Lintora base once, at our cost, so "from USD 1,500" can hold. Default: yes; estimate the base before the first quote is signed.
2. **PD3:** the Gulf core at dollar parity (AED 5,500, your brief) rather than the list's India × 1.3 rule (AED 7,000). Default: your brief.
3. **PD5:** care INR 3,000 a month, not Odanta's INR 2,000: a construction company stores and syncs far more.
4. **PD8:** live view: the first site in the core, then INR 1,000 or AED 250 a month for each further active site.

---

## 1. How proposal prices work on this site (read from the code and the two plans)

1. **One source.** Every "from" price lives in `src/content/prices.ts` and prints through `src/lib/price.ts`; no page types a digit. The lint (`scripts/lib/it-lint.mjs`) fails any "from" figure that is not on the list. A row with `listedOn: "proposal"` is allowed only on its `page` and on the posts that sell it (`PROPOSAL_ROW_POSTS`).
2. **`row(id, service, name, scope, inr, gulf, unit, timeline, options)`.** The `gulf` figure prints as the same numeral in AED, QAR and SAR. The options: `detail` (the short line under the name), `dinar` (`{ kwd, omr, bhd }`), `markets` (`SEVEN` = INR plus the six Gulf currencies; `GULF6` = no rupees, used for Arabic), `listedOn`, `page`, `includesHosting` (the page then prints `AT_COST_USAGE`, usage only, in place of `AT_COST`) and `source`.
3. **`DINAR_RULE`** (set 2026-10-11): exact = (AED ÷ 3.6725) × the currency's rate to the dollar; for each step of 50, then 10, then 5, round down; keep the first figure that is at least 95% of exact. Rates: OMR 0.3845, BHD 0.376, KWD 0.30815 (the Central Bank of Kuwait's 308.150 fils, "Updated: Thu 08.10.2026", read 11 Oct 2026). Fixed figures, never a live conversion, re-set only at the review. A unit test (`scripts/it-services.test.mjs`) recomputes each dinar figure and keeps each, and QAR and SAR, within -5% to +1% of the AED figure's dollar value.
4. **`REVIEW_ON`:** 9 Jan 2027.
5. **The list's Gulf rule** (`docs/research/it-services-2026-10-09/pricing.md` §0.2): Gulf = the larger of India × 1.3 and the Gulf market floor, one numeral across AED, QAR and SAR. Software lands at India × 1.3; care and small items land at the Gulf floor (care AED 500).
6. **Odanta and Tailora use one ladder** (`prices.ts`, read 11 Oct 2026). The core figures, Tailora's care and the 50/50 terms are the founder's; the rest were set under his pricing delegation of 8 Oct 2026 ("You can decide pricing on your own").

| Rung | INR | AED, QAR, SAR | KWD, OMR, BHD | Unit |
|---|---|---|---|---|
| Core (one branch, 3 months of hosting) | 1,00,000 | 5,000 | 400, 500, 500 | once |
| Each further branch | 25,000 | 1,500 | 120, 150, 150 | once |
| Care with hosting | 2,000 | 500 | 40, 50, 50 | a month, from month 4 |
| Each further call flow | 50,000 | 2,500 | 200, 250, 250 | once |
| Arabic (Gulf only) | (1,00,000, not printed) | 5,000 | 400, 500, 500 | once |
| Online payments | 25,000 | 1,500 | 120, 150, 150 | once |
| App in the stores | 1,00,000 | 5,000 | 400, 500, 500 | once |

**What is new here.** You set this core in US dollars, not rupees. Two things follow: the rupee figure comes from a dated exchange rate (§4.1), and the Gulf figure sits at dollar parity, not at India × 1.3 (§4.6).

---

## 2. Exchange rates

| Rate | Value | Source | Read | Tag |
|---|---|---|---|---|
| INR per USD | **96.7733** | FBIL reference rate "as at 1.00pm of October 08, 2026", shown on the Reserve Bank of India's home page | 9 Oct 2026, by `docs/research/it-services-2026-10-09/pricing.md` §1 (also used by Odanta's plan §6.1) | [primary] |
| INR per AED | 26.3477 | The same FBIL panel (cross-check: 96.7733 ÷ 3.6725 = 26.3508) | same | [primary] |
| AED per USD | **3.6725** | The dirham's dollar peg (since 1997), as `prices.ts` and the IT pricing file use it | repo | [repo] |
| SAR per USD | 3.75 | SAMA's peg, unchanged since June 1986, per Argaam and Arab News reports | 9 Oct 2026, by the IT pricing file | [search extract] |
| QAR per USD | 3.64 | Qatar Central Bank's peg, since 2001, per Arabian Business | 9 Oct 2026, by the IT pricing file | [search extract] |
| KWD per USD | **0.30815** | Central Bank of Kuwait, 308.150 fils, "Exchange Rates, Updated: Thu 08.10.2026", cbk.gov.kw home page | 11 Oct 2026, by the dental build (`DINAR_RULE` comment in `prices.ts`) | [primary] |
| OMR per USD | 0.3845 | `DINAR_RULE.usdPegs.omr` (Odanta's plan §6.1 calls it a peg) | repo | [repo]; the original source is not recorded in the repo [verify at the Central Bank of Oman] |
| BHD per USD | 0.376 | `DINAR_RULE.usdPegs.bhd` (the same) | repo | [repo]; [verify at the Central Bank of Bahrain] |

**The newest rupee rate.** On Sunday 11 Oct the newest FBIL rate should be Friday 9 Oct 2026's (FBIL sets it on working days [verify]). It could not be read (above). The build reads it on the build day and re-runs §4.1. INR 1,40,000 holds for any rate from 93.34 to 98.24; the 8 Oct rate sits 1.5% below the top of that band.

---

## 3. What others charge

All facts below were read on 11 Oct 2026 as search result text by `seo.md` (source codes S1 to S82 there) unless the row says otherwise. None was opened at the vendor's page. **Every vendor figure is re-read on the vendor's own page before any post or page prints it** (seo.md CN1).

### 3.1 India

| Product | What it is | Price seen | Basis | Source (seo.md code) | Tag |
|---|---|---|---|---|---|
| Powerplay | Site app (attendance, materials, DPR, payroll) | "annual subscription of ₹74,999"; "Pro Plus ₹1,99,999 per year" | yearly | Powerplay's own comparison page (S10) | [search extract; verify] |
| Powerplay | | "from INR 71,999 per year" | yearly | Techjockey listing (S11) | [search extract; verify] |
| Powerplay | | "Pro ₹72,000/year; Pro+ ₹1.2 lakh/year" | yearly | a Construction Estimator India list (S6) | [search extract; verify]. **The three sources disagree** |
| Highrise ERP (Kanix Infotech, Pune) | Construction ERP | "INR 14328.00 Per Month" | tier and basis not stated | Techimply profile (S5) | [search extract; verify] |
| SiteSetu | Site app | ₹2,500 a month against "USD 2,500" | conflict | Capterra Canada and SaaSworthy (S13) | [search extract; verify] |
| RDash | Fit-out and builder platform | "about ₹1,500 a month" on one list | basis not stated | a Construction Estimator India list (S6) | [search extract; verify] |
| Buildsmart (Astral Ites LLP) | ERP listing | ₹2,00,000 and ₹3,50,000 | edition not stated | IndiaMART listings (S15) | [search extract; verify] |
| CloudHouse Technologies (Thrissur) | Custom ERP builder | "starting price of ₹2.5 lakh", about 8 weeks to go live | one-off build | its Kerala custom ERP page (S14) | [search extract] |
| Tally Prime | Accounting with construction add-ons | **Dropped (11 Oct 2026, unconfirmed).** The only figures seen came from a content-farm list, not from Tally, and may be old one-time licence prices of an earlier Tally product rather than yearly fees (`critic.md` F12) [verify: general knowledge] | | a Construction Estimator India list (S6) | read Tally Solutions' own price page before any post prints a Tally figure |
| Onsite (Onsite Teams, Delhi) | Site app | no price in any repo file | | to read: the vendor's pricing page | [verify] |
| StrategicERP (Mumbai) | Builder and developer ERP | no price in any repo file; whether it only quotes is not known | | to read: the vendor's site | [verify] |

### 3.2 The GCC

| Product | What it is | Price seen | Source | Tag |
|---|---|---|---|---|
| FirstBit (UAE) | General cloud ERP, sold to contractors | "from AED 475 a month"; per user or per company not recorded | FirstBit cloud ERP page (S52) | [search extract; verify the basis] |
| FirstBit's 2026 guide to construction ERP cost in the UAE | Cost guide | seen, but no figure was recorded | S52 | [verify] |
| ePROMIS, Xpedeon, Zepth, DANAOS ProjectVIEW, Emeron, Archdesk, SkyStruct, Sendan | Construction ERPs and implementers seen in the Gulf (seo.md §1.3, §2.2; features.md §3.3) | no price in any repo file; they appear to sell by demo and quote | S53 to S60, S70 | [verify] |

### 3.3 Global

| Product | What we know | Tag | To read |
|---|---|---|---|
| Procore | **Quotes only:** prices by "Annual Construction Volume" with unlimited users; no rupee list price (Capterra India, S75) | [search extract] | procore.com pricing page |
| Buildertrend | Not in any repo file. Our understanding: flat monthly plans in US dollars, in the hundreds of dollars a month | [verify] | buildertrend.com pricing page |
| Fieldwire (Hilti) | Not in any repo file. Our understanding: a free plan, then plans priced per user per month | [verify] | fieldwire.com pricing page |
| Autodesk Forma Build (was Autodesk Build; renamed 24 Mar 2026 per features.md §3.1) | Not in any repo file. Sold by subscription; the basis is not known | [verify] | Autodesk's pricing page for Forma Build (check the address after the rename) |
| Oracle Aconex, Primavera P6, RIB, Trimble Viewpoint, Sage | Enterprise suites; our understanding is that they sell through sales teams and quotes | [verify] | each vendor's site |
| Construction camera services (EarthCam, OxBlue, Evercam, OpticVyu) | No price in any repo file | [verify] | each vendor's site |

### 3.4 What the prices tell us

1. **India:** the visible prices are site app subscriptions (from about ₹1,500 a month on one list to ₹1,99,999 a year, about ₹16,667 a month) and one-off ERP listings (₹2,00,000 to ₹3,50,000); a Kerala custom builder starts at ₹2.5 lakh. INR 1,40,000 is below every one-off figure seen [ours].
2. **The Gulf:** almost nobody prints a price; FirstBit's AED 475 a month is the one figure seen. A dated price in seven currencies is itself a gap (seo.md §3, gap 11).
3. **Global suites** price by construction volume or per user, in US dollars, and print no rupees or dinars.
4. So "from USD 1,500" sits low on purpose. Its risk is not the market. Its risk is our own cost of building the base (PD1).

---

## 4. The core: from USD 1,500

### 4.1 Rupees: INR 1,40,000

- **Exact:** 1,500 × 96.7733 = **INR 1,45,159.95**.
- **Round down to a clean figure within 5%,** with the same method as `DINAR_RULE`, in rupee steps of 50,000, then 10,000, then 5,000:
  - step 50,000: INR 1,00,000, 31.1% below. Too far.
  - step 10,000: **INR 1,40,000**, 3.55% below (95% of exact is 1,37,901.95). Within 5%: take it.
- **INR 1,40,000 = USD 1,446.68** at 96.7733.
- **The band:** INR 1,40,000 stays at or below USD 1,500 while the rate is at least 1,40,000 ÷ 1,500 = 93.33, and stays within 5% while the rate is at most 1,40,000 ÷ 0.95 ÷ 1,500 = 98.25. So it holds from **93.34 to 98.24** rupees a dollar.
- **Not chosen:** INR 1,45,000 (0.11% below: closer, but no rung on the ladder uses it, and it reads like a live conversion); INR 1,50,000 (3.33% above USD 1,500, so "from USD 1,500" would be untrue in India).
- **The meta description:** "INR 1,40,000" is 12 characters, the width seo.md §5.2 measured its meta with. "Lintora, construction ERP from INR 1,40,000: leads, BOQ estimates, team boards, purchases, labour, equipment, accounts, a client portal, WhatsApp updates." is 147 characters plus the name, so 152 to 160 for names of 5 to 13 letters [ours, counted by script].

### 4.2 The one Gulf figure: AED, QAR and SAR 5,500

- **Exact:** 1,500 × 3.6725 = **AED 5,508.75**.
- **Round down** on the Gulf ladder's steps (1,000, then 500):
  - step 1,000: AED 5,000, 9.23% below. Too far.
  - step 500: **AED 5,500**, 0.16% below. Take it.
- **Dollar value of the same numeral:** AED 5,500 = USD 1,497.62; QAR 5,500 = USD 1,510.99 (0.89% above the AED value; the test allows up to +1%); SAR 5,500 = USD 1,466.67 (2.07% below).
- **One honest note:** QAR 5,500 is USD 11 (0.73%) above USD 1,500. The site's one-numeral rule accepts this (§1 item 5), and the test band holds.

### 4.3 KWD, OMR and BHD by `DINAR_RULE`, step by step

AED 5,500 ÷ 3.6725 = **USD 1,497.62**.

| Currency | Rate | Exact (USD 1,497.62 × rate) | Step 50 | 95% of exact | Passes? | Figure | Below exact |
|---|---|---|---|---|---|---|---|
| KWD | 0.30815 | 461.49 | floor(461.49 ÷ 50) × 50 = 450 | 438.42 | 450 ≥ 438.42: yes | **KWD 450** | 2.49% |
| OMR | 0.3845 | 575.83 | floor(575.83 ÷ 50) × 50 = 550 | 547.04 | 550 ≥ 547.04: yes | **OMR 550** | 4.49% |
| BHD | 0.376 | 563.10 | floor(563.10 ÷ 50) × 50 = 550 | 534.95 | 550 ≥ 534.95: yes | **BHD 550** | 2.33% |

All three land on the first step (50), so the 10 and 5 steps are not needed. Each is inside the test's band of -5% to +1%.

**Kuwait's rate moves; the figures do not, until the review.** KWD 450 holds for KWD rates from 0.30048 to 0.31629. Every other row in this file sits on the 10 step at 4.66% below, and holds from 0.2938 to 0.30926. So **every construction row keeps its KWD figure from 0.30048 to 0.30926**, and today's 0.30815 is inside. Above 0.30926 the AED 250 and AED 500 rows find no KWD figure at all under the three steps; Odanta's and Tailora's AED 500 care rows share this (§9, item 6).

### 4.4 Should USD be printed? Default: no

1. The site prints seven markets, and Marketlube sells in India and the GCC. A USD column speaks to no one we sell to.
2. `GULF_DINAR_NOTE` says Gulf prices are "fixed figures set for Gulf projects, never a live conversion". A printed USD figure invites the reader to convert and compare, and the rupee figure sits 3.55% under it on purpose.
3. The price lint reads INR, AED, QAR, SAR, KWD, OMR and BHD. A USD figure is a number no check reads, so a stale one could stay up.
4. The page's JSON-LD Offers carry the seven currencies (seo.md §5.7).
5. The dollar anchor stays where it does its job: in the rows' source line (`CONSTRUCTION_PRICE_SOURCE`, §7) and in this file, so the review can re-set the rupee figure from it.

Revisit only if Marketlube starts selling outside India and the GCC.

### 4.5 What the core buys, and the condition behind it

**The from-scope** (features.md §5, as the plan settles the marks; [ours]):

- **One company with one office.** Any number of projects, sites, staff users, client logins, subcontractors and suppliers. No fee per user.
- **Every core feature** of features.md (279 of 380 after the review of 11 Oct 2026, which applied §5.12 and added §5.27's rows; 267 of 367 before): leads and CRM; estimating and preconstruction; projects with **a board for each team**; daily progress; drawings, RFIs and submittals; change orders; quality, safety and snags; procurement, stores and subcontractors; equipment and fleet; workforce, payroll and HR with India's statutory payroll; accounts with GST and TDS; the client portal with work status, money and "where the money went"; automations with the 45 core starter rules; WhatsApp on the company's own number through the official platform (messages at cost); reports; roles and audit log.
- **The apps:** the staff web app, the site app (one installable web app that works offline, in English, Malayalam and Hindi) and the client portal (a web app in English and Malayalam). Wage slips go on WhatsApp in English, Malayalam or Hindi. Bengali, Assamese, Odia, Tamil and other worker languages are an add-on, quoted per language, each written with a native speaker (§5.11; features.md MB-07, MB-10).
- **Live site view for one active site:** the relay set-up and up to 8 cameras on one recorder [ours]; the relay box at cost.
- **For a Gulf company (the Gulf core, §5.15):** VAT tax invoices in the company's currency (three decimals for KWD, OMR and BHD), on bilingual Arabic and English invoice and receipt templates (PD6), with VAT summaries and the country settings (features.md AC-19, AC-20, RP-13, SG-08).
- **Set-up on the ready design:** the company's name, logo, letterheads, number series, cost codes, packages, cost types, rates, tax set-up, team boards and message templates; **one import from Excel** (projects, BOQ, suppliers, subcontractors, workers, opening balances); testing; one day of training at a Kerala office, remote elsewhere.
- **Hosting for the first 3 months.**
- **Go-live:** within 8 weeks, with a first working draft in about 2 weeks (PD4). Odanta's is within 6 weeks; Lintora sets up more modules, an import of BOQs and balances, WhatsApp templates that Meta reviews, and a camera relay.

**The condition (PD1).** The list's own ERP rows price the first module with its foundation at INR 4,00,000 and four to six linked modules at INR 12,00,000 (`erp-first`, `erp-suite`). Lintora's core has 25 modules. INR 1,40,000 is only honest if **the Lintora base is built once, at our cost, as real reusable software**, and each company pays to set it up on that ready design, as Odanta's C23 and Tailora's W2 require. The base's effort is not estimated here. Without it, the first company is quoted higher, or the from-scope narrows to a first phase (leads, estimates, projects with team boards, daily progress, the client portal with live view and money, accounts), with the rest phased in at the list's `erp-module` rung.

**The line under the price on the page** (the template prints it; Odanta's form): "The design, the screens and the scope are ready, so you pay for building Lintora around your company on that design, not for designing it from nothing."

### 4.6 The Gulf figure breaks the list's × 1.3 rule, on your word

- **India × 1.3:** INR 1,40,000 ÷ 26.3508 = AED 5,313; × 1.3 = AED 6,907, so **AED 7,000** (by `DINAR_RULE`: KWD 580, OMR 700, BHD 700).
- **Your brief:** "starts from 1500 usd, equivalent round figure inr, kwd, etc.", one dollar value everywhere: **AED 5,500**.
- **Default: your brief.** Know the effect: Odanta's Gulf core is AED 5,000 (USD 1,361) for a clinic system, so Lintora is only 10% dearer in the Gulf, while in India it is 40% dearer (INR 1,40,000 against INR 1,00,000). If you want the Gulf on the list's rule, AED 7,000 is the figure (PD3).

---

## 5. The other rows

Each row below says what it buys, its figure in all seven markets, whether it sits on Odanta's ladder, why, and the default. All figures were checked by script against `DINAR_RULE` at KWD 0.30815 (scratch script, 11 Oct 2026).

### 5.1 Lintora care with hosting (a month, from month 4)

| India | AED, QAR, SAR | KWD | OMR | BHD |
|---|---|---|---|---|
| **INR 3,000** | 500 | 40 | 50 | 50 |

- **Covers** (Odanta's scope): hosting on shared infrastructure in the company's country region, daily backups of data and files with a tested restore, security updates, fixes, uptime monitoring, and the live view of the first site. Files up to an allowance set in the quote; above it, storage at cost. The page prints `AT_COST_USAGE` (`includesHosting: true`).
- **Off Odanta's rung in India, on purpose.** Odanta's INR 2,000 is for one clinic. A construction company has dozens of site users syncing offline, daily DPR photos, drawings and camera snapshots. INR 3,000 is inside the founder's own SafarDesk band ("INR 2,000 to 4,000 a month, or less, depending on usage", hosting included; Odanta's plan §6.4), and it is a figure the list already uses (`care-web`). It is INR 36,000 a year, 26% of the core build [ours].
- **The Gulf stays on the ladder:** AED 500 is the list's Gulf care floor. As with Odanta (its C7), the Gulf figure applies **once a shared deployment runs in that country; quoted until then**, and the page says so beside it. A UAE company's e-invoices must be stored in the UAE once e-invoicing starts (`rules-gcc.md` §1.2) [verify how that falls on our hosting].
- **Alternatives (PD5):** INR 2,000 (Odanta's rung, one care figure across all proposals) or INR 4,000 (the top of the SafarDesk band).

### 5.2 Each further branch (once)

| India | AED, QAR, SAR | KWD | OMR | BHD |
|---|---|---|---|---|
| INR 25,000 | 1,500 | 120 | 150 | 150 |

- **On Odanta's ladder.** A branch is an office or region with its own number series, stores, bank accounts, staff and reports, with one view across branches (features.md AD-03, already an add-on). A project is never a branch: the core runs any number of projects.
- In India, a branch in another state usually holds its own GST registration, which is when a contractor needs one [verify].
- About 1 week each.

### 5.3 Each further company in the group (once)

| India | AED, QAR, SAR | KWD | OMR | BHD |
|---|---|---|---|---|
| INR 50,000 | 2,500 | 200 | 250 | 250 |

- **A new row, on an existing rung** (Odanta's call flow rung). A separate company in the same group: its own books, tax numbers, letterheads, number series, bank accounts and opening balances, with shared lists (items, suppliers, workers) and one login (features.md AD-02, already an add-on).
- **Why twice a branch:** two sets of books and the transfers between them are about twice a branch's set-up [ours]. Many Kerala groups run a construction firm, a developer firm and a Gulf sister company (features.md §9, item 33 [ours]).
- **A company in another country** also takes that country's set-up: its payroll pack (§5.5) and its hosting (quoted until a shared deployment runs there).
- 1 to 2 weeks each.

### 5.4 Live site view: each further active site (a month)

| India | AED, QAR, SAR | KWD | OMR | BHD |
|---|---|---|---|---|
| INR 1,000 | 250 | 20 | 25 | 25 |

- **The first active site is in the core,** because live work from CCTV is in your brief. Each further site pays from the month it connects; switch it off when the site closes and move the box.
- **Covers:** the site's link to our media server, live view on demand for staff and the client, a snapshot every 10 to 30 minutes in site hours, daily, weekly and whole-project time-lapse, the viewing log, the offline alert, and snapshot storage for the project and its defect period (features.md CV-01 to CV-10, §7). Up to 8 cameras on one recorder [ours].
- **At cost, in the company's name:** the relay box (one small computer per site; its price was not read this run [verify]), the site's internet, and any new camera or recorder.
- **Why monthly, per site:** the running cost follows the active sites. A camera's snapshots come to about 0.58 GB a month, and live view sends about 0.45 GB an hour per viewer (features.md §7.3). Storage is cheap (under USD 0.16 a camera a month at Cloudflare R2's listed USD 0.015 per GB-month, an example store [search extract via features.md §7.3]); the media server and our support time are the larger part and are not priced yet [verify on the chosen host].
- **Why AED 250 in the Gulf:** it is the smallest clean Gulf figure that `DINAR_RULE` can turn into KWD, OMR and BHD figures. AED 100, 150 and 200 find no KWD figure; AED 250 gives KWD 20, OMR 25 and BHD 25 [ours, by script]. It keeps the same India to Gulf ratio as Odanta's care (INR 2,000 to AED 500).
- **Saudi Arabia:** client live view on Saudi sites needs a legal check before go-live (features.md §7.4: the transfer or publishing of camera recordings without approval is banned) [search extract; verify]. The Saudi line on the page says so.
- **The cost to watch:** in the Gulf, over three years, two further sites cost more than the whole build in the Dubai sample (§6.2). **Alternatives (PD8):** one flat fee for all sites (INR 5,000 or AED 1,500 a month; KWD 120, OMR 150, BHD 150), or a one-time INR 25,000 or AED 1,500 for each site connected, with the running cost inside care.

### 5.5 Gulf payroll pack, one country (once)

| India | AED, QAR, SAR | KWD | OMR | BHD |
|---|---|---|---|---|
| (INR 1,00,000, never printed) | 5,000 | 400 | 500 | 500 |

- **Markets:** `GULF6`. India's statutory payroll (PF, ESI, professional tax, TDS on salary, welfare funds) is already in the core (features.md HR-08).
- **Covers one country:** the salary file for its wage protection system (UAE WPS file; Saudi Mudad; Qatar WPS; Oman WPS; Bahrain's LMRA WPS), end of service gratuity by that country's law, leave salary, air tickets, the summer midday window in attendance, overtime and the site calendar, Ramadan hours, and nationals counts (Nitaqat through Qiwa in Saudi Arabia, with GOSI; the targets the company enters elsewhere) (features.md HR-16, HR-17, QS-14, AR-27, AR-47; rules-gcc.md §14). The first file is tested with the company's bank or exchange house before go-live.
- **Why priced, when Odanta quotes its country packs:** a salary file is a file the company uploads through its bank; no authority onboards or certifies us, unlike insurance e-claims [ours]. The rung is Arabic's and the store apps' (AED 5,000).
- **The files changed in 2026** (rules-gcc.md, "The facts the planner most needs", item 4, all [search extract]): UAE wages due by the 1st of the next month and 85% paid on time from 1 Jun 2026; Qatar wages due on the 1st, through WPS within seven days, from 8 Sep 2026; Kuwait's new wage payment system (KWPS) from late Sep 2026; Bahrain's LMRA WPS mandatory from Feb 2026; Oman 90% of workers through WPS from Nov 2025 wages; Saudi Mudad with a 30-day window since 1 Mar 2025. Care keeps the files current.
- **Kuwait (PD10):** quoted until we read KWPS's file rules; then this row. The UAE file's layout itself was not read either (rules-gcc.md §1.3) [verify with a UAE bank before the first quote].
- 3 to 4 weeks, with a test file at the company's bank.

### 5.6 Lintora in Arabic (once)

| India | AED, QAR, SAR | KWD | OMR | BHD |
|---|---|---|---|---|
| (INR 2,00,000, never printed) | 10,000 | 800 | 1,000 | 1,000 |

- **Markets:** `GULF6`, as Odanta's Arabic.
- **Covers:** right-to-left screens for staff, the site app and the client portal; Arabic and English quotations, purchase orders, work orders, payment certificates, receipts, statements and letters; written with a native Arabic writer, never machine-translated. No Arabic voice.
- **Off Odanta's rung (twice it), on purpose:** Lintora has 25 modules and 367 features (features.md §5.26) against Odanta's 282 and Tailora's 232, and many more printed documents. The rung is `ai-voice`'s (AED 10,000).
- **Saudi tax invoices must be in Arabic** (`SAR_EINVOICE_NOTE`, ZATCA, read 9 Oct 2026 [primary]), and rules-gcc.md asks for bilingual Gulf invoice templates by default. So the bilingual tax invoice and receipt are in the Gulf core (PD6), and a Saudi company can bill legally without this row.
- **Alternative (PD11):** AED 5,000 (Odanta's rung) for the client portal and the documents only, with staff screens later.
- 4 to 6 weeks.

### 5.7 Developer sales (once)

| India | AED, QAR, SAR | KWD | OMR | BHD |
|---|---|---|---|---|
| INR 2,00,000 | 10,000 | 800 | 1,000 | 1,000 |

- **It is an extra** (features.md RE, 13 add-on features). Covers: the unit grid and price list, bookings and allotment letters, payment plans, demand letters raised only after the engineer certifies the stage, the buyer ledger with interest on delay, home loan disbursements, brokers and commissions, the buyer portal, possession, change requests, cancellations and refunds; in India, the RERA quarterly report draft and the 70% account tracking (RE-01 to RE-13, AC-24).
- **On the list's `erp-module` rung** (each further module: INR 2,00,000, AED 10,000): it is a whole module, close to a sales CRM.
- **The Gulf:** RERA is India's law, so the Gulf gets the rest of the module. Dubai off-plan fields (Oqood number, project escrow, milestone releases) are "later" in features.md (RE-14) and quoted.
- Links to Marketlube's `/blog/real-estate-crm-kerala` for developers who only need sales.
- 4 to 6 weeks.

### 5.8 Online payments, one gateway (once)

| India | AED, QAR, SAR | KWD | OMR | BHD |
|---|---|---|---|---|
| INR 25,000 | 1,500 | 120 | 150 | 150 |

- **On Odanta's ladder, with Odanta's scope:** pay links on WhatsApp and in the client portal, payments matched to the bill, through one licensed gateway (UPI and cards in India, KNET in Kuwait through a licensed gateway, cards in the Gulf).
- **The core keeps** a UPI QR and the bank details on every bill and in the portal (no gateway needed). Stage payments are large and usually go by bank transfer, so this row is for companies that want cards and pay links [ours]. Gateway fees at cost.
- 1 to 2 weeks.

### 5.9 Client app in the stores (once)

| India | AED, QAR, SAR | KWD | OMR | BHD |
|---|---|---|---|---|
| INR 1,00,000 | 5,000 | 400 | 500 | 500 |

- **On Odanta's ladder, with Odanta's terms:** the same client portal, published in the App Store and Google Play under the company's name from the company's own developer accounts, with notifications. Store fees at cost. Apple's guideline 4.2.6 rejects template apps a provider submits for its clients (Odanta's plan §6.3) [repo].
- **The site app** stays an installable web app (features.md MB-01). Its store listing, if a company wants it, is this row again.
- 3 to 5 weeks, with store review.

### 5.10 The AI add-ons (the list's own rows)

| Add-on | List row | India | AED, QAR, SAR | KWD, OMR, BHD | Default |
|---|---|---|---|---|---|
| **Ask Lintora**: answers from the company's own data, shows its working, acts only after Confirm, never approves bills or moves money (features.md AI-01 to AI-08) | `ai-assistant` | INR 1,50,000 | 8,000 | 650, 800, 800 | on the page |
| **DPR from a voice note**: the engineer speaks, AI fills the report for the engineer to check (DP-10). English first; Malayalam and Hindi after tests on the company's own recordings | `ai-step` | INR 50,000 | 2,500 | 200, 250, 250 | on the page |
| **WhatsApp enquiry assistant**: answers approved questions, books site visits, hands over to a person | `ai-whatsapp` | INR 50,000 | 4,000 | 330, 400, 400 | on the page |
| **Voice agent** for incoming enquiry calls | `ai-voice` | INR 2,00,000 | 10,000 | 800, 1,000, 1,000 | **off the page at launch** (PD14): features.md §6.1 says "Lintora makes no AI phone calls in this plan" |
| Care with any AI add-on | `care-sw` | INR 10,000 a month | 500 | 40, 50, 50 | replaces Lintora care, as on Odanta |

- **No new rows:** the AI parts cost what `/pricing` and `/services/ai-automation` already print. Their dinar figures already exist in `prices.ts`.
- **The add-on line on the page** (computed by the template from the rows, never typed): Core INR 1,40,000 · with Ask Lintora INR 2,90,000 · with the voice DPR as well INR 3,40,000; in the Gulf AED, QAR or SAR 5,500 · 13,500 · 16,000.
- **Care with AI:** Odanta's plan does not say whether hosting stays inside `care-sw`. Default: yes, since the shared deployment hosts the company anyway [ours]; the plan should say it in one line.
- **AI by country:** as Odanta's C14: India first; the UAE only on UAE-hosted services; Saudi Arabia, Qatar, Kuwait, Oman and Bahrain off until the company's adviser confirms where its data may be processed [repo].

### 5.11 Quoted, never "from"

| Item | Why quoted |
|---|---|
| E-invoicing connections (features.md AC-25): the UAE (through the company's Accredited Service Provider), Saudi Arabia (through its Fatoora solution), Oman (Fawtara) | Each runs through a provider or an authority's platform we have not connected yet; rules-gcc.md says Lintora "hands invoices to the company's own accredited provider or Fatoora solution; it never claims its own engine" |
| Hosting inside a Gulf country, until a shared deployment runs there | Odanta's C7 |
| Dubai off-plan escrow and Oqood fields (RE-14) | "Later" in features.md |
| Links to construction camera services (CV-11), GPS trackers (EQ-13), face attendance (HR-15) | Each depends on a vendor's API terms or hardware [verify] |
| Worker languages beyond English, Malayalam and Hindi: Bengali, Assamese, Odia, Tamil, Urdu, Nepali and others (MB-07, MB-10) | Each is written with a native speaker and tested with workers before it ships (decided 11 Oct 2026; the core keeps English, Malayalam and Hindi on the site app and the wage slip) |
| Percentage of completion schedule (AC-27), price variation claims (CO-11), a licensed e-signature provider (AD-14) | Added after the review (features.md §5.27); each depends on the company's contracts, its accountant's method or a provider's terms |
| Tally export (AC-21) | PD16: quoted by default; INR 25,000 if you want it priced |
| Kuwait payroll file | Until KWPS's rules are read (PD10) |
| Changes beyond the ready design; a dedicated server | As on Odanta |

### 5.12 Moves between core and add-on, so the page and the price list agree

As Tailora's plan did with branches (its §3), the plan stage should apply these and recount features.md §5.26:

1. **Live site view (CV-01 to CV-10)** stays core, metered: one site in the core, further sites on §5.4's row.
2. **CP-08 and SG-05** split: the UPI QR and bank details stay core; gateway pay links and cards move to §5.8's add-on.
3. **CP-01's store apps and MB-09** are §5.9's row.
4. **HR-16, HR-17, QS-14, AR-27 and AR-47** are §5.5's pack.
5. **AC-19 and AC-20** split (PD6): VAT tax invoices in the company's currency, three decimals and the bilingual invoice and receipt move to the Gulf core; e-invoicing connections stay quoted.
6. **AD-02, AD-03, RE and the AI module** already sit in add-ons, matching §5.3, §5.2, §5.7 and §5.10.

**Applied in features.md on 11 Oct 2026** (its §5.26): AC-19, AC-20, RP-13 and SG-08 are core; e-invoicing connections are their own quoted row, AC-25; HR-16, HR-17, QS-14, AR-27 and AR-47 are tagged "Gulf payroll pack"; CP-08 and SG-05 carry a note that cards and pay links need §5.8 (no count change). The new count is 279 core, 72 add-on, 29 later, 380 in all; the core is still one company on the ready design, so the price does not move.

### 5.13 Usage, at cost, in the company's name

| Usage | Rate (dated, tagged) |
|---|---|
| WhatsApp to Indian numbers | utility ₹0.115, marketing ₹0.8631, plus 18% GST; the first 1,000 service messages a month per number free since 1 Oct 2026; utility messages inside the 24-hour window are charged too (`docs/research/ai-agents-2026-10-09/facts.md` §3.2) [rates secondary] |
| WhatsApp to UAE numbers | utility AED 0.0576, marketing AED 0.2115, plus 5% VAT (same file) [rates secondary] |
| The relay box at each live view site; site internet | at cost [verify the box's price] |
| File storage above the care allowance | at cost; for scale, Cloudflare R2 lists USD 0.015 per GB-month with no egress fee (features.md §7.3) [search extract] |
| Payment gateway fees; app store fees; SMS and email; AI model usage | at cost |

### 5.14 Terms

- **Payment:** 50% to start and 50% on completion and testing approval, for every build and add-on (the founder's terms, as on Odanta and Tailora; PD15). Care and live view sites are charged a month at a time; the page says "a month", nothing more.
- **Tax:** `TAX_LINE` ("before GST (18%) in India and before VAT where it applies in the Gulf") and `AED_VAT_NOTE` beside AED. Qatar and Kuwait have no VAT in force (rules-gcc.md) [search extract].
- **Currency:** the quote and invoices use the currency printed for the company's country, at the list figure.
- **Review:** 9 Jan 2027 (`REVIEW_ON`). Re-read FBIL and the Central Bank of Kuwait; re-set the rupee core by §4.1 and the dinars by `DINAR_RULE`, only then.
- **Other terms (Odanta's):** the written quote fixes the company's price; changes after approval are quoted; the data is always the company's; the source code on request after the final payment; training visits outside Kerala at travel cost.

### 5.15 The Gulf: one table of what sits where (11 Oct 2026)

The review (`critic.md` must fix 3) found "the Gulf pack" meaning three things across the files. This table is the one meaning; `features.md` (§5.24's note) and `rules-gcc.md` §14 are retagged to match. A row with [verify] in `rules-gcc.md` stays off until its rule is read at source, whatever its part.

| Part | What it holds | Features | `rules-gcc.md` §14 rows | Price |
|---|---|---|---|---|
| **Gulf core** (in Lintora Core for any Gulf company, PD6) | VAT tax invoices in the company's currency with a VAT code per line (UAE 5%, Saudi Arabia 15%, Oman 5%, Bahrain 10%; no VAT in Qatar and Kuwait); the UAE retention VAT event; VAT at the certified phase in Saudi Arabia; VAT summaries; KWD, OMR and BHD to three decimals; a bilingual Arabic and English invoice and receipt, Arabic names checked by a native writer; the country settings (currency, VAT codes, weekend); the UAE's 10-year liability date; the Saudi withholding tax field on foreign supplier bills; health insurance as a worker paper with expiry; UAE corporate tax fields; post-dated cheques; the privacy notices, consent records and camera limits of every country | AC-19, AC-20, RP-13, SG-08, QS-13, AC-07, HR-11, AC-28, AC-30, CV-01 to CV-10 | VAT rates; retention VAT; Saudi certified phase; Arabic on tax invoices; three decimals; decennial liability; Saudi withholding tax; health insurance; the six data protection rows (the notice and consent parts); the camera rows; licences, retention, advances and marketing windows | in Lintora Core: AED, QAR or SAR 5,500 · KWD 450 · OMR or BHD 550 |
| **Gulf payroll pack**, one country | The wage protection salary file (UAE WPS, Saudi Mudad, Qatar WPS, Oman WPS, Bahrain's LMRA portal), gratuity, leave salary, air tickets, the midday break in attendance, overtime and the site calendar with its stop and restart pushes, Ramadan hours, nationals counts (Nitaqat through Qiwa, with GOSI; the targets a company enters for the other five) | HR-16, HR-17, QS-14, AR-27, AR-47 | the six wage rows; gratuity; midday ban windows; Saudization; other nationalisation targets; Ramadan hours | §5.5: AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500 a country; Kuwait quoted until KWPS's rules are read (PD10) |
| **Arabic**, priced on its own | Right-to-left screens for staff, the site app and the client portal; Arabic quotations, purchase orders, work orders, payment certificates, statements and letters (the invoice and receipt are already core) | CP-20, MB-08 | none on its own: the core's bilingual invoice covers the tax rule | §5.6: AED, QAR or SAR 10,000 · KWD 800 · OMR or BHD 1,000 |
| **Quoted** | E-invoicing connections (the UAE's Accredited Service Provider, Saudi Arabia's Fatoora solution, Oman's Fawtara); hosting inside a Gulf country (Saudi in-Kingdom storage, Doha, the UAE) until a shared deployment runs there; Dubai off-plan escrow fields; Urdu, Nepali and other worker languages | AC-25, AD-11, RE-14, MB-10 | UAE, Saudi and Oman e-invoicing; the hosting parts of the Saudi and Qatar data rows; Dubai off-plan escrow | §5.11 |

---

## 6. Sample costs (sample data: two fictional firms; our figures only, from the ladder above)

Assumptions [ours]: before tax; usage at cost and not added; live view sites billed for every month of the period; care from month 4.

### 6.1 A mid-size contractor in Kerala (sample)

A fictional contractor in Kozhikode with a branch office in Kochi; 6 to 8 active sites; about 40 staff and 200 workers on the site app (no user fees); live view on 3 sites at a time (1 in the core, 2 more); online payments; English and Malayalam; no store apps.

**A. Without AI**

| Item | Year one | Three years |
|---|---|---|
| Lintora Core | INR 1,40,000 | INR 1,40,000 |
| Branch (Kochi) | INR 25,000 | INR 25,000 |
| Online payments | INR 25,000 | INR 25,000 |
| Care with hosting, INR 3,000 a month from month 4 | INR 27,000 (9 months) | INR 99,000 (33 months) |
| Live view, 2 more sites at INR 1,000 a month | INR 24,000 | INR 72,000 |
| **Total before GST** | **INR 2,41,000** | **INR 3,61,000** |
| With 18% GST | INR 2,84,380 | INR 4,25,980 |

Five years (for seo.md's CN1): INR 4,81,000 before GST. In dollars, for you only: year one about USD 2,490, three years about USD 3,730.

At cost on top: WhatsApp (a sample 2,500 utility messages a month, such as weekly wage slips, client updates and supplier orders, is about ₹288, or ₹339 with GST, at the rate in §5.13), three relay boxes, site internet, gateway fees.

**B. With Ask Lintora and the voice DPR:** build INR 3,90,000; `care-sw` at INR 10,000 a month from month 4; live view as above. **Year one INR 5,04,000; three years INR 7,92,000** before GST (INR 5,94,720 and INR 9,34,560 with GST); model usage at cost.

### 6.2 A mid-size contractor in Dubai (sample)

A fictional contractor in Dubai with a branch office in Abu Dhabi; 6 active sites; about 40 staff and 250 workers; the UAE payroll pack (WPS file, gratuity, midday window); online payments by card; live view on 3 sites at a time; English.

**A. Without Arabic or AI**

| Item | Year one | Three years |
|---|---|---|
| Lintora Core | AED 5,500 | AED 5,500 |
| Branch (Abu Dhabi) | AED 1,500 | AED 1,500 |
| UAE payroll pack | AED 5,000 | AED 5,000 |
| Online payments | AED 1,500 | AED 1,500 |
| Care with hosting, AED 500 a month from month 4 | AED 4,500 | AED 16,500 |
| Live view, 2 more sites at AED 250 a month | AED 6,000 | AED 18,000 |
| **Total before VAT** | **AED 24,000** | **AED 48,000** |
| With 5% VAT where it applies | AED 25,200 | AED 50,400 |

In dollars, for you only: year one about USD 6,535, three years about USD 13,070.

- **Quoted on top:** UAE e-invoicing through the company's Accredited Service Provider. Revenue below AED 50 million: provider by 31 Mar 2027, live by 1 Jul 2027; AED 50 million or more: live by 1 Jan 2027, with a provider that had to be appointed by 30 Oct 2026, a deadline that will have passed by the time this page goes out (rules-gcc.md §1.2) [primary, as that file read it]. A large firm without a provider by then talks to its tax adviser first. Also hosting inside the UAE until a shared UAE deployment runs (the care figure applies from then).
- **At cost:** WhatsApp (the same 2,500 utility messages a month is AED 144, or AED 151.20 with VAT), relay boxes, gateway fees.
- **What stands out:** live view on two further sites (AED 18,000 over three years) costs more than the whole build (AED 13,500). That is AED 250 being the smallest figure the dinar rule allows (§5.4). PD8 has the alternatives.

**B. With Arabic and Ask Lintora:** build AED 31,500. **Year one AED 42,000; three years AED 66,000** before VAT (`care-sw` is also AED 500 a month in the Gulf).

### 6.3 For seo.md's CN1: the core, care and live view by number of sites (sample)

| Sites with live view | India, year one | India, three years | India, five years | Gulf, year one | Gulf, three years | Gulf, five years |
|---|---|---|---|---|---|---|
| 1 (in the core) | INR 1,67,000 | INR 2,39,000 | INR 3,11,000 | 10,000 | 22,000 | 34,000 |
| 3 | INR 1,91,000 | INR 3,11,000 | INR 4,31,000 | 16,000 | 40,000 | 64,000 |
| 10 | INR 2,75,000 | INR 5,63,000 | INR 8,51,000 | 37,000 | 103,000 | 169,000 |

Gulf figures are AED, QAR or SAR. Before tax; no other add-ons.

### 6.4 Against what others charge (India, three years; an honest finding for CN1 and CN7)

| Option | Three years | Note |
|---|---|---|
| Powerplay at the three yearly figures seen | INR 2,15,997 to 5,99,997 | a site app, not a full ERP; sources disagree (§3.1) |
| Highrise at "INR 14328.00 Per Month" | INR 5,15,808 | basis unstated |
| SiteSetu at ₹2,500 a month | INR 90,000 | conflicting listing |
| CloudHouse custom ERP | from INR 2,50,000 to build | running cost not seen |
| **Sample A above** | **INR 3,61,000** | build INR 1,90,000 included |

**The finding:** a small firm that only needs attendance, materials and petty cash pays less for a site app. Lintora wins on scope (the client portal with live view and "where the money went", team boards, full accounts), on ownership (the company's own data and WhatsApp number) and on the Gulf, not on the cheapest monthly bill. CN1 and CN7 should say so, as Odanta's DN7 does.

---

## 7. How it lands in `prices.ts` (the plan; the build writes it)

```ts
// src/content/prices.ts (the plan; ten rows after the pet care rows)
export type PriceId =
  /* ...the 35 existing ids... */
  | "construction-core" | "construction-care" | "construction-branch" | "construction-company"
  | "construction-site-view" | "construction-payroll-gcc" | "construction-arabic"
  | "construction-sales" | "construction-paylink" | "construction-apps";

/** The source line of the construction ERP rows (pricing.md, 11 Oct 2026) */
export const CONSTRUCTION_PRICE_SOURCE =
  "Lintora proposal prices, 11 Oct 2026 (docs/research/construction-2026-10-11/pricing.md; the core's from USD 1,500 is the founder's brief, set at FBIL's INR 96.7733 a dollar of 8 Oct 2026 and the dirham's 3.6725 peg; the rest on Odanta's ladder under his pricing delegation of 8 Oct 2026)";

/** The open proposal that sells the construction rows (seo.md §5.1) */
const CONSTRUCTION = "/proposals/construction-erp-software";
const C = { markets: SEVEN, listedOn: "proposal", page: CONSTRUCTION, source: CONSTRUCTION_PRICE_SOURCE } as const;

row("construction-core", "erp-development", "Lintora Core",
  "a construction ERP on our ready design: one company and office, any number of projects, sites and users, the staff, site and client web apps, live view at one site, 3 months of hosting",
  140000, 5500, "once", "within 8 weeks",
  { ...C, detail: "One company, on our ready design", dinar: { kwd: 450, omr: 550, bhd: 550 } }),
row("construction-care", "erp-development", "Lintora care with hosting",
  "care and hosting for one company: hosting in your country's region, daily backups of data and files, security updates and fixes, live view at one site; storage above the quoted allowance at cost",
  3000, 500, "month", "from month 4",
  { ...C, detail: "Hosting included, one company", dinar: { kwd: 40, omr: 50, bhd: 50 }, includesHosting: true }),
row("construction-branch", "erp-development", "Lintora: each further branch",
  "each further branch or region: its number series, stores, bank accounts, staff and reports, with one view across branches",
  25000, 1500, "once", "about 1 week", { ...C, dinar: { kwd: 120, omr: 150, bhd: 150 } }),
row("construction-company", "erp-development", "Lintora: each further company",
  "each further company in your group: its own books, tax numbers, letterheads and number series, with shared lists and one login",
  50000, 2500, "once", "1 to 2 weeks", { ...C, dinar: { kwd: 200, omr: 250, bhd: 250 } }),
row("construction-site-view", "erp-development", "Live site view: each further site",
  "live view from the site's own cameras for each further active site: on demand, snapshots, time-lapse and a viewing log, up to 8 cameras on one recorder; the relay box at cost",
  1000, 250, "month", "from the month the site connects", { ...C, dinar: { kwd: 20, omr: 25, bhd: 25 } }),
// its rupee figure is never printed (Gulf payroll only; India's statutory payroll is in the core): GULF6
row("construction-payroll-gcc", "erp-development", "Gulf payroll pack, one country",
  "one Gulf country's payroll: its wage protection salary file, end of service gratuity, leave salary, air tickets and the summer midday window in attendance",
  100000, 5000, "once", "3 to 4 weeks, with a test file at your bank", { ...C, markets: GULF6, dinar: { kwd: 400, omr: 500, bhd: 500 } }),
// its rupee figure is never printed (Arabic is for Gulf companies; quoted on request in India): GULF6
row("construction-arabic", "erp-development", "Lintora in Arabic",
  "Arabic for staff, site teams and clients: right-to-left screens, Arabic and English quotations, orders, payment certificates and receipts, with a native Arabic writer",
  200000, 10000, "once", "4 to 6 weeks", { ...C, markets: GULF6, dinar: { kwd: 800, omr: 1000, bhd: 1000 } }),
row("construction-sales", "erp-development", "Developer sales",
  "unit sales for developers: the unit grid, bookings, payment plans, demand letters after each certified stage, buyer ledger, brokers and the buyer portal; RERA reports in India",
  200000, 10000, "once", "4 to 6 weeks", { ...C, dinar: { kwd: 800, omr: 1000, bhd: 1000 } }),
row("construction-paylink", "erp-development", "Lintora online payments",
  "pay links and online payments for client bills through one licensed gateway (UPI and cards in India, KNET in Kuwait, cards in the Gulf)",
  25000, 1500, "once", "1 to 2 weeks", { ...C, dinar: { kwd: 120, omr: 150, bhd: 150 } }),
row("construction-apps", "app-development", "Client app in the stores",
  "the same client app in the App Store and Google Play, from the company's own developer accounts, with notifications",
  100000, 5000, "once", "3 to 5 weeks, with store review", { ...C, dinar: { kwd: 400, omr: 500, bhd: 500 } }),
```

- **`service`:** `erp-development` for every row but the store app (`app-development`), so each Offer points at the ERP service page that links the proposal (seo.md §5.8). Odanta and Tailora used `custom-software-development`; either works, because no service page lists a proposal row in `priceIds`.
- **`listedOn: "proposal"`** for every row until you release the page (PD13), as Tailora's W10.
- **`src/lib/offers.ts`:** `PRICE_SECTION` maps the ten ids to the proposal's `#price`.
- **The lint:** a `CONSTRUCTION_PRICE_POSTS` list in `scripts/lib/it-lint.mjs` with the posts that print our prices: `construction-erp-cost-india` (CN1), `construction-software-kerala` (CN2), `construction-software-uae` (CN3), `construction-software-saudi-arabia` (CN4), `construction-payroll-wps-gcc` (CN6) and `construction-erp-vs-site-app` (CN7); added to `PRICE_POSTS` and to `PROPOSAL_ROW_POSTS` under the page. CN5 and CN8 print no price of ours. Every vendor figure a post quotes goes into `PRICE_ALLOW` with its URL and read date, only after it is re-read at the vendor's page.
- **Tests:** `scripts/it-services.test.mjs` counts rows with `dinar` as 5 + 7 + 7 + 10 = 29, and the `DINAR_RULE` test reproduces all ten new rows unchanged at KWD 0.30815. Add one check that the core's INR figure is the §4.1 rule applied to USD 1,500 at the rate in the source line.
- **The AI rows** need nothing: their dinar figures already exist.

---

## 8. Founder decisions, with defaults

| # | Decision | Default | Other choice |
|---|---|---|---|
| PD1 | Build the Lintora base once, at our cost, so the core can be INR 1,40,000 | **Yes.** Estimate the base's effort before the first quote is signed (not estimated here) | Quote the first company higher, or narrow the from-scope to a first phase (§4.5) |
| PD2 | The rupee core | **INR 1,40,000** (USD 1,500 at 96.7733, rounded down within 5%) | INR 1,45,000 (closer) or INR 1,50,000 (above USD 1,500, so "from USD 1,500" would be untrue) |
| PD3 | The Gulf core | **AED, QAR or SAR 5,500; KWD 450; OMR or BHD 550** (your brief: dollar parity) | AED 7,000; KWD 580; OMR or BHD 700 (the list's India × 1.3) |
| PD4 | Go-live | **Within 8 weeks**, a first working draft in about 2 weeks | Odanta's 6 weeks with a narrower first phase |
| PD5 | Care with hosting | **INR 3,000 a month**; AED 500; KWD 40; OMR or BHD 50; from month 4; Gulf figure once a shared deployment runs there | INR 2,000 (Odanta's) or INR 4,000 |
| PD6 | Gulf basics in the core | **Yes:** VAT tax invoices in the company's currency, three decimals, a bilingual Arabic and English invoice and receipt (the whole Gulf split is §5.15) | Leave them in a quoted country pack (then the Gulf "from" price cannot bill on its own) |
| PD7 | Branches and companies | **Branch INR 25,000; company INR 50,000** (AED 1,500 and 2,500) | One row for both at INR 25,000 |
| PD8 | Live site view | **First site in the core; INR 1,000 or AED 250 a month for each further active site** | A flat INR 5,000 or AED 1,500 a month for all sites; or INR 25,000 or AED 1,500 once per site connected |
| PD9 | Gulf payroll pack | **Priced, AED 5,000 a country** (GULF6) | Quoted, as Odanta's country packs |
| PD10 | Kuwait payroll | **Quoted until KWPS's file rules are read** | Priced from the start |
| PD11 | Arabic | **AED 10,000** for screens, the client portal, the site app and the documents | AED 5,000 for the client portal and documents only |
| PD12 | Developer sales | **Priced, INR 2,00,000 or AED 10,000** | Quoted; or left to `/blog/real-estate-crm-kerala` and a CRM build |
| PD13 | /pricing | **Proposal only** until you release the page; then list Core and care, as Odanta's | List at once |
| PD14 | AI voice agent | **Off the page at launch** (features.md: no AI phone calls in this plan); `ai-voice` at its list price on request | Listed on the page for incoming enquiry calls only |
| PD15 | Payment terms | **50% to start, 50% on completion and testing approval** (yours) | |
| PD16 | Tally export | **Quoted** | Priced at INR 25,000 (a short export to the company's Tally) |

---

## 9. What could not be verified, risks and open questions

1. **No new reading today** (search budget used up, fetches blocked). Every outside fact is from a repo file's earlier read. Re-read the vendors' pages before CN1, CN3 or CN7 prints any figure.
2. **The rupee rate of 9 Oct 2026** was not read. The build reads FBIL on the build day; INR 1,40,000 holds from 93.34 to 98.24.
3. **Global prices** (Buildertrend, Fieldwire, Autodesk Forma Build) and Indian ones (Onsite, StrategicERP) are not in any repo file: §3.3 says what to read.
4. **The relay box's price, and our media server's cost,** are not read or measured. Both shape PD8. Price them on the chosen hardware and host before the first quote.
5. **The base's own cost** (PD1) is not estimated. It is the biggest risk to "from USD 1,500".
6. **A gap in `DINAR_RULE` that this file shares with Odanta and Tailora:** above a KWD rate of 0.30926, the rule finds no KWD figure for AED 250 or AED 500 (the steps 10 and 5 both land more than 5% below, and the next step up is above the exact value). At 0.310 the care rows of all three proposals would fail the test. A fourth step of 1 for figures under 100 would fix it; it is a shared rule, so the lead decides.
7. **Saudi live view** needs a legal check (features.md §7.4) [verify].
8. **KWPS** (Kuwait, late Sep 2026) and the UAE WPS file layout were not read.
9. **GST registration per state for branches** [verify].
10. **Whether hosting stays inside `care-sw`** with an AI add-on is unstated on Odanta too (§5.10).
11. **FirstBit's AED 475 a month:** per user or per company is not recorded.
12. **Tally's prices were dropped** (§3.1, 11 Oct 2026): the only figures seen were on a content-farm list and are unconfirmed. No Tally figure goes in any post until Tally Solutions' own price page is read.
13. **The UAE's 30 Oct 2026 provider deadline** (revenue of AED 50 million or more) passes before release; every line that mentions it says it as a past deadline (§6.2).

---

## 10. Sources

All read on the date shown by the repo file named; this stage read only repo files (11 Oct 2026).

**Exchange rates**
- Reserve Bank of India, home page, FBIL reference rates panel, "As at 1.00pm of October 08, 2026", https://www.rbi.org.in/ . Read 9 Oct 2026 by `docs/research/it-services-2026-10-09/pricing.md` §1 and §9. [primary]
- Argaam, SAMA's riyal peg, https://www.argaam.com/en/article/articledetail/id/404305 ; Arabian Business, "Qatar won't depeg against dollar", https://www.arabianbusiness.com/gcc/qatar-won-t-depeg-against-dollar-513908 . Read 9 Oct 2026 by the same file. [search extract]
- Central Bank of Kuwait, home page, "Exchange Rates, Updated: Thu 08.10.2026", 308.150 fils per US dollar, cbk.gov.kw. Read 11 Oct 2026 by the dental build; recorded in `src/content/prices.ts` (`DINAR_RULE`). [primary]
- OMR 0.3845 and BHD 0.376: `src/content/prices.ts` `DINAR_RULE`; `docs/research/dental-2026-10-11/plan.md` §6.1. [repo; the original source is not recorded]

**Vendor prices** (read 11 Oct 2026 as search result text by `docs/research/construction-2026-10-11/seo.md`; codes are that file's)
- S5: Techimply, "Highrise ERP" profile, https://www.techimply.com/profile/highrise-erp-construction-management-software
- S6: Construction Estimator India, India construction ERP comparison and related lists, https://constructionestimatorindia.com/?p=10059 , https://constructionestimatorindia.com/?p=12057 , https://constructionestimatorindia.com/?p=12160 , https://constructionestimatorindia.com/?p=7654
- S10: Powerplay, "Buildertrend, Procore, and Powerplay Comparison", https://www.getpowerplay.in/compare/buildertrend-vs-procore/
- S11: Techjockey, Powerplay listing, https://techjockey.com/detail/powerplay
- S13: Capterra Canada, "SiteSetu", https://www.capterra.ca/software/1111796/SiteSetu ; SaaSworthy, "SiteSetu pricing", https://www.saasworthy.com/product/sitesetu/pricing
- S14: CloudHouse Technologies, custom ERP development in Kerala, https://cloudhousetechnologies.com/services/custom-erp-development-in-kerala
- S15: IndiaMART, Astral Ites LLP ERP solutions, https://m.indiamart.com/astraltechnologies/erp-solutions.html
- S52: FirstBit, cloud ERP, https://firstbit.ae/services/deployment/cloud ; FirstBit, ERP implementation cost for a construction company in the UAE in 2026, https://www.firstbit.ae/blog/guides/how-much-does-erp-implementation-cost-for-a-construction-company-in-the-uae-in-2026-a-complete-break/
- S75: Capterra India, Procore, https://capterra.in/software/56250/procore

**Usage rates**
- WhatsApp rates from 1 Oct 2026: `docs/research/ai-agents-2026-10-09/facts.md` §3.2 (India: Free Press Journal, 30 Sep 2026, https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 ; UAE: ChatMaxima, https://chatmaxima.com/whatsapp-api-pricing/uae/ ; Meta's free service messages: WhatsApp Business FAQ, https://whatsappbusiness.com/resources/faq). [rates secondary; the Meta rule primary, as that file read it]
- Cloudflare, Workers pricing (R2), https://workers.cloudflare.com/pricing/.md . Read 11 Oct 2026 by `features.md` §7.3. [search extract]
- Camera data sums: `features.md` §7.3 (IP Security Depot, Zosi and VMukti, as listed there). [search extract; sums ours]

**Rules used for scope**
- `docs/research/construction-2026-10-11/rules-gcc.md` (11 Oct 2026): VAT, e-invoicing dates (UAE Ministerial Decision 244 as amended, its G02 to G04), Arabic on tax invoices, the six wage protection systems.
- `src/content/prices.ts` `SAR_EINVOICE_NOTE` (ZATCA, read 9 Oct 2026). [primary]
- `docs/research/construction-2026-10-11/features.md` (modules, tags, CCTV design, privacy limits).

**Repo files used:** `src/content/prices.ts`; `scripts/lib/it-lint.mjs`; `scripts/it-services.test.mjs`; `src/lib/price.ts`; `src/lib/offers.ts`; `docs/research/dental-2026-10-11/plan.md` §6; `docs/research/pets-2026-10-11/plan.md` §6 and §11; `docs/research/it-services-2026-10-09/pricing.md` §0 to §1; `docs/research/construction-2026-10-11/features.md`, `seo.md`, `rules-gcc.md`. The arithmetic was run by a scratch script (not in the repo) and can be re-run from §4 and §5.
