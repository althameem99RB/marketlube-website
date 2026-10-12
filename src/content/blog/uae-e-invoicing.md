---
title: "UAE E-Invoicing 2026–27: Timeline and What Software Needs"
description: "UAE e-invoicing timeline for 2026–27: when to appoint an Accredited Service Provider, the penalties, what your invoicing software must change, and a checklist."
date: "2026-10-07"
updated: "2026-10-09" # RELEASE_DAY (push 25): C23's air cargo exclusion corrected to Decision 243's own wording
# 12 Oct 2026 (Xale platform release): one sentence reworded, "the operational core is custom" (the system we build is on the Xale platform), with a link (a one-line correction: no date change, CONTENT-AUTHORING §6)
category: "software-erp-and-apps"
tags: ["uae", "e-invoicing", "vat", "peppol", "erp", "custom-software"]
keyword: "uae e invoicing timeline"
author: "althameem-ali"
cover: { from: "#0e24a3", to: "#4cc9ff", motif: "grid" }
services: ["custom-software-development"]
industries: ["retail-ecommerce"]
---

> **Quick answer:** UAE e-invoicing covers business-to-business and business-to-government invoices from every business in the UAE, VAT-registered or not, sent as structured XML through a Ministry-accredited service provider that also reports them to the Federal Tax Authority. Businesses with revenue of AED 50 million or more must appoint a provider by 30 October 2026 and go live on 1 January 2027; everyone else must appoint one by 31 March 2027 and go live on 1 July 2027. Missing the appointment deadline costs AED 5,000 for every month, or part of a month, of delay.

Full disclosure: we build [custom software and portals for businesses in India and the GCC](/services/custom-software-development), including the links between those systems and accounting software. We are not an Accredited Service Provider, and this guide is not tax advice. Every rule below is quoted from the UAE Ministry of Finance or the Federal Tax Authority (FTA) with the date we read it; how the rules apply to your own transactions is a question for your tax adviser.

The guide is written for owners and finance teams at small and mid-sized UAE businesses, including Indian-owned ones, whose invoices come out of Tally, Zoho, a custom system or a spreadsheet. It covers the dates and penalties, how the five-corner model works, what your software has to change, how to pick a provider, and a readiness checklist to work through before your deadline.

## What is UAE e-invoicing, and who must join?

An e-invoice, in the words of [Ministerial Decision No. 243 of 2025](https://mof.gov.ae/wp-content/uploads/2025/09/Ministerial-Decision-no.-243-of-2025-on-the-Electronic-Invoicing-System.pdf), is "an invoice issued, transmitted, and received in a structured electronic format that enables automatic and electronic processing". A PDF is not one. The FTA's [e-invoicing page](https://tax.gov.ae/en/taxes/Vat/uae.einvoicing.aspx) (last updated 28 September 2026) says that "PDF, Word documents, images, scanned copies and emails are not considered e-Invoices".

The scope is wider than VAT. The Ministry's [Electronic Invoicing Guidelines](https://mof.gov.ae/wp-content/uploads/2026/06/UAE-Electronic-Invoicing-Guidelines_V-1.1-01June2026.pdf) (version 1.1, 1 June 2026) make e-invoicing "mandatory for any Person conducting Business in the UAE, in respect of every Business Transaction", whatever their VAT registration status. A business with no tax registration at all must register with the FTA for a Tax Identification Number (TIN), because the TIN becomes its address on the network.

In practice:

- **In scope:** sales between businesses, and between businesses and government entities, in either direction. Exempt and out-of-scope sales, and sales by businesses that are not VAT-registered, move from paper or PDF "commercial invoices" to e-invoices too.
- **Out of scope for now:** sales to consumers. Article 5 of [Ministerial Decision No. 244 of 2025](https://mof.gov.ae/wp-content/uploads/2025/09/Ministerial-Decision-No.-244-of-2025-on-the-Implementation-of-the-Electronic-Invoicing-System.pdf) keeps business-to-consumer transactions out, along with businesses that make only such sales, until the Minister decides otherwise. Even so, the Ministry's [e-invoicing FAQ](https://mof.gov.ae/en/faq/#policy) (read 4 October 2026) says a business that falls within a mandatory phase must still appoint a provider and be able to receive e-invoices for its own purchases, even if it sells only to consumers, so a retailer should check with its adviser before assuming it can ignore the system.
- **Excluded transactions** (Decision 243, Article 4): a government entity's sovereign activities that don't compete with the private sector; international passenger flights sold with an e-ticket, and the extras an airline sells those passengers on an electronic miscellaneous document; international transport of goods by an airline, where the airline issues an airway bill for it, for 24 months from the date the e-invoicing system becomes effective; and financial services that are exempt from VAT or taxed at the zero rate under Article 42 of the VAT Executive Regulation. The Decision defines an airway bill as "an electronic document issued by an Airline to confirm the receipt of goods and to prove the contract of carriage" and doesn't mention forwarders' house air waybills, so a forwarder should ask its tax adviser whether its own invoices fall under this exclusion.
- **VAT groups:** sales between members of the same VAT group are in scope, but the guidelines give them 24 months' grace from 1 January 2027.

## What is the timeline, and what does missing it cost?

The phases come from Decision 244, as amended in May 2026 by [Ministerial Resolution No. 66 of 2026](https://mof.gov.ae/wp-content/uploads/2026/05/Ministerial-Resolution-No.-66-of-2026-Amending-Certain-Provisions-of-Ministerial-Resolution-No.-244-of-2025-Regarding-the-Implementation-of-the-Electronic-Invoicing-System-En-20260514.pdf). Your phase depends on revenue, which the decision defines as "the gross income earned by a Person during the most recent Accounting Period", taken from your financial statements.

| Who | Appoint an Accredited Service Provider by | Go live by |
|---|---|---|
| Businesses with revenue of AED 50 million or more | 30 October 2026 (originally 31 July 2026) | 1 January 2027 |
| Businesses with revenue under AED 50 million | 31 March 2027 | 1 July 2027 |
| Government entities | 31 March 2027 | 1 October 2027 |
| Any business, voluntarily | Any time | From 1 July 2026 |

*From Decision 244 of 2025 and Resolution 66 of 2026, both listed on the Ministry of Finance's [e-invoicing page](https://mof.gov.ae/en/about-us/initiatives/einvoicing/), read on 4 October 2026.*

Three points about these dates:

1. **The October extension was the last one.** The Ministry announced it on [10 May 2026](https://mof.gov.ae/en/news/ministry-of-finance-announces-targeted-amendments-to-einvoicing-system-decisions/), and its [programme deck of 30 June 2026](https://mof.gov.ae/wp-content/uploads/2026/06/UAE-eInvoicing-Programme-30June2026.pdf) calls it "a targeted and final adjustment", adding that "no further extensions will be granted". Pages that still say 31 July are out of date, and that includes the phase table in the Ministry's own guidelines of 1 June 2026; the amended decision governs.
2. **The pilot is already running.** It began on 1 July 2026 with businesses the Ministry invited, and any business may adopt the system voluntarily from the same date. The guidelines say penalties apply only from the date a business is required to implement, so going early carries no risk of fines.
3. **Every invoice has a clock.** Article 6 of Decision 243 requires each e-invoice or e-credit note to be issued and transmitted within 14 days of the date of the business transaction.

The penalties sit in [Cabinet Decision No. 106 of 2025](https://mof.gov.ae/wp-content/uploads/2025/12/Cabinet-Decision-Violations-and-Penalties-eInvoicing-final-version-en-8.12.25.pdf) (December 2025):

| Failure | Penalty |
|---|---|
| Not implementing the system, including not appointing a provider on time | AED 5,000 for each month or part of a month |
| Not issuing an e-invoice or e-credit note in time | AED 100 each, up to AED 5,000 a calendar month |
| Not telling the FTA about a system failure in time (supplier or buyer) | AED 1,000 for each day of delay |
| Not telling your provider about changes to your FTA-registered details in time | AED 1,000 for each day of delay |

The deadlines behind the last two rows come from Decision 243: two business days to report a system failure (Article 12), and five business days to update your provider after the FTA confirms a change to your registered data (Article 5).

## How does the five-corner Peppol model work?

The UAE did not build a central government portal for invoices. It joined Peppol, an international e-invoicing framework maintained by the non-profit OpenPeppol association, and added the FTA as a fifth corner, which is why you will see it called the 5-corner model. The Ministry's formal name for it is a "Decentralized Continuous Transaction Control and Exchange" model.

| Corner | Who | Job |
|---|---|---|
| 1 | Supplier | Sends invoice data to its provider |
| 2 | Supplier's Accredited Service Provider | Checks the data, converts it to the UAE XML format, sends it on and reports it |
| 3 | Buyer's Accredited Service Provider | Checks it again, delivers it and reports it |
| 4 | Buyer | Receives the e-invoice |
| 5 | Federal Tax Authority | Receives the tax data and confirms receipt |

In order, as the guidelines describe it: your system sends invoice data to your provider in whatever format the two of you agree; the provider validates it and converts it to the UAE standard XML; it sends the invoice to the buyer's provider and, in parallel, reports the tax data to the FTA; the buyer's provider validates the invoice, delivers it and reports as well; confirmations then travel back to both sides. The Ministry's [FAQ on the architecture](https://mof.gov.ae/en/faq/#architecture) expects tax data to be reported "in near real-time", with batch submissions also allowed.

A few details that surprise people:

- **There is no QR code.** E-invoices are XML and "will not feature a Quick Response Code ("QR code") or barcode", in the guidelines' words.
- **The format is PINT AE.** Peppol publishes the UAE specification; its current package, released on 29 July 2026, carries PINT AE Billing version 1.0.4 and the Tax Data Document that both providers use to report ([Peppol](https://docs.peppol.eu/poac/ae/), read 4 October 2026).
- **Your address is your TIN.** The TIN is the first 10 digits of your Tax Registration Number (TRN), and your Peppol participant identifier is 0235 followed by your TIN.
- **Buyers who have not joined yet** are addressed through a predefined endpoint (0235:9900000098), and until they join they also need a regular tax invoice, such as a PDF.
- **Exports are still reported.** If the overseas buyer isn't on Peppol, your provider reports the invoice to the FTA and you send the buyer a copy outside the network, by email for instance. Invoices you receive from foreign suppliers don't have to pass through the UAE network, according to the Ministry's [FAQ](https://mof.gov.ae/en/faq/#foundational).

The network is live. The Ministry opened exchange between businesses on [21 April 2026](https://mof.gov.ae/en/news/uae-marks-milestone-with-introduction-of-einvoicing-4-corner-model-for-businesses/), and its 30 June deck reported the fifth corner ready for the pilot.

## What must your ERP, CRM or custom software change?

Most of the work behind the UAE e-invoicing requirements is data, not technology. The Ministry's [mandatory fields list](https://mof.gov.ae/wp-content/uploads/2026/02/UAE-Electronic-Invoice-mandatory-fields_V-1.0-23Feb2026.pdf) (version 1.0, 23 February 2026) asks for 51 fields on an electronic tax invoice and 49 on a commercial e-invoice, and your system must hold every one of them before it can hand an invoice to a provider. Mapped onto the records an ERP, CRM or billing system keeps, they come down to these changes:

| Area | What has to change |
|---|---|
| Customer records | The buyer's TRN (or, on commercial invoices, a legal registration number and its type: trade licence, Emirates ID, passport or Cabinet Decision), the buyer's emirate and electronic address, and whether the buyer has joined the network |
| Item records | A unit of measure code (KG, for example), a tax category code and rate, and a name and description for every item |
| Invoice header | An invoice type code, a payment means code, a payment due date even when payment is on the spot, and eight yes-or-no flags: free zone, deemed supply, margin scheme, summary invoice, continuous supply, disclosed agent billing, e-commerce and exports |
| Amounts | Each line's VAT and total in dirhams, even on an invoice raised in dollars or rupees |
| Corrections | Credit notes only: the FAQ says "there is no concept of cancellation of an invoice", and debit notes are not permitted |
| Purchases | Supplier e-invoices arriving through your provider into accounts payable |
| Status and records | The confirmation or error for every invoice, stored with it, and records kept for at least five years (seven for real estate records) in a form you can produce for the FTA |

How much building that takes depends on where your invoices come from today.

**Packaged accounting software or ERP.** Ask your vendor which providers it connects to, or whether it is one. Several names Indian businesses already use appear on the Ministry's [list of Accredited Service Providers](https://mof.gov.ae/en/about-us/initiatives/einvoicing/einvoicing-accredited-service-providers-asps/), among them Tally, Zoho and ClearTax (read 4 October 2026). If you are still choosing the system itself, our comparison of [a custom ERP against Odoo, Zoho and Tally](/blog/custom-erp-vs-odoo-zoho) covers the trade-offs, including keeping accounts in a packaged product while the operations run on a system shaped around your process, which we build on [the Xale platform](https://www.xale.in/platform) (reported by our team).

**Custom software.** This is our world, and our position is simple: integrate with an Accredited Service Provider, and don't rebuild tax logic. The link between your system and your provider isn't regulated; the Ministry's FAQ says it is typically an API, a web interface or file transfer over SFTP. So the build is a connector: map your fields to the provider's format, queue and retry when the provider is unreachable, write every confirmation and error back to its invoice, and give a named person the job of clearing the error queue. Running your own Peppol access point isn't the route for a single business: Decision 243 says businesses meet their obligations by appointing an accredited provider.

**Spreadsheets and low volumes.** A provider's web portal, where invoices are keyed in or uploaded, may be enough. [Ministerial Decision No. 64 of 2025](https://mof.gov.ae/wp-content/uploads/2025/03/Ministerial_Decision_Eligibility_and_Accreditation_procedure_for_SPs_EN.pdf) requires every provider to commit to 100 free e-invoice exchanges a year from the date the customer's agreement is signed, which covers a very small business. Above that volume, the spreadsheet is usually the real problem, and the deadline is a good reason to replace it.

We have worked on UAE government-facing software before, though not on e-invoicing: we designed the [Dubai Customs portal that ZAJEL's clients use](/case-studies/zajel) and supported its development. We mention it only for context. When a government body owns the format, a business's software should deliver clean data to the official channel, not reinterpret the rules. AI that reads supplier invoices into draft entries is a separate question, covered in our guide to [AI in ERP](/blog/ai-in-erp); whatever AI does upstream, the tax logic belongs on the certified path.

## How do you choose an Accredited Service Provider?

Start with the Ministry's list. When we read it on 4 October 2026, it named 60 accredited providers and 6 pre-approved ones in final assessment; when the Ministry extended the deadline on 10 May 2026, it counted 32 approved. Two rules frame the choice:

- **One provider does both jobs.** A business must use the same provider for sending and receiving e-invoices (guidelines, section 6.1). Each member of a VAT group onboards separately under its own TIN, and members may choose different providers.
- **You start the onboarding, not the provider.** You sign a contract first, then open the e-invoicing tile in your FTA EmaraTax account, choose the provider and finish on its portal; the provider then gives you your Peppol participant identifier.

The Ministry's [considerations for selecting a provider](https://mof.gov.ae/wp-content/uploads/2026/02/Considerations-for-selecting-an-Accredited-Service-Provider_V-1.0-23Feb2024.pdf) (version 1.0, dated 23 February 2026) suggest most of these questions; the last two are ours, from the custom systems side:

| Ask about | Why it matters |
|---|---|
| Years as a Peppol provider, and years in the UAE | Experience with the standard and with local practice |
| Whose product it is, and who supports it | Since [Resolution No. 56 of 2026](https://mof.gov.ae/wp-content/uploads/2026/05/Ministerial-Resolution-No.-56-of-2026-Amending-Certain-Provisions-of-Ministerial-Resolution-No.-64-of-2025-En-20260510.pdf), a provider may run a third party's product but stays responsible for the service |
| Integration with your accounting software or ERP | APIs, data formats, and how much mapping falls on you |
| Where the data is stored | Your own data policies and your clients' contracts |
| Security and certifications | Encryption, access control and incident response |
| Support response times and uptime commitments | A failure that stops you invoicing must be reported to the FTA within two business days |
| Pricing model and extra fees | Subscription or per invoice, and whether the 100 free e-invoices a year are written into the contract |
| Scalability and roadmap | Volumes grow and specifications change |
| How errors reach your system | A rejected invoice should show up on the invoice, not in someone's inbox |
| Exit | How you take your invoices and logs with you if you switch |

Test with your awkward cases before you sign: a free zone customer, an export, a credit note, an invoice in dollars. They are where field mapping usually breaks.

## How does it compare with Saudi Arabia and Indian GST e-invoicing?

Groups that trade across the Gulf and India meet three systems that look alike and work differently:

| | UAE | Saudi Arabia | India (GST) |
|---|---|---|---|
| How it works | Accredited providers exchange invoices over Peppol and report them to the FTA | Phase 2 integrates businesses' e-invoicing solutions with ZATCA's systems | Businesses upload B2B invoices to an Invoice Registration Portal, which returns an Invoice Reference Number, a signed e-invoice and a QR code |
| Since | Pilot and voluntary use from 1 July 2026; mandatory by phase from 1 January 2027 | Phase 1 from 4 December 2021; Phase 2 in waves since 1 January 2023 | Mandatory above ₹5 crore aggregate turnover since 1 August 2023 |
| Who | Every business, VAT-registered or not, for B2B and B2G sales | Phase 1: all taxpayers except non-residents; Phase 2: waves notified at least six months ahead | GST-registered businesses above the turnover limit, for B2B invoices |

*Sources: the UAE documents above; ZATCA's [roll-out phases](https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/Roll-out-phases.aspx) page (updated 1 September 2026); India's [e-invoice portal](https://einvoice1.gst.gov.in/) and [Notification 10/2023-Central Tax](https://www.gstcouncil.gov.in/node/4365) of 10 May 2023; all read 4 October 2026.*

India also caps how late an invoice can be reported: since 1 April 2025, businesses with aggregate annual turnover of ₹10 crore or more must report invoices, credit notes and debit notes within 30 days of the document date, according to the [IRIS e-invoice portal's note of 31 March 2025](https://einvoice6.gst.gov.in/content/time-limit-for-reporting-invoices-on-the-irp-portal-changed/) (read 4 October 2026).

The practical point for an Indian group with a UAE company: software that produces GST e-invoices does not produce PINT AE e-invoices. The identifiers, formats, channels and correction rules all differ (India's portal takes debit notes; the UAE doesn't allow them), so plan the UAE link as its own integration. If your UAE company's software is built in India, our guide to [outsourcing software work to India from the UAE](/blog/outsource-software-development-india-uae) covers contracts, VAT and data. If you are an Indian brand only now setting up in the Emirates, start with our [UAE launch playbook](/blog/indian-brands-launch-uae).

## A readiness checklist

Work through it in order. Steps 1 to 6 are data work you can start before you choose a provider.

| Step | What to check | Done when |
|---|---|---|
| 1. Your phase | Revenue for your most recent accounting period, from the financial statements | You know your two dates |
| 2. Your identifiers | Your TIN (the first 10 digits of your TRN), or a new TIN from EmaraTax if you have no tax registration; trade licence and address up to date in EmaraTax | EmaraTax matches your licence |
| 3. Customer data | TRN or TIN, licence or ID number and its type, emirate and network status for every active business customer | No blanks in those fields |
| 4. Item data | Units of measure, tax categories and rates, names and descriptions | Every item invoices without manual edits |
| 5. Invoice layout | Payment due date, the eight transaction flags, line amounts and VAT in AED | A test invoice carries every mandatory field |
| 6. Corrections | Credit notes for every change; cancellations and debit notes dropped from the process | The accounts team knows the new rule |
| 7. Provider | Shortlist, test your awkward cases, sign, onboard through EmaraTax | You have a participant identifier starting 0235 |
| 8. Connection | API, file transfer or portal, with retries and an error queue someone owns | End-to-end tests pass for sales, credit notes and purchases |
| 9. Purchases | Supplier e-invoices reach accounts payable through the same provider | A test supplier invoice lands in your books |
| 10. Records | At least five years (seven for real estate records), with confirmations, retrievable for the FTA | You can pull any invoice and its confirmation in minutes |
| 11. Failures and changes | Who reports a system failure to the FTA within two business days, and who tells the provider about registration changes within five | Named people, written down |

If your revenue is under AED 50 million, finishing steps 1 to 6 by the end of 2026 leaves the first quarter of 2027 to choose a provider and onboard before the 31 March deadline. Larger businesses work to 30 October 2026 for the appointment and 1 January 2027 for going live.

## Frequently asked questions

### Is a PDF invoice sent by email an e-invoice in the UAE?

No. The FTA says PDF, Word documents, images, scanned copies and emails are not e-invoices. An e-invoice is structured XML exchanged through Accredited Service Providers. During the transition, a supplier may still need to send a PDF tax invoice as well to a buyer who has not joined the network.

### Do businesses that are not registered for VAT have to e-invoice?

Yes, unless an exclusion applies. The Ministry's guidelines apply e-invoicing to every business transaction in the UAE regardless of VAT registration status. A business with no tax registration registers with the FTA through EmaraTax for a TIN, which becomes its identifier on the network.

### Does UAE e-invoicing cover sales to consumers?

Not for now. Decision 244 keeps business-to-consumer transactions, and businesses that make only such sales, outside the system until the Minister decides otherwise. Sales to other businesses and to government entities are covered. The Ministry's FAQ adds that a business in a mandatory phase must still appoint a provider and be able to receive e-invoices for its purchases, even if all its sales are to consumers.

### Do UAE e-invoices have to be in Arabic?

The guidelines say the national framework supports both Arabic and English. On language, the Ministry's FAQ says only that "some local Emirates might require invoices in Arabic" and that businesses must comply with such local rules.

### How is the AED 50 million revenue threshold measured?

Decision 244 defines revenue as gross income for the most recent accounting period, based on financial statements, or other documents the FTA accepts where none exist. The Ministry's FAQ says it does not advise on how revenue is recognised for a single company or a wider group; that is for your accountants and auditors.

## What to do this month

Work out your phase, clean your customer and item data, and talk to two or three providers with your real invoices in hand. If the FTA's answer on a specific transaction matters, the Ministry's FAQ points businesses to the FTA's paid clarification service or a tax adviser.

If your invoices come out of software that someone has to change, [tell us what your invoicing runs on today](/contact) and we will map the changes, or tell you honestly that your accounting software's own connector will do. You can also see how we approach [portals, internal tools and integrations](/services/custom-software-development).

## Changelog

- 2026-10-09: Corrected the air cargo exclusion to Decision 243's wording: Article 4(1)(d) excludes international transport of goods "provided by an Airline, where an Airway Bill is issued for such services", for 24 months from the date the system becomes effective. The financial services exclusion now follows Article 4(1)(e)'s wording too.
