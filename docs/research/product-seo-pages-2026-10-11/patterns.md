# Product SEO patterns: what Google says, what sellers build, and the page set we can build honestly

**Researched 11 Oct 2026, 19:15 to 20:00 IST, for the four products (SafarDesk, Odanta, Tailora, Lintora).** Planning only: no repo, live site or account was changed. Every outside fact below carries its source and the date read (11 Oct 2026 unless marked). Saved copies of every page read are in `raw/` beside this file.

**The founder's ask (11 Oct 2026, 19:10 IST):** for each product, search pages that (1) explain why the product is the right choice, (2) show its features, (3) say why Marketlube is the right partner for a custom build, (4) cover prices, and (5) exist per industry, per product and per city or country, all within "our rules".

---

## 0. The answer in one page

**What the evidence says, in six lines.**

1. **Google names the page-per-city pattern as spam, in so many words.** "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page" is one of four examples of doorway abuse (Spam policies, last updated 28 Aug 2026). Google has run four spam updates in 2026 so far (March, June, August, September; Search Status Dashboard).
2. **Those pages still show on Bing and Brave.** In 18 searches that pair a product with a place, about 38% of the 180 results were a seller's place page (68 of 180; web search, not Google's order). Thirteen sets of such pages that I measured share 58% to 98% of their text. Google's order for these searches could not be read from here, so nobody should claim they work, or fail, on Google.
3. **They would not work for us even where they show.** Bing and DuckDuckGo have indexed one marketlube.in page, the home page (read 19:47 IST). Not one `.in` site appears in 170 Gulf results. Google has indexed about 30% of our URLs. Our limit is trust and indexing, not page count.
4. **Three page types do earn rankings honestly, and our rules block two of them today:** module pages ("RA bill software": 9 of 10 results are a seller's module page), segment pages (a vet clinic, a grooming salon and a kennel are three different searches with three different result pages), and guides that carry facts (10 of 10 results for "custom erp vs ready made erp" are guides; a small vet vendor's regional post is first for "vet clinic software kerala").
5. **"Why us" is a section, never a page that ranks.** On sellers' sites it is an H2 on the product page. Six of 25 sellers also have "why choose us" blog posts (Onsite has one titled as why it is "the best construction software in UAE"); none of them appeared in any of the 580 result places saved from this run. "Best" in a seller's own title is common, but the pages that win "best" searches are directories and lists, and sellers that mass-publish lists ranking themselves first lost 29% to 49% of their visibility in Google in early 2026 by one analyst's count (Lily Ray, 3 Feb 2026, Sistrix US figures; Google has confirmed nothing).
6. **A custom builder wins the custom search, not the product head.** For "construction erp software", 0 of 10 results are custom builders. For five custom-build searches, 39 of 50 results are a builder's industry or service page.

**Recommended default: choice B, "deep, not wide".** Each product gets one strong page, a few child pages that pass a gate, and guides. No page per city. Countries stay in the table and in guides until marketlube.ae is open.

| The founder asked for | Page type that delivers it | Allowed today? | Rule that would change | Risk |
|---|---|---|---|---|
| 1. Why the product is the right choice | A "Why this, and when it is not for you" section on the product page; one decision guide per product (custom or monthly plan) | Yes | None | None |
| "the best" in a title or H1 | Not recommended | No (PRACTICES §2.5, the lint) | Would need §2.5 dropped | Medium: Google asks for "first-hand supporting evidence" behind a "best" claim, and no customer runs any product yet |
| 2. Features | A features hub on the product page (the coverage table); a checklist guide; **module pages** for modules people search as products | Hub and guide: yes. Module pages: no | Odanta plan §7.7 and the construction never list ("no feature sub-pages", "no wording variants as pages"); PRACTICES §2.3 needs one line for child pages | Low if gated (section 7.3) |
| 3. Why Marketlube for a custom build | A "Why Marketlube builds this" section on each product page; `/services/erp-development` as the one partner page, with a block linking the four products | Yes | None. A separate "custom construction ERP development" page per product is not recommended: the partner story is the same for all four, so four pages would repeat each other | None |
| 4. Prices | The price table on the page, `/pricing` rows, one cost guide per product | Yes | None | None |
| 5a. Per product | The four product pages | Yes | None | None |
| 5b. Per industry | **Segment pages** where one product serves businesses that search differently (Tailora: clinics, grooming, boarding, shops) | No | IT plan §2b.3 ("never: industry-by-product pages"), narrowed to "only under a product we have designed" | Low if gated |
| 5c. Per country | Country and state guides as posts, with facts only they carry (already planned); a UAE edition of each product only on marketlube.ae | Yes | None | Low. The Gulf guides on a `.in` domain may not reach Gulf searchers (section 3.4) |
| 5d. Per city | Not recommended | No (PRACTICES §1.2, §2.4, §12; KEYWORDS §3; Odanta C11) | All five would have to go | High (section 7.4) |

The three choices, with what each costs, are in section 7.

---

## 1. How this was done, and its limits

| Pass | What | When (IST, 11 Oct 2026) | Result |
|---|---|---|---|
| Google Search Central | 17 pages and the Search Status Dashboard, read with curl, 2.5 s apart | 19:17 to 19:19 | All HTTP 200. Text copies in `raw/google/*.txt` |
| DuckDuckGo html | 50 searches (27 with region in-en, India; 17 with region xa-en, "Arabia"; 6 module and decision searches), 8 s apart, plus 2 `site:` checks | 19:20 to 19:47 | All HTTP 200, 10 results each. 48 of them are in the batch files (480 results) |
| Bing | 1 search and 1 `site:` check (`cc=IN`) | 19:21, 19:47 | The one product search matched DuckDuckGo 10 of 10, in order. Count DuckDuckGo and Bing as **one Bing signal** |
| Brave Search | 10 searches (6 India, 4 UAE), 12 s apart | 19:32 to 19:34 | Its own index, so a second signal (100 results) |
| Google | 3 attempts (2 Google, 1 Startpage) | 19:29, 19:36 | All refused (a JavaScript wall, a 1 KB page, a robot check). **Google's order was not read** |
| Google, from the repo | Cowork's read of 26 IT searches from Kozhikode, 9 Oct 2026, 13:07 to 14:34 IST (`docs/research/it-services-2026-10-09/google-serp-2026-10-09/`) | reused | The only Google reading in this file. It covers Kerala build searches, not the four products and not the Gulf |
| Sitemaps | robots.txt and sitemaps of 25 sellers, 2.5 s apart per host | 19:21 to 19:31 | Page counts by type (`raw/sitemaps/*.urls.txt`) |
| Page reads | 100 pages, once each, 2.5 s apart per host | 19:35 to 19:40 | 99 readable, 1 refused (constructionplacements.com, HTTP 403) |
| Earlier research reused | `docs/research/dental-2026-10-11/seo.md` (37 searches, 120 pages), the construction and pets `seo.md` files, the IT plan | read 11 Oct | Cited where used |

**Rules used for the words below.**

- "Seen at #3" means the third result in DuckDuckGo's list for that search on 11 Oct 2026. It is **web search, not Google's order**, and not a Kerala or Gulf user's view.
- **Shared text** is the share of the smaller page's 8-word sequences that also appear on the sibling page, on visible text with menus, headers and footers removed. It is the same test as our cluster lint, which fails anything over 20%. Call-to-action blocks inside the main area count, so read the numbers against each other, not as absolutes.
- **Page-type labels** on search results come from rules on the URL and title, spot-checked by hand. Treat counts as approximate.
- A sitemap shows what a seller lists, not what an engine has indexed.
- I did not verify any seller's claim about its customers, ratings or results.

---

## 2. What Google says today

All pages read 11 Oct 2026, 19:17 to 19:19 IST. "Last updated" is the date printed at the foot of each page.

### 2.1 The wording

| Page (last updated) | Words that matter for this plan |
|---|---|
| **Spam policies for Google web search** (28 Aug 2026) | "Sites that violate our policies may rank lower in results or not appear in results at all." Detection is "both through automated systems and, as needed, human review that can result in a manual action." |
| Same page, **Doorway abuse** | "Doorway abuse is when sites or pages are created to rank for specific, similar search queries. They lead users to intermediate pages that aren't as useful as the final destination." Examples: "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page"; "Generating pages to funnel visitors into the actual usable or relevant portion of a site"; "Creating substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy". |
| Same page, **Scaled content abuse** | "Scaled content abuse is when many pages are generated for the primary purpose of manipulating search rankings and not helping users. This abusive practice is typically focused on creating large amounts of unoriginal content that provides little to no value to users, no matter how it's created." First example: "Using generative AI tools or other similar tools to generate many pages without adding value for users". |
| Same page, **Site reputation policy** (the section's heading today; Google's changelog records an update to it on 28 Aug 2026 for the European Economic Area) | "The site reputation policy applies where third-party content is published on a host site mainly because of that host's already-established ranking signals". **It is about other people's content on a site, so it does not apply to pages we write about our own products.** One sentence in it is worth knowing: "Google generally applies a presumption that individual pages (including new pages) match the overall quality of other pages on the domain." |
| **Creating helpful, reliable, people-first content** (5 Oct 2026) | Questions to ask of a page: "Does the main heading or page title avoid exaggerating or being shocking in nature?"; "Does the content provide substantial value when compared to other pages in search results?"; "Is the content mass-produced by or outsourced to a large number of creators, or spread across a large network of sites, so that individual pages or sites don't get as much attention or care?" Warning signs: "Is the content primarily made to attract visits from search engines?"; "Are you using extensive automation to produce content on many topics?"; "Did you decide to enter some niche topic area without any real expertise, but instead mainly because you thought you'd get search traffic?" And on purpose: "If you use automation, including AI-generation, to produce content for the primary purpose of manipulating search rankings, that's a violation of our spam policies." |
| Same page, **Main content** | Raters judge effort, originality, talent or skill, and accuracy. "automatically generating pages from feeds or using generative AI to produce large amounts of text without manual oversight or curation represents little to no effort." Originality is "the extent to which the content offers unique, original information or perspectives that aren't already available on other websites." |
| **Google Search's reviews system** (10 Dec 2025) | It covers a seller's own pages too: "designed to evaluate articles, blog posts, pages or similar first-party standalone content written with the purpose of providing a recommendation, giving an opinion, or providing analysis." It names "head-to-head comparisons, or ranked-lists of recommendations". And: "for sites that have a substantial amount of review content, any content within a site might be evaluated by the system." |
| **Write high quality reviews** (10 Dec 2025) | "When recommending something as the best overall or the best for a certain purpose, include why you consider it the best, with first-hand supporting evidence." Also: "Provide evidence such as visuals, audio, or other links of your own experience with what you are reviewing". |
| **Review snippet structured data** (8 Sep 2026; a guideline on fake reviews was added 24 Jul 2026) | "If the entity that's being reviewed controls the reviews about itself, their pages that use LocalBusiness or any other type of Organization structured data are ineligible for star review feature." "Don't include fake or undisclosed incentivized reviews on your page or in your structured data markup", including "Reviews that aren't based on a genuine experience of a product or service". |
| **A guide to Google Search ranking systems** (10 Dec 2025) | "Our ranking systems are designed to work on the page level ... Site-wide signals and classifiers are also used and contribute to our understanding of pages." Site diversity: "we generally won't show more than two web page listings from the same site in our top results". |
| **What is canonicalization** (20 Aug 2026) | Near-identical pages are folded into one: "If Google finds multiple pages that seem to be the same or the primary content very similar, it clusters them together. Google then chooses the page that ... is objectively the most complete and useful for search users, and marks it as the canonical." "Region variants" with "essentially the same content in the same language" are the first example in its list. "Some duplicate content on a site is normal and it's not a violation of Google's spam policies." |
| **Managing multi-regional and multilingual sites** (10 Dec 2025) | "Country-code top-level domain names (ccTLDs). These are tied to a specific country ... and therefore provide a strong signal to both users and search engines that your site is explicitly intended for a certain country." Other signals: "local addresses and phone numbers on the pages, the use of local language and currency, links from other local sites, or signals from your Business Profile". |
| **Optimize your crawl budget** (22 Jul 2026) | Written for, among others, "Sites with a large portion of their total URLs classified by Search Console as Discovered - currently not indexed" (our case). "Even if the crawl capacity limit isn't reached, if crawl demand is low, Google will crawl your site less." Advice: "Eliminate duplicate content to focus crawling on unique content rather than unique URLs." |
| **Guidance on using generative AI content** (1 Oct 2026) | "using generative AI tools or other similar tools to generate many pages without adding value for users may violate Google's spam policy on scaled content abuse." "It is critical to manually factcheck and review all AI-generated content for accuracy and trustworthiness before publishing." It points to the rater guidelines' sections 4.6.5 (scaled content abuse) and 4.6.6 (content with little effort, originality or added value). |
| **An update on doorway pages** (Search Central blog, 16 Mar 2015) | Test questions: "Is the purpose to optimize for search engines and funnel visitors into the actual usable or relevant portion of your site, or are they an integral part of your site's user experience?"; "Do these pages exist as an 'island?' Are they difficult or impossible to navigate to from other parts of your site?" |
| **March 2024 core update and new spam policies** (Search Central blog, 5 Mar 2024) | "producing content at scale is abusive if done for the purpose of manipulating search rankings and that this applies whether automation or humans are involved." |
| **Latest documentation updates** (read 11 Oct 2026) | "The FAQ rich result feature is no longer shown in Google Search results" (deprecated 7 May 2026, documentation removed 15 Jun 2026). On 5 Jun 2026 Google "Clarified that our spam policies also apply to generative AI responses in Google Search." |
| **Search Status Dashboard** (read 11 Oct 2026) | Ranking incidents in 2026: March spam update (24 Mar), March core update (27 Mar, 12 days), May core update (21 May, 11 days), June spam update (24 Jun), August spam update (18 Aug), September spam update (24 Sep, 13 days 16 hours). |

### 2.2 What Google has not said

- **No Google page speaks about a seller's own "we are the best" product page as such.** The guidance that applies is the title question, the reviews system (which covers first-party ranked lists) and the "first-hand supporting evidence" line.
- **No Google page gives a uniqueness percentage for location pages.** SEO blogs that came back in web search claim "30 to 60% unique content" and credit a Google employee. I found no Google source for it, so it is not used here.
- **Google has confirmed no action against self-ranked lists.** The evidence is an analyst's: Lily Ray, "Is Google Finally Cracking Down on Self-Promotional Listicles?" (her Substack, 3 Feb 2026, read 11 Oct 2026). She reports seven SaaS and B2B sites that lost visibility from mid January 2026 (six with figures, 29% to 49% on Sistrix's US index), mostly in their blog folders, and counts their self-ranked "best" posts: 191, 228, 76, 267, 340, 61 and 10. Her own caveats: "Self-promotional listicles may only tell one part of the story", and "yes, it's still possible to find examples of this approach working." A later study (Kevin Indig, "Has Google demoted listicles?", 24 Aug 2026) is behind a paywall and could not be read.

### 2.3 What this means for the founder's five asks (my reading)

1. **A page per city for a product is the named doorway example**, unless the page is not "substantially similar" to its siblings and is a destination in its own right. With no client in any city and no rule that differs between Kochi and Calicut, a city page has nothing of its own to say.
2. **Even without a penalty, near-identical place pages are folded together** (canonicalization), so on Google most of a template set never counts as separate pages.
3. **Country pages on a `.in` domain work against the domain's own signal.** Google ties `.in` to India.
4. **Many agent-written pages published for rankings is the scaled-content example**, "no matter how it's created". The number of pages and the reason for them are what the policy looks at.
5. **"Best" needs first-hand evidence.** No customer runs any of the four products, so we have none.
6. **Entering dental, veterinary and construction software "without any real expertise" is a warning sign in Google's own list.** Each product page has to show the expertise: the design, the rules research, the named people who checked it.
7. **Our site-wide state matters.** Google reads site-wide signals, and we are a site with most URLs "Discovered, currently not indexed". Every thin URL added makes the good ones wait longer.

---

## 3. What search results show (web search, not Google's order)

### 3.1 Page types by kind of search (DuckDuckGo, 42 searches, 420 results, 19:21 to 19:28 IST)

| Kind of search | Searches | What holds the top 10 |
|---|---|---|
| Product head terms, India ("construction erp software india", "veterinary practice management software india", "pet grooming software india") | 9 | Directories and publishers' lists 37%; sellers' product or industry pages 32%; sellers' home pages 15%; sellers' own "best" or "top" lists 8%; guides 5% |
| Product with a Kerala place ("construction erp software kochi", "vet clinic software kerala") | 5 | **Sellers' place pages 40%**; sellers' home pages 28%; directories 16%; product pages 12%; guides that name the place 4% |
| Product with a Gulf place ("construction erp software qatar", "veterinary software dubai") | 13 | **Sellers' place pages 36%**; product or industry pages 17%; local sellers on a Gulf country domain 13%; directories 13%; guides that name the place 6%; sellers' own lists 5% |
| Custom build, no place ("custom construction erp development", "construction software development company") | 5 | **Builders' industry or service pages 78%**; guides 10%; directories 8% |
| Custom build with a place ("custom erp development company kerala", "custom erp development company dubai") | 4 | Place pages 40%; directories 27%; service pages 15%; local sellers on a Gulf domain 12% |
| Price ("construction erp software price", "dental software pricing india") | 4 | Directories and lists 45%; price or cost pages and posts 20%; sellers' own lists 12%; home pages 12% |
| Comparison ("powerplay vs onsite construction app", "procore alternative india") | 2 | Comparison or alternative pages 45%; directories 25%; sellers' own lists 20% |

Six more searches, read 19:43 IST:

- **"ra bill software": 9 of 10 results are a seller's page for that one module** (ACG, SiteSetu, Quantbit twice, TrueSiteSync, TechSlide, KaptIQ, Sotyn, Bhoomi ERP), plus one blog post.
- "construction labour management software": 5 of 10 are module pages (NWAY's and Onsite's first and second).
- "pet boarding software india": boarding sellers' pages and one boarding guide; no vet clinic product. The vet clinic search ("veterinary practice management software india") shares no URL with the grooming or the boarding search; grooming and boarding share one (CuroPaw's home page).
- **"custom erp vs ready made erp": 10 of 10 are guides or comparison posts.**
- "dental clinic software features checklist": 8 guides, 1 seller's full feature list, 1 "top features" post.
- "veterinary inventory management software": 5 lists and directories, 3 sellers' pages, 2 guides.

### 3.2 What the head and custom searches say about a builder's chances

- **"construction erp software" (DuckDuckGo and Bing, identical):** constructionplacements.com's list, ERPfocus's list, Forbes Advisor's list, NWAY's product page and home page, Tally's industry page, NYGGS's own top 10, Bhoomi ERP, constructionestimatorindia.com's top 10, BuildrPro's comparison. **No custom builder.**
- **"custom construction erp development":** Space-O's guide, Devzish's service page, customisederp.com, Sphyx's "ERP for Construction Companies", Bhoomi's customised page, Aalpha's guide, three more guides, Groovy Web's industry page. **No ready-made product page.**
- The two result pages share no URL. So the custom search is a different search from the product head, and it is the one a builder can win.

### 3.3 A second index agrees on place pages (Brave Search, 10 searches, 19:32 to 19:34 IST)

- "construction erp software kochi": XR Softwares' Kochi page first, Inniti's Cochin page second, Midas's Kerala page fourth.
- "construction erp software qatar": Tactive's Qatar page first, In4Velocity's third, Focus Softnet's fifth, Axolon's ninth.
- "construction software development company": Appinventiv's industry page first (also first on DuckDuckGo).
- "veterinary software dubai": Sisgain's UAE build page first, then a directory and article sites.

### 3.4 Three facts about our own position

- **Bing and DuckDuckGo show one marketlube.in page: the home page** (`site:marketlube.in`, 19:47 IST). SafarDesk's live page is not in Bing's index yet.
- **No `.in` site is in any of the 170 Gulf result places** I read (17 searches, region "Arabia"); 42 of the 170 are on a Gulf country domain. The IT plan found the same on 8 Oct ("No `.in` site in any of the 200 slots", §3.2). So a Gulf place page on marketlube.in is the weakest bet of all, by evidence as well as by rule. The same headwind applies to the Gulf guides already planned as posts; they still earn their place as proof for the product page and as the base for marketlube.ae.
- **Google, 9 Oct 2026 (Cowork, from Kozhikode, 26 IT searches, 233 results):** firm service or city pages 102, directories 45, firm home pages 30, list articles 22, guides 18, product pages 12. marketlube.in was on page 1 for none. For "custom erp development kerala" six of nine results were a firm's service or city page, CloudHouse second. This is the only Google reading available; it does not separate service pages from city pages.

### 3.5 Earlier research that agrees (repo, read 11 Oct 2026)

- Dental (`seo.md` §3.1, 37 searches at 02:10 IST): Gulf results were 45% vendor place pages (72 of 160); India results 11% (23 of 210).
- Dental (`seo.md` §3.8): Modirify's country pages share 91% to 93%, ObjectDeveloper's Kerala and Kochi pages 85.6%, PatientBridge360's Qatar and Kuwait pages 74.8%; all were showing on Bing.

---

## 4. The sellers: how they build their page sets

Fourteen studied in depth (sitemap, pages read, where seen), then ten more measured for one thing, and three sellers' own lists. "Seen" lists come from this run's searches unless marked.

### 4.1 The fourteen

| # | Seller (what it is) | Pages in its sitemap, by type | Place pages, and how alike | Where seen (web search) | What looks risky |
|---|---|---|---|---|---|
| 1 | **NWAY ERP** (nwayerp.com; Indian construction ERP vendor) | 604 URLs: 12 module pages (`/solution/`), 9 industry pages, 8 service pages, about 200 posts, 371 tag and category pages, 1 clients page. No price page | No place set (two India guides, three UAE ad landing pages) | #4 and #8 for "construction erp software"; #3 India (a guide); #1 "construction labour management software" (its module page) | 16 posts with "best" or "top" in the address; a post on why to choose NWAY; "best ERP software" claims in the body |
| 2 | **Powerplay** (getpowerplay.in; Indian site app) | 117 URLs: a features hub and 6 feature pages, 14 "construction X software" pages, 5 role pages, 4 comparison pages, 18 templates, 5 calculators, 32 testimonial pages. No price page | None | #3 labour management (home page); #3 and #10 on its comparison search | Two feature pages carry the same title, so the title does no work. Feature pages share 9.1% |
| 3 | **SiteSetu** (sitesetu.in and sitesetu.app; Indian site app) | .in, 79 URLs: features, 6 segment pages (`/for/`), 5 comparison pages, 10 city pages, 3 case studies, 36 posts. .app, 2,384 URLs: 9 module pages, 6 role pages, 5 comparison pages, 9 BOQ type pages, 25 BOQ city pages, 1,988 RERA project pages, 138 lessons, 109 posts | 10 city pages of about 350 words; Ahmedabad and Chennai share 14.6% | Eight results: #2 "ra bill software" (module page); #6 for its own top 10; #9 Kerala (a post); five places on the two comparison searches | Two domains for one product. It ranks itself first in its own "Top 10". Star-rating markup about itself (4.8 from 312). A case study page prints "[hero photo placeholder]" where the customer's photo should be. City pages carry business markup for a city with no street address |
| 4 | **Onsite** (onsiteteams.com; Indian site app, sells in the UAE) | 322 URLs: 23 module pages (`/products/`), 87 help pages, 26 customer pages, 10 comparison pages, 9 calculators, about 160 posts | None | Seven results: #5, #3, #2 and #2 on UAE searches (its "Top 5 construction ERP in UAE" list, where it places itself fourth); #1 on its comparison search; #2 labour management (module page) | Home page title says "#1 ERP in India, UAE"; a list that includes its own product |
| 5 | **FirstBit** (firstbit.ae; UAE construction ERP vendor) | 398 URLs: 12 feature pages, 9 role pages, a price page, and a blog of 371 (143 guides, 116 news, 56 glossary entries, 20 case studies, 27 author pages) | None. Places appear only in guides | Six results: #6 Dubai, #2 UAE, #3 contracting (home page each time); #7 on the price search (its price page); #9 and #10 (guides). Brave: first for Dubai | **Its price page prints no price** ("Get a custom quote"). Its own "9 best ERP" guide. "Trusted by 120+" not verified. Feature pages share 12.7% |
| 6 | **Inniti** (innitisoftware.com; Indian construction ERP vendor) | 289 URLs: **124 place pages** (55 "best construction ERP software in" a city, 20 "construction ERP solution in", 49 "ERP software company in"), a price page, 1 case study, 11 knowledge pages | Chennai and Mumbai share **94.7%**; Cochin and Kozhikode 82.7% | #1 "construction erp software kochi" (Brave: second); #10 India | 43% of the site is city pages. "Best" in every city H1. Star-rating markup about itself (4.7 from 200) on city pages |
| 7 | **XR Softwares** (xrsoftwares.com; city pages across Kerala and Tamil Nadu) | 2,085 URLs: about 35 to 59 products, each times 35 to 51 cities (construction ERP alone has 51 city pages) | Kochi and Kozhikode share **88.8%** for one product; two products in one city share 5.4% to 5.9%, so the product text is written and the city text is not | #3 Kochi (Brave: first); its vet Kochi page #2 for "vet clinic software kerala" | The product-by-city grid. H1 "Best Construction ERP Software in Kochi". Star-rating markup about itself (4.9 from 74) |
| 8 | **Midas** (midassys.com; sells web, branding and construction software, with Kochi and Kerala service pages) | 176 URLs: 65 service pages (6 with Kerala or Kochi in the address), 7 products, 41 portfolio items, 6 Gulf country pages for construction software | Qatar and Kuwait share 64.3%; Gulf and Kerala pages 33.7% to 36.1% | #1 Kerala, #5 Kochi, #10 Qatar, #7 Kuwait (Brave: fourth for Kochi) | Country folders with one page each. Star-rating markup about itself (4.8 from 71). "Best" and "leading" in the body |
| 9 | **CloudHouse** (cloudhousetechnologies.com; custom ERP builder, Infopark Thrissur) | 1,172 URLs: 1,038 posts, 118 service pages of which **about 72 name a city or country** (ERP development company in 19 cities and countries from Atlanta to Tokyo), 4 products | Kerala and UAE share 16.1%, Kerala and Chennai 30.2% (rewritten: AED prices, VAT, free zones). Atlanta and Austin share 58.3% | **Google, 9 Oct: second for "custom erp development kerala" and "erp development company in kerala"** (the repo's Cowork read). DuckDuckGo: #2 custom ERP Kerala, #10 Kerala construction, #7 Kochi | 72 city pages from one office. A Chennai page with business markup naming Chennai beside the Thrissur address. "80+ ERP projects" and its testimonials not verified |
| 10 | **Sphyx** (sphyx.in; an Indian marketing and custom CRM and ERP firm, the seller most like us) | 212 URLs: **38 "ERP for" an industry and 32 "CRM for"**, 18 industry pages, 18 service pages, 62 case studies listed by sector (I did not check whether clients are named), 15 articles | No place pages | #4 "custom construction erp development" | The industry grid: about 620 words a page, and the construction and dental ERP pages share **61.7%**. No screens and no proof on the page. "Starting from ₹50,000" and "go live in days to a few weeks" on every one |
| 11 | **Appinventiv** (appinventiv.com; large Indian custom builder) | 2,704 URLs: 2,259 posts, about 66 industry and service pages, 63 portfolio pages, country folders (`/ae/` 16, `/sa/` 3, `/en-uk/` 6, `/ca/` 2, `/en-au/` 20) and 4 US city pages | Dubai and Saudi pages share 12.9%, Dubai and Chicago 15.5%; 2,800 to 5,900 words each | **#1 "construction software development company"** on DuckDuckGo and Brave; #6 "custom software development company dubai" | "#1" and "award-winning" claims. Star-rating markup about itself on the Saudi page (4.0 from 747). Its construction and healthcare pages share 12.1%, so the industry pages are written one by one |
| 12 | **Dentobees** (dentobees.com; dental clinic software; HiLITE Business Park, Kozhikode, per the dental research) | 64 URLs: home, an India page, features, a price page with prices, case studies, FAQ, 2 feature landing pages, 48 posts | None | Not in this run's DuckDuckGo searches; fifth on Brave for "dental software kerala". The dental research saw it 10 times in 37 searches and first for "dental software calicut" | Little: no rating markup, prices printed. Most of its 48 posts repeat a few themes |
| 13 | **Dentsoftware** (dentsoftware.com; Indian dental software, sells abroad) | 123 URLs: 7 country pages (Kuwait, Qatar, Oman, Saudi Arabia, Nigeria, Kenya twice), a NABIDH page, about 100 posts | Kuwait and Qatar share 15.3% (written one by one), but only 610 to 680 words each | Brave: third for "dental software kerala" (home page) and "dental software dubai" (NABIDH page). The dental research saw it first for Qatar, Kuwait and Oman | "Best ... 2026" in country titles. "Trusted by 500+" not verified |
| 14 | **Vetmonk** (vetmonk.com; Indian vet clinic software) | **18 URLs**: home, about, 12 posts | No place pages. **One regional post** of 2,037 words, "Veterinary Software for Tamil Nadu & Kerala", with a section each for Chennai, Coimbatore, Madurai, Kochi, Trivandrum, Kozhikode and Pondicherry | **#1 "vet clinic software kerala"** (the post) and #6 (home page) | Star-rating markup (4.9 from 50) on a blog post |

### 4.2 Also measured

| Seller | What was measured | Result |
|---|---|---|
| Focus Softnet (focussoftnet.com) | Qatar and Kuwait construction ERP pages | **96.3%** shared, 730 words; seen #1 Kuwait, #5 and #7 Qatar |
| In4Velocity (in4velocity.com) | Qatar and Kuwait pages | **97.6%** shared; seen #9 Qatar, #5 Kuwait |
| Tactive (tactivesoft.com) | Qatar and Kuwait pages | 88.3% shared; seen #4 Qatar, #2 Kuwait, #7 Saudi Arabia; Brave: first for Qatar |
| Archdesk (archdesk.com) | UAE and Saudi ERP pages | 83.5% shared; seen #7 UAE, #1 Saudi Arabia |
| Axolon (axolonerp.com) | Qatar and Kuwait pages | 77.2% shared, 206 words each; seen #1 Qatar, #3 Kuwait |
| Sendan (sendantech.com; Saudi Odoo implementer) | City by ERP brand pages (at least 7 places by 9 brands) and city by service pages (5 by 5) | Riyadh and Jeddah share 77.7% and 84.1%; two industry pages share 82.1%. Claims "Fully Compliant ZATCA Phase 2". Not seen in this run's searches |
| Tolga Ege (tolgaege.com; the same page pattern also shows on creativecode.com.tr) | City by industry pages | Dubai and Saudi vet pages share 57.7%, about 410 words; seen #1 for "veterinary software dubai" and "veterinary software saudi arabia" |
| Codingclave (codingclave.com) | 7,430 URLs, 6,429 of them a place or "for" pattern | Kerala and Tamil Nadu pages share 44.9%; H1 "Best Software Development Company in Kerala"; address in markup is Lucknow. Not seen in this run's searches |
| Cybrosys (cybrosys.com; Odoo partner, Calicut) | 13,694 URLs: 5,819 posts, 3,994 Odoo book pages, 1,815 slide pages, 959 videos, 26 industry pages, 11 comparison pages, 4 country partner pages | Industry pages share 21.5%, USA and Canada partner pages 22.6%. Most of its pages are how-to material (posts, book pages, slides, videos); it lists only 4 country pages. Not seen in this run's searches (it sells Odoo, not these products) |
| VETport (vetport.com) | 152 URLs: features, a price page, 3 segment pages (general clinic, equine, enterprise), 5 "alternative" pages, guides | No place pages. Star-rating markup about itself (4.6 from 40). Not seen in this run's searches |
| Sellers' own lists | Who is first in the seller's own "best" list | NYGGS first in its own top 10; SiteSetu first in its own; Adrine first ("Best Overall") in its own dental list. All three were in a top 10 on DuckDuckGo |

### 4.3 What the page sets have in common

| Page type | Who has it (of the 14) | Does it show in results? |
|---|---|---|
| Product page | All | Yes: 32% of results on product head terms |
| Features hub and feature or module pages | NWAY 12, Powerplay 6 and 14, SiteSetu 9, Onsite 23, FirstBit 12, Dentobees 1 hub | **Yes for module searches** (9 of 10 and 5 of 10). They share 0% to 12.7% of their text |
| Price page | FirstBit (no figure), Inniti, Dentobees (figures), VETport | Some: 20% of price results are price or cost pages or posts; directories hold 45% |
| Industry or segment pages | NWAY 9, SiteSetu 6 and 6, FirstBit 9 role pages, Sphyx 70, Appinventiv about 66, VETport 3 | **Yes for custom-build searches** (78%). Written ones share 12%; template ones 62% to 82% |
| "Why us" | **Nobody has it as a main page.** It is an H2 on product, industry and place pages (19 of the pages I read). Six sellers have "why choose us" blog posts: Onsite 3, VETport 2, NWAY, Vetmonk, Dentobees and Koko 1 each | **No.** None appeared in 580 result places |
| Comparison and alternative pages | Powerplay 4, SiteSetu 10, Onsite 10, VETport 5, Cybrosys 11 | Yes: 45% of results on comparison searches |
| City or country pages | Inniti 124, XR Softwares about 2,000, Midas 6, CloudHouse 72, SiteSetu 35, Appinventiv about 50, Dentsoftware 7. None at NWAY, Powerplay, Onsite, FirstBit, Sphyx, Dentobees, Vetmonk | Yes on Bing and Brave: 36% to 40% of results on place searches. Google: not read |
| Case studies and customers | Onsite 26, FirstBit 20, Powerplay 32 testimonials, Appinventiv 63, Sphyx 62, SiteSetu 3 | Not tested (nobody searches for them; they support the other pages) |
| Guides | All; from 12 posts (Vetmonk) to 2,259 (Appinventiv) | Yes for decision, price and place-rule searches |
| Tools, templates, calculators | Powerplay 23, Onsite 9, SiteSetu's BOQ pages | Not tested in this run |

---

## 5. Shared text, measured

Share of the smaller page's 8-word sequences found on its sibling (11 Oct 2026, 19:40 IST; our lint's limit is 20%).

| Set | Pages | Shared | Words |
|---|---|---|---|
| **Place pages built from a template** | In4Velocity, Qatar and Kuwait | 97.6% | 1,886 and 1,851 |
| | Focus Softnet, Qatar and Kuwait | 96.3% | 732 and 729 |
| | Inniti, Chennai and Mumbai | 94.7% | 862 and 862 |
| | XR Softwares, Kochi and Kozhikode | 88.8% | 1,421 and 1,421 |
| | Tactive, Qatar and Kuwait | 88.3% | 1,791 and 1,791 |
| | Sendan, Riyadh and Jeddah (two sets) | 84.1% and 77.7% | 749 to 993 |
| | Archdesk, UAE and Saudi Arabia | 83.5% | 1,732 and 1,750 |
| | Inniti, Cochin and Kozhikode | 82.7% | 1,344 and 1,314 |
| | Axolon, Qatar and Kuwait | 77.2% | 206 and 206 |
| | Midas, Qatar and Kuwait | 64.3% | 1,711 and 1,606 |
| | CloudHouse, Atlanta and Austin | 58.3% | 2,551 and 2,518 |
| | Tolga Ege, Dubai and Saudi Arabia | 57.7% | 409 and 420 |
| | Codingclave, Kerala and Tamil Nadu | 44.9% | 1,629 and 1,682 |
| **Place pages rewritten for the place** | Midas, Gulf pages against its Kerala page | 33.7% and 36.1% | about 1,700 |
| | CloudHouse, Kerala and Chennai | 30.2% | 1,943 and 2,112 |
| | CloudHouse, Kerala and UAE | 16.1% | 1,943 and 2,269 |
| | Appinventiv, Dubai, Saudi Arabia, Chicago | 12.9% to 15.5% | 2,789 to 5,859 |
| | Dentsoftware, Kuwait and Qatar | 15.3% | 680 and 610 |
| | SiteSetu, Ahmedabad and Chennai | 14.6% | 378 and 349 |
| **Industry pages** | Sendan, construction and healthcare | 82.1% | 1,426 and 1,469 |
| | Sphyx, ERP for construction and ERP for dental | 61.7% | 626 and 618 |
| | Sphyx, an ERP page and a CRM page | 26.4% and 27.7% | about 650 |
| | Cybrosys, manufacturing and education | 21.5% | 992 and 1,357 |
| | Appinventiv, construction and healthcare | 12.1% | 3,360 and 5,732 |
| **Feature or module pages** | FirstBit, accounting and CRM | 12.7% | 1,562 and 1,403 |
| | Powerplay, materials and labour payroll | 9.1% | 1,676 and 1,253 |
| | SiteSetu, CRM and inventory | 0.0% | 715 and 926 |
| **One product in two industries, same city** | XR Softwares, construction and vet pages for Kochi | 5.4% to 5.9% | 1,421 and 943 |

**What the table shows.** Sellers write their feature pages one by one (0% to 13%) because each module really is different. They copy their place pages (58% to 98%) because a place changes nothing about the product. The few who write place pages one by one do it with 2,000 to 5,900 words: CloudHouse's country pages carry local prices, taxes and payroll rules, and Appinventiv's stand on 63 portfolio pages.

---

## 6. Conclusions

### 6.1 Page types that earn rankings honestly

| # | Page type | The search it wins | Evidence |
|---|---|---|---|
| 1 | **One deep product page per product**, worded for the custom build as well as the product | "custom [industry] software", "[industry] software development company", then the product phrase over time | 39 of 50 results on custom-build searches are builders' industry pages; none of 10 on the construction head term is a builder |
| 2 | **Module pages** for modules people search as products | "ra bill software", "construction labour management software", "dental billing software" | 9 of 10 and 5 of 10 results are module pages; vendors' module pages share 0% to 13% |
| 3 | **Segment pages** where one product serves businesses that search differently | "pet grooming software", "pet boarding software", "veterinary practice management software" | Three searches, three result pages, one shared URL in all. SiteSetu, FirstBit, Powerplay and VETport all split by segment or role |
| 4 | **A cost guide** with dated, sourced prices | "[product] price", "[product] cost in india" | Price searches are 45% directories and lists and 20% price pages; the seller's price page that shows (FirstBit's) prints no price, so a page with real numbers has more to offer |
| 5 | **A decision guide** (custom or ready-made; ERP or site app) | "custom erp vs ready made erp" | 10 of 10 results are guides |
| 6 | **A features checklist** | "[product] features", "[product] features checklist" | 8 of 10 results are guides; one is a seller's full feature list |
| 7 | **Country and state guides as posts**, each with rules only that place has | "[product] kerala", "[product] saudi arabia" | Vetmonk's regional post is first for "vet clinic software kerala" from an 18-page site; Teemup's Saudi buyer's guide is sixth for Saudi Arabia; qcotrack's Kuwait post is first for "school bus tracking software kuwait" |
| 8 | **Comparison pages** | "[vendor] alternative", "[a] vs [b]" | 45% of comparison results. **Not for us yet:** Google asks for first-hand evidence and we have used none of these tools as a customer, and no customer has used ours |
| 9 | **Case studies** | They support every page above | Onsite 26, FirstBit 20. **Not for us yet:** no customer |

### 6.2 The minimum unique substance each needs

These follow our own lints where one exists (20% shared text; 5 facts no sibling has; 700 words not on the parent).

| Page type | It must carry, at least |
|---|---|
| Product page | The full scope with what is core and what is an add-on; 8 or more sample screens, each labelled sample data; the price from `prices.ts` in rupees and each Gulf currency; the line that no customer runs it yet, near the top; the timeline; the country table; a "Why this, and when it is not for you" section that names the buyer a monthly plan suits better; a "Why Marketlube builds this" section whose proof is our own builds, labelled as ours; the tour film. No rating, review, product or software markup |
| Module page | A search that is its own (Google's page 1 shares 2 URLs or fewer with the parent's); 2 or more screens of that module that the parent shows only as thumbnails; one worked example with sample numbers (an RA bill with retention, a recall rule, a kennel day); 5 or more sourced facts no sibling has (formats, rules, rates); what is core and what is an add-on in this module; 700 or more words not on the parent; at most 20% shared with any sibling; a link up to the product page and across to two siblings; the same "no customer yet" line |
| Segment page | The same search test; that business's day from open to close; 3 or more of its own screens; 5 or more of its own rules or facts (the Pet Shop Rules 2018 for a pet shop, the vaccine schedule for a clinic); what that business would switch on and what it would not pay for; who it is not for; the price for that scope |
| Cost guide | 8 or more public vendor prices, each with source and date; our price from `prices.ts`; a 3 or 5 year model at three sizes; the running costs nobody lists (message fees, hosting, call minutes); when the cheaper option is the right buy |
| Decision guide | The cost model; what you own under each option; how you leave each option; a plain "choose the monthly plan if" list |
| Features checklist | Every area, as a list a buyer can take to any vendor; questions to ask; a download; our product only in a box at the end |
| Country or state guide (a post) | 5 or more sourced rules that only that place has, each standing at a primary or secondary source on publish day; the local currency price; "not legal or tax advice" and a checked-on date; the place's question answered in full without a click; at most 20% shared with any sibling; never titled "[product] company in [place]" |
| Place page (only under choice C) | Everything a country guide needs, plus: screens in that country's currency and language; the country pack's scope and price; the hosting answer for that country; a named reviewer of the rules; and a reason a buyer there would not be better served by the main page. If a draft cannot fill these, the place does not get a page |

### 6.3 Patterns to avoid, each with a measured example

1. **The product-by-city grid.** XR Softwares: about 2,000 pages, 88.8% shared between two cities. Inniti: 124 city pages, 94.7% shared. This is Google's own doorway example.
2. **The country template.** In4Velocity 97.6%, Focus Softnet 96.3%, Tactive 88.3%, Archdesk 83.5%.
3. **The industry grid with the noun swapped.** Sphyx: 70 "ERP for" and "CRM for" pages of about 620 words, 61.7% shared. Sendan: 82.1%.
4. **City pages from one office for the whole world.** CloudHouse: ERP development "in" Atlanta, Austin, Boston and Tokyo, 19 places in all; the two US ones I read share 58.3%.
5. **Lists that rank the publisher first.** NYGGS, SiteSetu and Adrine each place themselves first. This is the pattern in Lily Ray's seven falling sites.
6. **"Best" or "#1" in a title or H1 with nothing behind it.** Inniti's 55 "best construction ERP software in" pages; the H1 of each XR Softwares city page I read; Onsite's home page title; Axolon's and Dentsoftware's country titles.
7. **Star-rating markup about yourself.** XR Softwares 4.9 from 74, Inniti 4.7 from 200, Midas 4.8 from 71, SiteSetu 4.8 from 312, Vetmonk 4.9 from 50 on a blog post. Google's rule makes ratings a business controls about itself "ineligible for star review feature" on business and organisation markup, and bans reviews "that aren't based on a genuine experience". I could not check where any of these ratings come from.
8. **Customer counts and case studies nobody can check.** "Trusted by 500+"; a case study with a photo placeholder.
9. **Compliance words as claims.** "Fully Compliant ZATCA Phase 2" on every city page (Sendan).
10. **Business markup for a city with no address there.** SiteSetu's Chennai page; CloudHouse's Chennai page beside its Thrissur address.
11. **A price page with no price.** FirstBit.
12. **Two domains for one product.** SiteSetu's .in and .app.
13. **FAQ markup for a rich result.** Google stopped showing FAQ rich results on 7 May 2026, so the FAQ markup on these pages buys nothing there now.

---

## 7. The tension: our rules against the founder's ask

### 7.1 What already fits the rules (no decision needed)

- **Why the product is the right choice:** a section on the product page, and a decision guide. Our rule bans "best", "top" and "#1" in titles and H1s only (PRACTICES §2.5; `scripts/seo-lint.mjs`). "Why Odanta", "Who it suits, and who it does not" and "Why Marketlube builds this" are all allowed today.
- **Why Marketlube for a custom build:** the product page already answers the custom search (Odanta's kicker and meta carry "custom dental clinic software", plan §5.2), and `/services/erp-development` is the partner page. Evidence supports going further inside the same URLs: where Google's page 1 for the product head holds vendors and lists and the custom phrase holds builders, the title should lead with the custom phrase (the Odanta plan's fallback rule, §5.2; the same test fits the other three).
- **Prices:** the page's price table, `/pricing`, and a cost guide per product.
- **Per product:** the four pages.
- **Per country:** the country table and the guides (Odanta C11; construction CN2 to CN4, CN6, CN10; pets P1 and P2).

### 7.2 What needs a rule changed

| Page type | Rule in the way | The change | Why the evidence supports it | Risk |
|---|---|---|---|---|
| **Module pages** under a product (`/proposals/<product>/<module>`) | Odanta plan §7.7 ("Never: ... feature sub-pages of the proposal"; "wording variants as pages"); construction `seo.md` §7 (the same, naming "ra bill software" and "boq software"); KEYWORDS §3 ("a proposal never gets a page per place or per wording") | "A module gets a page when it passes the gate in 7.3." A module is not a wording variant when its result page is a different page | "ra bill software": 9 of 10 results are module pages, and none is a guide about RA bills. A post would miss the search | Low. A hub with children is Google's "clearly defined, browseable hierarchy", the opposite of a doorway. The risk is thin children, which the gate stops |
| **Segment pages** under a product (`/proposals/<product>/for-<business>`) | IT plan §2b.3 ("Never as pages: ... industry-by-product pages"); KEYWORDS §3 | "Only under a product we have designed, and only where the businesses search differently." Never for an industry where we have no design | Tailora is one system for four businesses. The three searches I read (clinic, grooming, boarding) share one URL in all; the pet shop search was not read. One page cannot own four head phrases (PRACTICES §1.1: one intent, one URL) | Low to medium. Four near-copies would be Sphyx's mistake; the gate asks for each segment's own screens, rules and scope |
| Both | PRACTICES §2.3 (a new page needs 3 real proof points) | One line: "A child page of a proposal is part of that proposal. It needs no client proof, carries the same 'no customer yet' line, and counts toward no gate." | Otherwise no child can ever pass, since no product has a customer | None for honesty: nothing is claimed |
| Both | PRACTICES §4 and IT plan §2b.4 (new money pages wait for 80% of URLs indexed) | **No change.** Child pages are money pages. The founder may waive the line for one test pair, as D67 did for push 25 | We are at about 30% indexed; Bing has one of our pages | Medium if waived for many pages at once |
| **"Best" in a title or H1** | PRACTICES §2.5; the lint; Odanta plan §5.2 and §7.8 | Not recommended | The pages that win "best" searches are lists and directories (37% plus 8% of head-term results), not a seller's product page with "best" added | Medium on Google; high against our own rule 3 (nothing invented), since no customer has used any product |
| **A page per city** | PRACTICES §1.2, §2.2 (at most 12 city or market pages on `.in`), §2.4, §12; KEYWORDS §0 rule 4 and §3; Odanta C11; construction `seo.md` §5.10 | Not recommended | See 7.4 | High |
| **A page per country on marketlube.in** | The same rules | Not recommended on `.in`. On marketlube.ae, one UAE edition per product once that site opens (IT plan §2b.3: December 2026 at the earliest) | 0 of 170 Gulf results are on `.in`; Google ties `.in` to India | Medium on `.in` |
| Invented clients, results, ratings | PRACTICES §1.3, §5.4, §12 | **Never changes** | Every risky pattern in 6.3 that could hurt a real buyer sits here | n/a |

### 7.3 The gate for a child page (module or segment)

All must be true before one is built:

1. **Its own search.** Google's page 1 for the child's phrase shares 2 URLs or fewer with the parent's (the test D58 already uses), read by Cowork from Kozhikode and dated.
2. **Sellers' pages hold it.** 5 or more of the 10 results are a seller's module or segment page, not lists.
3. **Demand.** Keyword Planner shows the phrase at 100 to 1K a month in India, or 10 to 100 with a named buyer. (The pet phrases have no volume data yet.)
4. **The parent is working.** The product page is indexed and has 28 days of Search Console data.
5. **The substance in 6.2**, checked by the lint.
6. **The pace rule has room** that week (2 to 4 new URLs a week for the whole site while under 70% indexed).
7. **A cap:** at most 2 children per product until one child has earned 20 impressions in 28 days.
8. **Never a CRM module page:** CRM product searches belong to xale.in (KEYWORDS §0 rule 7).

Likely first candidates, to be tested and not promised: Lintora "RA bill software"; Tailora "pet grooming software" and "pet boarding software"; Odanta "dental lab management software" or "dental billing software" (the Odanta plan already lists both as posts on evidence, DN13 and DN15).

### 7.4 Why a page per city is the wrong bet, even setting the rules aside

1. **It is the example Google names**, and the sets that show today are the copied ones (58% to 98% shared). We would be copying the pattern that the policy describes.
2. **We have nothing a city page could say.** No client in any city. Kerala's rules are state-wide (the dental stage's finding, DS3). Our own geo gate asks for three local projects with a verified location.
3. **Where these pages do show, we do not.** Bing has one marketlube.in page. No `.in` site is in 170 Gulf results.
4. **Indexing is our limit.** About 30% of our URLs are indexed and 74 sat "Discovered, currently not indexed" on 4 Oct (IT plan §2b.1). Four products times twelve places is 48 more URLs asking for the same slots, each weaker than the pages already waiting.
5. **The downside reaches the whole domain.** A spam demotion or manual action would land on every page of marketlube.in, the service and city pages we already have included. Google ran four spam updates in 2026 so far.
6. **The upside is small.** Planner put construction place phrases at 10 to 100 a month in Kerala and the Gulf, and "erp for construction company in dubai" had no data (construction `seo.md`, S1). Bing is about 2% of searches in India and 4% in the UAE (StatCounter, September 2026, as quoted in the IT plan §3; not re-read here).

### 7.5 The three choices

| | **A. Hold the line** | **B. Deep, not wide (recommended)** | **C. The full grid** |
|---|---|---|---|
| What gets built | The four product pages and the guides already planned (10 dental, 10 construction, 4 pet) | A, plus: the five sections on every product page (why this, features hub, why Marketlube, price, countries); a block on `/services/erp-development` linking the four; a features checklist and a decision guide per product where missing; child pages that pass the gate, about 6 to 10 across the four products in the first three months | Product pages by city and country (4 products by about 12 places, 48 pages), industry pages, "best" in titles |
| New URLs beyond today's plans | 0 | 6 to 10 at first, more only on evidence | 48 or more |
| Rules changed | None | Three narrow ones (7.2: module pages, segment pages, the proof line for children) | Six or more, including the doorway and geo gates and the 12-page cap |
| Gives the founder | Why, features, partner, price and country, but all inside one page and posts | Ranking pages for features and industries, plus everything in A | The page count he pictured |
| Risk | None | Low | High: Google's named doorway and scaled-content examples on a site that is 30% indexed |
| Likely result | Slowest reach on module and segment searches | The searches a builder can win, in the order evidence opens them | Some Bing and Brave places once indexed; on Google, unknown at best and a demotion at worst |

**If the founder still wants place pages, the least risky form of C** is not a grid: one country (never a city) for one product, on the domain that country trusts (marketlube.ae for the UAE), written to the place-page row of 6.2, as a single test. Read 28 days of Search Console data before any second. Stop and remove it if it is not indexed in 28 days or shares more than 20% with the main page.

---

## 8. What I could not verify, and checks to run

**Could not verify.**

- **Google's order for every product and Gulf search in this file.** Three attempts were refused. Whether Google indexes or shows the copied place pages is unknown.
- **Search volumes.** None were measured here; the figures quoted are from the construction and IT stages.
- **Bing's own webmaster guidelines.** The page needs JavaScript and could not be read.
- **Two Search Engine Land articles** on self-ranked lists (HTTP 403) and **Kevin Indig's study** (paywall).
- **Every seller's claim** about customers, projects, ratings, certificates and case studies.
- **constructionplacements.com's list**, first for the head term (HTTP 403).
- **Whether a sitemap is complete.** Biddaro's city pages, seen in results, are not in its sitemap.
- **StatCounter's shares**, quoted from the IT plan.
- **How much of each shared-text figure is boilerplate** inside the main area.

**Google checks for Cowork (12 searches, signed out or "not personalised", from Kozhikode; for the Gulf ones, Ad Preview set to Dubai, Doha and Kuwait City).** Record the top 10 with the page type, and for each place page seen, open its sibling and note whether both are indexed (`site:` plus the address).

1. construction erp software
2. custom construction erp development
3. construction erp software kochi
4. construction erp software dubai
5. construction erp software qatar
6. ra bill software
7. dental software kerala
8. custom dental software
9. veterinary practice management software india
10. pet grooming software india
11. vet clinic software kerala
12. school bus tracking software kuwait

What the read decides: if Google's page 1 for searches 3, 4, 5 and 7 holds copied place pages from outside sellers, the place search is winnable by a guide with real facts (choice B's guides), and the case against our own place pages still rests on policy and indexing. If it holds none, the question is closed. Searches 1 and 2, and 9 and 10, apply gate test 1.

---

## 9. Sources (all read 11 Oct 2026 unless marked)

**Google.** Spam policies for Google web search, developers.google.com/search/docs/essentials/spam-policies (updated 28 Aug 2026) · Creating helpful, reliable, people-first content, /search/docs/fundamentals/creating-helpful-content (5 Oct 2026) · Google Search's reviews system and your website, /search/docs/appearance/reviews-system (10 Dec 2025) · Write high quality reviews, /search/docs/specialty/ecommerce/write-high-quality-reviews (10 Dec 2025) · Review snippet structured data, /search/docs/appearance/structured-data/review-snippet (8 Sep 2026) · A guide to Google Search ranking systems, /search/docs/appearance/ranking-systems-guide (10 Dec 2025) · Guidance on using generative AI content, /search/docs/fundamentals/using-gen-ai-content (1 Oct 2026) · What is canonicalization, /search/docs/crawling-indexing/canonicalization (20 Aug 2026) · Managing multi-regional and multilingual sites, /search/docs/specialty/international/managing-multi-regional-sites (10 Dec 2025) · Localized versions of your pages, /search/docs/specialty/international/localized-versions (21 Sep 2026) · Optimize your crawl budget, developers.google.com/crawling/docs/crawl-budget (22 Jul 2026) · SEO Starter Guide, /search/docs/fundamentals/seo-starter-guide (10 Dec 2025) · Latest documentation updates, /search/updates · An update on doorway pages, /search/blog/2015/03/an-update-on-doorway-pages (16 Mar 2015) · What web creators should know about our March 2024 core update and new spam policies, /search/blog/2024/03/core-update-spam-policies (5 Mar 2024) · Google Search Status Dashboard, status.search.google.com/summary.

**Analysis, not Google.** Lily Ray, "Is Google Finally Cracking Down on Self-Promotional Listicles?", lilyraynyc.substack.com/p/is-google-finally-cracking-down-on (3 Feb 2026) · Kevin Indig, "Has Google demoted listicles?", growth-memo.com (24 Aug 2026; title and date only).

**Search results.** DuckDuckGo html (regions in-en and xa-en), Bing (cc=IN) and Brave Search (country in and ae), 19:20 to 19:47 IST; raw pages in `raw/serp/`, lists in `raw/serp/_batch-in.txt`, `_batch-gulf.txt`, `_batch-modules.txt`, `_batch-brave.txt`, type counts in `_types.txt`.

**Sellers.** Sitemaps and pages of nwayerp.com, getpowerplay.in, sitesetu.in, sitesetu.app, onsiteteams.com, firstbit.ae, innitisoftware.com, xrsoftwares.com, midassys.com, cloudhousetechnologies.com, sphyx.in, appinventiv.com, dentobees.com, dentsoftware.com, vetmonk.com, focussoftnet.com, in4velocity.com, tactivesoft.com, archdesk.com, axolonerp.com, sendantech.com, tolgaege.com, codingclave.com, cybrosys.com, vetport.com, plus single pages of kanix.com, tallysolutions.com, catalisterp.com, koko.vet, nyggs.com, adrine.in, constructionestimatorindia.com, teemup.app, vetflow.que.sa, devzish.com, groovyweb.co; raw pages in `raw/sites/`, URL lists in `raw/sitemaps/`, the fetch log in each folder's `_fetch-log.tsv`, shared-text output in `raw/overlap-1.txt`.

**Repo (read only).** `docs/SEO-PRACTICES.md`, `docs/SEO-KEYWORDS.md`, `docs/research/it-services-2026-10-09/plan.md` (§2b, §3) and its `google-serp-2026-10-09/` folder (Cowork's Google read, 9 Oct 2026), `docs/research/dental-2026-10-11/plan.md` (§5.1, §5.2, §7, §11 C11) and `seo.md`, and in the lintora worktree `docs/research/construction-2026-10-11/seo.md` and `plan.md`, `docs/research/pets-2026-10-11/seo.md` and `plan.md`.

**Tools written for this file** (in `tools/`): `fetch.py` (polite fetch), `serp.py` and `brave.py` (result readers), `sitemap.py`, `pathstats.py`, `classify.py`, `totext.py`, `pageinfo.py` (page facts and shared text), `serptypes.py` (result page types).
