# UAE track: questions for the tax adviser and the media lawyer, and the marketlube.ae holding page (N22)

**Written:** 30 Sep 2026 (Phase B launch packs, H22). **Why now:** EXECUTION-PLAN §2.5 puts "UAE tax-adviser call and a media-law opinion" and "register `marketlube.ae` (holding page, noindex)" in the **Now** phase, before any AED prices or a UAE social page are published; SEO-V2 §5 step 3 schedules both in launch week to day 30. **Budget:** about AED 150 for the domain plus the advice fees (EXECUTION-PLAN §2.5). **Facts behind this file:** `docs/research/uae-track-sources.md` (checked 28 Sep 2026). This is a question list, not advice: nothing here says what the law requires.

**Until the answers arrive (defaults already in the plan):** contract only with UAE businesses that hold a tax registration number (TRN); no AED price on any page; any quoted price says "excl. UAE VAT where applicable"; no UAE social media page or UAE-targeted promotion of our own; no UAE address, office or +971 number anywhere (PRACTICES §6.4).

---

## 1. The context to send with both sets of questions

Fill the bracketed items before sending. Everything else is on the public site or in the repo docs.

> Marketlube is a digital marketing and technology company based in Kozhikode (Calicut), Kerala, India, since 2022 [registered name and entity type: PENDING #19]. It has no UAE entity, office, employees or bank account. Its UAE clients are UAE businesses served remotely from India: for example ZAJEL Courier Services in Dubai (a customs documents portal and an app we designed, a new website we built, an AI film, creatives, SEO and IT support), and consumer brands such as Tea Today, Tailor on Wheels and Blaze [confirm the current list]. Work is contracted and invoiced [confirm: from the Indian entity, in which currency]. Our team occasionally travels to the UAE for shoots or meetings [confirm how often]. We are considering (1) a `marketlube.ae` website for UAE clients, without a UAE address, and (2) later, a licensed Dubai presence if the business case holds.

## 2. Questions for the UAE tax adviser

**VAT (Federal Decree-Law No. 8 of 2017)**
1. When a UAE VAT-registered business buys our services from India, is the reverse charge the whole of our UAE VAT obligation, so that we need no UAE registration?
2. If a UAE client is not VAT-registered (a small business or an individual), do we, as a non-resident supplier, have to register for UAE VAT? From what amount, if any?
3. How should our quotes and invoices word VAT for UAE clients? Is "excl. UAE VAT where applicable" correct, or should an invoice from India say something more specific?
4. If `marketlube.ae` shows prices in AED, must they include VAT, given we are not VAT-registered in the UAE?
5. Does it change anything if a UAE client pays in AED to an Indian bank account, or through a payment link?

**Corporate tax (Federal Decree-Law No. 47 of 2022)**
6. Could serving UAE clients remotely from India create a permanent establishment or a taxable nexus in the UAE for us?
7. Does that change if our staff travel to the UAE for shoots, if a UAE-based freelancer works on our projects, or if someone in the UAE finds clients for us?
8. If we later take a free-zone licence, which of our income would be qualifying income for the 0% free-zone rate, and which would be taxed at 9% (UAE mainland clients, individuals)? What does the Small Business Relief (revenue up to AED 3 million) cover for a new entity?

**Both countries**
9. Is there any UAE withholding tax on payments to us, and any documents (tax residency certificate, a declaration) our UAE clients ask for?
10. Anything our Indian chartered accountant should align with (export of services under GST, invoicing currency, realising payments within the permitted time)?

## 3. Questions for the media lawyer

**The Advertiser Permit (Federal Decree-Law No. 55 of 2023; Cabinet Resolution No. 42 of 2025).** Our sources disagree on the start date (30 July 2025 in one; 1 February 2026 for the requirement to hold the permit in the Gulf News report the A13 post cites), so please confirm what applies today.
1. We post and run ads **from India** on UAE clients' own Instagram, Facebook, TikTok and LinkedIn accounts. Does Marketlube need an Advertiser Permit, or a licensed UAE partner, to do this?
2. Does the answer change when our team posts or films **inside the UAE**, for example on a shoot trip?
3. We promote **our own services** to UAE audiences (our own social accounts, ads targeted at the UAE, a future `marketlube.ae`). Does that need a permit or a UAE licence?
4. When we book UAE-based creators or influencers for a client, what must we check (their permit, their agency's accreditation), and who carries the liability if they don't hold one?
5. For a visiting creator from India, is the three-month visitor permit through an accredited UAE agency the only route, and can a client's UAE agency apply for it?

**Content and sector rules**
6. Which content standards apply to the ads we make for UAE clients (national symbols including the flag, religion, public morals, health claims, comparative claims), and is there a pre-approval step for any sector?
7. Property: do ads we run for a UAE real estate broker need a Dubai Land Department advertising permit, and who applies for it?
8. Promotions: do discount or sale ads we run for a Dubai retailer need a promotions permit from Dubai's Department of Economy and Tourism, and is that the client's job or ours?
9. Filming: which permits do we need to shoot in Dubai (location, drone, crew), and can we work under the client's permit?
10. Do any ads have to carry Arabic? (We publish no Arabic until a native reviewer is named, PENDING #22.)

**Data and presence**
11. Leads from UAE residents reach our contact form and a lead register hosted outside the UAE. What does the UAE Personal Data Protection Law (Federal Decree-Law No. 45 of 2021) require of us: consent wording, cross-border transfer, retention? Our privacy policy already names the PDPL.
12. Is a `.ae` website with English content for UAE clients, with no UAE address, "carrying on business" in the UAE in a way that needs a licence?
13. Case studies naming UAE clients (ZAJEL is published on the founder's approval): anything beyond the client's written consent that we should hold?

## 4. The `marketlube.ae` holding page (spec for the build session)

**Register:** `marketlube.ae` through a TDRA-accredited registrar (AEserver lists AED 125 a year, AED 145 to renew; e& lists AED 150), in the company's registered name (PENDING #19), with accurate contact details, since `.ae` rests on the registrant's warranty (AEDA policy §6.3, §7.1). Second-level `.ae` needs no UAE licence; `.co.ae` does, so don't register it. Checked as available on 28 Sep 2026; re-check on the day.

**The page (one URL, until `.ae` v0 passes its day-60 proof gate):**

| Item | Value |
|---|---|
| Title | `Marketlube` |
| H1 | `Marketlube` |
| Text | one paragraph: "Marketlube is a growth partner based in Calicut, India, working with brands across Kerala, India and the Gulf." Nothing about a UAE office, UAE prices or UAE services |
| Links | a plain link to `https://marketlube.in/` and the email `hello@marketlube.in`. **No redirect and no canonical to `.in`** (EXECUTION-PLAN D1) |
| Indexing | `noindex` in both the robots meta tag and an `X-Robots-Tag` header; `robots.txt` **allows** crawling, so the noindex can be seen (PRACTICES §5.2) |
| Structured data | none on the holding page. At v0: the same Organization `@id` as `.in`, its own `WebSite` node, no `LocalBusiness`, no UAE address (PRACTICES §5.5) |
| Analytics | none, so nothing to consent to |
| Hosting | a static page over HTTPS; at v0, a second Vercel project from the same repository through a `SITE` config (PRACTICES §5.5, §13) |
| Email DNS | no mailboxes on `.ae`: publish `v=spf1 -all` and a DMARC `p=reject` record so nobody can send mail as `@marketlube.ae` |
| Search Console and Bing | verify the domain now, so the property has history when v0 launches |

**Not on the holding page, ever:** a UAE address or map, a +971 number, AED prices, "Dubai office", or anyone else's licence, address or reviews (the misrepresentation checklist in `uae-track-sources.md`).

## 5. Log

| Date | What | Who | Answer, or where it is kept |
|---|---|---|---|
| | Questions §2 sent to the UAE tax adviser | | |
| | Questions §3 sent to the media lawyer | | |
| | `marketlube.ae` registered (registrar, expiry) | | |
| | Holding page live, noindex checked with `curl -sI` | | |
