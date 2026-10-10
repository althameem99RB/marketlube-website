# IT services price list: our "from" prices for India, the UAE, Qatar and Saudi Arabia

**Proposal, 9 Oct 2026 (about 01:00 IST). Research only:** nothing in the repo, its worktrees or the live site was changed. Scripts and raw reads are in `scratchpad/it-plan/pricing-tools/` and `scratchpad/it-plan/plan-tools/` (Odoo page, Zoho price data).

**Authority.** The founder delegated pricing on 8 Oct 2026 at about 23:58 IST: "You can decide pricing on your own" (`docs/research/it-founder-answers-2026-10-08.md`, round 2, item 2). This file is that decision, made with the market evidence and our own published cost model, and kept consistent with every price the site already prints (section 5).

---

## 0. The answer in one screen

### 0.1 The price list ("from" prices, before tax)

| Service: what the "from" price buys | India (Kerala and everywhere else) | UAE | Qatar | Saudi Arabia | Typical timeline |
|---|---|---|---|---|---|
| **Business website**, custom design, up to 8 pages (each extra page from ₹5,000 or 500 in Gulf currency, so 15 pages from ₹95,000 or AED 11,500) | ₹60,000 | AED 8,000 | QAR 8,000 | SAR 8,000 | 4 to 8 weeks |
| Custom Next.js site with a headless CMS, up to 15 pages | ₹2,00,000 | AED 15,000 | QAR 15,000 | SAR 15,000 | 8 to 14 weeks |
| **E-commerce: Shopify store** | ₹1,20,000 | AED 12,000 | QAR 12,000 | SAR 12,000 | 6 to 10 weeks |
| E-commerce: custom store (WooCommerce or headless) | ₹1,50,000 | AED 15,000 | QAR 15,000 | SAR 15,000 | 8 to 12 weeks |
| **Web app or customer portal** | ₹4,00,000 | AED 20,000 | QAR 20,000 | SAR 20,000 | about 12 weeks |
| Small internal tool (replaces one spreadsheet for one team) | ₹2,00,000 | AED 10,000 | QAR 10,000 | SAR 10,000 | 6 to 10 weeks |
| **Mobile app**, Android and iOS from one codebase, with an admin dashboard | ₹4,00,000 | AED 20,000 | QAR 20,000 | SAR 20,000 | 10 to 16 weeks |
| **Custom CRM**, focused lead CRM | ₹2,00,000 | AED 10,000 | QAR 10,000 | SAR 10,000 | 6 to 12 weeks |
| Custom CRM with a WhatsApp API inbox and automations | ₹5,00,000 | AED 25,000 | QAR 25,000 | SAR 25,000 | 10 to 16 weeks |
| **Custom ERP**: first module with the foundation | ₹4,00,000 | AED 20,000 | QAR 20,000 | SAR 20,000 | 8 to 12 weeks |
| Custom ERP: each further module | ₹2,00,000 | AED 10,000 | QAR 10,000 | SAR 10,000 | 4 to 8 weeks each |
| Custom ERP: four to six linked modules | ₹12,00,000 | AED 60,000 | QAR 60,000 | SAR 60,000 | 5 to 8 months, in phases |
| **AI**: workflow automation (rules, logged runs) | ₹25,000 | AED 1,500 | QAR 1,500 | SAR 1,500 | 1 to 2 weeks |
| AI: workflow with an AI step and an approval screen | ₹50,000 | AED 2,500 | QAR 2,500 | SAR 2,500 | 2 to 4 weeks |
| AI: WhatsApp chatbot (official API; menus, approved answers, hand-over to a person) | ₹50,000 | AED 4,000 | QAR 4,000 | SAR 4,000 | 2 to 3 weeks |
| AI: WhatsApp or website AI assistant that answers from your own data | ₹1,50,000 | AED 8,000 | QAR 8,000 | SAR 8,000 | 4 to 6 weeks |
| AI: voice agent or AI receptionist (phone calls) | ₹2,00,000 | AED 10,000 | QAR 10,000 | SAR 10,000 | 4 to 6 weeks, then a 30-day pilot |
| AI: proposals, quotations and automatic invoices | ₹1,00,000 | AED 5,000 | QAR 5,000 | SAR 5,000 | 3 to 5 weeks |
| **Website care plan** (maintenance), billed yearly | ₹3,000 a month | AED 500 a month | QAR 500 a month | SAR 500 a month | starts within a week |
| Software and AI care plan (typically 15 to 20% of the build a year) | ₹5,000 a month | AED 500 a month | QAR 500 a month | SAR 500 a month | from launch |
| **IT support**, up to 10 users, remote first (each extra user ₹600 or 60 in Gulf currency) | ₹8,000 a month | AED 800 a month | QAR 800 a month | SAR 800 a month | starts within a week |

Usage is always billed at cost and never marked up: hosting, domains, Shopify and app fees, Meta's WhatsApp message fees, telephony and AI minutes, model calls, software licences and hardware, all in accounts in the client's name.

### 0.2 The three rules behind every number

1. **India "from" price = the smallest scope we would sell, times ₹1 lakh per person-month**, the floor of the lean-Kerala-team rate our own cost guide publishes (`/blog/custom-software-development-cost-india`: ₹1 to 2 lakh per person-month, "twice the salary of the people doing the work", which already carries overheads and profit). Where the site already prints a range, the "from" price is that range's floor, unchanged.
2. **Gulf "from" price = the larger of (India price × 1.3) and the Gulf mid-market floor, rounded to a clean figure.** Software builds, where the price is mostly engineering time, land at India × 1.3: that is exactly where the site's printed CRM (AED 10,000) and app (AED 20,000) floors already sit at today's rate. Websites, stores, chatbots and care plans land at the Gulf market floor, which is far above India's.
3. **One numeral across the Gulf.** AED, QAR and SAR prices use the same number (AED 8,000, QAR 8,000, SAR 8,000), as the site already does for media budgets ("around 5,000 a month in local currency"). At the dollar pegs that makes the QAR price about 1% dearer and the SAR price about 2% cheaper than the AED one. These are fixed figures, never live conversions (the house rule set for the SaaS pack in `src/content/services.ts`).

### 0.3 Three-year cost: custom against Odoo and Zoho (section 4)

Licences at the vendors' own list prices read on 9 Oct 2026, billed yearly, before tax; custom = build + support at 15 to 20% of the build a year + hosting (the planning assumptions our published comparisons already use).

| 3 years, before GST | 10 users | 25 users | 50 users |
|---|---|---|---|
| Odoo Standard licences (₹725) | ₹2.61 lakh | ₹6.53 lakh | ₹13.05 lakh |
| Odoo Custom licences (₹1,350) | ₹4.86 lakh | ₹12.15 lakh | ₹24.30 lakh |
| Zoho One All-Employee licences (₹1,250) | ₹4.50 lakh | ₹11.25 lakh | ₹22.50 lakh |
| Odoo Standard all-in, with a partner's published implementation and support | ₹4.79 to 9.01 lakh | ₹12.32 to 30.52 lakh | ₹18.85 to 37.05 lakh |
| **Custom ERP, ₹12 lakh build** (four modules) | ₹19.20 to 21.00 lakh | ₹20.28 to 22.08 lakh | ₹21.36 to 23.16 lakh |
| Zoho CRM Professional licences (₹1,400) | ₹5.04 lakh | ₹12.60 lakh | ₹25.20 lakh |
| **Custom CRM, ₹5 lakh build** | ₹9.05 to 9.80 lakh | ₹10.13 to 10.88 lakh | ₹11.21 to 11.96 lakh |

In plain words: **at 10 users the packaged products are cheaper, by a lot for an ERP. At 25 users a ₹5 lakh custom CRM already costs less than Zoho CRM Professional (₹10.13 to 10.88 lakh against ₹14.60 to 19.60 lakh all-in), while for an ERP it depends on the plan and the partner's fee. At 50 users a custom CRM costs less than any paid Zoho CRM plan, and a ₹12 lakh custom ERP (₹21.36 to 23.16 lakh) costs less than Odoo Custom (₹30.10 to 48.30 lakh all-in), Zoho ERP Premium and Zoho One Flexible, about the same as Zoho One All-Employee's licences alone (₹22.50 lakh), and more than Odoo Standard's or Zoho ERP Standard's licences alone. From year four, at 50 users, the custom ERP's yearly bill (₹3.12 to 3.72 lakh) is below even Odoo Standard's licences (₹4.35 lakh), so the gap keeps moving custom's way; at 10 users it never catches up.** Odoo's One App Free plan (one app, unlimited users, ₹0) beats any custom CRM on licence cost; the honest case for custom there is fit, integrations and ownership, not price. In the UAE, Zoho's dirham prices are 1.6 to 2.9 times its rupee prices (CRM Professional AED 84, about ₹2,213, against ₹1,400; Zoho One All-Employee AED 135, about ₹3,557, against ₹1,250) while our Gulf build prices are 1.3 times ours, so custom wins earlier there: a custom CRM (AED 25,000 build) costs AED 47,050 to 50,800 over three years at 25 users against AED 75,600 of Zoho CRM Professional licences.

### 0.4 What changes on the live site when this is printed (section 6)

No printed price changes. Wording edits only: three posts that say we don't publish prices (software cost, AI automation cost, website maintenance cost), the e-commerce FAQ's "with Arabic storefronts" (D16), the `services.ts` header comment, and the two cost FAQs that push 24a planned for the software and AI automation pages (SpiderWorks plan, lines 228 and 229), which should carry our own "from" line beside the market ranges.

---

## 1. Exchange rates, and how Gulf prices relate to rupee prices

| Rate | Value | Source and date |
|---|---|---|
| INR per USD | 96.7733 | FBIL reference rate "as at 1.00pm of October 08, 2026", shown on the Reserve Bank of India's home page (rbi.org.in), read 9 Oct 2026 |
| INR per AED | 26.3477 | Same FBIL panel |
| AED per USD | 3.6725 | The dirham's dollar peg (since 1997) |
| SAR per USD | 3.75 | SAMA's peg, unchanged since June 1986 (Arab News and Argaam reports of SAMA statements) |
| QAR per USD | 3.64 | Qatar Central Bank's peg, since 2001 (Arabian Business) |
| INR per SAR (derived) | 25.8062 | 96.7733 ÷ 3.75 |
| INR per QAR (derived) | 26.5861 | 96.7733 ÷ 3.64 |

Cross-check: 96.7733 ÷ 3.6725 = ₹26.3508 per dirham, within 0.02% of FBIL's own AED rate.

What the Gulf numerals are worth (for internal margin checks, not for printing):

| Gulf price | USD | Same numeral in QAR is worth | Same numeral in SAR is worth | In rupees (AED) |
|---|---|---|---|---|
| 500 | 136 | QAR 500 = AED 504 | SAR 500 = AED 490 | ₹13,174 |
| 800 | 218 | QAR 800 = AED 807 | SAR 800 = AED 783 | ₹21,078 |
| 8,000 | 2,178 | QAR 8,000 = AED 8,071 | SAR 8,000 = AED 7,835 | ₹2,10,782 |
| 10,000 | 2,723 | QAR 10,000 = AED 10,089 | SAR 10,000 = AED 9,793 | ₹2,63,477 |
| 20,000 | 5,446 | QAR 20,000 = AED 20,179 | SAR 20,000 = AED 19,587 | ₹5,26,954 |
| 60,000 | 16,338 | QAR 60,000 = AED 60,536 | SAR 60,000 = AED 58,760 | ₹15,80,862 |

How each Gulf price relates to the rupee price (rate 26.3477):

| Service | India from | Same in AED | Gulf from | Ratio | Which rule binds |
|---|---|---|---|---|---|
| Business website | ₹60,000 | AED 2,277 | AED 8,000 | 3.5× | Gulf market floor (printed since before 9 Oct) |
| Next.js site | ₹2,00,000 | AED 7,591 | AED 15,000 | 2.0× | Gulf market floor |
| Shopify store | ₹1,20,000 | AED 4,554 | AED 12,000 | 2.6× | Gulf market floor (printed) |
| Custom store | ₹1,50,000 | AED 5,693 | AED 15,000 | 2.6× | Gulf market floor |
| Web app or portal | ₹4,00,000 | AED 15,182 | AED 20,000 | 1.3× | India × 1.3 |
| Internal tool | ₹2,00,000 | AED 7,591 | AED 10,000 | 1.3× | India × 1.3 |
| Mobile app | ₹4,00,000 | AED 15,182 | AED 20,000 | 1.3× | India × 1.3 (printed) |
| Custom CRM | ₹2,00,000 | AED 7,591 | AED 10,000 | 1.3× | India × 1.3 (printed) |
| CRM with WhatsApp inbox | ₹5,00,000 | AED 18,977 | AED 25,000 | 1.3× | India × 1.3 |
| ERP first module | ₹4,00,000 | AED 15,182 | AED 20,000 | 1.3× | India × 1.3 |
| ERP further module | ₹2,00,000 | AED 7,591 | AED 10,000 | 1.3× | India × 1.3 |
| ERP, four to six modules | ₹12,00,000 | AED 45,545 | AED 60,000 | 1.3× | India × 1.3 |
| Workflow automation | ₹25,000 | AED 949 | AED 1,500 | 1.6× | India × 1.3, rounded up to the next 500 |
| Workflow with an AI step | ₹50,000 | AED 1,898 | AED 2,500 | 1.3× | India × 1.3 |
| WhatsApp chatbot | ₹50,000 | AED 1,898 | AED 4,000 | 2.1× | Gulf market floor |
| AI assistant on your data | ₹1,50,000 | AED 5,693 | AED 8,000 | 1.4× | Gulf market floor |
| Voice agent or AI receptionist | ₹2,00,000 | AED 7,591 | AED 10,000 | 1.3× | India × 1.3 |
| Proposals and invoices | ₹1,00,000 | AED 3,795 | AED 5,000 | 1.3× | India × 1.3 |
| Website care | ₹3,000 a month | AED 114 | AED 500 | 4.4× | Gulf market floor |
| Software and AI care | ₹5,000 a month | AED 190 | AED 500 | 2.6× | Gulf market floor, kept equal to website care |
| IT support (10 users) | ₹8,000 a month | AED 304 | AED 800 | 2.6× | Gulf market floor |

**Why 1.3× for software.** Gulf work costs more to deliver from Calicut: calls in UAE hours (the UAE is 90 minutes behind India), more stakeholders and review rounds, international payments and paperwork (UAE reverse-charge VAT, Saudi withholding tax), and longer sales cycles. Thirty per cent covers that and still prices Gulf builds at ₹1.3 lakh per person-month, the lower half of our own published lean band (₹1 to 2 lakh). We stop there on purpose: the Gulf sales argument for custom ERP and CRM is the three-year cost against per-user licences (section 4), and Zoho's own dirham prices are already 1.6 to 2.9 times its rupee prices (section 4.6), so a 1.3× build price widens our advantage instead of erasing it.

**How to explain the gap to a Gulf buyer** (never "the price depends on your country"): the Gulf scope includes working in UAE hours with video reviews, Gulf payment gateways and VAT set-up where a store needs them, and invoicing in your currency. The Calicut page's sentence "The price depends on the pages, the content and the integrations, not on the city" stays true inside Kerala and should not be repeated on Gulf pages.

---

## 2. How each price was built

### 2.1 The cost model (ours, already published)

- **Rate.** `/blog/custom-software-development-cost-india` (published 7 Oct 2026) derives ₹1 to 2 lakh per person-month for a lean Kerala team: Kochi salaries of ₹4 to 13 lakh a year (Indeed, AmbitionBox, PayScale, read September and October 2026) doubled for leave, gaps, office, licences, management, sales and profit. We price the "from" scope at the floor, ₹1 lakh per person-month; typical projects then land at ₹1.2 to 1.5 lakh per person-month as scope grows.
- **Effort per "from" scope** (assumption, ours; each a scope we would actually sell at that price):

| From-scope | Effort | Cost at ₹1 lakh per person-month | India from |
|---|---|---|---|
| Website, up to 8 pages | about 0.6 person-months (design 1 week, build 1 week, checks and launch 0.4 week) | ₹60,000 | ₹60,000 |
| Next.js site, up to 15 pages | 2 | ₹2,00,000 | ₹2,00,000 |
| Shopify store | 1.2 | ₹1,20,000 | ₹1,20,000 |
| Custom store | 1.5 | ₹1,50,000 | ₹1,50,000 |
| Web app or portal (two roles, one integration) | 4 | ₹4,00,000 | ₹4,00,000 |
| Internal tool | 2 | ₹2,00,000 | ₹2,00,000 |
| Mobile app first version | 4 | ₹4,00,000 | ₹4,00,000 |
| Focused CRM | 2 | ₹2,00,000 | ₹2,00,000 |
| CRM with WhatsApp API inbox | 5 | ₹5,00,000 | ₹5,00,000 |
| ERP foundation plus first module | 2 + 2 | ₹4,00,000 | ₹4,00,000 |
| ERP further module | 2 | ₹2,00,000 | ₹2,00,000 |
| ERP, four to six modules with migration | 12 (the cost guide's lower bound) | ₹12,00,000 | ₹12,00,000 |
| Workflow automation | 0.25 | ₹25,000 | ₹25,000 |
| Workflow with an AI step | 0.5 | ₹50,000 | ₹50,000 |
| WhatsApp chatbot | 0.5 | ₹50,000 | ₹50,000 |
| AI assistant on your data | 1.5 | ₹1,50,000 | ₹1,50,000 |
| Voice agent or AI receptionist | 2 | ₹2,00,000 | ₹2,00,000 |
| Proposals, quotations and invoices | 1 | ₹1,00,000 | ₹1,00,000 |
| Website care | about 3 hours a month plus monitoring tools | about ₹2,000 to 2,500 | ₹3,000 a month |
| Software and AI care | 1 developer-day a month | ₹5,000 | ₹5,000 a month |
| IT support, 10 users | 15 to 25 hours of a support engineer a month (assumption: ₹25,000 to 35,000 salary, doubled) | about ₹8,000 | ₹8,000 a month |

The ERP and AI rows match the effort bands in our published guides (`custom-software-development-cost-india`: ERP 12 to 24 person-months; `ai-automation-cost-india`: rules-based workflow 0.25 to 0.5, AI step 0.5 to 1, assistant 1.5 to 3).

### 2.2 Positioning: where each price sits (credible, not the cheapest)

| Service | Kerala and India | UAE | Qatar | Saudi Arabia |
|---|---|---|---|---|
| Business website | Upper middle. Entry sellers print ₹14,000 to 25,000 (Adexorb "from ₹15,000", Ayyans INR 15,000, NetKochi ₹15,000 to 25,000, Nikhil Soman ₹14,000); mid firms ₹25,000 to 2 lakh (Softverses, Jiobix, WebDev24x7); SpiderWorks' Bangalore pages ₹1 to 3 lakh for a template build and ₹4 to 8 lakh custom | Middle. Entry AED 999 to 3,500 (thewebmakers, RFZ, Chulbul, Element8's basic, Codingclave, webdesigningdubai.ae); Digital Gravity "from around AED 8,000"; dubaiwebsitedesign.ae tiers AED 5,000, 15,000 and 50,000 | Upper. Design Knob from QAR 999; Expert Website Design Qatar QAR 5,000, premium QAR 8,000 | Middle. Attari packages SAR 450 to 1,400 a year; Apptunix's guide SAR 30,000 and up |
| E-commerce | Middle (Oriben ₹50,000 to 4 lakh) | Middle (dubaiwebsitedevelopment.com AED 2,499 to 9,999; cloud6 AED 10,000 to 50,000; Digital Gravity's Shopify guide AED 18,000 to 35,000 for a customised theme) | Upper (Design Knob QAR 2,500 to 10,000+; Odysense QAR 8,000 to 10,000) | Low against the big firms (Apptunix SAR 80,000 to 160,000) |
| Web app, portal, internal tool | Middle (our guide's lean band ₹2 to 16 lakh; CloudHouse ERP from ₹2.5 lakh) | Low middle (Codingclave, an Indian firm selling remotely: internal tool AED 20,000 to 40,000, portal AED 25,000 to 70,000) | Low (Apptunix custom software QAR 73,000 and up) | Low (TechGropse SAR 75,000 to 450,000+) |
| Mobile app | Middle (CloudHouse simple app ₹2.5 to 8 lakh) | Low middle (Codingclave MVP AED 12,000 to 25,000, standard AED 25,000 to 50,000; Apptunix AED 73,400 to 440,400) | At the floor (Apptunix QAR 20,000 to 30,000) | No published comparable read |
| Custom CRM | Low middle (Sabka Saathi ₹30,000 to 60,000; CloudHouse and Codingclave ₹3 lakh and up) | Low: below Codingclave's AED 15,000 floor | Low (Vedmint packages from QAR 38,298) | No published comparable read |
| Custom ERP | Middle (CloudHouse from ₹2.5 lakh; EdgeSys ₹50,000 to 10 lakh; KSoft ₹8 to 20 lakh) | Low middle (Codingclave custom ERP AED 20,000 to 120,000; Transines' Odoo set-ups from AED 15,000 plus licences) | Low | Low |
| AI automations | Middle (published floors ₹20,000 a workflow; voice agents ₹2 lakh and up) | Middle for chatbots (Codingclave AED 4,000 to 40,000) | No comparable read | No comparable read |
| Care and IT support | Middle for website care (median cheapest plan ₹3,500 a month in our 14-seller survey); IT support well above hardware AMCs because it covers people and cloud accounts | Middle | Middle | Middle |

**The one deliberate low point** is Gulf software (CRM, portal, ERP), priced on Calicut cost: below Codingclave's published Dubai floors (CRM AED 15,000, portal AED 25,000, ERP module AED 35,000) and far below Dubai firms. That is the strategy the founder set ("tackle odoo developers, by custom built, because we can compare them"): the low build price is what makes the three-year comparison win at 25 users. Credibility comes from the proof on the page (Xale, ReelsBuddy's ERP, ZAJEL's portal design), code and data ownership, and a written scope beside every price. **Review trigger:** if we win more than 6 of the first 10 Gulf software proposals at or near the floor, or no Gulf buyer questions the price in 10 enquiries, raise the Gulf software floors by 20 to 30% (CRM AED 12,000 to 13,000; portal and first ERP module AED 25,000).

---

## 3. The price list, service by service

Every row below says what the "from" price buys, what costs extra, the timeline, and the evidence. Every "from" price must be a scope we would actually sell at that price; quotes for anything bigger come in writing after a call, as the site already promises ("You get a written quote before anything starts").

### 3.1 Business website (5 to 15 pages)

| | India | UAE | Qatar | Saudi Arabia |
|---|---|---|---|---|
| Custom-designed site, up to 8 pages | from ₹60,000 | from AED 8,000 | from QAR 8,000 | from SAR 8,000 |
| Each extra page | from ₹5,000 | from AED 500 | from QAR 500 | from SAR 500 |
| So 15 pages | from ₹95,000 | from AED 11,500 | from QAR 11,500 | from SAR 11,500 |
| Custom Next.js build with a headless CMS, up to 15 pages | from ₹2,00,000 | from AED 15,000 | from QAR 15,000 | from SAR 15,000 |

- **Includes:** a short discovery and sitemap; custom design for phone and desktop (no bought theme left as it came); a CMS your team can edit; enquiry forms to email, WhatsApp or your CRM; SEO foundations (titles, structured data, sitemap, redirects from the old site); speed checks against Core Web Vitals; Google Analytics 4 and Search Console set up in your name; launch and a handover call. Rounds of changes are agreed in writing before we start (house rule: terms the founder hasn't set are never invented).
- **Costs extra:** copywriting beyond editing your text; photography and video; a second language (Malayalam or Arabic; Arabic only once a native reviewer is in place, D21); hosting and the domain (billed by the provider, in your name); online payments and bookings.
- **Gulf scope adds:** reviews on video calls in UAE hours and invoices in your currency.
- **Timeline:** 4 to 8 weeks from signed scope (the web page's FAQ); Next.js builds 8 to 14 weeks (`website-development-cost-kerala`).
- **Evidence:** section 2.2. Kerala cost guides ranking on Bing (8 Oct) quote anything from ₹4,000 to ₹2.5 lakh and more.

### 3.2 E-commerce store (Shopify and custom)

| | India | UAE | Qatar | Saudi Arabia |
|---|---|---|---|---|
| Shopify store | from ₹1,20,000 | from AED 12,000 | from QAR 12,000 | from SAR 12,000 |
| Custom store (WooCommerce or headless) | from ₹1,50,000 | from AED 15,000 | from QAR 15,000 | from SAR 15,000 |

- **Includes:** a custom or carefully customised theme; collections, filters and product pages; up to 50 products set up from your sheet (assumption: a clean sheet and photos supplied); payment gateway and cash on delivery in India (Razorpay, PayU or Cashfree), your gateway and instalment apps where offered in the Gulf; shipping and tax settings; GA4 and Meta pixel with Conversions API; training for your team.
- **Costs extra:** the Shopify plan and apps (Shopify India lists ₹1,499 to 22,680 a month billed yearly, as our post cites; Digital Gravity's guide gives AED 88 to 1,098 a month for the UAE plans, 10 Jun 2026), gateway fees, product photography, an Arabic storefront (D16, D21), ERP or marketplace integrations.
- **Timeline:** Shopify 6 to 10 weeks (the e-commerce page's FAQ); custom 8 to 12 weeks (`website-development-cost-kerala`).
- **Evidence:** India: Oriben ₹50,000 to 4 lakh (8 Oct). UAE: dubaiwebsitedevelopment.com AED 2,499, 5,999 and 9,999 tiers; cloud6 AED 10,000 to 50,000; Yalla Web Design AED 25,000 to 180,000 (all 8 Oct); Digital Gravity's Shopify guide (10 Jun 2026, read 9 Oct): customised theme AED 18,000 to 35,000, mid-market AED 55,000 to 110,000, bespoke AED 120,000 to 220,000+, agency rates AED 150 to 300+ an hour. Qatar: Design Knob QAR 2,500 to 10,000+, Odysense QAR 8,000 to 10,000 with a year's hosting (8 Oct). Saudi Arabia: Apptunix SAR 80,000 to 160,000 (10 Mar 2026, read 9 Oct).

### 3.3 Custom web app or customer portal (and the small internal tool)

| | India | UAE | Qatar | Saudi Arabia |
|---|---|---|---|---|
| Web app or customer portal | from ₹4,00,000 | from AED 20,000 | from QAR 20,000 | from SAR 20,000 |
| Small internal tool | from ₹2,00,000 | from AED 10,000 | from QAR 10,000 | from SAR 10,000 |

- **Portal includes:** two user roles (for example customers and your staff); secure login; forms, uploads and status tracking; an admin dashboard; email or WhatsApp notifications; one integration (a payment gateway or your existing CRM); hosting set up in your company's cloud account; source code and data owned by you (the software page's promise).
- **Internal tool includes:** one team, two or three roles, the screens and reports that replace one spreadsheet (bookings, approvals or job tracking), as our cost guide defines the "small internal tool".
- **Costs extra:** more roles or integrations; a phone app; data migration from old systems; Arabic interfaces (D16, D21); e-invoicing connections (UAE through an Accredited Service Provider, Saudi Arabia through a ZATCA-compliant solution; we connect, we are not a provider).
- **Timeline:** portal about 12 weeks ("3 months and more" in `website-development-cost-kerala`; "3 to 4 months" for 4 to 8 person-months in the software cost guide); internal tool 6 to 10 weeks.
- **Evidence:** our guide's lean band (₹2 to 8 lakh tool; ₹4 to 16 lakh CRM or portal); Codingclave's Dubai guide (28 Sep 2026, read 9 Oct): internal tool AED 20,000 to 40,000 (6 to 8 weeks), portal AED 25,000 to 70,000 (6 to 12 weeks), SaaS MVP AED 40,000 to 120,000; it lists Arabic right-to-left, PDPL, VAT and e-invoicing readiness among the price drivers. Qatar: Apptunix QAR 73,000 to over 730,000. Saudi Arabia: TechGropse SAR 75,000 to 450,000+ (both 8 Oct).

### 3.4 Mobile app (Android and iOS)

| | India | UAE | Qatar | Saudi Arabia |
|---|---|---|---|---|
| First version: one app on Android and iOS plus an admin dashboard | from ₹4,00,000 | from AED 20,000 | from QAR 20,000 | from SAR 20,000 |

- **Includes:** one codebase in Flutter or React Native (the app page names both); the core flows agreed in the scope; login and push notifications; an admin dashboard; testing on real devices; store submission under your company's App Store and Play Store accounts; source code and accounts in your name (the app page's FAQ).
- **Costs extra:** a second app (for example a driver or vendor app), payments, maps and background location, offline sync, Arabic, the store fees ($99 a year for Apple, $25 once for Google: our assumption from the stores' long-standing fees, not re-read today).
- **Timeline:** 10 to 16 weeks from signed scope to store launch (the app page's FAQ).
- **Proof to cite beside the price** (founder, 8 Oct): ReelsBuddy, a Marketlube company, runs on a web app with a private mobile app for its team (sales, projects, file sharing and management, HR, accounts and auditing modules; no screenshots, no store links); Xale's mobile app (Xale is built by the team behind Marketlube; xale.in, read 9 Oct, says "The Xale Android app syncs each call from the counsellor's own phone to the right lead").
- **Evidence:** CloudHouse's Kerala guide (updated 13 Sep 2026, read 9 Oct): simple app ₹2.5 to 8 lakh, mid ₹8 to 25 lakh, complex ₹25 to 75 lakh, maintenance 15 to 20% a year. Codingclave's Dubai page (undated, read 9 Oct): MVP AED 12,000 to 25,000 (4 to 8 weeks), standard AED 25,000 to 50,000 (8 to 12 weeks), complex AED 50,000 to 150,000+. Apptunix: AED 73,400 to 440,400 (UAE), QAR 20,000 to 30,000 (Qatar), both 8 Oct.

### 3.5 Custom CRM

| | India | UAE | Qatar | Saudi Arabia |
|---|---|---|---|---|
| Focused lead CRM | from ₹2,00,000 | from AED 10,000 | from QAR 10,000 | from SAR 10,000 |
| CRM with a WhatsApp API inbox and automations | from ₹5,00,000 | from AED 25,000 | from QAR 25,000 | from SAR 25,000 |

- **Focused CRM includes:** one pipeline with your stages; leads from Meta lead forms and your website, tagged by source; duplicate checks on phone numbers; assignment rules; follow-up reminders; role-based access for up to three roles; reports; an import from your sheets.
- **The larger CRM adds:** a shared WhatsApp inbox on the official WhatsApp Business API (messages billed by Meta at cost), templates and broadcasts, automations with a run log, and more roles and branches.
- **Costs extra:** a phone app, telephony and call recording, a customer portal, AI features (section 3.7), Meta's message fees and the WhatsApp provider's fee.
- **Timeline:** 6 to 12 weeks for a first working version (the CRM page's FAQ); 10 to 16 weeks with the WhatsApp inbox (assumption, in line with Codingclave's published 12 to 16 weeks for a CRM with WhatsApp, automation and an app).
- **Consistency:** the CRM page prints "₹2–5 lakh" for a focused CRM and "₹5–12 lakh" for larger systems, and "AED 10,000 and AED 50,000" for GCC builds; these "from" prices are those floors. The WhatsApp CRM guide's "₹3–12 lakh" for a custom WhatsApp CRM is a market range and sits around our ₹5 lakh.
- **Evidence:** India: CloudHouse ₹3 to 8 lakh for a basic custom CRM in 8 to 12 weeks (4 Oct 2026) and Codingclave ₹3 to 7 lakh basic, ₹8 to 16 lakh with WhatsApp, automation and an app (9 Jun 2026), both as read on 8 Oct for push 22's implementation post; Sabka Saathi ₹30,000 to 60,000 (8 Oct). UAE: Codingclave sales CRM AED 15,000 to 90,000, 6 to 16 weeks (28 Sep 2026). Qatar: Vedmint packages QAR 38,298, 63,830 and 140,426 (8 Oct).

### 3.6 Custom ERP, module by module

| | India | UAE | Qatar | Saudi Arabia |
|---|---|---|---|---|
| First module with the foundation | from ₹4,00,000 | from AED 20,000 | from QAR 20,000 | from SAR 20,000 |
| Each further module | from ₹2,00,000 | from AED 10,000 | from QAR 10,000 | from SAR 10,000 |
| Four to six linked modules, with data migration | from ₹12,00,000 | from AED 60,000 | from QAR 60,000 | from SAR 60,000 |

- **The foundation** (always in the first phase): users, roles and permissions, branches, an audit log, a dashboard, notifications, backups, and hosting in your company's cloud account. That is why the first module costs more than the next ones.
- **The module menu** (each from the "further module" price; accounts and inventory usually cost more):
  - Sales and CRM: leads, pipeline, quotations.
  - Projects and tasks: from won deal to delivery.
  - HR: staff records, leave, attendance, payroll export, hiring.
  - Accounts: daybook, ledger, receivables and reminders, branch-wise profit and loss, assets, capital and liabilities, budget planner, commission. (These are the module names of our own accounting software, which stays confidential and is never shown; founder, 8 Oct. On the site, describe the modules only: no screenshots, no subdomain, no product name while G26c is open.)
  - File sharing and document management.
  - Proposals, quotations and automatic invoices (section 3.7).
  - Inventory and purchase.
- **Why phases:** the first module goes live and earns its keep before the next is built. ReelsBuddy, a Marketlube company, runs its sales, projects, file sharing, HR, and accounts and auditing on one ERP we built (founder, 8 Oct; the software page already says "leads, production board, accounts, hiring and reports").
- **Costs extra:** e-invoicing connections (India's IRP for turnover of ₹5 crore and above; the UAE's Accredited Service Providers from 2027; ZATCA in Saudi Arabia), data migration beyond one source, phone apps, AI features.
- **Timeline:** first module 8 to 12 weeks; each further module 4 to 8 weeks; four to six modules 5 to 8 months in phases (the software cost guide).
- **Evidence:** Kerala: CloudHouse "starts at ₹2.5 lakh" and "8 weeks", ranges ₹3 to 25 lakh; KSoft ₹8 to 14 lakh and ₹15 to 20 lakh; EdgeSys ₹50,000 to 2 lakh and ₹2 to 10 lakh (all 8 Oct). Odoo partners in India (Braincuber, 22 Jul 2026, read 9 Oct): implementation ₹1.5 to 4 lakh for a near-standard go-live, ₹4 to 15 lakh for 10 to 30 users, ₹15 to 40 lakh+ for complex rollouts, support 15 to 20% of the implementation a year. UAE: Codingclave custom ERP AED 20,000 to 120,000 in 6 to 16 weeks, an ERP module AED 35,000 to 120,000 (Sep 2026); Transines, an Odoo partner with offices in Dubai and Kozhikode: "Starter setups ... from AED 15,000. Mid-tier implementations range from AED 35,000 to 80,000" (8 Oct), licences extra.

### 3.7 AI automations

| | India | UAE | Qatar | Saudi Arabia |
|---|---|---|---|---|
| Workflow automation (rules) | from ₹25,000 | from AED 1,500 | from QAR 1,500 | from SAR 1,500 |
| Workflow with an AI step | from ₹50,000 | from AED 2,500 | from QAR 2,500 | from SAR 2,500 |
| WhatsApp chatbot | from ₹50,000 | from AED 4,000 | from QAR 4,000 | from SAR 4,000 |
| AI assistant that answers from your data (WhatsApp or website) | from ₹1,50,000 | from AED 8,000 | from QAR 8,000 | from SAR 8,000 |
| AI voice agent or AI receptionist (calls) | from ₹2,00,000 | from AED 10,000 | from QAR 10,000 | from SAR 10,000 |
| Proposals, quotations and automatic invoices | from ₹1,00,000 | from AED 5,000 | from QAR 5,000 | from SAR 5,000 |

What each includes (the AI automation page's own rules apply to all: every run logged in plain English, a person approves anything AI writes for a customer, an AI that talks to customers says up front that it is an AI and hands over to a person when asked, accounts in the client's name):

- **Workflow automation:** one trigger and two or three actions with retries and a run log; for example enquiries from your forms or ads into your CRM with their source attached. 1 to 2 weeks.
- **Workflow with an AI step:** the above plus a model call that drafts, tags or summarises, a test set of 50 to 100 of your real cases, and an approval screen (the scope in `ai-automation-cost-india`). 2 to 4 weeks.
- **WhatsApp chatbot:** on the official WhatsApp Business API; menus, approved answers, opening hours and locations, opt-in, hand-over to a person, chats saved to your CRM. Meta's message fees and the provider's fee billed at cost. 2 to 3 weeks plus Meta's template approvals.
- **AI assistant on your data:** answers from your approved content and live records, limited to what each user may see, with escalation rules and a test set; on WhatsApp or your website. A chat-based AI receptionist sits here. 4 to 6 weeks.
- **AI voice agent or AI receptionist (calls):** one call flow (for example qualifying new leads or answering and booking inbound calls) in English or Malayalam; telephony through a provider; the transcript, note and next step written to your CRM; a 30-day pilot on real calls. Telephony and AI minutes billed at cost. Arabic voice only after a native reviewer has tested it (D21). 4 to 6 weeks, then the pilot.
- **Proposals, quotations and automatic invoices:** proposals and quotations drafted from your CRM data and templates, approved by a person, sent as PDFs; invoices raised automatically from won deals or finished jobs with your numbering and tax fields, plus payment reminders. Gulf e-invoicing goes through the client's accredited provider. 3 to 5 weeks.

**Proof to name beside these prices** (all founder-reported on 8 Oct unless a page already says otherwise): Xale's AI telecaller (xale.in, read 9 Oct: "Xale AI takes the call in Malayalam or English, writes the note and the callback, and hands the student to their own counsellor"; Xale is built by the team behind Marketlube and sold by Xale Private Limited); the AI receptionist built for Skymark Education; the proposal, quotation and automatic invoice maker built for ReelsBuddy.

**Evidence.** India (from our AI cost guide, read 4 Oct): Innovatrix's market ranges, single workflow ₹20,000 to 45,000, with an AI step ₹45,000 to 1.2 lakh, multi-system ₹1.2 to 3 lakh, production agent ₹3 to 10 lakh, retainers ₹20,000 to 1.5 lakh a month; Webeez (Kochi) workflows "usually start from ₹20,000"; Neogen Media (Kochi) a single bot ₹50,000 to 1.5 lakh; Matrics Consulting $499 to $999 an agent. Voice (read 9 Oct): Codingclave (3 May 2026) basic voice agent ₹2 to 4 lakh in 3 to 5 weeks, mid ₹4 to 8 lakh, enterprise ₹8 to 15 lakh, running ₹4 to 12 a minute on an Indian stack and ₹20 to 40 on a premium English stack; caller.digital (10 Jul 2026) per-minute bands ₹1.50 to 3.50 (budget), ₹4 to 7 (mid-market), ₹7 to 12 (enterprise), implementation from ₹2.75 lakh, telephony ₹0.45 to 0.75 a minute outbound to mobiles. UAE (read 9 Oct): Codingclave's WhatsApp chatbot guide (29 Sep 2026) AED 4,000 to 8,000 rule-based (1 to 2 weeks), AED 8,000 to 18,000 with AI answers (2 to 4 weeks), AED 18,000 to 40,000 with CRM or bookings (4 to 6 weeks), hosting AED 100 to 300 and model usage AED 100 to 500 a month; an AI receptionist guide for Dubai clinics and salons (sawankr.com, 3 Jul 2026, updated 14 Jul): software subscriptions AED 300 to 3,000 a month, ServeIQ AED 1,250 to 2,950 a month, a human receptionist AED 4,000 to 7,000 a month fully loaded.

### 3.8 Care plans: website maintenance, software and AI

| | India | UAE | Qatar | Saudi Arabia |
|---|---|---|---|---|
| Website care plan, billed yearly | from ₹3,000 a month (₹36,000 a year) | from AED 500 a month | from QAR 500 a month | from SAR 500 a month |
| Software and AI care plan | from ₹5,000 a month; typically 15 to 20% of the build a year | from AED 500 a month; same rule | from QAR 500 a month | from SAR 500 a month |

- **Website care includes:** updates (WordPress core, theme and plugins, or framework dependencies on a Next.js site), backups and a monthly restore check, uptime and SSL monitoring, security checks, up to one hour of small edits a month, a short monthly report. Hosting, the domain and paid plugin or app renewals are billed by the providers in your name.
- **Software and AI care includes:** security patches, dependency and API updates (WhatsApp templates, model versions), monitoring and run-log checks, backup checks, small fixes; new features are quoted as new work. The 15 to 20% rule matches the support assumption in our published Odoo and Zoho comparisons.
- **Sites or systems we didn't build** start with a paid check, quoted after a look.
- **Consistency:** `website-development-cost-kerala` gives ₹10,000 to 40,000 a year as the planning range for hosting, updates, backups and small edits; ₹36,000 a year sits inside it. Our 14-seller survey (`website-maintenance-cost-india`, read 7 Oct) found the cheapest monthly plans at ₹500 to 8,000, median ₹3,500.
- **Evidence, UAE:** Element8's guide (3 Jul 2026, read 9 Oct): basic care in the "low hundreds" of dirhams a month, business sites "high hundreds to ~2,000", stores "~2,000 to 6,000", enterprise "6,000+". Codingclave's UAE maintenance pages showed AED 500 to 1,500 a month for a basic package in search results (pages not opened).

### 3.9 IT support (managed IT, an IT AMC in Kerala's words)

| | India | UAE | Qatar | Saudi Arabia |
|---|---|---|---|---|
| Up to 10 users, remote first | from ₹8,000 a month | from AED 800 a month | from QAR 800 a month | from SAR 800 a month |
| Each extra user | ₹600 a month | AED 60 a month | QAR 60 a month | SAR 60 a month |

- **Includes:** a helpdesk in working hours (IST in India, UAE hours for the Gulf, as the IT support page promises for our Dubai client); Google Workspace or Microsoft 365 administration; email set-up and protection (SPF, DKIM, DMARC); device and office Wi-Fi troubleshooting, remotely first; backup and security checks; a monthly report. On-site visits in Calicut are agreed in the plan; in the Gulf, hands-on work goes through your local vendor, planned with you in advance (the page's own wording).
- **Costs extra:** licences and hardware, bought in your company's name; cabling and installations; out-of-hours cover.
- **Positioning:** Kerala hardware AMCs are a different, cheaper product (listings of ₹500 to 5,000 per computer a year in search results, not opened); ours covers people, accounts and security, not only machines.
- **Evidence, UAE:** Speedster IT (London address; on-site through Dubai partners), "from £25 per user / month" with a 24/7 helpdesk (read 9 Oct), about AED 121 per user at the FBIL cross rate (₹127.7414 per pound ÷ ₹26.3477 per dirham). Centerbay's Dubai plans (AED 499 a month for up to 5 devices remote; AED 1,499 for up to 15 devices with 2 on-site visits) appeared in search results, but its page returned HTTP 404 on 9 Oct: **not verified, do not cite.**

---

## 4. Three-year cost: a custom ERP or CRM against Odoo and Zoho licences

We are not Odoo or Zoho partners and never imply partnership, certification or reselling. Every vendor figure below is the vendor's own list price, dated; every custom figure is our planning assumption, stated so a reader can change it.

### 4.1 The licence prices used

| Product and plan | Price per user a month, billed yearly | Billed monthly | Source and read date |
|---|---|---|---|
| Odoo One App Free | ₹0, one app, unlimited users | | odoo.com/pricing (India view), 9 Oct 2026 |
| Odoo Standard (all apps, Odoo Online; no Studio, custom modules or external API) | ₹725 (₹580 in the first 12 months for initial users) | ₹950 | Same |
| Odoo Custom (Studio, agentic AI, multi-company, external API; Odoo Online, Odoo.sh or on-premise) | ₹1,350 (₹1,080 first-year discount) | ₹1,690 | Same; Odoo.sh hosting and custom-code maintenance not included, per the page |
| Odoo light user (self-service staff) | ₹195 | | Same; arranged through an Odoo advisor |
| Zoho CRM Standard, Professional, Enterprise, Ultimate | ₹800, ₹1,400, ₹2,400, ₹2,600; **AED 51, 84, 146, 190**; SAR the same numerals; USD 14, 23, 40, 52 | ₹1,300, ₹2,100, ₹3,000, ₹3,200; AED 73, 128, 183, 237 | zoho.com/crm/zohocrm-pricing.html and the price data that page loads (zohowebstatic.com crm-pricing-val.json), 9 Oct 2026 |
| Zoho One All-Employee (every employee on the payroll) | ₹1,250; **AED 135**; SAR 135; USD 37 | ₹2,500; AED 164 | zoho.com/one/pricing and its price data, 9 Oct 2026 |
| Zoho One Flexible (any number of users) | ₹3,500; **AED 329**; SAR 329; USD 90 | ₹4,000; AED 383 | Same |
| Zoho ERP Standard (minimum 5 users), Premium | ₹999 and ₹2,499 per user, plus ₹249 per self-service employee; prices exclude GST | ₹1,399 and ₹2,999, plus ₹299 | zoho.com/en-in/erp/pricing, 9 Oct 2026; no UAE page (zoho.com/ae/erp/pricing returned 404) |
| Zoho Books UAE and Saudi Arabia, per organisation | Standard 60, Professional 90, Premium 120, Elite 280, Ultimate 660 (AED or SAR, same numerals); extra users 8 | 69, 129, 159, 349, 799 | zoho.com/ae/books/pricing and zoho.com/sa/books/pricing, 9 Oct 2026; UAE e-invoicing transaction packs from AED 41 per 100 after the first 100 free |

Notes on the vendors' prices:
- **Odoo's Gulf prices could not be read.** Odoo prices by the visitor's country; from India the page shows rupees only (tested with country parameters too). A third-party tracker (oec.sh, "updated 8 Oct 2026") says UAE, Saudi and Qatar visitors are billed in US dollars, but its own pages disagree with each other (USD 16.90 and 32.00 on the UAE page; USD 8.95 and 13.60 for a "Middle East" tier on its overview). **Do not print any Odoo Gulf price until it is read on odoo.com from a Gulf connection** (Cowork with a UAE VPN, or a Gulf contact's screenshot, dated).
- **Odoo's Custom plan rose with Odoo 20** (announced at Odoo Experience, 24 Sep 2026: 20% on the Custom plan, Standard unchanged, per Odoo's blog as our ERP post cites and press coverage). The India page showed ₹1,350 on both 4 and 9 Oct, so the figure above is current; re-read before every print.
- **Odoo's page doesn't say whether prices include GST** (our ERP post says "check at checkout"); Zoho's say they exclude it. All figures here are before GST and VAT.
- **Zoho shows no QAR prices**; we assume Qatar visitors see the USD list (not verified from Qatar).

### 4.2 Assumptions (ours, the same ones our published comparisons use)

- **Users:** 10, 25 or 50 people who all work in the system daily; no separate light or self-service users (the published ERP post models those separately; Odoo light users at ₹195 or Zoho ERP employee seats at ₹249 would lower the packaged bills for large non-desk teams).
- **Licences:** list prices, yearly billing, 36 months, before GST. Odoo's first-year discount is left out (it would cut the three-year Odoo Standard bill from ₹13.05 to 12.18 lakh at 50 users, and Odoo Custom from ₹24.30 to 22.68 lakh).
- **Custom build:** a CRM at ₹5 lakh (pipeline, Meta and website leads, WhatsApp API inbox, automations, reports: our "from" price for that scope) and a four-module ERP at ₹12 lakh (sales and CRM, projects and tasks, HR, accounts: our "from" price for four to six modules). The same build is used at every team size, which flatters custom at 50 users a little (bigger teams usually want more).
- **Custom running costs:** hosting and third-party services ₹5,000 a month at 10 users, ₹8,000 at 25 and ₹11,000 at 50 (inside the ₹5,000 to 15,000 range our posts use; ₹11,000 is close to the two-server DigitalOcean set-up our cost guide prices at about $114 a month); support and changes at 15% (low) or 20% (high) of the build a year for three years.
- **Packaged implementation:** for Odoo, Braincuber's published Indian ranges (₹1.5 to 4 lakh at 10 users; ₹4 to 15 lakh at 25 and, our assumption, at 50) with support at 15 to 20% of the implementation a year; for Zoho CRM, the set-up and support ranges in our published Zoho comparison (₹0.5 to 3 lakh and ₹0.5 to 2 lakh at 10 users; ₹1 to 4 lakh and ₹1 to 3 lakh at 25; our extrapolation ₹1.5 to 5 lakh and ₹1.5 to 4 lakh at 50). Messaging, telephony and model usage are the same on both sides and left out.

The formula: **custom over three years = build + (3 × support rate × build) + (36 × monthly hosting)**. Packaged = (users × price × 36) + implementation + support.

### 4.3 CRM, in rupees

| 3 years, before GST | 10 users | 25 users | 50 users |
|---|---|---|---|
| Odoo One App Free (CRM only) | ₹0 licences | ₹0 | ₹0 |
| Zoho CRM Standard (₹800 × users × 36) | ₹2.88 lakh | ₹7.20 lakh | ₹14.40 lakh |
| Zoho CRM Professional (₹1,400 × users × 36) | ₹5.04 lakh | ₹12.60 lakh | ₹25.20 lakh |
| Zoho CRM Enterprise (₹2,400 × users × 36) | ₹8.64 lakh | ₹21.60 lakh | ₹43.20 lakh |
| Zoho CRM Professional, all-in (licences + set-up + support) | ₹6.04 to 10.04 lakh | ₹14.60 to 19.60 lakh | ₹28.20 to 34.20 lakh |
| **Custom CRM, ₹5 lakh build** | ₹9.05 to 9.80 lakh | ₹10.13 to 10.88 lakh | ₹11.21 to 11.96 lakh |
| Custom focused CRM, ₹2 lakh build (small teams) | ₹4.70 to 5.00 lakh | ₹5.78 to 6.08 lakh | ₹6.86 to 7.16 lakh |

Worked example, 25 users, ₹5 lakh build: support 3 × 15% × ₹5 lakh = ₹2.25 lakh (₹3.00 lakh at 20%); hosting 36 × ₹8,000 = ₹2.88 lakh; total ₹5 + 2.25 + 2.88 = ₹10.13 lakh (₹10.88 lakh at 20%). Zoho CRM Professional: 25 × ₹1,400 × 36 = ₹12.60 lakh, plus set-up ₹1 to 4 lakh and support ₹1 to 3 lakh = ₹14.60 to 19.60 lakh.

Verdict: **10 users, Zoho is cheaper or level** (and Odoo's free CRM is cheapest of all); **25 users, custom saves about ₹4 to 9 lakh** against Zoho Professional all-in; **50 users, about ₹16 to 23 lakh**. Against Zoho CRM Standard (₹800) the custom CRM only wins on licences alone from about 50 users (₹14.40 lakh against ₹11.21 to 11.96 lakh).

### 4.4 ERP, in rupees

| 3 years, before GST | 10 users | 25 users | 50 users |
|---|---|---|---|
| Odoo Standard licences (₹725 × users × 36) | ₹2.61 lakh | ₹6.53 lakh | ₹13.05 lakh |
| Odoo Custom licences (₹1,350 × users × 36) | ₹4.86 lakh | ₹12.15 lakh | ₹24.30 lakh |
| Zoho ERP Standard licences (₹999 × users × 36) | ₹3.60 lakh | ₹8.99 lakh | ₹17.98 lakh |
| Zoho ERP Premium licences (₹2,499) | ₹9.00 lakh | ₹22.49 lakh | ₹44.98 lakh |
| Zoho One All-Employee (₹1,250 × employees × 36) | ₹4.50 lakh | ₹11.25 lakh | ₹22.50 lakh |
| Zoho One Flexible (₹3,500) | ₹12.60 lakh | ₹31.50 lakh | ₹63.00 lakh |
| Odoo Standard all-in (licences + implementation + support) | ₹4.79 to 9.01 lakh | ₹12.32 to 30.52 lakh | ₹18.85 to 37.05 lakh |
| Odoo Custom all-in (before Odoo.sh and custom-module work) | ₹7.04 to 11.26 lakh | ₹17.95 to 36.15 lakh | ₹30.10 to 48.30 lakh |
| **Custom ERP, ₹12 lakh build** | ₹19.20 to 21.00 lakh | ₹20.28 to 22.08 lakh | ₹21.36 to 23.16 lakh |

Worked example, 50 users: custom support 3 × 15% × ₹12 lakh = ₹5.40 lakh (₹7.20 lakh at 20%), hosting 36 × ₹11,000 = ₹3.96 lakh, total ₹12 + 5.40 + 3.96 = ₹21.36 lakh (₹23.16 lakh). Odoo Custom: 50 × ₹1,350 × 36 = ₹24.30 lakh, plus implementation ₹4 to 15 lakh, plus support 3 × 15% × ₹4 lakh = ₹1.80 lakh up to 3 × 20% × ₹15 lakh = ₹9 lakh, so ₹30.10 to 48.30 lakh.

Verdict: **10 users, packaged wins clearly** (our published ERP post says the same: "At 15 daily users, Odoo is very hard to beat on cost"). **25 users, it depends:** Odoo Standard (where it fits without custom modules), Zoho ERP Standard (₹8.99 lakh) and Zoho One All-Employee (₹11.25 lakh) are cheaper on licences; against Odoo Custom (₹17.95 to 36.15 lakh all-in), Zoho ERP Premium (₹22.49 lakh) or Zoho One Flexible (₹31.50 lakh), a ₹12 lakh custom ERP (₹20.28 to 22.08 lakh) costs about the same or less. **50 users, custom costs less than Odoo Custom (by about ₹7 to 27 lakh), Zoho ERP Premium (₹44.98 lakh) and Zoho One Flexible (₹63 lakh); about the same as Zoho One All-Employee's licences alone (₹22.50 lakh, before any set-up); more than Odoo Standard's and Zoho ERP Standard's licences alone (₹13.05 and ₹17.98 lakh)**, and it sits in the lower half of Odoo Standard's all-in range (₹18.85 to 37.05 lakh).

**Year four onwards** (yearly run rate, before GST): a custom ERP costs ₹2.40 to 3.00 lakh at 10 users and ₹3.12 to 3.72 lakh at 50 (hosting plus support); Odoo Standard licences alone are ₹0.87 lakh at 10 users and ₹4.35 lakh at 50, Odoo Custom ₹1.62 and ₹8.10 lakh, Zoho One All-Employee ₹1.50 and ₹7.50 lakh. Per-user bills grow with every hire and the custom bill barely moves, but at 10 users Odoo's plans, Zoho ERP Standard (₹1.20 lakh a year) and Zoho One All-Employee stay cheaper than the custom ERP's running cost, so a small team on those plans never earns the build back on cost (Zoho ERP Premium, ₹3.00 lakh a year, is about level; Zoho One Flexible, ₹4.20 lakh, costs more).

### 4.5 The break-even build: the most a custom build can cost and still match the licences

Build = (licences − hosting) ÷ 1.45 to 1.6 (support at 15 to 20% a year for three years). Licences only, no implementation fees (adding them raises every figure).

| Custom breaks even against | 10 users | 25 users | 50 users |
|---|---|---|---|
| Odoo Standard | ₹0.51 to 0.56 lakh | ₹2.28 to 2.51 lakh | ₹5.68 to 6.27 lakh |
| Odoo Custom | ₹1.91 to 2.11 lakh | ₹5.79 to 6.39 lakh | ₹12.71 to 14.03 lakh |
| Zoho CRM Professional | ₹2.02 to 2.23 lakh | ₹6.08 to 6.70 lakh | ₹13.28 to 14.65 lakh |
| Zoho CRM Enterprise | ₹4.28 to 4.72 lakh | ₹11.70 to 12.91 lakh | ₹24.52 to 27.06 lakh |
| Zoho ERP Standard | ₹1.12 to 1.24 lakh | ₹3.82 to 4.21 lakh | ₹8.76 to 9.67 lakh |
| Zoho One All-Employee | ₹1.69 to 1.86 lakh | ₹5.23 to 5.77 lakh | ₹11.59 to 12.79 lakh |
| Zoho One Flexible | ₹6.75 to 7.45 lakh | ₹17.89 to 19.74 lakh | ₹36.90 to 40.72 lakh |

Read with our prices: a ₹5 lakh CRM pays back against Zoho CRM Professional from about 25 users; a ₹12 lakh ERP pays back against Odoo Custom (break-even ₹12.71 to 14.03 lakh) and roughly matches Zoho One All-Employee (₹11.59 to 12.79 lakh) at about 50 users on licences alone, and earlier once their implementation fees are added. Against Odoo Standard a ₹12 lakh ERP does not pay back within three years even at 50 users (break-even ₹5.68 to 6.27 lakh); there the case for custom is fit, not cost.

### 4.6 The UAE, in dirhams

| 3 years, before VAT | 10 users | 25 users | 50 users |
|---|---|---|---|
| Zoho CRM Standard (AED 51 × users × 36) | AED 18,360 | AED 45,900 | AED 91,800 |
| Zoho CRM Professional (AED 84) | AED 30,240 | AED 75,600 | AED 151,200 |
| Zoho CRM Enterprise (AED 146) | AED 52,560 | AED 131,400 | AED 262,800 |
| **Custom CRM, AED 25,000 build** (hosting AED 200, 300 and 400 a month; support 15 to 20%) | AED 43,450 to 47,200 | AED 47,050 to 50,800 | AED 50,650 to 54,400 |
| Zoho One All-Employee (AED 135) | AED 48,600 | AED 121,500 | AED 243,000 |
| Zoho One Flexible (AED 329) | AED 118,440 | AED 296,100 | AED 592,200 |
| **Custom ERP, AED 60,000 build** | AED 94,200 to 103,200 | AED 97,800 to 106,800 | AED 101,400 to 110,400 |
| Odoo Standard and Custom | Not printed: Odoo's UAE price list could not be read from India (section 4.1) | | |

Break-even builds against Zoho CRM Professional: AED 14,400 to 15,890 at 10 users, AED 40,500 to 44,690 at 25, AED 85,500 to 94,345 at 50. Against Zoho One All-Employee: AED 25,875 to 28,552, AED 69,188 to 76,345, AED 142,875 to 157,655.

Verdict: **at 10 users Zoho is cheaper; at 25 users a custom CRM saves about AED 25,000 to 28,500 against Zoho CRM Professional licences and a custom ERP saves about AED 15,000 to 24,000 against Zoho One All-Employee; at 50 users the savings are about AED 97,000 to 100,500 for the CRM and AED 133,000 to 142,000 for the ERP**, before any Zoho partner's set-up fee. The dirham case is stronger than the rupee case because Zoho's AED list prices are 1.6 to 2.9 times its rupee prices (AED 84, about ₹2,213, against ₹1,400 for CRM Professional; AED 135, about ₹3,557, against ₹1,250 for Zoho One All-Employee) while our Gulf builds are 1.3 times our rupee builds. Transines' published Odoo set-ups (from AED 15,000; AED 35,000 to 80,000 mid-tier) show that the packaged route in Dubai also carries a five-figure set-up. UAE e-invoicing from 2027 adds a cost on both sides: Zoho Books sells transaction packs (from AED 41 per 100); a custom ERP connects to the client's Accredited Service Provider, whose fee is separate.

Qatar and Saudi Arabia: Zoho's SAR prices use the same numerals as AED (so the SAR table equals the AED table); Qatar has no QAR price list (assumed USD: CRM Professional USD 23, about QAR 84). Use the AED table with "SAR" for Saudi pages (hosting inside the Kingdom, if a client's data rules require it, may cost more than the AED 200 to 400 assumed), and do not publish a Qatar comparison until Zoho's Qatar view is read.

### 4.7 How the comparison must be worded on the site

- Date every vendor price ("Odoo's India price list, read 9 October 2026") and link the vendor's page; re-read before each print.
- Say plainly where the packaged product wins: at 10 users, and Odoo's free one-app plan for a CRM alone.
- No claims about Odoo's or Zoho's quality, support or AI we cannot source. Both now ship AI (Zoho CRM's Standard plan lists AI agents; Odoo's Custom plan lists agentic AI, with credits bought separately, per their pricing pages read 9 Oct); the custom case is fit (your stages, Malayalam voice, your approval rules), ownership of code and data, and per-user fees that stop growing.
- Never "Odoo partner", "Zoho partner", "certified" or "implementation partner" in any title, heading or sentence about us.

---

## 5. Consistency with what the site already prints (D36, D37)

Checked in `src/` (services.ts, company.ts, locations.ts, city-pages.ts, industries) and the posts, 9 Oct 2026. Nothing below changes.

| Where | What it prints today | This price list | Edit? |
|---|---|---|---|
| Home FAQ (`company.ts`) | "business websites from ₹60,000 (AED 8,000 in the GCC)" | Website from ₹60,000 / AED 8,000 | No |
| `/services/web-development` FAQ, `/web-design-company-calicut` | "₹60,000–₹2 lakh"; "Custom Next.js builds ... ₹2–6 lakh"; Gulf "AED 8,000 and AED 30,000"; 4 to 8 weeks | Floors ₹60,000, ₹2 lakh, AED 8,000; Next.js AED 15,000 sits inside AED 8,000 to 30,000 | No |
| Dubai page (`locations.ts`) | "websites typically AED 8,000–30,000" | AED 8,000 | No |
| `/services/ecommerce-development` FAQ | Shopify "₹1.2–3 lakh", WooCommerce "₹1.5–4 lakh"; "GCC stores with Arabic storefronts ... AED 12,000 and AED 40,000"; 6 to 10 weeks | Floors ₹1.2 lakh, ₹1.5 lakh, AED 12,000 | Wording only: drop "with Arabic storefronts" if D16 goes "English today" |
| `/services/crm-development` FAQ | "₹2–5 lakh" focused, "₹5–12 lakh" larger; "AED 10,000 and AED 50,000"; 6 to 12 weeks | Floors ₹2 lakh, ₹5 lakh, AED 10,000; AED 25,000 inside the range | No |
| `/services/app-development` FAQ (held out of Google) | "₹4–12 lakh"; "AED 20,000 and AED 60,000"; 10 to 16 weeks | Floors ₹4 lakh, AED 20,000 | No |
| `/services/ui-ux-design` FAQ | Audit "₹40,000–₹1 lakh", design "₹1.5–6 lakh", Gulf "AED 7,000 and AED 30,000" | Out of scope; unchanged | No |
| Hotel industry FAQ | Resort sites "₹80,000 and ₹3 lakh", GCC "AED 10,000 and AED 30,000" | Above our floors (booking engines add scope) | No |
| `website-development-cost-kerala` | Portal or web app "₹4 lakh and above, 3 months and more"; maintenance planning range ₹10,000 to 40,000 a year | Portal from ₹4 lakh; website care ₹36,000 a year | No |
| `custom-software-development-cost-india` | Lean bands: tool ₹2 to 8 lakh, CRM or portal ₹4 to 16 lakh, ERP ₹12 to 48 lakh | Our floors are those bands' floors | Disclosure lines 16 and 86 ("We don't publish prices for software builds"; "We don't publish what our builds cost") must change |
| `ai-automation-cost-india` | "We don't publish fees for automation builds"; lean bands | Our floors equal the lean bands' floors | Disclosure line 16 must change |
| `website-maintenance-cost-india` | "We don't publish our own maintenance fees" | ₹3,000 a month | Disclosure line 16 must change |
| `custom-erp-vs-odoo-zoho`, `zoho-crm-vs-custom-crm` | Same planning assumptions (hosting ₹5,000 to 15,000 a month; support 15 to 20%); "Hardly any serious custom ERP comes in under ₹3 lakh" | Same assumptions; our first ERP phase from ₹4 lakh | No |
| `whatsapp-crm-guide` | Custom WhatsApp CRM "₹3–12 lakh" (market range) | ₹5 lakh sits inside | No |
| `services.ts` header comment | "AI video, portals, AI automation and IT support carry no prices (quoted per brief)" | Portals, AI automation and IT support now priced | Comment update |
| TASKS D36 | Printed starting points "stay as published" | All kept | Record as settled |
| TASKS D37 | No new price bands (video, logo, social, SEO, websites) | Websites settled by keeping the printed bands; video, logo, social and SEO untouched | Narrow D37 to the non-IT services |

---

## 6. When the prices go live: the edits (for the build stage; not done here)

1. **One source of truth.** Extend `ServicePricing` in `src/content/types.ts` to tiers with `from: { inr, aed, qar, sar }`, a `scope` line, `timeline` and `source: "Marketlube IT price list, 9 Oct 2026 (pricing delegated by the founder, 8 Oct 2026)"`; add `qar()` and `sar()` beside `inr()` and `aed()` in `src/lib/price.ts` ("QAR 8,000", "SAR 8,000", Western grouping); build every price sentence, FAQ answer, `llms.txt` line and JSON-LD Offer from it, as the SaaS pack already does.
2. **JSON-LD.** One `Offer` per market with `priceSpecification: { "@type": "PriceSpecification", "minPrice": 60000, "priceCurrency": "INR" }` and `areaServed` (India, United Arab Emirates, Qatar, Saudi Arabia). Gulf offers only on pages that are indexable today (Dubai, GCC hub); Qatar and Riyadh pages stay held out until their own proof gates open.
3. **Posts' disclosure lines** (three posts above): replace "we don't publish ..." with the price and a link to the service page, add `updated` and a changelog line (house rule for changed posts).
4. **Push 24a's two cost FAQs** (SpiderWorks plan §2.4, lines 228 and 229, written under D37's "no new figure of ours"): keep the market ranges and add our own line, for example "Our builds start from ₹4 lakh for a portal and ₹2 lakh for a focused CRM."
5. **Tax lines beside prices:** India "plus 18% GST"; UAE "excl. UAE VAT where applicable" (D38; a VAT-registered UAE client accounts for 5% VAT under the reverse charge, per our outsourcing post); Qatar none (no VAT in force, General Tax Authority, read 8 Oct by the GCC study); Saudi Arabia: VAT 15% (not re-checked) and withholding tax on payments to non-residents, 5% on technical and consulting services per Wafeq and Qoyod guides (not read on ZATCA), so Saudi quotes must say who bears it.
6. **TASKS:** a decision row recording this price list and its review date (9 Jan 2027, or earlier on the review triggers in section 2.2); D37 narrowed; G26 note that location pages now have local prices.

---

## 7. Copy drafts (plain English; for the build stage to adapt)

- Web page FAQ, answer start: "A custom-designed business website starts from ₹60,000 for up to 8 pages, and each extra page from ₹5,000. In the UAE, Qatar and Saudi Arabia it starts from AED 8,000, QAR 8,000 or SAR 8,000. Most sites launch 4 to 8 weeks after the scope is signed."
- CRM FAQ, a new last sentence: "A CRM with a WhatsApp inbox and automations starts from ₹5 lakh (AED 25,000 in the GCC)."
- Software page FAQ: "A customer portal or web app starts from ₹4 lakh (AED 20,000 in the GCC), and a small internal tool from ₹2 lakh. An ERP is built a module at a time: the first module, with the roles, branches and audit log everything else needs, from ₹4 lakh; each further module from ₹2 lakh."
- AI automation FAQ: "A logged workflow starts from ₹25,000, a WhatsApp chatbot from ₹50,000, an assistant that answers from your own data from ₹1.5 lakh and an AI voice agent from ₹2 lakh. Messages, call minutes and model usage are billed at cost, in your accounts."
- IT support FAQ: "Plans start from ₹8,000 a month for up to 10 users (AED 800 in the UAE), plus ₹600 a month for each extra user."
- Comparison sentence (ERP pages): "At 10 users, Odoo or Zoho usually costs less. At 50 users, a ₹12 lakh custom ERP costs ₹21 to 23 lakh over three years, against ₹24.3 lakh for Odoo Custom licences alone (Odoo's India price list, read 9 October 2026)."

---

## 8. What I could not verify, and every assumption

**Not verified:**
- Odoo's prices for the UAE, Qatar and Saudi Arabia (geo-priced; only the India view loads from here; the third-party tracker contradicts itself).
- Zoho's Qatar prices (no QAR list; USD assumed).
- Centerbay's Dubai IT support plans (page 404); Codingclave's UAE maintenance pages and the Kerala hardware AMC rates (search results only).
- Saudi withholding tax rate and the India and Saudi tax treaty (secondary sources); Saudi VAT not re-checked.
- The Saudi web price band "SAR 5,000 to 15,000 for small businesses" (search summary only, not used in the tables).
- Apple's and Google's developer account fees (long-standing figures, not re-read).
- The CloudHouse and Codingclave CRM figures and the Zoho partner fees come from push 22's research (read 8 Oct), not re-read today.
- Competitors' own claims (their prices, "from" figures) are quoted as they publish them; none was checked against a real quote.

**Assumptions (ours):**
- Effort per "from" scope (section 2.1) and the ₹1 lakh per person-month floor.
- The Gulf factor of 1.3 for software, and the market-floor choices for websites, stores, chatbots and care plans.
- Same numerals across AED, QAR and SAR.
- Website pages beyond 8 at ₹5,000 or 500 in Gulf currency each; 50 products in the store set-up; three roles in the focused CRM; two roles and one integration in a portal.
- IT support cost basis (a Kerala support engineer at ₹25,000 to 35,000 a month, doubled).
- Hosting at ₹5,000, ₹8,000 and ₹11,000 a month (AED 200, 300 and 400) for 10, 25 and 50 users; support at 15 to 20% of the build a year; Odoo implementation at 50 users in the ₹4 to 15 lakh band; Zoho CRM set-up and support at 50 users extrapolated.
- Users = employees for Zoho One All-Employee.
- The founder-reported facts used as proof (ReelsBuddy's app and modules; Skymark Education's AI receptionist; ReelsBuddy's proposal, quotation and invoice maker; our accounting software's modules) are reported by our team and must carry that label.

---

## 9. Sources (all read on the date shown)

Vendors and rates (read 9 Oct 2026):
- Odoo pricing, India view: https://www.odoo.com/pricing (Standard ₹725, Custom ₹1,350, light user ₹195, discounts and exclusions)
- Zoho CRM pricing: https://www.zoho.com/crm/zohocrm-pricing.html and its price data https://www.zohowebstatic.com/sites/zweb/json/pricing/crm-pricing-val.json
- Zoho One pricing: https://www.zoho.com/one/pricing/ and https://www.zohowebstatic.com/sites/zweb/json/pricing/one-pricing-val.json
- Zoho ERP pricing (India): https://www.zoho.com/en-in/erp/pricing/
- Zoho Books UAE and Saudi Arabia: https://www.zoho.com/ae/books/pricing/ and https://www.zoho.com/sa/books/pricing/
- FBIL rates on the RBI home page: https://www.rbi.org.in/ ("As at 1.00pm of October 08, 2026")
- Riyal pegs: https://www.arabianbusiness.com/gcc/qatar-won-t-depeg-against-dollar-513908 ; https://www.argaam.com/en/article/articledetail/id/404305
- Odoo third-party tracker (not relied on): https://oec.sh/odoo-pricing/united-arab-emirates ; https://oec.sh/odoo-pricing ; https://oec.sh/blog/odoo-price-hike-2026-09

Market prices read 9 Oct 2026:
- Braincuber, Odoo implementation in India (22 Jul 2026): https://www.braincuber.com/blog/odoo-implementation-cost-india-2026-what-you-actually-pay
- CloudHouse, mobile app cost in Kerala (13 Sep 2026): https://cloudhousetechnologies.com/blog/mobile-app-development-cost-kerala
- Codingclave: AI voice agents in India (3 May 2026) https://codingclave.com/guides/ai-voice-agent-development-india-2026 ; WhatsApp chatbots in Dubai (29 Sep 2026) https://codingclave.com/blog/whatsapp-chatbot-development-cost-dubai-2026 ; custom software in Dubai (28 Sep 2026) https://codingclave.com/blog/custom-software-development-cost-dubai-2026 ; mobile apps in Dubai https://codingclave.com/uae/cost/mobile-app-development-cost-in-dubai ; ERP for UAE small businesses https://codingclave.com/blog/erp-software-small-business-uae-price-2026
- caller.digital, voice AI pricing in India (10 Jul 2026): https://caller.digital/blog/voice-ai-india-pricing-cost-breakdown
- sawankr.com, AI receptionists for Dubai clinics and salons (3 Jul 2026): https://sawankr.com/courses/ai/ai-receptionist-for-dubai-clinics-and-salons-what-it-costs-what-it-replaces-and-the-aed-math
- Digital Gravity, Shopify development cost in Dubai (10 Jun 2026): https://www.digitalgravity.ae/blog/how-much-does-shopify-development-cost-in-dubai/
- Apptunix, web development cost in Saudi Arabia (10 Mar 2026): https://www.apptunix.com/blog/web-development-cost-saudi-arabia/
- Element8, website maintenance cost in Dubai (3 Jul 2026): https://www.element8.ae/blogs/website-maintenance-cost-dubai
- Webtonic, Doha web design agencies (5 Oct 2026; Expert Website Design Qatar's QAR 5,000 and 8,000): https://www.webtonic.io/blog/best-web-design-ui-ux-agencies-doha
- Speedster IT, managed IT in Dubai: https://speedster-it.com/services/managed-it-services-it-support-in-dubai/
- Xale's AI telecaller wording: https://www.xale.in/

Read 8 Oct 2026 by the sibling studies (quoted from them): `scratchpad/it-plan/serp-kerala.md` (Kerala web, e-commerce, CRM, ERP and AI prices), `serp-uae.md` (Dubai web, e-commerce, app and Odoo partner prices), `serp-gcc.md` §5 (Qatar and Saudi prices) and §6 (tax), `docs/research/spiderworks-2026-10-08/architecture.md` (SpiderWorks' Bangalore prices), push 22's CRM implementation post in `.claude/worktrees/consult-22` (Zoho partner fees, CloudHouse and Codingclave CRM ranges, HubSpot).

Our own published figures: `src/content/services.ts`, `src/content/company.ts`, `src/content/locations.ts`, `src/content/city-pages.ts`, `src/content/industries/part-1.ts`, and the posts `website-development-cost-kerala`, `website-maintenance-cost-india`, `custom-software-development-cost-india`, `ai-automation-cost-india`, `custom-erp-vs-odoo-zoho`, `zoho-crm-vs-custom-crm`, `whatsapp-crm-guide`, `outsource-software-development-india-uae`.
