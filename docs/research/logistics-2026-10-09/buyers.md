# What logistics businesses need from a marketing, web and design partner (UAE, GCC, India)

**For:** T20, the logistics vertical (founder's request, 9 Oct 2026, about 13:00 IST). **Written:** 9 Oct 2026, about 15:30 IST, on the resumed run after the network outage. **Status:** research only; nothing in the repo was edited.

**What this run reused from the first run (sound, kept):** the Google suggest reads (`raw/suggest/`, 9 Oct 13:18 to 13:37 IST), the Google Trends read (`raw/trends/trends-2026-10-09.json`, read 13:16 IST; weekly data 1 Oct 2021 to 31 Oct 2025), the saved NAFL, Breakbulk, CargoLinked, Yellow Pages UAE and WiseTech FY26 pages (`raw/`), and the agency SERP read (`serp.csv`, `data/cluster-tables.md`). **What this run added:** a buyer-search SERP read (12 searches), a feature check of 41 UAE logistics home pages, a fresh read of zajel.com, and the dated primary sources below (`buyers-raw/`, `buyers-tools/`).

**Labels used here:** *Measured* = Google Keyword Planner, 9 Oct 2026 (Sep 2025 to Aug 2026, bands, not counts). *Bing* = DuckDuckGo's html endpoint, which serves Bing's index, region UAE English (`xa-en`) or Arabic (`xa-ar`); Google's results are not measured here. *Assumption* and *Not verified* mark everything I could not confirm.

---

## 0. Read this first

1. **Demand for a logistics marketing, web or design partner is small and real.** Across India, the UAE, Qatar, Saudi Arabia and Oman, Bahrain and Kuwait, the 24 hire-intent phrases sum to about **690 to 3,600 searches a month** (floor to Planner midpoint; about 2,300 at the geometric midpoint), before Planner's pooling of close variants, which makes the sum an overcount. The UAE's share is about **190 to 970** (geometric midpoint 620). Not one "... in Dubai / in UAE" agency phrasing has data. Plainly: **one strong logistics page plus 5 to 8 posts can bring roughly 50 to 110 visits a month by month 12 and about 1 to 2 enquiries a month at best** (under 1 a month if volumes sit at the floor of their bands). The vertical is worth doing for client size and proof reuse, not for traffic (§8).
2. **Logistics customers search lanes, not "logistics company".** In the UAE, Trends puts "cargo to india" and "courier to india" at about 50 on average against 0 for "logistics website"; Google suggests lanes to India, Kerala, Pakistan, Sri Lanka, the Gulf, East Africa and Europe, with "price per kg". On Bing, the lane search "door to door cargo from dubai to india" returned **10 company pages out of 10**, while "logistics company in dubai" and "warehousing company in dubai" returned **9 directories or lists out of 10** each. So a logistics firm's own site wins on lane and service pages; on generic "X company in Dubai" searches it wins through directory profiles and reviews.
3. **What UAE logistics sites lack (our check of 41 home pages that rank on Bing for 12 buyer searches, 9 Oct 2026):** 78% ask for a quote and 76% offer WhatsApp, but only **3 of 41 promise an instant quote, 2 show a price, 6 link a customer login, 13 show any membership or certification badge, and none mentions AEO**. Arabic: **4 of the 33 companies ranking for English searches have an Arabic version; all 10 companies ranking for two Arabic searches do.**
4. **Buyers choose on cost, track record and tracking.** In a 2024 FreightWaves and Logixboard survey (US-centred), shippers ranked cost first, historical performance second and tracking technology third; **80% rate a tracking web portal as important and 52% have left a provider over tracking and visibility tools.** In Freightos' 2018 mystery-shopper test, top forwarders that quoted by hand took **57 hours on average and 72% never quoted.**
5. **2026 changed the Gulf brief.** Shipping through Hormuz was disrupted from late February; Dubai Customs' Green Corridor via Oman went from **12,000 declarations in March to nearly 100,000 in April 2026**; the UAE minister of foreign trade called the east-coast and Oman routes "permanent shifts" (8 Sep 2026). Route updates, overland GCC services and documentation content are now part of what a forwarder's website and LinkedIn must carry.
6. **Proof on file:** ZAJEL (Dubai courier since 2008: customs portal and app designed with development supported, zajel.com designed and built, AI film, creatives, SEO, IT support; founder-approved, written client approval not on file). Also logistics-adjacent and already published, but not in this run's brief: **Tagus Global**, a brand study for a Saudi group whose first division is Freight & Logistics, with trailer, box-truck and container livery shown as mockups; and **Drillshore Academy's** placement drives, whose roles include drivers (Meta's count). No forwarder, 3PL or trucking client is on file.
7. **Urgent flag, ZAJEL's live site (our SEO client):** on 9 Oct 2026 (curl, 14:54 IST) zajel.com's home page carries `<link rel="canonical" href="http://localhost:3000"/>` and the same `og:url`; its robots.txt (read 13:12 IST) says `Host: http://localhost:3000` and `Sitemap: http://localhost:3000/sitemap.xml`, and the sitemap lists 26 URLs, all on localhost:3000. This tells search engines that ZAJEL's preferred URLs are unreachable. It needs a production site-URL fix before any logistics page leans on zajel.com as proof of our SEO work. (No preview address is printed here.)
8. **Accuracy flag on a live post:** C23 `uae-e-invoicing` lists "international air cargo under an airway bill, for 24 months" as excluded. Ministerial Decision 243 of 2025, Article 4(1)(d), reads "International transportation services in respect of goods, **provided by an Airline**, where an Airway Bill is issued". Forwarders' and couriers' own invoices are not named in the exclusions (our reading, not tax advice). The post's line should carry "by an airline" at its next refresh.

---

## 1. Who the buyers are

| Segment | How they buy | What they need from a partner | Search evidence (dated) | Our proof |
|---|---|---|---|---|
| **Freight forwarders and NVOCCs** (sea, air, land; B2B) | RFQs and annual tenders by lane; networks (WCA, JCtrans, GLA); referrals | RFQ capture, lane and service pages, trust badges, company profile, LinkedIn, trade-show kits, a customer portal | "freight forwarder in dubai": 6 of 10 Bing places are directories (Clutch, CargoLinked, GoodFirms and others) | none in forwarding |
| **Customs brokers and clearing agents** | Importers search by emirate and port; Arabic matters | Customs and document guides, Arabic pages, a document portal, quote by declaration type | "customs clearance company in dubai": 6 company pages, Dubai Customs itself at #7; Arabic "تخليص جمركي دبي": Dubai Customs #1 and #3, 6 company pages in Arabic | ZAJEL's customs portal |
| **Couriers and express** (domestic, international, e-commerce) | Merchants weigh price, coverage, COD and integrations; consumers weigh tracking and reviews | Tracking, apps, WhatsApp updates, Google reviews, merchant onboarding pages | "courier company in dubai": 6 lists or directories, 4 couriers | ZAJEL's app, website and the review data in its case study |
| **Door-to-door cargo** (expat consumers) | Lane, price per kg, trust, festival peaks | Lane pages with prices, WhatsApp, Google Ads, Maps reviews, language by lane | "door to door cargo from dubai to india": 10 of 10 company lane pages; one title carries "8.50 AED/Kg" | none |
| **3PL, warehousing and contract logistics** | Tenders and long contracts; free-zone location; certifications | Capability profile, tender documents, ISO and BRCGS badges, case studies | "warehousing company in dubai": 9 directories or lists and 1 company list post | none |
| **Land transport and GCC trucking** | Contract and spot; cross-border | Fleet livery, route pages, driver hiring | 2026 overland surge (the Green Corridor; Aramex's land corridors; DP World's news list headlines a GCC overland network and 700 new trucks, articles not read) | Tagus Global livery mockups; Drillshore's driver hiring (as published) |
| **Movers and packers** | Consumers; reviews and price | Google Ads, reviews, quote forms | UAE Trends: "movers" 61 against "courier service" 37 | none |
| **Logistics tech and delivery start-ups** | Build partners | Apps, portals, dashboards | "logistics app development company" India 100 to 1K | ZAJEL's app and portal (design, development supported) |

Trends (UAE, weekly averages 1 Oct 2021 to 31 Oct 2025, relative within each comparison): movers 61, courier service 37, cargo service 11, freight forwarding 8, customs clearance 2; and cargo to india 52, courier to india 52, door to door cargo 4, cargo to kerala 1, logistics website 0. "cargo to india" fell from a yearly average of 64 in 2021 to 42 in 2024 and 47 in 2025.

---

## 2. How B2B logistics buyers choose a forwarder or courier

### 2.1 What the surveys say

- **FreightWaves and Logixboard, "How Technology Expectations Are Changing the Freight Forwarding Landscape"** (white paper uploaded July 2024; respondents mostly US; 34.97% shippers and 24.59% forwarders, which fits 64 and 45 of 183 respondents: our arithmetic, the paper gives no total). [PDF](https://freightwaves.com/wp-content/uploads/2024/07/25/Logixboard-Changing-the-Freight-Forwarding-Landscape-WP.pdf), read 9 Oct 2026.
  - Shippers' ranking of selection factors: **cost 3.52, historical performance 2.54, tracking and visibility technology 2.28, breadth of services 1.66.**
  - A web portal to track shipments online: **46% very important, 34% somewhat** (80% together).
  - **52%** have stopped working with a provider because of its tracking and visibility tools; **56%** would pay 1 to 10% more for better tools and **4%** over 20% more.
  - Forwarders' view: customer service (3.68) and price (3.35) sell; customers leave over price (4.09) and service (3.71) before tracking (2.74). Investment plans: customer-facing tracking tools **62%**, TMS 59%, workflow automation 50%, **quoting and booking tools 41%**. Their biggest challenge: **winning new business (3.82)**.
- **Freightos' third Mystery Shopper report** (reported 27 Mar 2018; a "US e-commerce company" asked the top 20 forwarders for air quotes): manual quotes took **57 hours on average; 72% failed to quote; prices spread 58%; 3 of 20 quoted instantly; 15 of 20 had an online contact form; 5 failed to confirm the request.** [Air Cargo Week](https://aircargoweek.com/freight-forwarders-failing-meet-customer-expectations/). Dated and US-lane, but the only public measure of quote speed I found.
- **Tenders:** Xeneta describes annual ocean tenders signed around January with rates and surcharges drifting for eleven months, carriers benchmarked lane by lane on rates, surcharges and on-time performance, and carriers answering as few as 20% of the tenders they are invited to ([Xeneta blog](https://xeneta.com/blog/learn-how-to-reduce-your-freight-tendering-rounds); a vendor's account, date not shown).
- **Memory between tenders:** John Dawes' 95:5 rule for the LinkedIn B2B Institute (2021) holds that only about 5% of B2B buyers are in the market in a given quarter, so most marketing builds recall for the next RFQ ([Marketing Week](https://www.marketingweek.com/peter-weinberg-jon-lombardo-95-5-rule); a heuristic, as Dawes says).

### 2.2 What an RFQ asks, and what the site must answer before it

Assumption (common practice, not sourced to one document): a lane (origin and destination ports or cities), mode, commodity and HS code, weight, volume or container type, Incoterms, frequency or annual volume, transit time, free days and documents. A site that asks for exactly these fields in its quote form gets a quotable request the first time; one that asks only "name, email, message" starts an email chain. Our check (§4) found quote forms on 32 of 41 home pages but an instant price on 2.

### 2.3 Trust signals in the UAE, what each requires, and what sites show

| Signal | What it is and what it takes (read 9 Oct 2026) | On the 41 home pages |
|---|---|---|
| **NAFL membership, the route to FIATA** | NAFL, set up in Dubai in Feb 1992, has "more than 450 members". Ordinary membership needs a UAE licence, Chamber membership and paid-up capital of at least AED 300,000; **AED 3,600 + 5% VAT a year** (associate AED 2,500). Members get "training, networking and FIATA benefits" ([NAFL membership](https://nafl.ae/membership/)). NAFL joined FIATA on 31 Mar 1992 per a trade report ([Air Cargo Update](https://aircargoupdate.com/?p=2146); not read in full). FIATA's bill of lading needs FIATA membership (search summary; not verified at FIATA) | NAFL 6, FIATA 7 |
| **IATA cargo agent** | IATA lists **26 accreditation requirements** for the UAE, including a company registration certificate, attested banking mandate and **Dangerous Goods Regulations certificates** for head office and branches ([IATA, UAE](https://www.iata.org/en/services/cargo-agency-program/cargo-agency-accreditation/country-requirements/a52w0000000fyxoaai/cgo/)). Staff counts with Basic Cargo certification appear only in a search summary (not verified) | 3 |
| **UAE Authorised Economic Operator (AEO)** | Launched Oct 2016; open to forwarders, brokers and logistics firms; needs **three years of customs compliance**, records, solvency and WCO SAFE security; "exceeds 133" UAE companies at Q1 2025 and 737 across the GCC on 22 Jan 2025 ([ICP](https://icp.gov.ae/en/economic-operator/)) | **0** |
| **Dubai Customs registration** | "Any business that uses Dubai customs services need to register their business with Dubai Customs", online through dubaitrade.ae; a DED clearing and forwarding licence holder may clear cargo for consignees with a customs business code and the owner's authorisation ([Dubai Customs FAQ](https://www.dubaicustoms.gov.ae/en/mobile/Pages/faq.aspx)) | mentioned as a service, never as a badge |
| **Courier licence** | Private couriers need a TDRA licence (Meydan Free Zone's activity guides, a secondary source; not verified at TDRA) | not checked |
| **ISO 9001, 14001, 45001; BRCGS** | Quality, environment, safety; BRCGS for food storage | ISO 4, BRCGS 1 |
| **Networks** | WCA, JCtrans, GLA | WCA 4, JCtrans 5, GLA 1 |
| **Track record** | "Since 1991", "25+ years" | 20 of 41 |

Any badge or membership at all: **13 of 41**. The gap (AEO absent, IATA rare) is a content opportunity: a page that explains each credential the firm holds, with its number and date, is rarer than a logo strip.

### 2.4 The 2026 factor: reliability under disruption

- Hormuz: shipping was disrupted from late February 2026 (secondary sources date it from 28 Feb) and Iran announced a reopening on 17 Apr 2026 under ceasefire terms ([World Oil, 17 Apr 2026](https://worldoil.com/news/2026/4/17/iran-reopens-strait-of-hormuz-as-oil-prices-retreat-from-recent-highs/); read as a search summary, not at source).
- Dubai Customs' **Green Corridor** moved cargo landed at Omani and east-coast ports overland via Hatta, "operationalised barely 72 hours after the regional disruptions started"; declarations rose **from 12,000 in March to nearly 100,000 in April 2026** ([Dubai Media Office, 17 May 2026](https://www.mediaoffice.ae/en/news/2026/may/17-05/dubai-customs-green-corridor-secures-trade-flows-amid-sea-lane-disruptions)). Customs Notice 04/2026, effective 14 Mar 2026 (search summary of Gulf News; not read at source).
- The minister of foreign trade, 8 Sep 2026: corridors linking the Gulf with the Red Sea and Gulf of Oman, Sohar and Duqm for UAE-bound cargo, faster development of Khor Fakkan, Fujairah and Dibba, more road, rail and freight by land; "permanent shifts in our positioning" ([Khaleej Times](https://www.khaleejtimes.com/uae/uae-activates-alternative-trade-corridors-hormuz-supply-chains), [The National](https://www.thenationalnews.com/business/energy/2026/09/08/strait-of-hormuz-is-a-red-line-and-cannot-be-tolled-uae-trade-minister-says/)).
- Aramex activated "Europe-to-Middle East land corridors and additional air and sea charter capacity" and posted a record Q2 2026 (revenue AED 1.83 billion, up 22%; its highest quarterly freight forwarding revenue) ([Khaleej Times, 5 Aug 2026](https://www.khaleejtimes.com/business/aramex-posts-record-q2-revenue-as-freight-forwarding-hits-new-high)).
- On 9 Oct 2026, 1 of our 41 home pages (ttl-co.com) carried route analysis ("The Gulf's New Logistics Backbone Is Being Built Outside Hormuz"); we did not see the sites in March to May.

Assumption: in 2026 Gulf RFQs, "which alternative routes can you run, and how will you tell me" sits next to price.

---

## 3. Channels that work

### 3.1 Search: who holds the first page (Bing, 9 Oct 2026, 14:22 to 14:24 IST; `buyers-raw/buyer-serp.csv`)

| # | Search | Directories or lists | Company pages | Other |
|---|---|---|---|---|
| B01 | freight forwarder in dubai | 6 | 4 | |
| B02 | customs clearance company in dubai | 2 | 6 | 1 company list post; Dubai Customs |
| B03 | courier company in dubai | 6 | 4 | |
| B04 | door to door cargo from dubai to india | 0 | **10** | |
| B05 | logistics company in dubai | **9** | 1 | |
| B06 | sea freight company in uae | 5 | 4 | 1 company list post |
| B07 | air freight forwarder dubai | 4 | 6 | |
| B08 | warehousing company in dubai | **9** | 0 | 1 company list post |
| B09 | shipping company in jebel ali | 6 | 3 | |
| B10 | cargo company in sharjah | 6 | 4 | |
| B11 | شركة شحن في دبي (shipping company in Dubai) | 2 | **8** | |
| B12 | تخليص جمركي دبي (customs clearance Dubai) | 1 | **7** | Dubai Customs ×2 |

Totals: English generic searches give directories and lists 53 of 99 places; the lane search gives companies 10 of 10; the Arabic searches give companies 15 of 20. Directories seen: Clutch, GoodFirms, CargoLinked (1,216 forwarders, brokers and logistics firms listed for Dubai on 9 Oct, with buyers posting freight requests), Yellow Pages UAE (69 courier results), yello.ae ("Top 3,369 Logistics Companies in Dubai", title of Sep 2026), everlist.ae, 2GIS and others. **Caveat:** Bing is about 4% of UAE searches (StatCounter, Sep 2026, via the IT plan §3); the IT plan's own Kerala comparison found Google shows fewer directories than Bing. A signed-out Google read is needed before any page decision rests on this.

### 3.2 Google Ads for quote searches

- Measured (marketing side only): the one UAE top-of-page bid in the logistics run is "logistics website", Rs 170. The IT run (8 Oct) shows high UAE bids for software buyers: "logistics software" and "software for logistics" Rs 1,110, "freight forwarding software" Rs 834.
- **Not measured:** the end-customer searches logistics firms would buy ("cargo to india from dubai", "door to door cargo dubai to india price per kg", "customs clearance company in dubai", "courier service dubai", "شحن من دبي"). Hypothesis: the lane and courier searches sit at 1K to 10K a month in the UAE with bids of AED 2 to 8; a Cowork Keyword Planner run of about 40 such phrases (UAE, India) decides it. Threshold: if three or more lane phrases reach 1K to 10K, post P20 (Google Ads for cargo companies) becomes a measured, data-led post.

### 3.3 Google Maps and reviews (couriers, cargo, movers)

Our published, dated check (ZAJEL case study, 30 Sep 2026; about 180 courier and delivery listings in Dubai): **ZAJEL's main listing 60,965 reviews at 4.3**; the next most reviewed, Quiqup, 17,615; Aramex's main office 3,062 (ZAJEL's and the others' public counts, not our results). For consumer-facing logistics, the map listing is the storefront.

### 3.4 LinkedIn

LinkedIn reported **10.0 million "members" in the UAE in late 2025**, ad reach equal to 87.6% of the population ([DataReportal, Digital 2026: the UAE, published 5 Nov 2025](https://datareportal.com/reports/digital-2026-united-arab-emirates)); members are registrations, not active users. Facebook ad reach 9.70 million, YouTube 8.37 million, Instagram 8.05 million, TikTok 12.5 million adults. Planner: "linkedin marketing for logistics companies" has no data in any market, so LinkedIn belongs inside the marketing plan and posts, not on a page of its own.

### 3.5 WhatsApp

31 of 41 home pages link WhatsApp or run a WhatsApp chat plugin; 38 show a phone number; 5 run another chat tool (LiveChat, Tidio, tawk.to, Zoho SalesIQ, HubSpot). Meta charges per message; since 1 Oct 2026 service replies are charged at the utility rate after 1,000 free a month per number (Meta's pricing pages as read for our `whatsapp-crm-guide`, 4 Oct 2026). Shipment updates are utility templates.

### 3.6 Directories and networks

Directories hold most generic first-page places (§3.1). NAFL lists members (its directory sits behind a login; `nafl.ae/membership-directory/` answered 404 on 9 Oct). Network badges (WCA, JCtrans) appear on 9 of 41 home pages. Assumption: for a forwarder, complete profiles on Clutch, GoodFirms, CargoLinked and Yellow Pages, with reviews, are cheaper first-page presence than ranking its own home page for "freight forwarder in dubai".

### 3.7 Trade shows and events (dates as read 9 Oct 2026)

| Event | Where and when | Status of the date |
|---|---|---|
| FLOW, Future of Logistics, Operation and World Trade | Dubai Exhibition Centre, Expo City, **4 to 5 Nov 2026** | listing ([Air Cargo Week](https://aircargoweek.com/events/flow-future-of-logistics-operation-and-world-trade-2026/)); organiser not verified |
| Global Logistics Forum (2nd edition) with UN Trade and Development's Global Supply Chain Forum | King Abdulaziz International Conference Center, Riyadh, **29 Nov to 1 Dec 2026** | press release, Aug 2026 ([Macau Business](https://macaubusiness.com/riyadh-to-host-second-edition-of-the-global-logistics-forum-in-november-2026-held-in-conjunction-with-the-un-trade-and-development-global-supply-chain-forum-2026/)) |
| Breakbulk Middle East | Dubai World Trade Centre, **2 to 3 Feb 2027**; "13,000+ industry professionals" | organiser's site, saved 9 Oct ([Breakbulk](https://middleeast.breakbulk.com/home)) |
| Seatrade Maritime Logistics Middle East | DWTC, **May 2027** | listings disagree (4 to 6 May or 11 to 13 May); not verified |
| Middle East Rail | DWTC, June 2027 expected (2026 edition 9 to 10 Jun) | not verified |
| Logimotion (Messe Frankfurt) | DWTC, 21 to 23 Apr 2026 (past); 2027 not announced | search summary |
| NAFL Industry Open Majlis | Shangri-La Dubai, 30 Jun 2026 (past); topics included "Green Corridor and documentation", with Dubai Customs on the panel | [NAFL events](https://nafl.ae/events/) |
| Transport Logistic India and Air Cargo India | Jio World Convention Centre, Mumbai, 25 to 27 Feb 2026 (past) | listing |
| India Warehousing and Logistics Show | Mumbai, Oct or Nov 2026 | listings disagree; not verified |

What exhibitors need from us: company profile, stand graphics, a 30 to 60 second loop film, lead capture and follow-up sequences (assumption, standard practice).

### 3.8 Tenders

- **Dubai:** eSupply is "the official Procurement Portal for Dubai Government Tenders", showing RFXs from "about 40 major Dubai Government entities"; bidders must register (trade licence, compliance documents); DEWA, Dubai Police and Digital Dubai run their own portals ([dubai.ae](https://www.dubai.ae/government-procurement), last modified 23 Oct 2025).
- **Abu Dhabi:** the Abu Dhabi Government Procurement Gate (ADGPG): self-registration with trade licence, tax registration certificate, an authorisation letter and a bank confirmation letter ([ADHA supplier page](https://adha.gov.ae/en/Supplier-Registration); search summary).
- **Saudi Arabia:** Etimad publishes transport and logistics tenders (examples seen through a tender aggregator; Etimad not read). **India:** GeM (not read).
- What tenders ask of marketing: a current company profile, licences and certificates in one pack, past-performance pages. Planner: **"logistics company profile design" is 10 to 100 in all six markets**, one of the few phrases with demand everywhere.

### 3.9 SEO for lane and service pages

- Lanes win where directories don't (B04). The ranking lane pages on 9 Oct carried the lane in the URL and title, often a price per kg, and a guide (abccargo.ae's "UAE to India Cargo Shipping: Complete Guide 2026" ranked twice).
- 14 of 41 home pages link three or more lane pages; 20 link at least one.
- **Doorway risk:** Google's spam policies (last updated 28 Aug 2026, as read for the IT plan §2b.2) define doorway abuse as pages "created to rank for specific, similar search queries", including "substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy". A lane page needs lane-only facts: transit times, documents, duties, restricted items, the route options of 2026, a price basis.
- Arabic: Google suggests "شحن من دبي" (shipping from Dubai) to Egypt, Syria, Kuwait, Jordan, Saudi Arabia, Riyadh, Lebanon, Muscat and Dammam, and "تخليص جمركي" (customs clearance) for Dubai, Jeddah, Riyadh, Dammam, Kuwait and cars (9 Oct). Arabic lanes are mostly Arab-expat and GCC lanes; English lanes are South Asian, Philippine and Western.

---

## 4. What a logistics website must have

### 4.1 Our check of 41 UAE logistics home pages (9 Oct 2026, 14:25 to 14:28 IST)

**Method:** the company pages that ranked on Bing's first page for the 12 searches in §3.1 (directories, lists and government excluded; one non-UAE firm dropped); one GET per home page with curl, 2 seconds apart; links detected in the saved HTML, never followed. The sample is biased towards SEO-active small and mid-sized firms, and a home page is not the whole site. Data: `buyers-raw/site-features.csv`; method: `buyers-tools/analyze_sites.py`.

| Feature on the home page | Sites | Share |
|---|---|---|
| Phone number | 38 | 93% |
| Quote request wording or link | 32 | 78% |
| WhatsApp link or WhatsApp chat plugin | 31 | 76% |
| Blog, news or guides linked | 28 | 68% |
| Tracking (field, link or wording) | 26 | 63% |
| "Since" or years-in-business claim | 20 | 49% |
| Any lane page linked (3 or more) | 20 (14) | 49% (34%) |
| Careers link | 15 | 37% |
| Any membership or certification badge | 13 | 32% |
| Arabic version | 12 | 29% (4 of 33 English-search firms; 10 of 10 Arabic-search firms) |
| Customer login or portal link | 6 | 15% |
| Instant quote promised | 3 | 7% |
| A price shown (8.50 AED/kg; storage from AED 150 a month) | 2 | 5% |
| Structured data: Organization / LocalBusiness / FAQPage | 24 / 9 / 7 | |
| Built on WordPress | 26 | 63% |

Services named on these home pages: warehousing 37, customs 35, air 34, sea 33, land 32, moving 25, courier 20, project cargo 15, cold chain 11, dangerous goods 10.

### 4.2 The must-have list, with the evidence for each

1. **A quote form that asks the RFQ's questions, and a reply promise.** Evidence: Freightos 2018 (57 hours, 72% no quote, 5 of 20 never confirmed receipt); 41% of forwarders plan quoting and booking tools (FreightWaves 2024); 3 of 41 UAE sites promise instant quotes. An auto-acknowledgement and a stated reply time cost nothing.
2. **Tracking in the first screen, by AWB or phone number, and a login for accounts.** Evidence: 80% of shippers want a tracking portal and 52% have left a provider over tracking tools; 26 of 41 home pages offer tracking, 6 a login. ZAJEL's site, as our case study publishes it, puts AWB tracking in the first screen and tracks by AWB or mobile number.
3. **A page for every service and every lane worth selling,** each with facts no other page has (transit times, documents, price basis, 2026 route options). Evidence: B04 (10 of 10 lane pages), Google's doorway policy. ZAJEL's new site has "a page for every service", with pages such as customs clearance in the UAE, warehousing in Dubai and international shipping from the UAE (case study).
4. **Arabic where the lanes or the buyers are Arabic-speaking,** written natively, on its own URLs with hreflang (our C25 post covers the method). Evidence: §3.1, §3.9 and §4.1. ZAJEL's site is English only today (our read, 7 Oct), so it is not Arabic proof.
5. **Customs and documentation guides.** Evidence: B02 and B12 put customs pages and Dubai Customs itself on page 1; the Green Corridor documents (bill of lading, manifest, Oman clearance then Hatta) were the year's most practical content. ZAJEL's customs clearance page ("Every Border, Every Document, Handled", with a "Get a Clearance Quote" button) is in our case study.
6. **Credentials with numbers and dates** (NAFL, FIATA, IATA, AEO, ISO, Dubai Customs registration), not a logo strip. Evidence: §2.3.
7. **WhatsApp and phone a thumb away on mobile.** Evidence: 31 and 38 of 41. ZAJEL's phone layout keeps rates, tracking, sending, business and branches in a bottom bar (case study).
8. **A careers page.** Evidence: Google's suggestions for "logistics company in dubai" are mostly careers, salary, vacancy, jobs and hiring, and for "logistics company in kochi" vacancy, freshers and internship (9 Oct); Kerala Trends: logistics jobs 54 and logistics course 33 against logistics marketing 1. Assumption: a careers page takes job seekers out of the sales inbox and is the landing page for driver hiring ads.
9. **A service-updates page** for disruptions, peak cut-offs and holidays (Eid, Ramadan, Onam, Diwali). Evidence: §2.4.
10. **Measurement:** quote forms, calls and WhatsApp chats tracked to revenue (our `offline-conversion-tracking` post is the method).

---

## 5. Creative and branding needs

| Need | Demand (Planner, 9 Oct; bands) | Rules and facts | Our proof (as published, with labels) |
|---|---|---|---|
| **Fleet livery** (vans, trucks, trailers, containers) | not measured ("vehicle branding" phrasings were not in the run) | Dubai Decree No. 6 of 2020, Art. 5(b): the RTA issues permits for advertisements "on any Vehicle" ([Dubai Legislation Portal](https://dlp.dubai.gov.ae/Legislation%20Reference/2020/Decree%20No.%20(6)%20of%202020%20Regulating%20Advertisements%20in%20the%20Emirate%20of%20Dubai.html)). Whether a company's own name and logo on its own fleet needs a permit is not explicit: **not verified**, ask the RTA before advising clients. Secondary sources quote fees of AED 100 to 2,500 a year (not verified) | Tagus Global's guidelines: solid bands of the mark on trailer, box-truck and container livery (**mockups**, as the brand study says) |
| **Company profile and brochure** | "logistics company profile design" 10 to 100 in all six markets; "logistics brochure design" 10 to 100 in India, Kerala, the UAE, Saudi Arabia (High competition) and Oman, Bahrain and Kuwait | Tender registration packs (§3.8); trade shows (§3.7) | Tagus Global (brochure, cards, bilingual seal) |
| **Logo and brand system** | "logistics logo design" India 100 to 1K (Rs 5), 10 to 100 in the five Gulf and Kerala columns; "logistics branding" India 100 to 1K (Discover); "logistics company branding" 10 to 100 in five markets | Discover India also shows navigational logo searches ("xpo logo"), so part of this is designers and students | Tagus Global (master brand across Freight & Logistics, Facility Management, Travel & Holidays). **No claim on ZAJEL's new logo** (consent register) |
| **Video** | "logistics corporate video" 10 to 100 in India and Kerala, 0 to 10 elsewhere | Trade-show loops, recruitment reels, route explainers | ZAJEL's 32-second AI brand film "Every city has its rhythm", labelled AI-made |
| **Social content** | "social media marketing for logistics companies" 10 to 100 India and Kerala, 10 to 100 Oman, Bahrain and Kuwait (High) | Platform reach in §3.4 | ZAJEL creatives (named in the case study, none shown) |

---

## 6. Software needs

| Need | Evidence | Demand (Planner) | Our proof and owner page |
|---|---|---|---|
| **Customer tracking portals** | 80% of shippers want one; 62% of forwarders are investing in customer-facing tracking (FreightWaves 2024); 6 of 41 UAE home pages link a login | "logistics tracking website" UAE 10 to 100 (Discover) | ZAJEL's site and app tracking; software and app pages |
| **Customs and document portals** | Dubai Customs registration through Dubai Trade; the Green Corridor's document flow | not measured | **ZAJEL's portal**: "One Portal for All Customs Documents", in collaboration with Dubai Customs; designed by us, development supported, live (checked 7 Oct 2026). Never described as e-invoicing work (register, C23) |
| **Courier and delivery apps** | ZAJEL app: tracking-led home, domestic and international booking, route and history, address change or collection from a nearby Amer centre, live rider tracking; 50K+ downloads on Google Play (30 Sep 2026) | "logistics app development company" India 100 to 1K; "courier app development" India 10 to 100 (Rs 167); "delivery app development" 10 to 100 in five markets; "logistics app development cost" UAE 10 to 100 (Discover) | ZAJEL app (interface designed, development supported); `/services/app-development` (opening in push 25) |
| **ERP, TMS and forwarding systems** | WiseTech (CargoWise) serves "more than 20,000 logistics companies" in 193 countries, including **24 of the 25 largest forwarders and 47 of the top 50 3PLs**, and claims up to about 50% labour savings from six AI agents (vendor claim; FY26 results, ASX announcement 2026/52, 26 Aug 2026) | "logistics software development company" India 100 to 1K (Rs 415); IT run: logistics, courier, delivery and freight software 100 to 1K in India, 10 to 100 in the UAE with UAE bids up to Rs 1,110 | The IT plan keeps these as sections of the software, ERP and app pages, never an industry-by-product page; vendor product searches are skipped |
| **E-invoicing integration** | Phase 1 (revenue AED 50 million or more): appoint an Accredited Service Provider by **30 Oct 2026**, live **1 Jan 2027**; phase 2: appoint by 31 Mar 2027, live 1 Jul 2027; government live 1 Oct 2027 ([KPMG, 22 Jul 2026](https://kpmg.com/us/en/taxnewsflash/news/2026/07/tnf-uae-phased-implementation-of-e-invoicing-beginning-january-1-2027.html)). Exclusion 4(1)(d) covers **airlines'** AWB cargo for 24 months only ([Decision 243 of 2025](https://mof.gov.ae/wp-content/uploads/2025/09/Ministerial-Decision-no.-243-of-2025-on-the-Electronic-Invoicing-System.pdf), read 9 Oct). B2C stays out for now (Decision 244, as C23 quotes) | not measured for logistics | C23 and the planned IT5; we are not a provider |
| **Messaging** | WhatsApp utility templates for shipment updates (§3.5) | not measured | `whatsapp-crm-guide`; planned IT6 |

---

## 7. Market context (dated)

**UAE**
- GDP AED 1.9 trillion in 2025, up 6.2%; non-oil GDP up 6.8% to AED 1.5 trillion; **transport and storage up 7.8%**; trade the largest non-oil sector at 16.9% (FCSC data via [Zawya](https://www.zawya.com/en/economy/gcc/uae-economy-grows-62-in-2025-as-non-oil-sectors-drive-expansion-x7hubk7n), read 9 Oct).
- Dubai: transport and storage was **13% of Dubai's GDP** in Q1 2025 (AED 15.7 billion, up 2%) ([Dubai Media Office, 14 Aug 2025](https://www.mediaoffice.ae/en/news/2025/august/14-08/dubais-gdp-reaches)).
- Non-oil foreign trade **about AED 3.8 trillion in 2025, up 27%** (WAM, 31 Jan 2026; WAM's page did not render for us, the figure is corroborated by Gulf Business and TradeArabia in search results); **AED 1.94 trillion in H1 2026, up 13.1%**, non-oil exports a record AED 453 billion (The National and Khaleej Times, 8 Sep 2026).
- **Dubai's role:** World Bank LPI 2023 ranks the UAE 7th, the only MENA country in the top 10 (press release 21 Apr 2023; ranks via Arabian Business and MEED). Jebel Ali: origin-and-destination volumes up about 9% in 2025, a record 1.5 million vehicles across DP World's Dubai terminals, breakbulk 5.67 million tonnes ([DP World, 12 Mar 2026](https://www.dpworld.com/en/news/releases/uae/dp-world-reports-record-244-bn-revenue-and-64bn-ebitda-for-2025)). DXB handled 2.15 million tonnes of cargo in 2025, 11th in the world, down 1.4% (ACI via Khaleej Times; search summary). Dubai's D33 agenda aims for a top-five logistics hub (search summary of u.ae).
- **Free zones:** JAFZA "now hosts more than 11,000 businesses", USD 190 billion of trade in the 12 months to its 40th anniversary, up 15% ([DP World, 2025](https://www.dpworld.com/en/news/releases/uae/jafza-turns-40-with-record-190bn-in-trade)). Dubai South: 653 new companies in 2025, over 4,200 operating, including the EZDubai e-commerce zone (Dubai Media Office, 29 Jan 2026; search summary). DAFZ, KEZAD, SAIF Zone, Hamriyah and RAKEZ named only; their figures not read.
- **E-commerce and last mile:** UAE e-commerce **AED 42.2 billion in 2025** (from AED 17.6 billion in 2020, 19% a year), **15.7% of retail**, forecast AED 67.2 billion by 2030, with quick commerce and last-mile delivery named as trends (EZDubai and Euromonitor, sixth edition, 28 Sep 2026, [press release](https://www.zawya.com/en/press-release/research-studies/ezdubai-logistics-hub-uae-e-commerce-market-size-reaches-aed-42.2bln-in-2025-1286875)). Editions differ in method: the previous edition gave AED 32.3 billion for 2024, so the two are not a growth rate. Aramex: domestic express kept growing in Q2 2026 (§2.4).
- **2026 disruption** and **e-invoicing:** §2.4 and §6.
- **Market size:** I quote no "UAE logistics market USD x billion" figure: the commercial estimates disagree and none could be checked.

**GCC.** Saudi Arabia's transport and logistics strategy aims to raise logistics zones from 22 to 59 by 2030 and the sector's GDP share from 6% to 10% (GDN and Arab News; secondary, not verified at the ministry). DP World's modernised Jeddah South terminal doubled capacity to 4 million TEU (DP World, 12 Mar 2026). Oman's Sohar and Duqm carried UAE-bound cargo in 2026 (§2.4). Planner: Qatar, Saudi Arabia and Oman, Bahrain and Kuwait show 10 to 100 at most for any logistics-marketing phrase.

**India.** Logistics costs 7.8% to 8.9% of GDP in 2021-22, down from 8.8% to 10% in 2012-13 (NCAER for DPIIT, released 14 Dec 2023; via Business Standard, search summary); National Logistics Policy, Sept 2022; LPI 2023 rank 38. India is where the measurable demand for our services sits (§8).

---

## 8. What the logistics vertical can bring, and the page set it supports

**Measured demand (Planner, 9 Oct 2026; floor / geometric midpoint / Planner midpoint, searches a month; sums of bands, so overcounts where Planner pools variants):**

| Intent group (phrases) | India | UAE | Qatar | Saudi | Oman, Bahrain, Kuwait | All five |
|---|---|---|---|---|---|---|
| Hire a marketing partner (13) | 130 / 416 / 650 | 90 / 297 / 465 | 20 / 70 / 110 | 50 / 184 / 290 | 30 / 114 / 180 | 320 / 1,081 / 1,695 |
| Website design and build (7) | 70 / 224 / 350 | 70 / 224 / 350 | 20 / 70 / 110 | 40 / 137 / 215 | 30 / 108 / 170 | 230 / 763 / 1,195 |
| Branding and creative (4) | 40 / 128 / 200 | 30 / 99 / 155 | 10 / 38 / 60 | 30 / 99 / 155 | 30 / 99 / 155 | 140 / 463 / 725 |
| How-to, for posts (4) | 40 / 128 / 200 | 20 / 70 / 110 | 10 / 38 / 60 | 20 / 67 / 105 | 20 / 70 / 110 | 110 / 373 / 585 |
| Apps and software (5; the IT pages own these) | 230 / 728 / 1,150 | 40 / 131 / 205 | 10 / 41 / 65 | 40 / 131 / 205 | 20 / 70 / 110 | 340 / 1,101 / 1,735 |
| Ambiguous heads (logistics marketing, logistics website, logistics logo design) | 300 / 948 / 1,500 | 30 / 96 / 150 | 30 / 96 / 150 | 30 / 96 / 150 | 30 / 96 / 150 | 420 / 1,332 / 2,100 |

The ambiguous heads are mostly not buyers: Discover's India ideas at 100 to 1K are largely navigational ("vrl website", "xpressbees website", "xpo logo"); Trends' top related query for "logistics website" is "logistics website template"; worldwide interest in "logistics marketing" is led by Zimbabwe, Ethiopia and South Africa (students, assumption).

**Clicks and enquiries (the IT plan's assumptions, §14.1: Advanced Web Ranking's curve, 19.4% at #1, 6.0% at #3, 2.7% at #5; enquiries 1.5% to 8% of service-page visits and 0.2% to 1.5% of post visits):**
- If one logistics page held #3 on all 24 hire phrases: about 41 / 138 / 217 clicks a month; at #1, 134 / 448 / 701.
- Realistic by month 12 (assumption: average position 5 to 8, UAE wordings lower from `.in`): about **30 to 60 clicks** to the page plus **20 to 50** to posts, so **50 to 110 visits and about 0.5 to 5 enquiries a month, middle case 1 to 2**; floor volumes cut this by about two thirds.
- **The case for doing it anyway:** a logistics client buys a bundle (ZAJEL's published scope runs from portal and app to website, film, SEO and IT support), so two or three clients a year would justify one page and a few posts. Assumption: no fee data was used.

**Can `.in` rank for UAE logistics wordings?** On Bing (first run, 9 Oct 13:09 IST, `serp.csv`), pages from firms with only Indian contact details already rank for UAE-named logistics searches: nrdigitalagency.com #2 for "digital marketing for logistics companies uae", startdesigns.com #1 for "logistics website design dubai", vedmint.com #3 for "courier website design dubai", codingclave.com and graphikrafts.com on page 1; pixbitsolutions.com (Calicut plus an IFZA company) shows a named Dubai logistics client (Relybond Logistics). Most rival agency pages show no named logistics proof (first run's `data/cluster-tables.md`: of 19 UAE agency pages, Bird Marketing alone showed a logistics client, Aramex, from snippets). **So the vertical may differ from the IT heads, on Bing.** Google is unmeasured. Test: a signed-out Google read (UAE location) of "digital marketing for logistics companies", "logistics website design", "logistics marketing agency" and "logistics company profile design". Threshold: if two or more of Google's UAE top 10 for each come from firms without a UAE address, the logistics page may carry UAE copy and proof; if none, UAE wordings wait for `marketlube.ae` (D42). Either way, SEO-KEYWORDS §0 rule 4 keeps "in Dubai / in UAE" agency phrasings to one-sentence mentions on `.in`; they have no measured data, so the rule costs nothing here.

**The page set the demand supports (for the plan stage to confirm):**
- **One** industry page, `/industries/logistics` (gate: one published case study at launch, ZAJEL; **three real projects by day 90**: ZAJEL and, if counted, Tagus Global make two; a third logistics project is needed, so ask the founder for any other courier, cargo, forwarding or transport client).
- Logistics sections, not pages, on the app, software and web pages for the app and software phrases.
- **5 to 8 posts in 12 months** from §9's first tier, inside the site-wide pace rule (IT plan §2b.4).
- **No** buyer sub-pages (forwarders or couriers: one client each at most), **no** city or country logistics pages on `.in` (rule 4 and Google's doorway examples).

---

## 9. Post ideas (23)

Every idea names its first-party element (CONTENT-AUTHORING §1). "Owner" means the query check against SEO-KEYWORDS and the live posts. Tier 1 = measured query plus our own data: build first. Tier 2 = useful, partly measured: build as the pace rule allows or Search Console shows demand. Tier 3 = needs data, a decision or a refresh instead.

### Tier 1

**P1. How to Market a Logistics Company in the UAE and India** (54 characters)
- **Question:** Which channels, in which order and at what effort, win customers for a forwarder, courier or cargo company in 2026?
- **Query:** "how to market a logistics company" (India 10 to 100, Kerala 10 to 100), "logistics marketing strategy" (10 to 100 in five markets), "logistics marketing ideas" (10 to 100 in all six).
- **Sources:** FreightWaves and Logixboard 2024; Freightos 2018; DataReportal Digital 2026 UAE; the 95:5 rule; Dubai eSupply; Breakbulk and FLOW listings; the Green Corridor release.
- **Our data:** the 12-search SERP table; the 41-site check; Trends and suggest reads; ZAJEL's scope as one worked example (founder label).
- **Owner:** none; links to the logistics page in the first 150 words.

**P2. SEO for Logistics Companies: Lanes, Services, Directories** (57)
- **Question:** Which searches can a logistics firm's own site win (lanes, services, Arabic), and which belong to directories and reviews?
- **Query:** "seo for logistics companies" (India and Kerala 10 to 100, Low; UAE 10 to 100), "logistics seo" (India, Kerala and UAE 10 to 100), "seo for courier companies" (India 10 to 100).
- **Sources:** Google's spam policies (doorways, 28 Aug 2026), Google's guidance on localized versions, the Bing-share caveat (StatCounter).
- **Our data:** B01 to B12 (53 of 99, 10 of 10, 15 of 20); 14 of 41 sites with three or more lane links; FAQ markup on 7 of 41; ZAJEL's SEO chapter, which claims no rankings yet.
- **Owner:** none (the SEO pillar owns "seo company"). Do not cite zajel.com's SEO until its canonical and sitemap are fixed (§0.7).

**P3. Logistics Company Profile and Brochure: What to Include** (55)
- **Question:** What should a logistics company profile and brochure contain for RFQs, tenders and trade shows, page by page?
- **Query:** "logistics company profile design" (10 to 100 in all six markets), "logistics brochure design" (10 to 100 in five).
- **Sources:** Dubai eSupply and ADGPG registration documents; NAFL, IATA and ICP requirements (§2.3); Breakbulk.
- **Our data:** a page-by-page template we write; Tagus Global's book (brochure, cards, bilingual seal; mockups labelled).
- **Owner:** none; links to the logistics page and `/services/branding`.

**P4. Logistics Websites in the UAE: What 41 Company Sites Show** (57)
- **Question:** What do ranking UAE logistics sites have and lack, and what should yours add first?
- **Query:** "freight forwarder website", "best logistics websites", "3pl websites", "logistics tracking website" (UAE 10 to 100 each, Discover); "logistics company website examples" (Google suggest). The hire phrase "logistics website design" (10 to 100 in all six) stays with the logistics page.
- **Sources:** FreightWaves 2024; Freightos 2018; Google's doorway policy.
- **Our data:** the 41-site table (§4.1), re-read in the week of writing; ZAJEL's website features as published.
- **Owner:** the logistics page owns the hire intent; the post takes the examples-and-checklist angle.

**P5. Logistics Branding: One System From Logo to Livery** (50)
- **Question:** How does a logistics brand stay one company across trucks, containers, uniforms, an app and social?
- **Query:** "logistics branding" (India 100 to 1K, Discover), "logistics company branding" (10 to 100 in five), "logistics logo design" (India 100 to 1K).
- **Sources:** Dubai Decree 6 of 2020 Art. 5(b) (vehicle advertisements); Saudi and UAE bilingual signage norms (via C25's sources).
- **Our data:** Tagus Global's master brand and livery applications (mockups); our `brand-guidelines-examples` post links in.
- **Owner:** none; not "logistics branding agency" (no data anyway).

**P6. How to Get Customers for a Courier Business** (43)
- **Question:** Where do a courier's first 100 business accounts and consumer customers come from?
- **Query:** "how to get customers for courier business" (India 10 to 100, **High** competition: advertisers want it), "courier company marketing" (no data).
- **Sources:** EZDubai and Euromonitor 2026 (e-commerce share, last-mile trend); Meta's WhatsApp pricing; Google Business Profile guidelines.
- **Our data:** ZAJEL's review count against Quiqup and Aramex (public counts, 30 Sep 2026, labelled ZAJEL's, not our results); B03 page 1; 31 of 41 sites on WhatsApp.
- **Owner:** none.

### Tier 2

**P7. Social Media for Logistics Companies: What to Post** (50)
- **Question:** What should a logistics company post on LinkedIn, Instagram and TikTok, and for whom?
- **Query:** "social media marketing for logistics companies" (India and Kerala 10 to 100; Oman, Bahrain and Kuwait 10 to 100, High).
- **Sources:** DataReportal (platform reach); the 95:5 rule.
- **Our data:** ZAJEL's AI film (labelled); route-update examples from §2.4.
- **Owner:** `/services/social-media-marketing` owns the agency intent.

**P8. Trust Signals for UAE Forwarders: FIATA, IATA, AEO, ISO** (55)
- **Question:** Which memberships and certifications matter to UAE shippers, what does each take and cost, and how do you show them?
- **Query:** not measured ("fiata membership uae", "aeo certification uae" for the next Cowork run; threshold 10 to 100 in the UAE).
- **Sources:** NAFL membership page (fees, capital rule); IATA's UAE requirements; ICP's AEO page; Dubai Customs FAQ.
- **Our data:** 13 of 41 with a badge, AEO on none.
- **Owner:** none.

**P9. Google Reviews for Couriers: What 180 Dubai Listings Show** (57)
- **Question:** How much do reviews matter for couriers, and how do the leaders earn them?
- **Query:** not measured.
- **Sources:** Google Business Profile guidelines and review policies.
- **Our data:** the 30 Sep 2026 Maps check (re-run before writing, with dates); ZAJEL's numbers as published.
- **Owner:** none.

**P10. Freight Leads: Where B2B Logistics Enquiries Come From** (54)
- **Question:** Which lead sources work for forwarders (directories, freight-request marketplaces, tenders, LinkedIn, search), and how fast must you reply?
- **Query:** "logistics lead generation" (India 10 to 100 with the run's highest bid, Rs 599; UAE 10 to 100). The logistics page may take this as an H2; if so, the post targets "freight forwarder leads" (no data) or merges into P1.
- **Sources:** CargoLinked (1,216 Dubai listings, freight requests); eSupply; ADGPG; FreightWaves 2024 ("winning new business" 3.82); Freightos 2018.
- **Our data:** the SERP table; 3 of 41 instant quotes.
- **Owner:** check the logistics page's H2 first.

**P11. Shipment Tracking Pages: What Customers Expect in 2026** (54)
- **Question:** What should a tracking page and its notifications show (statuses, exceptions, WhatsApp, proof of delivery)?
- **Query:** "logistics tracking website" (UAE 10 to 100).
- **Sources:** FreightWaves 2024 (80%, 52%); Meta's utility-message pricing.
- **Our data:** ZAJEL's AWB and phone-number tracking and the app's live rider tracking (as published); 26 of 41 sites.
- **Owner:** none; links to `/services/app-development` and the software page.

**P12. Courier App Features: Booking, Tracking and Changes** (51)
- **Question:** What does a courier app need on day one, and what can wait?
- **Query:** "courier app development" (India 10 to 100, Rs 167), "logistics app development cost" (UAE 10 to 100).
- **Sources:** Google Play's listing data; our published price list once push 25 is live.
- **Our data:** the ZAJEL app's features (tracking-led home, booking, address change, Amer-centre collection, live rider tracking; 50K+ downloads, 30 Sep 2026).
- **Owner:** IT1 (`app-development-cost-india`) owns app cost. Write P12 as features, or fold it into IT1 as a section unless a courier-app phrase measures 100 to 1K.

**P13. UAE E-Invoicing for Freight Forwarders and Couriers** (51)
- **Question:** Do forwarders and couriers have to e-invoice, what does the airline AWB exclusion cover, and what must a TMS send to the provider?
- **Query:** not measured. Must not take C23's "uae e invoicing timeline" or IT5's integration angle.
- **Sources:** Decision 243 Art. 4(1)(d); KPMG, 22 Jul 2026; MoF guidelines v1.1 (as C23 cites).
- **Our data:** a field checklist built from the Ministry's data dictionary. ZAJEL's portal is never called e-invoicing work.
- **Owner:** may be better as a C23 refresh section (the "by an airline" fix) plus a few lines in IT5.

**P14. Logistics Events in the Gulf and India, 2026 to 2027** (52)
- **Question:** Which logistics events are worth a stand or a visit, and what should you bring?
- **Query:** not measured; perishable, so refresh quarterly.
- **Sources:** organisers' pages (§3.7), each re-read the week of publishing.
- **Our data:** a booth-kit checklist; ZAJEL's film as a loop example.
- **Owner:** none.

### Tier 3

**P15. Lane Pages for Cargo Companies: Rank Without Doorways** (53)
- **Question:** How do you write "cargo to India" or "shipping to Saudi" pages that rank and aren't doorways?
- **Query:** customer lane searches (unmeasured; the Cowork run in §3.2 decides). Gate: write only if P2 shows lane-page queries in Search Console, or merge into P2.
- **Sources:** Google's doorway policy.
- **Our data:** B04's ten pages, dissected (price per kg, guides, URLs).

**P16. Route Disruptions: How to Keep Shipping Customers Informed** (58)
- **Question:** What should a forwarder publish, send and post when routes change?
- **Query:** not measured.
- **Sources:** DMO 17 May 2026; Khaleej Times and The National, 8 Sep 2026; Aramex Q2 (Khaleej Times, 5 Aug 2026).
- **Our data:** our site read (1 of 41 home pages with route analysis on 9 Oct).
- **Caution:** operational facts only, no politics.

**P17. Hiring Drivers for the Gulf: Recruitment Ads That Work** (54)
- **Question:** How do logistics firms and recruiters fill driver and warehouse roles fast (careers page, Meta lead forms, WhatsApp), and what does an application cost?
- **Query:** not measured.
- **Sources:** Meta lead ads documentation; MOHRE rules on job advertising (to be read).
- **Our data:** Drillshore's placement drives as published: 9,602 applications at ₹5.67 each in Meta's count, more than half for jobs in Abu Dhabi, roles from rig jobs to drivers. They are always Drillshore's own drives, never placements we made (register §10). Plus the careers-page data in §4.2.

**P18. Fleet Livery in Dubai: Design Rules and the RTA Permit** (54)
- **Question:** What makes livery readable at speed, and when does Dubai require a permit?
- **Gate:** the RTA question in §5 answered first.
- **Sources:** Decree 6 of 2020 Art. 5(b) and the RTA's service page.
- **Our data:** Tagus Global livery mockups.

**P19. Door-to-Door Cargo Marketing: Winning Expat Customers** (53)
- **Question:** How do cargo firms win expat senders (lanes, price per kg, festival peaks, language)?
- **Query:** unmeasured (the §3.2 run decides).
- **Sources:** Trends and suggest; our `how-to-target-nris-facebook-ads` and `click-to-whatsapp-ads-guide` posts.
- **Our data:** B04's page 1; the Arabic lane suggestions.

**P20. Google Ads for Cargo Companies: What a Quote Click Costs** (56)
- **Question:** Which logistics searches are worth paying for, and what does a click cost in the UAE and India?
- **Gate:** the Cowork run in §3.2 (three or more lane phrases at 1K to 10K).
- **Our data:** that run.
- **Owner:** none (`/services/performance-marketing` owns the agency intent).

**P21. Customer Portals for Forwarders: Build, Buy or Add On?** (54)
- **Question:** Should a forwarder use its TMS vendor's portal, buy a SaaS layer or build its own?
- **Query:** not measured (vendor-product searches are on the IT plan's skip list).
- **Sources:** WiseTech FY26; FreightWaves 2024 (62% and 41% investment plans).
- **Our data:** ZAJEL's portal (design, development supported).

**P22. Customs Documents Online: What a Customs Portal Does** (52)
- **Question:** How do courier and clearing clients move customs paperwork online, and what should the portal do?
- **Sources:** Dubai Customs FAQ; Customs Policies Booklet; the Green Corridor.
- **Our data:** ZAJEL's portal as published, including the 2013 agreement with Dubai Customs to carry original customs documents by express courier.
- **Gate:** may merge with P21.

**P23. Arabic Pages for Logistics Sites: What to Translate First** (57)
- **Recommendation:** do this as a **refresh of C25** (`arabic-english-website-design`) with a logistics section (§3.9, §4.1 data) rather than a new URL, to avoid splitting "arabic website design". Native reviewer still pending (D21).

**Overlaps checked:** C23, C25, C24, C28, `whatsapp-crm-guide`, `click-to-whatsapp-ads-guide`, `ai-video-ads-vs-shoot`, `corporate-video-ideas-kerala-businesses` and IT plan posts IT1, IT5 and IT6. Logistics corporate video is a section, not a post, because "logistics corporate video" is 10 to 100 in India and Kerala only and two video posts already exist.

---

## 10. Could not verify, assumptions, flags

**Not verified:**
- Google's own results for any search here (Bing only).
- End-customer search volumes and bids (lanes, couriers, customs).
- Whether own-fleet branding needs an RTA permit, and the RTA's fees.
- IATA's staff-certification numbers for UAE agents.
- The TDRA courier licence (secondary source).
- FIATA's bill-of-lading rule, and NAFL's FIATA date (secondary).
- FLOW's organiser; Seatrade 2027, Middle East Rail 2027 and India Warehousing Show dates.
- The Hormuz dates (secondary summaries); Customs Notice 04/2026 (summary).
- Aramex's "+48.8%" freight forwarding growth (seen only in a search snippet, so not used).
- The DXB 2025 cargo figure (ACI via Khaleej Times, summary); Dubai South figures (summary); Saudi strategy numbers (secondary).
- WAM's 2025 trade release (did not render; corroborated by others).
- The FreightWaves survey's total sample (inferred).
- Gartner's B2B journey figures: Gartner refused our read (HTTP 403), so they are not used.
- Any reliable UAE cash-on-delivery share (none found, none used).

**Assumptions:**
- What an RFQ asks (§2.2).
- That careers pages divert job seekers.
- That directory profiles are cheaper first-page presence.
- That route options now sit beside price in Gulf RFQs.
- The click and enquiry model in §8 (the IT plan's rates).
- That ZAJEL-type bundles justify a niche vertical.

**Flags for the founder or the plan:**
1. zajel.com's localhost canonical, robots and sitemap (§0.7).
2. C23's AWB line needs "by an airline" (§0.8).
3. Tagus Global and Drillshore are logistics-relevant published proof that the brief did not list. Does Tagus Global count toward the industry page's day-90 gate of three projects?
4. Ask whether any other courier, cargo, forwarding or transport client exists (the third project).
5. A Cowork run: about 40 end-customer logistics phrases (UAE, India) plus a signed-out Google read of the four UAE logistics wordings in §8.

**Sample limits:**
- The 41-site check is home pages only, of SEO-active firms that rank on Bing.
- Trends values are relative within each comparison.
- Planner bands are ranges, and their sums overcount pooled variants.

---

## 11. Files

**Data and method (scratchpad, `logistics-plan/`):**
- `buyers-raw/buyer-serp.csv` and `buyers-raw/serp/` (12 searches, raw HTML)
- `buyers-raw/site-features.csv` and `buyers-raw/sites/` (41 home pages and the fetch log)
- `buyers-raw/zajel-home-now.html`
- `buyers-raw/mof-243.txt` (Decision 243 text)
- `buyers-raw/logixboard-fw-2024.txt` (survey text)
- `buyers-raw/wtc-fy26.txt` (WiseTech FY26 text)
- `buyers-raw/dpw-2025.html`, `buyers-raw/dpw-jafza40.html`, `buyers-raw/nafl-events_.html`

**Tools:** `buyers-tools/analyze_sites.py`, `buyers-tools/fetch_sites.sh`, `buyers-tools/html2text.py`, `buyers-tools/sites.tsv`, `buyers-tools/buyer-serp-queries.tsv`

**Reused from the first run:** `raw/suggest/`, `raw/trends/`, `raw/nafl-*.html`, `raw/breakbulk-me.html`, `raw/cargolinked-dubai.html`, `raw/yp-courier.html`, `raw/wtc-fy26.pdf`, `raw/zajel-robots.txt`, `raw/zajel-sitemap.xml`, `serp.csv`, `data/cluster-tables.md`

**Repo, read only:**
- `docs/research/keyword-planner/2026-10-09-logistics/` (README.md, volumes-logistics.csv, raw/disc-*.csv)
- `docs/research/keyword-planner/2026-10-09-it/volumes-708.csv` and `discover-ideas.csv`
- `src/content/case-studies.ts` (ZAJEL, Drillshore) and `src/content/brand-studies.ts` (Tagus Global)
- `docs/CONSENT-REGISTER.md`, `docs/SEO-KEYWORDS.md`, `docs/CONTENT-AUTHORING.md`, `docs/research/it-services-2026-10-09/plan.md`
