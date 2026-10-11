# Rules and market facts by country, for the dental clinic software plan (rules stage)

**Researched 11 Oct 2026, 02:05 to 03:05 IST**, by the rules stage of the dental plan. Planning only: nothing in the repo, the live site or any account was changed. Requests were WebSearch, WebFetch and curl, at least 2 seconds apart per host; no mailto, tel, sms or WhatsApp links were requested. Downloads are in `rules-work/dl/` (one folder per country), extracted text in `rules-work/text/`, the PDF tool in `rules-work/tools/` (pypdf 6.20.0 and cryptography in `rules-work/pylib/`, installed for this stage only).

**The shared web-search budget ran out partway** (at the Indian GST notification). After that only direct fetches of known official URLs were made, so a few items that needed a search are open in §13. Nothing below rests on memory alone: where a line is general knowledge, it says so.

**Reused, not re-read** (cited by section):
- `[facts-AI §x]`: `docs/research/ai-agents-2026-10-09/facts.md` (read 9 Oct 2026): TRAI, DPDP, UAE telemarketing, WhatsApp policy and prices.
- `[facts-SD §x]`: `scratchpad/proposals-26/facts.md` (read 10 Oct 2026, the SafarDesk proposal): KNET and Kuwaiti gateways, the Kuwaiti week, AWS Middle East status, Supabase regions.
- `[site]`: printed on marketlube.in (`src/content/blog/clinic-marketing-kerala.md`, `src/content/prices.ts`), not re-read at source today.

**Tags.** **[primary]** a regulator's, government's or vendor's own page or document; **[secondary]** a law firm, news site, vendor blog or reseller; **[search only]** seen only in a search result, never opened; **[ours]** our reading or arithmetic; **(general knowledge)** not re-checked today. Dates are the source's own date; every source was read on 11 Oct 2026 unless the tag says `[facts-AI]`, `[facts-SD]` or `[site]`.

**For the planner and the copywriter:** the product is a custom build we make for a clinic (brand stage name: Odanta). Nothing here says the product is approved, certified or connected anywhere today. §12 has the safe wording.

---

## The facts the planner most needs

1. **UAE health data stays in the UAE.** "Health Information and Data related to the health services provided in the State may not be stored, processed, generated or transmitted outside the State, unless in the cases defined by decision of the Health Authority in coordination with the Ministry" (Federal Law No. 2 of 2019, Art. 13; fine AED 500,000 to 700,000, Art. 24) [primary]. Ministerial Decision No. 51 of 2021 lists ten narrow exceptions (overseas treatment, lab samples, research, insurance, government bodies, home devices, pharmacovigilance, health authority approval with a copy kept in the UAE, remote care, a patient's own request) [secondary, Latham & Watkins table]. Ordinary hosting of a clinic system abroad is not one of them [ours]. So the clinic's records, backups, call recordings and AI transcripts stay in the UAE.
2. **Abu Dhabi is stricter still.** ADHICS v2 (published May 2024, effective Aug 2024) covers EMR vendors as "Service Providers": the cloud must be "physically hosted within UAE without any of the environments ... outside the country including backup and disaster recovery", data may not be opened to "any entity/party that provides remote support from outside UAE", and "only people who are physically present in the UAE or who have a valid license issued by DoH" may access systems holding patient data, unless DoH grants an exemption [primary]. Our India team cannot support an Abu Dhabi clinic's live data without a DoH exemption or a UAE-based person [ours].
3. **Gulf hosting in Oct 2026 is not business as usual.** AWS says data held only in its Bahrain region cannot be restored and one UAE zone is lost (status feed, 15 Sep 2026) after the 2026 conflict [primary, facts-SD §4]. In-country regions seen today: UAE: Azure UAE North (Dubai, 3 zones), Oracle Dubai and Abu Dhabi; Qatar: Google Doha, Azure Qatar Central; Saudi Arabia: Google Dammam, Oracle Riyadh and Jeddah. None found in Kuwait, Oman or Bahrain. Vercel has no Middle East compute region and Supabase none either [primary], so a UAE clinic app cannot run on our usual Vercel plus Supabase stack [ours].
4. **Dental claim coding differs by country.** Dubai's eClaimLink lists CDT ("Code on Dental Procedures and Nomenclature (American Dental)"), the Universal Numbering System for teeth and ICD-10-CM [primary, DHA's eClaimLink staging site]. Saudi NPHIES oral claims use FDI tooth and surface codes, ICD-10-AM diagnoses and NPHIES's own oral-health billing codes [primary, NPHIES FHIR guide]. So the chart needs both Universal and FDI numbering, and claims are a per-country module. Shipping CDT inside software needs a commercial licence from the American Dental Association [primary].
5. **Abu Dhabi's exchange wants appointments.** DoH Circular 2026/10 (19 Jan 2026): every facility must have its minimum datasets "connected and successfully transmitting data to the Malaffi platform within six (6) months", or risk "denial/restriction of license renewal"; the list includes "Future Appointments SIU" and "Appointment Mode (In-person / Virtual) SIU" [primary]. Circular 2026/144 (28 Jul 2026): every referral goes to Malaffi as an HL7 REF message with a SNOMED-coded specialty [primary].
6. **Dubai consent forms:** "a specific Informed Consent form for every procedures/treatment", "Forms shall be in Arabic and English", electronic consent and e-signature are acceptable, and no abbreviations on consent forms (DHA Guidelines for Patient Consent, GU-05, effective 27 May 2024) [primary].
7. **Tax on dental bills, by country.** UAE: 0% for necessary treatment by a licensed dentist, 5% on elective cosmetic work [primary]. Bahrain: 0% for a check-up, a filling and medically needed braces, 10% on whitening (NBR's own dental examples, guide v1.2 updated 31 Mar 2026) [primary]. Saudi Arabia: 15% for non-Saudis, zero for Saudi citizens with the National ID kept on file [search only, ZATCA guideline]. Oman: healthcare exempt [search only]. Qatar: no VAT yet [secondary, PwC]; Kuwait: no VAT [search only]. India: health care by a clinical establishment is exempt from GST while our software carries 18% GST, which an exempt clinic usually cannot claim back [primary for the exemption; ours for the credit point].
8. **Saudi e-invoicing:** ZATCA's Wave 25 (24 Jul 2026) covers every taxpayer whose VAT revenue passed SAR 187,500 in any year from 2022 to 2025, connected to Fatoora by 1 Feb 2027 [site, read 9 Oct 2026]. Tax invoices need Arabic; simplified (patient) invoices go to Fatoora within 24 hours with a QR code [primary].
9. **UAE e-invoicing:** businesses with revenue of AED 50 million or more go live 1 Jan 2027 (provider appointed by 30 Oct 2026); the rest 1 Jul 2027 (provider by 31 Mar 2027); business-to-consumer invoices are excluded "until such time determined by a decision issued by the Minister" [primary]. A clinic that bills only patients is outside; one that bills insurers or companies may be inside [ours; ask a tax adviser]. E-invoices must be stored in the UAE [primary].
10. **Saudi insurance change:** from 1 Nov 2026 insurers must offer a health product "without pre-medical approval requests for out-patient services" (Insurance Authority, 20 Aug 2026) [primary]. The claims module needs a per-policy pre-approval switch [ours].
11. **India's DPDP duties start 13 May 2027** [facts-AI §1.5]. A clinic does not need verifiable parental consent for a child's data when "processing is restricted to provision of health services to the child ... to the extent necessary for the protection of her health" (DPDP Rules 2025, Fourth Schedule, Part A) [primary]. Marketing to the parent is not covered by that exemption [ours].
12. **Indian dental records:** keep them at least three years, give copies within 72 hours of a request, print the State Dental Council registration number on every prescription, certificate and receipt, prescribe generically "as far as possible", and a dentist may supply medicines in the clinic but not run an open shop (Revised Dentists (Code of Ethics) Regulations, 2014) [primary]. The regulator is now the National Dental Commission, whose site still lists the 2014 code [primary].
13. **Kerala:** the High Court upheld the Kerala Clinical Establishments Act, 2018 on 27 Nov 2025 and required a complaints desk with reference numbers, resolution within seven days, escalation to the District Medical Officer and a monthly complaint register, plus facility information at reception and on the website [secondary, Bar & Bench]. Our post says Section 39 requires fee rates displayed in Malayalam and English [site].
14. **Kerala has 37,760 dentists on the Indian Dentists Register**, about as many as Tamil Nadu (36,824); India's total is 405,777 [primary, NDC site, "as on till date"].
15. **AI calls.** India: calls placed by software are "A2P calls" under TRAI's Third Amendment (18 Sep 2026), declared to the telecom provider before use, from mid-November 2026 at the earliest [facts-AI §1.3]; an AI that answers incoming calls is not placing A2P calls [facts-AI §1.4, our reading]. UAE: the 2024 marketing-call rules (9 am to 6 pm, ask before marketing, announce recording, no calls to the Do Not Call Register) bind promotional calls [facts-AI §2.1]; reminders for booked visits are service calls [ours]. Prior consent for electronic marketing: Qatar (Art. 22) [secondary] and Saudi Arabia (Art. 25) [search only]; Bahrain must stop on objection within 10 working days (Art. 20) [primary].
16. **Kuwait** has no general data protection law; the Medical Profession Law (No. 70 of 2020) requires written consent before disclosing patient information; CITRA's 2024 privacy regulation binds telecom licensees; commercial messages only 7 am to 10 pm [secondary, Chambers 2026]. The Afya retiree insurance at private clinics was repealed (Decree-Law No. 105 of 2024, gazetted October 2025) [secondary].
17. **Qatar:** health and children's data are "special nature" data that need permission from the National Cyber Security Agency before processing (PDPPL Art. 16) [secondary, DLA Piper]. MOPH closed a private dental unit on 22 May 2025 for practitioners working "outside their defined scope of practice" [secondary, The Peninsula], a reason for per-dentist procedure privileges [ours].
18. **Oman:** the Personal Data Protection Law is "fully enforceable as of 5 February 2026"; health data needs a permit; breaches go to the regulator within 72 hours [secondary, CMS].
19. **Bahrain:** a licensed medical professional may process health data for care without consent (PDPL Art. 5(5)); transfers abroad need a listed country, the Authority's approval or the patient's consent (Arts. 12 and 13) [primary, official English text].
20. **Three-decimal currencies:** KWD, BHD and OMR have three minor-unit digits; AED, SAR, QAR and INR have two (ISO 4217 list, published 17 Sep 2026) [primary].

---

## 0. What each country changes in the product (one screen)

Module codes follow `features.md` §4. "Not found" means this stage did not find a rule, not that none exists.

| Need | India (Kerala) | UAE | Saudi Arabia | Qatar | Kuwait | Oman | Bahrain |
|---|---|---|---|---|---|---|---|
| Tax per invoice line (BL, SG) | Treatment GST-exempt; goods by item rate (not re-checked) | 0% treatment; 5% cosmetic and other taxable lines | 15% non-citizen; 0% citizen with National ID | None | None | Healthcare exempt; listed medicines 0% | 0% treatment; 10% cosmetic |
| E-invoicing (CP) | Not for most clinics (not checked) | B2B from 1 Jan or 1 Jul 2027; B2C excluded | Fatoora Phase 2 by 1 Feb 2027 (Wave 25) | None | None | Fawtara from Aug 2026 in phases [secondary] | None found |
| Language on documents | English; Malayalam for rate display [site] | Consent forms Arabic and English (Dubai) | Arabic on tax invoices | Not checked | Arabic invoices [search only] | Not checked | Not checked |
| Money decimals | 2 | 2 | 2 | 2 | 3 | 3 | 3 |
| Patient ID on file (PT) | ABHA optional (not re-checked) | Emirates ID in all health files (Law 2/2019 Art. 21) | National ID for citizen VAT | QID (general knowledge) | Civil ID (general knowledge) | Civil ID (general knowledge) | CPR (general knowledge) |
| Tooth numbering for claims (CH) | FDI common (general knowledge) | Universal (eClaimLink) | FDI (NPHIES) | Not checked | Not checked | Not checked | Not checked |
| Claim codes (BL) | None needed | CDT and ICD-10-CM (Dubai) | NPHIES oral-health codes, ICD-10-AM | Not checked | Not checked | Not checked | Not checked |
| Health exchange (CP) | ABDM, voluntary (not re-checked) | NABIDH (Dubai), Malaffi (Abu Dhabi), Riayati (northern emirates) | NPHIES (insurance) | Not checked | None found | None found | None found |
| Minimum record retention (SE) | 3 years from start of treatment | 25 years from the last procedure | Not found | Not found | Not found | Not found | Not found |
| Hosting (DH) | India (Mumbai) | Inside the UAE, backups too; Abu Dhabi support from inside the UAE | Inside Saudi Arabia by default | Inside Qatar by default | Nearest region with consent, or a local data centre | Nearest region with consent and any approval | Not AWS Bahrain; listed country, approval or consent |
| Breach notice (SE) | Board: without delay, detail in 72 h; CERT-In 6 h | Not checked for health | SDAIA 72 h (draft: whether or not harm is likely) | 72 h | 24 h for telecom licensees | 72 h | Not checked |
| Online payments (BL, PP) | UPI (general knowledge) | Cards (general knowledge) | mada (general knowledge) | Fawran transfers [secondary] | KNET via a licensed gateway | Not checked | Not checked |

---

## 1. India and Kerala

### 1.1 Patient data: the DPDP Act and Rules

- **Dates.** The Act's operative sections and Rules 3, 5 to 16, 22 and 23 apply from **13 May 2027**; consent managers from 13 Nov 2026; the Board rules from publication [facts-AI §1.5]. The Data Protection Board had no Chairperson or Members as of August 2026 [facts-AI §1.5, secondary].
- **No separate "health data" class.** The Act has one class of personal data; patient data gets the same duties as any other [ours]. Treat it as the most sensitive data the clinic holds anyway.
- **Notice and consent** (s. 5 and Rule 3: itemised data, purpose, how to withdraw and complain; s. 6(1): "free, specific, informed, unconditional and unambiguous with a clear affirmative action"); data a person "voluntarily provided" may be used for the specified purpose (s. 7(a)) [facts-AI §1.5].
- **Children (under 18).** Verifiable parental consent is the rule (s. 9), but the Fourth Schedule, Part A of the DPDP Rules (G.S.R. 846(E), 13 Nov 2025) exempts "A Data Fiduciary who is a clinical establishment, mental health establishment or healthcare professional" where "Processing is restricted to provision of health services to the child by such establishment or professional, to the extent necessary for the protection of her health" [primary]. "Clinical establishment" takes its meaning from the Clinical Establishments Act, 2010, and "healthcare professional" from the National Commission for Allied and Healthcare Professions Act, 2021 [primary]. [ours] A dental clinic relies on the "clinical establishment" limb (the NCAHP definition is about allied professions, not dentists). Recall offers, birthday messages or reviews sent to a child's parent are outside the exemption: ask the parent.
- **Rights and grievances.** Rule 14(3): publish how to raise a grievance and answer "within a reasonable period not exceeding ninety days" [primary]. Product: a privacy page in the patient portal and a request log in Security (SE).
- **Breaches** (Rule 7): tell each person without delay, and the Board without delay and in detail "within seventy-two hours" [facts-AI §1.5].
- **Logs**: keep processing logs at least one year (Rules 6(1)(e) and 8(3)) [facts-AI §1.5].
- **Erasure** when the purpose is served, unless a law requires retention (s. 8(7)) [facts-AI §1.5]; the dentists' code below sets a three-year floor for records [ours].
- **Penalties** up to ₹250 crore for weak security safeguards [facts-AI §1.5].

### 1.2 Dental records, prescriptions and dispensing

Source: **Revised Dentists (Code of Ethics) Regulations, 2014**, Dental Council of India notification No. DE-97-2014, Gazette of India 27 Jun 2014, as listed on the regulator's site today [primary]; the 2nd amendment (5 Sep 2018) only adds continuing-education wording [primary].

- **3.3.1** "These records must be preserved for a minimum period of three years from the date of commencement of the treatment".
- **3.3.2** Records asked for by the patient, an authorised attendant or a legal authority "may be issued ... within 72 hours". Product: a records-request log with a 72-hour timer (PT, SE).
- **3.3.3** A "Register of Medical Certificates" with the patient's identification marks and signature or thumb mark. Product: a certificate register (RX or NT).
- **3.3.4** "Efforts shall be made to digitalize dental / medical records for quick retrieval." A line the India page can quote.
- **3.4.1** Display the State Dental Council registration number "in his clinic and in all his prescriptions, certificates and money receipts". Product: registration number on Rx, certificate and receipt templates per dentist.
- **3.5** "He should as far as possible, prescribe drugs in a generic form." **8.5** drugs prescribed "should explicitly state the proprietary formulae as well as generic name". Product: generic plus brand on every Rx line.
- **5.7.1** "clearly indicate the cost of treatment for the procedure and make an estimate of all costs likely to be incurred. Any increase in subsequent cost should be justified"; the prescription should "make it clear if the Dental Surgeon himself dispensed any medicine". Product: signed treatment estimates (TP) and a "dispensed here" flag on Rx (RX, IN).
- **5.7.2** Letterhead: name, designation, recognised degrees and registration particulars.
- **8.5** "It is not unethical for a Dental Surgeon to prescribe, supply or sell drugs, remedies or dental appliances in his clinic as long as there is no exploitation", but no "open shop". So a medicine stock module is legitimate for Indian clinics, for the clinic's own patients [ours].
- **The regulator now.** The site dciindia.gov.in carries National Dental Commission notices dated 28 Sep to 8 Oct 2026 and says "The National Dental Commission (NDC), established under the NDC Act, 2023" [primary]. Its regulations page still lists the 2014 code. Whether the NDC has replaced the code was not found (§13).
- **National Dental Register** is linked from the NDC site at ndr.abdm.gov.in [primary]; the page itself did not render for our reader.

### 1.3 Clinic registration and display in Kerala

- **The law:** the Kerala Clinical Establishments (Registration and Regulation) Act, 2018 [secondary, Bar & Bench; site]. The state portal (clinicalestablishments.kerala.gov.in) returned HTTP 403 to both readers today, so registration categories, fees and minimum standards for dental clinics were not read (§13).
- **The High Court, 27 Nov 2025** (Kerala Private Hospitals Association v State of Kerala, Justices Sushrut Arvind Dharmadhikari and Syam Kumar VM): the Act was upheld; hospitals must set up a complaints desk with reference numbers, resolve complaints within seven days, escalate to the District Medical Officer and keep monthly complaint registers; and display facility information at reception and on their websites [secondary, Bar & Bench, Praisy Thomas, 27 Nov 2025]. Whether each point binds a small dental clinic was not stated.
- **Rates in two languages:** "Section 39 ... requires clinical establishments to display the fee and package rates for each service in Malayalam and English, and bars charging more than the displayed rate" [site, our clinic marketing post, updated 10 Oct 2026; Act text not re-read today].
- **Product for Kerala** [ours]: a complaints register with reference numbers and a seven-day clock (Reports and SE); a fee list that prints in Malayalam and English from the procedure catalogue (PC, SG); and a block on billing above the listed rate unless a reason is recorded (BL).

### 1.4 Other licences a dental clinic keeps current (compliance calendar in Staff and Settings)

- **Dental X-ray (AERB).** "It is mandatory for all users of medical diagnostic x-ray equipments to obtain Licence for Operation from AERB as per Atomic Energy (Radiation Protection) Rules 2004", applied for through eLORA; the equipment list includes "OPG", "CBCT", "Dental (Intra-oral)" and "Dental (Hand-held)"; operators must be declared, a "Registrant" may act as Radiological Safety Officer for non-CT units, equipment must be type approved, and renewals go through eLORA (AERB eLORA Diagnostic Radiology guidelines, dated 14 Jul 2016, "Always visit eLORA for recent guidelines") [primary]. The licence period was not found.
- **Each dentist's State Dental Council registration** (code 3.4.1 above) [primary].
- **Not verified today** (search budget): bio-medical waste authorisation under the Bio-Medical Waste Management Rules, 2016; local body trade licence; fire safety. List them as "to check" in the product's compliance calendar, not as stated law.

### 1.5 GST: dental services versus our software

- **Dental treatment is exempt.** The GST Council's schedule of 19 May 2017 lists "Health care services by a clinical establishment, an authorised medical practitioner or para-medics" among exempt services (CBIC, "Schedule of GST rates for services as approved by GST Council", item 82) [primary]. The operative text is Notification No. 12/2017-Central Tax (Rate), entry 74 (general knowledge; CBIC's notification URLs returned 404 today, not re-read).
- **Cosmetic work may be taxable.** That notification's definition of "health care services" is commonly read to exclude cosmetic or plastic surgery unless it restores anatomy or function (general knowledge, not re-read). Whitening or veneers done only for looks may attract GST [ours; the clinic's accountant decides]. Product: a "taxable" flag per procedure, off by default (PC, BL).
- **Our software is 18%.** Our prices are quoted "before GST (18%) in India" [site, `TAX_LINE` in prices.ts]. A clinic making only exempt supplies generally cannot claim this GST back as input tax credit (CGST Act s. 17(2), general knowledge, not re-read) [ours]. Contrast for the Gulf pages: a UAE clinic's zero-rated supplies let it recover input VAT (§2.7).
- **Goods sold over the counter** (medicines, toothpaste, brushes) carry GST by item; rates changed on 22 Sep 2025 (general knowledge, not re-read). Product: HSN code and rate per stock item (IN), checked with the clinic's accountant before go-live.

### 1.6 Reminders, follow-ups and AI calls in India

- **SMS:** the clinic registers as a sender (principal entity) on the telecom DLT platform, with its header (sender ID) and each content template (TRAI TCCCPR 2018) [facts-AI §1.1]. Product: templates written to DLT format before go-live (CM, AU).
- **Calls placed by the AI:** "Application-to-Person call" covers any call "initiated by an application, software system, or automated platform without direct human dialling ... including ... artificial voice technologies"; the sender declares A2P calling and its number ranges in advance or the calls count as spam; the declaration applies 60 days after Gazette publication, so from mid-November 2026 at the earliest (Gazette date not found) [facts-AI §1.3]. Promotional calls use the 140 series; the 1601xx series for service calls is phased in, first for utilities, logistics and courier [facts-AI §1.3]. Healthcare is not in the first phase, so service calls use ordinary numbers for now (assumption, facts-AI §1.4).
- **Follow-up calls on an enquiry** must happen within seven days of a written or digital enquiry kept as proof [facts-AI §1.3].
- **Answering incoming calls** with an AI receptionist is not an A2P call (our reading of the definition; TRAI has not said so) [facts-AI §1.4]. Recordings and transcripts are processing under the DPDP Act [facts-AI §1.6].
- **No Indian rule found that makes a caller say it is an AI** [facts-AI §8 item 2]. We say so anyway, as the product brief requires.
- **WhatsApp:** a utility template "Must be non-promotional" and "Must ALSO be either specific to or requested by the user ... OR essential or critical to the user"; any promotional element makes it marketing (Meta, template categorisation page, no date shown) [primary]. Prices to Indian numbers: utility and service ₹0.115, marketing ₹0.8631, plus 18% GST, with service replies free for the first 1,000 a month per number and charged after, since 1 Oct 2026 [facts-AI §3.2, rates secondary]. A clinic's own booking assistant is allowed; general-purpose AI assistants are not [facts-AI §3.1].
- **[ours] How each automation is classed:** confirmations, reminders for a booked visit, "your crown is ready", payment-due notes and prescription-ready notes are utility and service messages; a recall with no offer is probably utility (specific to the patient's care), but any discount, package or "book now and save" makes it marketing; reviews, birthdays, win-back and offers are marketing and need opt-in.

### 1.7 Hosting for Indian clinics

- **No rule found that keeps an Indian clinic's patient data inside India.** The DPDP Act lets the government restrict transfers to notified countries (s. 16; no list found, general knowledge) [ours].
- **CERT-In directions, 28 Apr 2022** [primary]: sync clocks to NIC or NPL time servers; report listed cyber incidents "within 6 hours"; keep logs of all ICT systems "for a rolling period of 180 days ... within the Indian jurisdiction". CERT-In's FAQ (May 2022, Q35): "The logs may be stored outside India also as long as the obligation to produce logs to CERT-In is adhered to ... in a reasonable time" [primary].
- **Regions in India seen today:** Mumbai (Supabase ap-south-1 [facts-SD §3]; Vercel bom1; Azure West India; Google asia-south1; Oracle ap-mumbai-1), Hyderabad (Azure India South Central; Oracle ap-hyderabad-1), Pune (Azure Central India), Chennai (Azure South India), Delhi (Google asia-south2) [primary]. Recommend Mumbai for both the app and the database [ours].

### 1.8 Market facts, India and Kerala

- **Indian Dentists Register** (NDC site, "based on the information as received from the State Dental Councils ... as on till date", read 11 Oct 2026): Part A total **405,777**; Karnataka 57,125; **Kerala 37,760**; Tamil Nadu 36,824 [primary]. These are registrations, not active practitioners [ours].
- **WHO workforce data** (Global Health Observatory, dataset updated 23 Jan 2026): India **352,794 dentists in 2024**, **2.43 per 10,000 people** [primary].
- **Languages:** Malayalam and English (general knowledge); the Kerala rate display is bilingual [site].

---

## 2. United Arab Emirates

### 2.1 Who licenses whom

- **Dubai:** Dubai Health Authority (DHA); facilities and professionals licensed through Sheryan (DHA's data policy names "Online Licencing (Sheryan)") [primary].
- **Abu Dhabi:** Department of Health (DoH) [primary, ADHICS and circulars].
- **Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, Fujairah:** the Ministry of Health and Prevention (MOHAP). A ministerial decision of 16 Nov 2021 required MOHAP-licensed facilities to join the Riayati national unified medical record "within a year" [secondary, Gulf News, 4 Dec 2021]. mohap.gov.ae reset our connections today.
- **Dental X-ray:** licensed by the Federal Authority for Nuclear Regulation (FANR) [search only, a business-setup blog title]. Not verified.

### 2.2 The federal health data law and its regulation

Source: Federal Law No. 2 of 2019 on the Use of ICT in Health Fields (signed 6 Feb 2019, in force three months after publication) and Cabinet Resolution No. 32 of 2020 (its Implementing Regulations, 22 Apr 2020, in force six months after publication), in DoH's English edition (Encyclopedia of Health Legislation, Book 10, third issue, Feb 2023; "In case of any discrepancy, the Arabic version prevails") [primary].

- **Scope:** "all ICT methods and uses in health fields in the State, including the Free Zones" (Art. 2). "Concerned Entity" means "Every entity in the State that provides health services ... or electronic services in the health field, or any entity that is directly or indirectly related to the implementation of the provisions of this Law" (Art. 1) [primary]. [ours] The clinic certainly is one; a vendor serving it is very likely treated as one too.
- **Localisation:** Art. 13, quoted in item 1; penalty AED 500,000 to 700,000 (Art. 24); disciplinary fines up to AED 1,000,000 (Art. 25) [primary].
- **The ten exceptions** (Ministerial Decision No. 51 of 2021, issued 28 Apr 2021) [secondary, Latham & Watkins, 29 Aug 2021]: (1) overseas treatment, (2) lab samples abroad, (3) approved research, anonymised, (4) insurance and claims companies operating in the UAE, anonymised, with consent, not "fully transferred", (5) organisations cooperating with UAE government, with a copy kept in the UAE, (6) simple home devices, (7) pharmacovigilance, with a copy kept in the UAE, (8) a health authority's approval, with a copy kept in the UAE, (9) remote medical services, with written consent and time-limited access, (10) the patient's own request, encrypted, with a copy kept in the UAE. Exceptions are "granted by the health authorities in each Emirate on a case-by-case basis" [secondary, US trade.gov, 22 Jan 2024]. DHA's policy cites the same decision [primary].
- **Confidentiality:** information "shall not [be used] for non-health purposes without the written consent of the patient" (Art. 16) [primary]. [ours] Recalls for care are a health purpose; offers and promotions are not, so they need written (including electronic) opt-in.
- **Retention:** "not ... less than twenty-five (25) years from the date of the last health procedure" (Art. 20) [primary]. Product: no hard delete of UAE clinical records inside that period (SE).
- **Emirates ID:** include "the Identity number in all transactions, registers and Health Files" (Art. 21) [primary]. Product: Emirates ID field, required for UAE patients except emergencies (PT).
- **Cabinet Resolution 32 of 2020, Art. 6** [primary]: "Sending email or using any other electronic means of communication that contains patient information is prohibited unless it is encrypted" (6.6); errors corrected "while saving the original entry" (6.7); for any amendment "the reason for the amendment must be mentioned ... along with the electronic signature of the Person that made the modification" (6.8); each user "must have his/her own username and password" (6.14). Art. 5: access only where the job needs it, removed at the end of service; patients may ask to restrict access. Art. 7: backups taken safely, retrievable, reviewed, with periodic retrieval tests.
- **Product from this** [ours]: an audit trail that keeps the original and asks for a reason on every clinical change (NT, SE); one login per person; access ended on staff exit (HR); scheduled restore tests (DH); reminder texts that carry no clinical detail (an SMS is not encrypted), with details behind the portal login (CM, PP).
- **The UAE PDPL** (Federal Decree-Law No. 45 of 2021) does not apply to health data covered by its own legislation [secondary, Mondaq, 16 Nov 2023]. DHA's policy cites both laws together [primary].

### 2.3 Dubai (DHA)

- **Policy for Data and Health Information Protection and Confidentiality** (DHA/HRS/HISHD/PP-11, issued 10 Aug 2022, effective 10 Oct 2022 per its cover; revision Aug 2027) applies to "All Healthcare Entities under the Jurisdiction of Dubai Health Authority" and to "suppliers, vendors" [primary]. PHI "should not be transferred to a country or territory outside the UAE" except under the decision above, with DHA approval under its asset classification policy (4.15); PHI moved for processing inside the UAE "must be securely encrypted during transit" (4.14.6); electronic transfer through "password-protected portals, encrypted Secure Sockets Layer (SSL)" (4.14.8); a "Fair Processing Notice" when collecting PHI (definitions).
- **NABIDH** (Dubai's exchange): "applicable to Healthcare Facilities in all DHA licensed of public and private sector in the Emirate of Dubai"; "All Healthcare Facilities have to be in compliance with NABIDH Published standards"; messages are HL7 v2 (ADT, MDM, ORM, ORU, RDE, VXU) (NABIDH Technical and Operational Standards, v1.0, Sept 2020) [primary]. Vendors write that a facility cannot get or renew its licence without a NABIDH connection [secondary]; `features.md` CP-04 cites a DHA source for this.
- **Consent (GU-05, issued 27 Mar 2024, effective 27 May 2024)** [primary]: per-procedure forms (7.1), "Forms shall be in Arabic and English" (7.2), the form joins the health record (7.3), no abbreviations (9.3), electronic forms and e-signatures acceptable with authenticated records of each entry (9.4 to 9.7); a minor is under 18; consent from next of kin for minors, with the custodial parent deciding for children of divorced parents (6.3, 6.4.3). Product: per-procedure consent templates in two languages with e-signature on a tablet (PT, TP).

### 2.4 Abu Dhabi (DoH)

- **ADHICS v2** (DOH/SD/ICSO/ADHICS/V2/2024; published May 2024; effective Aug 2024; revision May 2027) [primary]. Scope includes "Healthcare Facility, Payer, Healthcare Technology and Service Provider" and names Shafafiya and Malaffi among covered systems. "All Healthcare Technology and Services Providers are required to implement controls as per the 'Service Provider' control category", which names "Electronic Medical Records (EMR) Providers" and "Web and Mobile Applications". A small clinic must comply too: the FAQ (v1.3) answers "We are a small clinic with one doctor, two nurses and an administrator" with "Yes", and non-compliance feeds licence renewal [primary].
- **CS 1.2** (cloud; Transitional and Service Provider): cloud "physically hosted within UAE ... including backup and disaster recovery"; no access for "Any other entity/party in a multi-tenant environment", for analytics where data leaves the country, or for "remote support from outside UAE"; data encrypted at rest and in transit with keys "not provided by the cloud service provider"; independent testing of cloud controls [primary].
- **CO 9.2** (Basic and Service Provider): health information "is not transacted through medium of mails, unless it is being shared with the data subject"; no PHI "stored, shared, processed, disseminated and/or transferred outside UAE" without a DoH exemption; staff and third parties "provide assistance from within the Health Sector Stakeholder premise, and from within UAE" unless exempted; usernames and passwords sent by "two different communication channels" [primary].
- **DP 1.4** (Basic and Service Provider): "only people who are physically present in the UAE or who have a valid license issued by DoH ... have access to systems and applications that contain PII and/or PHI"; copies "whether encrypted, anonymized, deidentified, pseudonymized" stay in the UAE [primary].
- **Malaffi** circulars [primary]: 2026/10 (19 Jan 2026), quoted in item 5; its dataset list also has diagnoses (ADT), medication orders (OMP), clinical documents (ORU), immunisations (VXU) and "E-Prescription API Integration". 2026/30 (19 Feb 2026): clinicians must use Malaffi "prior to requesting any laboratory or radiology examinations". 2026/144 (28 Jul 2026): referrals as REF messages with SNOMED-coded specialty.
- **[ours] What this means for us:** an Abu Dhabi clinic needs a UAE-hosted stack, keys the clinic or we hold (not the cloud provider), support by someone in the UAE or a DoH exemption, HL7 interfaces to Malaffi including appointments (SIU), and an ADHICS gap review before go-live. Quote it as a separate, larger scope; never as "included".

### 2.5 Insurance and e-claims

- **E-claims portals:** eClaimLink in Dubai (DHA) [primary]; Shafafiya in Abu Dhabi (named in ADHICS scope) [primary]. For the northern emirates no single claims portal was confirmed (§13).
- **Dubai coding:** eClaimLink's coding-systems page lists "Code on Dental Procedures and Nomenclature (American Dental)" (CDT) for "Dental procedures and related services", "Universal Numbering System (Dental)" (UNS) for "Universal Tooth Numbering - Observations", and ICD-10-CM for diagnosis [primary, stg.eclaimlink.ae; the live site sits behind a bot check; no versions shown]. eClaimLink's live lists include a Clinician List and Facilities List (10 Oct 2026), Dubai Drug Codes (5 Oct 2026), CPT, Denial Codes and Payers (17 May 2026) [primary].
- **CDT licence:** "all use, copying or distribution of CDT ... in any product or services ... requires a valid commercial user license from the ADA"; applications take "2-4 weeks", up to two months [primary, ada.org]. Budget it before printing "CDT codes built in" [ours].
- **Mandatory insurance everywhere since 1 Jan 2025** for private-sector employees and domestic workers, extended to the northern emirates [search only, Gulf News and others, 2024 to 2025]. **Dental in basic plans:** "Dental care" is under "Exclusions from basic workers' health insurance" [secondary, Gulf News, Zainab Husain, 2 Jan 2025]. One insurer's Dubai Essential Benefits Plan schedule covers "Emergency diagnostic and treatment services for dental and gum treatments" at 20% co-insurance, and a routine dental benefit capped at AED 500 with 30% co-insurance for members "earning more the AED 4,000 per month"; it excludes "dental prostheses, and orthodontic treatments" [primary for that insurer, Cigna EBP table, undated]. [ours] So most routine dental bills are self-pay or on richer plans: the billing module needs self-pay, co-pay, pre-approval and claim states side by side.

### 2.6 VAT

- **Zero-rated treatment** (Cabinet Decision No. 52 of 2017, Art. 41, consolidated to Cabinet Decision No. 100 of 2024; MoF unofficial translation) [primary]: "any Service supplied that is generally accepted in the medical profession as being necessary for the treatment of the Recipient of the supply, including preventive treatment", made by a "doctor, nurse, technician, dentist, or pharmacy, licensed by the Ministry of Health and Prevention or by any other competent authority"; excluded: "Elective treatment for cosmetic reasons other than prescribed by a doctor or medical professional". Goods: Art. 41(4) was replaced from **1 Oct 2026** (Cabinet Decision No. 149 of 2026, issued 1 Sep 2026): zero rate for "Any medical product as specified in a decision issued by the Cabinet" and other goods supplied with zero-rated care "necessary for the supply of such Healthcare Services" [primary].
- **Registration:** compulsory when taxable turnover, "which includes zero-rated supplies", passes AED 375,000 in 12 months; "clinics, hospitals" are named among zero-rated suppliers, who can "recover input tax" (u.ae, "Guidance on Zero-Rated and Exempt Supplies", undated) [primary].
- **Clinic-to-clinic work:** the FTA confirmed 5% VAT "where the patient and the recipient of the supply are not the same person", for example a doctor contracted to treat a hospital's patients [secondary, Pinsent Masons, 31 Oct 2019].
- **Product:** a VAT category per procedure line (0% treatment, 5% cosmetic, 5% retail), the clinic's TRN on invoices, and the "excl. UAE VAT where applicable" note on our own prices [site].

### 2.7 E-invoicing from 2027

Sources: Ministerial Decisions No. 243 and 244 of 2025 and No. 66 of 2026 (English texts on mof.gov.ae; page "Last updated on 09/10/2026 at 15:18"); MoF programme deck of 30 Jun 2026 [primary].

- **Scope:** "Any Person conducting Business in the State in respect of every Business Transaction" except exclusions (MD 243, Art. 3); healthcare is not among the excluded transactions (Art. 4) [primary].
- **Timeline** (MD 244 Art. 5, as amended by MD 66 of 2026): revenue of AED 50 million or more: provider "by 30 October 2026", live "by 1 January 2027"; below AED 50 million: provider by 31 Mar 2027, live by 1 Jul 2027; government entities by 1 Oct 2027. Pilot from 1 Jul 2026. MoF: "this is a targeted and final adjustment ... no further extensions" [primary].
- **Patients:** "Business-to-Consumer Transactions shall not be subject to the Electronic Invoicing System and any Person engaged exclusively in such transactions shall not be subject ... until such time determined by a decision issued by the Minister" (MD 244, Art. 5(2)) [primary].
- **Other duties:** issue within 14 days of the transaction (MD 243, Art. 6(5)); "store all Electronic Invoices, Electronic Credit Notes, and any associated data within the State" (Art. 11); report a system failure within 2 business days (Art. 12) [primary]. 41 pre-approved service providers as of 30 Jun 2026 [primary].
- **[ours]** A clinic billing insurers, employers or other clinics is likely in scope from 1 Jul 2027. Whether an insurer-paid claim counts as a business transaction with the insurer is a tax adviser's call (§13). Product: invoices exportable to the clinic's accredited provider (CP-03), no in-house e-invoicing engine.

### 2.8 Calls, messages and health advertising

- **Marketing calls** (Cabinet Resolutions No. 56 and 57 of 2024): 9 am to 6 pm; company-registered local numbers; no calls to the Do Not Call Register; automated systems allowed but "Consumers must be asked whether they want to complete the phone call before starting marketing"; recording announced "at the start of the call"; identity and purpose first; no repeat after a refusal; unanswered calls at most once a day and twice a week; fines AED 10,000 to 150,000; calls the consumer asked for are not penalised [facts-AI §2.1].
- **Promotional SMS:** sender IDs prefixed "AD-", sent 7 am to 9 pm, with opt-out text [secondary, SMS providers; TDRA's own text not read].
- **WhatsApp to UAE numbers:** utility and service AED 0.0576, marketing AED 0.2115, plus 5% VAT [facts-AI §3.2, secondary].
- **Encryption and email:** see §2.2 (federal) and §2.4 (Abu Dhabi).
- **Health advertising needs a permit:** the Ministry may block websites that "provide advertisements or Health Information without a permit or license from the Ministry" (Law 2/2019, Art. 18) [primary]. [ours] Clinic offers sent by WhatsApp, SMS or an AI call may count as health advertisements; the clinic checks with its licensing authority before switching on promotional automations (§13).

### 2.9 Hosting in the UAE

- **AWS me-central-1 (UAE):** 30 Apr 2026: "suffered damage as a result of the conflict in the Middle East ... we strongly recommend customers migrate"; 15 Sep 2026: "unable to restore access to the resources and data hosted exclusively in the mec1-az2 Availability Zone" [primary, AWS status feed, facts-SD §4]. Drone strikes hit two AWS facilities in the UAE and one in Bahrain in early March 2026 [secondary, Fortune, Jeremy Kahn, 9 Mar 2026].
- **Other regions in the UAE:** Azure UAE North (Dubai, 3 availability zones) and UAE Central (Abu Dhabi, restricted access) (Azure regions list, updated 23 Sep 2026) [primary]; Oracle UAE East (Dubai) and UAE Central (Abu Dhabi) [primary]. Azure's public status feed showed no active incident at the time of reading [primary]. No Google Cloud, Vercel or Supabase region in the UAE [primary].
- **[ours] Recommendation for UAE clinics:** app, database, files, backups, logs, call audio and AI transcripts all in the UAE (Azure UAE North as primary, with encrypted backups at a second UAE provider such as Oracle Dubai or Abu Dhabi, because ADHICS keeps disaster recovery in the UAE too). Speech and AI models must also run inside the UAE; whether suitable models are offered in UAE regions today was not checked (§13).

### 2.10 Market facts

- **Dentists:** 9,413 in 2023, 8.85 per 10,000 people (WHO, dataset updated 23 Jan 2026) [primary].
- **Languages:** Arabic and English on consent forms in Dubai [primary]. Many patients and staff are South Asian (general knowledge); Malayalam and Hindi reminders are a product option, not a rule.

---

## 3. Saudi Arabia

- **NPHIES** (national exchange for eligibility, pre-authorisation and claims). Its FHIR guide ("Healthcare Financial Services IG Edition 1", v1.0.0, "Draft as of 2025-12-03") says "The information exchanges are implemented using HL7 FHIR R4.0.1" and defines an **"Nphies Claim Oral"** profile with supporting info for missing teeth, "FDI Tooth and Regions", "FDI Surface Codes" and "Dental Billing" codes [primary]. The FDI code system cites the FDI World Dental Federation (version 1, updated 11 Nov 2020); the dental billing value set (version 111, updated 24 Dec 2024) draws on NPHIES code systems including "oral-health-op", "oral-health-ip", services, imaging, medication codes and medical devices; diagnoses use ICD-10-AM [primary]. Vendors call NPHIES mandatory for all providers [secondary]; no CHI or Insurance Authority text saying so was read (§13).
- **Who runs health insurance:** supervision moved from the Council of Health Insurance to the Insurance Authority on 4 Mar 2024; in July 2025 the Shura Council urged faster transfer of NPHIES itself [search only, Middle East Insurance Review and GCCBDI summaries]. Current owner of NPHIES not confirmed (§13).
- **No pre-approval product from 1 Nov 2026:** quoted in item 10; "an additional option among the health insurance products currently available" [primary, ia.gov.sa, 20 Aug 2026].
- **ZATCA e-invoicing:** Wave 25 [site, read 9 Oct 2026; also KPMG and EY, Jul and Aug 2026, search only]. ZATCA's Detailed Guideline (version 2, May 2023): simplified tax invoices reported "within 24 hours"; Phase 2 QR code "9 tags in TLV base64"; human-readable invoices "in Arabic (in addition to any other language) and Arabic or Hindi numerals can be used" [primary]. VAT Implementing Regulations Art. 53(5): tax invoice details "in Arabic" [site, read 9 Oct 2026].
- **VAT on private care:** 15% standard; for Saudi citizens the state bears the VAT, the clinic issues the invoice without VAT "after ascertaining the identity of the recipient" and keeps "the particulars of the national ID" (ZATCA, "General VAT Guideline Healthcare", Jan 2023) [search only: the file now returns 404]. An undated Ajel page names private education, a first home up to SAR 850,000 and "healthcare in private health centers" [secondary]. Product: citizen flag plus National ID per patient, VAT 0% or 15% per invoice (PT, BL).
- **PDPL** (in force 14 Sep 2023, enforced from 14 Sep 2024; regulator SDAIA) [search only]. Health data is sensitive [search only]. Advertising through a person's own contact details needs prior consent and an opt-out (Art. 25) [search only]. Read the SDAIA text before printing any of these three. The transfer regulation's amendments took effect 1 Sep 2024, with standard contractual clauses [search only, Mayer Brown, 9 Oct 2024].
- **Draft PDPL rule changes** (consultation to 5 Nov 2026) [secondary, Clyde & Co, 8 Oct 2026]: controllers "must store personal data within Saudi Arabia" (transfers still possible under the law); breach notice to SDAIA within 72 hours "regardless of whether harm is likely"; impact assessments for minors' data and automated decisions; registration for controllers transferring data abroad; data protection officers where core activities involve sensitive data; consent evidence for marketing; plain privacy notices (in practice Arabic). [ours] Plan for KSA hosting and an Arabic privacy notice now.
- **Promotional SMS:** sender IDs ending "-AD", no marketing messages 8 pm to 8 am, registration with an Arabic delegation letter [secondary, SMS providers].
- **Hosting:** Google Cloud Dammam (me-central2) [primary]; Oracle Riyadh and Jeddah [primary]; AWS Saudi "due to launch by December 2026" [facts-SD §4]; no Azure, Vercel or Supabase region in Saudi Arabia [primary].
- **Market:** 25,970 dentists in 2023, 7.81 per 10,000 (WHO) [primary].

---

## 4. Qatar

- **Licensing:** the Department of Healthcare Professions (formerly QCHP) in the Ministry of Public Health registers and licenses dentists [search only]; practice falls under Law No. 2 of 1983 on medicine, dentistry and surgery [secondary, The Peninsula, below]. On 22 May 2025 MOPH temporarily closed a dental unit in a private facility and suspended licences because practitioners worked "outside their defined scope of practice" [secondary, The Peninsula]. Product: procedure privileges per dentist's licence category, with licence expiry dates (HR, PC) [ours].
- **Data protection:** Law No. 13 of 2016 (PDPPL), regulator the National Cyber Governance and Assurance Affairs of the National Cyber Security Agency [secondary, DLA Piper, updated 17 Jan 2024]: "Sensitive personal data may not be processed except after obtaining authorization" (Art. 16; health and children's data are "special nature"); "prior consent to send electronic marketing communications" (Art. 22); controllers "should not take measures ... that may curb trans-border data flow" (Art. 15); breach notice within 72 hours. Processing health data without a permit carried fines up to QAR 5 million in the 2016 text [secondary, Pinsent Masons, 16 Nov 2016].
- **Health insurance:** Law No. 22 of 2021 (published 4 Nov 2021); the visitors' phase began 1 Feb 2023; a standard residents' scheme was not described as launched in 2026 [search only].
- **VAT:** none in force; the Cabinet approved a draft law, "not ... published yet" (PwC, last reviewed 17 Sep 2026) [secondary].
- **Payments:** Fawran, Qatar Central Bank's instant payment service (launched March 2024; transfers by mobile number) [search only].
- **Hosting:** Google Cloud Doha (me-central1) and Azure Qatar Central (3 zones) [primary]. No Qatari rule found that requires health data to stay in Qatar (§13); host in Doha anyway [ours].
- **Market:** 2,204 dentists in 2024, 7.23 per 10,000 (WHO) [primary].

---

## 5. Kuwait

- **Licensing:** the Ministry of Health's licensing department; Law No. 70 of 2020 on the medical profession, patients' rights and health facilities (published 25 Oct 2020) [search only]. It requires secure patient records, "Written patient consent ... for disclosure", and files or copies for patients if a facility closes [secondary, Chambers Data Protection & Privacy 2026, Kuwait, updated 10 Mar 2026].
- **No general data protection law:** "Kuwait does not have a single, state-wide data protection statute"; the E-Transactions Law No. 20 of 2014 and Cybercrime Law No. 63 of 2015 apply [secondary, Chambers 2026].
- **CITRA's Data Privacy Protection Regulation** (Resolution No. 26 of 2024, gazetted 18 Feb 2024) binds CITRA-licensed service providers; breach notice to CITRA "within 24 hours" [secondary, Access Partnership, 19 Mar 2024]. Licensees keep a "do not receive spam" list and send commercial messages only 7 am to 10 pm Kuwait time [secondary, Chambers 2026]. [ours] A clinic is not a CITRA licensee, but its SMS provider is, so these rules arrive through the provider.
- **Data location:** CITRA repealed its Data Classification Policy (Decision No. 34 of 2024); the cloud framework obliges licensed providers but "specifies no mandatory localisation" [secondary, Chambers 2026].
- **Arabic:** the Consumer Protection Law No. 39 of 2014 requires invoices "written in Arabic" [search only, Al Tamimi]. Whether it covers a clinic's bill was not confirmed. Product: Arabic plus English invoice template for Kuwait [ours].
- **VAT:** none; the 2026 to 2030 fiscal plan leaves it out [search only, vatupdate, 24 Jul 2026].
- **Afya:** the retiree insurance at private clinics was suspended in 2024 and repealed (Decree-Law No. 105 of 2024, gazetted in October; Middle East Insurance Review, Nov 2025) [secondary]. Do not mention Afya as a billing route.
- **Payments:** KNET through a gateway licensed by the Central Bank of Kuwait (Tap Payments, MyFatoorah, UPayments, Hesabe) [facts-SD §1a, §1b].
- **Week and time:** Sunday to Thursday, Friday and Saturday weekend; UTC+3 [facts-SD §1e].
- **Hosting:** no Azure, Google, Oracle, Vercel or Supabase region in Kuwait in the lists read today [primary]. Options: a Kuwaiti data centre or the nearest region with the clinic's informed agreement [ours].
- **Market:** 3,829 dentists in 2022, 8.34 per 10,000 (WHO) [primary].

---

## 6. Oman

- **Data protection:** Royal Decree No. 6/2022 with Executive Regulations (Ministerial Decision No. 34/2024); regulator the Ministry of Transport, Communications and IT [search only]. "fully enforceable as of 5 February 2026"; transfers abroad need consent and "if any sensitive data is being transferred the Cyber Defence Centre's approval may be required"; breach notice "within 72 hours"; penalties include suspended or cancelled processing permits [secondary, CMS, 11 Feb 2026]. Health data needs a permit before processing, with 45 days for a decision [search only].
- **VAT:** 5% since 16 Apr 2021; healthcare services exempt; listed medicines and equipment zero-rated [search only, Deloitte and PwC, 2020]. [ours] Exempt, unlike the UAE, so an Omani clinic cannot recover VAT on our fees.
- **E-invoicing (Fawtara):** 100 selected large taxpayers from August 2026, other large taxpayers February 2027, the rest August 2027 [search only, vendor guides]. Not confirmed on the Tax Authority's site (§13).
- **Insurance:** "Dhamani", mandatory cover for private-sector employees and visitors, still "in an advanced stage of development"; dental is an optional add-on [search only, Oman Observer, undated].
- **Hosting:** no hyperscaler region in Oman in the lists read today [primary].
- **Market:** 1,727 dentists in 2024, 3.27 per 10,000 (WHO) [primary].

---

## 7. Bahrain

- **Data protection** (Law No. 30 of 2018; official English text on moh.gov.bh) [primary]: health data is sensitive; processing without consent is allowed when "necessary for the purposes of preventive medicine, medical diagnosis, provision of healthcare or treatment ... carried out by a licensed member of a medical profession" (Art. 5(5)); transfers abroad only to countries on the Authority's list or with its case-by-case authorisation (Art. 12), or with the person's consent among other exemptions (Art. 13); for direct marketing the person may object free of charge and the controller stops within 10 working days (Arts. 19, 20).
- **VAT** (National Bureau for Revenue, Healthcare guide v1.2, Arabic, updated 31 Mar 2026) [primary]: 5% from 1 Jan 2019, 10% from 1 Jan 2022. Its dental examples: a routine check-up and a filling are qualifying medical services at 0%, while whitening "is a cosmetic procedure" taxed at 10%; braces for a health condition are 0%, and the brace itself is zero-rated "regardless of type (metal or clear)" even though the clear one costs BHD 110 more for looks. Product: the Bahrain pack ships these as default VAT tags (PC, BL) [ours].
- **Licensing:** the National Health Regulatory Authority (general knowledge). **Insurance:** the "Sehati" scheme's 2026 status not confirmed (§13).
- **Hosting:** AWS Bahrain (me-south-1) "unable to restore access to the resources and data hosted exclusively in this Region" (15 Sep 2026) [primary, facts-SD §4]. No other hyperscaler region found in Bahrain [primary].
- **Market:** WHO lists 119 dentists for 2020 (0.8 per 10,000) [primary], which looks incomplete [ours]: do not print it.

---

## 8. Reminder, follow-up and AI calls: what applies where

**Safe defaults for the product, in every country** [ours]: the voice receptionist opens with the clinic's name, says it is an AI assistant and that the call is recorded and why, offers a person at any point, and hands over when unsure; consent per channel (WhatsApp, SMS, email, AI calls) is captured at registration with the date and wording, and opt-outs stop every channel's marketing at once; no clinical detail goes in SMS or call voicemail; all call windows are set per clinic and default to 9 am to 6 pm local time; recordings and transcripts sit in the patient's country (§9).

| Country | AI answering incoming calls | Reminders and confirmations for booked visits | Recalls and follow-ups (no offer) | Offers, win-back, reviews |
|---|---|---|---|---|
| India | Not an A2P call (our reading); DPDP notice for recordings from 13 May 2027 | A2P calls: declare to the telecom provider (from mid-Nov 2026 at the earliest); SMS via DLT templates; WhatsApp utility | Same; a follow-up on an enquiry within 7 days of it [facts-AI §1.3] | 140-series numbers for promotional calls; consent; WhatsApp marketing templates |
| UAE | No call-specific rule found; Law 2/2019 keeps audio and transcripts in the UAE | Service calls, outside the 2024 marketing-call rules (our reading); SMS without clinical detail | Health purpose (our reading); keep to the marketing-call windows anyway | Marketing-call rules (9 am to 6 pm, ask first, announce recording, DNCR); written consent for non-health use (Art. 16); health ad permit (check) |
| Saudi Arabia | No call rule found | Service messages (our reading) | Service (our reading) | Prior consent and opt-out (PDPL Art. 25); "-AD" SMS sender, not 8 pm to 8 am [secondary] |
| Qatar | No call rule found; health data permit covers AI processing (Art. 16) | Service (our reading) | Service (our reading) | Prior consent for electronic marketing (Art. 22) [secondary] |
| Kuwait | No call rule found | Service (our reading); written consent before disclosing to third parties (Law 70/2020) | Service (our reading) | Commercial messages 7 am to 10 pm; do-not-spam lists (telecom licensees) [secondary] |
| Oman | No call rule found; permit for health data | Service (our reading) | Service (our reading) | Not confirmed (§13) |
| Bahrain | No call rule found | Service (our reading) | Service (our reading) | Right to object; stop within 10 working days (Arts. 19, 20) |

- **Where the AI runs matters as much as what it says** [ours]: UAE audio and transcripts are health data under Art. 13 (stay in the UAE); Bahrain transfers need a listed country, approval or consent; Oman transfers need consent and maybe approval; Saudi Arabia's draft says store in the Kingdom; India allows transfers (no restricted list found). So the voice stack is chosen per country, and the UAE one must run in the UAE.
- **Proof we may cite for AI:** Xale's AI telecaller and Malayalam assistant, "as xale.in describes it", built by the team behind Marketlube; the Skymark Education receptionist "reported by our team" [facts-AI §0, §7]. Never a call count or a result.

---

## 9. Hosting by country (one table)

| Country | Must the data stay in the country? | Regions seen on 11 Oct 2026 | Our default [ours] |
|---|---|---|---|
| India | No rule found (DPDP s. 16 allows a restricted list; none found); CERT-In logs producible from India | Mumbai: Supabase, AWS, Vercel, Azure, Google, Oracle; Hyderabad: Azure, Oracle; Pune, Chennai: Azure; Delhi: Google | Mumbai, app and database together |
| UAE | **Yes**, Law 2/2019 Art. 13; Abu Dhabi also backups, disaster recovery and support (ADHICS) | Azure UAE North (Dubai), UAE Central (restricted); Oracle Dubai, Abu Dhabi; AWS UAE damaged | Azure UAE North, encrypted backups at a second UAE provider |
| Saudi Arabia | Draft rules say store in the Kingdom; transfers allowed with safeguards today | Google Dammam; Oracle Riyadh, Jeddah; AWS "by December 2026" | Google Dammam or Oracle Riyadh |
| Qatar | No rule found; Art. 15 favours data flows | Google Doha; Azure Qatar Central | Doha |
| Kuwait | Unclear after the 2024 repeal | None found | Kuwaiti data centre, or nearest region with the clinic's agreement |
| Oman | Transfers need consent; sensitive data may need approval | None found | Ask the clinic; local data centre if required |
| Bahrain | Listed country, approval or consent | None found (AWS Bahrain lost) | Ask the clinic; never AWS Bahrain |

- **Vercel** (19 compute regions, docs updated 11 Aug 2026) and **Supabase** (no Middle East region) cannot keep Gulf data in-country [primary]. Our marketing site can stay on Vercel; a Gulf clinic's app and data cannot [ours].
- **Backups of uploaded files** (X-rays, PDFs) need their own job; Supabase's daily backups leave out storage objects [facts-SD §3].

---

## 10. Languages, IDs, money and the week

- **Languages:** India: English plus Malayalam in Kerala (rates bilingual [site]). UAE: Arabic and English consent forms (Dubai) [primary]. Saudi Arabia: Arabic on tax invoices [primary]. Kuwait: Arabic invoices [search only]. Qatar, Oman, Bahrain: Arabic is the official language (general knowledge); no document-language rule checked. The Arabic interface reads right to left; Arabic and English Rx and consent need a native Arabic writer, as our SafarDesk proposal already says for Arabic screens [site].
- **IDs:** Emirates ID required in UAE health files [primary]; Saudi National ID for citizen VAT [search only]; Kuwait Civil ID, Qatar QID, Oman Civil ID, Bahrain CPR (general knowledge).
- **Money:** KWD, BHD, OMR three decimals; AED, SAR, QAR, INR two (ISO 4217 list, published 17 Sep 2026) [primary]. Our Gulf price list is fixed in AED, QAR and SAR only [site, prices.ts]; KWD, OMR and BHD prices need a decision before the Kuwait, Oman and Bahrain pages print a price [ours].
- **The week:** Kuwait Sunday to Thursday [facts-SD §1e]; Saudi Arabia, Qatar, Oman and Bahrain Sunday to Thursday, the UAE government Monday to Friday with private clinics varying, India Monday to Saturday for most clinics (general knowledge). Product: working days and Ramadan hours per clinic (SG).
- **Time zones:** India UTC+5:30; UAE and Oman UTC+4; Saudi Arabia, Qatar, Kuwait and Bahrain UTC+3 (general knowledge).

---

## 11. Facts only each page can carry (against doorway pages)

Each page below gets facts no other page has. Every one is sourced above.

- **Kerala / Kochi:** 37,760 dentists on the Kerala council's register; the High Court's 2025 ruling (complaints desk, seven days, monthly register); rates shown in Malayalam and English [site]; the code's three-year records and 72-hour copies; registration number on every Rx and receipt; AERB licence for OPG and CBCT; GST exemption against 18% on software; Malayalam reminders and the Malayalam-speaking AI (Xale proof).
- **Dubai:** NABIDH for every DHA facility; per-procedure consent in Arabic and English with e-signature; eClaimLink with CDT, Universal tooth numbers and ICD-10-CM; DHA's PP-11 transfer rule; 0% VAT treatment against 5% cosmetic.
- **Abu Dhabi:** ADHICS (cloud, backups and support inside the UAE, keys away from the cloud provider, small clinics included); Malaffi's six-month minimum dataset with appointments; referrals with SNOMED specialty; Shafafiya.
- **Northern emirates (Sharjah and others):** MOHAP and Riayati; insurance mandatory since 1 Jan 2025 with dental excluded from the basic worker plan.
- **UAE-wide post:** Art. 13 and the ten exceptions; 25-year retention; Emirates ID in every file; e-invoicing dates and the B2C exclusion; the 2026 AWS damage and the in-country options.
- **Saudi Arabia (Riyadh):** NPHIES oral claims with FDI teeth and ICD-10-AM; no-pre-approval out-patient policies from 1 Nov 2026; Fatoora Wave 25 by 1 Feb 2027, Arabic invoices, 24-hour reporting; VAT zero for citizens with National ID, 15% for others; draft PDPL localisation.
- **Qatar (Doha):** NCSA permission for health and children's data; consent for electronic marketing; no VAT yet; MOPH's 2025 scope-of-practice closure; Fawran; Doha regions.
- **Kuwait:** Law 70/2020 written consent; no general privacy law; 7 am to 10 pm messaging; Arabic invoices; KNET; Afya repealed; three-decimal dinars; Sunday to Thursday.
- **Oman (Muscat):** PDPL enforceable since 5 Feb 2026 with health permits; healthcare VAT-exempt; Fawtara phases; Dhamani pending; three decimals.
- **Bahrain (Manama):** NBR's whitening and braces examples; PDPL Art. 5(5) and the 10-working-day objection rule; AWS Bahrain lost; three decimals.

---

## 12. Safe wording for pages and posts

Plain English, no em dashes, checked against the rules above.

- **UAE hosting:** "For UAE clinics we host your records, backups and call recordings inside the UAE, because UAE law does not allow health data from care given in the UAE to be stored or processed abroad except in a few narrow cases."
- **Abu Dhabi:** "In Abu Dhabi, the DoH standard also asks that support comes from inside the UAE and that the encryption keys stay with you. We plan both with you before we start."
- **Exchanges and claims:** "Built to connect to NABIDH, Malaffi, eClaimLink, Shafafiya or NPHIES. Each connection is approved for your clinic by the authority, so we set it up with you and their onboarding team." Never "DHA-approved", "NABIDH-certified", "ZATCA-certified", "HIPAA compliant" or "ADHICS compliant".
- **E-invoicing:** "We work with your accredited e-invoicing provider (UAE) or your Fatoora solution (Saudi Arabia)." Never "our own ZATCA engine".
- **Tax:** "Each procedure carries its own tax setting, such as 0% for treatment and 5% for cosmetic work in the UAE. Your accountant confirms the settings before go-live."
- **India records:** "Keeps every record at least three years, as the dentists' code of ethics asks, and lets you hand copies over within 72 hours."
- **Kerala:** "Prints your fee list in Malayalam and English from the same price list you bill from."
- **AI calls:** "The voice assistant says it is an AI, says the call is recorded, and hands over to your team when asked or unsure. Reminder calls in India follow TRAI's rules for automated calls; promotional calls need the patient's consent everywhere."
- **No medical claims:** "The AI works on your schedule, bills and messages. It does not read X-rays or suggest a diagnosis." (Diagnostic AI can make software a regulated medical device; not researched here, §13.)
- **Proof:** "Built by the team behind Xale, whose AI assistant answers in Malayalam or English from the CRM's data, as xale.in describes it." No dental client is claimed.

---

## 13. What I could not confirm

The search budget ran out at the GST step; items marked † needed a search and were not attempted after that.

1. †**Notification No. 12/2017-Central Tax (Rate), entry 74, and its "health care services" definition** (the cosmetic exclusion). CBIC's notification URLs returned 404; only the 2017 Council schedule was read.
2. †**GST rates after 22 Sep 2025** on medicines, toothpaste, brushes and dental devices, and the goods registration threshold in Kerala.
3. **Kerala Clinical Establishments Act text** (Section 39 wording, dental clinic category, fees, minimum standards, the registration deadline). The state portal returned 403; Section 39 rests on our own post.
4. Whether the **National Dental Commission** has replaced the 2014 code of ethics.
5. †**Bio-medical waste** authorisation, trade licence and fire rules for Kerala dental clinics; the **AERB licence period**.
6. **ABDM's incentive scheme** and current integration status (abdm.gov.in renders by script only).
7. **Ministerial Decision No. 51 of 2021 in its own words**: DHA's copy is a scanned Arabic gazette; the ten cases come from Latham & Watkins.
8. **UAE PDPL's health exclusion** in the official text (uaelegislation.gov.ae blocked us again).
9. **Whether an insurer-paid claim is a business-to-business invoice** under UAE e-invoicing.
10. **Northern emirates' claims portal**, and MOHAP's current Riayati rules (mohap.gov.ae reset connections).
11. **FANR licensing of dental X-ray** in the UAE; **DHA rules for health advertising** by message or call.
12. **CDT versions** required by eClaimLink and Shafafiya, and Shafafiya's dental rules.
13. **Who runs NPHIES now** and the text that makes it mandatory; the ZATCA healthcare guideline (now 404).
14. **Saudi rules on marketing or automated calls** (CST); Qatar's, Oman's and Bahrain's call rules; any Gulf rule that makes an AI caller say it is an AI (none found).
15. **Health data localisation in Qatar** from MOPH (its document server timed out) and Kuwait's NCSC authorisation rule.
16. **Oman's Fawtara timeline** and **Dhamani** status from official sites; Bahrain's **Sehati** status; Bahrain's breach-notice rule.
17. **Whether speech and model services run inside the UAE, Qatar or Saudi Arabia** for the voice assistant (Azure, Google, Oracle model availability by region).
18. **Software as a medical device** rules for diagnostic AI (CDSCO, MOHAP, SFDA); kept out of scope by the no-diagnosis rule.
19. TRAI's Gazette date for the Third Amendment, and which number series a healthcare reminder call should use [facts-AI §8 items 1, 25].
20. Payment rails other than KNET and Fawran (UPI, mada, BenefitPay, OmanNet, UAE instant payments) were left as general knowledge.

---

## 14. Source log (all read 11 Oct 2026, 02:05 to 03:00 IST, unless marked)

| Source | Publisher, date | Used for |
|---|---|---|
| doh.gov.ae/-/media/4EC4514926E74700927E000A09A1AF36.ashx | DoH, Book 10, Feb 2023 (Law 2/2019; Cabinet Res. 32/2020) | §2.2 |
| lw.com client alert 2891 (PDF via WebFetch) | Latham & Watkins, 29 Aug 2021 | §2.2 exceptions |
| trade.gov/market-intelligence/united-arab-emirates-regulations-limit-cross-border-health-data-flows | US ITA, 22 Jan 2024 | §2.2 |
| doh.gov.ae/-/media/78A323607B4C4ACAA58D0C9ACCFB3D59.ashx; ADHICS-FAQ.ashx | DoH, ADHICS v2 May 2024; FAQ v1.3 | §2.4 |
| doh.gov.ae circulars 2026/10, 2026/30, 2026/144 (.ashx) | DoH, 19 Jan, 19 Feb, 28 Jul 2026 | §2.4 |
| dha.gov.ae/uploads/082022/Health Data Protection and Confidentiality Policy_EN | DHA, PP-11, 10 Aug 2022 | §2.3 |
| dha.gov.ae/uploads/102022/NABIDH ... Technical and Operational Standards | DHA, v1.0, Sept 2020 | §2.3 |
| dha.gov.ae/uploads/042024/Guidelines for Patient Consent V1 | DHA, GU-05, 27 Mar 2024 | §2.3 |
| stg.eclaimlink.ae/dhd_codes.aspx; eclaimlink.ae/NoneRegisteredCodingSets.aspx | DHA eClaimLink | §2.5 |
| ada.org/en/publications/ada-store-products/licensing-for-commercial-users | ADA | §2.5 |
| gulfnews.com (basic insurance benefits) | Gulf News, 2 Jan 2025 | §2.5 |
| cigna-me.com Cigna-EBP-Plan-TOB-GIH.pdf | Cigna, undated | §2.5 |
| mof.gov.ae Executive-Regulation-of-Federal-Decree-Law-No-8-of-2017.pdf | MoF, consolidated to 2024 | §2.6 |
| mof.gov.ae Cabinet-Decision-No.-149-of-2026 ... VAT-EN.pdf | MoF, 1 Sep 2026 | §2.6 |
| assets.u.ae Guidance on Zero-Rated and Exempt Supplies | UAE Government, undated | §2.6 |
| pinsentmasons.com/out-law/news/uae-clarifies-vat-treatment-of-business-healthcare-supplies | Pinsent Masons, 31 Oct 2019 | §2.6 |
| mof.gov.ae/einvoicing; MD 243/2025, MD 244/2025, MD 66/2026; programme deck | MoF, page updated 9 Oct 2026; deck 30 Jun 2026 | §2.7 |
| mondaq.com/data-protection/1389892 | Mondaq (Minahil Syed), 16 Nov 2023 | §2.2 PDPL |
| gulfnews.com (Riayati) | Gulf News, 4 Dec 2021 | §2.1 |
| learn.microsoft.com/azure/reliability/regions-list; azure.status.microsoft feed | Microsoft, updated 23 Sep 2026 | §2.9, §9 |
| cloud.google.com/compute/docs/regions-zones | Google, updated 8 Oct 2026 | §9 |
| docs.oracle.com/.../regions.htm | Oracle, undated | §9 |
| vercel.com/docs/regions | Vercel, updated 11 Aug 2026 | §9 |
| fortune.com (Iran attacks on Amazon data centres) | Fortune, Jeremy Kahn, 9 Mar 2026 | §2.9 |
| portal.nphies.sa/ig (index, oral claim, FDI, dental billing) | NPHIES IG v1.0.0, draft 3 Dec 2025 | §3 |
| ia.gov.sa/en/media-center/news/123 | Insurance Authority, 20 Aug 2026 | §3 |
| zatca.gov.sa E-Invoicing_Detailed__Guideline.pdf | ZATCA, v2, May 2023 | §3 |
| clydeco.com/zh/insights/2026/10/sdaia-publishes-draft-amendments-to-the-pdpl | Clyde & Co, 8 Oct 2026 | §3 |
| english.ajel.sa/state-to-bear-vat-on-three-services | Ajel, undated | §3 |
| meinsurancereview.com (Afia repeal, aid 59827) | Middle East Insurance Review, Nov 2025 | §5 |
| practiceguides.chambers.com/.../data-protection-privacy-2026/kuwait | Chambers (GLA & Company), 10 Mar 2026 | §5 |
| accesspartnership.com (Kuwait regulation alert) | Access Partnership, 19 Mar 2024 | §5 |
| dlapiperdataprotection.com (Qatar) | DLA Piper, 17 Jan 2024 | §4 |
| pinsentmasons.com (Qatar privacy law analysis) | Pinsent Masons, 16 Nov 2016 | §4 |
| s.thepeninsula.qa (dental unit closed) | The Peninsula, 22 May 2025 | §4 |
| taxsummaries.pwc.com/Qatar/Individual/Other-taxes | PwC, reviewed 17 Sep 2026 | §4 |
| cms.law (Oman PDPL enforcement) | CMS, 11 Feb 2026 | §6 |
| moh.gov.bh 638240632089048194-regulations.pdf | Bahrain PDPL, official English text | §7 |
| nbr.gov.bh/publications/view/VAT_Healthcare_guide (Arabic PDF) | NBR, v1.2, 31 Mar 2026 | §7 |
| regfollower.com/bahrain-nbr-revises-vat-healthcare-guide | RegFollower, 7 Apr 2026 | §7 |
| meity.gov.in DPDP Rules 2025 (G.S.R. 846(E)) | MeitY, 13 Nov 2025 | §1.1 |
| dciindia.gov.in (home, gazette list, registered dentists); Revised Dentists (Code of Ethics) Regulations 2014 and 2nd amendment 2018 | NDC / DCI, 27 Jun 2014; 5 Sep 2018; notices to 8 Oct 2026 | §1.2, §1.8 |
| barandbench.com (Kerala HC upholds the Act) | Bar & Bench, Praisy Thomas, 27 Nov 2025 | §1.3 |
| aerb.gov.in e-LORA-Diagnostic-Radiology-Guidelines.pdf | AERB, 14 Jul 2016 | §1.4 |
| cbic-gst.gov.in Schedule of GST rates for services.pdf | CBIC, 19 May 2017 | §1.5 |
| cert-in.org.in Directions 28.04.2022; FAQs May 2022 | CERT-In | §1.7 |
| developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization | Meta, undated | §1.6 |
| ghoapi.azureedge.net (HWF_0010, HWF_0011) | WHO GHO, updated 23 Jan 2026 | country market facts |
| six-group.com ISO 4217 list one | SIX, published 17 Sep 2026 | §10 |
| docs/research/ai-agents-2026-10-09/facts.md | this repo, read 9 Oct 2026 | facts-AI |
| scratchpad/proposals-26/facts.md | this session, read 10 Oct 2026 | facts-SD |

Search-only sources (never opened): KPMG and EY on ZATCA Wave 25 (Jul and Aug 2026); Mayer Brown on Saudi transfer rules (9 Oct 2024); Unifonic, D7 and Taqnyat on Saudi SMS; Telerivet and others on UAE "AD-" SMS; Al Tamimi on Kuwait's consumer law; vatupdate on Kuwait VAT (24 Jul 2026); Deloitte and PwC on Oman VAT (2020); Fawtara vendor guides; Oman Observer on Dhamani; QCB and QIB on Fawran (March 2024); ZATCA's January 2023 healthcare guideline (now 404); a business-setup blog naming FANR.
