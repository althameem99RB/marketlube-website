# SpiderWorks: authority and off-page signals

**Researcher 2, 8 Oct 2026.** Read between 13:42 and 14:55 IST. Covers domain age and history, what SpiderWorks says about itself, the websites it owns, its Google Business Profiles, directories and review sites, links and mentions from other sites, awards, press and social profiles, and the same signals for marketlube.in. Rankings are in `footprint.md` (Researcher 3); site structure in `architecture.md`; copy and claims in `content.md`. Raw files are in `authority-raw/` (list at the end).

**Read this first.**
- The Google Business Profile figures come from Google Maps' own public data (signed out, `hl=en`, `gl=in`, from an Airtel connection in Kerala). They are Google India map data, not search positions.
- Most directory sites (Clutch, GoodFirms, DesignRush, Sortlist, TechBehemoths, Justdial, Glassdoor) refuse scripted visits. Where the live page refused, I used a dated Wayback Machine copy and say so.
- "Followed link" below means a plain link with no `rel="nofollow"` or `rel="sponsored"`, so it can pass ranking credit.

---

## In one minute

1. **SpiderWorks' main off-page advantage is a group of large, old websites run by the same company.** They are dotnetspider.com (registered 2003), indiastudychannel.com (2007) and techulator.com (2012). All three carry "SpiderWorks Technologies" in the footer. On Majestic's free top-million list they have 723, 409 and 402 referring IP subnets, a count of distinct networks that link to them (ranks 161,274, 446,919 and 461,115). spiderworks.in itself is not on that list (fewer than 273), and neither is marketlube.in.
2. **Those sites publish "Top 10" lists that put SpiderWorks first and link to the exact city page with the exact search phrase.** I found 13 such lists from 2017 to 2026. Examples: "SEO agency in Calicut" links to `/kozhikode/seo-agency` (30 Mar 2026), "digital marketing agency in Calicut" to `/kozhikode/digital-marketing` (16 Apr 2026), "SEO agency in Bangalore" to `/bangalore/seo-services` (24 Jun 2025) and "digital marketing company in Pune" to `/pune/digital-marketing` (29 Dec 2024). Nine of the 13 show the author as "Admin", and that author link goes to the member handle `spiderworks`; three are signed by Tony John, SpiderWorks' founder. In total I found 18 pages with a followed link to a SpiderWorks site. None of the 13 lists says that the site belongs to SpiderWorks.
3. **The lists come out around each city launch.** The Pune list (29 Dec 2024) went up two weeks before the first archived Pune page (15 Jan 2025). The Bangalore list (24 Jun 2025) already linked to a Bangalore page. Four Calicut lists (30 Mar to 13 May 2026) followed the Kozhikode folder (first archived 16 Feb 2026).
4. **SpiderWorks says so itself, and also sells the service.** Its SEO page says: "We own several portals ... We will promote you through those portals too, by creating effective backlinks." I found one client case: dotnetspider's "Top builders in Thrissur" (19 May 2026) links "flats in Thrissur" to vishraam.com, whose footer credits SpiderWorks. dotnetspider also sells "Paid/Promotional Article" slots and offers an "Article Exchange" (they publish your article if you publish theirs). Google's spam policy (updated 28 Aug 2026) lists paid links, excessive link exchanges and optimised anchors in guest posts as link spam.
5. **SpiderWorks has five Google Business Profiles, and only the head office has many reviews.** Kochi head office: 4.7 stars from 92 reviews. Dubai: 5.0 from 27. Worcester, UK: 5.0 from 4. Kozhikode (ground floor, HiLITE Business Park, the same business park as our office): 5.0 from 3. Pune: 5.0 from 1, at flat A905 of a residential project. There is no Bangalore profile. The Kozhikode and Pune profiles link to their city folders; Dubai and the UK link to the .ae and .uk sites. Marketlube has one profile with 4.8 stars from 70 reviews: 23 times their Kozhikode profile and 76% of their head office.
6. **Directories: they are listed almost everywhere, with almost no reviews.** Clutch 0 reviews, GoodFirms 0, Sortlist 0. DesignRush shows only their imported Google rating. TechBehemoths has 5 short reviews from 2017 to 2021, two of them praising SpiderWorks' training course, and "No Portfolio yet". Researcher 3 found these same directories filling 14% of the top-10 places in our 80 searches. We have only a Clutch profile, with 0 reviews.
7. **There is little real third-party proof.** I found no press coverage. The only jury award is one Awwwards Honorable Mention for a Dubai website. The TechBehemoths "Awards Winner 2021, 2022, 2023" badges are free and based on profile strength and votes. The Google Premier Partner badge links to a Google Partners profile I could not open, so it is unverified. Their homepage "Case Studies" section is empty: its only card ("MORE") links to the contact page. Team size claims range from "10-49" (Clutch) to "120+" (homepage); the team page names 48 people.
8. **Lists written by others mention SpiderWorks for free, mostly without a link.** It appears in competitors' self-ranked lists (Noir & Blanco #12 of 13, Traffic Tail #5) with no link or a nofollow link, and I saw no sign of payment. A 2019 Digital Deepak list puts it #1 (nofollow). That list matches Techulator's December 2018 list on 9 of 10 names, and places 6 to 10 are in the same order.
9. **Age and size help, but they do not explain every ranking.** The domain was registered on 19 May 2010 and has been archived every year since 2011; the company says it was founded in 2005. Some network links point at pages that are not in the DuckDuckGo top 20 (`/kozhikode/seo-agency`, `/bangalore/seo-services`, `/bangalore/digital-marketing`; Researcher 3). Meanwhile `/bangalore/ai-video-production`, which has no network link that I found, ranks #1 or #2 in a thin result page.

---

## 1. How it was checked

| Source | What I read | Requests | Notes |
|---|---|---|---|
| spiderworks.in | robots.txt (`Disallow:` empty, so everything allowed), About, Contact, Team, Careers, Gallery | 6 | Homepage, sitemaps and `/seo-services` reused from Researcher 1's files (`arch-raw/`), to avoid re-fetching |
| RDAP (rdap.org, Nominet), AEDA whois | spiderworks.in/.co.in/.uk/.ae/.org/.info, marketlube.in, the three network domains, hatchingweb.com, digitalskillmaster.com | 16 | 13:42 to 14:56 IST |
| Wayback Machine CDX and copies | First captures, a 4,950-row URL list, old homepages, directory pages, the removed Techulator list | about 30 | Archive went offline about 14:30 IST; Justdial copies not checked |
| Network sites | robots.txt (all allow), sitemaps, 26 articles and pages | about 40 | 2 seconds or more between requests |
| Google Maps | `/maps/search/` pages and the `/search?tbm=map` data they load | 26 queries (52 requests) | Both paths are allowed in google.com/robots.txt ("Allow: /maps/search/", "Allow: /search?*tbm=map") |
| Directories | Clutch and LinkedIn via the WebFetch tool; GoodFirms, DesignRush, TechBehemoths and Sortlist via Wayback copies; IndiaMART direct | about 15 | Clutch, GoodFirms, DesignRush, Sortlist, TechBehemoths, The Manifest, Justdial and Glassdoor return 403 to scripts |
| Free authority lists | Majestic Million (file of 8 Oct 05:00 GMT), Tranco API, Common Crawl index API | 1 file, 8, about 12 | See section 7 |
| Discovery | Claude Code's WebSearch tool (a US index) | 22 | Used to find pages, never for positions |

User agent: `Mozilla/5.0 (compatible; MarketlubeResearch/1.0; competitor research; +https://marketlube.in)`. For Google Maps, YouTube, Instagram, Facebook and one test each on Bing and DuckDuckGo I used a standard desktop Chrome user agent string, because those pages are built for browsers. Robots.txt exceptions are listed in section 14.

---

## 2. Age and history

### 2.1 Domains (RDAP, read 8 Oct 13:42 to 14:56 IST)

| Domain | Registered | Registrant shown | Nameservers | What it is now |
|---|---|---|---|---|
| spiderworks.in | **19 May 2010** | SpiderWorks Technologies Pvt Ltd, Kerala (GoDaddy) | Cloudflare (aiden, cass) | Main site |
| spiderworks.info | 16 Sep 2009 | (not shown) | Cloudflare (aiden, cass) | Served dotnetspider's CSS files in 2018 |
| spiderworks.org | 19 Jun 2017 | (not shown) | Cloudflare (aiden, cass) | "SpiderWorks Technologies Pvt Ltd. Dubai \| Kochi \| Pune \| Birmingham" |
| spiderworks.ae | (no date in AEDA whois) | Tony John, SpiderWorks Technologies Pvt Ltd | Cloudflare (aiden, cass) | Dubai site; first archived 16 Aug 2018 |
| spiderworks.co.in | 18 Mar 2020 | SpiderWorks Technologies Pvt Ltd | Cloudflare (aiden, cass) | Serves a 404 page |
| spiderworks.uk | 29 Dec 2021 | (Nominet) | (not read) | UK site; first archived 26 Nov 2022 |
| hatchingweb.com | 15 Dec 2018 | (not shown) | Cloudflare (aiden, cass) | "Web Development Company in India: HatchingWeb"; links to SpiderWorks' Google profile and contact@spiderworks.in |
| digitalskillmaster.com | 25 Feb 2017 | (not shown) | Cloudflare (aiden, cass) | Training site ("Online Digital Marketing Course in Kerala"); last batch date shown 28 Apr 2021 |
| dotnetspider.com | **6 Dec 2003** | (not shown) | Brinkster | Network site (section 4) |
| indiastudychannel.com | **26 Feb 2007** | (not shown) | Brinkster | Network site |
| techulator.com | **4 Mar 2012** | (not shown) | Brinkster | Network site |
| marketlube.in | **27 Feb 2023** | PRIMARKETLUBE LLP (GoDaddy) | GoDaddy | Our site; transferred 30 May 2024 |

spiderworks.com (1995) and spiderworks.net (1997) belong to unrelated US owners. The ae, uk and org sites do not link to spiderworks.in from their homepages (checked 14:21 and 14:52 IST).

### 2.2 How the site grew (Wayback CDX, read 13:45 to 13:52 IST, `wb-cdx-urlkeys.txt`)

- **First capture: 5 Feb 2011.** It was a one-page site titled "SpiderWorks - Outsource to India" for "SpiderWorks Technologies Pvt Ltd, Cochin (India)". It said: "www.dotnetspider.com is a leading .NET tutorial company in India. We have started an offshore development and outsourcing services company." (`wb-2011-home.html`). The homepage has been archived in every year from 2011 to 2026.
- **2016:** a WordPress agency site appears (`/wp-content/`, `/project-view/`, `/partner-view/`, four `/case-studies/` URLs).
- **2018 to 2020:** landing-page subdomains `seoagency.spiderworks.in` and `googleads.spiderworks.in`.
- **2021:** the current custom site (`/company/` paths from 17 Jun 2021, `/theme/` from 12 Sep 2021). The client logo files are named with a hex timestamp that decodes to 20 Sep 2021 (an inference from the file names).
- **City folders (first archived):** Pune 15 Jan 2025 (`/pune/seo-services`); Bangalore 11 Dec 2025 (`/bangalore/crm-development`), with `/bangalore/ai-video-production` on 10 Jun 2026; the Kozhikode hub 16 Feb 2026 and its service pages from 18 Apr 2026.
- **Unique HTML URLs on www, by year first seen:** 2011: 13, 2012: 4, 2014: 2, 2016: 168, 2017: 201, 2018: 158, 2019: 14, 2020: 4, 2021: 103, 2022: 104, 2023: 26, 2024: 79, 2025: 75, 2026: 108 (1,059 in all). Another 3,853 archived URLs are hosting control panel pages (`whm.` and `cpanel.spiderworks.in`), because SpiderWorks also sells web hosting.
- **Today:** 286 URLs in the sitemaps (8 static, 120 services, 102 blog, 21 Kozhikode, 21 Pune, 14 Bangalore; Researcher 1, 13:42 IST).

**marketlube.in on the Wayback Machine:** first capture 6 Oct 2024 (a redirect); 9 URLs in all, mostly client preview subdomains from 2025 (`wb-cdx-marketlube-urlkeys.txt`).

---

## 3. What SpiderWorks says about itself (read 13:50 IST)

| Claim | Where | Check |
|---|---|---|
| Founded 2005 in Kochi by Tony John | About page; schema `"foundingDate":"2005-05-05"`; FAQ "Established in 2005" | The domain dates from 2010. The 2011 site presents an offshore outsourcing service of dotnetspider.com. Clutch, GoodFirms, DesignRush, Sortlist, TechBehemoths and LinkedIn all repeat 2005 |
| Founder background | About: Tony John "started his career in the IT World in 1996 and entered the world of E-commerce and Online Marketing in 1998"; worked "in the USA and Japan" with Bank of America, Home Depot, Hewlett Packard, BroadVision and Omnicell | Not checked |
| Offices | Footer: Kochi (219, Mavelipuram, Kakkanad), Kozhikode ("Hi-Lite Business park", no unit), Pune (A905, Jadhav Wadi), Dubai (Bin Thani Building M07, Al Twar 5), and a heading "BIRMINGHAM" over the address "14 Augusta Dr, Worcester WR5 1TS" | Bangalore is not listed, although the site has a Bangalore folder (14 URLs). Worcester is a different city from Birmingham |
| "21+ Years Of Industry Experience", "1000+ Successful Projects", "120+ Talented Professionals" | Homepage counters | The same site also says "15 years in the Industry" (About) and "18+ years" (homepage social media block) |
| Team | Team page names **48 people**: 3 directors, 2 HR, 25 digital marketing (16 of them in SEO or content roles), 8 development, 5 branding, 4 video, 1 business development | LinkedIn: "Company size: 51-200 employees", "Discover all 133 employees". Clutch: 10 - 49. DesignRush: under 49. TechBehemoths: 10-49. GoodFirms: 50 - 249 |
| "a Google partner Company" with a Premier Partner badge | Homepage; the badge links to `google.com/partners/agency?id=1371011547` | That page is JavaScript-only and showed nothing to a script, so **unverified** (section 13) |
| Proof on the homepage | 15 client logos (including Emaar, Damac, Sobha, South Indian Bank, Indus Motors, Malayala Manorama) and 4 named testimonials (Kiltons UAE, Klean Keepers, Hykon India, Lemon Interior Designers) | The "Case Studies: Learn how we executed campaigns to get results" block holds no case study. Its only card ("MORE") links to `/company/contact-us` |
| Ratings in markup | Homepage Organization `review`: 4.7 from 56. `/bangalore/ai-video-production` and 4 other pages: AggregateRating 4.8 from 60 ratings or 50 reviews | Google shows review stars for Organization or LocalBusiness "only for sites that capture reviews about other" businesses (review snippet guide, updated 2026-09-08). Researcher 1 found more variants (125, 250, 325) |

---

## 4. The owned "portals"

`content.md` quotes SpiderWorks' own SEO page (`https://www.spiderworks.in/seo-services`): "We own several portals, in addition to the SpiderWorks Technologies website. We will promote you through those portals too, by creating effective backlinks." and "We will exchange content, in the form of blogs and articles, with other portals." These are the portals.

### 4.1 Which sites, and how we know they are SpiderWorks'

| Site | Registered | Tranco rank, 7 Oct 2026 | Majestic Million, 8 Oct 2026 | Evidence of ownership (read 13:47 to 14:40 IST) |
|---|---|---|---|---|
| indiastudychannel.com | 2007 | 280,950 | #161,274; 723 referring subnets, 2,241 referring IPs | Footer: "Promoted by: SpiderWorks Technologies, Kochi - India." Its `/digital-marketing/` page: "Contact SpiderWorks Technologies for affordable digital marketing services." |
| dotnetspider.com | 2003 | 1,025,802 | #461,115; 402 subnets | Footer on every page: "Digital Marketing by SpiderWorks Technologies, Kochi - India." Site menu "SEO & Digital Marketing" leads to a page saying "Our web marketing division, SpiderWorks Technologies". A 2012 article by Tony John: "Our parent company, SpiderWorks Technologies Pvt Ltd" |
| techulator.com | 2012 | 1,251,856 | #446,919; 409 subnets | Same footer. Its `/digital-marketing/` page: "Techulator is part of SpiderWorks Technologies Pvt Ltd" |
| spiderworks.in | 2010 | not ranked | **not in the list** (the list ends at 273 subnets) | |
| marketlube.in | 2023 | not ranked | not in the list | |
| quadcubes.com (Calicut competitor, for scale) | | 3,676,148 | #913,454; 284 subnets | |

On all three sites, most of these articles name their author "Admin", and that name links to `/member/spiderworks.aspx` (a login wall hides the profile). Three lists are signed by Tony John.

### 4.2 The lists they publish

All were read on 8 Oct 2026 between 13:49 and 14:40 IST and are indexable (no robots meta, self canonical). "First" means SpiderWorks is the first entry.

| Page | Posted (its own date) | Author shown | SpiderWorks | Link to a SpiderWorks site (anchor, then target) |
|---|---|---|---|---|
| techulator.com/resources/26900-top-10-digital-marketing-agencies-in-calicut | 16 Apr 2026 | Admin | #1 of 10 ("listed in order") | "digital marketing agency in Calicut" to `/kozhikode/digital-marketing`; plus `/kozhikode/` |
| techulator.com/resources/26894-top-10-seo-agencies-in-calicut | 30 Mar 2026 | Admin | #1 | "SEO agency in Calicut" to `/kozhikode/seo-agency` |
| dotnetspider.com/resources/46853-top-5-seo-agencies-in-calicut | 23 Apr 2026 | Admin | first of 5 | "SEO agency in Calicut" to `/kozhikode/seo-agency` |
| dotnetspider.com/resources/46854-top-ten-web-development-agencies-in-calicut | 13 May 2026 | Admin | #1 of 10 | "web development company in Calicut" to `/kozhikode/web-development-services` |
| techulator.com/resources/26762-top-ten-seo-companies-in-bangalore | 24 Jun 2025 | Admin | first | "SEO agency in Bangalore" to `/bangalore/seo-services`; plus `/bangalore/digital-marketing` |
| techulator.com/resources/26628-top-10-digital-marketing-companies-in-pune | 29 Dec 2024 | Admin | #1 of 10 | "digital marketing company in Pune" to `/pune/digital-marketing`; plus the homepage |
| techulator.com/resources/26364-top-10-web-development-companies-in-dubai | 7 Aug 2024 | **Tony John** | #1 ("SpiderWorks Technologies LLC") | "web development company in Dubai" to `spiderworks.ae/web-development-company`. Text: "I chose these firms after closely analyzing almost 50 businesses" |
| techulator.com/resources/18866-list-of-software-development-companies-in-kochi | 15 Jan 2020 | **Tony John** | #1 of 10 | homepage URL |
| techulator.com/resources/18661-list-of-web-development-companies-in-kochi-kerala | 4 Oct 2019, updated 4 Feb 2024 | **Tony John** | first | homepage URL |
| techulator.com/resources/18134-ecommerce-development-companies-in-kochi | 10 Mar 2019 | Admin | first | "e-commerce solutions in Kochi" and "web development companies in Cochin" |
| techulator.com/resources/17809-top-digital-marketing-agencies-in-kerala | 10 Dec 2018 | "Thomas Mathew" | #1 of 10 | "digital marketing agency in Kerala" to the homepage. **Removed:** HTTP 410 by 27 Mar 2023 (Wayback copy of 16 Aug 2022) |
| techulator.com/resources/17669-custom-software-development-companies-in-india | 22 Oct 2018 | Admin | #1 of 6 | in-page anchor only |
| techulator.com/resources/16535-best-seo-companies-in-kochi-kerala | 6 Aug 2017 | Admin | first: "The most experienced SEO company in Kochi" | homepage URL |

Other pages with a followed link to a SpiderWorks site: dotnetspider's "SEO & Digital Marketing" page in the site menu ("digital marketing agency"), techulator `/topics/digital-marketing` ("digital marketing agencies"), dotnetspider 46603 (e-commerce companies in India, 2019), techulator 16479 (Kerala digital marketing trainers, 2017), techulator 17965 ("Digital Marketing Company in UAE" to spiderworks.ae, 2019) and dotnetspider 43780 (2012, "digital marketing agencies in Kerala"). That makes **18 pages with a followed link** (16 to spiderworks.in, 2 to spiderworks.ae), 13 of them with a keyword anchor.

**Disclosure.** None of the 13 lists says the site belongs to SpiderWorks. Two older pages do mention the connection: the 2012 dotnetspider article ("Our parent company") and the 2019 Kochi web development list, which calls SpiderWorks the "parent company" of HatchingWeb, another of its brands, but not of Techulator. The only other hint is the small site-wide footer.

**Who else is on the lists.** Calicut digital marketing (26900): Viral Mafia, OREXIS, "Influential Technologies" (Influocial), Quad Cubes, Sizcom, Do Studio, "Mentegos", LoudIMC and Domaindotin. Calicut SEO (26894): Noviindus, KC Digital, Kcodex, Quadcubes, Maxlead, Cyfer, Sizcom and Influocial (no #9). Marketlube is on none of them. The other entries mostly get no link, or a plain URL.

### 4.3 The same channel is used for clients and sold to others

- **Clients.** dotnetspider.com/resources/46855-top-builders-in-thrissur (19 May 2026, Admin) links "flats in Thrissur" to vishraam.com. The vishraam.com footer links to spiderworks.in (nofollow, read 14:39 IST). techulator.com/resources/26456-top-10-solar-companies-in-kerala (26 Sep 2024) links "solar companies in Kerala" to gslenergy.in. techulator.com/resources/26975-top-10-warehouse-companies-in-dubai (31 Aug 2026) links to bridgewayrelo.com. These links are followed, the pages carry no "sponsored" label, and the last two sites show no SpiderWorks credit.
- **Sold or swapped.** dotnetspider.com/general/promotions (read 14:38 IST) offers: "1. Article Exchange: We may be able to publish your promotional article free of cost if you can publish one of our guest articles on an equally qualified website owned by you. If your website is new or relatively less popular, we may ask you to publish more than one article or include more than one links in the article we provide to you." and "2. Paid/Promotional Article: ... We charge a fee for publishing such promotional articles."

### 4.4 How this sits with Google's rules

Google's spam policies (https://developers.google.com/search/docs/essentials/spam-policies, "Last updated 2026-08-28", read 14:40 IST) give these as examples of link spam: "Buying or selling links for ranking purposes", "Excessive link exchanges ("Link to me and I'll link to you") or partner pages exclusively for the sake of cross-linking", "links with optimized anchor text in articles, guest posts, or press releases distributed on other sites" and "Creating low-value content primarily for the purposes of manipulating linking and ranking signals". Paid links are fine "as long as they are qualified with a rel="nofollow" or rel="sponsored"". I have not seen any Google action against these sites. Our own rules (SEO-PRACTICES §7 and §12) forbid every one of these tactics.

### 4.5 What the links do not explain

On DuckDuckGo India (Bing's index, footprint.md; not Google), the pages these lists point to have mixed results:

- **Ranking:** `/kozhikode/web-development-services` is #6 for "website development company in calicut", and `/kozhikode/digital-marketing` is #9 for "digital marketing agency in kozhikode".
- **Not in the top 20:** `/kozhikode/seo-agency` (linked by two lists as "SEO agency in Calicut"), `/bangalore/seo-services` and `/bangalore/digital-marketing`.
- **Ranking with no network link that I found:** `/bangalore/ai-video-production` is #1 or #2, `/kozhikode/video-production` #2 and `/kozhikode/web-design-service` #4. None of the three sites' latest 2,000-article sitemaps has a video-production list.

So the network mostly adds strength to the domain as a whole. Age, the number of exact-match pages and thin competition in new niches do the rest (`architecture.md`, `footprint.md`). Google India positions were not measured, and Google may weigh these links differently.

---

## 5. Google Business Profiles

Google Maps public data, signed out, `hl=en`, `gl=in`, from an Indian IP (Airtel, Kerala). Read 14:02 to 14:12 IST, 8 Oct 2026. Files `gmaps-*.txt`, `gm3-*`, `gm4-*`.

| Profile (all named "SpiderWorks Technologies") | Address on Google | Stars | Reviews | Photos | Website link on the profile | Categories |
|---|---|---|---|---|---|---|
| Kochi, head office | 219, Mavelipuram, Thrikkakara, Onam Park Zone, Kakkanad, Kochi 682030 | 4.7 | **92** | 152 | spiderworks.in/ | 8: Internet marketing service, Advertising agency, Computer support and services, Marketing agency, Public relations firm, Software company, Web hosting company, Website designer |
| Kozhikode | Ground floor, HiLITE Business Park, Poovangal, Pantheeramkavu, Kozhikode 673014 | 5.0 | **3** | 23 | spiderworks.in/kozhikode | Internet marketing service |
| Dubai | bin Thani building, M07, near Hilal Bank, Al Twar 5, Dubai | 5.0 | 27 | 33 | spiderworks.ae | Internet marketing service, Software company, Web hosting company, Website designer |
| Worcester, UK | 14 Augusta Dr, Worcester WR5 1TS | 5.0 | 4 | 6 | spiderworks.uk | Advertising agency |
| Pune | Vishnu Greens, A905, Jadhav Wadi, Chikhali, Pimpri-Chinchwad 411062 | 5.0 | 1 | 0 | spiderworks.in/pune/digital-marketing | Internet marketing service |
| Bangalore | **none found** ("SpiderWorks Bangalore" returned the Kochi office and an unrelated embroidery shop) | | | | | |
| **Marketlube** (for comparison) | 4th floor, HiLITE Business Park, 1414, HiLITE City, Bypass, Thondayad, Kozhikode 673014 | **4.8** | **70** | 61 | marketlube.in (UTM tagged) | Marketing agency, Branding agency, Video production service, Website designer |

Notes:
- **Growth.** DesignRush showed the head office at "4.7 (69)" on 14 Sep 2025 (Wayback copy), and the homepage markup still says 56. So the head office gained about 23 reviews in 13 months. Our 70 matches Cowork's count of 7 Oct.
- **Review dates.** The four review texts in the head office data are dated 16 Feb 2026, 19 Feb 2026, 26 Feb 2026 and 10 Nov 2025 (Maps shows "7 months ago" and "10 months ago"). One reads: "They are a good team of professionals for web development requirements in Kochi." Whether reviewers were prompted cannot be told from the data.
- **Pune address.** "Vishnu Greens" in Jadhav Wadi is registered under RERA P52100004834 as "Residential / Group Housing", with 1BHK and 2BHK flats in buildings A and B (aurumproptech.in, read 14:53 IST). A905 reads as a flat number.
- **City profiles feed city pages.** The Kozhikode and Pune profiles link to their city folders, which ties each folder to a verified local listing. Bangalore has no such listing.
- **Calicut is where we are stronger.** Their Kozhikode listing has 3 reviews against our 70, in the same business park. It was absent from the 20 Maps results for "digital marketing agency HiLITE Business Park Kozhikode", where Marketlube came 4th (14:06 IST).

---

## 6. Directories and review sites

| Platform | SpiderWorks | Marketlube |
|---|---|---|
| Clutch | clutch.co/profile/spiderworks-technologies: "Reviews (0)", "Hourly rate: < $25", "Number of employees: 10 - 49", Kakkanad HQ, "Founded in 2005" (WebFetch, 14:03 IST). Archived since 19 Oct 2019 | Profile exists, 0 reviews, outdated text (Cowork, 7 Oct) |
| GoodFirms | goodfirms.co/company/spiderworks-technologies-pvt-ltd: "Claimed Profile", "No reviews submitted yet", < $25/hr, 50 - 249 employees, founded 2005 (Wayback copy of 15 Feb 2026) | None (Cowork, 7 Oct) |
| DesignRush | designrush.com/agency/profile/spiderworks-technologies: "A GOOGLE PARTNER COMPANY", "Reviews on Google 4.7 (69)", "Under 49" employees, founded 2005, description "the most trusted digital marketing agency in Birmingham and UK"; no DesignRush reviews (Wayback copy of 14 Sep 2025) | None |
| TechBehemoths | "Verified Company"; "5.0 From 5 reviews" dated 24/10/2017 to 23/1/2021, two of them about the training course ("One of the best institute for study digital marketing course"); "No Portfolio yet", with TechBehemoths' own warning "having no portfolio...it's a little risky"; "TechBehemoths 2023, 2022, 2021 Awards Winner"; "2024 Nominee"; 10-49 staff; <$30/h (Wayback copy of 7 Dec 2024) | None |
| Sortlist | sortlist.com/agency/spiderworks-technologies-pvt-ltd: "Sortlist member since 2018", "awarded 0 times", "No review yet", SEO from €1,000 per project (Wayback copy of 29 Nov 2022) | None |
| Justdial | Listings exist: `0484PX484-X484-170925205650-M8T6` (the ID seems to embed 25 Sep 2017) and "Spider Works" `...190326153515-E5E6`. Justdial refuses scripts and WebFetch; a search snippet gives 4.7 stars, **unverified** | None found |
| Sulekha | None found (search returned only an unrelated "Spider Technosoft") | None found |
| IndiaMART | indiamart.com/spiderworks-technologies-private-limited: "Spider Works Technologies Private Limited", Kochi, GST 32AAJCS1959G1ZA, registered 2017, "Limited Company" (read 14:30 IST) | None found |
| Glassdoor | E1711377: "SpiderWorks Technologies Reviews (20)", about 4.2 stars (search result snippets; the page refuses scripts). One employee review is titled "SpiderWorks Technologies - Best Digital Marketing Agencies in Kochi" | Not checked |
| LinkedIn | "5,416 followers", "Company size: 51-200 employees", "Discover all 133 employees"; latest post 6 days old (WebFetch, about 14:42 IST) | "411 followers", "11-50 employees", "Founded 2022", "Discover all 12 employees"; latest post about 10 months old |
| Awwwards | Profile "Spiderworkstechnologies" (UAE): Works 1, Site of the Month 0, Site of the Day 0, **Honorable Mention 1** (the "DCD Dubai" site; read 14:48 IST) | Not checked |
| Others seen in search results | G2 (sellers/spiderworks), The Manifest (refuses scripts), Qoruz, CB Insights, Gallabox agencies, onestopkerala.com, beststartup.in | None seen |

**Why it matters.** Researcher 3 found Sortlist in the top 20 for 24 of our 80 searches, GoodFirms and TechBehemoths for 20 each, Clutch 13 and Justdial 12 (footprint.md §7). SpiderWorks has a profile on all of them, so it can appear inside those directory list pages even with zero reviews. I could not check whether it does, or at what position, because the live list pages refuse scripts (section 13).

---

## 7. Links from other sites: what free sources show

- **Majestic Million** (free CSV, 8 Oct 2026 05:00 GMT, 81 MB streamed, not stored). It ranks the top million domains by referring IP subnets. The cutoff is 273 subnets at #1,000,000. In the list: indiastudychannel.com (723), techulator.com (409), dotnetspider.com (402) and quadcubes.com (284). Not in the list: spiderworks.in, spiderworks.ae, marketlube.in and webcastletech.com. **So by this measure spiderworks.in's own link spread is modest, below a Calicut rival.** Its edge comes from what links to it (old, large sites with keyword anchors), not from a large number of linking sites.
- **Tranco** (7 Oct 2026, a mix of traffic and link lists): the network sites rank as in §4.1; spiderworks.in and marketlube.in are not in it.
- **Common Crawl** (a hint of how often a host is crawled, which follows its place in their web graph): spiderworks.in had 152 good captures in CC-MAIN-2026-34 (Aug), 58 in CC-MAIN-2026-39 (Sep) and 2 in CC-MAIN-2026-30 (Jul). marketlube.in had none in all three. Quadcubes had 35 good captures in August and none in July (September not checked).
- **Client footer credits** (10 sites sampled from their logo wall and testimonials, read 14:33 IST): fone4.in links to spiderworks.in (followed); kiltons.com links to spiderworks.ae (nofollow). Pittappillil, Skyline Builders, Hykon India, Klean Keepers and Abad Hotels show no credit; Indus Motors, Nolta and Lemon Interiors timed out. Separately, vishraam.com (§4.3) links to spiderworks.in (nofollow).
- **Free backlink checkers.** OpenLinkProfiler now sits behind a Cloudflare Turnstile check; Ahrefs, Moz and Semrush need a login. So there is no full link list here, only the manual sample above.

---

## 8. "Best agency" lists written by others: earned or paid?

| List (read 14:24 to 14:31 IST) | Written by | Date | SpiderWorks | Link | Payment signs |
|---|---|---|---|---|---|
| noirandblanco.com/best-digital-marketing-agencies-in-kerala | An agency that puts itself #1 | 30 Sep 2026 | #12 of 13 | none | none for SpiderWorks |
| traffictail.com/digital-marketing-agencies-in-kerala | An agency that puts itself #1 | undated | #5 | none | none for SpiderWorks |
| onecity.co.in/31-best-seo-companies-in-kerala | An agency that lists itself first | modified 29 Sep 2026 | named 4th in its summary answer; in the full list | nofollow | none: the page says "OneCity has no paid or referral relationship with any agency listed except itself" |
| achisystems.co.ke/keralas-top-8-providers-of-web-design-services | A Kenyan IT firm | 5 Apr 2026 | #2 of 8 | none | none |
| digitaldeepak.com/top-digital-marketing-agencies-in-kochi | A digital marketing trainer | 4 Jun 2019 | #1 of 10 | nofollow (`?ref=digitaldeepak.com`) | none; but **9 of its 10 names match Techulator's Dec 2018 list, and places 6 to 10 are identical and in the same order** (BetterGraph, IBOT, Cearsleg, Social Pulsar, Webcastle) |
| beststartup.in "7 Kerala Based Social Media Management Companies" | A startup listings site | 7 Dec 2022 | #1 of 7 | followed (rel noopener only) | "Get Featured" leads to a PR firm's contact form (thefairmedia.com); price not shown |

**Verdict.** On others' lists SpiderWorks looks **earned, not paid**: competitors include it because it is the best-known old name, and they mostly give it no followed link. The **followed, keyword-anchored "best" links come from its own sites** (§4). An early self-ranked list (Techulator, Dec 2018) seems to have seeded at least one independent-looking list six months later. Marketlube appears on none of the lists checked.

---

## 9. Awards and press

- **Press:** none found. Three searches ("SpiderWorks" with Tony John and interview or news, award, and recognition) returned only directories and unrelated "Spider" firms.
- **Awards:** TechBehemoths "Awards Winner" 2021, 2022 and 2023 and "2024 Nominee". TechBehemoths says it is free and that nominees come from profile strength and then votes ("no one can buy or manipulate an award"). Awwwards: one Honorable Mention (Dubai site). Google Premier Partner badge: unverified.
- **Events:** YouTube videos for "20 Years of Digital Legacy" (with ADGP P Vijayan IPS) and a Dubai office launch. These are their own events, not coverage.

---

## 10. Social profiles

| Profile | SpiderWorks | Marketlube |
|---|---|---|
| LinkedIn | 5,416 followers; posts weekly (latest 6 days old) | 411 followers; latest post about 10 months old |
| YouTube (@SpiderWorks) | 133 subscribers, 83 videos, 19,135 views, joined 27 Jul 2017. Latest uploads: 2 months ago (9 views), 3 months ago "Celebrating 21 Years" (60 views) | Not checked |
| Facebook, Instagram, X | Linked in schema `sameAs`. Counts are hidden without a login, so not counted | Not checked |

Social reach is small and is not what drives their rankings.

---

## 11. Side by side

| Signal | SpiderWorks | Marketlube | Gap we can close? |
|---|---|---|---|
| Domain registered | 19 May 2010 | 27 Feb 2023 | No; time only |
| Archive history | Every year since 2011; 1,059 www URLs | First capture Oct 2024; 9 URLs | Comes with time and links |
| Owned high-authority sites linking in | 3 (dotnetspider, indiastudychannel, techulator) plus brand sites | None | **We will not copy this** (§7 and §12) |
| Majestic Million | Not listed (under 273 subnets) | Not listed | Yes, with earned links |
| Google Business Profiles | 5 (Kochi 92 reviews, Dubai 27, UK 4, Kozhikode 3, Pune 1) | 1 (Kozhikode, **70 reviews, 4.8**) | Already ahead in Calicut |
| Clutch | 0 reviews | 0 reviews | **Yes: a few real reviews put us ahead** |
| GoodFirms, Sortlist, DesignRush, TechBehemoths | Profiles, 0 to 5 reviews | None | **Yes: free profiles plus real reviews** |
| Justdial, IndiaMART | Listed | Not found | Optional citations |
| Third-party "best" lists | 6 found (mentions; 1 followed link) | 0 | Yes: outreach for editorial inclusion |
| Own self-ranked lists | 13 on network sites, 3 on its blog (footprint.md §6) | 0 | **Forbidden for us** |
| Jury awards and press | 1 Awwwards HM; no press | Not checked | Yes (§7 allows galleries, juried awards, regional press) |
| LinkedIn | 5,416 followers, weekly posts | 411, idle for 10 months | Yes |
| Case studies on site | Homepage block empty | Case studies live (Xale, Clarix and others) | **We already lead** |
| Team size claims | "120+" on the homepage, 48 named on the team page, 10-49 to 51-200 on directories | About page names the two co-founders (person pages); no head-count claim | Keep every number checkable |

---

## 12. What it means for us

1. **"How are they doing it" (off-page answer):** an old domain and brand, plus links from their own three large sites with exact phrases such as "SEO agency in Calicut" to the matching city page, published as "Top 10" lists without saying who owns the site. Add a Business Profile in each city that points to that city's folder, and a listing in every directory even with zero reviews. Real proof (press, juried awards, reviews on directories, case studies) is thin.
2. **Do not copy the network, the self-ranked lists, link swaps or paid followed posts.** Google lists them as link spam, and SEO-PRACTICES §7 and §12 forbid them. They are also a standing risk for SpiderWorks: the Kerala list was already taken down (410) by March 2023.
3. **Take the directory slots they hold with empty profiles.** Directories fill 14% of top-10 places in our searches (footprint.md). Ask 3 to 5 finished clients for a verified Clutch review, and open free GoodFirms, Sortlist, TechBehemoths and DesignRush profiles with the same name, address and phone as the site. With real reviews we sit above a zero-review SpiderWorks inside those lists. TechBehemoths' free yearly awards come from profile strength and votes.
4. **Press the Calicut lead.** 70 reviews against their Kozhikode profile's 3, in the same business park. Keep a steady, uncoached review flow from every finished project, and check whether the profile can honestly add categories it currently lacks (Cowork listed Software company, Graphic designer, Packaging company and Design agency as available on 7 Oct). One profile only: no listings at addresses where we have no staffed office.
5. **Earn mentions on lists others write.** Competitors' Kerala lists include SpiderWorks just for being known. A short factual pitch (case studies, review count, specialisms) to list authors such as Noir & Blanco is allowed under §7, as long as no money buys a followed link.
6. **Cheap authority we can earn:** client footer credits with the brand name (nofollow is fine), Awwwards or CSS Design Awards entries for our best sites, regional press for a first-party data piece, and LinkedIn posting again (ours has been idle for 10 months).

---

## 13. Open items (best done by Cowork in the founder's Chrome, signed out where possible)

1. **Google Premier Partner:** open https://www.google.com/partners/agency?id=1371011547 and note the status and the badge year.
2. **Justdial rating and review count** for listing `0484PX484-X484-170925205650-M8T6`.
3. **Positions inside directory lists** (GoodFirms, Sortlist, TechBehemoths, DesignRush, Clutch) for Kochi, Kerala and Calicut: where SpiderWorks sits, and whether any spot is labelled "Sponsored" or "Featured".
4. **In person:** whether a staffed SpiderWorks office exists on the HiLITE Business Park ground floor (our business park).
5. **LinkedIn, Instagram and Facebook** follower counts for both companies (the LinkedIn figures here came through a fetch tool), and Glassdoor's live page.
6. If the founder wants numbers, a **full backlink export** for spiderworks.in from a free trial of Ahrefs or Semrush, to count how much of its link profile comes from the three network sites.

---

## 14. Limits

- **No full backlink list.** Free tools are gated, so section 7 is a sample. The network evidence covers the latest 2,000 articles in each site's resources sitemap plus pages found by search; older lists may exist.
- **Live directory pages refused scripts.** GoodFirms, DesignRush, TechBehemoths and Sortlist figures come from Wayback copies dated 15 Feb 2026, 14 Sep 2025, 7 Dec 2024 and 29 Nov 2022. Clutch and LinkedIn figures come from the WebFetch tool, which summarises pages; I asked it for exact lines.
- **The Wayback Machine went offline at about 14:30 IST**, so Justdial and HatchingWeb history were not checked.
- **Robots.txt.** All site pages fetched were allowed. The exceptions were single test requests whose answers held no usable data and were not used: one `google.com/search?...&ludocid=` request (disallowed: "Disallow: /search"), one `google.com/maps?cid=` request (only some `/maps?` patterns are allowed), and one test each to `bing.com/search` and `mojeek.com/search` (both disallowed; Bing returned unrelated results and Mojeek a 403). The Tranco API (8 calls) and the Common Crawl index API (about 12 calls) are documented public APIs, but both hosts' robots.txt disallow those paths for crawlers. instagram.com and facebook.com disallow all agents: I made one request to each, and neither returned usable data. **linkedin.com also disallows all agents, and the LinkedIn figures came through the WebFetch tool (4 reads), so treat them as a one-off read that a person should confirm in a browser** (open item 5). I am noting all this rather than hiding it.
- **Review counts on Maps** sometimes leave out the count, so each profile needed more than one query. The counts are the ones Google returned on 8 Oct between 14:02 and 14:12 IST.
- **Ownership** of the network sites rests on their own footers and pages, not on registry data (their whois hides the registrant).

---

## Files (all under `authority-raw/`)

- RDAP and whois: `rdap-*.json`
- Wayback: `wb-cdx-urlkeys.txt` (spiderworks.in URL list), `wb-cdx-marketlube-urlkeys.txt`, `wb-2011-home.html`, `wb-2013-home.html`, `wb-dns-*.html` (dotnetspider homepages 2016 to 2024), `wb-techulator-17809-2022.html` (the removed Kerala list), `wb-goodfirms-20260215.html`, `wb-designrush-20250914.html`, `wb-techbehemoths-20241207.html`, `wb-sortlist-20221129.html`
- SpiderWorks pages: `sw-company_*.html`, `sw-gallery.html`, `spiderworks-robots.txt`
- Network sites: `net-*.html`, `network/*.html` (lists, guest posts, the promotions page), `sitemaps/*.xml`, scripts `netcheck.py` and `listcheck.py`
- Google Maps: `gmaps-*.html`, `gmaps-*.txt`, `gm2-*`, `gm3-*`, `gm4-*`, scripts `gmaps_query.sh` and `gmaps_parse2.py`
- Other lists and directories: `listicles/*.html`, `indiamart-spiderworks.html`, `clients/*.html`, `sister-*.html`, `social/*.html`
- Common Crawl: `cc-*.jsonl`; Google policy pages: `google-spam-policies.html`, `google-review-snippet.html`; robots files: `robots-*.txt`

