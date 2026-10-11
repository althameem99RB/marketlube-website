# Rules a pet care business software must respect, India and the Gulf (Wagly, rules stage)

> **Name note (11 Oct 2026):** written under the brief's working name, Wagly. The product is now **Tailora** (Wagly is taken by pet software: `brand.md` §1), so read "Wagly" here as Tailora, "Ask Wagly" as Ask Tailora and "Wagly Voice" as Tailora Voice.

> **Review note (12 Oct 2026):** the independent review opened the primary texts this file could only see as search extracts, and corrected the lines they contradict (the pet shop certificate's five years, the breeders' fee and two years, the owner's duty under the ABC Rules, K-SMART's date, and what Dubai's clinic requirements say about records). §13 lists each page opened, the day, and what it says. Lines not listed there still stand as written on 11 Oct 2026, with the limits §11 names.

**Researched 11 Oct 2026, IST**, for Wagly, the pet care business software Marketlube (a growth partner in Calicut, Kerala) is planning for vet clinics, groomers, boarding and daycare, and pet shops. Planning only: no other file, account or live page was changed.

**This is not legal advice.** It is a research note for planning the product. Each clinic, shop or groomer checks its own duties with its own adviser, accountant and local body.

**Model:** `docs/research/dental-2026-10-11/rules.md` (Odanta). The call and reminder rules (Odanta plan §12.2 and decision C22) are reused, not redone (§8 below).

**Module codes** follow `docs/research/pets-2026-10-11/features.md` §3: TD Today, CA Calendar, PP Pets and parents, CL Clinical, GR Grooming, BD Boarding and daycare, MN Money, ST Stock and pet shop POS, AU Automations, AI Ask Wagly, VO Voice AI receptionist, APP Pet parent app, RP Reports, BR Branches, RL Roles, SG Settings.

---

## How the sources were read (please read this first)

Today the session could not open web pages. Every `curl` request got "CONNECT tunnel failed, response 403" from the network gateway (it blocked awbi.gov.in, egazette.gov.in, indiacode.nic.in, cbic-gst.gov.in, dm.gov.ae, adafsa.gov.ae, moccae.gov.ae, zatca.gov.sa, trai.gov.in and every other host tried), and WebFetch failed on every host with a DNS error, Wikipedia included. Only WebSearch worked.

So I searched with the results limited to official government domains wherever I could. The search tool returns short extracts from those official documents. **That is what "read 11 Oct 2026" means in this file: the official text was seen as a search extract on 11 Oct 2026, not opened and read page by page.** I tagged each line so the difference stays visible:

- **[primary, extract]** words from a government, regulator or platform owner's own page or PDF, seen in a search extract on 11 Oct 2026. The URL is the official document. The extract may be cut short; anything printed on a screen or in a sales page should be checked against the full text first (§11).
- **[reused: Odanta rules.md §x]** taken from `docs/research/dental-2026-10-11/rules.md`, which opened the primary sources on 11 Oct 2026.
- **[reused: facts-AI §x]** taken from `docs/research/ai-agents-2026-10-09/facts.md`, which opened its primary sources on 9 Oct 2026.
- **[secondary]** a news site, law firm, tax adviser or guide, seen in a search extract.
- **[ours]** our reading or our product decision.
- **(general knowledge)** not checked today.

---

## The facts the planner most needs

1. **Every Indian pet shop and dog breeder needs a State Animal Welfare Board registration.** Pet shops: the Prevention of Cruelty to Animals (Pet Shop) Rules, 2018, G.S.R. 844(E), 6 Sep 2018; fee ₹5,000; valid five years (rule 4(11), read 12 Oct 2026: §13); inspected at least once a year (§1.1). Breeders: the Dog Breeding and Marketing Rules, 2017, G.S.R. 496(E), 23 May 2017 (§1.2).
2. **Puppies are microchipped by a registered vet before sale, and no puppy under eight weeks is sold.** Both rule sets ask for a microchip; the breeding rules bar sale under eight weeks and ask for a receipt with a copy kept, plus records (§1.1, §1.2).
3. **Kerala pet dog licences come from the local body and need a rabies certificate.** The Kerala Panchayat Raj (Licensing of Pigs and Dogs) Rules, 1998 ask for a vet's certificate that the dog "has been inoculated against rabies", and the licence runs "till the end of the respective financial year". Edavaka Gram Panchayat today asks for a vaccination certificate, a photo and ₹50 through K-SMART only. Kozhikode Corporation publishes its own "Pets License Application form" (§1.3).
4. **Only a registered veterinary practitioner may practise veterinary medicine** (Indian Veterinary Council Act, 1984, s. 30; offence under s. 57). Kerala vets renew on the Kerala State Veterinary Register every five years or are removed (§1.4).
5. **Vet treatment is GST-exempt in India; most else is taxed.** "Services by a veterinary clinic in relation to health care of animals or birds" is entry 46 of Notification 12/2017-Central Tax (Rate). Grooming, boarding, pet food, accessories and medicines carry GST by item, and some rates moved on 22 Sep 2025 (§1.5).
6. **Indian vet medicines:** shops label animal medicines "Not for human use", then "for treatment of animals only" (the rule's own words, joined in the rule by a dash), keep them apart, and record the animal owner's name and address in the supply register; antibiotics in Schedules H and H1 are sold only on a registered vet's prescription (§1.7).
7. **Dubai:** cats and dogs are registered with the competent department and must hold an approved immunisation card (Local Order No. 11 of 2003, Arts. 67 and 79); vet clinics keep treatment, immunisation, death, autopsy and laboratory records, and a mobile clinic's treatment and vaccination records "should be entered into the designated systems" (§2.1; corrected 12 Oct 2026 from the 2023 text, §13: the line is in the mobile clinic section, and no system is named).
8. **Abu Dhabi:** cats and dogs are registered through TAMM, with the vet clinic uploading the microchip and medical details (Department of Municipalities and Transport) (§2.2).
9. **VAT on vet care:** UAE 5% (vets are not in the zero-rated healthcare list, our reading); Saudi Arabia 15%; Qatar and Kuwait none as of today (§2.4, §3, §4, §5).
10. **WhatsApp may not be used to sell live pets.** WhatsApp's Business Messaging Policy lists "live non-endangered animals excluding livestock" as not allowed, and Meta's Commerce Policy says no "Live animals including livestock and pets". Pet shops can message about food and accessories, never list puppies or kittens for sale (§7.3).
11. **Calls:** Odanta's C22 applies unchanged: AI says it is an AI, says the call is recorded, offers a person, calls 9 am to 6 pm local time, an unanswered pet parent at most once a day and twice a week, never again after a "no", and never a promotional or offer call by AI (§8).

---

## 0. What each country changes in Wagly (one screen)

"Not found" means this stage did not find a rule, not that none exists.

| Need | India (Kerala) | UAE | Saudi Arabia | Qatar | Kuwait |
|---|---|---|---|---|---|
| Pet ID on file (PP) | Microchip for puppies sold by shops and breeders; local dog licence number | Microchip; Dubai registration and immunisation card; Abu Dhabi TAMM registration | Microchip on import and export | Licence for cats and dogs (details not found) | Not found |
| Rabies proof (CL) | Vet's certificate for the local licence | Immunisation card (Dubai); valid rabies vaccine for import | Valid rabies vaccine for export | Rabies certificate for import | Rabies vaccine for import [secondary] |
| Vet licence on documents (CL, RL) | Registration number on name board and prescription papers (VCI code) | Dubai Municipality licensed clinic | MEWA practice licence | Law No. 8 of 1995 (not read) | Not found |
| Who may sell animals (ST) | Registered pet shops and breeders only | Licensed shops (Abu Dhabi inspection guide) | Not checked | Not checked | Not checked |
| Tax on vet treatment (MN) | GST exempt | 5% | 15% | None | None |
| Tax on grooming, boarding, goods (MN) | By item and service; accountant sets | 5% | 15% | None | None |
| Data law for pet parent data (PP) | DPDP Act; duties from 13 May 2027 | PDPL | PDPL (SDAIA) | PDPPL | No general law |
| Marketing SMS window | DLT templates; DND categories | 7 am to 9 pm | Not 8 pm to 8 am [reused] | Consent first | 7 am to 10 pm [reused] |

---

## 1. India and Kerala

### 1.1 Pet shops: the Prevention of Cruelty to Animals (Pet Shop) Rules, 2018

- **Notification.** "GSR No.844(E) dated 06.09.2018", Ministry of Environment, Forest and Climate Change, as cited on the Kerala State Animal Welfare Board's form [primary, extract: ahd.kerala.gov.in/storage/2026/01/Pet-Shop-Rules-Guidelines-and-Notification-Form-New.pdf, read 11 Oct 2026].
- **Registration (Rule 3).** No one may run a pet shop without a certificate of registration from the State Board; existing shops had 60 days to apply, failing which "the State Board or SPCA shall seal the shop" [primary, extract: moef.gov.in/uploads/2017/06/Pet-Shop-rules_3.pdf, read 11 Oct 2026]. That moef.gov.in file is headed "TO BE PUBLISHED IN THE GAZETTE" and may be an earlier version than the final 2018 text; check against the Gazette (§11).
- **Application (Rule 4).** One application per premises, "non-refundable fee of five thousand rupees"; inspection by a Board representative, a veterinary practitioner and an SPCA representative [primary, extract: same moef.gov.in file]. Kerala's form also lists "Rs.5000/- (Five thousand only)" [primary, extract: Kerala form above].
- **Validity.** **Five years** (corrected 12 Oct 2026): "A certificate of registration issued by the State Board shall be valid for a period of five years, and may be renewed upon an application being made to the State Board together with a fee of five thousand rupees" (rule 4(11)); renewal applied for at least thirty days before expiry (rule 5); not transferable (rule 4(12)) [primary, read in full 12 Oct 2026: AWBI's copy of G.S.R. 844(E), §13]. The "two years" this file first printed came from the 2016 draft on moef.gov.in. Inspected "at least once a year" [primary, extract: the moef.gov.in file; not re-read].
- **Display and receipts (Kerala form).** The registration certificate and the list of species sold are displayed prominently; each sale has a receipt, with a second copy kept at the shop [primary, extract: Kerala form above].
- **Health and microchips.** Only pets certified healthy in writing by a registered vet may be offered for sale (Rule 7(2)(k)); puppies sold in pet shops are microchipped by a veterinary practitioner, and "each pet shop shall have a functional micro-chip reader within the premises" (rule 7(16), read 12 Oct 2026: §13); an incurable animal is euthanised humanely by a registered vet and the shop keeps the records (Rule 7(9)) [primary, extract: AWBI veterinary officers' handbook, awbi.gov.in/uploads/regulations/174073572092VO_HandBook.pdf, read 11 Oct 2026]. A secondary source adds that every pet shop must have a working microchip reader [secondary, indiafilings.com].
- **Online sale.** The definition of a pet shop was extended to "online platforms over which the sale and purchase of pet animals is carried out" [secondary, search summary citing the rules text].
- **Records (rule 8, read 12 Oct 2026).** A record book in Form V of breeders and suppliers (name, address, contact, date, number, breed or species), and a record in Form VI of customers and the animals they bought (§13).
- **Not found:** how many years a pet shop must keep its sale and health records (§11).

**[ours] Wagly:** the shop's SAWB registration number and expiry on every animal sale receipt, with a renewal reminder 45 days ahead (30 days plus a margin); an animal cannot be marked "for sale" until a registered vet's health certificate and, for puppies, a microchip number are attached; a sale receipt prints in two copies (or one PDF plus a stored copy); a euthanasia record type signed by a vet.

### 1.2 Dog breeders: the Dog Breeding and Marketing Rules, 2017

- **Notification.** Ministry of Environment, Forest and Climate Change, G.S.R. 496(E), 23 May 2017 [secondary: Odisha's gazette reproducing it, and casemine.com]. The English text is on AWBI's site: awbi.gov.in/uploads/regulations/163310016236Dog Breeding and Marketing English.pdf [primary, extract, read 11 Oct 2026].
- **Registration (rules 3 and 4).** Breeding and selling dogs needs a certificate of registration from the State Animal Welfare Board, displayed in the establishment; inspectors may revoke it after a hearing [primary, extract: AWBI handbooks above]. **Fee and validity (corrected 12 Oct 2026):** the application carries "a non-refundable fee of five thousand rupees" (rule 4(2)), and the certificate "shall be valid for a period of two years, and may be renewed upon an application being made to the State Board together with a fee of five thousand rupees" (rule 4(9)) [primary, read in full 12 Oct 2026: AWBI's copy of G.S.R. 496(E), §13].
- **Sale.** "pups less than eight weeks in age are not sold; dogs over six months in age are not sold without first being sterilised" unless sold to another licensed breeder [primary, extract: AWBI documents above].
- **Microchips and records.** Breeding stock and pups over three months microchipped by a veterinary practitioner; each pup sold microchipped; treatment and vaccination records kept; a receipt for each sale with a copy kept with the chip number and buyer details; individual dog records (microchip number, parentage, birth and sale dates, buyer) kept for at least eight years unless the Board extends this for an investigation: "All records maintained by the breeder under these rules shall be kept at least for a period of eight years" (rule 9(5), read 12 Oct 2026: §13). No pup under eight weeks is sold (rule 8(1)(a)). Buyers get written feeding, vaccination and deworming details [secondary, The Better India and CJ Memorial Trust].
- **Annual report.** AWBI asks states for a consolidated report each year under Rule 11 [secondary, search summary of an AWBI circular].

**[ours] Wagly:** a "breeder" setting that adds litters, parentage, microchip at the right age, an age check that blocks a sale before eight weeks, a sterilisation check for dogs over six months, a buyer pack (receipt, vaccination and deworming card, feeding notes) and a "keep 8 years" hold on breeding records.

### 1.3 Local body dog licences and rabies vaccination (Kerala)

- **The state rule for panchayats.** The Kerala Panchayat Raj (Licensing of Pigs and Dogs) Rules, 1998 (read in full 12 Oct 2026: §13). **A licence is needed only where the panchayat has decided so:** "A Village Panchayat may decide by resolution that no person shall, from the date as may be specified, rear or keep dogs or pigs in the Village Panchayat area without a licence" (rule 3(1)). Then the applicant must "produce a certificate obtained from a veterinary surgeon certifying that the dog has been inoculated against rabies" (rule 4(3)); the licence runs "till the end of the respective financial year" and is renewed before it ends, each for ten rupees (rules 4(1), 4(6)); a dog got later is applied for within one month (rule 4(2)); keeping a dog without a licence is fined up to ₹250 on conviction, and up to ₹50 a day while it goes on (rule 5) [primary: the Kerala government's law manual, panchayatwiki.lsgkerala.gov.in/Panchayat:Repo18/Law_Manual_Page0647 and Page0648].
- **A panchayat today.** Edavaka Gram Panchayat (page dated 19 May 2026): those who keep dogs as pets must get a K-SMART licence issued online; a vaccination certificate, a photo of the dog and ₹50; application online only through K-SMART [primary, extract: edavakapanchayat.lsgkerala.gov.in/en/node/39, read 11 Oct 2026]. K-SMART was opened to all 941 grama panchayats on **10 April 2025** (corrected 12 Oct 2026; the "after 4 Apr 2025" this file first printed was not found on the panchayat's site) [secondary, read 12 Oct 2026: PTI in The Week, 10 Apr 2025, §13].
- **Kozhikode Corporation.** Publishes a "Pets License Application form" (file dated 12 Apr 2022) [primary, extract: kozhikodecorporation.lsgkerala.gov.in/en/node/638, read 11 Oct 2026]. Its documents list, fee and validity were not visible (§11).
- **Thiruvananthapuram Corporation** has a "Draft By-Law for Pet Licensing in TMC area" [primary, extract: tmc.lsgkerala.gov.in/en/draft-law-pet-licensing-tmc-area/1323]. **Thodupuzha Municipality** asked all dog keepers to register under the municipality Act, citing a High Court ruling [primary, extract: prdlive.kerala.gov.in, tag "dog license"].
- **The High Court.** In August 2021 the Kerala High Court directed the six corporations (Thiruvananthapuram, Kollam, Kochi, Thrissur, Kozhikode, Kannur) to register and license pet dogs [secondary, Onmanorama, 12 Aug 2021]. A 2022 state report said a mass anti-rabies vaccination of owned dogs had started in all local bodies [secondary, search summary]. No 2025 or 2026 order was found.
- **Pet owners' duty, nationally.** The Animal Birth Control Rules, 2023 (G.S.R. 193(E), 10 Mar 2023) replaced the ABC (Dog) Rules, 2001; "In case of pet animals, the owner of the animal shall be responsible for the deworming, immunisation and sterilisation" (rule 8(1)), and pet animals are "dogs owned and kept indoor by individuals" (rule 7(1)) [primary, read in full 12 Oct 2026: AWBI's copy of the Gazette text, §13. The Parliament answer this file first cited, RS2938, does not carry rule 8]. Rule 20 puts feeding of community animals on resident welfare associations and local bodies, and is under challenge in the Bombay High Court [primary, extract: AWBI's copy of the Bombay High Court order, read 11 Oct 2026]. The 2001 rules also made pet dog owners responsible for "licensing" [primary, extract: panchayatwiki.lsgkerala.gov.in, ABC (Dogs) Rules 2001 page].
- **State vaccination fee (old).** The Animal Husbandry Department's Right to Service list shows "Rs.25/ animal" for a preventive anti-rabies vaccination certificate [primary, extract: ahd.kerala.gov.in, older page]. Not re-checked as current.

**[ours] Wagly:** a "local licence" block on each dog (local body, licence number, valid till, usually 31 March for panchayat licences), a reminder in February and March, a rabies certificate PDF that carries the vet's name, State council registration number, vaccine batch and date and the microchip number if any, and a one-tap "send certificate" to the pet parent for their K-SMART upload. Wagly does not apply to K-SMART for anyone.

### 1.4 Vets: the Indian Veterinary Council Act, 1984 and the Kerala State Veterinary Council

- **Who may practise (s. 30).** No person other than a registered veterinary practitioner shall "practise veterinary medicine in any State"; a State may let holders of certain diplomas (veterinary supervisor, stockman, stock assistant) give "minor veterinary services" only under a registered vet's supervision and direction [primary, extract: indiacode.nic.in/bitstream/123456789/4220/1/THE_INDIAN_VETERINARY_COUNCIL_ACT_1984.pdf, read 11 Oct 2026].
- **Offence (s. 57).** After the transition period, no person other than a registered practitioner or a person permitted under s. 30 "shall practise veterinary medicine or render minor veterinary services"; falsely using the title is fined up to ₹1,000 on first conviction and up to six months or ₹5,000 or both later [primary, extract: same file].
- **Code of ethics.** The VCI's "Standards of Professional Conduct, Etiquette and Code of Ethics for Veterinary Practitioners" Regulations, 1992: a name board may show the name, recognised qualifications, speciality and the registration number, the same details that appear on prescription papers; soliciting clients by advertising that claims unearned superiority, and publishing patient cases or thank-you letters in non-professional media, are treated as unethical [primary, extract: vci.dahd.gov.in/sites/default/files/IVPR/VCI-Code-of-Ethics-Regulations-1992 (1).pdf, read 11 Oct 2026; the scan is partly garbled, so check the wording, §11].
- **Kerala renewal.** The Kerala State Veterinary Council Rules, 1991 (Rules 27 and 28) and a February 2026 notification: registered vets renew their entry every five years, and a defaulter's name "shall stand removed from the Register" until the fee and fine are paid; the Council's notice set the last date as 1 Apr 2026, and an urgent notice later said renew "on or before 10/05/2026" [primary, extract: ksvc.kerala.gov.in home page and "Renewal of registration of Registered Veterinary Doctors", read 11 Oct 2026]. The two dates are both on the Council's site; the later one reads as an extension (our reading).

**[ours] Wagly:** every vet user carries a council (VCI or State), registration number and renewal date; only a "registered vet" role can sign a prescription, a vaccination or health certificate, a microchip implant record or a euthanasia record; para-vet roles can record "minor" tasks only with a supervising vet named; the registration number prints on Rx and certificates; an alert when a vet's renewal date passes. Review and testimonial automations default to private feedback, and publishing a case story is left to the vet (VCI code).

### 1.5 GST: vet treatment against grooming, boarding and goods

- **Vet treatment is exempt.** Notification No. 12/2017-Central Tax (Rate), 28 Jun 2017, serial number 46 under heading 9983, nil rate: services by a veterinary clinic in relation to health care of animals or birds; the entry was substituted by Notification 32/2017 of 13 Oct 2017 [primary, extract: cbic-gst.gov.in/hindi/pdf/central-tax-rate/Notification12-CGST.pdf and the GST Council's compilation gstcouncil.gov.in/sites/default/files/2024-02/12-exemption_cgst-01.04.2019-revised.pdf, read 11 Oct 2026]. The quoted words of the entry were seen in secondary sources, not the extract of the official PDF (§11).
- **Grooming, boarding, training.** No exemption was found. Secondary sources disagree: one classifies cosmetic grooming and boarding at 18%; a 2021 forum answer says pet kennels, grooming and training fall in heading 9986 at nil [secondary, casahuja.com Dec 2025; taxtmi.com forum]. [ours] Do not hard code; the business's accountant sets each service's rate.
- **Pet food.** CBIC's GST rates FAQ: dog and cat food is heading 2309 at 18% under the residual entry [primary, extract: cbic-gst.gov.in/gst-rates-faq.html]. This FAQ predates the 22 Sep 2025 reform; whether 2309 moved to 5% was not confirmed (§11).
- **Medicines and devices.** The 56th GST Council (3 Sep 2025): "all other drugs and medicines" from 12% to 5%, 33 lifesaving drugs to nil, and "all medical devices, instruments, apparatus used in medical, surgical, dental and veterinary uses" to 5%, from 22 Sep 2025 [primary, extract: pib.gov.in PRID 2163555 and gstcouncil.gov.in FAQ, read 11 Oct 2026]. Whether veterinary medicines in heading 3004 are inside the "drugs and medicines" cut was not stated in the extracts (§11).
- **Our software.** GST 18% on Wagly's fee, which a business making only exempt supplies usually cannot claim back [reused: Odanta rules.md §1.5]. A vet clinic that also sells food and grooming makes taxable supplies too, so it may claim part [ours; accountant decides].

**[ours] Wagly:** a tax code per service and per stock item (HSN or SAC, rate, exempt or taxable), shipped with "vet treatment: exempt (entry 46)" and every other line blank until the accountant fills it; one invoice can mix exempt and taxable lines and prints both totals.

### 1.6 Pet parent data: the DPDP Act 2023 and DPDP Rules 2025

Reused from Odanta rules.md §1.1 and facts-AI §1.5, which read the Act and the Rules (G.S.R. 846(E), dated 13 Nov 2025). PIB announced the Rules as notified on 14 Nov 2025 with "an 18-month phased compliance timeline" [primary, extract: pib.gov.in PRID 2190014, read 11 Oct 2026]. No later DPDP amendment was found today (MeitY's 2026 notifications in the extracts were to the IT Rules, 2021) [primary, extract: meity.gov.in].

- **Dates.** Most duties from **13 May 2027**; consent managers from 13 Nov 2026 [reused: Odanta rules.md §1.1].
- **What is personal data in a pet business** [ours]: the Act covers "data about an individual" (s. 2(t)) [reused: facts-AI §1.5]. The pet's own record (breed, weight, vaccines) is not about an individual by itself, but once linked to the pet parent's name, phone and address, the whole file is processed as personal data. Treat it all that way.
- **Notice and consent** (s. 5, s. 6, Rule 3): an itemised notice, specific purposes, withdrawal as easy as giving consent [reused: facts-AI §1.5]. Data a person "voluntarily provided" may be used for that purpose (s. 7(a)), which covers booking and reminders for the visit they asked for [reused: facts-AI §1.5; our reading].
- **Marketing** (offers, win-back, birthday wishes for the pet) needs its own consent per channel, separate from care reminders [ours].
- **Children.** A pet parent under 18 needs verifiable parental consent (s. 9). The health exemption in the Fourth Schedule covers clinical establishments giving health services "to the child" [reused: Odanta rules.md §1.1]; a vet clinic does not treat the child, so the exemption does not help [ours]. Default: accounts for adults only; a minor is recorded under a parent.
- **Rights and breaches.** Grievances answered within 90 days (Rule 14(3)); breaches to each person and to the Board, detail within 72 hours (Rule 7); logs kept at least one year (Rules 6(1)(e), 8(3)) [reused: Odanta rules.md §1.1].
- **Rule 65 overlap.** Where a clinic supplies medicines, the Drugs Rules require the owner's name and address in the register (§1.7); that is a legal duty that justifies keeping it [ours].

### 1.7 Vet medicines (brief)

- **Label and storage.** "(20) The medicines for treatment of animals kept in a retail shop or premises shall be labelled with the words 'Not for human use' [dash] 'for treatment of animals only'", kept in a cupboard or drawer reserved for them or a part of the premises closed to customers [primary, extract: cdsco.gov.in, Drugs Rules, 1945 (2022 and 2024 consolidations), read 11 Oct 2026]. The parent rule number was not visible in the extract (§11). The rule joins the two phrases with a dash, shown here as [dash] to keep this file free of dashes.
- **Records.** The supply register shows "the name and address of the owner of the animal if the drug supplied is for veterinary use" (Rule 65) [primary, extract: same CDSCO file].
- **Schedule H and H1.** Antibiotics are in Schedules H and H1 and "are required to be sold by retail only under the prescription of a Registered Veterinary Practitioner" [primary, extract: dahd.gov.in/sites/default/files/2024-10/LS3287.pdf, a Parliament answer, read 11 Oct 2026]. No other preparation may be supplied in place of a Schedule H, H1 or X item on a prescription (Rule 65(11A)) [primary, extract: CDSCO file].
- **Not covered here:** drug licences for a clinic pharmacy and the H1 register's retention period (§11).

**[ours] Wagly:** stock items carry a "veterinary only" flag that prints the label line on dispensing slips, and a Schedule H or H1 flag that blocks sale at the pet shop counter (ST) without a prescription by a registered vet in the system; the dispensing record stores the owner's name and address, the pet, the drug, batch and quantity.

---

## 2. United Arab Emirates

### 2.1 Dubai (Dubai Municipality)

- **Registration and immunisation.** Local Order No. (11) of 2003 Concerning Public Health and Community Safety: Art. 79, a keeper of any cat or dog registers it with the Competent Department and fits an identification collar; Art. 67, a keeper has animals immunised and obtains "an immunisation card approved by the Competent Department"; Art. 80, dogs on a collar and leash in public places and not on beaches or in public parks; the 2003 fee schedule lists registration at 10.00 per dog or cat [primary, extract: dlp.dubai.gov.ae/Legislation Reference/2003/Local Order No. (11) of 2003 Concerning Public Health.html, read 11 Oct 2026]. The bylaw was amended by Administrative Resolution No. (263) of 2024; whether that changed these articles was not checked (§11).
- **Today's service.** Dubai Municipality's registration service lets owners "register, microchip, and update the records of cats and dogs" (H1 2026 report) [primary, extract: dm.gov.ae/nearly-183700-veterinary-services-delivered-in-h1-2026/, read 11 Oct 2026].
- **Vet clinic rules.** Dubai Municipality's "Technical and health requirements for establishing and operating Veterinary Clinic" (versions dated 2023, 2024 and 2025): applies to all establishments licensed to treat animals in Dubai; minimum staff two vets, one assistant and one worker (plus a lab technician with a lab); records of treatment, immunisation, death, autopsy and lab tests, disposal of narcotic and restricted medicines, signed owner declaration forms and medicine purchase invoices; clinics "enter all treatment and vaccination records into the designated electronic system" and report communicable and epidemic diseases; a mobile clinic needs a permanent clinic licence first and may not do general anaesthesia surgery [primary, extract: dm.gov.ae/wp-content/uploads/2025/10/veterinary-clinic.pdf and the 2023 and 2024 versions, read 11 Oct 2026].

**[ours] Wagly (Dubai):** owner declaration (consent) forms per procedure with e-signature; death, autopsy and lab records as record types; a controlled-medicine disposal log; a "notifiable disease" flag on a diagnosis that opens a task to report; an export of vaccinations and treatments in a format the clinic can enter into Dubai Municipality's system. The name and interface of that system were not found (§11), so Wagly must not claim a link to it.

### 2.2 Abu Dhabi (registration through TAMM)

- **Who runs it.** Abu Dhabi's cat and dog registration is run by the Department of Municipalities and Transport (DMT) through TAMM, "a centralised database for owners and their microchipped pets"; owners "visit their chosen clinic to register their cats and dogs"; establishments can register animals and transfer ownership; at launch "no registration fees until further notice", a one-year grace period for existing individual owners and six months for establishments [primary, extract: dmt.gov.ae/en/Media-Centre/News/The-Department-of-Municipalities-And-Transport-Urges-The-Public-To-Register-Their-Cats-And-Dogs, read 11 Oct 2026].
- **Transfers.** TAMM's "Transfer Animal Ownership Between Individuals and Establishments" needs UAE PASS and an existing animal registration certificate [primary, extract: tamm.abudhabi, read 11 Oct 2026].
- **Shops.** DMT's "Pets, Ornamental Fish and Bird Shops Inspection Guidelines" (V.1 2023) lists cats and dogs as needing microchips [primary, extract: dmt.gov.ae, read 11 Oct 2026].
- **Dates.** Registration became mandatory from 3 Feb 2025 with a grace period; the grace period for individuals ended 3 Feb 2026 and fines now apply [secondary, Khaleej Times, Aug 2026; Gulf News]. The fine amount was not confirmed (§11).
- **ADAFSA.** The search found ADAFSA's animal identification rule (Regulation No. (4) of 2010) covers camels, sheep, goats and cows, and its clinics serve livestock [primary, extract: adafsa.gov.ae]. No ADAFSA pet registration service was found; the pet scheme sits with DMT [ours].

**[ours] Wagly (Abu Dhabi):** "TAMM registration done" status, certificate number and date per pet; a task for the clinic to upload microchip and medical details in TAMM by hand; no claim of a TAMM connection.

### 2.3 Federal rules: dogs, dangerous animals and imports (MOCCAE)

- **Federal Law No. (22) of 2016 Regulating the Possession of Dangerous Animals:** no person may possess a dog without a licence from the competent authority; dog registers hold the owner's details, the dog's origin, the microchip number and the vaccination record; Annex 2 lists banned breeds (including pit bull types, mastiffs, Tosa, Rottweilers, Dobermans, Presa Canario and Boxers); domestic and hybrid pet cats are outside the dangerous Felidae list [primary, extract: uaelegislation.gov.ae/en/legislations/1162/download and its Annexes, read 11 Oct 2026].
- **Import of cats and dogs (MOCCAE):** an import permit before import, valid 90 days; a permanent microchip whose number matches the health and vaccination papers; a valid rabies vaccine, first dose not before 12 weeks of age; a rabies titre of at least 0.5 IU/ml for animals from high-risk countries, valid 365 days while the vaccine stays valid; personal import of no more than two cats, two dogs, or a dog and a cat a year [primary, extract: moccae.gov.ae/en/services/import-permit-pets, read 11 Oct 2026].

**[ours] Wagly:** the breed list as a warning on a new dog's profile in the UAE (not a block; the clinic decides); a "travel" record that holds the microchip number, rabies dates, titre result and date, and an expiry alert at 365 days.

### 2.4 VAT and data in the UAE

- **VAT.** Standard rate 5% since 1 Jan 2018; supplies are standard rated, zero rated or exempt [primary, extract: mof.gov.ae/vat and tax.gov.ae Taxable Person Guide, read 11 Oct 2026]. The healthcare zero rate covers care "necessary for the treatment of the Recipient" by a "doctor, nurse, technician, dentist, or pharmacy, licensed by the Ministry of Health and Prevention or by any other competent authority" [reused: Odanta rules.md §2.6]. [ours] Vets are not named and a pet is not the recipient, so vet services, grooming, boarding, food and accessories are 5%. No FTA text on vets was found (§11).
- **Pet parent data.** The PDPL (Federal Decree-Law No. 45 of 2021) needs consent except listed cases and lets people stop direct marketing [reused: facts-AI §2.3]. [ours] Federal Law No. 2 of 2019 (the health data law that keeps human health data in the UAE) is about health services for people; we found nothing that extends it to animal records, so in-country hosting is not forced by that law. It is still the safer default for UAE clients, and the hosting notes in Odanta rules.md §2.9 apply.
- **Messages.** Marketing calls 9 am to 6 pm, at most once a day and twice a week after no answer, no call after a refusal, no Do Not Call Register numbers (Cabinet Resolution No. 56 of 2024, Art. 5(3)) [primary, extract: moet.gov.ae and uaelegislation.gov.ae/en/legislations/2519, read 11 Oct 2026; reused: facts-AI §2.1]. Marketing SMS "between 7 AM and 9 PM UAE time" [primary, extract: tdra.gov.ae/en/FAQs, read 11 Oct 2026].

---

## 3. Saudi Arabia

- **Who regulates.** MEWA's General Directorate of Animal Resources Services issues practice licences for vets and vet assistants and licenses clinics and pharmacies [primary, extract: mewa.gov.sa/en/Ministry/Agencies/AgencyLivestock/Departments/Pages/dept2.aspx, read 11 Oct 2026]. A mobile vet clinic licence needs a valid clinic operating licence [primary, extract: my.gov.sa service b02031022].
- **Pets.** Import and export: dogs and cats "identified with an electronic chip or other identification means"; a valid rabies vaccine for export; a health certificate from a MEWA-accredited clinic confirming the animal is free of disease, "especially rabies and toxoplasmosis"; permits through the Anaam platform; an import permit valid 30 days; exit and return within 60 days [primary, extract: mewa.gov.sa "Pets Importing procedures" and "Conditions for exporting pets" PDFs, read 11 Oct 2026]. No rule for registering pets that live in the Kingdom was found (§11).
- **VAT.** 15% from 1 Jul 2020 [primary, extract: zatca.gov.sa guideline and news 342, read 11 Oct 2026]. The citizen zero rate on private healthcare is for people [reused: Odanta rules.md §3; ours for its not reaching vets]. E-invoicing (Fatoora, Wave 25 by 1 Feb 2027) as in Odanta rules.md §3.
- **PDPL.** Direct marketing needs prior consent documented so it can be verified; a way to stop at any time that is as simple as opting in; the sender clearly identified; sensitive data may not be used for marketing even with consent [primary, extract: dgp.sdaia.gov.sa Implementing Regulation, Legal Support FAQ and Guide, read 11 Oct 2026]. The article numbers were not clear in the extracts (§11). Draft amendments under consultation to 5 Nov 2026 would require storage in the Kingdom [reused: Odanta rules.md §3].

---

## 4. Qatar

- **Who regulates.** The Ministry's Department of Animal Resources handles animal control, veterinary supervision and pet import permits; "there is licensing system for cats and dogs in Qatar"; a rabies certificate is required for imports [primary, extract: Hukoomi, portal.www.gov.qa "Pets & Animal Control", read 11 Oct 2026]. The page still names the former Ministry of Municipality and Environment; the ministry today is the Ministry of Municipality (general knowledge). How to apply, fees and microchip rules were not found (§11).
- **Laws.** Law No. 1 of 1985 on Animal Health and Law No. 8 of 1995 on Practising Veterinary Medicine are on Al Meezan [primary, extract: almeezan.qa, titles only]. Their content was not read.
- **VAT.** The General Tax Authority's investors guide says Qatar "has not applied the Value Added Tax (VAT)" [primary, extract: gta.gov.qa/en/investors-guide, read 11 Oct 2026; undated page]. PwC, reviewed 17 Sep 2026, also says no VAT in force [reused: Odanta rules.md §4]. **Verified as no VAT today, as far as these sources go.**
- **Data.** PDPPL: prior consent for electronic marketing (Art. 22) [reused: Odanta rules.md §4, secondary].

---

## 5. Kuwait

- **Who regulates.** The Public Authority of Agriculture Affairs and Fish Resources (PAAAFR) issues pet import permits through a local agent; one permit a year per person [secondary, pet travel guides]. A Gulf News report describes a ban on commercial import of dogs and cats [secondary, not dated in the extract]. PAAAFR's own pet pages were not found; Kuwait's e-government site showed only fish permits [primary, extract: e.gov.kw]. Pet licences from the municipality were mentioned only by a guide (§11).
- **VAT.** None: "VAT and Excise Tax are not yet introduced in Kuwait" [secondary, PwC GCC Indirect Tax News Roundup Q4 2025, published 2026]; the 2026 to 2030 fiscal plan leaves it out [reused: Odanta rules.md §5, search only]. **No VAT today as far as these sources go, but no Kuwaiti government page was seen (§11).**
- **Data and messages.** No general data protection law; commercial messages only 7 am to 10 pm through licensed providers [reused: Odanta rules.md §5].

---

## 6. Bahrain and Oman

Not in this stage's scope. Odanta rules.md §6 and §7 cover their data and VAT rules for clinics; pet rules there were not researched.

---

## 7. Reminder and messaging rules

### 7.1 India: SMS through DLT and DND

- The business registers as a sender (principal entity) with its headers and each content template on the DLT platform (TRAI TCCCPR 2018) [reused: facts-AI §1.1].
- DND categories include "health" and "consumer goods and automobiles" [reused: facts-AI §1.1]. [ours] Whether TRAI or the telcos treat vet care as "health" is not stated; a promotional grooming or food offer goes as a promotional message with consent, whatever the category.
- Follow-up on an enquiry within seven days of a written or digital enquiry kept as proof [reused: facts-AI §1.3].

### 7.2 UAE, Saudi Arabia, Qatar, Kuwait

UAE marketing calls and SMS windows in §2.4. Saudi Arabia: prior consent and an easy stop for marketing (§3); "-AD" SMS senders and no marketing SMS 8 pm to 8 am [reused: Odanta rules.md §3, secondary]. Qatar: prior consent for electronic marketing (§4). Kuwait: 7 am to 10 pm (§5).

### 7.3 WhatsApp (pet specific)

- **Template categories.** A utility template "Must be non-promotional" and specific to or requested by the user; any promotional element makes it marketing [reused: Odanta rules.md §1.6]. [ours] Vaccine due, deworming due, appointment confirmations, "Bruno is ready for pick-up", boarding check-in and check-out, and payment notes are utility. Grooming offers, food discounts, "book now and save", pet birthday greetings and win-back are marketing and need opt-in.
- **No live animal sales.** The WhatsApp Business Messaging Policy lists "live non-endangered animals excluding livestock" among things not allowed; Meta's Commerce Policy page "Land, Animals, and Animal Products" lists "Live animals including livestock and pets" as not allowed [primary, extract: business.whatsapp.com/policy and facebook.com/policies_center/commerce/animals, read 11 Oct 2026]. The commerce page may be old; the messaging policy was last updated 23 Sep 2026 [reused: facts-AI §3.1].
- **AI on WhatsApp.** A business's own assistant is allowed; general-purpose AI assistants as the product are not (Meta terms §4.7) [reused: facts-AI §3.1].
- **Opt-in** before contacting people, and a path to a person when automation answers [reused: facts-AI §3.1].

### 7.4 Our product defaults for messages [ours]

- Consent per channel (WhatsApp, SMS, email, calls, AI calls), stored with date, wording and source.
- Care reminders and marketing are separate switches; one stop word ends all marketing on every channel.
- Animals for sale never appear in WhatsApp templates or catalogs; pet shop messages cover food, accessories and services only.
- SMS carries the pet's name, the visit and the time, not a diagnosis.

---

## 8. AI calls (reused from Odanta, plus pet notes)

**Reused from Odanta plan.md §12.2 and decision C22** (`docs/research/dental-2026-10-11/plan.md`, read 11 Oct 2026), which rest on Odanta rules.md §8 and facts-AI §1.3, §1.4 and §2.1:

- **C22, unchanged:** outgoing calls 9 am to 6 pm local time; an unanswered person called at most once a day and twice a week; never again after a "no"; **no promotional or offer calls by AI**; answering incoming calls follows the business's hours. (The UAE's marketing-call rule used as the floor everywhere.)
- **The AI must say it is an AI** at the start, with the business's name (never "Wagly"), say the call is recorded and why, offer a person at any point, and hand over when asked or unsure. No Indian or Gulf rule found requires the AI line [reused: facts-AI §1.4]; we do it anyway.
- **India:** an AI placing calls makes "A2P calls"; the business declares A2P calling and its number ranges to its telecom provider (TRAI Third Amendment, 18 Sep 2026; from mid-November 2026 at the earliest); undeclared calls count as spam; an AI answering incoming calls is not placing A2P calls (our reading) [reused: facts-AI §1.3, §1.4].
- **UAE:** service calls inside 9 am to 6 pm, recording announced; marketing calls follow Cabinet Resolution No. 56 of 2024 [reused: Odanta plan §12.2; primary extract in §2.4].
- **Saudi Arabia, Qatar, Kuwait:** AI calling off until the business's adviser confirms (no call rule found) [reused: Odanta plan §12.2].

**Pet specific notes [ours]:**
- **What an AI call may be for:** a booked visit, a vaccine or deworming that the pet parent asked to be reminded about, a boarding pick-up, a lab result ready (never the result itself), a bill. Never a grooming offer, food discount or any sale.
- **Never about an animal for sale.** The AI does not offer puppies or kittens, matching §7.3.
- **No vet advice by AI.** The AI does not say what is wrong with a pet or what to give it; only a registered vet may practise (IVC Act s. 30). Words like "vomiting", "bleeding", "not eating", "seizure", "poison", "bite" hand the call to staff at once, with the clinic's emergency number read out.
- **Rabies and bites.** A caller reporting a dog bite to a person is handed to staff at once and told to seek medical care; the AI does not give rabies advice [ours].

---

## 9. What Wagly must do, rule by rule

"Core" means always on for every customer. "Setting" means on or off per business, country or type.

| Rule | Source | What Wagly does | Core or setting |
|---|---|---|---|
| Pet shop registered with the SAWB, 5 years, ₹5,000, inspected yearly | Pet Shop Rules 2018, Rules 3 and 4 (§1.1) | SAWB number and expiry in shop settings; printed on sale receipts; renewal reminder 45 days ahead | Setting (pet shop, India) |
| Only vet-certified healthy animals for sale; puppies microchipped by a vet | Pet Shop Rules 2018, Rule 7(2)(k), 7(16) (§1.1) | Block "for sale" without a vet certificate and, for puppies, a chip number | Setting (pet shop, India) |
| Receipt for each sale, copy kept | Kerala SAWB form (§1.1); Dog Breeding Rules (§1.2) | Two-copy receipt; stored copy linked to the animal and buyer | Core (when selling animals) |
| No pups under 8 weeks; dogs over 6 months sterilised before sale | Dog Breeding Rules 2017 (§1.2) | Age and sterilisation checks block the sale | Setting (breeder, India) |
| Breeding records kept 8 years | Dog Breeding Rules 2017, rule 9(5) (§1.2) | No delete of breeding records for 8 years | Setting (breeder, India) |
| Dog licence from the local body where it has decided so, with a rabies certificate, till 31 March | Kerala Panchayat Raj (Licensing of Pigs and Dogs) Rules 1998, rules 3 and 4; K-SMART (§1.3) | Licence block per dog; February and March reminders; rabies certificate PDF to share (the licence block and its reminder are "later" on the page's coverage table; the certificate is in the core) | Setting (Kerala) |
| Pet owner responsible for vaccination, deworming, sterilisation | ABC Rules 2023, Rule 8 (§1.3) | Vaccine and deworming schedules with reminders to the pet parent | Core |
| Only registered vets practise | IVC Act 1984, ss. 30, 57 (§1.4) | "Registered vet" role signs Rx, certificates, chip and euthanasia records; para-vet tasks need a named supervising vet | Core |
| Registration number on name board and prescription | VCI Code of Ethics 1992 (§1.4) | Vet's council and number on Rx and certificates | Core |
| Kerala vets renew every 5 years | KSVC Rules 1991, Rules 27 and 28 (§1.4) | Renewal date per vet; alert after it passes | Setting (Kerala) |
| No case stories or thank-you letters in non-professional media | VCI Code of Ethics 1992 (§1.4, to verify) | Review requests go to private feedback first; publishing is the vet's choice | Core (default), Setting (to change) |
| Vet treatment GST-exempt; other lines taxed by item | Notification 12/2017-CT(R), entry 46; GST Council 56th meeting (§1.5) | Tax code per service and item; mixed invoices; accountant sets rates | Core |
| Animal medicines labelled and stored apart; owner name and address in register | Drugs Rules 1945, Rule 65 (§1.7) | "Veterinary only" flag prints the label line; dispensing record keeps owner details | Core (clinics that dispense) |
| Schedule H and H1 antibiotics only on a registered vet's prescription | Drugs Rules 1945; DAHD answer (§1.7) | Counter sale blocked without a vet Rx in the system | Core (clinics and shops that sell medicines) |
| Notice, consent, withdrawal, grievances in 90 days, breach in 72 hours | DPDP Act 2023; DPDP Rules 2025 (§1.6) | Privacy notice at sign-up; consent per channel and purpose; request log; breach runbook | Core |
| Pet parents under 18 need parental consent | DPDP Act s. 9 (§1.6) | Accounts for adults; minors recorded under a parent | Core |
| SMS sender and templates on DLT | TRAI TCCCPR 2018 (§7.1) | Templates written in DLT format; sender ID per business | Setting (India) |
| Dubai cats and dogs registered; immunisation card | Local Order 11/2003, Arts. 67, 79 (§2.1) | Registration number and immunisation card per pet | Setting (Dubai) |
| Dubai clinics keep treatment, immunisation, death, autopsy and laboratory records; report disease; keep owner declarations (a mobile clinic's records go into "the designated systems") | DM vet clinic requirements, release 5.0 of 18 Jan 2023, §§5.16, 8, 9.7 (§2.1, §13) | Export of vaccines and treatments; notifiable disease task; signed declaration forms | Setting (Dubai) |
| Abu Dhabi cats and dogs registered via TAMM by the clinic | DMT and TAMM (§2.2) | TAMM status and certificate per pet; upload task | Setting (Abu Dhabi) |
| Dog licence; banned breeds; dog register with chip and vaccines | Federal Law 22/2016 (§2.3) | Breed warning; chip and vaccine record per dog | Setting (UAE) |
| Pet import: permit 90 days, chip, rabies after 12 weeks, titre ≥ 0.5 IU/ml | MOCCAE (§2.3) | Travel record with titre date and 365-day alert | Setting (UAE) |
| VAT 5% (UAE), 15% (Saudi Arabia); none in Qatar and Kuwait | MoF/FTA; ZATCA; GTA (§2.4, §3, §4, §5) | Country tax pack; TRN or VAT number on invoices where VAT applies | Setting (by country) |
| Marketing: prior consent, easy stop, sender named (Saudi Arabia) | PDPL and Implementing Regulation (§3) | Consent record per channel; one-tap stop; business name in every message | Core (Saudi Arabia), good practice everywhere |
| Marketing calls 9 am to 6 pm; once a day, twice a week; DNCR (UAE) | Cabinet Resolution 56/2024 (§2.4) | C22 call rules for every call | Core |
| Marketing SMS 7 am to 9 pm (UAE) | TDRA FAQ (§2.4) | Send window per country | Core |
| No live animals sold through WhatsApp | WhatsApp Business Messaging Policy; Meta Commerce Policy (§7.3) | Animals for sale never in templates or catalogs | Core |
| Utility templates must not promote | Meta template categories (§7.3) | Care reminders and offers built as separate templates | Core |
| AI says it is an AI; recording notice; person on request; no offer calls by AI | Odanta plan §12.2, C22 (§8) | Fixed AI opening line; handover; promotional AI calls cannot be switched on | Core |
| A2P calls declared to the telecom provider (India) | TRAI Third Amendment 2026 (§8) | AI outgoing calls off until the business confirms the declaration | Setting (India) |

---

## 10. Safe wording for pages and posts

- "Wagly keeps each pet's vaccines, deworming and microchip number in one place, and sends the pet parent a reminder before each one is due."
- "For Kerala dogs, Wagly reminds the pet parent before the local body licence runs out and shares the rabies certificate they need for K-SMART." Never "Wagly renews your licence" or "connected to K-SMART".
- "Only vets registered with a veterinary council can sign prescriptions and certificates in Wagly."
- "Each service and product carries its own tax setting. Vet treatment is set as GST-exempt; your accountant confirms the rest before go-live."
- "Our AI assistant says it is an AI, says the call is recorded, and hands over to your team when asked. It only calls about visits, reminders and bills, never with offers."
- Never "AWBI approved", "DM approved", "TAMM integrated", "MEWA certified" or any similar claim.

---

## 11. Things I could not verify

1. **No page could be opened today.** Every primary line above is a search extract. Before anything is printed or shown to a customer, the full texts must be read (the gateway blocked curl with HTTP 403 and WebFetch failed on DNS for every host).
2. **Pet Shop Rules 2018 final Gazette text:** read 12 Oct 2026 (§13) for the fee, the five years, the microchip and reader (rule 7(16)) and the record books (rule 8). Still open: the record retention period for shops; the online platform clause (secondary only).
3. ~~Dog Breeding and Marketing Rules 2017: the registration fee and validity; the eight-year record period.~~ Read 12 Oct 2026 (§13): ₹5,000, two years, eight years.
4. **Kozhikode Corporation's** pet licence documents, fee and validity; whether a Kerala municipality or corporation licence runs to 31 March like a panchayat one; the Kerala Municipality Act rule behind it.
5. **The exact wording of entry 46** of Notification 12/2017-CT(R) as substituted in October 2017; the GST rate on pet food (2309) and on veterinary medicines (3004) after 22 Sep 2025; the correct SAC and rate for grooming, boarding and training (sources disagree: nil or 18%).
6. **VCI Code of Ethics 1992:** the advertising and name board clauses (the scan is garbled); whether a newer VCI code exists.
7. **Drugs Rules:** the rule number for the "Not for human use" label; the drug licence a vet clinic needs to dispense; the Schedule H1 register's retention period.
8. **Dubai:** whether Administrative Resolution No. 263 of 2024 changed Arts. 67, 79 or 80; today's registration fee; the name of the "designated electronic system" for vet records and whether private clinics register and microchip in it.
9. **Abu Dhabi:** the fine for an unregistered pet; whether fees now apply.
10. **UAE VAT on vet services:** no FTA statement found; our reading is 5%.
11. **UAE health data law and animal records:** our reading that Federal Law No. 2 of 2019 does not cover pets; not confirmed by any authority.
12. **Qatar:** how a cat or dog licence is applied for, its fee and any microchip rule; the content of Law No. 8 of 1995 on practising veterinary medicine.
13. **Kuwait:** PAAAFR's own pet rules, the commercial import ban's date, and any municipality pet licence. Kuwait "no VAT" rests on PwC and a search result, not a government page.
14. **Saudi Arabia:** any rule to register or microchip pets living in the Kingdom; the PDPL article numbers for marketing; any MEWA rule on vet records.
15. **India DND:** whether vet care counts as the "health" category for TRAI preferences.
16. **Meta Commerce Policy page date:** the animals page may be old; the messaging policy (23 Sep 2026) says the same for non-livestock animals.

---

## 12. Source log (all seen 11 Oct 2026 as search extracts unless marked)

| Source | Publisher | Used for |
|---|---|---|
| ahd.kerala.gov.in/storage/2026/01/Pet-Shop-Rules-Guidelines-and-Notification-Form-New.pdf | Kerala State Animal Welfare Board / Animal Husbandry Department | §1.1 |
| moef.gov.in/uploads/2017/06/Pet-Shop-rules_3.pdf | MoEFCC | §1.1 |
| awbi.gov.in/uploads/regulations/174073572092VO_HandBook.pdf; 167749848446AWBI Veterinary Handbook.pdf; 174073569382IO_HandBook_compressed.pdf | Animal Welfare Board of India | §1.1, §1.2 |
| awbi.gov.in/uploads/regulations/163310016236Dog Breeding and Marketing English.pdf | AWBI (Gazette text) | §1.2 |
| panchayatwiki.lsgkerala.gov.in (Law Manual Pages 0647, 0648; ABC (Dogs) Rules 2001) | Kerala LSGD | §1.3 |
| edavakapanchayat.lsgkerala.gov.in/en/node/39 (19 May 2026) | Edavaka Gram Panchayat | §1.3 |
| kozhikodecorporation.lsgkerala.gov.in/en/node/638 | Kozhikode Corporation | §1.3 |
| tmc.lsgkerala.gov.in/en/draft-law-pet-licensing-tmc-area/1323 | Thiruvananthapuram Corporation | §1.3 |
| prdlive.kerala.gov.in/news/tag/dog-license | Kerala PRD | §1.3 |
| dahd.gov.in/sites/default/files/2025-04/RS2938.pdf; dahd.gov.in/sites/default/files/2024-10/LS3287.pdf | DAHD (Parliament answers) | §1.3, §1.7 |
| indiacode.nic.in/bitstream/123456789/4220/1/THE_INDIAN_VETERINARY_COUNCIL_ACT_1984.pdf | India Code | §1.4 |
| vci.dahd.gov.in/sites/default/files/IVPR/VCI-Code-of-Ethics-Regulations-1992 (1).pdf | Veterinary Council of India | §1.4 |
| ksvc.kerala.gov.in (home; renewal notice) | Kerala State Veterinary Council | §1.4 |
| cbic-gst.gov.in/hindi/pdf/central-tax-rate/Notification12-CGST.pdf; gstcouncil.gov.in 12-exemption_cgst-01.04.2019-revised.pdf | CBIC; GST Council | §1.5 |
| cbic-gst.gov.in/gst-rates-faq.html | CBIC | §1.5 |
| pib.gov.in PRID 2163555; gstcouncil.gov.in/sites/default/files/2025-09/faq_0.pdf | PIB; GST Council (Sep 2025) | §1.5 |
| pib.gov.in PRID 2190014; meity.gov.in 2026 notices | PIB (14 Nov 2025); MeitY | §1.6 |
| cdsco.gov.in Drugs Rules, 1945 (2022 and 2024 consolidations) | CDSCO | §1.7 |
| dlp.dubai.gov.ae Local Order No. (11) of 2003 | Dubai Legislation Portal | §2.1 |
| dm.gov.ae H1 2026 report; dm.gov.ae vet clinic requirements (2023, 2024, 2025 PDFs) | Dubai Municipality | §2.1 |
| dmt.gov.ae registration news; DMT shop inspection guidelines V.1 2023; tamm.abudhabi transfer service | Abu Dhabi DMT; TAMM | §2.2 |
| adafsa.gov.ae Regulation No. (4) of 2010 | ADAFSA | §2.2 |
| uaelegislation.gov.ae/en/legislations/1162 (Federal Law 22/2016 and Annexes) | UAE Legislation | §2.3 |
| moccae.gov.ae/en/services/import-permit-pets | MOCCAE | §2.3 |
| mof.gov.ae/vat; tax.gov.ae Taxable Person Guide (June 2018) | MoF; FTA | §2.4 |
| moet.gov.ae (Cabinet Resolution 56 of 2024 text and news); tdra.gov.ae/en/FAQs | Ministry of Economy and Tourism; TDRA | §2.4 |
| mewa.gov.sa (Animal Resources Services; pet import and export PDFs); my.gov.sa services | MEWA | §3 |
| zatca.gov.sa (rate guideline; news 342) | ZATCA | §3 |
| dgp.sdaia.gov.sa (Implementing Regulation; Legal Support; Guide) | SDAIA | §3 |
| portal.www.gov.qa Pets & Animal Control; almeezan.qa | Hukoomi; Al Meezan | §4 |
| gta.gov.qa/en/investors-guide | General Tax Authority, Qatar | §4 |
| e.gov.kw (PAAF services) | Kuwait Government Online | §5 |
| business.whatsapp.com/policy; facebook.com/policies_center/commerce/animals | WhatsApp; Meta | §7.3 |
| docs/research/dental-2026-10-11/rules.md and plan.md §12.2 | this repo, read 11 Oct 2026 | reused |
| docs/research/ai-agents-2026-10-09/facts.md | this repo, read 11 Oct 2026 (its sources read 9 Oct 2026) | reused |

Secondary sources seen in search only: Onmanorama (12 Aug 2021); Khaleej Times and Gulf News on Abu Dhabi registration (2025, 2026); PwC tax summaries and GCC roundup Q4 2025; The Better India and CJ Memorial Trust on the breeding rules; indiafilings.com on microchips; casahuja.com and taxtmi.com on grooming GST; pettravel.com and expatexchange.com on Kuwait imports; casemine.com on the breeding rules' notification.

---

## 13. Re-read at source on 12 Oct 2026 (the independent review)

Each page below was opened and read on 12 Oct 2026 (IST), by page fetch or by downloading the document and reading its text. "Corrected" means a line in this file, the page or a post said something else before.

| Source (as opened) | What it says | Used in |
|---|---|---|
| Kerala Panchayat Raj (Licensing of Pigs and Dogs) Rules, 1998: panchayatwiki.lsgkerala.gov.in/Panchayat:Repo18/Law_Manual_Page0647 and Page0648 | Rule 3(1): a village panchayat "may decide by resolution" that dogs need its licence from a date it sets. Rule 4(1): application with the dog's age, colour and breed and ten rupees. 4(2): one month for a dog got later. 4(3): the vet's rabies certificate. 4(6): valid to the end of the financial year. Rule 5: fine up to ₹250, and ₹50 a day. **Corrected:** the licence is conditional on the panchayat's resolution; the fine | §1.3, P1 |
| Edavaka Grama Panchayat, "License is mandatory", 19 May 2026: edavakapanchayat.lsgkerala.gov.in/en/node/39 | Pet dog keepers must get a K-SMART licence issued online; a vaccination certificate, a photo of the dog and ₹50; online only | §1.3, P1 |
| Kozhikode Corporation, "Pets License Application form", posted 12 Apr 2022: kozhikodecorporation.lsgkerala.gov.in/en/node/638 | A form to download; no fee or validity on the page | §1.3, P1 |
| Thiruvananthapuram Corporation, "Draft By-Law for Pet Licensing in TMC area", posted 16 Oct 2021: tmc.lsgkerala.gov.in/en/draft-law-pet-licensing-tmc-area/1323 | A draft by-law as a PDF of council minutes | §1.3, P1 |
| PTI in The Week, 10 Apr 2025: theweek.in/wire-updates/national/2025/04/10/mes7-kl-k-smart-panchayats.html | The Chief Minister "inaugurated the statewide rollout of K-SMART services"; "all 941 grama panchayats, 152 block panchayats, and 14 district panchayats". **Corrected:** 10 April 2025, not "after 4 April 2025" | §1.3, P1 |
| Animal Birth Control Rules, 2023, G.S.R. 193(E), 10 Mar 2023, AWBI's copy: awbi.gov.in/uploads/regulations/167956418266ABC Rule 2023.pdf (41 pages) | Rule 7(1): "Pet animals – dogs owned and kept indoor by individuals". Rule 8(1): "In case of pet animals, the owner of the animal shall be responsible for the deworming, immunisation and sterilisation." **Corrected:** the source (the Parliament answer RS2938 does not carry rule 8) | §1.3, P1, P3 |
| Prevention of Cruelty to Animals (Pet Shop) Rules, 2018, G.S.R. 844(E), 6 Sep 2018, AWBI's copy: awbi.gov.in/uploads/regulations/178420279435The Prevention of Cruelty to Animals (Pet Shop Rules) Rules, 2018.pdf (30 pages) | Rule 4(2): fee ₹5,000. Rule 4(11): valid five years, renewal ₹5,000. Rule 7(16): every puppy microchipped by a veterinary practitioner; a working reader in every shop; only microchipped puppies sold. Rule 8: record books in Forms V and VI. **Corrected:** five years, not two | §1.1 |
| Prevention of Cruelty to Animals (Dog Breeding and Marketing) Rules, 2017, G.S.R. 496(E), 23 May 2017, AWBI's copy: awbi.gov.in/uploads/regulations/163310016236Dog Breeding and Marketing English.pdf (14 pages) | Rule 4(2): fee ₹5,000. Rule 4(9): valid two years. Rule 8(1)(a): no pup under eight weeks sold. Rule 9(5): records kept at least eight years. **Corrected:** "not confirmed" is now confirmed | §1.2 |
| Dubai, Local Order No. (11) of 2003, on the Dubai legislation portal: dlp.dubai.gov.ae (Legislation Reference, 2003) | Art. 67(3): an "immunisation card approved by the Competent Department". Art. 79: "a keeper of any cat or dog must register it with the Competent Department" and fit an identification collar. Art. 80: no dogs on beaches or in public parks; collar and lead in any public place. The page shows the 2003 text; Local Order No. 2 of 2004 amends the Order | §2.1, the page, P2 |
| Dubai Municipality, "Technical and health requirements for establishing and operating Veterinary Clinic", Doc Ref. DM-PHSD-CP01.03-GU23, release 5.0, 18 Jan 2023: dmpmedia.dm.gov.ae/uploads/2023/03/... (11 pages) | Scope: "All establishments licensed to treat animals of all kinds in the Emirate of Dubai". §5.16: report communicable and epidemic diseases. §6.1.2: a comprehensive or specialised clinic needs at least 2 vets, 1 assistant, 1 worker; §6.2.2: a primary clinic at least one vet. §8.2 to 8.5: the records. §9.2: no mobile clinic licence without a permanent clinic licence. §9.7 (mobile clinics): "all treatment and vaccination record should be entered into the designated systems". **Corrected:** the "electronic system" line is the mobile clinic's, the systems are not named, and the two-vet team is one class of clinic, not every clinic. The 2024 and 2025 versions on dm.gov.ae could not be opened (the site sends them to its home page) | §2.1, the page's UAE cell, P2 |
| Dubai Municipality news, 20 Jul 2026: dm.gov.ae/nearly-183700-veterinary-services-delivered-in-h1-2026/ | "pet registration services that enable owners to register, microchip, and update the records of cats and dogs"; nearly 183,700 veterinary services in the first half of 2026 | §2.1, P2 |
| Abu Dhabi Department of Municipalities and Transport, notice of 14 Jan 2025: dmt.gov.ae (Media Centre, "…Urges The Public To Register Their Cats And Dogs") | TAMM "provides a centralised database for owners and their microchipped pets"; owners visit their chosen clinic; establishments register and transfer ownership; "no registration fees until further notice"; one year's grace for existing owners, six months for establishments; the service set to launch on 3 February | §2.2, P2 |
| Google Play Console Help, "Get started with Play Console": support.google.com/googleplay/android-developer/answer/6112435 | "There is a US$25 one-time registration fee". **Corrected** on the page: Google's fee is one-time, not yearly | the page's extras |
| Apple, developer.apple.com/support/enrollment | "The Apple Developer Program annual fee is 99 USD" | the page's extras |
| Razorpay, razorpay.com/pricing | "2% per successful transaction"; GST on the platform fee 18%; UPI: zero MDR, the 2% platform fee applies | P4 |
| TRAI, Press Release No. 119/2026, 18 Sep 2026: trai.gov.in/sites/default/files/2026-09/PR_No119of2026.pdf (seen as a search extract of the PDF) | Entities using application-to-person (automated) calls declare that use and their numbers to their telecom provider in advance | §8, P3 |

Not opened on 12 Oct 2026, so the page and the posts no longer rest on them: Dubai Municipality's 2024 and 2025 clinic requirement PDFs; hukoomi.gov.qa's page on licensing cats and dogs (HTTP 403); any Kuwaiti government page on pets; TAMM's ownership transfer page; the vendors' own price pages for P4 (Capterra's listings were seen as search extracts only); the Veterinary Council of India's 1992 regulations (P1 no longer cites them).
