# Pet care business software: name check, what people search, who ranks, the gaps, and the page plan (SEO)

**Researched 11 Oct 2026 for the pet care business software proposal (working name "Wagly", recommended name "Faunly", see below).** Planning only: nothing in the repo, the live site or any account was changed. Model: `docs/research/dental-2026-10-11/seo.md`. Rules: `docs/SEO-PRACTICES.md`, `docs/SEO-KEYWORDS.md`, `docs/CONTENT-AUTHORING.md`.

**How this was done, and its limits (read this first).**

- All searches were made with WebSearch on 11 Oct 2026. WebSearch is a US index that returns a short list of results and a summary. **It is not Google's order and not a Gulf or India view.** Every "who ranks" list below is "seen in web search, read 11 Oct 2026", not a ranking position.
- Opening pages directly did not work this run: WebFetch failed on DNS for every host tried (wagly.com, wagly.in, apps.apple.com, play.google.com, trademarks.justia.com, gleanmark.com), and curl through the proxy got a 403 (also for Google autocomplete). So facts below come from search result titles and summaries. Each one is tagged **[search]** (seen in a search result summary, page not opened), **[repo]** (already in this repo) or **[verify]** (must be read at the source before it goes on a page).
- **No search volumes.** No Keyword Planner run has covered pet, vet, grooming, boarding or pet shop phrases (checked `docs/research/keyword-planner/` and `keyword-universe.csv`: no matches). Every phrase here is **volume not measured**. Section 8 lists the phrases for the next Keyword Planner run.

---

## Name check

> **Decision (the build session, 11 Oct 2026): Tailora.** The brief's rule is "If it is taken by pet or vet software, use Tailora, then Faunly." Wagly is taken by pet software (below), so the build moved to Tailora. Tailora's uses below are a tailoring app, a pet goods brand that a second search could not confirm, a GitHub storefront concept and an empty developer account: none is pet or vet software, so by the brief's test Tailora stands. This file's advice to go on to Faunly is kept as founder decision W1 (`plan.md` §11), with the reasons in `brand.md` §1. The rest of this file now writes Tailora.

### Wagly (WAG-lee): taken in pet care, do not use

| # | Clash | What it is | Where seen | Date seen |
|---|---|---|---|---|
| 1 | **US trademark WAGLY, Reg. No. 5061161** (Serial 86980164) | Standard character mark, owner Wagly, Inc. (Laguna Beach, CA per one aggregator; Bellevue, WA per another). Filed 16 Apr 2015, registered 11 Oct 2016. Covers pet boarding, pet day care, pet hotel and pet grooming services. Class 43 per Justia; classes 43 and 44 per Gleanmark (the sources disagree) | [Justia](https://trademarks.justia.com/869/80/wagly-86980164.html), [Gleanmark owner page](https://gleanmark.com/owner/waglyinc), [Trademarkdir](https://trademarkdir.com/owner/wagly-inc) [search; verify on USPTO TSDR] | read 11 Oct 2026 |
| 2 | US WAGLY, Serial 86599209, Reg. No. 5291464 | Class 35 (advertising, business services, retail), **cancelled** | same aggregators [search] | read 11 Oct 2026 |
| 3 | **Wagly Veterinary Hospital and Pet Campus** | A US pet business: vet hospital, boarding, daycare, grooming, training. First campus Bellevue, WA (2016), then Tustin and Rancho Santa Margarita, CA (2017). Site listed as wagly.com | [LinkedIn](https://www.linkedin.com/company/wagly), [425 Business](https://www.425business.com/news/wagly-launches-full-service-pet-campus-in-bellevue/article_f223971b-f5c8-5af7-997c-5e02ac187b76.html), [Pet Age, 1 Mar 2017](https://www.petage.com/wagly-opens-first-northern-california-facility/), [CB Insights](https://www.cbinsights.com/company/wagly), [CVMA jobs profile](https://jobs.cvma.net/profile/wagly-vet-hospital-and-pet-campus/1380403/) [search] | read 11 Oct 2026; status in 2026 not confirmed |
| 4 | **wagly.in**, "Wagly, the app for every dog parent" | A free app for dog owners, built in India: walks, vaccines, feeding, training, emergency help, a directory of rescue NGOs | [wagly.in](https://www.wagly.in/) [search, page not opened] | read 11 Oct 2026 |
| 5 | **Apple App Store: "Wagly - Pet Health Record"**, id 6753634600 | Vaccine and health record app for dogs and cats | [App Store](https://apps.apple.com/us/app/wagly-pet-health-record/id6753634600) [search] | read 11 Oct 2026 |
| 6 | **wagly.pet**, "Wagly, your pet's health record" | Pet health record web app, premium plan in euros, part of profits to shelters (the share is given as 50% in one place and 25% in another) | [wagly.pet](https://www.wagly.pet/en), [features](https://www.wagly.pet/en/features) [search] | read 11 Oct 2026 |
| 7 | **Google Play: "Wagly"**, package com.wagly.app | Keeps dog parents in touch with their dog daycare in real time | [Google Play](https://play.google.com/store/apps/details?id=com.wagly.app&hl=en) [search] | read 11 Oct 2026 |
| 8 | wagly.shop | A shop under the name; contents not seen | [wagly.shop](https://wagly.shop/) [search] | read 11 Oct 2026 |
| Near | Wagzly (mobile grooming software, [wagzly.com](https://www.wagzly.com/), [Google Play developer](https://play.google.com/store/apps/developer?id=Wagzly)); Wag! (US dog walking app); WAGLYNDRIC (US application, class 28 pet toys, filed 8 Oct 2024) | Confusingly close in the same trade | [search] | read 11 Oct 2026 |

India, WIPO and UAE: a web search for a Wagly mark in IP India, the WIPO Global Brand Database and the UAE register found nothing, and found no class 9 or 42 filing. That is **not** a clean search: the registers themselves could not be opened (section "How this was done"). [verify]

**Verdict on Wagly:** at least three live pet products use the exact name (an Indian dog app, a pet health record app on the App Store, a daycare app on Google Play), plus a registered US mark for pet boarding and grooming and a US vet and pet campus business. Our product is pet software in India and the Gulf, the same market as wagly.in. **Do not use Wagly.** It would also never rank for its own name against wagly.in, wagly.pet and the App Store listing.

### Tailora: taken as software and as a pet brand, do not use

| Clash | What it is | Where seen | Date seen |
|---|---|---|---|
| Tailora app ([usetailora.com](https://www.usetailora.com/)) | "Business App for African Tailors and Fashion Designers": orders, customers, measurements, payments. Software for small businesses, so the same class 9 and 42 space | [search] | read 11 Oct 2026 |
| Tailora pet products ([tailoraclub.com](https://tailoraclub.com/)) | Search summary describes smart toys, feeding products, a bath tool and a travel water bottle for pets (a second search could not confirm the site) | [search, verify] | read 11 Oct 2026 |
| TAILORA pet storefront on GitHub ([tailora-pets](https://github.com/grandhotelcallaosport-com/tailora-pets)) | "Premium pet essentials, accessories, grooming, travel" storefront concept | [search] | read 11 Oct 2026 |
| Apple developer "Tailora" ([App Store developer page](https://apps.apple.com/au/developer/tailora/id994936978)) | A developer account by that name, no apps listed now | [search] | read 11 Oct 2026 |
| Trademarks | No exact TAILORA mark found in the US results; many TAILOR marks (clothing). [verify in WIPO and IP India] | [Justia results](https://trademarks.justia.com/879/13/tailor-87913875.html) [search] | read 11 Oct 2026 |

**Verdict on Tailora:** a software product for small businesses already uses it, and a pet brand appears to. It also reads as "tailor" (clothing), which hurts a pet product. **Do not use.**

### Faunly (FAWN-lee): no clash found, recommended

| Check | Result | Date |
|---|---|---|
| Web search "Faunly" (extended) | Only a rare surname (MyHeritage, Ancestry) and "faun" pages. No company, product or app | read 11 Oct 2026 |
| Web search "Faunly" app, software or pet | No app by that name. Nearest: **Faunio**, a pet care and reminders app on the App Store ([id 6755713202](https://apps.apple.com/us/app/pet-care-and-reminders-faunio/id6755713202)); **Furly**, a pet care tracker on Google Play ([com.furly.furly](https://play.google.com/store/apps/details?id=com.furly.furly&hl=en_US)); Faunify, a Minecraft mod | read 11 Oct 2026 |
| Trademarks (web search for Faunly, faunly.com, faunly.in) | No FAUNLY mark found. Near: FOUNOULY (US Serial 90598450, filed 23 Mar 2021, animal carriers and leashes, by Guangzhou Tao World Trading); FAVLY (US Reg. 5481417, marketing and online shopping); FAUNA (US, abandoned) | read 11 Oct 2026 |
| Domains | faunly.com and faunly.in returned no pages in search. Ownership not checked (WHOIS not reachable) [verify] | 11 Oct 2026 |

**Recommendation: Faunly.** Reasons, in plain words:

1. **No one uses it** in any search we could run, unlike Wagly (eight uses, three in pet apps) and Tailora (two businesses).
2. **It says "animals"** (fauna) without saying only "dog", so it fits a vet clinic, a cat groomer, a bird shop and a boarding kennel. "Wag" names point at dogs only and are crowded (Wag!, Wagzly, Wagify, Wagr, Wag N' Wash).
3. **It is short and easy:** two syllables, six letters, said the way it is spelled. It reads simply in Malayalam (ഫോൺലി) and Arabic (فونلي) [check with a native speaker before locking].
4. **It can rank for its own name** once the page is live, because nothing else holds "Faunly".
5. **Risk to watch:** Faunio and Furly are pet reminder apps with a similar sound. They are not identical marks, but before launch the founder should run the exact word in [IP India public search](https://tmrsearch.ipindia.gov.in/) (classes 9, 42 and 44), the [WIPO Global Brand Database](https://branddb.wipo.int/) and the [USPTO search](https://tmsearch.uspto.gov/), check the UAE Ministry of Economy register, and buy faunly.com or faunly.in if free. **[verify before the name is printed anywhere]**

If Faunly fails any of those checks, the fallback is to make up a new word in the same pattern (two syllables, no "wag", "paw", "pet" or "vet" prefix, since those are crowded) and repeat this check. The rest of this file writes **Faunly**; swap the name if the founder chooses differently.

---

## The answer in brief

1. **Demand: volume not measured.** No Keyword Planner data exists for any pet phrase. Section 8 lists 48 phrases for one run.
2. **India: directories and lists own the heads.** "veterinary practice management software India" returns Capterra India product pages, VetPMS, Pemilyy, VETport, Doctors App lists, a Codingclave "9 Tested" list, Techjockey, SoftwareSuggest, SourceForge and Slashdot. Grooming and boarding searches are almost all Capterra and GetApp listings of foreign tools.
3. **Kerala, Kochi and Calicut: almost empty.** The only Kerala vet software seen is **VetQure** (Thiruvananthapuram, founded 2019 or 2020, the sources disagree). "pet clinic software Kochi / Calicut" returned no Kerala pet software at all, only IndiaMART lists and national vendors.
4. **Gulf: one regional vendor and global directories.** VetlinkPRO (New Zealand, offices in Dubai and Riyadh, Arabic) is the only Gulf-linked vet software seen. Grooming and boarding in the Gulf show Capterra UAE listings (DatCog, Petsoft, GrooMore, Reservation.Studio, PetManager) and consumer booking apps (Pawly Care and Petbook in Kuwait, Bookmypet in the UAE and Saudi Arabia). Arabic searches return custom-build requests on Mostaql, not products.
5. **Nobody sells one system for all four pet businesses with a local face.** Happy Pet Tech splits by business (Happy Grooming, Happy Boarding, Happy Medical, Happy Stores); PetBoard (India) is boarding and daycare first, priced from ₹199; Animal Friends OS is USD. None names Kerala, a local body dog licence, Dubai Municipality registration or the Pet Shop Rules 2018.
6. **The gaps are local rules and money.** 0 software pages seen mention: Kerala's dog licence on K-SMART, Dubai Municipality's yearly tag and rabies rule, India's Pet Shop Rules 2018 (₹5,000 fee, 5 year certificate, record book), WhatsApp's new per-message prices, or a rupee cost for the whole stack.
7. **Architecture: one product page, posts for places.** `/proposals/pet-care-management-software`, never a page per city or country.

---

## 1. What people search, by cluster

All phrases: **volume not measured**. "Seen" means the phrase was searched on 11 Oct 2026 and the listed sites came back.

### 1.1 Vet clinic and veterinary practice management software

| Phrase family | Intent | Who comes back (read 11 Oct 2026) | Gap |
|---|---|---|---|
| veterinary practice management software india · vet clinic software india · veterinary software india · pet clinic management software | product, comparison, price | Capterra India product pages (V-Tech Platinum, Vetmaster, Care, Assisi, Pemilyy), [VetPMS](https://vetpms.com/vetpms-demo.php), [VETport India launch](https://vetport.com/VETport-Launched-in-India), [Techjockey](https://www.techjockey.com/category/veterinary-software), [SourceForge India](https://sourceforge.net/software/veterinary-practice-management/india/), [Slashdot India](https://slashdot.org/software/veterinary/in-india/), [SoftwareSuggest](https://www.softwaresuggest.com/veterinary-software), [Codingclave "9 Tested"](https://codingclave.com/guides/best-veterinary-clinic-software-india-2026), [Pemilyy's own list](https://pemilyy.com/best-veterinary-software-india), [JGD Health](https://www.jgdhealth.com/pets/), [Doctors App lists](https://www.doctorsapp.in/blog/top-10-veterinary-clinic-management-software-in-india) | Mostly lists and directories. Prices seen: Pemilyy from ₹15,000 a year (Capterra); Koko ₹999 to ₹3,500 a month per location (Codingclave only, Codingclave sells custom builds, so not neutral); V-Tech from $150 [search]. No page links the clinic to grooming, boarding and a shop in one system |
| vet clinic software kerala · veterinary software kerala · pet clinic software kochi / calicut / kozhikode | local product | [VetPMS](https://vetpms.com/vetpms-demo.php), [VetQure profile](https://prospeo.io/c/vetqure-revenue) (Thiruvananthapuram), [Latrexa](https://latrexa.com/hospital/pet-pulse-veterinary-clinic-wellness-center) clinic directory pages, a KSUM startup page, [IndiaMART Kozhikode](https://m.indiamart.com/kozhikode/application-software-packages.html), Doctors App | **Almost empty.** No Kerala page names the dog licence, Malayalam messages, or Gulf owners of Kerala pets. No Kochi or Calicut vendor |
| veterinary clinic software dubai · vet software uae · veterinary practice management software uae | product, local | [Zoftwarehub VetlinkPRO (en-ae)](https://zoftwarehub.com/en-ae/products/vetlinkpro/overview), [Capterra UAE](https://www.capterra.ae/directory/30617/veterinary/pricing/free/software) (ZooVET €28 a user, VetCloud £99, Provet, VitusVet, PetsApp), a Paragraph.xyz guide, a PetsFirst app | No AED price, no Dubai Municipality registration, no UAE VAT or e-invoicing note for vet bills |
| veterinary software saudi arabia · vet clinic software riyadh | product, local | [Zoftwarehub VetlinkPRO (en-sa)](https://zoftwarehub.com/en-sa/products/vetlinkpro/overview), a [Haraj listing](https://haraj.com.sa/en/11187837671/Veterinary_Centers_and_Clinics_Management_Program/) for a Saudi system (Dammam), Capterra UAE ([Clinic Ware](https://www.capterra.ae/software/99969/clinic-ware)) | No ZATCA e-invoicing note for vet clinics; no SAR price |
| veterinary clinic software qatar · kuwait | product, local | [Creativity (Kuwait) Gulf Pets Clinic project](https://creativity.com.kw/projects/gulf-pets-clinic), [Capterra UAE VetlinkSQL](https://www.capterra.ae/reviews/150969/vetlinksql), [Slashdot Middle East](https://slashdot.org/software/veterinary-practice-management/in-middle-east/) | No Qatar or Kuwait vendor page; no QAR or KWD price; KWD three decimals not mentioned |
| برنامج ادارة عيادة بيطرية (vet clinic management program, Arabic) | build, product | [Mostaql](https://mostaql.com/project/577226) project requests (one asks for a vet system "approved by ZATCA" in Saudi Arabia), a [Veynity portfolio](https://mostaql.com/portfolio/3616508-veynity) | Buyers are posting build requests: a custom-build offer fits. Needs a native Arabic writer before any Arabic page |

### 1.2 Pet grooming software

| Phrase family | Intent | Who comes back (read 11 Oct 2026) | Gap |
|---|---|---|---|
| pet grooming software india · dog grooming software · grooming salon software | product, price | Capterra India: [Happy Grooming](https://www.capterra.in/software/1075781/Happy-Grooming) (from $7 a month, Razorpay and WhatsApp), [Groomsoft](https://www.capterra.in/software/129785/groomsoft), [PetGroomingPro](https://www.capterra.in/software/1095213/PetGroomingPro), [My Pet Groomer](https://www.capterra.in/software/1091349/My-Pet-Groomer), [Groomy](https://www.capterra.in/software/182614/groomy), [PetManager](https://www.capterra.in/software/145510/petmanager), Pet Grooming Stack | All directory listings of mostly foreign tools. No rupee cost of a whole salon stack (software, payments, WhatsApp, billing) |
| pet grooming software dubai · grooming salon booking uae | product | [Capterra UAE grooming directory](https://www.capterra.ae/directory/30845/pet-grooming/software?page=3), [Capterra global](https://www.capterra.com/pet-grooming-software/), [Groomer.io](https://get.groomer.io/), [MoeGo](https://moego.pet/pet-grooming-software), [EsyPet](https://www.capterra.com/p/10030343/EsyPet/), [Tuft Pro](https://apps.apple.com/dk/app/tuft-pro/id6738158063), [Booking Ninjas](https://www.bookingninjas.com/solutions/commercial/pet-grooming-salon) | No Dubai or UAE grooming software vendor; no AED, Arabic or VAT detail |
| pet grooming software saudi / qatar / kuwait | product | Consumer apps: [Pawly Care](https://apps.apple.com/qa/app/pawly-care/id6478694616) (Kuwait), [Petbook Kuwait](https://apps.apple.com/us/app/-/id6476278399), [Bookmypet](https://hunted.space/product/bookmypet) (UAE and Saudi), [Salonist](https://salonist.io/cs/en/ct/mobile-pet-grooming/in/qa-al-rayyan/a/luaib) | The Gulf has marketplaces for owners, not systems for salons |

### 1.3 Pet boarding, daycare and kennel software

| Phrase family | Intent | Who comes back (read 11 Oct 2026) | Gap |
|---|---|---|---|
| pet boarding software · kennel software · kennel management software · dog daycare software | product, comparison | [DaySmart Pet](https://www.daysmart.com/pet/?p=40), [MoeGo boarding](https://moego.pet/pet-boarding-software), [Fitgap kennel list](https://us.fitgap.com/search/kennel-software), [GetApp KennelPlus](https://www.getapp.co.uk/software/106329/kennelplus), [Guideflow list](https://www.guideflow.com/blog/dog-boarding-software), [G2 kennel category](https://www.g2.com/categories/kennel), [Time To Pet](https://www.timetopet.com/facility-software) | US and UK tools; vaccine checks shown as a feature, never tied to a local rule |
| dog boarding software india · pet hostel software | product | [PetBoard](https://www.capterra.com/p/10042328/petboard/) on Capterra and GetApp in many countries ("WhatsApp-native", GST invoices, from ₹199 flat on one listing), [Happy Boarding](https://www.capterra.in/software/1076570/Happy-Boarding) | One Indian vendor. No page on what to check at check-in in Kerala (licence, rabies certificate) |
| kennel software dubai · pet hotel software uae | product | Capterra UAE: [DatCog](https://www.capterra.ae/software/1100404/DatCog), [Petsoft](https://www.capterra.ae/software/1078163/Petsoft); G2 Animalo; [Bayut's list of Dubai pet hotels](https://bayut.com/mybayut/pet-hotels-dubai) | No page links boarding check-in to the Dubai Municipality tag and rabies date |

### 1.4 Pet shop software and POS

| Phrase family | Intent | Who comes back (read 11 Oct 2026) | Gap |
|---|---|---|---|
| pet shop billing software · pet shop software india · pet store POS india | product, price | [VasyERP "Top 5 POS for pet stores"](https://vasyerp.com/the-retail-guru/?p=16229), [Gofrugal pet store software](https://cdn.gofrugal.com/retail/specialized-retail-pos/pet-store-software.html), Petpooja Invoice ([blog](https://blog.petpooja.com/industry-business-guides/petpooja-invoice-vs-manual-billing/), [GetApp](https://www.getapp.co.uk/software/2082421/petpooja-invoice), from ₹8,500 plus GST a year) | General retail POS. **None mentions the Pet Shop Rules 2018** (State Animal Welfare Board certificate, record book of breeders, sales and buyers) |
| pet shop POS dubai · uae | product | [Vyapar UAE](https://vyapar.com/en-ae/pos-software) (lists pet stores, 5% VAT, Arabic and English invoices), [Omega POS](https://omegapos.com/blogs/?p=3171), [iBOS list](https://ibos.io/?p=79516), [Inyad list](https://inyad.com/legacy-pages/done/best-pos-systems-in-uae-in-2026) | General retail only; no batch or expiry for pet food and medicine, no link to a grooming or vet booking |

### 1.5 All in one pet business software

| Phrase family | Intent | Who comes back (read 11 Oct 2026) | Gap |
|---|---|---|---|
| pet care management software · pet business software · pet care software · all in one pet business software | product | [Happy Pet Tech](https://www.softwaresuggest.com/happy-pet-tech) (four separate apps: grooming, boarding, medical, stores; GST invoices), [PetBoard](https://www.getapp.com/all-software/a/petboard/), [Animal Friends OS](https://www.capterra.in/software/1106848/Animal-Friends-OS) (from $69), MoeGo, DaySmart | **This is our phrase.** No vendor shows one system for a clinic that also grooms, boards and sells, built to the business, with Kerala and Gulf rules |

### 1.6 Noise to keep out

Owner searches ("vet near me", "dog grooming price in Kochi", "pet hotel Dubai price"), pet adoption, pet insurance, free downloads, student projects ("veterinary management system project in php"), and jobs. Posts may answer an owner question in one section only when it helps a business reader (for example the licence post).

---

## 2. What wins on these results, and what we copy

| What wins | Copy it? |
|---|---|
| Directory listings (Capterra, GetApp, SoftwareSuggest, Techjockey) | **List the product there later**, once a real client runs it. Not before (no fake listings, no ratings) |
| "Best ... 2026, 9 tested" lists | **No.** No "best", "top" or "#1" in our titles. The cost post carries a dated, sourced price table instead |
| A price on the page | **Yes**, but only from `src/content/prices.ts`. There is no pet row yet: add one before any page prints "from ₹" |
| WhatsApp reminders as a feature | **Yes**, with the real per-message cost (section 4) and opt-in |
| Ratings, "200+ clinics", "50+ operators" | **No.** We have no pet client yet |

---

## 3. Content gaps an honest, local builder can fill

| # | Gap | Evidence (11 Oct 2026, search summaries) | Where we fill it |
|---|---|---|---|
| 1 | Kerala dog licence through the local body (K-SMART), with the rabies certificate | 0 software pages seen | Post P1; the product's vaccine certificate print |
| 2 | Dubai Municipality yearly registration, microchip, rabies and tag | Only consumer guides (Property Finder, Bayut, Gulf News, Wego); 0 software pages | Post P2; boarding check-in |
| 3 | A vaccine reminder calendar with real message costs | Software pages list "vaccine reminders"; 0 give the schedule or the WhatsApp price from 1 Oct 2026 | Post P3 |
| 4 | The rupee cost of a grooming salon's whole software stack | 0 seen; prices are scattered across directory listings in USD and INR | Post P4 |
| 5 | Pet Shop Rules 2018 (State Animal Welfare Board certificate, record book) | 0 POS pages seen | Product page shop section; later post |
| 6 | One system for clinic, grooming, boarding and shop | Happy Pet Tech sells four apps; others do one | Product page |
| 7 | Malayalam and Arabic messages to owners | 0 seen for pet software | Product page, P1, P3 |
| 8 | Gulf prices in AED, SAR, QAR, KWD | 0 Gulf pet software pages seen with a local price | Product page price table (from `prices.ts` only) |

---

## 4. Facts for the posts, with sources

Tags: **[search]** seen in a search result summary, page not opened; **[repo]** in this repo; **[verify]** read the source before printing. All read 11 Oct 2026.

**Kerala dog licence**
- Apply to the Grama Panchayat Secretary; online on K-SMART under the service "Application for licence of Pigs/Dogs" (K-SMART portal or app) [search: [Panchayath Sahayi](https://panchayathsahayi.blogspot.com/2022/12/how-to-get-licence-for-dog-in-kerala.html), [Laze Media](https://lazemedia.in/how-to-apply-for-online-dog-license-in-kerala/); verify on K-SMART itself, which the proxy blocked].
- Apply within 1 month of getting the dog; licence valid to the end of the financial year [search: Panchayath Sahayi; verify].
- A vet's rabies vaccination certificate goes with the application [search: [Wikiprocedure](https://www.wikiprocedure.com/extensions/Amp/ampfiles/Kerala_-_Register_Pet_Dog.html), [Digital Tyke 2016](https://www.digitaltyke.com/2016/10/how-to-get-dog-license-in-kerala.html)].
- Fee: **sources disagree**: ₹10 (panchayat) and ₹50 (municipality or corporation) in 2016; ₹50; ₹100 a year for a household and ₹500 for commercial breeders [search; verify, do not print a fee until checked].
- The rule name (often given as the Kerala Panchayat Raj (Licensing of Pigs and Dogs) Rules, 1998) [verify].

**Dubai pet registration**
- Dogs and cats must be microchipped, vaccinated each year and registered with Dubai Municipality Veterinary Services; a new tag each year after the rabies shot [search: [Property Finder](https://www.propertyfinder.ae/blog/pet-registration-dubai/), [Pet With It](https://www.petwithit.com/dubai-municipality-pet-registration-and-pet-tags/), [Vet Care Dubai](https://vetcaredubai.com/local-law-information/)].
- Online through UAE Pass, choose "New", pick a municipality or private clinic, upload Emirates ID or passport with visa, vaccination card, microchip number [search: [Wego 2026](https://blog.wego.com/uae-pet-registration/), [Bayut](https://bayut.com/mybayut/how-register-pet-dubai)].
- Fee: **sources disagree**: AED 10 plus microchip from about AED 50 (Wego 2026); "up to Dh95" at a private clinic ([Gulf News](https://gulfnews.com/living-in-uae/ask-us/how-to-microchip-and-register-your-pet-in-dubai-1.1631176268699), older) [verify on dm.gov.ae].
- Fines: **sources disagree** (AED 200 after 3 days' notice; AED 150 to 500; AED 500 to 1,000) [verify].

**Vaccine schedule, India (dogs)**
- DHPPi first dose at about 6 to 8 weeks, then every 2 to 4 weeks to 14 to 16 weeks; rabies first dose at about 12 to 16 weeks; rabies booster every year. **Sources disagree on exact weeks** and none is an official Indian guideline [search: [Virbac India](https://in.virbac.com/every-advice/dog-vaccination-guide.html), [VOSD](https://www.vosd.in/list-of-dog-vaccines-dog-vaccination-in-india/), [Supertails](https://supertails.com/blogs/healthcare/dog-vaccination-schedule-in-india-2026)]. The post must say "your vet sets the dates; this is a reminder plan, not medical advice". Cat schedule: **not researched** [verify].

**WhatsApp message prices (from 1 Oct 2026)**
- India: utility and service ₹0.115 a message, marketing ₹0.8631, plus 18% GST; first 1,000 service messages a month free per number; utility messages inside the 24 hour window charged from 1 Oct 2026 [repo: `docs/research/ai-agents-2026-10-09/facts.md`, rates secondary, Meta's rule primary].
- UAE: utility AED 0.0576, marketing AED 0.2115, plus 5% VAT [repo: same file, secondary].
- Worked example (ours): 400 pets, 3 vaccine reminders each a year = 1,200 utility messages × ₹0.115 = ₹138, ₹162.84 with GST.

**Costs for a grooming salon stack (India)**
- Happy Grooming from $7 a month [search: Capterra India]; PetBoard from ₹199 flat [search: GetApp, one listing only]; Petpooja Invoice from ₹8,500 plus GST a year [search: Petpooja via WebSearch]; Pemilyy (vet) from ₹15,000 a year [search: Capterra]; Koko ₹999 to ₹3,500 a month [search: Codingclave only, not neutral].
- Razorpay: standard UPI has zero MDR by government rule, but Razorpay lists a 2% platform fee plus 18% GST on it (2.36%) [search: [Razorpay pricing explained](https://razorpay.com/blog/razorpay-payment-gateway-pricing-explained/)]. Reports of a new 0.4% UPI charge from 15 Oct 2026 conflict with another Razorpay post [verify before printing].

**Pet Shop Rules 2018 (India)**
- No pet shop without a certificate from the State Animal Welfare Board; ₹5,000 non-refundable fee per premises; valid 5 years with a yearly review; certificate on display; record book of breeders and suppliers, trade and buyers; notified 6 Sep 2018 (G.S.R. 844(E)) [search: [HSI](https://hsi.org/?p=2148), [The News Minute](https://www.thenewsminute.com/news/now-online-sale-pets-comes-under-purview-law-88248), [Gujarat SAWB form](https://gsawb.gujarat.gov.in/writereaddata/Portal/images/pdf/Pet-Shop-Form.pdf); verify against the Gazette].

---

## 5. The product page

### 5.1 Slug: confirm `/proposals/pet-care-management-software`

**Confirmed**, for these reasons:

1. The product covers four businesses (vet clinic, grooming, boarding, shop). "Pet care management software" is the one phrase that holds all four; "veterinary software" would leave out groomers, boarders and shops, and "pet grooming software" would leave out clinics.
2. It follows the house pattern (`/proposals/dental-clinic-management-software`, `/proposals/school-transport-management-system-kuwait`), and the proposals template, PDF and video sitemap already exist.
3. It carries no place name, so it never becomes a geo page.
4. The vet, grooming and boarding phrases go into the title, H1 and H2s instead.

**One condition:** if Keyword Planner (section 8) shows "veterinary software" or "vet clinic software" is many times larger than every pet care phrase **and** the founder wants the page led by clinics, change the slug once, before launch, to `/proposals/veterinary-clinic-software`. After launch, move it only once with a 301, never keep two copies.

### 5.2 Title, meta, H1

| Item | Text | Count |
|---|---|---|
| Title (max 60) | **Tailora: Pet Care Management Software for Vets and Groomers** | 59 characters (as built) |
| Meta (140 to 160) | As built, with the price from `pets-core`: **Tailora, pet care software from INR 1,00,000 for vet clinics, groomers, boarding and pet shops: bookings, vaccine reminders, billing, stock and AI add-ons.** | 155 characters |
| H1 | **Tailora: software for vet clinics, grooming salons, pet boarding and pet shops** | |
| Line under H1 | "Bookings, pet records, vaccine reminders, boarding stays, shop billing and stock in one system, built around your business in India or the Gulf." | |
| Honesty line near the top | "A system we build for your business from a ready design and scope. No pet business runs it yet. Screens and the film show sample data." | |

The build added the pet rows to `prices.ts` (`pets-core` and six more), so the meta carries the core figure, as Odanta's does.

### 5.3 Keywords

- **Primary:** pet care management software.
- **Secondary (one H2 each):** veterinary practice management software · vet clinic software · pet grooming software · dog grooming software · pet boarding software · kennel software · dog daycare software · pet shop billing software · pet shop POS · vaccine reminder for pets · pet clinic software india · pet business software.
- **Place words, only in the country table and posts:** kerala, kochi, calicut, india, dubai, uae, saudi arabia, qatar, kuwait.

### 5.4 Heading map

1 What Tailora runs (pet care management software) · 2 Vet clinic: visits, records, prescriptions (veterinary practice management software, vet clinic software) · 3 Vaccines and reminders (pet vaccine reminder) · 4 Grooming salon: bookings, groomer calendar, packages (pet grooming software) · 5 Boarding and daycare: stays, check-in checks, feeding (pet boarding software, kennel software) · 6 Pet shop: billing, stock, expiry, records (pet shop billing software, POS) · 7 One owner app (bookings, records, bills) · 8 WhatsApp and SMS messages, and what they cost · 9 Built for India and the Gulf (the country table) · 10 Price (from `prices.ts` only) · 11 Why custom, not another monthly plan · 12 Sample screens and the film · 13 Work we have done · 14 Questions owners ask.

### 5.5 Country table on the page (the only place places go on the page)

| Country | What the system must handle | Post |
|---|---|---|
| India (Kerala) | GST invoices; rabies certificate for the local body dog licence; Pet Shop Rules record book; Malayalam messages | P1, P3, P4 |
| UAE | 5% VAT invoices, Arabic and English; Dubai Municipality microchip and yearly tag check at boarding | P2 |
| Saudi Arabia | 15% VAT; ZATCA e-invoicing [verify for vet clinics]; Arabic | later |
| Qatar | QAR; Arabic [rules not researched] | later |
| Kuwait | KWD with three decimals; Arabic [rules not researched] | later |

Each row is two lines at most, so it never turns into a geo page.

### 5.6 FAQ questions

Not from Google's People also ask (not reachable this run); taken from what the ranking pages and listings answer and from the Mostaql build requests. **Refine after a signed-out Google read.**

1. What does pet care management software do?
2. Can one system run a vet clinic, a grooming salon, boarding and a shop together?
3. Does it send vaccine reminders on WhatsApp, and what does each message cost?
4. Can owners book grooming or a boarding stay online?
5. Does it print GST invoices in India and VAT invoices in the UAE, in Arabic too?
6. Can it check a dog's rabies date and licence or municipality tag before a boarding stay?
7. Does it track stock with expiry dates for food and medicine?
8. Does it keep the record book the Pet Shop Rules 2018 ask for? [verify the rule first]
9. Can it work in Malayalam or Arabic for owners?
10. Who owns the data and the code? Can we export it?
11. Can we move our records from Excel or another app?
12. What does it cost, and how long does it take?
13. Is it a ready product? (honest answer: the honesty line)

FAQ markup only if the site already uses it on proposals; never on prices.

### 5.7 Schema

Service with an Offer (once a `prices.ts` row exists), BreadcrumbList, VideoObject for the tour, Organization as provider. **No** SoftwareApplication rating, AggregateRating or Review.

### 5.8 Internal links

**Into the page (one line each, no proof copied):**
- `/services/custom-software-development`, `/services/crm-development`, `/services/erp-development`, `/services/app-development`, `/services/ai-automation`
- `/pricing` (a pet row once added to `prices.ts`)
- `/proposals` hub (noindex until it holds enough proposals, per `src/content/proposals/index.ts`)
- Sister proposals: `/proposals/dental-clinic-management-software` (Odanta) and `/proposals/school-transport-management-system-kuwait` (SafarDesk), each as "another system we have scoped"
- Posts: `/blog/whatsapp-crm-guide`, `/blog/whatsapp-ai-chatbot-business`, `/blog/custom-software-development-cost-india`, `/blog/low-code-vs-custom-software`, `/blog/uae-e-invoicing`, `/blog/dpdp-compliance-checklist`, `/blog/custom-vs-monthly-dental-software` (same "custom or monthly" logic)
- `llms.txt`

**Out of the page:** the four posts below, `/pricing`, the PDF. Not relied on: `/industries/healthcare` (human health; and gated per the dental plan).

### 5.9 The rule: never a page per city or country

**No Kerala, Kochi, Calicut, Dubai, UAE, Saudi, Qatar or Kuwait pages for this product.** Places go in the country table on the page (section 5.5) and in posts that carry facts only that place has. Reasons: `docs/SEO-PRACTICES.md` principle 2 ("Earn every geo page", no place sections without a named local project); `docs/SEO-KEYWORDS.md` (Dubai service intents belong to marketlube.ae, never H2s on .in); we have no pet client anywhere; and the competitors' swapped-name city pages are the doorway pages the founder dislikes.

---

## 6. Four blog posts

Every post: real author (Althameem Ali) with the provenance line, a "checked on" date, "not legal or tax advice" where rules appear, one box "how Tailora handles this" linking the product page, one first-party element, and no em or en dashes.

### P1. Kerala dog licence

| Field | Detail |
|---|---|
| Title | **Pet Dog Licence in Kerala: Steps on K-SMART** (43) |
| Slug | `/blog/pet-dog-licence-kerala` |
| Target query | dog licence kerala · how to get dog licence in kerala · k smart dog licence (volume not measured) |
| Angle | The steps an owner takes, and what a vet clinic or boarder in Kerala should give and check: the rabies certificate the local body needs, and the licence date before a stay |
| Facts only it has | K-SMART service name "Application for licence of Pigs/Dogs" [search, verify]; apply within 1 month of getting the dog [search, verify]; valid to the end of the financial year [search, verify]; rabies certificate required [search]; the fee, **only after checking with a local body** (sources say ₹10, ₹50, ₹100 or ₹500 commercial); the rule name [verify]; a sample rabies certificate layout from Tailora (sample data) [first-party] |
| Not on competitor pages | No pet software page seen mentions K-SMART or the licence |

### P2. Dubai registration for clinics and boarders

| Field | Detail |
|---|---|
| Title | **Pet Registration in Dubai: What Clinics and Boarders Check** (58) |
| Slug | `/blog/pet-registration-dubai` |
| Target query | pet registration dubai · dubai municipality pet registration · dog registration dubai (volume not measured) |
| Angle | Owner guides exist; this one is for the business: what a clinic records at the yearly rabies visit, and what a boarder checks at check-in (microchip number, rabies date, current tag) |
| Facts only it has | Microchip, yearly vaccination and registration with Dubai Municipality Veterinary Services; new tag each year [search]; UAE Pass steps and documents [search]; fee and fine figures only after checking dm.gov.ae (sources conflict) [verify]; a boarding check-in checklist [first-party]; UAE WhatsApp utility rate AED 0.0576 plus VAT for reminders [repo, secondary] |
| Not on competitor pages | No vet or boarding software page seen ties check-in to the Dubai tag |

### P3. Vaccine reminder calendar, India

| Field | Detail |
|---|---|
| Title | **Dog and Cat Vaccine Calendar for India, With Reminders** (54) |
| Slug | `/blog/pet-vaccine-reminder-calendar-india` |
| Target query | dog vaccination schedule india · puppy vaccine chart · vaccine reminder for pets (volume not measured) |
| Angle | For clinics: a reminder plan (when to send, what to say, in English and Malayalam) and what it costs on WhatsApp since 1 Oct 2026. The vet sets the dates; this is not medical advice |
| Facts only it has | Dog schedule ranges with the sources' disagreement shown (DHPPi from 6 to 8 weeks, rabies from 12 to 16 weeks, rabies yearly) [search, vet to review]; cat schedule [verify]; WhatsApp utility ₹0.115 plus 18% GST from 1 Oct 2026 [repo, secondary]; worked cost: 1,200 reminders a year = ₹162.84 with GST [ours]; a downloadable reminder calendar and message templates [first-party] |
| Not on competitor pages | Software pages say "vaccine reminders" and stop there |
| Review | A practising vet must read it before publishing |

### P4. Grooming salon stack cost

| Field | Detail |
|---|---|
| Title | **Grooming Salon Software Cost in India: A Rupee Breakdown** (56) |
| Slug | `/blog/pet-grooming-software-cost-india` |
| Target query | pet grooming software price · grooming salon software india · dog grooming app cost (volume not measured) |
| Angle | What a salon actually pays in a year: booking software, billing, payment fees, WhatsApp messages; when a monthly plan is the better buy, and when a custom system pays off |
| Facts only it has | A dated table: Happy Grooming from $7 a month; PetBoard from ₹199; Petpooja Invoice from ₹8,500 plus GST a year; Koko ₹999 to ₹3,500 a month (Codingclave only) [all search, re-check on vendor pages before printing]; Razorpay 2% plus 18% GST, standard UPI zero MDR [search]; the reported 0.4% UPI charge [verify]; WhatsApp ₹0.115 per utility message [repo]; our price only from `prices.ts` [repo, once the row exists]; a 1 year and 3 year cost sheet [first-party] |
| Not on competitor pages | Directory pages give one tool's price in USD; none adds up a whole stack in rupees |
| Overlap check | `custom-software-development-cost-india`, `dental-software-cost-india` (keep under 20% shared 8-word sequences) |

**Later, after Keyword Planner:** "Pet Shop Rules 2018: Records Your Billing Must Keep" (`/blog/pet-shop-rules-india`, 51 characters), using the Pet Shop Rules facts in section 4 once verified against the Gazette.

---

## 7. What we will not build

City or country pages for this product; "best pet software" lists; ratings or client counts; medical claims (no AI diagnosis; vaccine content is a reminder plan reviewed by a vet); an Arabic page until a native Arabic writer is available; a separate domain.

---

## 8. Next run: Keyword Planner phrases (48), all volume not measured

Locations, as in the dental run: India; Kerala; UAE; Qatar; Saudi Arabia; Kuwait.

```
pet care management software
pet care software
pet business software
veterinary software
veterinary practice management software
veterinary clinic software
vet clinic software
vet software
pet clinic software
pet clinic management software
veterinary hospital management software
veterinary software india
vet clinic software india
veterinary software kerala
vet clinic software kerala
pet clinic software kochi
veterinary software dubai
veterinary clinic software uae
veterinary software saudi arabia
veterinary software qatar
veterinary software kuwait
pet grooming software
dog grooming software
grooming salon software
pet grooming software india
pet grooming software dubai
pet grooming app
pet boarding software
dog boarding software
kennel software
kennel management software
dog daycare software
pet hotel software
pet boarding software india
pet shop software
pet shop billing software
pet store pos
pet shop pos dubai
pet vaccine reminder
dog vaccination schedule india
dog licence kerala
pet registration dubai
dubai municipality pet registration
pet grooming software price
veterinary software price india
برنامج عيادة بيطرية
برنامج ادارة عيادة بيطرية
pet shop rules 2018
```

Also wanted: a signed-out Google read from Kozhikode and Dubai for 10 of these, to record Google's own order and the People also ask questions (section 5.6).

---

## 9. Sources read (all 11 Oct 2026, through WebSearch summaries unless marked)

Name check: Justia WAGLY 86980164; Gleanmark Wagly, Inc.; Trademarkdir Wagly, Inc.; LinkedIn Wagly; 425 Business; Bellevue Reporter (21 Jun 2016); Pet Age (1 Mar 2017); CB Insights; wagly.in; wagly.pet; App Store id6753634600; Google Play com.wagly.app; wagly.shop; wagzly.com; usetailora.com; tailoraclub.com; GitHub tailora-pets; App Store developer Tailora; MyHeritage and Ancestry (Tailora surname); App Store Faunio id6755713202; Google Play Furly; Justia FOUNOULY 90598450; Justia FAVLY.

Market: links in section 1. Facts: links in section 4. Repo: `docs/research/ai-agents-2026-10-09/facts.md` (WhatsApp prices), `src/content/prices.ts` (no pet row), `src/content/proposals/` (Odanta, SafarDesk).
