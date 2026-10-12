---
title: "Construction Software in Saudi Arabia: ZATCA, Mudad, GOSI"
description: "What construction software needs in Saudi Arabia: Arabic e-invoices through ZATCA's Fatoora, wages through Mudad, GOSI and Nitaqat counts, and retention."
date: "2099-01-01" # HELD (construction ERP, CN4): the lead sets the real day on release; every rule re-read at source first
category: "software-erp-and-apps"
tags: ["construction", "saudi-arabia", "construction-erp", "zatca", "mudad", "construction-software"]
keyword: "construction erp saudi arabia"
author: "althameem-ali"
cover: { from: "#15181e", to: "#1a7a43", motif: "prism" }
services: ["erp-development", "custom-software-development"]
industries: ["construction-interiors"]
---

> **Quick answer:** Construction software in Saudi Arabia must bill at 15% VAT, print tax invoices in Arabic, and pass each one to a ZATCA e-invoicing solution. VAT-registered firms whose VAT revenue passed SAR 187,500 in any year from 2022 to 2025 must connect to Fatoora by 1 February 2027. It must also build the monthly Mudad wage file, keep GOSI rates in settings, and count Saudi staff the way Nitaqat counts them, through Qiwa. Plan for the summer midday work ban and your Saudi Contractors Authority membership too. Checked on 11 October 2026; not legal advice or tax advice.

We are a growth partner in Calicut, and our [ERP development](/services/erp-development) team has designed [Lintora, a construction ERP for contractors and builders](/proposals/construction-erp-software). Its Gulf tax invoices and its Gulf payroll pack were drawn with Saudi rules in mind. This guide is for contracting firms and developers with sites in Riyadh, Jeddah, Dammam or anywhere else in the Kingdom. It covers the Saudi rules that change how you bill and how you pay people, and what to ask any vendor before you sign.

## Why Saudi rules shape the system

In Saudi Arabia, the rules reach into the screens of your software. Your bill must be in Arabic. Your tax invoice must pass through a ZATCA system. Your wages must go through a government file each month. Your count of Saudi staff depends on contracts in another government system.

So a construction system built for another country does not fit as it is. It needs a Saudi set-up: the language, the tax rate, the payroll files and the work calendar. This is one reason some buyers in the region ask for custom systems. On Mostaql, an Arabic freelance site, we saw requests for the source code of an integrated contracting ERP that works in the browser and on mobile (search results, read 11 October 2026). The sections below take the rules one at a time.

## VAT at 15% and invoices in Arabic

The VAT rate in Saudi Arabia is 15%. It has been 15% since 1 July 2020, according to ZATCA's VAT guidance (read 11 October 2026).

Tax invoices must be in Arabic. Article 53(5) of the VAT Implementing Regulations asks for invoice details "in Arabic" (we read it on 9 October 2026). ZATCA's Detailed Guideline for e-invoicing (version 2, May 2023) says invoices that people read must be "in Arabic (in addition to any other language)". It also allows Arabic or Hindi numerals (read 11 October 2026).

In practice, this means a bilingual bill. Arabic comes first, and English can sit beside it. Your client names and your item names need good Arabic. A machine translation of "shuttering for the first floor slab" is a risk on a legal document. Ask a native Arabic writer to check your item list once, before go-live.

## Fatoora: e-invoicing in waves

ZATCA runs e-invoicing through its Fatoora platform. Phase 2 has rolled out in waves since 1 January 2023. ZATCA's roll-out page (last updated 1 September 2026, which we read on 8 and 9 October 2026) says:

- Wave 25 covers VAT-registered businesses whose VAT revenue passed SAR 187,500 in any year from 2022 to 2025. They must connect by 1 February 2027.
- More waves are "to be announced".
- ZATCA will tell each taxpayer its wave at least six months ahead.

The same Detailed Guideline says simplified tax invoices must be reported "within 24 hours". The Phase 2 QR code carries "9 tags" of data.

For a contractor, the main point is simple. Your billing system must hand each tax invoice, credit note and debit note to a Fatoora solution, and keep what comes back: the status, the unique ID and the QR code. Our [guide to UAE e-invoicing](/blog/uae-e-invoicing) compares the Saudi, UAE and Indian systems in one table, so we do not repeat it here.

## When VAT falls due on a progress bill

Construction bills are not like shop bills. You bill in stages. A consultant checks your work and approves a certificate. Money often comes weeks later. Part of each bill is held back as retention, and part goes to pay back the advance.

Wafeq explains it this way in its guide to progress billing under ZATCA e-invoicing (read 11 October 2026): once an approved completion certificate covers a phase, VAT is due and an e-invoice is needed then, whatever the payment date. It also says the e-invoice must show what is taken back for the advance and what is held as retention.

This is one company's guide, not ZATCA's own text. Before you set up your bills, ask your tax adviser to confirm two things against ZATCA's guidance: the date that triggers VAT on a certified bill, and how the retention and advance lines sit on the e-invoice.

Retention itself is set by your contract. DLA Piper's construction bulletin of September 2025 (read 11 October 2026) says retention in Saudi Arabia is typically 5 to 10%, and the law does not make the client keep it in a separate account. Our guide to [RA bills and retention](/blog/ra-bill-retention-contractors) covers the bill itself and the tax point in each country.

## Questions to ask a vendor that says "ZATCA Phase 2"

Many software pages promise "ZATCA Phase 2". The phrase alone tells you little. Ask these questions instead:

1. **Which solution sends the invoice to ZATCA?** Is it the vendor's own, a listed provider, or your ERP? Who pays for it?
2. **Can it bill a certified stage?** Show a progress bill with retention and advance recovery as their own lines.
3. **How do you correct a bill?** A cleared invoice should not be edited. Corrections need a credit note or a debit note.
4. **Where is the Arabic?** Who writes the Arabic item names, and can you change them later?
5. **What is stored?** Ask to see the status, the unique ID and the QR code saved against each invoice.
6. **What happens on a new wave?** If ZATCA adds a wave or changes a rule, who updates the system, and at what cost?

A good vendor answers these in writing. A vague answer is a warning sign.

## Wages through Mudad

Saudi Arabia's wage protection system checks that workers are paid on time. Employers upload a wage file through the Mudad service of the Ministry of Human Resources and Social Development (HRSD). Deloitte reported that the upload window was cut to 30 days from 1 March 2025 (Deloitte's note and HRSD's service page, read 11 October 2026).

On a construction company, that file comes from attendance. Site supervisors mark who worked, gang by gang. Payroll turns days and overtime into pay. Then the file is built, checked and uploaded. If any step is late, the 30-day window closes. So your system should warn the HR team well before the deadline, not on the last day.

Each worker's record needs the right ID (an iqama for most foreign workers) and the right bank details. Check the exact fields with your bank before the first file.

If you also run sites in Qatar, Kuwait, Oman or Bahrain, our post on [construction payroll in the GCC](/blog/construction-payroll-wps-gcc) covers each country's wage protection rules.

## GOSI: keep the rates in settings

GOSI is Saudi Arabia's social insurance. PaySpace, a payroll company, published these 2026 rates (read 11 October 2026):

| Who | Rate as PaySpace reported it |
|---|---|
| Foreign workers | 2%, paid by the employer only (occupational hazards) |
| Saudis registered before 3 July 2024 | 21.5% |
| Saudis registered on or after 3 July 2024 | 23.5% from 1 July 2026 by most sources; 22.5% by one |
| The base | Basic pay plus housing, capped at SAR 45,000 a month |

The sources disagree on one row, so treat this table as a guide only. Read the current rates on gosi.gov.sa before you run payroll.

Two lessons follow for software. First, rates change, so they belong in settings that your HR team can update, not in the code. Second, a Saudi's rate depends on the date they first registered. So each Saudi employee's record needs that date. GOSI is also a real project cost. It should flow into labour cost on each site, not sit only in head office accounts.

## Saudization: Nitaqat counts Qiwa contracts

Nitaqat is the system that sets how many Saudis a company must employ. Mercans, a payroll company, summarises two changes (read 11 October 2026):

- Since 15 April 2026, only Saudi employees whose contracts are documented on Qiwa count towards Nitaqat.
- A Saudi earning at least SAR 4,000 a month counts as one full employee.

Mercans also notes that sources disagree on the targets for the construction sector. We do not print those bands here. Read your company's band on Qiwa, and check there how a lower wage counts.

For your records, this means each Saudi employee needs a Qiwa contract status and a current wage. A pay cut, an exit or a contract that was never documented can change your count. A good system shows the count and the gap to your next band before you make the change, not after.

## The midday work ban

Saudi Arabia bans outdoor work in the hottest hours of summer. Morgan Lewis, a law firm, gives the window as about 12 noon to 3 pm, from 15 June to 15 September (its June 2026 note, read 11 October 2026). The 2026 season has ended.

We did not confirm the exemptions or the fines, so check them with your lawyer. Then set the next window when it is announced each year. Do not assume last year's dates. On site, the window should shape the plan:

- Mark each task as outdoor or indoor.
- Do not schedule outdoor tasks inside the window.
- Send supervisors a stop message at the start and a restart message at the end.
- Log water, shade and rest breaks on every site.

## Contractor membership, classification and Etimad

Contractors in Saudi Arabia join the Saudi Contractors Authority (SCA) through its Muqawil platform. Membership fees run from SAR 750 to SAR 10,000 a year by company size, as the SCA and Muqawil pages show (read 11 October 2026).

Etimad is the government's e-procurement system. A guide by Motaded (read 8 October 2026) says supplier registration expects a Saudi commercial registration, a MISA licence for foreign owners, ZATCA and GOSI registration, and a national address.

Government work may also need a contractor classification grade for your field of work. We did not confirm which body issues it today or how the grades work. Check this before you bid. Either way, every one of these papers has a number and an expiry date. Your system should hold them and remind you before each one runs out.

## Client and worker data under the PDPL

Saudi Arabia's Personal Data Protection Law (PDPL) is enforced by SDAIA, the national data authority. A law firm, CMS, described the framework as enforceable (read 8 October 2026). SDAIA's implementing regulation and guides say direct marketing needs prior consent that can be proven, a way to stop that is as easy as opting in, and a clearly named sender (read 11 October 2026).

Changes may come. Clyde & Co reported on 8 October 2026 that SDAIA has published draft amendments, open for comment until 5 November 2026 (read 11 October 2026). The drafts would make companies store personal data inside Saudi Arabia and report a breach to SDAIA within 72 hours. These are drafts, not law yet. But they matter when you choose where your system's data lives.

A construction company holds a lot of personal data: clients' names, phones and payments, and workers' iqamas, bank details and attendance photos. Keep worker data behind HR roles. Never show it to clients. Keep medical details out of WhatsApp chats.

Site cameras need extra care. Saudi Arabia bans transferring or publishing security camera recordings without approval, with a fine of SAR 20,000. Cameras are also banned in changing rooms, toilets and similar places, with a fine of SAR 10,000 (Gulf News, Arab News and Lexis Middle East of 23 January 2024, read 11 October 2026). If you want clients to watch the site live, ask your lawyer first.

## A Saudi go-live checklist

This is our own checklist for switching on a contractor's system in Saudi Arabia. Tick each line before the first real bill or payroll run.

| # | Check | Who confirms |
|---|---|---|
| 1 | Your Fatoora wave and date, from ZATCA's notice | Finance |
| 2 | The Fatoora solution is connected; a test invoice and a test credit note come back with a status, a unique ID and a QR code | Finance and the solution provider |
| 3 | Company, client and item names in Arabic, checked by a native Arabic writer | Admin |
| 4 | VAT at 15%, and the date that triggers VAT on a certified bill | Tax adviser |
| 5 | Retention and advance recovery lines on the e-invoice | Tax adviser |
| 6 | A test Mudad file, with each worker's ID and bank details | HR and the bank |
| 7 | A reminder well before the 30-day upload window closes | HR |
| 8 | GOSI rates in settings, by nationality and registration date, read on gosi.gov.sa | HR |
| 9 | Each Saudi's contract documented on Qiwa, with the current wage; your Nitaqat band from Qiwa | HR |
| 10 | Next year's midday window, once announced | Site managers |
| 11 | SCA membership number and expiry; Etimad and classification papers if you bid for government work | Admin |
| 12 | An Arabic privacy notice, marketing consent records and a breach plan | Admin and your lawyer |
| 13 | Client live view switched off until your lawyer confirms it | Your lawyer |

### A sample bilingual bill layout

Here is how a progress bill could be laid out. It is a made-up example with sample figures for a made-up firm. It is not ZATCA's official list of invoice fields; your Fatoora provider and tax adviser confirm those.

| Line | What it shows | Sample |
|---|---|---|
| Heading | "Tax invoice" in Arabic, with English beside it | Arabic written by a native writer |
| Seller | Your company name in Arabic and English, VAT number | Sample Contracting Co. |
| Buyer | The client's name in Arabic and English | Sample Developer |
| Project | Project name and contract number | Villa compound, phase 2 |
| Certificate | The consultant's approved certificate number and date | Certificate 5 |
| Work this period | Value of certified work in this bill | SAR 200,000.00 |
| Less retention | At the contract's rate | SAR 20,000.00 (10%) |
| Less advance recovery | At the contract's rate | SAR 15,000.00 |
| VAT at 15% | On the amount your tax adviser confirms | Set by your adviser |
| Total due | After the VAT line | Set by your adviser |
| Footer | QR code and e-invoice status from your Fatoora solution | Filled in by the solution |

## How Lintora handles this

- **Progress bills and retention (core):** each interim bill shows work to date, earlier certified amounts, retention and advance recovery as separate lines, with release dates for retention and a register of bank guarantees that warns 30, 15 and 7 days before expiry.
- **Saudi VAT invoices (core) and e-invoices (quoted):** 15% VAT invoices in riyals with Arabic beside English are in the core. Handing them to your company's own Fatoora solution is quoted. Lintora does not claim its own ZATCA engine.
- **The Mudad file (in the Gulf payroll pack, an add-on):** built from approved attendance and payroll, with a reminder three working days before it is due.
- **The midday window (an add-on):** each Gulf country's window by season on the site calendar, with a water and rest log.
- **Worker records and live view (core):** each worker's iqama and bank details sit behind HR roles. On Saudi projects, the client's live view stays off until your lawyer confirms it.

No construction company runs Lintora yet. It is a ready product on the Xale platform (reported by our team), set up for your company.

## Common questions

**Does a small contractor need Fatoora now?** If you are VAT-registered and your VAT revenue passed SAR 187,500 in any year from 2022 to 2025, ZATCA's page says you must connect by 1 February 2027. For smaller firms, ZATCA says more waves will be announced, with at least six months' notice.

**Can Lintora send invoices to ZATCA by itself?** No. It hands each invoice to your company's own Fatoora solution, and stores the status, the unique ID and the QR code that come back.

**Do foreign workers pay GOSI?** PaySpace reports 2% for foreign workers, paid by the employer only, for occupational hazards. Check the current rate on gosi.gov.sa before you run payroll.

**Must every invoice be in Arabic?** Tax invoices, yes. The VAT regulations ask for Arabic, and ZATCA's guideline allows another language beside it.

## Before you rely on this

We checked these points on 11 October 2026 against ZATCA's VAT guidance and its e-invoicing Detailed Guideline, Wafeq's guide to progress billing, Deloitte's note and HRSD's page on Mudad, PaySpace on GOSI, Mercans on Nitaqat, Morgan Lewis on the midday ban, the SCA and Muqawil pages, DLA Piper's construction bulletin, SDAIA's PDPL guides, Clyde & Co on the draft PDPL changes, and Gulf News, Arab News and Lexis Middle East on the camera law. We read ZATCA's roll-out page and Article 53 on 8 and 9 October 2026, and the CMS and Motaded notes on 8 October 2026. Several of these were read as search result summaries, so each is read again at its source before this post goes live.

We did not confirm the GOSI rate for Saudis registered after 3 July 2024, the Nitaqat bands for construction, the midday ban's fines and exemptions, or the body that grades contractors for government work. This is our reading, not legal advice or tax advice. Your lawyer and tax adviser have the final word.

If you want a system built around these rules, read the [Lintora proposal](/proposals/construction-erp-software) for the full scope and what it is priced from. For the money side of each bill, see [RA bills and retention for contractors](/blog/ra-bill-retention-contractors). For sites across the Gulf, see [construction payroll and summer hours in the GCC](/blog/construction-payroll-wps-gcc).
