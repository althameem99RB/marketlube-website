# Marketlube: SEO content architecture for the redesign (v2)

Prepared 28 Sep 2026. I read `docs/SEO-STRATEGY.md`, `docs/ROUTES.md`, `docs/CLIENTS-MOCK-DATA.md`, `src/content/services.ts`, `src/content/types.ts` and `src/content/site.ts`. I also checked the live marketlube.in, pulled competitor sitemaps (harisand.co, quadcubes.com) and ran about 30 Google searches. No repo files were modified.

**Caveat:** I had no keyword-volume tool. Priorities come from what the search results show: who has built dedicated pages for a term, and which kinds of page rank. Check the choices against Google Keyword Planner and Search Console data after launch.

---

## 0. Key decisions (what changes from the current docs)

| # | Decision | Why |
|---|---|---|
| 1 | **The homepage targets "digital marketing agency Calicut / Kozhikode". Drop `/digital-marketing-agency-calicut`. Google Business Profile (GBP) links to `/`.** | For "digital marketing agency Calicut", 5 of 9 results were agency **homepages** (Quadcubes, Do Studio, LoudIMC, Domaindotin, Jiobix). Only 1 was an inner page (Mentegoz). The rest were directories. A separate Calicut page would compete with the homepage for the same query. |
| 2 | **Services go from 6 to 10 (plus 1 optional), in 3 groups: Grow, Brand, Build.** `lead-management-software` becomes `crm-development`. | People search "CRM". Competitors rank with "custom CRM development Kerala" pages (SpiderWorks, Tekhive, Trackbox, Cloudhouse). |
| 3 | **Industry pages move from Phase 5 to launch.** 12 are defined; 8 ship at launch, each with at least 3 portfolio projects. | Specialist agencies rank with dedicated vertical pages for healthcare (Medtarg, Qaushik, D Plus), real estate (Dinero, BrandYodha, Digital Ferry), education (Graffiti9), hotels (Ormeon, HotelBuz) and jewellery (Devout Growth, Xparro). That is evidence people search by industry. |
| 4 | **Location pages are tiered.** At launch: Kerala, Dubai/UAE and a GCC hub. Wave 2: Kochi, Riyadh and Qatar, each only once there is local proof. | Google filters out thin geo pages as doorway pages. There is no Gulf office, so each page has to earn its place with local projects. |
| 5 | **Service-by-city pages (e.g. "SEO company Dubai") wait for Phase 2, capped at 6.** | Haris&Co now runs about 15 of these (`/ae/services/seo-company-in-dubai`, `…-in-sharjah`, `…-in-abudhabi`). Worth copying, but only with unique content on each page. |
| 6 | **Remove the self-ranking "best agencies in Calicut" listicle** (item 12 in the old blog plan). | Google's Dec 2025 to Jan 2026 changes hit self-promotional "best of" lists, with visibility drops of 30–50% for sites that ranked themselves first. The replacement is an honest "how to choose an agency" guide, plus getting listed on third-party lists. |
| 7 | **Keep FAQ content. The markup is optional.** | Google removed FAQ rich results on 7 May 2026. Q&A blocks still get cited by AI answer engines, and the FAQPage markup does no harm. |
| 8 | **Merge `/results` into `/work` and `/about` (301 redirect). Blog categories go from 4 to 7.** | Keeps the site compact. The categories now follow the new service groups, plus one "Playbooks" category for industry and market guides. |
| 9 | **Fix title lengths.** | 5 of the 6 current service titles go over 60 characters once the layout template adds " \| Marketlube" (62, 62, 63, 61 and 66 characters). Every title in this report has been measured. |
| 10 | **Portfolio launch gate (see §4.7).** Fictional projects are fine on localhost and staging, but production must not index invented clients or invented metrics. | Publishing made-up results as real work misleads buyers and damages trust in the brand. Real projects need client approval. |

Findings from the live site: marketlube.in is a client-rendered app with an empty `<div id="root">` and the title "Market Lube". `/sitemap.xml` and `/robots.txt` both return the app's HTML, so the site has no real sitemap or robots file today. It already loads Poppins, so switching the new build to Poppins keeps the brand consistent.

---

## 1. What the search results show

- **Calicut and Kozhikode:** both spellings bring up the same agencies, so one page (the homepage) should target both. Directories take the rest of page one: TechBehemoths, Sortlist, the IIDE and Captica lists, and Quora.
  - Getting listed on those directories is an off-page quick win: TechBehemoths, Sortlist, Clutch, GoodFirms, and outreach to IIDE and Captica.
- **Kochi** is crowded (SpiderWorks, Quadcubes, Dinero, Digicult, Story Sphere). A Kochi page only makes sense once there are real Kochi clients.
- **Keyword-in-URL pages work.** Quadcubes ranks with flat URLs like `/branding-agency-in-kerala/`, `/best-web-development-company-in-kerala/`, `/social-media-marketing-agency-in-kerala/`, `/digital-marketing-agency-in-kochi/` and `/seo-services-in-dubai/`. It has 61 blog posts and 30 project pages, and appears for the Calicut, Kozhikode, Kochi and Kerala-branding queries.
- **Dubai for Indian brands:** vigyapanwaale.in ranks with a page built for exactly this angle. Kerala agencies with Gulf reach include Bluepin, WebCastle, The Digital Factory and Haris&Co. Our Dubai page should target that angle.
- **CRM:** "CRM software for real estate Kerala" is dominated by software vendors (Salesforce, Zoho, Krayin) and directories (Techimply). An agency can't outrank vendors on product terms. It can win with a **custom CRM** service page plus comparison posts ("Zoho vs custom", "real estate CRM Kerala").
- **Price guides rank well** for commercial searches:
  - "digital marketing cost in Kerala": rajeshrnair, brandlabz, mindstory, webdesigncochin.
  - "website development cost in Kerala": oriben, bitwissend.
  - "branding cost India": 10+ competing guides.
- **GEO (AI-search optimisation)** is already claimed by Kerala competitors (Dinero, TGI, eWoke). It should be a section of the SEO service page plus a blog guide, not a separate service URL.
- **Seasonal:** Ramadan 2027 is expected to start around **8 Feb 2027** (depends on moon sighting). Brands plan 4–6 weeks ahead, so the Ramadan guide should go live by about 1 Dec 2026.

---

## 2. Sitemap and routes

### 2.1 Route tree (launch = ✅, wave 2 = ◻, backlog = …)

```
/                                         ✅ Home: targets "digital marketing agency Calicut/Kozhikode"
/about  /contact  /privacy-policy  /terms ✅
/careers                                  ◻ JobPosting only for real openings
/services                                 ✅ hub (3 groups)
  /services/performance-marketing         ✅ Grow
  /services/social-media-marketing        ✅ Grow
  /services/seo                           ✅ Grow (includes AI search / GEO)
  /services/branding                      ✅ Brand
  /services/packaging-design              ✅ Brand (packaging, labels, print)
  /services/video-production              ✅ Brand
  /services/web-development               ✅ Build
  /services/ecommerce-development         ✅ Build
  /services/ui-ux-design                  ✅ Build
  /services/crm-development               ✅ Build (was lead-management-software)
  /services/app-development               ◻ Build: ONLY if Marketlube really ships apps
/industries                               ✅ hub
  /industries/[slug]                      ✅ 8 at launch, ◻ 4 in wave 2 (§2.3)
/digital-marketing-agency-kerala          ✅
/digital-marketing-agency-dubai           ✅ (covers the UAE)
/digital-marketing-agency-gcc             ✅ hub: Oman, Bahrain, Kuwait, links to Qatar/KSA
/digital-marketing-agency-kochi           ◻ needs ≥3 Kochi projects
/digital-marketing-agency-riyadh          ◻ needs ≥3 KSA projects
/digital-marketing-agency-qatar           ◻ needs ≥3 Qatar projects
/work                                     ✅ portfolio index (filterable, canonical /work)
  /work/[slug]                            ✅ ~40 (case-study or showcase template)
/blog                                     ✅
  /blog/[slug]                            ✅ 20 at launch (flat URLs, no dates)
  /blog/category/[slug]                   ✅ 7
  /blog/page/[n]                          ✅
/sitemap.xml /robots.txt /llms.txt /opengraph-image  ✅
/admin                                    noindex (Payload CMS, later)
```

Launch indexable URLs: about 96 (9 core/legal + 10 services + 8 industries + 3 locations + ~40 work + 20 posts + 7 categories, rounded).

### 2.2 Services (10 + 1 optional)

Titles are shown without the suffix. The measured length includes " | Marketlube".

| Route | Primary keyword | Secondary keywords (cover these as H2 sections) | `<title>` (measured) | H1 (display pattern, §5.2) | Portfolio types shown |
|---|---|---|---|---|---|
| `/services/performance-marketing` | performance marketing agency Kerala | Google Ads agency Kerala · Meta ads agency · click-to-WhatsApp ads · performance marketing agency Dubai | Performance Marketing Agency in Kerala & UAE (57) | **Performance.** Marketing that pays for itself | Performance, E-com |
| `/services/social-media-marketing` | social media marketing agency Kerala | Instagram marketing company Calicut · social media agency Dubai · influencer marketing Kerala | Social Media Marketing Agency in Kerala (52) | **Social.** Social media marketing that turns followers into buyers | Social, Video |
| `/services/seo` | SEO company Kerala / Calicut | local SEO · Google Business Profile · generative engine optimization (GEO) · e-commerce SEO | SEO Company in Kerala for Google & AI Search (57) | **Found.** SEO for Google and AI answers | Websites (SEO-tagged) |
| `/services/branding` | branding agency Kerala | brand identity design · logo design company Calicut · rebranding | Branding Agency in Kerala for India & the Gulf (59) | **Brand.** Branding that makes you the obvious choice | Branding, Packaging |
| `/services/packaging-design` | packaging design company Kerala | label design · FMCG packaging India · bilingual (Arabic/English) packs for the GCC · print & catalogues | Packaging Design Company in Kerala (47) | **Shelf.** Packaging design that wins in Kerala and Gulf aisles | Packaging & Print |
| `/services/video-production` | video production company Calicut | ad film makers Kerala · reels production · product shoots | Video Production Company in Calicut, Kerala (56) | **Motion.** Video production that stops the scroll and sells | Video |
| `/services/web-development` | website development company Kerala | web design company Calicut · Next.js / WordPress websites · website redesign | Website Development Company in Kerala (50) | **Web.** Website development built for speed, search and sales | Websites, UI/UX |
| `/services/ecommerce-development` | ecommerce website development Kerala | Shopify development company Kerala · WooCommerce · selling to the GCC | E-commerce Website Development in Kerala (53) | **Store.** E-commerce website development built to sell | E-commerce |
| `/services/ui-ux-design` | UI UX design company Kerala | UX audit · app UI design · dashboard design | UI/UX Design Company in Kerala (43) | **Interface.** UI/UX design that makes complex feel simple | UI/UX, Apps |
| `/services/crm-development` | custom CRM development Kerala | lead management software · WhatsApp CRM · real estate CRM Kerala · CRM software Dubai | Custom CRM Development Company in Kerala (53) | **Pipeline.** Custom CRM and lead management that stops leads leaking | CRM & Software |
| `/services/app-development` ◻ | mobile app development company Calicut | custom software development Kerala · Flutter / React Native | Mobile App Development Company in Calicut (54) | **Apps.** Web and mobile apps built around how you run | Apps |

On `/services`, show the three groups: **Grow** (performance, social, SEO) · **Brand** (branding, packaging, video) · **Build** (web, e-commerce, UI/UX, CRM, apps). These groups also drive the header's services menu.

### 2.3 Industries (12 defined, 8 at launch)

| Route | Wave | Primary keyword | Secondary keywords | `<title>` (measured) | H1 | Core services linked |
|---|---|---|---|---|---|---|
| `/industries/real-estate` | ✅ | real estate digital marketing agency Kerala | real estate lead generation Dubai · builder marketing Kerala · real estate CRM | Real Estate Digital Marketing Agency in Kerala (59) | **Real estate.** Marketing that fills site visits in Kerala & Dubai | performance, crm, video, web |
| `/industries/healthcare` | ✅ | healthcare digital marketing agency Kerala | hospital marketing · dental clinic marketing · clinic marketing Qatar/UAE | Healthcare Digital Marketing Agency in Kerala (58) | **Healthcare.** Marketing that fills appointment books, ethically | seo, performance, web, crm |
| `/industries/education` | ✅ | education marketing agency Kerala | admission lead generation · IELTS/OET academy marketing · study-abroad consultancy leads | Education Marketing Agency in Kerala (49) | **Education.** Admission marketing that fills every batch | performance, crm, social |
| `/industries/restaurants-cafes` | ✅ | restaurant marketing agency Kerala | café marketing Calicut · cloud kitchen marketing · restaurant Instagram marketing | Restaurant Marketing Agency in Kerala (50) | **Restaurants.** Marketing that fills tables on weeknights | social, video, branding |
| `/industries/hotels-tourism` | ✅ | hotel & resort digital marketing Kerala | tourism marketing agency Kerala · direct bookings · Ayurveda resort marketing | Hotel & Resort Marketing Agency in Kerala (54) | **Hospitality.** Hotel and resort marketing that drives direct bookings | web, seo, social, video |
| `/industries/retail-ecommerce` | ✅ | D2C marketing agency India | ecommerce marketing agency Kerala · Shopify growth · D2C brands in the UAE | D2C & E-commerce Marketing Agency in India (55) | **D2C.** E-commerce growth measured in ROAS | ecommerce, performance, social |
| `/industries/jewellery` | ✅ | jewellery marketing agency Kerala | jewellery digital marketing Dubai · jewellery showroom marketing | Jewellery Marketing Agency in Kerala & Dubai (57) | **Jewellery.** Marketing for showrooms in Kerala & the Gulf | video, social, branding |
| `/industries/construction-interiors` | ✅ | digital marketing for interior designers Kerala | construction company marketing Kerala · NRI home projects | Marketing for Builders & Interior Designers (56) | **Build.** Marketing for builders, architects & interior designers | performance, video, web, crm |
| `/industries/automotive` | ◻ | car dealership marketing agency | automobile digital marketing Kerala/UAE · test-drive leads | Automotive Dealership Marketing Agency (51) | **Automotive.** Marketing that books test drives | performance, video, crm |
| `/industries/fashion-textiles` | ◻ | fashion brand marketing agency Kerala | textile showroom marketing · wedding-wear campaigns | Fashion & Textile Marketing Agency in Kerala (57) | **Fashion.** Marketing for showrooms and labels | social, video, ecommerce |
| `/industries/fmcg-food-brands` | ◻ | FMCG marketing agency Kerala | food brand packaging · spice/tea brands going to the GCC | FMCG & Food Brand Marketing Agency in Kerala (57) | **FMCG.** From shelf to scroll | packaging, branding, video |
| `/industries/beauty-wellness` | ◻ | salon & wellness marketing | gym marketing · Ayurveda wellness centre marketing · spa marketing Dubai | Beauty, Fitness & Wellness Marketing Agency (56) | **Wellness.** Marketing that books appointments | social, performance, branding |

**Gates for each industry page:**
- at least 600 words of unique copy;
- at least 3 portfolio projects in that industry;
- 1 or 2 industry-specific FAQs (for example medical advertising rules for healthcare, RERA for real estate);
- links to the matching blog playbook.

Wave-2 industries go live as soon as they have 3 real projects.

### 2.4 Locations

| Route | Wave | Primary keyword | Secondary keywords | `<title>` (measured) | Schema | Must contain |
|---|---|---|---|---|---|---|
| `/` (home) | ✅ | digital marketing agency Calicut | …Kozhikode · marketing agency Calicut | Digital Marketing Agency in Calicut (Kozhikode) (60, via `title.absolute`) | ProfessionalService with the real address, phone and map pin | HiLite Business Park address and map, Calicut projects (6 in the seed list) |
| `/digital-marketing-agency-kerala` | ✅ | digital marketing agency Kerala | digital marketing company Kerala · Kochi/Trivandrum/Thrissur/Malappuram mentions | Digital Marketing Agency in Kerala (47) | Service with `areaServed` = Kerala | Coverage across districts, Onam and wedding-season context, Malayalam content, a Kerala project grid |
| `/digital-marketing-agency-dubai` | ✅ | digital marketing agency Dubai | …for Indian brands · social media agency Dubai · Sharjah/Abu Dhabi sections | Digital Marketing Agency in Dubai & the UAE (56) | Service with `areaServed` = AE, no LocalBusiness | UAE projects (8 in the seed list), AED pricing context, Ramadan and Dubai Shopping Festival seasons, UAE phone/WhatsApp if one exists |
| `/digital-marketing-agency-gcc` | ✅ | digital marketing agency GCC | Middle East digital marketing agency · Oman · Bahrain · Kuwait | Digital Marketing Agency for GCC Brands (52) | Service with `areaServed` = SA, QA, OM, BH, KW | One short section per country, GCC project grid, links to the wave-2 pages |
| `/digital-marketing-agency-kochi` | ◻ | digital marketing agency Kochi | Cochin · Ernakulam | Digital Marketing Agency in Kochi (Cochin) (55) | Service, no LocalBusiness | 3+ Kochi projects (4 in the seed list) |
| `/digital-marketing-agency-riyadh` | ◻ | digital marketing agency Riyadh | Saudi Arabia · Snapchat/TikTok marketing KSA | Digital Marketing Agency in Riyadh, KSA (52) | Service with `areaServed` = SA | 3+ KSA projects (2 in the seed list, needs 1 more) |
| `/digital-marketing-agency-qatar` | ◻ | digital marketing agency Qatar | Doha | Digital Marketing Agency in Qatar (Doha) (53) | Service with `areaServed` = QA | 3+ Qatar projects (2 in the seed list, needs 1 more) |

**Backlog:** Sharjah, Abu Dhabi, Malappuram, Thrissur, Trivandrum, Bengaluru. Malappuram is worth watching: it is close to Calicut, has strong Gulf links, and has less competition.

**Rules for location pages:**
- Unique copy of 700+ words. No copy-and-swap between cities.
- Projects from that market, a local testimonial when a real one exists, local pricing and seasons.
- The real address (NAP) appears on Calicut entities only. No fake Dubai address.

**Naming to-do:** Google Maps lists the HiLite Business Park address as "Kozhikode, Kerala 673014", while `site.ts` uses "Calicut". Choose one form and match the GBP listing exactly, character for character. Keep the other spelling in body copy.

### 2.5 Service-by-city pages (Phase 2, maximum 6, flat URLs at the root)

Candidates, in order:
1. `/web-development-company-calicut`
2. `/seo-company-calicut`
3. `/performance-marketing-agency-dubai`
4. `/social-media-agency-dubai`
5. `/web-development-company-dubai`
6. `/video-production-company-kochi`

**Gates:** 600+ words that don't repeat the parent service page, 3+ projects in that city tagged with that service, and a canonical tag pointing to itself. If Search Console shows the parent service page already ranking in the top 5 for the city keyword, skip that page.

### 2.6 Navigation, redirects and sitemaps

- **Header (6 items or fewer):** Work · Services (menu of 3 columns: Grow / Brand / Build) · Industries (menu of 8) · About · Blog · **[Start a project]** button.
- **Mobile tabs:** Home · Work · Services · Blog · Contact.
- **Footer:** all services, all live industries, "Markets" (Calicut HQ, Kerala, Dubai & UAE, GCC), company links, 4 top guides, the address, WhatsApp.
- **Redirects (301/308):**
  - `www` → apex domain.
  - `/portfolio`, `/works`, `/projects`, `/case-studies` → `/work`.
  - `/results` → `/work`.
  - `/blogs` → `/blog`.
  - `/services/lead-management-software` → `/services/crm-development` and `/digital-marketing-agency-calicut` → `/`, but only if the Phase-1 build was ever publicly live.
- **Sitemap index:** `sitemap-pages`, `-services`, `-industries` (new), `-locations`, `-work`, `-blog`.
  - Exclude mock projects (§4.7), `noindex` pages and wave-2 pages until they launch.
  - Lint the sitemap in CI.

---

## 3. Blog plan

### 3.1 Categories (7, each with a unique 150–250 word intro)

| Category slug | Name | Links up to (its "pillar" page) |
|---|---|---|
| `performance-marketing` | Performance Marketing | /services/performance-marketing |
| `social-and-video` | Social & Video | /services/social-media-marketing, /services/video-production |
| `seo-and-ai-search` | SEO & AI Search | /services/seo |
| `branding-and-design` | Branding & Design | /services/branding, /services/packaging-design, /services/ui-ux-design |
| `websites-and-ecommerce` | Websites & E-commerce | /services/web-development, /services/ecommerce-development |
| `crm-and-automation` | CRM & Automation | /services/crm-development |
| `playbooks` | Industry & Market Playbooks | /industries, the location pages |

- Tags such as `kerala`, `uae`, `ksa`, `real-estate` are for filtering only. Tag pages are `noindex,follow`.
- Blog posts must **not** target head terms like "[service] agency/company [place]". Those belong to the service, industry and location pages.

### 3.2 30 post ideas in 8 clusters

**L#** is the launch priority (1–20). "—" means later. Intent: **CI** = comparing options before buying, **Info** = informational.

**Cluster A: Pricing and buying guides** (people close to hiring)

| L# | Slug | SEO title | Target keyword | Intent | Angle | Category | Links to |
|---|---|---|---|---|---|---|---|
| 1 | `digital-marketing-cost-kerala` | Digital Marketing Cost in Kerala (2026 Price Guide) | digital marketing cost in Kerala · packages Kerala | CI | Real retainer tiers, what each one buys, and the ad-spend-to-fee ratio nobody explains | performance-marketing | /digital-marketing-agency-kerala, /services/performance-marketing, /services/social-media-marketing |
| 3 | `website-development-cost-kerala` | Website Development Cost in Kerala (2026 Guide) | website development cost in Kerala | CI | WordPress vs Shopify vs custom Next.js, line by line (design, CMS, hosting, maintenance), plus the hidden costs of a cheap site | websites-and-ecommerce | /services/web-development, /services/ecommerce-development, /services/ui-ux-design |
| 7 | `branding-cost-india` | How Much Does Branding Cost in India? (2026) | branding cost in India · logo design cost Kerala | CI | Logo vs identity vs full strategy: deliverables per price band, and when a refresh is enough | branding-and-design | /services/branding, /services/packaging-design |
| — | `digital-marketing-agency-cost-dubai` | Digital Marketing Agency Cost in Dubai (AED, 2026) | digital marketing agency cost Dubai | CI | AED retainer ranges, what's included, and how an India-based delivery team changes the maths | playbooks | /digital-marketing-agency-dubai, /digital-marketing-agency-gcc |
| 12 | `how-to-choose-digital-marketing-agency` | How to Choose a Digital Marketing Agency in Kerala | how to choose a digital marketing agency · best agency Kerala | CI | 12 questions to ask and the red flags (fake reviews, no case studies, agency-owned ad accounts). Replaces the self-ranking listicle | playbooks | /about, /work, /contact, /digital-marketing-agency-kerala |

**Cluster B: Performance marketing** (pillar: /services/performance-marketing)

| L# | Slug | SEO title | Target keyword | Intent | Angle | Category | Links to |
|---|---|---|---|---|---|---|---|
| 8 | `meta-ads-vs-google-ads-kerala` | Meta Ads vs Google Ads for Kerala Businesses | google ads vs meta ads | Info/CI | A decision tree by industry and budget; how Onam and wedding season move ad prices | performance-marketing | /services/performance-marketing, /industries/retail-ecommerce |
| 14 | `cost-per-lead-benchmarks-india-uae` | Cost per Lead Benchmarks 2026: India vs UAE | cost per lead India · CPL UAE real estate | Info | Cost per lead by industry from our own anonymised accounts plus cited public data. The post AI answers are most likely to cite. **Real data only** | performance-marketing | /services/performance-marketing, /industries/real-estate, /industries/education, /digital-marketing-agency-dubai |
| 11 | `click-to-whatsapp-ads-guide` | Click-to-WhatsApp Ads: The Complete 2026 Guide | click to whatsapp ads | Info | Setup and creative, plus the part everyone skips: what happens after the chat opens (routing, CRM, response time) | performance-marketing | /services/performance-marketing, /services/crm-development |
| — | `boost-post-vs-ads-manager` | Boosting Posts vs Ads Manager: Where Money Goes | boost post vs ads manager | Info | The same budget run both ways, for owners who boost posts from the Instagram app | performance-marketing | /services/performance-marketing, /services/social-media-marketing |

**Cluster C: CRM and automation** (pillar: /services/crm-development; this is the service that sets Marketlube apart)

| L# | Slug | SEO title | Target keyword | Intent | Angle | Category | Links to |
|---|---|---|---|---|---|---|---|
| 2 | `whatsapp-crm-guide` | WhatsApp CRM: Stop Losing Leads in Staff Phones | whatsapp crm | CI | Why Indian and Gulf sales teams run on personal WhatsApp, what a WhatsApp Business API CRM changes, and when a custom build beats off-the-shelf software | crm-and-automation | /services/crm-development, /industries/real-estate, /industries/education |
| 4 | `real-estate-crm-kerala` | Real Estate CRM for Kerala Builders (2026 Guide) | real estate CRM Kerala · CRM for builders | CI | Custom vs Zoho vs Sell.Do vs spreadsheets: site-visit tracking, broker leads, NRI buyers in other time zones | crm-and-automation | /services/crm-development, /industries/real-estate, /industries/construction-interiors |
| — | `zoho-crm-vs-custom-crm` | Zoho CRM vs Custom CRM: Which Should SMBs Pick? | zoho crm vs custom crm | CI | Honest 3-year cost and adoption comparison; says so where Zoho wins | crm-and-automation | /services/crm-development |
| — | `speed-to-lead` | Speed to Lead: Why Enquiries Die in 5 Minutes | lead response time | Info | Response-time data, auto-assignment and escalation rules | crm-and-automation | /services/crm-development, /services/performance-marketing |

**Cluster D: SEO and AI search** (pillar: /services/seo)

| L# | Slug | SEO title | Target keyword | Intent | Angle | Category | Links to |
|---|---|---|---|---|---|---|---|
| 10 | `local-seo-calicut-google-map-pack` | Local SEO in Calicut: Rank in the Google Map Pack | local SEO Calicut · Google Business Profile optimization | Info/CI | GBP categories, reviews, Calicut vs Kozhikode naming, directory listings (Justdial, Sulekha) | seo-and-ai-search | /services/seo, / |
| 13 | `generative-engine-optimization-guide` | GEO Guide: Get Recommended by ChatGPT & Google AI | generative engine optimization · AI search optimization | Info | What actually gets cited: short answer summaries, consistent brand details everywhere, mentions on other sites. Uses our own site as the example | seo-and-ai-search | /services/seo, /services/web-development |

**Cluster E: Websites and e-commerce**

| L# | Slug | SEO title | Target keyword | Intent | Angle | Category | Links to |
|---|---|---|---|---|---|---|---|
| 18 | `shopify-vs-woocommerce-india` | Shopify vs WooCommerce for Indian D2C Brands | shopify vs woocommerce india | CI | Cost, Razorpay, cash on delivery, GST, selling to the GCC | websites-and-ecommerce | /services/ecommerce-development, /industries/retail-ecommerce |
| — | `website-redesign-checklist` | Website Redesign Checklist: 25 Fixes Before Relaunch | website redesign checklist | Info | A relaunch that doesn't lose rankings, told from our own relaunch. Search results are dominated by big software brands, so this one goes later | websites-and-ecommerce | /services/web-development, /services/seo |

**Cluster F: Branding, design and video**

| L# | Slug | SEO title | Target keyword | Intent | Angle | Category | Links to |
|---|---|---|---|---|---|---|---|
| — | `rebrand-vs-refresh` | Rebrand or Refresh? 7 Signs Your Brand Has Outgrown It | rebranding | Info/CI | A self-diagnosis checklist with before-and-after examples | branding-and-design | /services/branding |
| — | `packaging-design-kerala-gulf` | Packaging Design for Kerala Brands Going to the Gulf | packaging design Kerala | CI | Arabic/English labelling requirements (GSO) and standing out in Lulu and Carrefour aisles | branding-and-design | /services/packaging-design, /industries/fmcg-food-brands |
| — | `short-form-video-formats-gulf` | Short-Form Video Formats That Sell in the Gulf | short form video marketing UAE | Info | 9 formats with example hooks, and why UAE ads need fresh creative more often than Indian ones | social-and-video | /services/video-production, /services/social-media-marketing, /digital-marketing-agency-dubai |

**Cluster G: GCC market playbooks**

| L# | Slug | SEO title | Target keyword | Intent | Angle | Category | Links to |
|---|---|---|---|---|---|---|---|
| 5 | `indian-brands-launch-uae` | How Indian Brands Can Launch in the UAE: Playbook | Indian brands expand to UAE · digital marketing agency Dubai for Indian brands | CI | A 90-day launch plan: target Indian expats first, test AED pricing, sell through WhatsApp, refresh creative often | playbooks | /digital-marketing-agency-dubai, /digital-marketing-agency-gcc, /services/performance-marketing, /industries/retail-ecommerce |
| 6 | `ramadan-marketing-strategy` (no year in the URL, so it can be refreshed yearly) | Ramadan 2027 Marketing Strategy for GCC Brands | Ramadan marketing strategy | Info, seasonal | Week-by-week plan for a Ramadan starting around 8 Feb 2027, posting after iftar, hand-off to Eid. **Publish by 1 Dec 2026** | playbooks | /digital-marketing-agency-gcc, /services/social-media-marketing, /services/performance-marketing |
| 9 | `real-estate-lead-generation-dubai` | Real Estate Lead Generation in Dubai: Off-Plan Guide | real estate lead generation Dubai | CI | The off-plan funnel: click-to-WhatsApp ads, instant forms, lead qualification, CRM. Cost-per-lead ranges in AED with sources | playbooks | /industries/real-estate, /digital-marketing-agency-dubai, /services/crm-development |
| — | `saudi-arabia-social-media-marketing` | Social Media Marketing in Saudi Arabia: A Guide | social media marketing Saudi Arabia | Info | Snapchat and TikTok first, Arabic-first creative. Publish together with the Riyadh page | social-and-video | /digital-marketing-agency-riyadh, /services/social-media-marketing |

**Cluster H: Kerala industry playbooks**

| L# | Slug | SEO title | Target keyword | Intent | Angle | Category | Links to |
|---|---|---|---|---|---|---|---|
| 15 | `clinic-marketing-kerala` | Clinic Marketing in Kerala: More Bookings, Ethically | clinic marketing Kerala · healthcare digital marketing Kerala | CI | More bookings without breaking medical advertising rules: Google Business Profile, reviews, doctor-led content | playbooks | /industries/healthcare, /services/seo, /services/performance-marketing |
| 16 | `education-admission-marketing-kerala` | Admission Marketing for Kerala Institutes: 90 Days | admission lead generation · education marketing Kerala | CI | Countdown to admission season: lead forms, a CRM for counsellors, follow-up rules. **Publish by early Jan 2027** | playbooks | /industries/education, /services/crm-development, /services/performance-marketing |
| 17 | `instagram-marketing-restaurants-kerala` | Instagram Marketing for Kerala Restaurants | restaurant marketing Kerala · instagram marketing for restaurants | Info/CI | A reels plan: weeknight offers, food-vlogger collaborations, keeping Google Maps, Swiggy and Zomato listings in step | playbooks | /industries/restaurants-cafes, /services/social-media-marketing |
| 19 | `jewellery-wedding-season-marketing` | Jewellery Marketing for the Wedding Season | jewellery marketing ideas · jewellery digital marketing Kerala Dubai | CI | Kerala wedding season, Akshaya Tritiya and Dubai tourist seasons; how to run a collection launch | playbooks | /industries/jewellery, /services/video-production, /digital-marketing-agency-dubai |
| 20 | `resort-direct-bookings-kerala` | Direct Bookings for Kerala Resorts: Beat OTA Fees | resort marketing Kerala · hotel direct booking | CI | A direct-booking engine, Google hotel ads, Instagram, and keeping rates in line with booking sites | playbooks | /industries/hotels-tourism, /services/web-development, /services/seo |
| — | `interior-designers-gulf-nri-clients` | How Kerala Interior Designers Win Gulf NRI Clients | interior design marketing Kerala | CI | NRIs decide from Dubai or Doha: WhatsApp across time zones, 3D walkthrough reels, trust signals. Little competition | playbooks | /industries/construction-interiors, /digital-marketing-agency-gcc, /services/video-production |

Totals: 20 launch posts plus 10 later posts, 30 in all. Every raw title is 52 characters or fewer.

### 3.3 Launch 20 in priority order, and why

1 `digital-marketing-cost-kerala` · 2 `whatsapp-crm-guide` · 3 `website-development-cost-kerala` · 4 `real-estate-crm-kerala` · 5 `indian-brands-launch-uae` · 6 `ramadan-marketing-strategy` · 7 `branding-cost-india` · 8 `meta-ads-vs-google-ads-kerala` · 9 `real-estate-lead-generation-dubai` · 10 `local-seo-calicut-google-map-pack` · 11 `click-to-whatsapp-ads-guide` · 12 `how-to-choose-digital-marketing-agency` · 13 `generative-engine-optimization-guide` · 14 `cost-per-lead-benchmarks-india-uae` · 15 `clinic-marketing-kerala` · 16 `education-admission-marketing-kerala` · 17 `instagram-marketing-restaurants-kerala` · 18 `shopify-vs-woocommerce-india` · 19 `jewellery-wedding-season-marketing` · 20 `resort-direct-bookings-kerala`

- **Why this order:** price guides first, because they convert best and rank today. CRM next, because it is the differentiator. Then Gulf posts for the second market, then one playbook for every launch industry.
- **Coverage check:** every launch service and all 8 launch industries get at least one inbound link from a launch post.
- **Dated deadlines:** Ramadan by 1 Dec 2026, admissions by early Jan 2027, jewellery before the Dec–Feb wedding season.
- **Next year:** add `onam-marketing-ideas` in June 2027.

### 3.4 Post template and rules

- **Structure:** H1 = the title → 40–60 word summary box → table of contents with anchors → H2s phrased as questions → a table where data helps → 4–6 FAQs → a card for the related service or industry → a call to action.
- **Length:** cost and comparison posts 1,800–2,500 words; playbooks 1,500–2,200.
- **Authors:** real people only (founder or team), with name, job title, photo and LinkedIn. **No invented author personas.**
- **Dates:** show published and updated dates, using the real publish date. No backdating.
- **Numbers:** every figure is either Marketlube's own anonymised data or a cited source. Nothing invented. Price ranges are labelled as ranges.
- **Links:** the first link to a service, industry or location page goes in the first 150 words. Include 2–3 related posts and a link to the category.

---

## 4. Portfolio taxonomy

### 4.1 Filters on /work

1. **Type** (the main row of chips): the 10 types below, grouped visually as Build / Brand / Grow.
2. **Industry** (dropdown): the 12 industries.
3. **Market** (a small badge, not a filter): India, UAE, KSA, Qatar, Oman, Bahrain, Kuwait.

Filters work in the browser and update `?type=&industry=` in the URL. The canonical URL is always `/work`, so no parameter variations get indexed. The **service pages serve as the indexable category pages**: each one shows every project tagged with that service.

### 4.2 Types and counts (target 40)

Each project has **1 primary type**, which is what the counts below add up, plus **0–3 secondary types**. A chip shows every project with that type as primary or secondary.

| Type chip | Slug | Primary | Chip shows (≈) | Proves these service pages |
|---|---|---|---|---|
| Websites | `websites` | 6 | 8 | web-development, seo, ui-ux-design |
| E-commerce | `ecommerce` | 4 | 5 | ecommerce-development |
| CRM & Software | `crm-software` | 5 | 6 | crm-development |
| Apps | `apps` | 1 | 3 | app-development / ui-ux-design |
| UI/UX | `ui-ux` | 2 | 7 | ui-ux-design |
| Branding | `branding` | 6 | 12 | branding |
| Packaging & Print | `packaging-print` | 3 | 5 | packaging-design |
| Social Media | `social` | 5 | 14 | social-media-marketing |
| Performance Campaigns | `performance` | 5 | 13 | performance-marketing |
| Video | `video` | 3 | 9 | video-production |
| **Total** | | **40** | | |

Weighting follows what the founder emphasised (websites, CRMs, design, branding), and every chip shows at least 3 projects.

### 4.3 Two page templates

- **Case study** (8 at launch, the existing mock case studies): metric-led H1, Challenge → Approach → Results → charts, `Article` schema. Metrics appear only when real and approved by the client.
- **Showcase** (the other 32): visual first, 300–500 words (brief, what we built, deliverables, tech stack, one outcome line), device-frame gallery, `CreativeWork` schema. **Under 300 words means `noindex,follow`** until it's filled in, which prevents thin pages.

### 4.4 Data model additions (extend `CaseStudy` into `Project`)

`template: 'case-study' | 'showcase'` · `type: ProjectType` · `types: ProjectType[]` · `services: ServiceSlug[]` · `industry: Industry` (12) · `market: 'kerala'|'india'|'uae'|'ksa'|'qatar'|'oman'|'bahrain'|'kuwait'` · `city?` · `year` · `deliverables: string[]` · `stack?: string[]` (Next.js, Shopify, WordPress, Laravel, Flutter…) · `outcome?: string` · `metrics?` (case studies, real only) · `status: 'real' | 'mock'` · `featured` · `related[]`.

### 4.5 Seed list of 40 projects (fictional; for localhost and staging only)

Rows 1–8 are the existing mocks. **Check every name against Google and Indian/UAE company registers before use.**

| # | Project | Primary | Secondary | Industry | Market | Template |
|---|---|---|---|---|---|---|
| 1 | Aveora Skincare | Performance | Social | retail-ecommerce | India | case study |
| 2 | Nexbuild Properties | Performance | CRM | real-estate | UAE (Dubai) | case study |
| 3 | FitFuel Nutrition | E-commerce | Performance, UI/UX | retail-ecommerce | India | case study |
| 4 | Crumb & Co. | Social | Branding, Video | restaurants-cafes | Calicut | case study |
| 5 | Lumira Jewels | Branding | Video, Social | jewellery | Kerala + UAE | case study |
| 6 | MedCare Clinics | Websites | Performance | healthcare | Qatar | case study |
| 7 | EduRise Academy | CRM & Software | Performance | education | India (Bengaluru) | case study |
| 8 | Zayn Motors | Performance | Video | automotive | UAE (Sharjah) | case study |
| 9 | Palmgrove Resorts | Websites | UI/UX | hotels-tourism | Kerala (Wayanad) | showcase |
| 10 | Coastline Interiors | Websites | Branding | construction-interiors | Kochi | showcase |
| 11 | Brightbite Dental | Websites | Social | healthcare | UAE (Dubai) | showcase |
| 12 | Keystone Builders | Websites | Performance | construction-interiors | Calicut | showcase |
| 13 | Northstar IELTS Academy | Websites | Performance | education | Kerala | showcase |
| 14 | Pepperleaf Spices | E-commerce | Packaging | fmcg-food-brands | Kerala → GCC | showcase |
| 15 | Threadloom Ethnic | E-commerce | Social | fashion-textiles | Kerala | showcase |
| 16 | Oudhaus Perfumes | E-commerce | Branding | retail-ecommerce | UAE | showcase |
| 17 | Harbourline Realty (CRM) | CRM & Software | — | real-estate | Kochi | showcase |
| 18 | CareNest Clinics (booking system) | CRM & Software | UI/UX, Apps | healthcare | Kerala (Malappuram) | showcase |
| 19 | Wheelhouse Motors (lead CRM) | CRM & Software | — | automotive | Kerala (Thrissur) | showcase |
| 20 | Tilecraft (dealer order portal) | CRM & Software | UI/UX | construction-interiors | Oman | showcase |
| 21 | Tealeaf & Tide | Branding | Packaging | fmcg-food-brands | Kerala → GCC | showcase |
| 22 | Dunebridge Developments | Branding | Websites | real-estate | KSA (Riyadh) | showcase |
| 23 | Kayavi Ayurveda Spa | Branding | Social | beauty-wellness | Kerala | showcase |
| 24 | Mizhi Label | Branding | Social | fashion-textiles | Kochi | showcase |
| 25 | Ironclad Fitness | Branding | Social | beauty-wellness | UAE (Dubai) | showcase |
| 26 | Charcoal Street Kitchen | Social | Performance | restaurants-cafes | Calicut | showcase |
| 27 | Saffron Route Holidays | Social | Video | hotels-tourism | Kerala | showcase |
| 28 | Silkhouse Weddings | Social | Video | fashion-textiles | Kerala (Thrissur) | showcase |
| 29 | Glow Theory Salon | Social | Performance | beauty-wellness | Qatar | showcase |
| 30 | Greenacre Villas | Performance | Video | real-estate | Calicut | showcase |
| 31 | SkillForge Bootcamp | Performance | — | education | Kochi | showcase |
| 32 | Aurum Lane Jewellers | Video | Social | jewellery | UAE (Dubai) | showcase |
| 33 | RevUp Auto Studio | Video | Social | automotive | Calicut | showcase |
| 34 | Harvest Bowl Foods | Video | Performance | fmcg-food-brands | KSA | showcase |
| 35 | Coconut Grove Naturals | Packaging & Print | Branding | fmcg-food-brands | Kerala → GCC | showcase |
| 36 | Dough Republic Bakery | Packaging & Print | Branding | restaurants-cafes | Calicut | showcase |
| 37 | Mayil Gold & Diamonds | Packaging & Print | Branding | jewellery | Kerala | showcase |
| 38 | Rentwise (rental app) | UI/UX | Apps | real-estate | UAE | showcase |
| 39 | Tripnest (booking UX) | UI/UX | Websites | hotels-tourism | UAE | showcase |
| 40 | Cartwise Grocery | Apps | UI/UX, E-commerce | retail-ecommerce | Bahrain | showcase |

### 4.6 Coverage check

- **Industries:** real estate 5, retail/D2C 4, FMCG 4, and 3 each for the other nine. Every industry page meets its minimum of 3.
- **Markets:** 26 India (6 Calicut, 4 Kochi) and 14 GCC (UAE 8, KSA 2, Qatar 2, Oman 1, Bahrain 1) plus Lumira in both.
  - That is enough proof for the home, Kerala, Dubai and GCC pages, and the Kochi threshold is met.
  - KSA and Qatar each need one more project before their wave-2 pages.
- **Services:** every service page gets at least 4 tagged projects (SEO: projects 6, 9, 10 and 11; packaging: 14, 21, 35, 36 and 37; CRM: 2, 7, 17, 18, 19 and 20).

### 4.7 Launch gate for mock data

- Entries with `status: 'mock'` render on localhost and staging.
- In production, a mock entry is either excluded from the build, or `noindex` and left out of the sitemap. CI fails if a mock entry would be indexable.
- **The better path:** ask the founder for the real project list. The site claims 59 projects and 23 clients. Launch those as showcases with real names and real screenshots (placeholder images until assets arrive), and **no numbers unless the client has approved them**.
- Real client logos need permission. Never pair real logos with invented metrics.

---

## 5. On-page SEO checklist by page type

### 5.1 Rules for every page

- **Title:** 60 characters or fewer including the " | Marketlube" suffix, so the keyword part is at most 47. When the keyword part runs longer, use `title.absolute` without the suffix. Keyword first, brand last.
  - **Fix the existing titles:** performance (62), social (62), branding (63), web (61) and lead-management (66) are all over the limit.
- **Meta description:** 140–160 characters: the keyword, one proof point, a soft call to action. Unique on every page.
- **H1:** exactly one per page, real text rendered on the server, containing the keyword. The heading hierarchy (H2, H3) stays in order.
- **Canonical:** set a self-referencing canonical on every route with `alternates.canonical`. Redirect `www` to the apex domain. No hreflang.
- **Summary box:** 2–3 sentences under the H1 saying who, what and where, rendered on the server. This is what search snippets and AI answers quote.
- **Breadcrumbs:** visible on every page below the top level, with matching BreadcrumbList schema.
- **OG images:** generated with `next/og` at 1200×630. `next/og` needs Poppins as a **TTF/OTF** file (WOFF2 isn't supported). Keep text inside the centre 1080×600.
- **Images:** `next/image`, AVIF, a descriptive `alt` on every image and descriptive file names. Mark decorative images `alt=""`.
- **Schema:** JSON-LD rendered on the server as one linked graph: `/#organization`, `/#website`, `/#localbusiness`, `/services/x#service`, `/work/x#project`.
  - No `AggregateRating` on the site's own business (Google shows no stars for self-reviews).
  - No SearchAction.
- **Speed targets:** LCP ≤ 2.0s, INP ≤ 200ms, CLS ≤ 0.05; initial JS ≤ 150KB gzipped per route.

### 5.2 Rules for big headings, animation and Poppins

These are what make an Apple-style site safe for SEO.

1. **Big-heading H1 pattern:** put the big word and the keyword line in the **same** H1:
   `<h1><span class="display">Real estate.</span> <span class="kicker">Marketing that fills site visits in Kerala & Dubai</span></h1>`
   You get the huge-type look and a keyword-rich H1.
2. **The main heading must not wait for JavaScript.** It is rendered on the server and animated with CSS from the first paint: at most 400ms, no delay. Never start it at `opacity:0` waiting for hydration. Chrome doesn't count invisible text as painted, so that pushes LCP back.
3. **Split-text effects:** one span per word with real spaces between them, and no hidden duplicate copies. If you split into single characters, put an `aria-label` on the H1 and `aria-hidden` on the character spans.
4. **Scroll reveals:** below-the-fold copy is in the HTML from the start. Animate it with transform or opacity only. Never mount copy on scroll, and never fetch it on click. Accordions and tabs keep their content in the DOM (`<details>` or CSS).
5. **Marquees:** the duplicated track gets `aria-hidden="true"` and its links get `tabIndex=-1`.
6. **The black-to-blue gradient background (canvas or WebGL)** is decorative: `aria-hidden`, loads after LCP, respects `prefers-reduced-motion`, and never contains text.
7. **Poppins:** use `next/font/google` with `display:'swap'`, the latin subset and fallback-font adjustment.
   - Poppins has no variable version, so each weight is a separate file. **Use 4 weights at most (400/500/600/700).** Big headings use 600 or 700 with tight letter-spacing.
   - Update `SEO-STRATEGY.md` §7 and `DESIGN-SYSTEM.md`, which still say Geist.
8. **Page transitions:** every route stays a real server-rendered document reached by `<a href>` (Next `Link`). No navigation that only works through JavaScript `onClick`.

### 5.3 Checklist by page type

| Page type | Title pattern | Meta pattern | H1 | Schema | Internal links (out) | Extras |
|---|---|---|---|---|---|---|
| **Home** `/` | `Digital Marketing Agency in Calicut (Kozhikode)` (`absolute` + brand = 60) | Calicut agency for Kerala, India & Gulf brands: ads, branding, websites, CRMs + one proof stat + call to action | Big word + "Digital marketing agency in Calicut for brands across India & the Gulf" | Organization + WebSite + **ProfessionalService** (address, geo, hours, areaServed, parentOrganization) | All 10 services (grouped), 8 industries, Kerala/Dubai/GCC, 6 featured projects, 3 latest posts, contact | 500+ words of server-rendered copy despite the animation; GBP links here |
| **Services hub** | `Marketing Services for India & Gulf Brands` (55) | 3 groups + proof + call to action | "Services" + a descriptive line | CollectionPage + ItemList(Service) + BreadcrumbList | All 10 services, 1 featured project per group | Short copy per group |
| **Service** | Per §2.2 (47–59) | Keyword + 1 metric/proof + call to action | Per §2.2 | **Service** (serviceType, provider = Org, areaServed IN/AE/SA/QA/OM/BH/KW, `hasOfferCatalog` of what's included) + BreadcrumbList + FAQPage (optional) | 3–6 tagged projects, 3–4 industries, 2–3 related services, 2–4 posts, Kerala + Dubai in body text | 900–1,400 words in a compact layout: summary → included → process → proof → FAQ (5–8) → call to action |
| **Industries hub** | `Industries We Market For: Kerala & the Gulf` (56) | — | "Industries" + a line | CollectionPage + ItemList + BreadcrumbList | All live industries | — |
| **Industry** | Per §2.3 | Industry pain point + proof + call to action | Per §2.3 | WebPage + **Service** (serviceType "Real estate marketing", `audience`: BusinessAudience) + ItemList(projects) + BreadcrumbList + FAQPage (optional) | 3–5 services, 3–6 industry projects, 1–3 playbook posts, the relevant markets, 2 neighbouring industries | 600+ words, 1–2 industry-specific FAQs (compliance, seasons) |
| **Location** | Per §2.4 | Market + service mix + local proof + call to action | "Digital marketing agency in [place]…" | Calicut only: ProfessionalService. Others: **Service** + `areaServed` (City/Country) + BreadcrumbList | Kerala: all services. Dubai/GCC: 4–6 services, 4–6 industries, 3–6 local projects, sibling markets, 1–3 market posts | 700+ unique words, local pricing and seasons, WhatsApp call to action |
| **Work index** | `Portfolio: Websites, CRMs, Branding & Campaigns` (60) | Project count + types + call to action | "Selected work" + "websites, CRMs, brands & campaigns" | CollectionPage + ItemList + BreadcrumbList | Every project card; service pages via chip descriptions | Filters are client-side with canonical `/work`; every card is a link |
| **Project, showcase** | `[Client]: [Type] for [Industry]` e.g. "Palmgrove Resorts: Resort Website Design" | What we built + the outcome line | Same as the title, or the outcome | **CreativeWork** (creator = Org, about = client Org, genre = type, image, dateCreated) + BreadcrumbList | 1–3 service pages (in-body descriptive links), its industry page, its market page, 2–3 related projects | 300+ words or `noindex`; alt text on every image |
| **Project, case study** | `How [Client] [metric outcome]` | Metric + timeframe + "Read the case study" | The outcome with a number | **Article** (about = client, mentions = Services, author) + BreadcrumbList | As above, plus the charts | Approved metrics only |
| **Blog index / category** | `Marketing Insights for India & Gulf Brands` (55) / `[Category] Guides & Insights` | Unique per category | Category name + a line | CollectionPage (or Blog) + ItemList + BreadcrumbList | Category → its pillar service page at the top; every post | Real `<a>` pagination with self-referencing canonicals; unique 150–250 word intro |
| **Blog post** | Post title ≤60 raw; add the suffix only if it still fits | Answer-first + call to action | = post title | **BlogPosting** (author = real Person with jobTitle and sameAs, datePublished/Modified, image) + BreadcrumbList + FAQPage (optional) | Link to a service/industry/location page within the first 150 words (+1–2 more), 1–2 proof projects, 2–3 related posts, category | Summary box, table of contents, visible dates, sourced numbers |
| **About** | `About Marketlube: Marketing Agency in Calicut` (58) | Story + stats + call to action | "About" + a line | AboutPage + Organization + Person (founder/team) | Services hub, /work, markets, careers | Real team photos and LinkedIn: this is where trust is built |
| **Contact** | `Contact Marketlube: Calicut & the Gulf` (51) | Response-time promise + channels | "Let's talk" + a line | ContactPage + ProfessionalService | /work, services hub | Address must match GBP exactly; map pin checked |
| **Careers** ◻ | `Careers at Marketlube: Jobs in Calicut` | — | — | JobPosting (real openings with `validThrough`) | About | Can rank for "digital marketing jobs Calicut" |
| **Legal / 404 / thank-you** | Plain | — | — | WebPage | 404: /work, /services, /contact | Thank-you page is `noindex` |

---

## 6. Internal linking matrix

| From → | Services | Industries | Locations | Projects | Blog | Rules |
|---|---|---|---|---|---|---|
| Home | all 10 | 8 | 3 | 6 featured | 3 latest | — |
| Service | 2–3 related (e.g. CRM ↔ performance) | 3–4 | Kerala, Dubai | 3–6 tagged | 2–4 | Service pages collect the authority for their topic |
| Industry | 3–5 in body text | 2 neighbours | markets with proof | 3–6 | 1–3 playbooks | — |
| Location | all (Kerala) / 4–6 (Gulf) | 4–6 | sibling markets | 3–6 local | 1–3 | — |
| Project | 1–3 in body | its industry | its market | 2–3 related | 0–1 | The service ↔ project link goes **both ways** |
| Blog post | 1 early + 1–2 | 0–1 | 0–1 | 1–2 | 2–3 + category | First link in the first 150 words |
| Category | its pillar service at the top | — | — | — | all posts | — |

- **Anchor text:** descriptive and varied. Exact-match anchors make up no more than about 30% of the links into any one page. Never "click here". Links go high in the body copy.
- **Footer:** uses plain page names, with no keyword-stuffed anchors.

---

## 7. Code changes this implies (for the build agents)

- **`src/content/types.ts`**
  - `ServiceSlug` becomes the 10 slugs (plus `app-development` if confirmed).
  - `Industry` becomes the 12 slugs: `d2c` → `retail-ecommerce`, `f-and-b` → `restaurants-cafes`, plus the new ones.
  - Add the `Project` type (§4.4) and more precise market values.
- **`src/content/services.ts`**
  - Rename `lead-management-software` to `crm-development`.
  - Add seo, packaging-design, ecommerce-development and ui-ux-design.
  - Apply the §2.2 titles and H1s. Rewrite descriptions to 140–160 characters.
- **`src/app`**
  - Remove `digital-marketing-agency-calicut` and `results`.
  - Add `digital-marketing-agency-kerala`, `digital-marketing-agency-gcc`, `industries/` and `industries/[slug]`, and `blog/` (index, `[slug]`, `category/[slug]`, `page/[n]`).
  - Keep `digital-marketing-agency-dubai`.
- **`next.config`:** add the redirects from §2.6.
- **`sitemap.ts`:** add the industries segment and filter out mock and `noindex` entries.
- **`robots.ts` and `llms.txt`:** update the URL lists.
- **`site.ts`**
  - New desktop navigation and mobile tabs (§2.6).
  - Settle Calicut vs Kozhikode in the address so it matches GBP exactly.
  - Confirm the postal code (673014) and the map pin.
- **Docs:** update `ROUTES.md` and `SEO-STRATEGY.md` with §0. Specifically:
  - remove the self-ranking listicle and the Phase-5 industry deferral;
  - change the FAQ rich-result note (removed 7 May 2026);
  - change fonts from Geist to Poppins.

---

## Sources

- Calicut/Kozhikode results: [TechBehemoths Calicut](https://techbehemoths.com/companies/digital-marketing/calicut), [Quadcubes](https://quadcubes.com/), [Do Studio](https://dostudio.co.in/), [Mentegoz](https://www.mentegoz.com/digital-marketing-company-kozhikode-kerala), [LoudIMC](https://loudimc.com/), [Domaindotin](https://domaindotin.com/), [Jiobix](https://jiobix.com/), [Viral Mafia](https://theviralmafia.com/digital-marketing-agency-in-calicut), [Orexis](https://www.orexis.in/), [IIDE list](https://iide.co/blog/digital-marketing-agencies-in-calicut/), [Captica list](https://captica.in/best-digital-marketing-agency-calicut/), [Sortlist Kozhikode](https://www.sortlist.com/digital-marketing/kozhikode-in)
- Kochi, Kerala and branding: [SpiderWorks](https://www.spiderworks.in/), [Quadcubes Kochi](https://quadcubes.com/digital-marketing-agency-in-kochi/), [Quadcubes branding](https://quadcubes.com/branding-agency-in-kerala/), [Dinero](https://www.dinerotechlabs.com/)
- Competitor sitemaps: harisand.co/sitemap.xml and quadcubes.com/page-sitemap.xml (fetched), plus [Haris&Co Dubai page](https://harisand.co/ae/digital-marketing-agency-in-dubai)
- Web development, SEO, UI/UX, apps: [Netstager](https://www.netstager.com/website-design-and-development.html), [Wisbato](https://www.wisbato.com/services/web-development-company-in-calicut), [Mentegoz SEO](https://www.mentegoz.com/seo-company-kozhikode-kerala), [Netstager UI/UX](https://www.netstager.com/ui-ux-designing.html), [Codenex](https://codenex.in/)
- CRM: [Techimply real estate CRM Kerala](https://www.techimply.com/software/real-estate-crm-software/kerala), [Zoho real estate](https://www.zoho.com/crm/verticals/real-estate/), [SpiderWorks CRM](https://www.spiderworks.in/crm-development/), [Tekhive](https://tekhive.in/crm/), [Trackbox](https://trackbox.co.in/custom-crm-software-development-company-in-kerala/), [Groweon WhatsApp CRM](https://www.groweon.com/blog/best-whatsapp-crm-for-indian-businesses-in-2026-complete-guide/)
- Industry specialists: [Medtarg](https://medtarg.com/), [Qaushik](https://www.qaushik.com/healthcare-digital-marketing-agency/india/kerala), [Dinero real estate](https://www.dinerotechlabs.com/real-estate-seo/), [Digital Ferry](https://www.digitalferry.com/kerala-real-estate-lead-generation/), [Graffiti9](https://www.graffiti9.com/education-marketing-agency/), [Ormeon](https://ormeon.com/digital-marketing-for-hotels/), [HotelBuz](https://hotelbuz.in/), [Devout Growth](https://www.devoutgrowth.com/blog/digital-marketing-agency-for-jewellery-business-india.html), [Xparro](https://xparro.com/industries/jewellry-digital-marketing-agency-in-dubai/), [Orexis Instagram](https://www.orexis.in/instagram-marketing-company-calicut/)
- Price guides: [Rajesh R Nair cost FAQ](https://rajeshrnair.com/blog/digital-marketing/marketing-strategy/digital-marketing-cost-faq-kerala-guide.html), [Oriben web pricing](https://www.oriben.in/kerala-web-design-pricing-guide/), [Iksh branding cost](https://ikshstudio.in/blogs/how-much-does-branding-cost-in-india)
- Gulf: [Vigyapan Waale Dubai for Indian brands](https://vigyapanwaale.in/digital-marketing-agency-dubai-indian-brands/), [Bluepin](https://bluepindigital.com/), [itsrising D2C UAE](https://www.itsrising.com/d2c-growth-in-the-uae-a-guide-for-indian-brands.html), [Dubai real estate lead gen](https://leadgenerationdubai.ae/real-estate-lead-generation-dubai/), [Clutch Qatar](https://clutch.co/qa/agencies/digital-marketing/small-business), [Semrush Riyadh](https://agencies.semrush.com/list/riyadh/small-business/)
- Seasonal: [Gulf News Ramadan 2027](https://gulfnews.com/uae/ramadan/when-does-ramadan-2027-begin-everything-you-need-to-know-1.500630523), [Social Samosa Onam 2026](https://www.socialsamosa.com/the-pulse-magazine/onam-chronicles-2026-12432366)
- GEO: [Brandstory](https://brandstory.in/generative-engine-optimization-company-in-india/), [Dinero GEO Kerala](https://www.dinerotechlabs.com/geo-services-in-kerala/)
- Google changes: [Search Engine Land on self-promotional listicles](https://searchengineland.com/google-cracking-down-self-promotional-best-of-listicles-468227), [Lily Ray analysis](https://lilyraynyc.substack.com/p/is-google-finally-cracking-down-on), [SEJ: FAQ rich results dropped](https://www.searchenginejournal.com/google-drops-faq-rich-results-from-search/574429/)