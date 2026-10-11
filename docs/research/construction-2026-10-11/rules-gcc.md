# Rules a construction ERP must handle in the GCC (rules stage, Gulf)

> **Name note (11 Oct 2026):** the product name is not chosen yet. This file says "[Name]" or "the construction ERP".

**Researched 11 Oct 2026, IST**, for [Name], the construction ERP Marketlube (a growth partner in Calicut, Kerala) is planning for contractors, builders and developers, and interior fit-out firms in the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain. Planning only: no other file, account or live page was changed. India's rules are another file.

**This is not legal or tax advice.** It is a research note for planning the product. Each construction company checks its own duties with its own lawyer, tax adviser, accountant and the ministry or authority that licenses it, before go-live.

**Models:** `docs/research/pets-2026-10-11/rules.md` (Tailora) for format and depth; `docs/research/dental-2026-10-11/rules.md` (Odanta) for the Gulf tax, data, hosting and message rules, which are reused here and not redone.

**Module codes** follow `docs/research/construction-2026-10-11/features.md` §4 and §5: HM Home, LD Leads, ES Estimating, PJ Projects, TB Team boards, DP Daily progress, DC Documents, CO Change orders, QS Quality and safety, PR Procurement, ST Stores, SC Subcontractors, EQ Equipment, HR Workforce, payroll and HR, AC Accounts, RE Real estate sales, CP Client portal, CV Live site view, AU Automations, WA WhatsApp, RP Reports, AD Company and audit, MB Site app, SG Settings and country packs, AI Ask [Name]. Feature IDs (HR-16, QS-14, AR-27 and so on) are the ones in that file.

---

## How the sources were read (please read this first)

**No page and no new search could be read today.**

- **Fetch:** WebFetch of `https://www.mohre.gov.ae/en/media-center/news` failed with "getaddrinfo ENOTFOUND www.mohre.gov.ae" (11 Oct 2026). The features researcher saw the same failure on other hosts the same day (`features.md` §1).
- **Search:** the first WebSearch of this stage returned "this turn's web search budget is used up (limit: 200 WebSearch calls per turn, shared by every agent in it)". The budget is shared by every agent in this run and was already used up. No search was run for this file, and the tool's own message says not to work around it, so none was attempted.

So **every outside fact below comes from a file in this repo that read it on a stated date**, with the publisher, title and URL that file recorded. Nothing was re-read by this stage. The tags say how the original reader saw it:

- **[primary]** an official text (law, ministry, regulator) that the named repo file opened and read.
- **[primary, extract]** an official page or PDF seen only as search result text.
- **[search extract]** a law firm, tax adviser, news site or vendor page seen only as search result text. Never print these without reading the page.
- **[verify]** not confirmed by any source in the repo. It is our general understanding, written down so the gap is visible, and **must be read at source before it shapes a screen, a rule or a sentence on the site**.
- **[ours]** our reading or our product decision.

Source IDs (G01 and so on) point to the source log in §16, which gives the publisher, the page title, the URL, the date read and the repo file that read it.

---

## The facts the planner most needs

1. **VAT:** UAE 5%, Saudi Arabia 15%, Oman 5%, Bahrain 10%; none in force in Qatar and Kuwait as far as these sources go (§1.1, §2.1, §3.1, §4.1, §5.1, §6.1).
2. **E-invoicing is coming in four countries, on different clocks.** UAE: business and government invoices only; revenue of AED 50 million or more goes live on 1 Jan 2027, with a provider that had to be appointed by 30 Oct 2026 (a deadline that will have passed by release, so pages and posts say it in the past); everyone else appoints one by 31 Mar 2027 and goes live on 1 Jul 2027; each e-invoice within 14 days; stored in the UAE (§1.2). Saudi Arabia, in the site's own words: "Saudi Arabia: tax invoices must be in Arabic, and VAT-registered businesses whose VAT-subject revenue passed SAR 187,500 in any year from 2022 to 2025 must connect to ZATCA's Fatoora platform by 1 February 2027 (ZATCA, read 9 Oct 2026)" (§2.2). Oman: Fawtara from 1 Apr 2027 for yearly supplies above OMR 5 million and from 1 Oct 2027 for all others (Tax Authority Decision 189/2026; corrected by the review on 11 Oct 2026, the four phases from Aug 2026 were replaced) (§5.2). Bahrain: no date (§6.1). Qatar: a draft law only (§3.1). Kuwait: nothing (§4.1). **[Name] hands invoices to the company's own accredited provider or Fatoora solution; it never claims its own engine.**
3. **Arabic on tax invoices:** required in Saudi Arabia (§2.1); Kuwait's consumer law asks for invoices "written in Arabic" [search extract] (§4.2); the UAE Ministry of Finance says "some local Emirates might require invoices in Arabic" (§1.2). So every Gulf invoice template is bilingual by default [ours].
4. **Wages go through a wage protection system in all six countries, and 2026 changed four of them:** UAE wages due by the 1st of the next month and 85% paid on time, from 1 Jun 2026 (§1.3); Qatar wages due on the 1st, through WPS within seven days, from 8 Sep 2026 (§3.3); Kuwait's new KWPS from late Sep 2026 (§4.3); Bahrain's LMRA WPS mandatory from Feb 2026 (§6.2). Oman: 90% of workers through WPS from Nov 2025 wages (§5.3). Saudi Arabia: Mudad, with a 30-day upload window since 1 Mar 2025 (§2.3). All [search extract].
5. **Summer midday bans (2026 seasons, now over):** UAE 12:30 to 3:00 pm, 15 Jun to 15 Sep; Saudi Arabia 12:00 noon to 3:00 pm, 15 Jun to 15 Sep; Qatar 10:00 am to 3:30 pm, 1 Jun to 15 Sep; Kuwait 11:00 am to 4:00 pm, 1 Jun to 31 Aug; Oman 12:30 to 3:30 pm, 1 Jun to 31 Aug; Bahrain 12:00 noon to 4:00 pm, dates to verify. All [search extract]. Attendance, the daily progress report and team boards must stop outdoor work in the window (§7).
6. **End of service gratuity:** the UAE formula is sourced (21 days' basic pay a year for the first five years, 30 days after, capped at two years' pay) [search extract]. The other five formulas are [verify] and must come from the labour laws before payroll is coded (§8).
7. **Nationalisation:** Saudi Arabia's Nitaqat has counted only Saudi employees whose contracts are documented on Qiwa since 15 Apr 2026 [search extract]. Emiratisation, Qatarisation, Kuwaitisation, Omanisation and Bahrainisation targets were not in any repo source [verify] (§9).
8. **Data laws:** UAE PDPL (Federal Decree-Law 45 of 2021), whose executive regulations were "yet to be issued" in March 2026; Saudi PDPL, with draft changes (consultation to 5 Nov 2026) that would make companies store personal data in the Kingdom; Qatar Law 13 of 2016; Bahrain Law 30 of 2018; Oman Royal Decree 6/2022, fully enforceable since 5 Feb 2026; Kuwait has no general law, only CITRA's regulation for telecom licensees (§10).
9. **Live CCTV for clients:** Saudi Arabia bans transferring or publishing security camera recordings without approval (fine SR 20,000) and cameras in changing rooms and toilets (SR 10,000) [search extract], so **client live view on Saudi sites stays off until the company's lawyer confirms it**. Dubai keeps recordings at least 31 days under SIRA's rules [search extract]. Audio is off everywhere (§11).
10. **Contract money:** retention is set by the contract, typically 5 to 10%, with no Saudi duty to ring-fence it [search extract]; VAT timing differs: UAE retention is taxed at the earliest of payment, the invoice for it, or 12 months after certified completion [search extract, 2018 source]; in Saudi Arabia VAT falls due when an approved completion certificate covers a phase [search extract] (§12).
11. **Marketing:** UAE calls 9 am to 6 pm, no Do Not Call Register numbers, an unanswered person at most once a day and twice a week [primary]; UAE marketing SMS 7 am to 9 pm [primary, extract]; Saudi Arabia: prior consent, and no promotional SMS 10 pm to 9 am, or 1 am to 12 noon in Ramadan [secondary; corrected by the review on 11 Oct 2026, it read "8 pm to 8 am"]; Kuwait 7 am to 10 pm [secondary]; Qatar prior consent [secondary]; Bahrain stops within 10 working days of an objection [primary] (§13).
12. **Contractor licences:** Saudi Arabia needs Saudi Contractors Authority membership through Muqawil, SAR 750 to 10,000 a year by size [search extract]. The Dubai, Abu Dhabi, Qatar, Kuwait, Oman and Bahrain licensing and grading bodies were not in any repo source [verify] (§1.9, §2.9 and each country).

---

## 0. What each country changes in [Name] (one screen)

"Not found" means no repo source covered it, not that no rule exists. "[verify]" cells are our understanding only.

| Need | UAE | Saudi Arabia | Qatar | Kuwait | Oman | Bahrain |
|---|---|---|---|---|---|---|
| VAT on bills (AC-19, Gulf core) | 5% | 15% | None in force | None | 5% | 10% |
| E-invoicing (AC-25, quoted) | B2B and B2G; AED 50m+ live 1 Jan 2027, rest 1 Jul 2027 | Fatoora Phase 2 waves; Wave 25 (above SAR 187,500) by 1 Feb 2027 | Draft law (Cabinet, 6 May 2026) | None | Fawtara: 1 Apr 2027 (supplies above OMR 5m), 1 Oct 2027 (others) | No date |
| Arabic on tax invoices (AC-19: the Gulf core's bilingual invoice) | "Some local Emirates might require" | Yes (VAT IR Art. 53) | Arabic language law covers documents [verify scope] | Consumer law: Arabic [verify for B2B] | [verify] | [verify] |
| Salary file (HR-16, Gulf payroll pack) | WPS through MOHRE; due by the 1st; 85% on time | Mudad; 30-day upload window; GOSI | WPS; due the 1st, transfer within 7 days | KWPS (Central Bank, late Sep 2026); PAM | WPS for 90% of workers | All salaries through LMRA's WPS portal |
| End of service | 21 days a year (first 5), then 30; cap 2 years | [verify] | [verify] | [verify] | [verify] | [verify] |
| Midday ban, 2026 (QS-14, Gulf payroll pack) | 12:30 to 3:00 pm, 15 Jun to 15 Sep | 12:00 to 3:00 pm, 15 Jun to 15 Sep | 10:00 am to 3:30 pm, 1 Jun to 15 Sep | 11:00 am to 4:00 pm, 1 Jun to 31 Aug | 12:30 to 3:30 pm, 1 Jun to 31 Aug | 12:00 to 4:00 pm; dates [verify] |
| Nationals in the workforce | Emiratisation [verify] | Nitaqat: Qiwa contracts only, since 15 Apr 2026 | [verify] | [verify] | [verify] | [verify] |
| Data law (client, worker, camera data) | PDPL 45/2021; DIFC and ADGM have their own | PDPL (SDAIA); draft: store in the Kingdom | PDPPL 13/2016 | No general law; CITRA rule for licensees | PDPL RD 6/2022, enforceable 5 Feb 2026 | PDPL 30/2018 |
| CCTV (CV) | Dubai SIRA: keep 31 days at least; Abu Dhabi [verify] | Camera law: no sharing without approval; banned places | [verify] | [verify] | Not found | Not found |
| Contractor licence (AD, SG) | [verify] | SCA membership (Muqawil) | [verify] | [verify] | [verify] | [verify] |
| Marketing (WA, LD) | Calls 9 am to 6 pm; DNCR; SMS 7 am to 9 pm | Prior consent; no promotional SMS 10 pm to 9 am | Prior consent | 7 am to 10 pm | Not confirmed | Stop within 10 working days |
| Currency (AC-20, Gulf core) | AED, 2 decimals | SAR, 2 | QAR, 2 | KWD, 3 | OMR, 3 | BHD, 3 |

---

## 1. United Arab Emirates

### 1.1 VAT on construction bills

- **Rate.** Standard rate 5% since 1 Jan 2018; supplies are standard rated, zero rated or exempt (G08) [primary, extract; read 11 Oct 2026 by the Tailora rules stage].
- **Stage billing and retention.** Construction is treated as a continuous supply billed in stages at 5%; for retention, the date of supply is the earliest of payment, the tax invoice for the retention, or 12 months after the work is certified complete (BDO UAE, G09, a 2018 note on the FTA's real estate guide) [search extract, seen 11 Oct 2026]. **Check the current FTA guide before coding (§17).**
- **Homes for UAE nationals.** The FTA revised its guide on VAT refunds for UAE nationals building new homes (VATGRH1) in 2026 (PwC, G10) [search extract, seen 11 Oct 2026]. [ours] The owner claims the refund with the contractor's tax invoices, so those invoices must carry every field the guide asks for.

**[Name] must:** keep a VAT code per bill line (standard, zero, exempt, out of scope), set by the company's accountant; put the company's TRN and the client's TRN (where registered) on every tax invoice; raise a separate VAT line for retention when its date of supply arrives (payment, its own invoice, or the 12-month date, whichever is first) with a reminder 30 days before the 12-month date (AU); produce a "VAT refund pack" for a UAE national's home (all stage invoices for that villa in one PDF) as a setting (AC-19).

### 1.2 E-invoicing (Ministry of Finance)

Reused from the site's own post `src/content/blog/uae-e-invoicing.md` (its sources read 4 Oct 2026) and Odanta rules §2.7 (MoF page "Last updated on 09/10/2026", read 11 Oct 2026).

- **Scope.** "Any Person conducting Business in the State in respect of every Business Transaction", VAT-registered or not (Ministerial Decision 243 of 2025, Art. 3; MoF Guidelines v1.1) (G01) [primary]. Business-to-consumer transactions, and businesses that make only such sales, stay out "until such time determined by a decision issued by the Minister" (Decision 244 of 2025, Art. 5(2)) (G02) [primary].
- **Timeline** (Decision 244, as amended by Resolution 66 of 2026): revenue of AED 50 million or more had to appoint an Accredited Service Provider by 30 Oct 2026, a deadline that will have passed by the time the page and posts go out, and goes live by 1 Jan 2027; below AED 50 million, by 31 Mar 2027 and live by 1 Jul 2027; government entities by 1 Oct 2027 (G02, G03) [primary; the government date from secondary summaries in serp-gcc.md, 8 Oct 2026]. The MoF calls this "a targeted and final adjustment" with "no further extensions" (G04) [primary].
- **Duties.** Issue and send each e-invoice or e-credit note within 14 days of the transaction (Decision 243, Art. 6(5)); store all e-invoices and data "within the State" (Art. 11); report a system failure within 2 business days (Art. 12) (G01) [primary]. 51 fields on an electronic tax invoice, 49 on a commercial e-invoice (MoF mandatory fields list v1.0, 23 Feb 2026) (G06) [primary].
- **Penalties** (Cabinet Decision 106 of 2025): AED 5,000 a month for not implementing on time; AED 100 per late e-invoice, up to AED 5,000 a month; AED 1,000 a day for late failure reports (G05) [primary].
- **Language.** The MoF FAQ says "some local Emirates might require invoices in Arabic" (G07) [primary, read 4 Oct 2026].
- **[ours] For construction:** a contractor billing a developer, a main contractor or a company is in scope; a contractor billing an individual home owner is B2C and out for now; a subcontractor's bills to the contractor are e-invoices the contractor must be able to receive. Whether a stage bill to an individual who owns a villa through a company is B2B is the tax adviser's call.

**[Name] must:** hold all 51 fields on each client bill, credit note and subcontractor bill (TRN or TIN, item descriptions, units, VAT per line); send bills to the company's accredited provider through its API or a file it accepts (no in-house e-invoicing engine); receive supplier and subcontractor e-invoices from the provider into PR and SC; keep e-invoice data on UAE hosting (§10.2); count days from the transaction date and warn on day 10 (AU); log provider failures with time, so the company can report within 2 business days.

### 1.3 Wages: the Wage Protection System (MOHRE)

- **The 2026 rule.** Ministerial Resolution 340 of 2026, in force 1 Jun 2026, replaces Resolution 598 of 2022: a month's wages are due by the first day of the next month (it was up to the 15th); the compliance threshold rose from 80% to 85% of wages due; exempt groups include workers in a dispute and on documented unpaid leave (Deloitte, G11) [search extract, seen 11 Oct 2026]. EY (26 May 2026) gives the same due date and 85% (G11) [search extract]. The day-by-day sanctions differ between Deloitte and EIG Law [verify on MOHRE].
- **The file.** Payroll vendors sold to UAE contractors name WPS salary files (SIF) as a must-have (FirstBit, in `features.md` §3.3) [search extract]. The SIF layout itself was not read [verify with the company's bank or exchange house].
- **Health insurance.** Mandatory for private-sector employees in every emirate since 1 Jan 2025 [search only, Gulf News and others, via Odanta rules §2.5].
- **Ramadan.** MOHRE cut private-sector working hours by two hours a day in Ramadan 2026, as in earlier years (Khaleej Times, G26, cited in our post `ramadan-marketing-strategy.md`) [search extract; read date not recorded in that post].

**[Name] must:** build the WPS file from approved payroll (HR-16) with each worker's MOHRE person code, labour card number, IBAN or card number, and the employer's MOHRE establishment ID [verify field list]; set the due date to the 1st of the next month and warn 3 working days before (AR-47); show "% of wages due paid on time" against 85% each month, leaving out flagged exempt workers (dispute, documented unpaid leave); keep each worker's health insurance policy and expiry with reminders (HR-11, AR-46); hold Ramadan hours in the site calendar (PJ-10) so attendance and overtime count right.

### 1.4 End of service gratuity

- **Formula.** 21 days' basic pay for each of the first five years and 30 days for each year after, capped at two years' pay (Morgan Lewis, Dec 2021, on Federal Decree-Law 33 of 2021; Afridi & Angell) (G12) [search extract, seen 11 Oct 2026]. Article number, the one-year minimum and part-year rules [verify in the law].

**[Name] must:** accrue gratuity each month per worker from basic pay (not allowances), shown as a liability in AC; apply the 5-year step and the 2-year cap; leave out unpaid leave days if the law says so [verify]; produce a final settlement sheet (gratuity, leave salary, air ticket if the contract gives one, deductions) for HR and accounts to approve; never pay before approval (AD-06).

### 1.5 The midday break (summer 2026)

- **Dates and hours.** 15 Jun to 15 Sep 2026, 12:30 to 3:00 pm, the 22nd year of the rule; concrete pours and asphalt work that cannot stop are exempt; employers must give shade, water and cooling (Khaleej Times, G13) [search extract, seen 11 Oct 2026].
- **Fines.** AED 5,000 per worker up to AED 50,000 for a company, from older articles (Gulf News, People Matters, G13) [search extract; verify for 2026].

**[Name] must:** see §7 (all six countries share one design).

### 1.6 Emiratisation

- **Not in any repo source.** Our understanding [verify]: companies with 50 or more employees raise the Emirati share of skilled jobs by 2 percentage points a year; companies with 20 to 49 employees in named sectors, construction among them, must hire Emiratis; unfilled places cost an annual contribution per missing Emirati; Emiratis' pension contributions go to the federal pension authority. The targets, the sector list, the 2026 and 2027 amounts and the pension rates all need MOHRE's and the pension authority's own pages.

**[Name] must:** record nationality per worker (HR-01); count Emiratis in skilled jobs against the company's target by half year, as a setting with the figures the company gives; handle pension contributions for Emirati staff as a payroll line whose rates are set in settings, not hard coded.

### 1.7 Data protection (worker, client and camera data)

- **The law.** Federal Decree-Law 45 of 2021 (PDPL), in force 2 Jan 2022; it "prohibits the processing of personal data without the consent of its owner, except for some cases"; people may ask for corrections and to "restrict or stop the processing" (u.ae, G15) [primary, read 9 Oct 2026 by facts-AI]. Article 4 exceptions include employment and contract performance; people may object to direct marketing; breaches reported "immediately upon becoming aware" (DLA Piper, G16) [secondary, read 9 Oct 2026]. "The Implementing Regulations ... have yet to be issued" (Chambers, 10 Mar 2026, G17) [secondary, read 9 Oct 2026]. Some 2026 blogs claim they were issued; none is primary [verify].
- **Free zones.** The DIFC and ADGM have their own data protection regimes [repo: facts-AI §2.3]. A contractor licensed there follows those [verify].
- **Taking or sharing pictures.** Federal Decree-Law 34 of 2021, Art. 44: invading privacy with an IT device without consent, including taking or sharing pictures of people, carries at least six months in prison and a fine of AED 150,000 to 500,000 (BSA; Hadef & Partners, G18) [search extract, seen 11 Oct 2026]. How it applies to fixed site cameras and client live view [verify with counsel].
- **Health data law.** Federal Law 2 of 2019 keeps health data from care given in the UAE inside the UAE (Odanta rules §2.2) [primary]. [ours] A contractor is not a health provider, but workers' medical fitness results are health data; keep them on UAE hosting and out of WhatsApp.

**[Name] must:** show a privacy notice to clients at portal sign-up and to workers at registration (English and Arabic, written with the Gulf core's bilingual templates, plus the worker's own language where the company has it: MB-07, MB-10); record consent per channel for marketing (WA); give clients and workers a way to see and correct their data and to stop marketing; keep worker documents (passport, Emirates ID, medical) behind HR roles only (AD-04, AD-05); log every view of a worker's file (AD-07); breach runbook with "report at once" for the UAE.

### 1.8 CCTV: Dubai (SIRA) and Abu Dhabi

- **Dubai.** Under the Security Industry Regulatory Agency's rules, recordings are kept at least 31 days (Al Tamimi, "Surveillance cameras in Dubai", G19) [search extract, seen 11 Oct 2026]. Which sites must have SIRA-approved systems, who may install them, and whether remote viewing by a third party (the client) needs SIRA approval [verify on SIRA].
- **Abu Dhabi.** Not in any repo source. Our understanding [verify]: security systems are regulated by the Abu Dhabi Monitoring and Control Centre, with approved installers. Rules on retention and remote viewing [verify].
- **Openness.** The UAE PDPL stresses openness and applies outside the DIFC and ADGM (Freshfields; UAE Ahead) [search extract, via `features.md` §7.4].

**[Name] must:** see §11 (one design for all six countries), with Dubai's 31-day minimum held on the site's NVR, not in [Name].

### 1.9 Contractor licences and classification

- **Not in any repo source.** Our understanding [verify]: a contractor needs an emirate trade licence with the right construction activity; Dubai Municipality and Abu Dhabi's authorities register or grade building contractors, and the grade limits which projects they may take. The bodies, grade names, value limits and renewal cycles [verify on Dubai Municipality, Dubai Economy and Tourism, and Abu Dhabi's TAMM].

**[Name] must:** keep a licence register in settings (trade licence number, issuing body, activities, grade, expiry) with reminders at 30, 15 and 7 days (AR-26); print the licence number and TRN on quotes and invoices; warn in ES when a tender's value or type is above the company's grade, once the company enters its limits [ours].

### 1.10 Defects liability and off-plan money

- **Decennial liability.** UAE Civil Code Art. 880: the contractor and the architect are liable for 10 years for collapse or defects that threaten safety; Art. 882 voids clauses that limit it (Al Tamimi; Fenwick Elliott, G20) [search extract, seen 11 Oct 2026]. The UAE has a newer civil transactions law, so the current text [verify].
- **Off-plan sales in Dubai.** Law No. 8 of 2007: buyers' money goes into a project escrow account; projects are registered in Dubai Land Department's Oqood; money is released after an approved engineer checks each stage (Dubizzle; Oliva, G21) [search extract, seen 11 Oct 2026].

**[Name] must:** keep handover date, defects period and the 10-year liability end date per project (QS-12, QS-13), with as-built drawings, test results and material certificates archived and never deleted inside that period; for developers (RE add-on), keep an escrow ledger per project (AC-24) and release requests linked to the engineer's stage certificate.

### 1.11 Marketing calls and messages

Reused from facts-AI §2.1 (read 9 Oct 2026) and the site's published posts, which already state these rules.

- **Calls** (Cabinet Resolutions 56 and 57 of 2024): "from 9 am to 6 pm"; company-registered local numbers; no calls to numbers on the DNCR (Do Not Call Register); automated systems allowed, but "Consumers must be asked whether they want to complete the phone call before starting marketing"; recording announced "at the start of the call"; identity and purpose first; no new call after a refusal; if unanswered, not "more than once a day, up to a maximum of twice a week"; penalties "from 10 to 150 thousand dirhams" (Ministry of Economy and TDRA, 29 Aug 2024, G22) [primary]. Effective 27 Aug 2024; DNCR breaches AED 50,000, 75,000 and 150,000; keep "detailed records of all marketing calls" (Clyde & Co, G23) [secondary]. Calls "initiated at the consumer's request" are not penalised (Khaleej Times, G23) [secondary].
- **SMS.** Marketing SMS "between 7 AM and 9 PM UAE time" (TDRA FAQs, G24) [primary, extract, read 11 Oct 2026 by the Tailora rules stage].
- **Financial firms only.** The Central Bank's 2026 telemarketing regulation binds licensed financial institutions, not contractors (Pinsent Masons; Gulf News, G25) [secondary].

**[Name] must:** see §13.

---

## 2. Saudi Arabia

### 2.1 VAT and Arabic invoices

- **Rate.** 15% from 1 Jul 2020 (ZATCA guideline and news 342, G33) [primary, extract, read 11 Oct 2026 by the Tailora rules stage].
- **Arabic.** VAT Implementing Regulations Art. 53(5): tax invoice details "in Arabic" (site, read 9 Oct 2026, in `prices.ts` and Odanta rules §3); ZATCA's Detailed Guideline v2 (May 2023): human-readable invoices "in Arabic (in addition to any other language) and Arabic or Hindi numerals can be used" (G31) [primary, read 11 Oct 2026 by the Odanta rules stage].
- **Progress bills.** Once an approved completion certificate covers a phase, VAT is due and an e-invoice is needed then, whatever the payment date; advance recoveries and retention deductions must be handled on the e-invoice (Wafeq, G34) [search extract, seen 11 Oct 2026; verify against ZATCA's own rules]. In Arabic, progress bills are "مستخلصات" (Daftra, G44) [search extract].

**[Name] must:** print every Saudi tax invoice in Arabic with English beside it (AC-19, the Gulf core's bilingual invoice; the Arabic screens of CP-20 are not needed for this), with Arabic names for the client and each item (checked by a native Arabic writer before go-live); raise the tax invoice when the consultant certifies the progress bill, not when cash arrives; show advance recovery and retention as their own lines on the invoice, in the form the company's Fatoora solution and adviser confirm.

### 2.2 E-invoicing (ZATCA, Fatoora)

- **The site's line (reused as is).** `SAR_EINVOICE_NOTE` in `src/content/prices.ts`: "Saudi Arabia: tax invoices must be in Arabic, and VAT-registered businesses whose VAT-subject revenue passed SAR 187,500 in any year from 2022 to 2025 must connect to ZATCA's Fatoora platform by 1 February 2027 (ZATCA, read 9 Oct 2026). We scope both with your e-invoicing provider and a native Arabic writer before we quote."
- **Waves.** ZATCA's roll-out page (last updated 1 Sep 2026): Wave 23 above SAR 750,000 by 31 Mar 2026; Wave 24 above SAR 375,000 by 30 Jun 2026; Wave 25 above SAR 187,500 by 1 Feb 2027; "Additional Waves to be Announced"; ZATCA "will notify taxpayers of their Phase 2 wave at least six months in advance" (G30) [primary, read by eye 8 Oct 2026 by serp-gcc.md].
- **Technical.** Simplified tax invoices reported "within 24 hours"; the Phase 2 QR code has "9 tags in TLV base64" (G31) [primary, read 11 Oct 2026 by the Odanta rules stage].

**[Name] must:** pass each tax invoice, credit note and debit note to the company's Fatoora solution (a ZATCA-listed provider or its ERP) and store the returned clearance or reporting status, UUID and QR code; never build or claim its own ZATCA engine; issue a credit note for a retention release or a corrected progress bill, never edit a cleared invoice; show the company's wave and deadline on the Saudi setup screen (SG-08).

### 2.3 Wages: Mudad and GOSI

- **Mudad.** The wage protection file is uploaded through HRSD's service (G35) [search extract]; the upload window was cut to 30 days from 1 Mar 2025 (Deloitte, G35) [search extract, seen 11 Oct 2026].
- **GOSI.** Expatriates: 2%, paid by the employer only (occupational hazards); Saudis registered before 3 Jul 2024: 21.5%; those registered on or after: 23.5% from 1 Jul 2026 by most sources, 22.5% by one; the base is basic plus housing, capped at SAR 45,000 a month (PaySpace, G36) [search extract, seen 11 Oct 2026; sources conflict; verify on GOSI].

**[Name] must:** build the Mudad file from approved payroll (HR-16) with each worker's iqama or national ID and IBAN [verify field list with the bank]; warn before the 30-day window closes (AR-47); split GOSI by nationality and registration date, on basic plus housing, capped, with all rates in settings (not hard coded) because sources disagree; post GOSI as a project cost through labour (HR-09).

### 2.4 End of service award

- **Not in any repo source.** Our understanding [verify]: Labour Law Art. 84 gives half a month's wage for each of the first five years and a month for each year after, on the last wage; resignation reduces it by service length; the Labour Law was amended in 2025. All to be read in the law and HRSD's guidance.

**[Name] must:** the same accrual and settlement design as §1.4, with the Saudi formula, resignation fractions and wage base entered from the law (SG-08).

### 2.5 The midday ban

- 15 Jun to 15 Sep, about 12:00 noon to 3:00 pm (Morgan Lewis, Jun 2026, G14) [search extract, seen 11 Oct 2026]. Exemptions and fines [verify on HRSD].

### 2.6 Saudization (Nitaqat)

- Since 15 Apr 2026 only Saudi employees with contracts documented on Qiwa count; a Saudi earning at least SAR 4,000 counts fully; the construction sector's targets conflict across sources (Mercans, G37) [search extract, seen 11 Oct 2026; verify on Qiwa].

**[Name] must:** store each Saudi employee's Qiwa contract status and wage (HR-01); count Saudis the Nitaqat way (full count at SAR 4,000 or more; part count below, per Qiwa's rules [verify]); show the company's band and the gap to the next band, with the band limits entered by the company from Qiwa; warn when a hire, exit or pay change moves the count.

### 2.7 Data protection (PDPL)

- **Law and regulator.** In force 14 Sep 2023, enforced from 14 Sep 2024; regulator SDAIA [search only, via Odanta rules §3]. The transfer regulation's amendments took effect 1 Sep 2024, with standard contractual clauses (CMS, G40) [secondary, read 8 Oct 2026].
- **Marketing.** Direct marketing needs prior consent documented so it can be verified; a way to stop at any time as simple as opting in; the sender clearly identified; sensitive data may not be used for marketing even with consent (SDAIA Implementing Regulation and guides, G38) [primary, extract, read 11 Oct 2026 by the Tailora rules stage; article numbers unclear].
- **Draft changes** (consultation to 5 Nov 2026): controllers "must store personal data within Saudi Arabia"; breach notice to SDAIA within 72 hours "regardless of whether harm is likely"; impact assessments for automated decisions; registration for controllers who transfer data abroad; consent evidence for marketing; plain privacy notices (Clyde & Co, 8 Oct 2026, G39) [secondary, read 11 Oct 2026 by the Odanta rules stage].

**[Name] must:** host Saudi companies' data in the Kingdom from day one (Google Dammam or Oracle Riyadh or Jeddah: Odanta rules §9) [ours]; an Arabic privacy notice for clients and workers; marketing consent stored with date, wording and channel; a one-tap stop; a 72-hour breach runbook; worker medical data treated as sensitive and kept out of messages.

### 2.8 CCTV: the security surveillance cameras law

- **Recordings.** Transferring or publishing security camera recordings without approval is banned, fine SR 20,000 (Gulf News; Saudi Gazette; Lexis Middle East, 23 Jan 2024; Arab News, G41) [search extract, seen 11 Oct 2026].
- **Places.** Cameras are banned in changing rooms, restrooms and similar places, fine SR 10,000 (Arab News; Lexis Middle East, G41) [search extract].
- **Retention.** 90 days, per one security company's blog (Safe Security, G41) [search extract; verify].
- **Audio.** One law firm says cameras that record audio are barred in public places without special permits (Ghazzawi, G41) [search extract; one source; verify].
- **The law's text** is summarised on Saudipedia, "Law of the Use of Security Surveillance Cameras" (G41) [search extract]. Its number, its implementing regulation and which sites must have cameras [verify].

**[Name] must:** keep client live view (CV-02, CP) **off by default on Saudi projects**, switched on per project only after the company records its lawyer's sign-off (date, name, note) in settings; never let a client save or download video; snapshots and time-lapse for clients only if the same sign-off covers them; audio never pulled (CV-07); no camera may be named or mapped to a changing area, toilet or rest area (CV-08); 90 days kept on the site NVR if confirmed, not in [Name].

### 2.9 Contractor licences and classification

- **Saudi Contractors Authority.** Membership through the Muqawil platform, with fees from SAR 750 to SAR 10,000 by company size (sca.sa; muqawil.org, G42) [search extract, seen 11 Oct 2026].
- **Government work.** Etimad is the government's e-procurement system; supplier registration expects a Saudi commercial registration, a MISA licence for foreign owners, ZATCA and GOSI registration and a national address (Motaded, G46) [search extract, read 8 Oct 2026; not read on Etimad].
- **Classification.** Not in any repo source. Our understanding [verify]: government projects need a contractor classification grade by field from the municipal ministry's classification agency.

**[Name] must:** the licence register of §1.9 with commercial registration, SCA membership number and expiry, classification field and grade [verify names], Etimad registration, and reminders (AR-26).

### 2.10 Retention and guarantees

- Retention is set by the contract, typically 5 to 10%, with no statutory duty to ring-fence it (DLA Piper, Sep 2025, G43) [search extract, seen 11 Oct 2026]. A final performance guarantee of about 5% is described as common (Daftra, G44) [search extract].
- Advance payment and guarantee rules under the Government Tenders and Procurement Law [verify].

**[Name] must:** see §12.

### 2.11 Payments abroad

- A Saudi payer may deduct withholding tax on payments to non-residents: 5% on technical and consulting services, 15% on royalties, 20% on management fees; a tax treaty may reduce it (Wafeq, G47) [search extract, read 8 Oct 2026].

**[Name] must:** a withholding tax field on supplier and subcontractor bills from abroad (foreign design consultants, for example), with the rate set by the accountant.

### 2.12 Marketing messages

- Promotional SMS: sender IDs ending "-AD", registration with an Arabic delegation letter [secondary, SMS providers, via Odanta rules §3]. No CST rule on marketing or automated calls was found [verify].
- **Hours, corrected by the review on 11 Oct 2026.** This line read "no marketing messages 8 pm to 8 am". The telecom regulator, the CST, adopted its Regulations for Curbing SPAM Messages and Calls by Decision 493/1444 of 17 Oct 2022 (cst.gov.sa, decision page read 11 Oct 2026; the regulation's own PDF did not open). Taqnyat, a Saudi SMS provider, lists a sender's duties under it: no promotional or awareness messages from 10 pm to 9 am, and from 1 am to 12 noon in Ramadan, Saudi time (its compliance PDF, read 11 Oct 2026). Twilio's Saudi guideline is tighter: promotional messages only from 9 am to 8 pm (read 11 Oct 2026). So the default quiet hours (9 pm to 8 am) are not enough in Saudi Arabia: a promotion must also wait until 9 am, and a country's own window has to override the default [secondary; read the CST's text before any Saudi go-live].

---

## 3. Qatar

### 3.1 No VAT; e-invoicing is a draft

- **VAT.** The General Tax Authority's investors guide says Qatar "has not applied the Value Added Tax (VAT)" (G50) [primary, extract, read 11 Oct 2026 by the Tailora rules stage]; its taxes page lists no VAT (G50) [primary, read 8 Oct 2026]; PwC, reviewed 17 Sep 2026, says no VAT in force and a draft law approved by the Cabinet but "not ... published yet" (G52) [secondary].
- **E-invoicing.** The Council of Ministers approved a draft e-invoicing law on 6 May 2026; EY: "Although no dates have been confirmed, e-invoicing is anticipated to be implemented from 1 January 2027", large businesses first (G51) [secondary, read 8 Oct 2026].

**[Name] must:** issue Qatar invoices without VAT; keep VAT switched off in Qatar's country settings (SG-08, Gulf core), ready to switch on if a VAT law passes; any e-invoicing connection is quoted (AC-25).

### 3.2 Arabic

- Law No. 7 of 2019 on the Arabic language, Art. 2: government bodies use Arabic in documents, contracts, publications and advertisements, extended to private associations and institutions; company names in Arabic (Art. 8); fines up to QAR 50,000 for Arts. 8 to 10 (French translation by Université Laval, G56) [read 8 Oct 2026; not the official Arabic text]. Whether it binds a contractor's invoices [verify].

**[Name] must:** bilingual invoice and contract templates for Qatar by default [ours].

### 3.3 Wages: WPS

- Minister of Labour Decision 50 of 2026, published 7 Sep 2026 and in force the next day: monthly wages are due on the first day of each month and must be transferred through WPS within seven days (EY, G53) [search extract, seen 11 Oct 2026].

**[Name] must:** set the Qatar due date to the 1st with a hard deadline of the 7th; warn 3 working days before the 1st and again on the 5th (AR-47); build the WPS file in the bank's format with each worker's QID [verify field list].

### 3.4 End of service

- Not in any repo source. Our understanding [verify]: Law No. 14 of 2004, at least three weeks' basic wage for each year of service after one year.

### 3.5 The midday ban

- Outdoor work banned 10:00 am to 3:30 pm, 1 Jun to 15 Sep 2026, under Ministerial Decision 17 of 2021 (The Peninsula, 31 May 2026, G54) [search extract]; legal action against 388 sites in 2026 (Khaleej Times, G54) [search extract, seen 11 Oct 2026]. The 3.5-hour window is the longest in the Gulf [ours].

### 3.6 Qatarisation

- Not in any repo source. Our understanding [verify]: a 2024 law on localising private-sector jobs; targets per sector. Number, date and construction targets [verify].

### 3.7 Data protection (PDPPL)

- Law No. 13 of 2016; regulator the National Cyber Governance and Assurance Affairs of the National Cyber Security Agency; sensitive data (health and children's data among it) "may not be processed except after obtaining authorization" (Art. 16); "prior consent to send electronic marketing communications" (Art. 22); controllers "should not take measures ... that may curb trans-border data flow" (Art. 15); breach notice within 72 hours (DLA Piper, updated 17 Jan 2024, G55) [secondary, read 11 Oct 2026 by the Odanta rules stage].

**[Name] must:** keep worker medical records out of [Name] unless the company confirms it holds the permission Art. 16 needs; consent before any marketing message; a 72-hour breach runbook; host in Doha (Google Doha or Azure Qatar Central: Odanta rules §9) [ours].

### 3.8 CCTV and contractor classification

- **CCTV.** Not in any repo source. Our understanding [verify]: a 2011 law and Ministry of Interior rules regulate security cameras. Text, retention and remote viewing [verify].
- **Contractor classification.** Not in any repo source [verify].

---

## 4. Kuwait

### 4.1 No VAT, no e-invoicing

- "VAT and Excise Tax are not yet introduced in Kuwait" (PwC GCC Indirect Tax News Roundup Q4 2025, G63) [secondary]; the 2026 to 2030 fiscal plan leaves VAT out (vatupdate, 24 Jul 2026, G63) [search only]; no e-invoicing mandate (Kintsugi; InnovateTax, July 2026, G63) [secondary, read 8 Oct 2026]. No Kuwaiti government page was seen [verify].

### 4.2 Arabic invoices

- The Consumer Protection Law No. 39 of 2014 requires invoices "written in Arabic" (Al Tamimi, G64) [search only, via Odanta rules §5]. Whether it covers a contractor's bill to a company [verify].

**[Name] must:** bilingual Kuwait invoices by default; KWD with three decimals everywhere (AC-20; ISO 4217 list, G93) [primary].

### 4.3 Wages: KWPS, PAM and PIFSS

- **KWPS.** The Central Bank of Kuwait launched the Kuwait Wage Payment System in late Sep 2026; the Public Authority for Manpower (PAM) monitors employers (Khaleej Times; Telangana Today, G60) [search extract, seen 11 Oct 2026].
- **Earlier rule.** A 2025 guide says employers with five or more staff must pay through a local bank, with fines of KD 100 to 1,000 (greytHR, G60) [search extract; verify how this fits KWPS].
- **PIFSS.** Not in any repo source. Our understanding [verify]: Kuwaiti employees' social security contributions go to the Public Institution for Social Security; expatriates are not covered. Rates [verify].

**[Name] must:** a Kuwait salary file in the format KWPS and the company's bank set [verify]; Civil ID per worker; PIFSS lines for Kuwaiti staff with rates in settings.

### 4.4 End of service

- Not in any repo source. Our understanding [verify]: Labour Law No. 6 of 2010 sets a days-per-year formula that differs for monthly and daily paid workers, with a cap.

### 4.5 The midday ban

- Outdoor work banned 11:00 am to 4:00 pm, 1 Jun to 31 Aug (Morgan Lewis; Clyde & Co, Jun 2026, G14) [search extract, seen 11 Oct 2026].

### 4.6 Kuwaitisation

- Not in any repo source. Our understanding [verify]: quotas of Kuwaiti nationals by private-sector activity, set by Cabinet decision. Construction's quota [verify].

### 4.7 Data: no general law; CITRA's regulation

- "Kuwait does not have a single, state-wide data protection statute"; the E-Transactions Law No. 20 of 2014 and Cybercrime Law No. 63 of 2015 apply (Chambers 2026, G61) [secondary, read 11 Oct 2026 by the Odanta rules stage].
- CITRA's Data Privacy Protection Regulation (Resolution No. 26 of 2024, gazetted 18 Feb 2024) binds CITRA-licensed service providers; breach notice to CITRA "within 24 hours" (Access Partnership, 19 Mar 2024, G62) [secondary]. Licensees keep a "do not receive spam" list and send commercial messages only 7 am to 10 pm Kuwait time (Chambers 2026, G61) [secondary].
- CITRA repealed its Data Classification Policy (Decision No. 34 of 2024); the cloud framework "specifies no mandatory localisation" (Chambers 2026, G61) [secondary].
- [ours] A contractor is not a CITRA licensee, but its SMS and WhatsApp providers may be, so these rules arrive through them.

**[Name] must:** apply the same privacy notice, consent and access rules as everywhere else (good practice, not a Kuwaiti duty); message window 7 am to 10 pm; host in the nearest region with the company's written agreement, or a Kuwaiti data centre (no hyperscaler region found in Kuwait: Odanta rules §9).

### 4.8 CCTV and contractor classification

- **CCTV.** Not in any repo source. Our understanding [verify]: a 2015 law on surveillance cameras, run by the Ministry of Interior.
- **Classification.** Not in any repo source. Our understanding [verify]: public-tender contractors are classified through the Central Agency for Public Tenders.

---

## 5. Oman

### 5.1 VAT

- 5% since 16 Apr 2021 (Royal Decree 121/2020) (PwC; CMS, G70) [secondary, read 8 Oct 2026]. Construction-specific reliefs (for example new homes) [verify].

### 5.2 E-invoicing (Fawtara)

- **Two dates, set by Tax Authority Decision 189/2026** (Official Gazette No. 1660 of 9 Aug 2026), which amends the VAT Executive Regulations: e-invoicing is mandatory from **1 April 2027** for taxable persons whose yearly supplies exceed OMR 5 million, and from **1 October 2027** for those whose supplies do not. Invoices go in XML through a provider the Oman Tax Authority accredits; a paper or PDF invoice will not count. About 100 companies were chosen for a voluntary pilot from the end of August 2026, and the authority's workshop of 11 Aug 2026 said pilot firms face no e-invoicing penalties until 31 March 2027. Read on 11 Oct 2026: Oman Observer, "Oman mandates electronic tax invoices from April 2027" (9 Aug 2026); KPMG Tax News Flash (13 Aug 2026); Comarch (20 Aug 2026); Sovos (13 Aug 2026). The Gazette's own text was not opened [secondary, four sources agree].
- **Replaced on 11 Oct 2026 by the review.** This section said: four phases, Phase 1 from August 2026 (about 100 large companies), Phase 2 from February 2027, Phase 3 from August 2027, Phase 4 for government (VATupdate, 27 Jul 2026, citing the OTA's FAQ; KPMG, Oct 2025, G70). That plan predates the decision. The page's Oman row and the Gulf cost post (CN10) were corrected the same day. The OTA's Fawtara portal exists (fawtara.taxoman.gov.om, G70).

**[Name] must:** the same "hand to the provider" design as the UAE and Saudi Arabia, quoted as they are (AC-25); OMR with three decimals (Gulf core).

### 5.3 Wages: WPS

- Ministerial Resolution 729 of 2024 (Gazette 15 Dec 2024): wages for at least 75% of workers through WPS from September 2025 wages, and 90% from November 2025 wages (Gulf News, G71) [search extract, seen 11 Oct 2026].

**[Name] must:** an Oman WPS file in the bank's format [verify]; a monthly check that at least 90% of workers were paid through WPS, listing the ones who were not.

### 5.4 End of service

- Not in any repo source. Our understanding [verify]: the 2023 Labour Law (Royal Decree 53/2023) and the 2023 Social Protection Law (Royal Decree 52/2023) changed end of service, including a savings scheme for expatriates through the Social Protection Fund. Formula, start dates and contribution rates [verify].

### 5.5 The midday ban

- 12:30 to 3:30 pm, 1 Jun to 31 Aug (Morgan Lewis; Clyde & Co, Jun 2026, G14) [search extract, seen 11 Oct 2026].

### 5.6 Omanisation

- Not in any repo source. Our understanding [verify]: Omanisation percentages by sector and jobs reserved for Omanis, set by the Ministry of Labour. Construction's percentage [verify].

### 5.7 Data protection (PDPL)

- Royal Decree 6/2022 with Executive Regulations (Ministerial Decision 34/2024); regulator the Ministry of Transport, Communications and IT [search only]. "Fully enforceable as of 5 February 2026"; transfers abroad need consent and "if any sensitive data is being transferred the Cyber Defence Centre's approval may be required"; breach notice "within 72 hours"; penalties include suspended or cancelled processing permits (CMS, 11 Feb 2026, G72) [secondary, read 11 Oct 2026 by the Odanta rules stage]. Health data needs a permit before processing, with 45 days for a decision [search only].

**[Name] must:** consent to hosting outside Oman recorded in the company's contract with us (no hyperscaler region found in Oman: Odanta rules §9) [ours]; worker medical data kept out unless the company holds the permit; 72-hour breach runbook.

### 5.8 CCTV and contractor registration

- **CCTV.** Not found in any repo source [verify].
- **Registration.** Not in any repo source. Our understanding [verify]: contractors are registered and graded for public tenders through the Tender Board.

---

## 6. Bahrain

### 6.1 VAT and e-invoicing

- **VAT.** 5% from 1 Jan 2019 and 10% from 1 Jan 2022 (NBR guide v1.2, 31 Mar 2026, G82) [primary, read 11 Oct 2026 by the Odanta rules stage]; Law No. 33 of 2021 (vatcalc; KPMG, G82) [secondary, read 8 Oct 2026].
- **E-invoicing.** No law, format or go-live date published; voluntary structured e-invoices allowed (Flick Network; ClearTax, mid 2026, G83) [secondary, read 8 Oct 2026; not read on nbr.gov.bh].

**[Name] must:** 10% VAT per line with the company's VAT number; BHD with three decimals; e-invoicing switched off until the NBR sets a date.

### 6.2 Wages: LMRA WPS

- LMRA's mandatory advanced Wage Protection System from February 2026: all salaries through the LMRA WPS portal; direct transfers no longer allowed (EY Tax News, 6 Nov 2025, G80) [search extract, seen 11 Oct 2026].

**[Name] must:** a Bahrain salary file for the LMRA WPS portal [verify format]; CPR per worker; no "paid by cash" or "direct transfer" option on Bahrain payroll.

### 6.3 End of service

- Not in any repo source. Our understanding [verify]: Labour Law No. 36 of 2012 sets the formula; since 2024 employers pay expatriates' end of service as monthly contributions to the Social Insurance Organisation. Rates and dates [verify].

### 6.4 The midday ban

- 12:00 noon to 4:00 pm; dates reported as "about mid-June to late August or mid-September" (`features.md` §9 item 11, from Clyde & Co and Morgan Lewis, Jun 2026) [search extract], while the SEO stage found no 2026 announcement and a 2024 table giving 15 Jun to 15 Sep (`seo.md` §4) [verify both hours and dates].

### 6.5 Bahrainisation

- Not in any repo source. Our understanding [verify]: LMRA sets Bahrainisation percentages by sector, with work permit fees tied to them. Construction's percentage [verify].

### 6.6 Data protection (PDPL)

- Law No. 30 of 2018 (official English text on moh.gov.bh, G81) [primary, read 11 Oct 2026 by the Odanta rules stage]: health data is sensitive; transfers abroad only to countries on the Authority's list or with its case-by-case authorisation (Art. 12), or with the person's consent among other exemptions (Art. 13); for direct marketing the person may object free of charge and the controller stops within 10 working days (Arts. 19, 20). Any CCTV-specific article [verify].

**[Name] must:** stop marketing to a person within 10 working days of an objection (we stop at once [ours]); record the transfer basis for hosting outside Bahrain; never host on AWS Bahrain, whose data "hosted exclusively in this Region" could not be restored (AWS status, 15 Sep 2026, via Odanta rules §7) [primary].

### 6.7 CCTV and contractor classification

- **CCTV.** Not found in any repo source [verify].
- **Classification.** Not in any repo source [verify].

---

## 7. The midday ban: one design for six countries

| Country | 2026 window | 2026 dates | Source |
|---|---|---|---|
| UAE | 12:30 to 3:00 pm | 15 Jun to 15 Sep | Khaleej Times (G13) [search extract]; exemption for concrete and asphalt work that cannot stop |
| Saudi Arabia | 12:00 noon to 3:00 pm | 15 Jun to 15 Sep | Morgan Lewis (G14) [search extract] |
| Qatar | 10:00 am to 3:30 pm | 1 Jun to 15 Sep | The Peninsula (G54) [search extract] |
| Kuwait | 11:00 am to 4:00 pm | 1 Jun to 31 Aug | Morgan Lewis; Clyde & Co (G14) [search extract] |
| Oman | 12:30 to 3:30 pm | 1 Jun to 31 Aug | Morgan Lewis; Clyde & Co (G14) [search extract] |
| Bahrain | 12:00 noon to 4:00 pm | [verify] | `features.md` §9 and `seo.md` §4 disagree |

**[Name] must** [ours]:
- Hold each country's window as a yearly setting of the Gulf payroll pack (HR-17, QS-14), entered each spring from the ministry's announcement, never assumed from last year.
- Mark board tasks and DPR activities as "outdoor" or "indoor" (TB, DP). An outdoor task cannot be scheduled inside the window unless it is marked as an exempt activity (for example a continuous concrete pour in the UAE), with a reason and a manager's approval stored.
- Push a stop message to site supervisors at the start of the window and a restart at the end, logging who confirmed (AR-27).
- Attendance (HR-02) records the break; overtime counts move outside the window so wages stay right.
- A water, shade and rest log per site (QS-14) and a daily report: workers marked outdoors inside the window (should be zero).
- The client portal never shows "work stopped" alarms for the midday break; it shows "midday break" as a planned state (CP).

---

## 8. End of service gratuity: one design, six formulas

| Country | Formula | Source |
|---|---|---|
| UAE | 21 days' basic pay a year for the first 5 years, 30 days after; cap 2 years' pay | Morgan Lewis; Afridi & Angell (G12) [search extract] |
| Saudi Arabia | Half a month a year for 5 years, a month after; less on resignation | [verify] |
| Qatar | At least 3 weeks' basic pay a year after 1 year | [verify] |
| Kuwait | Days per year by pay type, capped | [verify] |
| Oman | Changed by the 2023 Labour and Social Protection laws | [verify] |
| Bahrain | Monthly contributions to SIO for expatriates since 2024 | [verify] |

**[Name] must** [ours]: one gratuity engine whose formula per country is a settings table (steps, days, cap, wage base, resignation rules, minimum service) filled from the law and signed off by the company's HR adviser; monthly accrual to a liability account per project and per company (AC); a final settlement sheet with leave salary, air ticket and deductions; where a country pays through a fund (Bahrain, perhaps Oman), a monthly contribution line instead of an accrual. **Nothing outside the UAE row ships until its row is read at source.**

---

## 9. Nationalisation and payroll

| Country | What the repo has | Status |
|---|---|---|
| Saudi Arabia | Nitaqat counts only Qiwa-documented contracts since 15 Apr 2026; a Saudi earning SAR 4,000 or more counts fully; construction targets conflict (Mercans, G37) | [search extract] |
| UAE | Emiratisation targets | [verify] |
| Qatar | Qatarisation law | [verify] |
| Kuwait | Kuwaitisation quotas; PIFSS | [verify] |
| Oman | Omanisation percentages | [verify] |
| Bahrain | Bahrainisation percentages | [verify] |

**[Name] must** [ours]: nationality, national ID, contract registration status and wage on every worker (HR-01); a "nationals" card per company with the target the company enters, the count by that country's counting rule, and the gap; social insurance and pension lines for national staff with rates in settings (GOSI, PIFSS and the others [verify names and rates]); a warning before an exit or a pay cut drops the company below its target. [Name] never says a company "is compliant"; it shows counts.

---

## 10. Data protection: client, worker and camera data

### 10.1 One table

| Country | Law | Marketing | Breach | Transfers and hosting | Source |
|---|---|---|---|---|---|
| UAE | PDPL 45/2021; regulations not issued (Mar 2026) | Right to stop direct marketing | "Immediately" | [verify] Arts. on transfers; default UAE hosting | G15, G16, G17 |
| Saudi Arabia | PDPL (SDAIA) | Prior verifiable consent; easy stop; sender named | 72 hours in the draft | Draft: store in the Kingdom | G38, G39, G40 |
| Qatar | PDPPL 13/2016 | Prior consent (Art. 22) | 72 hours | No bar on flows (Art. 15) | G55 |
| Kuwait | No general law; CITRA rule for licensees | 7 am to 10 pm; do-not-spam list (licensees) | 24 hours to CITRA (licensees) | No mandatory localisation | G61, G62 |
| Oman | RD 6/2022; enforceable 5 Feb 2026 | Not confirmed | 72 hours | Consent; maybe approval for sensitive data | G72 |
| Bahrain | Law 30/2018 | Stop within 10 working days | [verify] | Listed country, approval or consent | G81 |

### 10.2 What each kind of data means for [Name] [ours]

- **Client data** (names, phones, emails, addresses, plot and villa details, payments): a privacy notice at portal sign-up in English and Arabic; project updates and bills are service messages; offers and newsletters need separate, recorded consent; clients can download and correct their data (CP).
- **Worker data** (passport, visa, Emirates ID, iqama, QID, Civil ID, CPR, bank, wages, attendance photos and GPS, medical fitness): collected for employment and wage protection, which every country's payroll rules require; held behind HR roles; never shown to clients; medical data kept out of WhatsApp and treated as sensitive; deleted on a schedule after exit that the company's adviser sets.
- **Face attendance** (HR-15, add-on): biometric data; off by default in every Gulf country until the company's adviser confirms the basis and consent wording [verify per country].
- **Camera data** (§11): workers and passers-by are people in the picture; notices at every gate; live view for clients only where §11 allows it.
- **Hosting:** the country defaults in Odanta rules §9 apply (UAE: Azure UAE North with a second UAE provider for backups; Saudi Arabia: Google Dammam or Oracle Riyadh or Jeddah; Qatar: Doha; Kuwait, Oman, Bahrain: no hyperscaler region found, so the nearest region with the company's agreement or a local data centre; never AWS Bahrain, and AWS's UAE region was damaged in 2026) [primary, via Odanta rules §2.9 and §9]. The camera relay server for a Gulf project sits in the same country as its data [ours].

---

## 11. CCTV and client live view: what applies where

| Country | What the repo has | What [Name] does |
|---|---|---|
| UAE, Dubai | Keep recordings at least 31 days under SIRA's rules (Al Tamimi, G19) [search extract]; Art. 44 of Decree-Law 34/2021 on pictures without consent (G18) [search extract] | Live view on, after the company confirms its SIRA status and gate notices; 31 days on the site NVR |
| UAE, Abu Dhabi | Nothing in the repo [verify] | Live view on only after the company confirms the Abu Dhabi rules |
| Saudi Arabia | No transfer or publication of recordings without approval (SR 20,000); no cameras in changing rooms or toilets (SR 10,000); 90 days and audio from single sources [verify] (G41) | **Live view off by default**; on per project after a recorded legal sign-off |
| Qatar, Kuwait | A camera law is our understanding only [verify] | Live view on only after the company confirms |
| Oman, Bahrain | Nothing found | Live view on only after the company confirms |

**Everywhere** [ours, from `features.md` §7.4]: audio never pulled (CV-07); privacy masks over neighbours and roads (CV-08); no cameras on labour camps, toilets, changing or rest areas; clients see only their own project's cameras marked "client can see" (CV-01), in site hours (CV-05), with their name and the time shown over the video; clients get live view, snapshots and time-lapse, never recorded footage; a viewing log (CV-06); gate notices in Arabic, English, Urdu and the workers' languages (Malayalam, Hindi as needed); no face recognition on any client view. Recordings stay on the company's NVR under local rules; [Name] stores only snapshots and time-lapse for the project and its defect period, then deletes them (company setting).

---

## 12. Retention, advance guarantees and interim payments (FIDIC-style)

### 12.1 The facts

- **Retention** is contractual, typically 5 to 10% of each bill, with no Saudi duty to ring-fence it (DLA Piper, G43) [search extract]. Under the 1999 FIDIC Red Book, half is released at taking over and half after the defects period (LinkedIn post on Sub-Clause 14.9; Planning Planet forum, G90) [search extract; practitioner notes; check the official clause].
- **Performance security** of 10% is common for Gulf clients (practitioner note, via `features.md` §9 item 19) [search extract]; a final performance guarantee of about 5% in Saudi practice (Daftra, G44) [search extract].
- **Advance payment and interim payments.** Not in any repo source. Our understanding of the 1999 Red Book [verify against a licensed copy]: an advance is paid against an advance payment guarantee and recovered by a set percentage from interim payment certificates (Sub-Clause 14.2); the contractor submits a monthly statement (14.3); the Engineer certifies within 28 days of receiving it (14.6); the employer pays within 56 days (14.7). The 2017 edition changed some of these [verify].
- **VAT timing:** UAE retention per §1.1; Saudi VAT at the certified phase per §2.1.

### 12.2 What [Name] must do [ours]

- **Per contract settings (client and subcontract):** retention % and cap, release split (for example 50% at taking over, 50% after defects), advance %, recovery % per bill and the bill where recovery starts and ends, performance security %, defects period, certification and payment periods in days.
- **Each interim bill (IPC in the Gulf, RA bill in India; AC-02, SC-05):** gross value of work done to date, less previous certified, equals this period; less retention; less advance recovery; plus or minus approved variations; plus VAT where it applies, on the line the adviser confirms; net due. The consultant's certified figure is stored next to the contractor's claim, and the difference is a tracked item.
- **Clocks:** days from submission to certification and from certification to payment, against the contract's periods, with reminders (AR-12, AR-13) and a late-payment interest line if the contract gives one (AC-23).
- **Guarantees register (AC-16):** advance payment, performance and retention guarantees with bank, amount, expiry, and the reduction schedule as the advance is recovered; reminders at 30, 15 and 7 days (AR-26).
- **Release (AC-03, SC-08):** retention release requests on the taking-over date and at the end of the defects period, blocked while snags are open (AR-40); a credit note or invoice for the release in the country's VAT form.
- **Client portal (CP-05):** shows contract value, approved changes, certified to date, paid to date, retention held and the next amount, never the contractor's internal margins (`features.md` §8).

---

## 13. Marketing calls and messages: what applies where

Reused, not redone. The site already publishes the UAE call rules in `src/content/blog/dental-software-dubai-uae.md` and `src/content/blog/whatsapp-crm-guide.md`.

| Country | Calls | SMS and WhatsApp marketing | Source |
|---|---|---|---|
| UAE | 9 am to 6 pm; company local numbers; no DNCR numbers; ask before marketing on automated calls; announce recording; no call after a "no"; unanswered at most once a day, twice a week | 7 am to 9 pm; consent | G22, G23, G24 |
| Saudi Arabia | No call rule found [verify] | Prior verifiable consent; easy stop; sender named; "-AD" senders; not 10 pm to 9 am, nor 1 am to 12 noon in Ramadan [secondary, §2] | G38, Odanta rules §3, Taqnyat and Twilio (read 11 Oct 2026) |
| Qatar | No call rule found | Prior consent (Art. 22) | G55 |
| Kuwait | No call rule found | 7 am to 10 pm; do-not-spam lists (telecom licensees) | G61 |
| Oman | No call rule found | Not confirmed | |
| Bahrain | No call rule found | Right to object; stop within 10 working days (Arts. 19, 20) | G81 |

**[Name] must** [ours, matching Odanta's C22]: consent per channel (WhatsApp, SMS, email, calls) stored with date, wording and source (LD, WA); project updates, bills, receipts and site alerts are utility messages; offers, new-project launches and newsletters are marketing and need opt-in; one stop word ends all marketing on every channel at once; call tasks for marketing are hidden outside 9 am to 6 pm local time and after one unanswered try that day or two that week; a "DNCR checked on" date on UAE leads, and no marketing call task until it is set; WhatsApp templates tagged utility or marketing (`features.md` §6.2); the sender is always the construction company, never [Name].

---

## 14. What [Name] must do, rule by rule

**Retagged 11 Oct 2026 to one meaning of the Gulf pack** (`critic.md` must fix 3; the table is `pricing.md` §5.15). The old "Pack" tag meant three things; it is gone. Now:

- **Core:** in the core build for every Gulf company (`pricing.md` PD6): VAT tax invoices in the company's currency, three-decimal dinars and rials, a bilingual Arabic and English invoice and receipt, and the other core rules below.
- **Payroll pack:** the Gulf payroll pack, priced per country (`pricing.md` §5.5; features.md HR-16, HR-17, QS-14, AR-27, AR-47). Kuwait is quoted until KWPS is read (PD10).
- **Arabic:** Arabic screens and documents beyond the invoice and receipt, priced on their own (`pricing.md` §5.6; CP-20, MB-08).
- **Quoted:** e-invoicing connections (AC-25), hosting inside a Gulf country (AD-11), and Dubai off-plan escrow fields (RE-14, with developer sales).
- **Setting:** on or off per company.

Rows with [verify] stay off until the rule is read at source, whatever their tag.

| Rule | Country | Source | What [Name] does | Core, payroll pack, quoted or setting |
|---|---|---|---|---|
| VAT 5%, 15%, 5%, 10%; none in Qatar and Kuwait | All | §1.1, §2.1, §3.1, §4.1, §5.1, §6.1 | VAT code per line; TRN or VAT number on invoices; accountant sets codes | Core |
| Retention VAT: earliest of payment, invoice, 12 months after certified completion | UAE | G09 [verify current guide] | Separate retention VAT event with a 12-month reminder | Core |
| VAT due at the certified phase; advance and retention on the e-invoice | Saudi Arabia | G34 [verify with ZATCA] | Invoice raised on certification; advance and retention lines | Core |
| E-invoicing: B2B and B2G; dates; 14 days; stored in the UAE | UAE | G01 to G07 | Hand to the company's accredited provider; receive supplier e-invoices; day-10 warning; UAE hosting | Quoted (AC-25; UAE hosting AD-11) |
| Fatoora Phase 2; Wave 25 by 1 Feb 2027; 24-hour reporting; QR | Saudi Arabia | G30, G31, `SAR_EINVOICE_NOTE` | Hand to the company's Fatoora solution; store status, UUID, QR; credit notes, never edits | Quoted (AC-25) |
| Fawtara dates (1 Apr 2027 above OMR 5m of yearly supplies; 1 Oct 2027 others) | Oman | Decision 189/2026, §5.2 [the Gazette not opened] | Same provider design, off until the company's date | Quoted (AC-25) |
| Arabic on tax invoices | Saudi Arabia; Kuwait [verify]; UAE where an emirate asks | G31, G32, G64, G07 | Bilingual templates; Arabic names checked by a native writer | Core (the invoice and receipt; other documents: Arabic) |
| Wages by the 1st; 85% on time | UAE | G11 | WPS file; due-date warning; 85% meter; exempt flags | Payroll pack |
| Mudad upload within 30 days; GOSI | Saudi Arabia | G35, G36 [verify rates] | Mudad file; window warning; GOSI by nationality and date; rates in settings | Payroll pack |
| Wages on the 1st, via WPS within 7 days | Qatar | G53 | WPS file; warnings before the 1st and on the 5th | Payroll pack |
| KWPS; PAM monitoring | Kuwait | G60 [verify format] | Salary file for KWPS; Civil ID | Payroll pack (quoted until KWPS is read, PD10) |
| 90% of workers through WPS | Oman | G71 | WPS file; monthly 90% check | Payroll pack |
| All salaries through LMRA's WPS portal | Bahrain | G80 | LMRA file; no cash or direct-transfer option | Payroll pack |
| Gratuity formula | UAE (others [verify]) | G12 | Accrual, cap, settlement sheet; formula table per country | Payroll pack |
| Midday ban windows | All | G13, G14, G54 [Bahrain verify] | Yearly window setting; outdoor tasks blocked; stop and restart pushes; exempt work with approval; water and rest log | Payroll pack |
| Saudization counts Qiwa contracts only | Saudi Arabia | G37 [verify bands] | Qiwa status per Saudi; Nitaqat count; band gap | Payroll pack |
| Other nationalisation targets | UAE, Qatar, Kuwait, Oman, Bahrain | [verify] | Nationals card with the company's own targets | Payroll pack (a setting inside it) |
| Health insurance for private-sector employees | UAE | Odanta rules §2.5 [search only] | Policy and expiry per worker; reminders | Core (a worker paper with expiry, HR-11) |
| Ramadan hours | UAE (others [verify]) | G26 | Ramadan calendar per site; overtime counted right | Payroll pack |
| PDPL consent with exceptions; stop marketing; breach at once | UAE | G15, G16, G17 | Notices, consent records, access by role, view log, breach runbook | Core |
| Marketing consent; draft in-Kingdom storage; 72-hour breach | Saudi Arabia | G38, G39 | Saudi hosting; Arabic notice; consent evidence; one-tap stop | Core (notice, consent, stop); Saudi hosting quoted (AD-11) |
| Sensitive data needs authorisation; prior consent for marketing | Qatar | G55 | Medical data off unless permitted; consent; Doha hosting | Core; Doha hosting quoted (AD-11) |
| No general law; licensee window 7 am to 10 pm | Kuwait | G61, G62 | Same notices as good practice; message window | Core |
| Transfers need consent; health data permit; 72-hour breach | Oman | G72 | Transfer consent in our contract; medical data off unless permitted | Core |
| Transfers to listed countries, approval or consent; stop marketing in 10 working days | Bahrain | G81 | Transfer basis recorded; stop at once; never AWS Bahrain | Core |
| No sharing of recordings without approval; banned places | Saudi Arabia | G41 | Client live view off by default; on after legal sign-off; no downloads; no cameras in banned places | Core (Saudi projects) |
| Keep recordings at least 31 days (SIRA) | Dubai | G19 | Retention on the site NVR; notice; live view after the company confirms | Setting |
| Pictures of people without consent (Art. 44) | UAE | G18 [verify] | Gate notices; consent wording in worker contracts; no face recognition on client views | Core |
| Audio off, masks, own project only, site hours, viewing log | All | `features.md` §7.4 | CV-01, CV-05 to CV-08 | Core |
| Contractor licence and grade | All (Saudi SCA sourced; rest [verify]) | G42 | Licence register; reminders; numbers on quotes and invoices; grade warning in ES | Core |
| Decennial liability, 10 years | UAE | G20 [verify new law] | Liability end date per project; archive kept | Core (QS-13) |
| Off-plan escrow; stage release by an approved engineer | Dubai | G21 | Escrow ledger; release linked to the stage certificate | Quoted, with developer sales (RE-14) |
| Retention 5 to 10%, contractual; release split | All | G43, G90 | Contract settings; release on dates; blocked by open snags | Core |
| Advance payment guarantee and recovery; IPC periods | All (FIDIC-style) | [verify against FIDIC] | Advance %, recovery %, guarantee register, certification and payment clocks | Core |
| Withholding tax on payments to non-residents | Saudi Arabia | G47 | WHT field on foreign supplier bills | Core |
| Marketing calls 9 am to 6 pm; DNCR; once a day, twice a week | UAE (floor everywhere) | G22, G23 | Call task rules as C22 | Core |
| Marketing SMS windows | UAE 7 am to 9 pm; Saudi not 10 pm to 9 am (Ramadan: not 1 am to 12 noon); Kuwait 7 am to 10 pm | G24, Odanta rules §3, G61 | Send window per country | Core |
| Three-decimal dinars and rials | Kuwait, Oman, Bahrain | G93 | KWD, OMR, BHD to 3 decimals in every amount, report and file | Core (AC-20) |

---

## 15. Safe wording for pages and posts

Plain English, no dashes between clauses, checked against the rules above. Every line sits under "Not legal or tax advice: your adviser and accountant confirm these before go-live."

- "In the Gulf, [Name] builds the salary file your bank or wage protection system needs: WPS in the UAE, Qatar and Oman, Mudad in Saudi Arabia, KWPS in Kuwait and the LMRA portal in Bahrain. Your HR team checks the first file with your bank before go-live."
- "Each summer, [Name] stops outdoor tasks during the midday break in your country, using the dates and hours the ministry announces that year."
- "We connect [Name] to your accredited e-invoicing provider in the UAE, or your Fatoora solution in Saudi Arabia." Never "ZATCA approved", "FTA accredited", "MOHRE approved", "SIRA approved", "WPS certified" or "PDPL compliant".
- "Gulf tax invoices print in Arabic and English. A native Arabic writer checks your templates before go-live."
- "Clients see live site cameras with the sound off, only for their own project and only in site hours. On Saudi sites, live view is switched on only after your lawyer confirms it."
- "Retention, advances and guarantees are set per contract, and every interim bill shows them line by line."
- Never name a nationalisation figure, a gratuity formula other than the UAE's, or a fine amount on the site until §17 is done.

---

## 16. Source log

All of these were read by the repo file named, on the date shown. This stage could not open or search any of them (see the start of this file).

| ID | Publisher, title | URL | Read (by) | Tag |
|---|---|---|---|---|
| G01 | UAE Ministry of Finance, Ministerial Decision No. 243 of 2025 on the Electronic Invoicing System | https://mof.gov.ae/wp-content/uploads/2025/09/Ministerial-Decision-no.-243-of-2025-on-the-Electronic-Invoicing-System.pdf | 4 Oct 2026 (`blog/uae-e-invoicing.md`); 11 Oct 2026 (Odanta rules) | primary |
| G02 | UAE MoF, Ministerial Decision No. 244 of 2025 on the Implementation of the Electronic Invoicing System | https://mof.gov.ae/wp-content/uploads/2025/09/Ministerial-Decision-No.-244-of-2025-on-the-Implementation-of-the-Electronic-Invoicing-System.pdf | 4 Oct 2026 (post) | primary |
| G03 | UAE MoF, Ministerial Resolution No. 66 of 2026; MoF e-invoicing page | https://mof.gov.ae/wp-content/uploads/2026/05/Ministerial-Resolution-No.-66-of-2026-Amending-Certain-Provisions-of-Ministerial-Resolution-No.-244-of-2025-Regarding-the-Implementation-of-the-Electronic-Invoicing-System-En-20260514.pdf ; https://mof.gov.ae/en/about-us/initiatives/einvoicing/ | 4 Oct 2026 (post); page updated 9 Oct 2026, read 11 Oct 2026 (Odanta rules) | primary |
| G04 | UAE MoF, UAE eInvoicing Programme deck, 30 Jun 2026 | https://mof.gov.ae/wp-content/uploads/2026/06/UAE-eInvoicing-Programme-30June2026.pdf | 4 Oct 2026 (post) | primary |
| G05 | UAE Cabinet Decision No. 106 of 2025, violations and penalties for e-invoicing | https://mof.gov.ae/wp-content/uploads/2025/12/Cabinet-Decision-Violations-and-Penalties-eInvoicing-final-version-en-8.12.25.pdf | 4 Oct 2026 (post) | primary |
| G06 | UAE MoF, Electronic Invoice mandatory fields v1.0, 23 Feb 2026 | https://mof.gov.ae/wp-content/uploads/2026/02/UAE-Electronic-Invoice-mandatory-fields_V-1.0-23Feb2026.pdf | 4 Oct 2026 (post) | primary |
| G07 | UAE MoF, e-invoicing FAQ | https://mof.gov.ae/en/faq/ | 4 Oct 2026 (post) | primary |
| G08 | UAE MoF, VAT page; FTA Taxable Person Guide (June 2018) | https://mof.gov.ae/vat ; tax.gov.ae (guide URL not recorded) | 11 Oct 2026 (Tailora rules) | primary, extract |
| G09 | BDO UAE, "VAT update: changes to the real estate guide" | https://ae-www.bdo.global/en-gb/news/news/vat-update-changes-to-the-real-estate-guide | 11 Oct 2026 (`seo.md` S50) | search extract |
| G10 | PwC Middle East, "UAE VAT Guide (VATGRH1): VAT refund for UAE nationals building residences" | https://www.pwc.com/m1/en/services/tax/middle-east-tax-news-alerts/2026/uae-vat-refund-nationals-building-residences.html | 11 Oct 2026 (`seo.md` S51) | search extract |
| G11 | Deloitte Middle East, "UAE introduces a new rule for WPS effective 1 June 2026"; EY, "UAE introduces enhanced Wage Protection System, effective 1 June 2026" (26 May 2026); Clyde & Co, "UAE introduces stricter wage protection system enforcement framework"; EIG Law, "UAE tightens Wage Protection System rules from June 2026" | https://www.deloitte.com/middle-east/en/services/tax/perspectives/uae-introduces-a-new-rule-for-wps-effective-1-june-2026.html ; https://www.ey.com/en_gl/technical/tax-alerts/uae-introduces-enhanced-wage-protection-system-effective-1-june-2026 ; https://www.clydeco.com/es/insights/2026/06/uae-introduces-stricter-wage-protection ; https://eiglaw.com/uae-tightens-wage-protection-system-rules-from-june-2026/ | 11 Oct 2026 (`seo.md` S47, `features.md`) | search extract |
| G12 | Morgan Lewis, "United Arab Emirates updates federal labour law" (Dec 2021); Afridi & Angell alert | https://www.morganlewis.com/pubs/2021/12/united-arab-emirates-updates-federal-labour-law ; https://afridi-angell.com/?p=5344 | 11 Oct 2026 (`features.md`) | search extract |
| G13 | Khaleej Times, "UAE midday break starts June 15"; Gulf News, "Companies told to follow midday break rule"; People Matters, "UAE to begin midday work ban from June 15" | https://www.khaleejtimes.com/uae/uae-midday-break-starts-june-15-work-under-direct-sunlight-banned-during-peak-afternoon-hours ; https://gulfnews.com/uae/government/companies-told-to-follow-midday-break-rule-1.1840180 ; https://me-origin.peoplemattersglobal.com/news/wellbeing/uae-to-begin-midday-work-ban-from-june-15-violators-face-fines-of-up-to-dh50000-50149 | 11 Oct 2026 (`seo.md` S48, `features.md`) | search extract |
| G14 | Morgan Lewis, "The GCC midday sun rule: what employers need to know across the Gulf" (Jun 2026); Clyde & Co, "Understanding the GCC midday work ban" (Jun 2026) | https://www.morganlewis.com/blogs/shiftingsandsoflaborlaw/2026/06/the-gcc-midday-sun-rule-what-employers-need-to-know-across-the-gulf ; https://www.clydeco.com/en/insights/2026/06/understanding-the-gcc-midday-work-ban | 11 Oct 2026 (`seo.md` S49, `features.md`) | search extract |
| G15 | UAE Government (u.ae), "Data protection laws" (updated 4 Dec 2025) | https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws | 9 Oct 2026 (facts-AI §2.3) | primary |
| G16 | DLA Piper, Data Protection Laws of the World, UAE (27 Jan 2025) | https://www.dlapiperdataprotection.com/index.html?t=law&c=AE | 9 Oct 2026 (facts-AI) | secondary |
| G17 | Chambers, Data Protection & Privacy 2026, UAE trends (10 Mar 2026) | https://practiceguides.chambers.com/practice-guides/data-protection-privacy-2026/uae/trends-and-developments | 9 Oct 2026 (facts-AI) | secondary |
| G18 | BSA, "Legal risks of photography and technology use: navigating privacy laws under Federal Decree-Law No. 34 of 2021"; Hadef & Partners, "No photos, no videos" | https://bsalaw.com/insight/legal-risks-of-photography-and-technology-use-navigating-privacy-laws-under-federal-decree-law-no-34-of-2021/ ; https://hadefpartners.com/news-insights/insights/no-photos-no-videos-is-photographing-or-videoing-of-people-in-a-public-place-illegal/ | 11 Oct 2026 (`seo.md` S46) | search extract |
| G19 | Al Tamimi, "Surveillance cameras in Dubai" | https://tamimi.com/law-update-articles/surveillance-cameras-in-dubai | 11 Oct 2026 (`features.md` §7.4) | search extract |
| G20 | Al Tamimi, "Decennial liability in the UAE: a commentary"; Fenwick Elliott, "Limitations on liability in the UAE" | https://tamimi.com/law-update-articles/decennial-liability-in-the-uae-a-commentary ; https://www.fenwickelliott.com/knowledge-hub/international-quarterlies/issue-7/limitations-on-liability-in-the-uae-beware/ | 11 Oct 2026 (`features.md`) | search extract |
| G21 | Dubizzle, "Legal checklist for off-plan property in Dubai"; Oliva, "Dubai escrow accounts" | https://www.dubizzle.com/blog/property/dubai-off-plan-property-legal-checklist/ ; https://joinoliva.com/en/learn/blog/dubai-escrow-accounts-how-your-money-is-protected | 11 Oct 2026 (`features.md`) | search extract |
| G22 | UAE Ministry of Economy and TDRA, telemarketing announcement (29 Aug 2024) | https://www.moet.gov.ae/en/-/ministry-of-economy-and-telecommunications-and-digital-government-regulatory-authority-review-regulatory-legislations-in-organizing-operational-mechanisms-for-telemarketing-companies-in-the-uae-and-enhancing-consumer-protection-in-line-with-best-practices | 9 Oct 2026 (facts-AI §2.1) | primary |
| G23 | Clyde & Co, "UAE tightens telemarketing regulations" (18 Jul 2024); Khaleej Times, "New telemarketing rules in UAE" (9 Jun 2024) | https://www.clydeco.com/en/insights/2024/07/uae-tightens-telemarketing-regulations-what-you-ne ; https://www.khaleejtimes.com/uae/new-telemarketing-rules-in-uae-timings-fines-exemptions-explained | 9 Oct 2026 (facts-AI) | secondary |
| G24 | TDRA, FAQs | https://tdra.gov.ae/en/FAQs | 11 Oct 2026 (Tailora rules) | primary, extract |
| G25 | Pinsent Masons, "Telemarketing rules set for UAE financial institutions" (17 Apr 2026); Gulf News (8 Apr 2026) | https://www.pinsentmasons.com/out-law/news/telemarketing-rules-set-for-uae-financial-institutions ; https://gulfnews.com/business/banking/uae-central-bank-issues-new-9-to-6-rule-to-stop-unwanted-telemarketing-calls-1.500500067 | 9 Oct 2026 (facts-AI) | secondary |
| G26 | Khaleej Times, Ramadan 2026 private sector work hours | https://www.khaleejtimes.com/uae/ramadan-2026-private-sector-work-hours | date not recorded (cited in `blog/ramadan-marketing-strategy.md`) | search extract |
| G30 | ZATCA, E-Invoicing roll-out phases (last updated 1 Sep 2026) | https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/Roll-out-phases.aspx | 8 Oct 2026 (serp-gcc.md); threshold line read 9 Oct 2026 (`prices.ts`) | primary |
| G31 | ZATCA, E-Invoicing Detailed Guideline, v2 (May 2023) | zatca.gov.sa, E-Invoicing_Detailed__Guideline.pdf (full URL not recorded) | 11 Oct 2026 (Odanta rules) | primary |
| G32 | ZATCA developer forum, "What should be the language of the invoice shared with ZATCA" | https://zatca1.discourse.group/t/what-should-be-the-language-of-the-invoice-shared-with-zatca/206 | 8 Oct 2026 (serp-gcc.md) | search extract |
| G33 | ZATCA, VAT rate guideline and news 342 | zatca.gov.sa (URLs not recorded) | 11 Oct 2026 (Tailora rules) | primary, extract |
| G34 | Wafeq, "Construction Progress Billing Under ZATCA E-Invoicing: How to Handle Advance Payments and Retention" | https://www.wafeq.com/en-sa/tax-and-reporting/construction-progress-billing-under-zatca-e-invoicing-how-to-handle-advance-payments-and-retention | 11 Oct 2026 (`seo.md` S61) | search extract |
| G35 | HRSD, "Wage protection file upload service"; Deloitte, "Update on wage protection system file uploading period" | https://www.hrsd.gov.sa/en/ministry-services/services/wage-protection-file-upload-service ; https://www.deloitte.com/middle-east/en/services/tax/perspectives/update-on-wage-protection-system-file-uploading-period.html | 11 Oct 2026 (`features.md`) | search extract |
| G36 | PaySpace, "Saudi Arabia GOSI Contribution Rates Increase 1 July 2026" | https://payspace.com/blog/saudi-arabia-gosi-contribution-rates-increase-1-july-2026-new-employee-employer-rates | 11 Oct 2026 (`seo.md` S62) | search extract |
| G37 | Mercans, "Saudi Arabia Saudization (Nitaqat)" | https://mercans.com/glossary/saudi-arabia-saudization-nitaqat/ | 11 Oct 2026 (`seo.md` S63) | search extract |
| G38 | SDAIA, PDPL Implementing Regulation, Legal Support FAQ and Guide | dgp.sdaia.gov.sa (URLs not recorded) | 11 Oct 2026 (Tailora rules) | primary, extract |
| G39 | Clyde & Co, "SDAIA publishes draft amendments to the PDPL" (8 Oct 2026) | https://www.clydeco.com/zh/insights/2026/10/sdaia-publishes-draft-amendments-to-the-pdpl | 11 Oct 2026 (Odanta rules) | secondary |
| G40 | CMS, "New SDAIA rules and guidelines published as KSA's personal data protection framework is now enforceable" | https://cms.law/en/omn/legal-updates/new-sdaia-rules-and-guidelines-published-as-ksa-s-personal-data-protection-framework-is-now-enforceable | 8 Oct 2026 (serp-gcc.md) | secondary |
| G41 | Saudipedia, "Law of the Use of Security Surveillance Cameras"; Gulf News, "Saudi Arabia announces SR20,000 fine for misuse of CCTV footage"; Lexis Middle East, "Penalties for Violating Security Surveillance Cameras Law Clarified" (23 Jan 2024); Arab News, "Saudi Interior Ministry confirms ban on transferring or publishing security surveillance camera recordings"; Saudi Gazette; Safe Security, "Surveillance Cameras New Regulation"; Ghazzawi Law Firm, "New mandatory surveillance camera system law in Saudi Arabia" | https://saudipedia.com/en/law-of-the-use-of-security-surveillance-cameras-in-saudi-arabia ; https://gulfnews.com/world/gulf/saudi/saudi-arabia-announces-sr20000-fine-for-misuse-of-cctv-footage-1.100584971 ; https://www.lexis.ae/2024/01/23/ksa-security-camera-law-clarity/ ; https://www.arabnews.com/node/2585487/saudi-arabia ; https://saudigazette.com.sa/article/648406 ; https://www.safesecurity.sa/en/media-center/blogs/Pages/Surveillance-Cameras-New-Regulation-.aspx ; https://www.ghazzawilawfirm.com/insights/new-mandatory-surveillance-camera-system-law-in-saudi-arabia/ | 11 Oct 2026 (`features.md` §7.4) | search extract |
| G42 | Saudi Contractors Authority, membership; Muqawil, contractors info | https://sca.sa/en/services/membership ; https://www.muqawil.org/en/contractors/info | 11 Oct 2026 (`seo.md` S64) | search extract |
| G43 | DLA Piper, "Security of payment: Saudi Arabia", Global Construction Bulletin (Sep 2025) | https://www.dlapiper.com/insights/publications/global-construction-bulletin/2025/september-2025/security-of-payment-saudi-arabia | 11 Oct 2026 (`seo.md` S65) | search extract |
| G44 | Daftra blog (Arabic), contracting accounting and guarantees | https://www.daftra.com/blog/?p=6029 | 11 Oct 2026 (`seo.md` S66) | search extract |
| G46 | Motaded, Saudi public tender bidding on Etimad, a foreign company's guide | https://motaded.com.sa/blog/saudi-public-tender-bidding-etimad-foreign-companys-guide-motaded | 8 Oct 2026 (serp-gcc.md) | search extract |
| G47 | Wafeq, "Withholding tax in Saudi Arabia" | https://www.wafeq.com/en-sa/business-hub/for-business/withholding-tax-in-saudi-arabia | 8 Oct 2026 (serp-gcc.md) | search extract |
| G50 | Qatar General Tax Authority, investors guide; taxes page | https://gta.gov.qa/en/investors-guide ; https://gta.gov.qa/en/taxes-info | 11 Oct 2026 (Tailora rules); 8 Oct 2026 (serp-gcc.md) | primary, extract; primary |
| G51 | EY, "Qatar approves draft e-invoicing law and implementing regulations" (7 May 2026) | https://taxnews.ey.com/news/2026-1020-qatar-approves-draft-e-invoicing-law-and-implementing-regulations | 8 Oct 2026 (serp-gcc.md) | secondary |
| G52 | PwC, Qatar individual other taxes (reviewed 17 Sep 2026) | https://taxsummaries.pwc.com/Qatar/Individual/Other-taxes | 11 Oct 2026 (Odanta rules) | secondary |
| G53 | EY Tax News, "Qatar amends wage protection system salary payment deadlines effective 8 September 2026" | https://taxnews.ey.com/news/2026-2050-qatar-amends-wage-protection-system-salary-payment-deadlines-effective-8-september-2026 | 11 Oct 2026 (`seo.md` S68) | search extract |
| G54 | The Peninsula, "Regulated outdoor summer working hours come into force on June 1 in Qatar" (31 May 2026); Khaleej Times, "Qatar takes legal action against 388 sites violating outdoor work ban" | https://www.thepeninsulaqatar.com/article/31/05/2026/regulated-outdoor-summer-working-hours-come-into-force-on-june-1-in-qatar ; https://www.khaleejtimes.com/world/gulf/qatar-legal-action-388-sites-violating-outdoor-work-ban-2026 | 11 Oct 2026 (`seo.md` S69) | search extract |
| G55 | DLA Piper, Data Protection Laws of the World, Qatar (updated 17 Jan 2024) | dlapiperdataprotection.com, Qatar page (URL not recorded) | 11 Oct 2026 (Odanta rules) | secondary |
| G56 | Université Laval (CEFAN), Qatar Law No. 7 of 2019 on the Arabic language (French translation) | https://www.axl.cefan.ulaval.ca/asie/qatar-loi-2019arabe.htm | 8 Oct 2026 (serp-gcc.md) | translation |
| G60 | Khaleej Times, "Kuwait launches system to monitor wage payments to private sector employees"; Telangana Today, "Kuwait mandates digital salaries for private sector"; greytHR, "Kuwait WPS Guide 2025" | https://www.khaleejtimes.com/world/gulf/kuwait-launches-wage-payment-system-private-sector-employees ; https://telanganatoday.com/kuwait-mandates-digital-salaries-for-private-sector-including-foreign-workers ; https://www.greythr.com/middle-east/blog/kuwait-wps-ashal-portal-compliance-2025/ | 11 Oct 2026 (`seo.md` S71) | search extract |
| G61 | Chambers, Data Protection & Privacy 2026, Kuwait (GLA & Company, 10 Mar 2026) | practiceguides.chambers.com, Kuwait chapter (URL not recorded) | 11 Oct 2026 (Odanta rules) | secondary |
| G62 | Access Partnership, Kuwait data privacy regulation alert (19 Mar 2024) | accesspartnership.com (URL not recorded) | 11 Oct 2026 (Odanta rules) | secondary |
| G63 | PwC GCC Indirect Tax News Roundup Q4 2025; vatupdate (24 Jul 2026); Kintsugi, Kuwait; InnovateTax, GCC e-invoicing updates | https://trykintsugi.com/sales-tax-guides/middle-east/kuwait ; https://innovatetax.com/blog/einvoicing-updates-gcc/ (PwC and vatupdate URLs not recorded) | 11 Oct 2026 (Tailora and Odanta rules); 8 Oct 2026 (serp-gcc.md) | secondary; search only |
| G64 | Al Tamimi, on Kuwait's Consumer Protection Law No. 39 of 2014 | URL not recorded | 11 Oct 2026 (Odanta rules) | search only |
| G70 | VATupdate, "Oman launches Fawtara e-invoicing" (27 Jul 2026); KPMG Tax News Flash (Oct 2025); OTA Fawtara portal; PwC, Oman other taxes | https://www.vatupdate.com/2026/07/27/oman-launches-fawtara-e-invoicing-four-phase-rollout-begins-august-2026-e-invoicing-faqs/ ; https://kpmg.com/us/en/taxnewsflash/news/2025/10/oman-implementation-e-invoicing-august-2026.html ; https://fawtara.taxoman.gov.om/ ; https://taxsummaries.pwc.com/oman/corporate/other-taxes | 8 Oct 2026 (serp-gcc.md) | secondary |
| G71 | Gulf News, "Oman sets new wage transfer compliance deadlines for companies" | https://gulfnews.com/business/markets/oman-sets-new-wage-transfer-compliance-deadlines-for-companies-1.500230698 | 11 Oct 2026 (`seo.md` S72) | search extract |
| G72 | CMS, Oman PDPL enforcement update (11 Feb 2026) | cms.law (URL not recorded) | 11 Oct 2026 (Odanta rules) | secondary |
| G80 | EY Tax News, "Bahrain announces mandatory advanced wages protection system effective February 2026" (6 Nov 2025) | https://taxnews.ey.com/news/2025-2235-bahrain-announces-mandatory-advanced-wages-protection-system-effective-february-2026 | 11 Oct 2026 (`seo.md` S73) | search extract |
| G81 | Bahrain Personal Data Protection Law No. 30 of 2018, official English text | moh.gov.bh, 638240632089048194-regulations.pdf (full URL not recorded) | 11 Oct 2026 (Odanta rules) | primary |
| G82 | Bahrain NBR, VAT Healthcare guide v1.2 (31 Mar 2026); vatcalc, "Bahrain doubles VAT rate to 10%" | nbr.gov.bh/publications/view/VAT_Healthcare_guide ; https://www.vatcalc.com/bahrain/bahrain-doubles-vat-rate-to-10-january-2022/ | 11 Oct 2026 (Odanta rules); 8 Oct 2026 (serp-gcc.md) | primary; secondary |
| G83 | Flick Network, e-invoicing in Bahrain | https://www.flick.network/en-bh/e-invoicing-bahrain | 8 Oct 2026 (serp-gcc.md) | secondary |
| G90 | LinkedIn post on FIDIC Sub-Clause 14.9 retention; Planning Planet forum on retention | https://ae.linkedin.com/in/sajithmjm ; https://planningplanet.com/comment/21299 | 11 Oct 2026 (`features.md`) | search extract |
| G93 | SIX, ISO 4217 currency list one (published 17 Sep 2026) | six-group.com (URL not recorded) | 11 Oct 2026 (Odanta rules) | primary |

**Repo files used (all read 11 Oct 2026 by this stage):** `docs/research/pets-2026-10-11/rules.md` (model); `docs/research/dental-2026-10-11/rules.md` §2 to §10, §14; `docs/research/construction-2026-10-11/features.md` §5, §7.4, §9, §13, §14; `docs/research/construction-2026-10-11/seo.md` §4 and sources S46 to S73; `docs/research/ai-agents-2026-10-09/facts.md` §2; `docs/research/it-services-2026-10-09/serp-gcc.md` §6, §11; `src/content/prices.ts` (`SAR_EINVOICE_NOTE`, `GULF_DINAR_NOTE`, `AED_VAT_NOTE`, `TAX_LINE`); `src/content/blog/uae-e-invoicing.md`; `src/content/blog/ramadan-marketing-strategy.md`.

---

## 17. Re-read at source before release

Nothing in this file was opened by this stage (§ "How the sources were read"). Before any screen, rule, price note or blog post uses it, read these at the official source, in this order:

1. **UAE WPS:** Ministerial Resolution 340 of 2026 on MOHRE (due date, the 85% threshold, exempt groups, the day-by-day sanctions where Deloitte and EIG Law differ); the SIF file layout from a UAE bank or exchange house.
2. **UAE midday break:** MOHRE's 2027 announcement (dates, hours, exempt work, fines; the AED 5,000 per worker and AED 50,000 figures come from older articles).
3. **UAE gratuity:** Federal Decree-Law 33 of 2021 (the gratuity article, the one-year minimum, part years, unpaid leave) on uaelegislation.gov.ae.
4. **Emiratisation:** MOHRE and Nafis pages for the 2026 and 2027 targets, the sector list for 20 to 49 employee companies, the contribution per missing Emirati, and pension rates for Emirati staff.
5. **UAE PDPL:** whether the executive regulations are issued; the cross-border transfer articles; DIFC and ADGM rules for free zone contractors.
6. **UAE CCTV:** SIRA's rules (retention, approved installers, remote third-party viewing) on sira.gov.ae; Abu Dhabi's rules for security systems; how Art. 44 of Federal Decree-Law 34 of 2021 treats fixed site cameras and client live view (ask counsel).
7. **UAE VAT:** the current FTA guide on construction and real estate for the retention date of supply (the BDO note is from 2018); the 2026 VATGRH1 guide's invoice requirements.
8. **UAE e-invoicing:** the MoF page for any change after 9 Oct 2026; how stage bills to individual home owners and to owners' companies are treated.
9. **UAE licences and liability:** Dubai Municipality, Dubai Economy and Tourism and Abu Dhabi (TAMM) for contractor licence and grading rules; the current civil transactions law on decennial liability.
10. **Saudi e-invoicing and VAT:** ZATCA's roll-out page for any wave after Wave 25; VAT Implementing Regulations Art. 53; ZATCA's own guidance on progress bills, advance recoveries and retention (not only Wafeq).
11. **Saudi payroll:** HRSD and Mudad rules and the file layout; GOSI's 2026 rates on gosi.gov.sa (sources conflict: 23.5% or 22.5%); Labour Law Art. 84 and the 2025 amendments; HRSD's midday ban announcement.
12. **Nitaqat:** Qiwa's counting rules and the construction bands by company size.
13. **Saudi PDPL:** the final text after the consultation ending 5 Nov 2026 (in-Kingdom storage, 72 hours, registration for transfers); SDAIA's marketing article numbers.
14. **Saudi CCTV:** the Law of the Use of Security Surveillance Cameras and its implementing regulation (official text; number and date); retention (90 days is one blog); audio; and, with counsel, whether a client's live view is a "transfer" of recordings.
15. **Saudi licences:** the Saudi Contractors Authority's membership rules and fees; contractor classification for government work; guarantee and advance rules under the Government Tenders and Procurement Law; CST rules on marketing SMS and calls.
16. **Qatar:** Decision 50 of 2026 (Ministry of Labour); Law 14 of 2004 gratuity; Ministerial Decision 17 of 2021 and the 2027 summer hours; the private-sector localisation law; Law 13 of 2016 on Al Meezan (Arts. 15, 16, 22) and the NCSA's guidance; the security camera law; contractor classification; the e-invoicing law and the VAT law if passed.
17. **Kuwait:** the Central Bank's KWPS rules and PAM's role, and how they fit the older five-staff bank rule; Labour Law 6 of 2010 gratuity; PIFSS rates for Kuwaiti staff; the midday ban decision; Kuwaitisation quotas for construction; CITRA's Resolution 26 of 2024; the surveillance camera law; Consumer Protection Law 39 of 2014 on Arabic invoices; contractor classification for public tenders.
18. **Oman:** Ministerial Resolution 729 of 2024; the Labour Law (Royal Decree 53/2023) and Social Protection Law (Royal Decree 52/2023) on end of service; the midday ban decision; Omanisation percentages for construction; the PDPL executive regulations (Ministerial Decision 34/2024); Fawtara on the Oman Tax Authority's site; contractor registration with the Tender Board; any CCTV rule.
19. **Bahrain:** LMRA's WPS rules and file format; Labour Law 36 of 2012 and SIO's end of service contribution rules; the 2027 midday ban dates and hours (the repo has two different versions); Bahrainisation percentages; any CCTV article in Law 30 of 2018 or other law; the NBR's e-invoicing plans; contractor classification.
20. **FIDIC:** the 1999 and 2017 Red Books (licensed copies) for advance payment (14.2), statements (14.3), certification (14.6), payment (14.7) and retention release (14.9), and what changed in 2017.
21. **UAE marketing calls:** Cabinet Resolution 56 of 2024's own text (uaelegislation.gov.ae, legislation 2519, blocked so far) and TDRA's SMS rules.
22. **Every bank's salary file format** in each country the first customer works in, tested with one month's real payroll before go-live.
