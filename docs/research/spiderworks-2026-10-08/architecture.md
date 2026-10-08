# SpiderWorks (spiderworks.in): site architecture and page templates

Researcher 1 of the SpiderWorks study. Everything below was read on **8 Oct 2026, between 13:42 and 14:37 IST**, unless a line says otherwise. Every number links back to a raw file under `arch-raw/` (index at the end). Read-only work: no logins, no paid tools, one request at a time, about one request every 1.2 seconds to spiderworks.in, user agent `Mozilla/5.0 (compatible; MarketlubeResearch/1.0; +https://marketlube.in; read-only SEO research)`. robots.txt allows everything (`Disallow:` empty).

Scope note: the brief asked for a stratified sample of at least 40 pages across 5 cities and 6 services. The site has only **3 city folders** (Pune, Bangalore, Kozhikode), plus root-level service pages that target Kochi and Kerala, so 5 cities do not exist on .in. Instead of sampling, I fetched and measured **every page the sitemaps and links expose: 326 URLs, 276 distinct HTML pages at 200** (all 56 city pages, all 3 city hubs, all 64 live root service pages, all 102 blog posts, home, hubs, company and career pages). The tables show the stratified grid (8 services in all 3 cities plus the root version) and the TSVs hold every page.

---

## 1. The short version

1. **It is a keyword grid, not a proof site.** 64 live root service pages (53 of them name Kochi or Kerala in the title), 56 city pages (`/{city}/{service}`) for Pune (21), Bangalore (14) and Kozhikode (21), 102 blog posts, and 3 city hubs. Every city page puts the city in the URL folder and "{Service} {Agency, Company or Services} in {City}" in the title (56 of 56) and the H1 (56 of 56).
2. **The text is long and mostly rewritten per page, so it does not look duplicated.** Median 2,167 words in the content area. The same service in two cities has a median Jaccard similarity of 0.096 (5-word sequences), and **81% of a city page's 5-word sequences appear on no other city version of that service**. Swapping city names before comparing changes almost nothing (81.1% vs 81.8%), so these are separately written pages, not find-and-replace copies.
3. **The proof is the same on all 56 city pages, and none of it is local.** The same 4 testimonials (one from a UAE firm, none from the page's city), the same 15 client logos (Kerala and Gulf brands), the same "21+ years, 1000+ projects, 120+ professionals" line, a Google Partner badge, and a "Case Studies" section that is **empty in the HTML on all 56 pages**. The 5 hero images I opened are stock clip art or AI-generated pictures (one has garbled AI text such as "RANKINDG" and "SOCIALINKS"). No maps, no local clients, no neighbourhood names (0 hits for 40 Bangalore and Pune locality names across 35 pages).
4. **They built it steadily over 19 months.** Upload timestamps inside image filenames date the city pages: Pune from Sep 2024, Bangalore from Jan 2025, **Kozhikode (Calicut) in Jan to Apr 2026**: 4 pages in January, 12 in February, 2 in March, 2 in April. About 3 new city pages a month.
5. **Internal linking is thin and the technical upkeep is poor, yet the pages exist and are crawled.** A city page has a median of 2 internal pages linking to it; 8 have none, including the founder's example `/bangalore/ai-video-production`. 25 of the 89 URLs in the services sitemap return 404. The server answers 200 for any letter case and echoes it in the canonical. The HTML is never cached at Cloudflare and the server took 3.7 to 49 seconds to answer in a repeat test.
6. **What carries them, as far as architecture can show:** an old domain (registered 19 May 2010; archived since Feb 2011), a very wide service catalogue (one page per service, including niche ones like KSRTC bus advertising and theatre advertising), exact-match titles, H1s and URLs, long bottom-of-page SEO copy full of "best/top/leading {service} company in {city}" (median 6 such phrases per page), FAQ schema on 48 of 56 city pages, self-declared star ratings in schema, a sitewide footer link to the Kozhikode and Pune hubs from every other page on the site (275 pages), and self-ranked "Top 10" blog lists where SpiderWorks puts itself first. Backlinks and real rankings are outside this file (other researchers).

**Direct relevance to us:** SpiderWorks' Kozhikode pages declare **"Ground floor, HiLITE Business Park, Poovangal, Pantheeramkavu, Kozhikode 673014"** or "Hi-Lite Business park, Kozhikode" in their schema (14 of 21 Kozhikode pages) and tell visitors to "visit our office at HiLITE Mall" (12 pages): the same complex as our 1414, 4th Floor, Phase 1, HiLITE Business Park address. Their Calicut pages are about six to nine months old (hero images uploaded 14 Jan to 13 Apr 2026).

---

## 2. Sources used

| Source | What it gave | File |
|---|---|---|
| robots.txt | allows all; one sitemap; file last modified 11 May 2022 | `arch-raw/robots.txt`, `robots.headers.txt` |
| Sitemap index + 6 child sitemaps | 286 entries, 255 unique URLs | `arch-raw/sitemap*.xml` |
| Own crawl (sitemap seeds + every internal link) | 326 URLs, HTML and headers of each | `arch-raw/crawl-index.tsv`, `arch-raw/pages/` |
| Wayback CDX (domain, HTML only, first capture per URL) | 4,950 URL keys (1,059 on www and bare host) | `arch-raw/wayback/` |
| Common Crawl index, 24 crawls (Oct 2024 to Sep 2026) | first crawl that saw each URL | `arch-raw/commoncrawl/` |
| RDAP (NIXI registry) | registration 2010-05-19, GoDaddy, Cloudflare DNS | `arch-raw/rdap/rdap-spiderworks.in.json` |
| Image filenames | upload date of each page's hero image: uploaded files end in 13 hex characters whose first 8 are the Unix time (the PHP `uniqid()` format); decoded dates fit the other evidence (old client logos decode to Sep 2021, Calicut page images to 2026) | `arch-raw/analysis/city-pages-master.tsv` |
| Sister sites .ae and .uk (robots, sitemaps, homepages only) | network structure | `arch-raw/sister/` |

Caveat on dates: for these URLs the Wayback first captures equal the Common Crawl timestamps to the second (for example both 2025-01-15 for `/pune/seo-services`), so Wayback imported Common Crawl's copies. Treat them as one source. Image upload dates show when the hero image went into their media library; that is the best build-date signal available, but a page can go live later and a hero can be replaced later (2 Pune pages were crawled months before their current hero was uploaded).

---

## 3. URL inventory

### 3.1 robots.txt and sitemaps (read 13:42 IST)

- robots.txt: `User-agent: *`, `Disallow:` (empty), `Sitemap: https://www.spiderworks.in/sitemap`.
- The sitemap index uses the wrong namespace (`https://www.sitemaps.org/...` instead of `http://`) and every `<lastmod>` equals the moment of the request (08:12:23 GMT when I fetched it). The three city sitemaps carry no lastmod at all. **Sitemap dates are useless for dating pages.**

| Child sitemap | Entries | Unique URLs | Duplicates | Return 200 | Return 404 |
|---|---|---|---|---|---|
| static-pages | 8 | 8 | 0 | 8 | 0 |
| services | 120 | 89 | 31 | 64 | **25** |
| blogs | 102 | 102 | 0 | 102 | 0 |
| pune | 21 | 21 | 0 | 21 | 0 |
| bangalore | 14 | 14 | 0 | 14 | 0 |
| kozhikode | 21 | 21 | 0 | 21 | 0 |
| **Total** | **286** | **255** | **31** | **230** | **25** |

The 25 dead URLs in the services sitemap are city-page slugs printed without their city folder (for example `/perfomance-marketing`, `/seo-agency`, `/shopify-store-deveopment`, `/flyer-desiging`, `/web-development-services`). All 25 match a live city page's slug. `/digital-marketing`, `/social-media-marketing` and `/facebook-marketing` are each listed 4 times. Full list: rows with status 404 whose last column (`in_sitemap`) is `sitemap-services.xml` in `arch-raw/crawl-index.tsv`.

### 3.2 Everything the crawl found

| Pattern | Live (200) | In a sitemap? | Notes |
|---|---|---|---|
| Home `/` | 1 | yes | title "Digital Marketing Company in Kochi, Kerala" |
| Root service pages `/{service}` | 64 | yes | target Kochi (32 titles) or Kerala (52 titles); 11 name no place |
| City pages `/{city}/{service}` | 56 | yes | Pune 21, Bangalore 14, Kozhikode 21 |
| City hubs `/pune`, `/bangalore`, `/kozhikode` | 3 | **no** | reached from the footer (Pune, Kozhikode) or breadcrumbs (Bangalore) |
| Service hub `/services`, events `/gallery` | 2 | yes | `/services` links 22 root services and no city page |
| Company, contact, legal, team, careers | 22 | 4 of 22 | careers index plus 13 job pages, 6 of them in Calicut or "Kochi and Kozhikode" |
| Blog posts `/blog/{slug}` | 102 | yes | 2016 to 2026 |
| Blog index `/blog` and list pages `/blog?page=1` to `25` | 26 | `/blog` only | list pages canonical to `/blog` |
| Case studies, portfolio, industries | **0** | no | none on .in (`/case-studies/` last existed on the 2016 WordPress site) |
| 404 responses | 38 | 25 in the services sitemap | the other 13 are dead internal links: 3 from the relative "Meme Marketing" menu link, 4 hosting pages linked from `/pune/web-hosting-company`, and 6 others (section 11) |
| 410 responses | 5 | no | slugs inside city folders that do not exist: 4 "meme-marketing" variants and `/bangalore/web-hosting` |
| Redirects | 5 (301) | | 4 blog posts moved to spiderworks.ae; `/contact-us` |

Two URLs (`/Kozhikode`, `/Kozhikode/seo-agency`) are uppercase duplicates of live pages and are left out of all statistics (section 10).

### 3.3 The sister sites

The same CMS runs three country domains, linked only from the homepages with hreflang (en-in, en-ae, en-gb). x-default disagrees: .in and .uk point x-default to .in, .ae points it to itself. Service pages carry no hreflang.

| Site | Service pages | Blog | Other |
|---|---|---|---|
| spiderworks.in | 89 listed (64 live) | 102 | 56 city pages |
| spiderworks.ae | 87 listed (71 unique) | 98 | 57 `/topics/` Q&A pages (21 name Dubai or UAE), 30 `/industry/` pages, 4 products |
| spiderworks.uk | 59 listed (48 unique) | 27 | none |

Same slugs per market: `/digital-marketing` is "Digital Marketing Services in Kerala" on .in and "Digital Marketing Services in Dubai, UAE" on .ae (read 14:21 IST).

---

## 4. The city x service matrix

"Root" = the page at `/{slug}`, which targets Kochi or Kerala. A dash means no page.

| Service | Root (Kochi/Kerala) | Kozhikode | Pune | Bangalore |
|---|---|---|---|---|
| Digital marketing | /digital-marketing | /kozhikode/digital-marketing | /pune/digital-marketing | /bangalore/digital-marketing |
| SEO | /seo-services | /kozhikode/seo-agency | /pune/seo-services | /bangalore/seo-services |
| AI SEO | /ai-seo-services | /kozhikode/ai-seo-service | - | - |
| Social media marketing | /social-media-marketing | /kozhikode/social-media-marketing | /pune/social-media-marketing | /bangalore/social-media-marketing |
| Facebook marketing | /facebook-marketing | /kozhikode/facebook-marketing | /pune/facebook-marketing | /bangalore/facebook-marketing |
| Instagram marketing | /instagram-marketing | /kozhikode/instagram-marketing | /pune/instagram-marketing | /bangalore/instagram-marketing-service |
| Meta ads | - | - | - | /bangalore/meta-ads-agency |
| LinkedIn marketing | /linkedin-marketing | /kozhikode/linkedin-marketing | - | - |
| YouTube marketing | /youtube-marketing | /kozhikode/youtube-marketing-service | - | - |
| Performance marketing | - | /kozhikode/performance-marketing-service | - | /bangalore/perfomance-marketing |
| AI video production | /ai-video-production-service | /kozhikode/ai-video-production | /pune/ai-video-production-service | /bangalore/ai-video-production |
| Video production | /video-production | /kozhikode/video-production | - | /bangalore/video-production |
| Explainer video | - | - | /pune/explainer-video-production-company | - |
| Web development | /web-development-company | /kozhikode/web-development-services | /pune/web-development-services | /bangalore/web-development |
| Web design | /web-design | /kozhikode/web-design-service | - | - |
| Landing pages | - | - | - | /bangalore/landing-page-development |
| WordPress | /wordpress-development | - | /pune/wordpress-development | /bangalore/wordpress-development |
| Shopify | /shopify-development | /kozhikode/shopify-store-deveopment | /pune/shopify-store-development | /bangalore/shopify-store-development |
| E-commerce development | /ecommerce-development | - | /pune/ecommerce-development | - |
| Website maintenance | - | - | /pune/website-maintenance-service | - |
| Web hosting | /web-hosting | /kozhikode/web-hosting | /pune/web-hosting-company | - |
| Software development | /software-development | /kozhikode/software-development-company | /pune/software-development | - |
| CRM development | /crm-development | - | - | /bangalore/crm-development |
| Android / iOS apps | /android-app-development, /ios-app-development | - | both | - |
| Branding | /branding | /kozhikode/branding | /pune/branding-services | - |
| Brand identity / guidelines | - | /kozhikode/brand-identity-design | /pune/brand-guidelines-development | - |
| Logo design | /logo-designing | /kozhikode/logo-designing | /pune/logo-desiging-company | - |
| Brochure design | /brochure-designing | /kozhikode/brochure-designing | /pune/brochure-designing-service | - |
| Flyer design | - | /kozhikode/flyer-desiging | /pune/flyer-designing-services | - |

What the matrix says:
- **It is not generated.** Slugs differ by city for the same service (`seo-services` vs `seo-agency`, `instagram-marketing` vs `instagram-marketing-service`) and carry typos (`perfomance`, `deveopment`, `desiging`). Image filenames carry typos too (`banaglore`, `perfomance-markeing`). Schema blocks differ page to page. Somebody built each page by hand in a CMS.
- **8 services exist in all 3 cities** (digital marketing, SEO, social media, Facebook, Instagram, AI video, web development, Shopify). This is the grid used for the comparisons below.
- Kozhikode got the widest marketing set (LinkedIn, YouTube, AI SEO, performance marketing); Pune got the widest dev and design set; Bangalore is the smallest.
- Kozhikode pages say **"Calicut"** in all 21 titles (one also says Kozhikode) and all 21 H1s while the folder says `kozhikode`, so the URL holds one spelling and the title the other.

---

## 5. When the pages were added

### 5.1 Domain and site age

| Signal | Value | Source |
|---|---|---|
| Domain registration | 2010-05-19 (GoDaddy), expires 2028-05-19, registrant SpiderWorks Technologies Pvt Ltd | RDAP, read 13:51 IST |
| First Wayback capture of the homepage | 2011-02-05 | Wayback CDX |
| Platform history | WordPress in 2016 to 2018 (`/wp-content/`, `/project-view/`, `/case-studies/`), Laravel now (`XSRF-TOKEN` and `spiderworks_session` cookies, `/theme/web/` assets) | Wayback CDX, response headers |
| Claimed age | "since 1998" (home copy), "foundingDate 2005-05-05" (home schema), "21+ years" (every service page), "20 Years of Legacy" (a Bangalore title) | page HTML |

### 5.2 City pages: build month (hero image upload date)

| Month | Pune | Bangalore | Kozhikode |
|---|---|---|---|
| 2024-09 to 2024-12 | 10 | 0 | 0 |
| 2025-01 to 2025-03 | 1 | 8 | 0 |
| 2025-06 | 5 | 2 | 0 |
| 2025-11 to 2025-12 | 2 | 2 | 0 |
| 2026-01 | 0 | 1 | 4 |
| 2026-02 | 0 | 0 | **12** |
| 2026-03 to 2026-04 | 0 | 1 | 4 |
| No dated hero image | 3 | 0 | 1 |
| **Hub page image** | 2026-01-21 | 2026-01-23 | 2026-02-23 |

The two oldest Pune pages were crawled before their current hero image was uploaded: `/pune/seo-services` first seen 2025-01-15 (hero 2025-06-22) and `/pune/digital-marketing` 2025-02-06 (hero 2025-06-24). So Pune started by January 2025 at the latest, likely September 2024.

### 5.3 Sample of 30 city pages: build date vs first third-party crawl

| City page | Hero image uploaded | First Wayback capture | First Common Crawl capture (status) | Internal pages linking to it |
|---|---|---|---|---|
| /pune/digital-marketing | 2025-06-24 | 2025-02-06 | 2025-02-06 (200) | 7 |
| /pune/seo-services | 2025-06-22 | 2025-01-15 | 2025-01-15 (200) | 6 |
| /pune/social-media-marketing | 2024-09-29 | 2026-05-20 | 2026-05-20 (200) | 4 |
| /pune/facebook-marketing | 2025-06-22 | 2026-04-18 | 2026-04-18 (200) | 2 |
| /pune/instagram-marketing | 2025-06-22 | 2026-05-20 | 2026-05-20 (200) | 2 |
| /pune/ai-video-production-service | 2025-11-13 | 2026-05-20 | 2026-05-20 (200) | 0 |
| /pune/web-development-services | 2025-06-24 | 2026-04-18 | 2026-04-18 (200) | 9 |
| /pune/shopify-store-development | 2025-12-22 | 2026-05-20 | 2026-05-20 (200) | 0 |
| /pune/ecommerce-development | 2024-09-29 | 2026-05-20 | 2026-05-20 (200) | 3 |
| /pune/website-maintenance-service | 2024-12-31 | 2025-08-02 | 2025-08-02 (200) | 5 |
| /bangalore/digital-marketing | 2025-01-17 | 2026-06-10 | 2026-03-14 (403) | 5 |
| /bangalore/seo-services | 2025-02-07 | 2026-05-20 | 2026-05-20 (200) | 4 |
| /bangalore/social-media-marketing | 2025-02-13 | 2026-06-10 | 2026-06-10 (200) | 6 |
| /bangalore/facebook-marketing | 2025-06-22 | 2026-04-18 | 2026-04-18 (200) | 3 |
| /bangalore/instagram-marketing-service | 2025-06-22 | 2026-05-20 | 2026-05-20 (200) | 3 |
| /bangalore/ai-video-production | 2025-11-20 | 2026-06-10 | 2026-06-10 (200) | **0** |
| /bangalore/web-development | 2025-01-29 | 2026-05-20 | 2026-05-20 (200) | 5 |
| /bangalore/shopify-store-development | 2025-12-22 | 2026-04-18 | 2026-04-18 (200) | 0 |
| /bangalore/crm-development | 2025-02-24 | 2025-12-11 | 2025-12-11 (200) | 4 |
| /bangalore/meta-ads-agency | 2026-04-13 | 2026-05-20 | 2026-05-20 (200) | 0 |
| /kozhikode/digital-marketing | 2026-01-29 | 2026-06-10 | 2026-03-14 (403) | 6 |
| /kozhikode/seo-agency | 2026-01-24 | 2026-05-20 | 2026-05-20 (200) | 10 |
| /kozhikode/social-media-marketing | 2026-02-21 | 2026-05-20 | 2026-05-20 (200) | 6 |
| /kozhikode/facebook-marketing | 2026-04-11 | 2026-05-20 | 2026-05-20 (200) | 1 |
| /kozhikode/instagram-marketing | 2026-02-21 | 2026-05-20 | 2026-05-20 (200) | 6 |
| /kozhikode/ai-video-production | n/a (no timestamp in filename) | 2026-04-18 | 2026-04-18 (200) | 0 |
| /kozhikode/web-development-services | 2026-01-21 | 2026-06-10 | 2026-06-10 (200) | 7 |
| /kozhikode/shopify-store-deveopment | 2026-01-14 | 2026-05-20 | 2026-05-20 (200) | 3 |
| /kozhikode/performance-marketing-service | 2026-03-19 | 2026-05-20 | 2026-05-20 (200) | 2 |
| /kozhikode/web-hosting | 2026-04-13 | 2026-05-20 | 2026-05-20 (200) | 1 |

All 59 city pages and hubs: `arch-raw/analysis/city-pages-master.tsv`. Every analysed page: `arch-raw/analysis/dating-evidence.tsv`. Every sitemap URL, including the 404s: `arch-raw/wayback/first-capture-sitemap-urls.tsv`.

What it shows: across the 52 city pages with a dated hero, the first third-party capture came a median 5.5 months after the hero upload (Pune 15.5 months, Bangalore 12.4, Kozhikode 2.5), mostly in four Common Crawl runs (14 Mar, 18 Apr, 20 May, 10 Jun 2026). Slow discovery fits pages reached mainly through the sitemap rather than through links (section 11). Common Crawl also recorded 410 Gone for `/bangalore/meme-marketing` and `/bangalore/e-commerce-seo-service` in June 2026.

### 5.4 Blog cadence (datePublished in BlogPosting schema)

| Year | 2016 | 2017 | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 (to 8 Oct) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Posts | 3 | 11 | 13 | 6 | 7 | 12 | 5 | 11 | 13 | 15 | 6 |

About one post a month for ten years; 100 of 102 posts are by "Admin", 2 by "Tony John" (the founder named in the home schema).

---

## 6. Anatomy of a city page

Every city page uses the same section order. Example: `https://www.spiderworks.in/bangalore/ai-video-production` (the founder's URL). Word counts are medians across all 56 city pages.

| # | Section (HTML class) | Present on | Median words | Same on every page? | What is in it |
|---|---|---|---|---|---|
| 0 | Header, mega menu (68 links) | 56 | (excluded) | yes | root services only, no city links |
| 1 | Breadcrumb + hero (`banner-area`) | 56 | 44 | no | "Home » bangalore » ai video production", H1 "{Service} {Agency} in {City}", one-line pitch, Contact button, hero graphic |
| 2 | Service intro (`technologies`) | 56 | 131 | no | H2 = service name, paragraph, cards linking other services in the same city (1 to 6 cards; 50 of 56 pages) |
| 3 | Pitch + stats + process (`b-transform`) | 56 | 317 | stats yes, text no | Google Partner badge, "21+ Years, 1000+ Successful Projects, 120+ Talented Professionals" (identical on 56 of 56), a numbered process (4 to 16 H3 steps, most often 6) |
| 4 | Testimonials (`portfolio_section`) | 56 | 311 | **yes** | Kiltons (UAE), Klean Keepers, Hykon India, Lemon Interior Designers |
| 5 | "Leaders Trust Us" logos | 56 | 15 | **yes** | 15 logos: Pittappillil, Fone4, Abad, Barratt, Damac, Emaar, Indus Motors, Kitex, Nolta, Norden, Skyline, Sobha, South Indian Bank, Vofox, Malayala Manorama |
| 6 | Contact form | 56 | 29 | yes | name, company, email, phone, requirement |
| 7 | "Our Commitments & Guarantee" | 54 | 196 | no | 6 short promises (quality, on time, transparency...) |
| 8 | "Case Studies" | 56 | 11 | **yes, empty** | heading, "Learn how we executed campaigns to get results", a MORE link to the contact page; the case-study container is empty in the HTML |
| 9 | Call-back CTA (`wanna-meet`) | 56 | 34 | no | "Connect with Our {Service} Experts" |
| 10 | FAQ accordion | 48 | 234 | no | median 7 questions where present, FAQPage schema |
| 11 | Bottom SEO copy (`footer-main-content`) | 40 | 760 | no | 2 to 5 H2s (median 4) and long paragraphs: "Leading {Service} Company in {City}", "Why Choose SpiderWorks for {Service} in {City}?" |
| 12 | Footer | 56 | (excluded) | yes | service links, 5 office blocks (Kochi, Kozhikode, Pune, Dubai, Birmingham); Kozhikode and Pune link to their hubs |

Section medians, shared-element checks and every other count in sections 6 to 13: `arch-raw/analysis/checks.txt` (generated by `checks.py` from `pages.jsonl`). The video-call modal before the header loads an iframe from `sip.dialtophone.com` on all 276 pages.

Typical bottom-copy sentences from `/bangalore/ai-video-production`: "Partner with the best AI video production agency in Bangalore, SpiderWorks." / "As the top video production company in Bangalore..." / "Partner with SpiderWorks, the best AI video production company in Bangalore". Across all city pages the copy has a median of **12 superlatives** (best, top, leading, #1, premier, trusted; max 26) and a median of **6 "best/top/leading ... agency/company ... in {City}" phrases** (55 of 56 pages have at least one; max 16).

Meta keywords tag (ignored by Google) on 55 of 56 city pages, 20 of them with "best" variants, for example "AI video production agency in Bangalore; AI video production company in Bangalore; ...; Best AI video production company in Bangalore".

---

## 7. Titles and H1s

| Measure (56 city pages) | Result |
|---|---|
| Title contains "in {City}" | 56 |
| H1 contains "in {City}" | 56 |
| Exactly one H1 | 56 |
| Title carries the brand ("SpiderWorks", once misspelt "SpiderWoks") | 51 |
| Title adds the state ("Pune, Maharashtra") | 30 |
| Title starts with "Best" | 15 (Bangalore 4, Kozhikode 6, Pune 5); one more Pune title says "Leading" |
| H1 contains "Best" | 0 |
| H1 equals the title minus brand and state | 25 |
| Title length | median 59 characters, 44 to 82; 27 longer than 60 |

Patterns: "{Service} Agency in {City} - SpiderWorks", "{Service} Company in {City}, {State} - SpiderWorks Technologies", "Best {Service} Agency in {City} - SpiderWorks". Slips: "Best Web Development Company in Bangalore, Maharashtra" (Bangalore is in Karnataka), "SpiderWoks", "Developement".

City hubs: "Best Digital Agency & IT Company in {City} - SpiderWorks" (all 3), H1 "Digital Agency & IT Company in {City}".

Root service pages: "in Kochi" in 32 titles, "Kerala" in 52; superlatives in 5 ("#1 LinkedIn Marketing Company in Kerala", "Best Branding Agency in Kochi,Kerala", "Best IT company in Kochi", "Best Software Company in Kochi", "Top AI SEO Agency in Kerala").

---

## 8. How much text is unique?

Method: visible text outside header, menu, footer and modal ("content area"); lower-cased; 5-word shingles; city and state names replaced by one token for the "city-normalised" run so that a pure city swap would count as identical. Pages: all 56 city pages, plus root pages for the root comparison. Raw: `arch-raw/analysis/overlap-pairs.tsv` (582 pairs), `city-pages-uniqueness.tsv`.

| Measure | Median | Range |
|---|---|---|
| Content-area words per city page | 2,167 | 478 to 3,248 |
| Share of a page's shingles found on **no other city version of the same service** | **81.1%** (81.8% without city normalising) | |
| Share found on no other service page in the same city | 75.4% | |
| Share found on no other page of the whole site | 70.0% | |
| Share that belongs to the shared skeleton (shingles on at least half the city pages) | 16.8% | |
| Jaccard, same service in two cities (33 pairs) | 0.096 | 0.072 to 0.253 |
| Jaccard, two services in the same city (511 pairs) | 0.106 | 0.064 to 0.328 |
| Jaccard, city page vs its root counterpart (38 pairs) | 0.096 | 0.075 to 0.253 |

Example: `/bangalore/ai-video-production` vs `/kozhikode/ai-video-production`: Jaccard 0.086; 15.9% of the Bangalore page's shingles appear on the Kozhikode page. Block by block, only 327 of the Bangalore page's 2,556 content words sit in blocks that are identical on the Kozhikode page, and those blocks are the testimonials, logos, contact form and empty case-study header.

So: **the copy is unique, the proof is shared.** Unique wording keeps the pages clear of duplicate filters; nothing in that wording is local evidence. Outliers: `/pune/brochure-designing-service` (478 words, 2.1% unique site-wide) is close to empty; the Facebook and Instagram pages in Pune and Bangalore are about 920 to 970 words with no bottom SEO block; 15 of 56 pages are under 1,500 words.

---

## 9. Local details actually present

| Local signal | Pune (21 pages) | Bangalore (14) | Kozhikode (21) |
|---|---|---|---|
| Office address in the sitewide footer | yes: "A905, Jadhav Wadi, Pune" | **none** (no Bangalore office listed anywhere) | yes: "Hi-Lite Business park, Kozhikode" |
| Office location in the page body | 0 pages | 0 | 12 pages say "visit our office at HiLITE Mall" (call-back box on 10, FAQ on 4, bottom copy on 2); no street, unit or floor |
| Street address in schema | 1 (A905, Jadhav Wadi, PIN 410405) | 0 (4 pages: Place "Bangalore, Karnataka", no street) | 14 ("Ground floor, HiLITE Business Park, Poovangal, Pantheeramkavu", PINs given as 673014, 673001 and once "73014") |
| Google Map embed | 0 | 0 | 0 |
| Testimonials or logos from that city | 0 | 0 | 0 |
| Case studies | 0 | 0 | 0 |
| Neighbourhood or landmark names | 0 (checked 18 Pune localities) | 0 (checked 22) | "HiLITE" 16 times on 12 pages, "Malabar" once |
| City-name mentions per page (median; per 1,000 words) | 14 (7.9) | 22.5 (10.6) | 29 (17.3) |
| Hero images I opened (`arch-raw/img-samples/`) | AI video page: 3D stock robot holding a tablet | AI video page: stock vector exported from Canva ("Untitled design(10)"); SEO page: "SEO" clip-art logo | SEO page: AI-generated word cloud with nonsense words ("RANKINDG", "SOCIALINKS", "MALYONS"); digital marketing page: AI-style stock model with a tablet |
| Prices | 1 FAQ with a range (SEO INR 25,000 to 100,000 a month) | 2 FAQs (SEO INR 35,000 to 75,000 a month; websites INR 1 to 3 lakh for a template build, INR 4 to 8 lakh custom) | 0 |

The FAQ answers admit the gap when asked:
- `/bangalore/seo-services`: "Have you made any clients in Bangalore successful through SEO?" "We have several clients who became successful through our SEO services. Connect with us today to learn more..." (no name). "Does SpiderWorks have an office in Bangalore...?" "The SpiderWorks team is always available for a virtual meeting or physical meeting at your office in Bangalore."
- `/pune/software-development`: "Do you have a software development team in Pune?" "We do not have a software development team in Pune. Our development team is based in Kochi, Kerala..."

Real presence they do show: the careers section lists Calicut roles (`/company/career/social-media-executive-jobs-in-calicut`, `/company/career/video-editor-calicut`, four internships "in Kochi and Kozhikode"), and the Kozhikode hub FAQ says "Our Calicut office is not just a sales office. We have skilled professionals working in our office...". That is evidence of staff in the Calicut office, not of Calicut clients.

---

## 10. FAQs, schema, canonicals, hreflang

### 10.1 FAQs (56 city pages)

- 48 pages have an FAQ accordion; median 7 questions on those pages, up to 14. FAQPage schema question counts match the visible questions on every page.
- 361 questions in total; only 12 repeat across pages (6 pairs). 117 (32%) name the city or state ("What SEO services does SpiderWorks offer in Calicut?"); 23 ask about cost; 3 answers give a rupee range.
- The FAQ intro line reads "Some awesome words from awesome people" on all 48 pages with an FAQ, a leftover from a testimonial block.

### 10.2 Structured data (JSON-LD; counts are pages)

| Type | Home | Root services (64) | City pages (56) | City hubs (3) | Blog posts (102) |
|---|---|---|---|---|---|
| Organization | 1 (founder Tony John, foundingDate 2005-05-05) | 63 (as Service provider) | 44 | 0 | 102 (publisher) |
| Service | 0 | 63 | 42 | 0 | 0 |
| LocalBusiness | 0 | 2 | 12 (11 Kozhikode, 1 Pune) | 2 | 0 |
| FAQPage | 1 (13 Q) | 31 | 48 | 3 | 0 |
| BreadcrumbList | 0 | 2 | 5 | 1 | 0 |
| BlogPosting | 0 | 0 | 0 | 0 | 102 (author "Admin" on 100) |
| AggregateRating / Review | Review 4.7 from 56 | 4 pages | 3 pages | 0 | 0 |

**Self-declared ratings disagree with each other.** The same business claims 4.8 stars from 50 reviews (60 ratings) on `/bangalore/ai-video-production`, `/ai-seo-services`, `/ai-video-production-service` and `/ecommerce-ppc-service`; 4.8 from 125 on `/it-solutions-company`; 4.8 from 250 on `/bangalore/perfomance-marketing`; 4.8 from 325 on `/kozhikode/digital-marketing`; and 4.7 from 56 on the home page and all `/company/contact-us` variants. None of these pages shows reviews on screen. Google does not show stars for a business rating itself (self-serving reviews), so this markup probably earns nothing, but it is one more unverifiable claim.

Hand-made mistakes: a breadcrumb `item` of `https://www.spiderworks.in/kozhikode/seo-agencyhttps://www.spiderworks.in/kozhikode` and one of `https://www.spiderworks.in/Kozhikode` (uppercase) on Kozhikode pages; LocalBusiness `name` values such as "SEO agency in Calicut" instead of the company name; empty `"image": ""` and `"@id": ""`.

### 10.3 Canonicals and letter case

- All 276 pages carry a canonical. It is self-referencing everywhere except the 25 `/blog?page=N` list pages (point to `/blog`) and `/company/contact-us?location=...` (point to `/company/contact-us`).
- **The server answers 200 for any letter case and the canonical repeats whatever case was requested.** Checked 14:14 IST: `/KOZHIKODE/digital-marketing` and `/Pune/seo-services` both return 200 with canonicals to themselves (`arch-raw/casecheck/`). Internal links already use the uppercase forms: the Kozhikode hub links `/Kozhikode/seo-agency` and a blog post links `/Kozhikode` 4 times. These duplicates are small but they split signals.
- No page has a meta robots tag or an X-Robots-Tag header; nothing is noindexed.

### 10.4 hreflang

Only the three homepages carry hreflang (en-in, en-ae, en-gb, plus x-default). No service, city or blog page has it.

---

## 11. Internal linking

| Link source | Links to city pages? | Evidence |
|---|---|---|
| Mega menu (68 links, about 42 targets) | no; root services only | `links.tsv`, region `nav` |
| Footer | **yes, sitewide:** "KOZHIKODE" links `/kozhikode` and "PUNE" links `/pune` on every other analysed page (275 linking pages each); no Bangalore link | `inlinks.tsv` |
| Home body, `/services` hub | no | |
| City hubs | 3 to 5 of their own city pages each: `/pune` 5 of 21, `/kozhikode` 5 of 21 (plus one uppercase duplicate), `/bangalore` 3 of 14 live plus one to `/bangalore/web-hosting`, which returns 410 | `city-outlinks.tsv` |
| City pages | sibling cards and in-text links to other services in the same city | 127 of the 167 linking-page and city-page pairs |
| Blog posts | 11 of 102 posts link a city page; 69 posts link root services (163 links) | |
| Root service pages | 7 root pages link city pages (10 links, one to the missing `/bangalore/linkedin-marketing`) | |

Inlinks to the 56 city pages (distinct linking pages, excluding self): **median 2, mean 3, maximum 10**; 29 pages have 2 or fewer; **8 have none**: `/bangalore/ai-video-production`, `/bangalore/meta-ads-agency`, `/bangalore/shopify-store-development`, `/kozhikode/ai-video-production`, `/kozhikode/video-production`, `/pune/ai-video-production-service`, `/pune/brand-guidelines-development`, `/pune/shopify-store-development`. They are reachable only through the XML sitemap. Yet the SERP file `footprint.md` (DuckDuckGo India, 8 Oct) has three of these orphans near the top: `/kozhikode/ai-video-production` #1 for "ai video production company in calicut", `/kozhikode/video-production` #2 for "video production company in calicut", `/bangalore/ai-video-production` #2 for "ai video production company in bangalore". Internal links are not what lifts these pages.

Anchor text is mostly the bare service name ("Digital Marketing Service", "Web Development", "Flyer Desiging"); only 6 of 180 top-anchor occurrences contain a city name.

Broken links built into the template: the menu item "Meme Marketing" uses a relative `href="meme-marketing"`, so on every page outside the root it points to a missing URL (`/blog/meme-marketing` 404 on 102 blog posts; `/pune/meme-marketing`, `/bangalore/meme-marketing`, `/kozhikode/meme-marketing` 410). In total, internal links reach 13 URLs that return 404 and 5 that return 410 (the other 25 404s come from the services sitemap).

---

## 12. Page speed basics

| Page type | HTML (KB, uncompressed) | HTML on the wire (KB, gzip) | TTFB during crawl, median (max) | `<img>` per page | External scripts | Stylesheets |
|---|---|---|---|---|---|---|
| Home | 190 | 34 | 9.8 s | 58 | 15 | 11 |
| Root service (64) | 160 | 28 | 1.6 s (4.1 s) | 38 | 15 | 11 |
| City page (56) | 166 | 30 | 1.6 s (14.0 s) | 37 | 15 | 11 |
| Blog post (102) | 123 | 22 | 1.6 s (16.3 s) | 6 | 13 | 8 |

Resource weights for 6 sample pages (HEAD requests, about 14:18 to 14:23 IST; `arch-raw/analysis/page-weights.json`, `resource-weights.tsv`):
- Images about 1.1 to 1.25 MB per service or city page. The three heaviest are template images present on every service page: two testimonial PNGs (299 KB and 211 KB) and a contact illustration (285 KB).
- 0 of 2,062 city-page images use `loading="lazy"`; 0 have width and height; 742 (36%) have empty alt text; 1,746 (85%) are PNG and 118 (6%) WebP.
- Two copies of jQuery on the sample pages: a local minified 3.2.1 and an unminified 3.7.1 from code.jquery.com (285,314 bytes). `style.css` is 358,609 bytes uncompressed.
- 3 or 4 broken asset requests on every sampled service and city page, 1 on the blog post (relative `css/slick.css`, `css/slick-theme.css`, `js/slick.js`, `../img/video.jpg`), each answered by an 85 KB HTML 404 page.
- Every HTML response was `cf-cache-status: DYNAMIC` (323 of 323 headers) and every one that sent `cache-control` said `no-cache, private` (318): Cloudflare never caches the HTML.
- Repeat test, 8 Oct about 14:24 to 14:29 IST, three pages three times: TTFB **26.0, 30.3, 31.3, 35.8 and 49.0 s** in the first two rounds (one request timed out at 60 s), then 3.7 to 7.1 s (`analysis/ttfb-repeat.txt`). My requests reached Cloudflare edges in Hong Kong, Singapore, Tokyo and Osaka, not India, so absolute numbers are indicative; the slow part is the uncached origin, which every visitor and Googlebot hits.

---

## 13. The blog as a ranking tool

- 102 posts, median 1,354 content words (600 to 3,479), BlogPosting schema on all, self-canonical, no FAQ.
- **Self-ranked lists with SpiderWorks at number 1:** "Top 10 Digital Marketing Companies in Kochi" (2023-08-05), "Top 10 Software Development Companies in Kochi, Kerala" (2023-08-19), "Top 10 Brochure Designing Agencies in Kochi, Kerala" (2023-09-25), "Top 10 CRM Development Companies in Kochi, Kerala" (2023-10-18), "Top 10 Social Media Marketing Agencies in Kochi, Kerala" (2023-11-18), "Top 10 Web Design Agencies in Kochi, Kerala" (2024-01-06), "9 Top SEO Companies in Dubai" (2022-06-30), "Google Premier Partner Agencies in Kerala 2026" (2026-02-25), and the 2018 "Google AdWords Partner agencies in Kerala" list. In "List of Web Development Companies in Kochi" the number 1 entry, Hatching Web, is described in the post as "the web application development and software development division of SpiderWorks Technologies".
- Practical posts that catch long-tail searches: Google Ads TDS refund, GST invoice samples, Search Console error messages, a service agreement template, Meta WhatsApp API fixes.
- 4 Dubai posts now 301 to spiderworks.ae, which shows they move content between the country sites.

---

## 14. What this means for Marketlube (architecture only)

What the structure explains, and what it does not:
- It explains **coverage**: one URL, title and H1 per service and place gives them a page for nearly every "{service} company in {city}" phrase, which is why they show up "everywhere". It does not explain **winning** competitive terms; age, links and their Google Premier Partner status need the other researchers' SERP and backlink work.
- Their proof gap is real and measurable: identical testimonials and logos on 56 pages, empty case studies, no maps, no local clients, conflicting star counts, FAQ answers that admit no local team. Their pages work despite this, not because of it. Pages that rank with zero internal links (three orphans sit at #1 or #2 on DuckDuckGo India in `footprint.md`, including `/bangalore/ai-video-production`) suggest that, for low-competition AI video and city phrases, an old domain plus exact-match title, H1 and URL is enough to get in.

What we can adopt inside our rules (`docs/SEO-PRACTICES.md`):
1. **Exact-match targeting on every page we are entitled to.** "{Service} Company in Calicut" style title and H1 (without "best"), slug at the root as our URL rule already says. They get 56 of 56 right; we should check ours do too.
2. **Length with substance.** Their city pages run about 2,200 words; our gate is 700 to 1,000+ unique words. We can match the length with what they lack: named Calicut and Kerala clients, case-study links, real photos, a map, price ranges, and local FAQs. Every one of those beats an empty "Case Studies" box.
3. **FAQ blocks with FAQPage schema on service and city pages** (they have it on 48 of 56): 5 to 7 local questions each, including cost.
4. **Sitewide footer links to our location hubs.** Their Kozhikode and Pune hubs get a link from every other page (275 each). A footer "Calicut" and "Kochi" link to our hub pages is cheap and allowed.
5. **Link every city page from its hub and from posts.** They leave 8 pages orphaned; our Search Console already shows "Referring page: None detected" for some service pages (Cowork, 7 Oct). Fixing that is where we can be better, not just equal.
6. **A steady cadence beats a big launch.** They added about 3 city pages a month for 19 months. Our cap of 12 indexed city or market pages and our proof gates mean fewer pages, so each must carry proof.

What we should not copy: self-declared AggregateRating, self-ranked "Top 10" lists, "Best" in titles, keyword-stuffed bottom copy, city pages for cities without an office or clients (their Bangalore set), and the meta keywords tag. All are against our rules, and the ratings and lists are the parts a reviewer or competitor can call out.

Calicut specifically: their Kozhikode set (21 pages plus hub, built Jan to Apr 2026) sits in our building complex. With the same business park on both sites, distance gives neither firm an edge in the map pack; reviews, categories, relevance and on-page proof decide it. Our 4.8 from 70 Google reviews (Cowork, 7 Oct) is the asset to press; their Kozhikode profile's review count is an open item below.

---

## 15. Open items for the other researchers

- Which of these URLs actually rank, for which phrases, in Google India (not testable here without signed-in Google).
- Backlinks and referring domains: the domain is 16 years old and SpiderWorks claims Google Premier Partner status (blog post of 25 Feb 2026); links probably explain the head terms.
- Google Business Profiles for Kochi and the HiLITE Kozhikode office: review counts against the 56, 125, 250 and 325 in their schema.
- Their .ae site: 57 `/topics/` Q&A pages and 30 `/industry/` pages are a different, bigger template worth a separate look.

---

## Raw data index (`arch-raw/`)

| File | Contents |
|---|---|
| `robots.txt`, `robots.headers.txt`, `sitemap.xml`, `sitemap-*.xml` | robots and all 7 sitemap files as fetched |
| `crawl-index.tsv` | every fetch: URL, status, redirect, bytes on the wire, HTML bytes, total time, TTFB, file, source, sitemap |
| `pages/` | HTML and response headers of all 326 URLs (`/Kozhikode` and `/kozhikode` share a file on this case-insensitive disk; lowercase copies restored from `casecheck/`) |
| `pages.jsonl` | parsed extraction per page: title, meta, canonical, hreflang, H1 to H3, JSON-LD types, ratings, FAQ questions, text blocks by section, images, links |
| `links.tsv` | every `<a>` with page region (nav, footer, body section) and anchor text |
| `analysis/pages-metrics.tsv` | one row per page: words, sections, FAQ, schema, rating, images, scripts, bytes, TTFB, canonical |
| `analysis/city-pages-master.tsv` | the 56 city pages and 3 hubs with uniqueness, inlinks, hero upload date, Wayback and Common Crawl first capture |
| `analysis/city-pages-uniqueness.tsv`, `analysis/overlap-pairs.tsv` | shingle uniqueness per page and all 582 pairwise comparisons |
| `analysis/inlinks.tsv`, `analysis/city-outlinks.tsv` | inlinks per URL by region and source type with top anchors; city page outlinks |
| `analysis/dating-evidence.tsv` | dates for every analysed page |
| `analysis/page-weights.json`, `analysis/resource-weights.tsv`, `analysis/ttfb-repeat.txt` | speed data |
| `analysis/summary.json` | medians by page type and the overlap summary |
| `analysis/checks.txt` | every count quoted in sections 6 to 13 (sections, shared proof, local signals, titles, FAQs, inlinks, lags, blog lists, all non-200 URLs) |
| `wayback/`, `commoncrawl/`, `rdap/`, `sister/`, `casecheck/`, `img-samples/` | third-party data, sister-site files, case checks, the 5 hero images viewed |
| `crawl.py`, `retry.py`, `analyze.py`, `report.py`, `master.py`, `checks.py`, `weights.py`, `cc_query.py` | the scripts, rerunnable in that order |

