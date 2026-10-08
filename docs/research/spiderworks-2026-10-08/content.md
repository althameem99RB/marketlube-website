# SpiderWorks: proof and content quality (Researcher 4)

**Read on:** 8 Oct 2026, 13:42 to 14:15 IST. **Who:** Researcher 4 of the SpiderWorks study, for the founder's question "they rank everywhere without much proof: how?".
**Scope:** 17 spiderworks.in pages read end to end (the 15 asked for, plus the homepage and the team page), compared with 15 marketlube.in pages. Site-wide counts come from the architecture researcher's full crawl of spiderworks.in (326 URLs, 8 Oct 2026, 13:45 to 14:07 IST, files in `arch-raw/`), read only, not re-fetched.
**Ranking evidence:** DuckDuckGo HTML results, region in-en (html.duckduckgo.com is the only engine whose robots.txt allows this; Google, Bing, Mojeek and Startpage disallow their search paths). **These are not Google India positions.** Positions 1 to 20 come from the SERP researcher's run (`serp-raw/ddg/`, 13:46 to 14:08 IST); seven extra queries, top 10 only, are mine (`content-raw/ddg/`, 14:09 to 14:11 IST).
**Fetching:** about 41 requests to spiderworks.in in 30 minutes, 1.2 to 1.5 seconds apart, user agent `MarketlubeResearchBot/1.0 (+https://marketlube.in) research crawler`; robots.txt (`User-agent: * / Disallow:` empty) allows everything. No logins, no paid tools.

---

## The short answer

1. **Their ranking pages carry almost no proof of the service they sell.** The four AI video city pages (Bangalore, Kochi, Calicut, Pune) and the Pune explainer page show **zero videos** (no `<video>`, no YouTube or Vimeo embed, no .mp4), name **zero AI video clients**, and give **no price**. Across all **126 commercial pages** (home, 56 city pages, 69 service pages) the "Case Studies" block is **empty on 126 of 126**: a heading, "Learn how we executed campaigns to get results", and a "MORE" button that links to `/company/contact-us`.
2. **The proof they do show is company-level and old, and the same everywhere.** The same 4 testimonials sit on 126 of 126 commercial pages (images uploaded 20 Sep 2021); none mentions AI video, explainers, Bangalore, Pune or Calicut. The same 15-logo wall (Emaar, Damac, Sobha, South Indian Bank, Malayala Manorama and others, most uploaded Sep 2021), the counters "21+ years, 1000+ projects, 120+ professionals", a Google Premier Partner badge linked to Google's Partners directory, and an Awwwards Honorable Mention ribbon (DCD Dubai) are on every page.
3. **The copy is long, written once per city, and generic.** City pages run 1,600 to 3,300 words. Between city versions of the same service only about **290 words repeat** (the testimonial block and two stock lines); a sentence-level check finds no spun paragraphs. So they are not copy-paste doorways: each city page was written separately into the same 12 to 16 section template.
4. **The newer pages read as AI-drafted, the older ones as founder-written.** The Kochi, Pune and Bangalore AI video pages (built 12 to 20 Nov 2025, judged from image upload dates) and the Calicut one (Feb 2026) use **18 to 36 stock marketing words per 1,000** ("high-quality", "engaging", "compelling", "vibrant", "seamless"...); our pages use 0 to 1. The older SEO pages read like the founder wrote them and are the only ones with prices, named clients and candid answers.
5. **Keyword handling, not proof, is what the pages are built on.** The exact head phrase sits in the URL, the title and the H1 ("[Service] Agency in [City]") and is repeated **11 to 34 times per page** (ours: 2 to 4). "Best", "top" and "leading" are kept out of every H1 (0 of 126) but used in 25 titles, 29 H2s, 78 of 126 meta descriptions and 6 to 24 times in each body. Seven "Top 10" blog lists put SpiderWorks at #1; one of them is #1 on DuckDuckGo for "crm development company in kerala".
6. **Quality control is thin.** An H1 that reads "AI Video Production Agency Agency in Kochi"; a process step whose text is a placeholder; "Gurantee" in a heading on 13 pages; "Bangalore, Maharashtra" in a title; "SpidderWorks"; the Calicut office called "HiLITE Mall" on 11 pages and "Hi-Lite Business park" in the schema; the team given as 30+, about 30, 75+, 100+ and 120+ on different pages, while the team page names 48 people.
7. **Several claims are ones Google's own guidance warns about**, and we must not copy them: "SpiderWorks guarantees that your website will top the search engine results pages", "a guarantee of better ROI", "the No: 1 SEO Company in Kochi", owned "portals" used for client backlinks and content exchange, and self-awarded star ratings in the markup (4.8 from "50", "125" or "250" reviews depending on the page).
8. **Where marketlube.in is stronger:** real work on the page (10 playable SaaS videos, 15 AI films, named sites with live dates), prices on video and web pages, 14 case studies with numbers that carry a source and a date, one consistent address with a unit number, named authors, a disclosed and unranked agency list, and a plain "no" to ranking guarantees. **Where SpiderWorks is stronger:** coverage (56 city pages in 3 cities plus 69 service URLs and 102 posts since 2016), depth per page (about twice our words, 5 to 14 FAQs), visible social proof (testimonials, logos, two third-party badges), a 48-person team page, a founder bio and a 2005 founding date.
9. **On the queries checked, their proof-free pages rank and ours do not yet.** DuckDuckGo: "ai video production company in kochi" SpiderWorks #1, "in calicut" #1, "in kerala" #2, "in bangalore" #2, "ai video production agency in pune" #1, "explainer video company in pune" #1, "web design company in calicut" #4. marketlube.in does not appear for any of them (top 20 checked, top 10 for the two Pune queries). Across the SERP researcher's 80 queries SpiderWorks is in the top 20 for 27 and marketlube.in for 1 (the homepage, #4 for "digital marketing agency in calicut"). Our site went live on 2 Oct and Search Console (7 Oct) still listed most service pages as "Discovered, currently not indexed" (`docs/research/cowork-report-2026-10-07.md`), so our proof is not yet in the race.

---

## 1. The pages read

"Built" is the upload date decoded from the media file names (see the method note at the end). The method was checked against the two blog posts, whose decoded dates match their schema `datePublished` exactly (18 Oct 2023 and 5 Aug 2023).

| # | URL | Title as served | Words on page | Ranking evidence (DuckDuckGo, in-en, 8 Oct 2026) | Built |
|---|---|---|---|---|---|
| 1 | https://www.spiderworks.in/bangalore/ai-video-production | AI Video Production Agency in Bangalore - SpiderWorks | 2,576 | #2 "ai video production company in bangalore" | 20 Nov 2025 |
| 2 | https://www.spiderworks.in/ai-video-production-service (the Kochi version; there is no live /kochi/ folder) | AI Video Production Agency in Kochi , Kerala - SpiderWorks | 2,135 | #1 "...in kochi", #2 "...in kerala", #20 "...in india" | 12 Nov 2025 |
| 3 | https://www.spiderworks.in/kozhikode/ai-video-production | AI Video Production Company in Calicut - SpiderWorks | 2,660 | #1 "ai video production company in calicut" | about Feb 2026 (page icons; the hero file carries no date) |
| 4 | https://www.spiderworks.in/pune/ai-video-production-service | `AI Video Production Agency in Pune, Maharashtra – SpiderWorks` | 2,202 | #1 "ai video production agency in pune" (top 10 checked) | 13 Nov 2025 |
| 5 | https://www.spiderworks.in/pune/explainer-video-production-company (their only explainer page; the Kerala URL in the sitemap returns 404, and /corporate-video-production is what ranks #4 for "explainer video company in kerala") | Explainer Video Production \| Leading Explainer Video Company in Pune - SpiderWorks | 1,643 | #1 "explainer video company in pune" (top 10) | 4 Nov 2024 |
| 6 | https://www.spiderworks.in/kozhikode/web-design-service | Web Design Company in Calicut , Kerala - SpiderWorks | 2,297 | #4 "web design company in calicut" | 7 Feb 2026 |
| 7 | https://www.spiderworks.in/kozhikode/seo-agency | Best SEO Company in Calicut,Kerala - SpiderWorks | 3,242 | #2 "seo agency in calicut" (served as /Kozhikode/seo-agency); not in top 20 for "seo company in calicut" | 24 Jan 2026 |
| 8 | https://www.spiderworks.in/bangalore/seo-services | SEO Agency in Bangalore with 20 Years of Legacy | 2,478 | not in top 20 for "seo company in bangalore", not in top 10 for "seo agency in bangalore" | 7 Feb 2025 |
| 9 | https://www.spiderworks.in/pune/seo-services | SEO Agency in Pune - SEO Services in Pune, Maharashtra | 2,226 | #2 "seo services in pune" (top 10) | 22 Jun 2025 |
| 10 | https://www.spiderworks.in/seo-services (Kerala/Kochi) | SEO Company in Kerala - SEO Services in Kochi, Kerala | 2,887 | #3 "seo company in kerala" | 17 Jun 2021 |
| 11 | https://www.spiderworks.in/blog/top-crm-development-companies | Top 10 CRM Development Companies in Kochi, Kerala | 1,388 | #1 "crm development company in kerala" (their /crm-development is #3) | 18 Oct 2023 |
| 12 | https://www.spiderworks.in/blog/digital-marketing-companies-kochi | Top 10 Digital Marketing Companies in Kochi | 2,286 | not in top 10 for "digital marketing companies in kochi" | 5 Aug 2023 |
| 13 | https://www.spiderworks.in/case-study (not in the sitemap, not linked from any crawled page; found by trying the URL) | Case Study | 440 | n/a | n/a |
| 14 | https://www.spiderworks.in/gallery (the nearest thing to a portfolio; there is no /portfolio, /work or /case-studies, all 404) | Events Gallery - SpiderWorks Technologies | 350 | n/a | updated Jun 2026 |
| 15 | https://www.spiderworks.in/company/about-us | About SpiderWorks - Digital Marketing Agency in India | 304 | n/a | updated Jun 2026 (banner) |
| + | https://www.spiderworks.in/ (home) | Digital Marketing Company in Kochi, Kerala \| Online Marketing Agency in Kerala - SpiderWorks | 3,204 | #2 "digital marketing agency in kerala", #4 "digital marketing company in kerala", #8 "...in kochi" | hero updated Mar 2026 |
| + | https://www.spiderworks.in/company/team | SpiderWorks Team \| Digital Marketing Team in Kerala | 339 | n/a | n/a |

Two more observations from fetching: `/kochi/ai-video-production`, `/kochi/seo-services` and `/kochi/digital-marketing` answer **410 Gone** (a deliberately retired Kochi folder; `/chennai/...` answers 404), and the services sitemap lists `/ai-video-production` and `/explainer-video-production-company`, which both answer **404**.

---

## 2. What proof each page offers

| Page | Named clients | Case study or numbers for this service | Work shown | Testimonials | Team | Awards and badges | Process | Prices |
|---|---|---|---|---|---|---|---|---|
| Bangalore AI video | none for AI video | none; empty Case Studies block | **0 videos** | the shared 4, introduced as "Hear what our clients have to say about our AI video production services in Bangalore" | none named | Google Partner badge, Awwwards ribbon, 15 logos | 6 steps (one is placeholder text) | "Costs vary based on video length, style, and complexity." |
| Kochi AI video | none | none | **0 videos** | the shared 4 ("Here what our clients say about our AI video production services") | none | same | 6 steps | none ("affordable rates") |
| Calicut AI video | none | none | **0 videos** | the shared 4 ("we have helped many brands create engaging AI videos. Hear from our clients...") | none | same | 7 steps; names one tool, "Runway ML" | none |
| Pune AI video | none | none | **0 videos** | the shared 4 | none | same | 6 steps | none; "come with a guarantee of better ROI" |
| Pune explainer | none | none | **0 videos**; lists stop-motion and interactive explainers with no example | the shared 4 | none | same | 4 steps | "The cost varies based on factors like video length, complexity, and style." |
| Calicut web design | none | none | **0 sites, 0 screenshots** | the shared 4 ("Read genuine feedback from our clients that chose our web design services") | none | same; "As a certified Google Partner" | 6 steps | none |
| Calicut SEO | none named for Calicut | none; "SpiderWorks guarantees that your website will top the search engine results pages" | none | the shared 4 under "Client Success Stories From Our SEO Services in Calicut" | founder named (Tony John) | same | 8 steps | none |
| Bangalore SEO | Etihad Rail, Fasttrack Emarat, IndusGo, Geojit, South Indian Bank, Divine Euphoria (no results given) | none; FAQ "Have you made any clients in Bangalore successful through SEO?" answers "Connect with us today to learn more" | none | the shared 4 | founder | same | 7 steps; tools named (Search Console, Analytics, Ahrefs, ChatGPT, Bing Webmaster Tools, Google Ads) | **"INR 35,000 to INR 75,000 per month"** |
| Pune SEO | 9 named (Fasttrack Emarat, Etihad Rail, BNET Bahrain, Kiltons Group, South Indian Bank, Dehradun Hills Academy, Malayala Manorama, Indus Motors, Geojit) | none | none | the shared 4 | founder; "75+ member team" | same | 8 steps | **"INR 25,000 to INR 100,000 per month"** |
| Kerala SEO | 14 named Kerala clients (13 in the FAQ, Logic School of Management in the body), plus "we will happily share the contact details of our clients who can vouch for us" | none | none | the shared 4 | "about 30 members" | same | 6 steps | refuses a generic figure; "Sorry, we can't" match cheaper quotes |
| Case study page | Indus Motors | one: "200% Organic Traffic Increment for India's Leading Maruti Dealer" with "100+ Keywords", "15000+ Monthly Organic Website Traffic", "1000+ Organic leads"; no dates, no period, no method | none | none | none | none | none | none |
| Gallery | none | none | 91 event photos, 3 YouTube event videos | none | staff at events | none | none | none |
| About | logo wall | none | none | none | founder bio only | none | none | none |
| Team | none | none | none | none | **48 named people with roles and photos** | none | none | none |
| CRM list post | 10 competitors with contacts | none | none | none | "As the founder of SpiderWorks Technologies ... I concur" | none | none | none |
| Kochi agencies post | SpiderWorks' "Prominent Clients: Aster Medcity, Skyline Builders, Desai Homes, South Indian Bank, Malayala Manorama, Geojit, Indus Motors, Caritas Hospital, Vofox Solutions, Fasttrack Emarath, Kiltons" | none | none | none | first person, no name | none | none | none |

**The shared testimonials** (all four, on every commercial page): Riyaz Kilton, Kiltons Business Set Up Services, UAE ("360° marketing and digital aspects"); Bala, Klean Keepers ("building our website and through social media marketing ... looking forward to ... hiring them for the SEO of our website", so not yet an SEO client); Simon K A, Hykon India ("Digital marketing & eCommerce website development"); Rex Antony Thomas, Lemon Interior Designers ("our theatre advertisement featuring actress Miya"). None is dated, linked or about AI video, explainers, web design in Calicut or SEO in any city.

**The case-study page is an unfinished template.** The Indus Motors banner repeats four times with the same numbers. Below it, six identical cards read "Partner Les Causantes + Advertiser Smallable", "Smallable & Les Causantes: Meta Ads success story", a label "Project name", the same three Indus Motors numbers, and "View Details" buttons that link to `#`. The page has no meta description, is not in the sitemap and no crawled page links to it.

**Site-wide** (architecture crawl, 126 commercial pages: home, 56 city, 69 service):

| Signal | Pages |
|---|---|
| The same 4 testimonials | 126 of 126 |
| Empty "Case Studies" block with MORE to the contact page | 126 of 126 |
| The 15-logo wall | 126 of 126 |
| Any embedded video (`<video>`, .mp4, YouTube or Vimeo embed) | **0 of 126** (only the gallery has 3 event videos) |
| `FAQPage` markup | 84 of 126 |
| Star-rating markup about SpiderWorks itself | 9 (4.8 from 50, 125 or 250 reviews; 4.7 from 56) |
| "Gurantee" typo in a heading | 13 |

---

## 3. How much is generic or AI-sounding

**Measured the same way on both sites** (`content-raw/metrics.py`): "stock words" are 55 marketing phrases such as "high-quality", "engaging", "compelling", "vibrant", "seamless", "tailored", "cutting-edge", "digital landscape", "transform", "impactful"; "exact phrase" is the page's head term (for example "ai video production company/agency/services in bangalore"); "best/top" counts best, top, leading, premier.

| Page | Words | Stock words per 1,000 | Exact head phrase | best / top / leading / premier |
|---|---|---|---|---|
| SW Bangalore AI video | 2,576 | 23.3 | 13 | 13 |
| SW Kochi AI video | 2,135 | 36.1 | 11 | 6 |
| SW Calicut AI video | 2,660 | 19.5 | 24 | 15 |
| SW Pune AI video | 2,202 | 18.2 | 15 | 13 |
| SW Pune explainer | 1,643 | 26.8 | 12 | 7 |
| SW Calicut web design | 2,297 | 14.4 | 19 | 8 |
| SW Calicut SEO | 3,242 | 11.4 | 34 | 19 |
| SW Bangalore SEO | 2,478 | 8.1 | 17 | 24 |
| SW Pune SEO | 2,226 | 5.4 | 11 | 9 |
| SW Kerala SEO | 2,887 | 4.5 | 12 | 22 |
| ML AI video production | 1,294 | 0.8 | 4 | 1 |
| ML SaaS explainer videos | 1,744 | 0.0 | 3 | 0 |
| ML web design Calicut | 1,525 | 0.0 | 2 | 1 |
| ML SEO | 1,102 | 0.0 | 3 | 2 |

What the numbers show: the AI video and explainer pages (2024 to 2026) are the most generic; the SEO pages written in the founder's voice (Kerala 2021, Pune and Bangalore 2025) are the least generic and hold the only prices and client names. That fits AI drafting of the newer pages, but it is an inference from style, not a detection result.

**Typical lines** (all read 8 Oct 2026):
- "In a world where companies only remain successful due to the speed at which they create, adapt, and publish high-quality content, let SpiderWorks guide you towards success..." (Bangalore AI video)
- "As the top video production company in Bangalore, we are equipped with a team of AI video creators and editors, in addition to a whole armada of cutting-edge AI tools in the industry." (Bangalore AI video; no tool is named)
- "With SpiderWorks, we make the brands not just tell stories,they create experiences that leave a lasting impression." (Kochi AI video)
- "Rule the world of advertisements with SpiderWorks AI-generated ad films." (Pune AI video)
- "In today's fast paced social media driven world, conventional video production is no longer enough..." (Calicut AI video)
- "Their approach to development is strongly SEO driven, meaning they do not just design websites but also optimize them..." (Calicut web design, written about SpiderWorks in the third person on its own page)

**Errors that show nobody read the page after it was generated or pasted:**
- H1 on the Kochi page: three spans, "AI Video Production", "Agency" and "Agency in Kochi", which read "AI Video Production Agency Agency in Kochi".
- Bangalore process: step 1 "Requirement Gathering" describes script writing, step 2 "Scriptwriting & Story Planning" describes visual planning, and step 3 "Visual Planning & Asset Collection" says only: "This step includes all the actions, tools, and decision-making required to move the project forward. It outlines the specific tasks, objectives, and outputs that form the foundation for the next stage of AI video production."
- Calicut AI video: "Our efficient and structured process is also designed to eliminate any revisions or corrections", two sections after a "Review & Revisions" step.
- "Our Commitments & Gurantee to" (13 pages), "rom conceptualization" (Kochi), "SpidderWorks" (Pune explainer), "wed design company" (Calicut web design), "We ahve helped" and "satified clients" (Pune and Bangalore SEO), an empty H2 on the Calicut SEO and Calicut AI video pages.
- Title of https://www.spiderworks.in/bangalore/web-development: "Best Web Development Company in Bangalore, Maharashtra - SpiderWorks" (Bangalore is in Karnataka).
- The Pune explainer schema names `https://www.spiderworks.in/explainer-video-production-company` as its main page; that URL answers 404.
- Calicut SEO breadcrumb markup: `"item": "https://www.spiderworks.in/kozhikode/seo-agencyhttps://www.spiderworks.in/kozhikode"`.
- About page: the vision and mission images carry the alt text "Blog - Lost access to facebook business manager 1" and "... 2".
- Kochi agencies post: a pasted block lands mid-word: "anticipate that their favouriAs a digital marketer in Kochi, I always observer the popular companies here... growing your business online.te businesses will follow suit."

**Facts that contradict each other:**

| Fact | What the pages say |
|---|---|
| Age | "Established in 2005" and "Digital world has been our playground since 1998" (home); "Our 18+ years of proven expertise" (home, Pune SEO); "21+ Years Of Industry Experience" (counter on every page); "has entered its 20th year" and "more than 19 years of experience" (Kerala SEO); "Over a decade of SEO industry experience" (Calicut SEO); "As of 2025, we have 20 years" (Bangalore SEO) |
| Team | "a handpicked team of 30+ professionals" (home FAQ); "a pool of about 30 members" (Kerala SEO); "75+ professionals" (Bangalore SEO), "75+ member team" and "about 75 professionals" (Pune SEO); "100+ team members" (Calicut SEO); "120+ Talented Professionals" (every page, gallery); 48 people named on the team page |
| Where founded | "gave birth to SpiderWorks in 2005, in Kochi, Kerala" (about); "By the year 2005, SpiderWorks was officially set up as a SEO agency in Bangalore" (Bangalore SEO) |
| Bangalore office | "Let's meet in our Bangalore office or in your location" (Bangalore SEO), but the same page's FAQ answers "Does SpiderWorks have an office in Bangalore" with "always available for a virtual meeting or physical meeting at your office in Bangalore"; the footer lists Kochi, Kozhikode, Pune, Dubai and "Birmingham", no Bangalore |
| Calicut office | "HiLITE Mall, Kozhikode" (FAQ on 11 Kozhikode pages, and "SpiderWorks is located at HiLITE Mall, Calicut" on the web design page); "Hi-Lite Business park, Kozhikode" with no unit number (footer and LocalBusiness markup); "a strong local presence at HiLITE Business Park in Calicut" (same web design page) |
| UK office | listed as "BIRMINGHAM", address "14 Augusta Dr, Worcester WR5 1TS" (a Worcester postcode) |
| Pune office | "A905, Jadhav Wadi, Pune" (a flat-style number, no building name); Pune SEO: "Permanent corporate office with 10,000 sq ft built-up area" |
| Review count in markup | 4.8 from 50 reviews (AI video, AI SEO, e-commerce PPC), 4.8 from 250 (Bangalore performance marketing), 4.8 from 125 (IT solutions), 4.7 from 56 (home, contact) |

---

## 4. How they handle "best" and "top"

- **H1: never.** 0 of 126 commercial H1s contain best, top, leading or premier. Every city H1 is the plain head term in three spans: "SEO / Agency / in Calicut", "AI Video Production / Agency / in Bangalore".
- **Title: sometimes.** 25 of 126 titles (16 city, 9 service), for example "Best SEO Company in Calicut,Kerala - SpiderWorks", "Best Digital Marketing Agency in Calicut - SpiderWorks", "Leading Explainer Video Company in Pune".
- **H2 near the bottom: often.** 29 of 126 pages have an H2 with "best", placed after the FAQ: "Best SEO Company in Calicut, Kerala", "Best SEO Company in Bangalore, Karnataka", "Best SEO Agency in Pune, Maharashtra", "Best Web Design Company in Calicut,Kerala", "Top AI Video Production Agency in Calicut", "Leading AI Video Production Company in Bangalore".
- **Meta description and body: always.** "Looking for the best digital marketing company in Kerala?" (home); "a leading AI video production agency in Bangalore"; "Partner with the best AI video production agency in Bangalore, SpiderWorks"; FAQ "What makes SpiderWorks a leading AI video production agency in Calicut?". The home page still carries a meta keywords tag listing "best digital marketing company in Kerala, best digital marketing agency in kerala".
- **Self-ranking:** "We are proud and confident to say we are the No: 1 SEO Company in Kochi" (Kerala SEO); "We have several reasons to claim we are the No.: 1 player in the SEO services field in Pune" (Pune SEO); "If you are looking for the best SEO company in Calicut, SpiderWorks offers the best in the industry" (Calicut SEO).
- **Self-ranked lists:** seven blog lists place "1. SpiderWorks Technologies" first: brochure design agencies (25 Sep 2023), digital marketing companies in Kochi (5 Aug 2023), Google Premier Partner agencies in Kerala (25 Feb 2026), social media marketing agencies (18 Nov 2023), CRM development companies (18 Oct 2023), software development companies (19 Aug 2023), web design agencies in Kochi (6 Jan 2024). The Kochi list admits: "Please note that this list is prepared based on my research and study ... I made this list based on my own opinion." On DuckDuckGo the CRM list is #1 for "crm development company in kerala", the social media list #11 for "social media marketing agency in kerala" and the web design list #6 for "web design company in kochi".
- **Effect:** the plain head term gets the strongest spots (URL, H1, usually the title) and the "best" variant gets a title or H2 plus heavy body use, so one page can match both "seo company in calicut" and "best seo company in calicut". Our rules keep "best" out of titles and H1s (`docs/SEO-PRACTICES.md` §2.5); the body and FAQ use stays open to us.

---

## 5. FAQs and calls to action

**FAQ counts** (all marked up as `FAQPage`): home 13, Kerala SEO 14, Bangalore SEO 10, Pune SEO 10, Bangalore AI video 9, Calicut AI video 8, Calicut web design 8, Calicut SEO 7, Kochi AI video 6, Pune explainer 6, Pune AI video 5. Ours on the matching pages: 5 to 9.

**Two kinds of FAQ:**
- The older SEO pages answer like a person: "Instant ranking is possible only through cheating the system" (Kerala SEO); "Typically, it will take 6 months to 1 year to see a solid top ranking for a website in Bangalore"; "We are sorry to say we cannot match the quotes from other SEO agencies" (Pune); "Our typical SEO service fee in Bangalore varies between INR 35,000 to INR 75,000 per month". These are the most useful answers on the site.
- The AI video and web pages answer like a brochure: "Can AI videos effectively promote my business? Yes. AI videos are designed to engage audiences with clear messaging, strong visuals, and persuasive storytelling..."; "Will my videos look generic or robotic? Not at all."
- Since August 2023 Google shows FAQ rich results only for "well-known, authoritative government and health websites" (https://developers.google.com/search/blog/2023/08/howto-faq-changes, read 8 Oct 2026), so the markup on 84 pages buys no rich result; the questions still add matching text and long-tail coverage.

**Calls to action on a city page** (Bangalore AI video and Calicut SEO counted): three forms (a "Start Video Call" form for a live video call with business development, the mid-page "Fill-in and Reach Out" form asking name, company, email, phone and requirements, and a "Get a Call Back" form); 7 to 8 links to `/company/contact-us`, including the empty case-study "MORE" button; 9 phone links to 4 numbers (two Indian, one UAE, one UK); no WhatsApp link and no email link. Ours lead with WhatsApp, "Start a project" and "Book a discovery call", plus a published email and phone.

---

## 6. E-E-A-T signals

| Signal | SpiderWorks | Notes |
|---|---|---|
| Authors | 100 of 102 posts are by "Admin" in the markup, 2 by "Tony John" | The two list posts read are written in the first person by "the founder" but bylined "Admin"; visible dates differ from the markup (22/11/2023 shown vs 2023-10-18; 08/08/2023 vs 2023-08-05) |
| About | 304 words: vision, mission, and a founder bio: "started his career in the IT World in 1996 ... Bank of America, Home Depot, Hewlett Packard, BroadVision and Omnicell ... gave birth to SpiderWorks in 2005, in Kochi, Kerala" | No address or awards in the text; "21 years" appears only inside an image |
| Team | 48 named people with roles and photos: 3 directors, 2 HR, 25 digital marketing (16 of them SEO or content, from an SEO Head down to SEO Executives), 8 developers, 5 branding, 4 video, 1 business development | The strongest E-E-A-T asset they have; no LinkedIn links per person |
| Company details | Legal name "SpiderWorks Technologies Pvt Ltd", founder, `foundingDate` 2005-05-05, Kochi street address in the Organization markup; footer with five offices | Undercut by the contradictions in section 3 |
| Third-party proof | Google Premier Partner badge linking to https://www.google.com/partners/agency?id=1371011547; Awwwards "DCD Dubai - Awwwards Honorable Mention", by Spiderworkstechnologies (https://www.awwwards.com/sites/dcd-dubai, read 8 Oct 2026) | Both checkable, both on every page |
| Real-life signals | Events gallery: 21st annual day, 20th anniversary, sports days 2025 and 2026, Onam, 91 photos | Shows a real office and team |
| Self-awarded ratings | `aggregateRating` 4.8 on service pages; an Organization `review` 4.7 from 56 on home and contact | Google: "Self-serving reviews aren't allowed for LocalBusiness and Organization" (https://developers.google.com/search/blog/2019/09/making-review-rich-results-more-helpful, read 8 Oct 2026) |
| Link claims | "We own several portals, in addition to the SpiderWorks Technologies website. We will promote you through those portals too, by creating effective backlinks." and "We will exchange content, in the form of blogs and articles, with other portals." (Kerala SEO) | Google lists "Excessive link exchanges ... or partner pages exclusively for the sake of cross-linking" as link spam (https://developers.google.com/search/docs/essentials/spam-policies, updated 2026-08-28, read 8 Oct 2026). The authority researcher should check which portals these are |
| Guarantees | "SpiderWorks guarantees that your website will top the search engine results pages" (Calicut SEO); "a guarantee of better ROI" (Pune AI video); "guarantee 100% results-driven campaigns" (Pune explainer) | Google: "If they guarantee you that their changes will give you first place in search results, find someone else." (https://developers.google.com/search/docs/fundamentals/do-i-need-seo, read 8 Oct 2026) |

---

## 7. Do the same paragraphs repeat across cities?

**Method** (`content-raw/dupes.py`): split each page into paragraphs of 12 or more words, replace every place name with one token, then count (a) identical paragraphs and (b) near copies (5-word shingle overlap of 50% or more) between pages; then a sentence check that flags pairs sharing 45% or more of their content words, to catch rewording.

| Pair | Identical paragraphs | Near copies | Reworded sentences |
|---|---|---|---|
| Bangalore vs Kochi AI video | 7 (290 words: the 4 testimonials and 2 stock lines) | 0 | 3 (stock lines only) |
| Bangalore vs Calicut AI video | 7 (290) | 0 | 1 ("Contact us today to learn more about our AI video production services in Bangalore / Kozhikode") |
| Bangalore vs Pune AI video | 7 (290) | 1 | 2 |
| Calicut vs Kochi, Pune vs Kochi, Calicut vs Pune AI video | 7 (290) each | 0 | 1 (pairs checked: Calicut vs Kochi, Pune vs Kochi) |
| Bangalore vs Pune SEO | 7 (290) | 0 | 4 (for example the founder's 1998 story and the price sentence, each written differently) |
| Calicut vs Kerala SEO | 8 (365: adds one shared "AI SEO Service" blurb) | 0 | 0 beyond that blurb |

Share of each page found anywhere else in the set of 11 pages: 13% to 26%, almost all of it the testimonials, the logo-wall line and the cross-sell blurbs.

**Conclusion:** the city pages are separately written, not spun or find-and-replace copies. What repeats is the **template**: a three-span H1, an intro H2, three cross-sell blurbs, a counter strip, a numbered process, the 4 testimonials, the logo wall, a contact form, "Our Commitments & Gu(a)rantee" with 4 to 9 promises, the empty case-study block, a call-back CTA, 5 to 14 FAQs, then 2 to 5 long H2 sections ("Leading/Best/Top [service] in [city]", "Why choose SpiderWorks for [service] in [city]?"). The city appears only as a word: no Bangalore client, address, neighbourhood, price or project appears on any Bangalore page read. Google's spam policy lists "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page" as doorway abuse and "Using generative AI tools or other similar tools to generate many pages without adding value for users" as scaled content abuse (spam policies page above). Unique wording keeps these pages clear of simple duplicate filters; it does not give them local value.

---

## 8. marketlube.in against the matching pages

Our pages were fetched on 8 Oct 2026 from https://marketlube.in with the same extractor.

| Their page(s) | Our page | Proof: us | Proof: them | Coverage and depth |
|---|---|---|---|---|
| AI video: Bangalore, Kochi, Calicut, Pune | https://marketlube.in/services/ai-video-production (1,294 words) and https://marketlube.in/ai-videos (15 films with `VideoObject`) | Named films and clients: ZAJEL "Every city has its rhythm", Tailor on Wheels "Once, she stitched", Selvi Furniture; films play on the page (33 .mp4 references); a ZAJEL case study; "every film on our showcase is labelled AI-made"; a consent rule for faces and voices; ownership terms; tool list | 0 videos, 0 AI video clients, 1 tool named (Calicut), testimonials about other services | They: 4 city pages, 2,100 to 2,700 words, 5 to 9 FAQs, 5 to 8 format sections. We: one page, Kerala and UAE, 7 FAQs, no price ("Per brief") |
| Pune explainer (Kerala one is 404) | https://marketlube.in/services/saas-explainer-videos (1,744 words) | 10 playable Xale CRM videos with `VideoObject`; "Three videos from ₹10,000", "From AED 400"; market prices with sources read 4 Oct 2026 (IndiaMART, MotionCube, Dubaiceberg, Skimbox); Xale figures attributed ("Xale's own figures, October 2026") | 0 videos; formats listed without examples; "SaaS" not mentioned on the page | They: Pune only. We: 9 FAQs, priced pack; stronger on every count except city coverage |
| Calicut web design | https://marketlube.in/web-design-company-calicut (1,525 words) and /services/web-development | Four named sites with places and dates: luxartbuilders.com ("Live since July 2025"), Hiline Developers ("live by December 2024"), skymark.in ("since around February 2025"), clarixeducation.com; full address "1414, 4th Floor, Phase 1, HiLITE Business Park"; hours; "₹60,000 to ₹2 lakh", "₹2 to 6 lakh"; "4 to 8 weeks" | 0 sites; HiLITE Mall vs Business Park; a Google Partner claim; 6 industries with no client | They: 2,297 words, 8 FAQs, 6 industries, 6 service subsections. We: 6 FAQs, 3 industries linked |
| Calicut, Bangalore, Pune, Kerala SEO | https://marketlube.in/services/seo (1,102 words) | Clarix case study ("ten guides in the top ten in our own check", "1,466 lead-form enquiries in Meta's count"); price "₹20,000 and ₹75,000"; "3 to 6 months"; tools; "Do you guarantee rankings? No, and nobody honestly can." | Prices on two pages; 6 to 14 named SEO clients with no results; one undated Indus Motors stub on an unlinked page; ranking guarantee on Calicut | They: 4 pages, 2,200 to 3,200 words, 7 to 14 FAQs, 7 industries, 7 SEO sub-services, a 16-person named SEO team. We: one page, 6 FAQs; the SEO expert page (/people/althameem-ali, 3,187 words) adds depth |
| Home "Digital Marketing Company in Kerala" | https://marketlube.in/digital-marketing-agency-kerala (1,520 words) | Kerala-specific detail (Onam and Karkidakam calendar, Malayalam/Manglish testing, K-RERA ad rule, "₹50,000 a month in media"), six named Kerala projects with district and year, address with unit number | Logos and 4 testimonials; 13 FAQs; 3,204 words of general copy | They: 2x the words, more FAQs. We: far more local substance |
| /case-study, /gallery | https://marketlube.in/case-studies (14 case studies), https://marketlube.in/work (24 projects) | "every number carries its source and date"; VONA "50+ admissions on ₹1.5 lakh of ads, as reported by our team"; TasHeel "39,064 followers on 29 Sep 2026" | One unfinished page, not linked; an events gallery | We win outright |
| /company/about-us, /company/team | https://marketlube.in/about (1,235 words), https://marketlube.in/people/althameem-ali | Founders named; "Since 2022"; 27 portfolio projects, 31 brands, 16 services | Founder bio with employer history; **48 named staff**; founded 2005 | They win on team depth and years; we show no staff beyond the founders |
| Self-ranked "Top 10" lists | https://marketlube.in/blog/digital-marketing-agencies-kerala (2,620 words) | Disclosure first ("Marketlube wrote this list, and Marketlube is on it"), method table, alphabetical, "nobody is ranked", facts dated 4 Oct 2026, named author with a person page | "1. SpiderWorks", "my own opinion", author "Admin" | Their lists rank (CRM list #1 on DuckDuckGo); ours is new |

**Where we have more proof**
- Work on the service page itself: films, SaaS videos and live sites, against none on any SpiderWorks service or city page (0 of 126).
- Case studies with numbers that say whose count and when, against one unlinked stub.
- Prices on video and web pages (SpiderWorks prices only SEO, on two pages).
- One consistent address with a unit number, hours and a map link, against two different buildings given for the Calicut office (HiLITE Mall and HiLITE Business Park, no unit number) and a Bangalore office that the footer does not list.
- Named authors and a provenance line on posts, against "Admin" on 100 of 102.
- Honest claims: no guarantees, no "No. 1", no self-awarded stars, an unranked list.

**Where they have more coverage or depth**
- **Pages:** 56 city pages (Bangalore 14, Pune 21, Kozhikode 21), 69 service URLs (often several per intent: /seo-services, /seo-agency, /ai-seo-service, /ai-seo-services, /enterprise-seo-services, /ecommerce-seo-service) and 102 posts since 2016, against our 15 service pages, 4 location pages and 72 posts in the blog sitemap (8 Oct 2026).
- **Words and sections per page:** 1,600 to 3,300 words, 10 to 16 H2s, format lists (5 to 8 AI video formats), "industries we serve" sections (6 to 7), against 1,100 to 1,750 words on ours.
- **FAQs:** 5 to 14 per page against 5 to 9.
- **Head-term matching:** the exact phrase 11 to 34 times per page, both "agency" and "company", both Calicut and Kozhikode, plus "best/top/leading" variants; ours uses the phrase 2 to 4 times.
- **Visible social proof:** testimonials, 15 big-brand logos, Google Premier Partner, Awwwards, "21+ years". The pages we read show no client quote, no Google review and no badge, although our Business Profile holds 70 reviews at 4.8 stars (Cowork, 7 Oct 2026).
- **People:** a 48-person team page against two founders.

---

## 9. What this means for our content

These are content-level implications for the synthesis; authority, links and site architecture are the other researchers' findings.

1. **Proof is not what wins these city queries today.** Pages with no proof rank #1 or #2 on DuckDuckGo for "ai video production company in kochi / calicut / bangalore" and "...agency in pune". What they have is a dedicated URL per intent, the exact phrase in URL, title and H1, 2,000+ words, FAQs, a 2005 domain and a large internal-link web. Our proof wins the click and the AI answer (Cowork, 7 Oct: ChatGPT names Marketlube #3 for "AI video production company in Kerala"), but only after Google indexes the page.
2. **Match their depth without their fluff.** On each money page add the sections buyers use: formats with our own example for each, industries with a named project for each, a price range or "from" price, a timeline, and 8 to 12 real buyer FAQs. Our proof-heavy pages are at 1,100 to 1,750 words; 1,800 to 2,400 useful words would match their depth (our rule for service pages is 900 to 1,400; the synthesis should decide whether to raise it for these pages).
3. **Use the head term where it counts, not 30 times:** title, H1, first 100 words, one H2, meta description, image alt text, and both "Calicut" and "Kozhikode" once each. "Best" stays out of titles and H1s (PRACTICES §2.5) but an FAQ such as our "How do you choose the best AI video production company in Kerala?" is fair use and already on the AI video page.
4. **Put the social proof we already have on the page:** Google review quotes with each client's consent (70 reviews at 4.8), client logos where we have permission, and a team page with named staff and roles. Partner badges only if verified (Meta or Google Partner status: unknown, to check).
5. **City coverage:** their Bangalore and Pune pages show no local work, which our gate (`docs/SEO-PRACTICES.md` §2.4) would keep noindexed. Keyword Planner says the AI and SaaS video demand is India-wide, not Kerala (`docs/research/keyword-planner/2026-10-07/README.md`), so India-wide pages may serve it better than city copies; Kochi pages qualify once three Kochi projects are recorded (Clarix in Kochi and Calicut and The Healthy Sugar Company in Ernakulam are two candidates).
6. **Do not copy:** ranking or ROI guarantees, "No. 1" claims, self-awarded star ratings, self-ranked "Top 10" lists, owned portals or content exchange for links, `FAQPage` markup on pitch answers, and unproofed AI copy (a doubled "Agency" in an H1 costs trust with any buyer who reads it).
7. **Counter-move in Calicut:** their Kozhikode pages were built in Jan to Mar 2026 and claim "Hi-Lite Business park", our building, without a unit number or a single Calicut project. PRACTICES §11 says to answer with named case studies and local links, not more copy: our Calicut web page already names four local sites; the AI video, SEO and video production pages need the same.

---

## Evidence and method

**Files** (all under `scratchpad/spiderworks/`):
- `content-raw/*.html`, `.txt`, `.meta.json`: the SpiderWorks pages, extracted text and metadata (`extract.py` drops script, style, header, nav and footer text).
- `content-raw/ml/`: the marketlube.in pages and sitemaps.
- `content-raw/metrics-sw.jsonl`, `metrics-ml.jsonl`, `metrics.py`: section 3 counts.
- `content-raw/dupes.py`, `dupes-out.txt`: section 7.
- `content-raw/ddg/`: my seven DuckDuckGo pages; `content-raw/read_ddg.py` reads the SERP researcher's raw pages in `serp-raw/ddg/` with their parser.
- `content-raw/google/`: the four Google documentation pages quoted.
- `content-raw/awwwards-dcd.html`: the Awwwards listing.
- `arch-raw/pages/` and `arch-raw/crawl-index.tsv`: the architecture crawl used for the site-wide counts (126 commercial pages, 102 posts).

**Upload dates:** SpiderWorks names uploads with PHP's `uniqid()`, a 13-character hex suffix whose first 8 characters are the Unix time in seconds (for example `ai-video-agency69142da116583.jpg`: 0x69142da1 = 12 Nov 2025). Checked against the two blog posts, where the decoded date equals the `datePublished` in the markup. A date shows when an image was uploaded, which is close to, but not proof of, when the page went live; the Wayback first-capture dates in the architecture research are the stronger check.

**Limits:** DuckDuckGo positions are not Google India and change by day. The stock-word list is a crude style measure applied identically to both sites, not an AI detector. Words are counted on all body text, including form labels and the testimonial block on SpiderWorks pages and carousel captions on ours.

