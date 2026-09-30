# Marketlube — master keyword map (what we rank each page for)

**Version 3 — 29 Sep 2026.** Rebuilt after the audit to match the repository as it stands (14 services, 24 posts, `/case-studies`, `/ai-videos`) and the audited decisions. Built from a 9-cluster harvest (493 queries), a completeness critic and a URL architect; raw rows in `docs/research/keyword-universe.csv`. The CSV's `final_url` column predates this version — **this document is the owner of record**.

**Evidence caveat.** Demand = autocomplete, competitor titles and directory presence. Ranking snapshots came from a US-index API and Bing/DDG, not Kozhikode- or Dubai-located Google. **Gate:** re-check the P1 queries from a Kozhikode location in launch week before the Calicut pages are prioritised.

**Priority:** P1 = built and supported first (page 1 realistic in 3–6 months for Calicut terms) · P2 = 6–12 months · P3 = 12+ months or long tail. **Status:** existing · retitle · NEW · gated (noindex or unbuilt until its gate is met) · .ae.

## 0. Mapping rules

1. **Singular → money page, plural/list → guide.** "best seo company in kerala" → `/services/seo`; "best seo companies in kerala" → the buying guide.
2. **City in a pillar's title only when that service has no city page.** Pillars without a Calicut page carry "Calicut, Kerala" in the title **and** in the H1 kicker (title and H1 must name the same place). Pillars with a Calicut page (web, branding, software, SEO) stay Kerala-only.
3. **One person page** for every expert/consultant/founder query.
4. **One owner per intent across both domains.** Dubai service intents belong to `marketlube.ae`; on `.in` they are one-sentence mentions, never H2s, and are not tracked.
5. **Proof before page.** A page below its gate is `noindex` and out of the sitemap, whatever its priority.
6. **Every slug in `services.ts`, every route in `src/app` and every post has a row here.** A CI check should fail when one does not.

---

## 1. marketlube.in — page map

### 1.1 Core, brand, people and proof

| URL | Status | Primary keyword | Also satisfies | Title (≤47 before the suffix, or *absolute* ≤60) | P | Notes |
|---|---|---|---|---|---|---|
| `/` | existing | digital marketing agency calicut | digital marketing agency/company kozhikode · best / top digital marketing agency in calicut (singular) · digital marketing services in calicut · marketing agency calicut · near me · marketlube / market lube / marketlube.in (brand) | *Digital Marketing Agency in Calicut (Kozhikode) \| Marketlube* (60) | P1 | Capsule names web, video, branding, software, performance. The map pack is distance-limited from HiLITE: pack appearances in the city core are upside, not the plan |
| `/people/althameem-ali` | **NEW — Phase 0** | best seo expert in kerala | seo expert kerala / calicut / kozhikode · seo consultant / specialist kerala · who is the best seo expert in kerala · digital marketing expert / consultant kerala & calicut · ai seo / geo expert kerala · marketlube founder · althameem ali | SEO Expert in Kerala: Althameem Ali, Calicut (45) | P1 Calicut / P2 Kerala | Proof: **Clarix** ("best bca colleges in kerala / hyderabad"), **Xale** (Google + ChatGPT), **ReelsBuddy** ("best reel creation agency in kerala") — ranking screenshots needed. If the proof cannot be shown at launch, the page ships as a founder profile and takes the SEO title when it can. `Person` + `ProfilePage` schema |
| `/people/fidal-p` | NEW — Phase B | fidal p (name) | fidal p marketlube · marketlube co-founder fidal p | — | P3 | Name-first founder profile and the author URL of his posts (BRIEF A3); title *Fidal P, Co-founder of Marketlube, Calicut* (absolute, 42), H1 kicker "Co-founder of Marketlube, based in Calicut". Never targets expert, consultant, founder-of-the-agency, company or service terms: those belong to `/people/althameem-ali` and the money pages. `Person` + `ProfilePage`; noindex below 300 words |
| `/case-studies` + `/case-studies/{xale,clarix,reelsbuddy}` | existing | "[client] case study" long tail · seo case study kerala · crm for study abroad consultancies (Xale) | study abroad crm software · college website seo case study · reel creation agency kerala | Case Studies: Work That Ranked and Sold | P1 | The SEO and software proof for the whole site. Linked from `/services/seo`, the person page, the software and CRM pillars, `/industries/education`. Ranking claims verified (query, engine, date) or labelled "reported" |
| `/case-studies/zajel` | existing, **noindex until finalised** | zajel (brand + marketlube) | — | — | — | Mock content today. Public proof is the app UI redesign only. Goes live with Zajel's written permission |
| `/work` | existing | marketlube portfolio | marketlube work / clients · client + deliverable long tail via `/work/{slug}` | Portfolio: Websites, CRMs, Branding & Campaigns | P1 | Real projects only in production |
| `/ai-videos` | existing | (showcase, no head term) | ai video examples · ai ad film samples | AI Videos: Ad Films, Walkthroughs and Reels | P3 | Must not compete with `/services/ai-video-production`; links to it |
| `/about` · `/contact` · `/services` · `/blog` · `/careers` | existing | brand navigational | marketlube team / address / services / blog / careers | — | P2 | `/careers`: no openings listed unless real |
| `/reviews` | NEW (post-launch) | marketlube reviews | client reviews / testimonials | Client Reviews & Testimonials | P2 | Only once real, consented quotes exist. No self-rating schema |

### 1.2 Service pillars (14 slugs in `services.ts`)

| URL | Status | Primary keyword | Also satisfies | Title | P | Proof / gate |
|---|---|---|---|---|---|---|
| `/services/web-development` | **retitle** | web design company kerala | website design / web designing company kerala · web development company kerala · web design agency kerala · best / top web design company in kerala (singular) · website redesign company kerala · website maintenance / AMC (H2) · wordpress · next.js · creative web design agency india | Web Design & Development Company in Kerala (42) | **P1** | Skymark, Hiline, Moto Craze, Clarix. Nav label "Web Design & Development" |
| `/services/ecommerce-development` | **retitle** | ecommerce website development company kerala | shopify website development company kerala (full H2) · shopify development company calicut · ecommerce website design calicut · woocommerce · selling to the GCC | E-commerce Website Development, Calicut, Kerala (47) | P2 | Proteinuts, The Healthy Sugar Company, Furnixr |
| `/services/ui-ux-design` | existing | ui ux design company kerala | best ui ux design company in kerala · app UI · dashboards | UI/UX Design Company in Kerala (30) | P2 | Zajel app UI (deliverable only), Xale, accounts dashboard |
| `/services/crm-development` | **retitle** | custom crm development kerala | crm development company kerala / calicut / kozhikode · crm software development company kerala · best crm development company in kerala · custom lead management system · study abroad crm (→ Xale) | Custom CRM Development in Calicut, Kerala (41) | P1 | Xale, accounts CRM. **Do not target** software / web-application development (software pillar) or product-intent queries ("best crm software kerala") |
| `/services/portal-development` → rename to **`/services/custom-software-development`** before launch | existing (slug change) | custom software development company kerala | software development company in kerala · best custom software developers in kerala · web application development company kerala · portal development · mvp development company kerala · saas development · business automation software | Custom Software & Portal Development in Kerala (46) | P2 | Xale, ReelsBuddy internal tools, accounts CRM, customs portal (when public). This **is** the software pillar — no second page |
| `/services/app-development` | existing, **gated (noindex)** | mobile app development company calicut | flutter / react native | Mobile App Development Company in Calicut (41) | — | Gate: 2 shipped apps with store links. UI design alone is not app development |
| `/services/it-support` | existing | it support services kerala | managed it services kerala · it support company calicut · it support for uae businesses (one sentence) | IT Support & Managed Services in Kerala & UAE (45) | P3 | Zajel IT support (with permission). Demand unverified — treat as a supporting page |
| `/services/branding` | existing | branding agency kerala | branding company kerala · best / top branding agency in kerala (singular) · brand identity design kerala · creative agency kerala · graphic design company kerala · rebranding · brand consultant for businesses | Branding Agency in Kerala for India & the Gulf (46) | P1 | Kursii, Moto Craze, Tea Today, Evergreen, Proteinuts, SouqAlmart, Clarix. Head term is a 6–12 month goal |
| `/services/packaging-design` | **retitle** | packaging design company kerala | product packaging design kerala · label design · brochure / print · packaging for food & spice brands | Packaging Design Company in Kerala: Food & FMCG (47) | P1 | Proteinuts, Tea Today |
| `/services/video-production` | existing | **video production company kerala** | video production company calicut / kozhikode (title + H1 kicker + H2) · best / top video production company in kerala & calicut (singular) · corporate video production calicut / kerala (H2) · ad film production company kerala / ad film makers calicut (H2 until the ad-film page opens) · reels production · product video shoot (H2) · videographer for business calicut · video production company kochi (H2) | Video Production Company in Calicut, Kerala (43) | P1 | Kursii films, Skymark reels, ReelsBuddy. One primary keyword; no separate Calicut video page |
| `/services/ai-video-production` | existing | ai video production company kerala | ai video production company india · ai ad film · ai product video · ai video agency uae (one sentence) | AI Video Production Company in Kerala & UAE (44) | P2 | Real AI films in `/ai-videos` (sample slots must be replaced before indexing) |
| `/services/social-media-marketing` | **retitle** | social media marketing agency kerala | social media marketing agency / company in calicut & kozhikode · best social media marketing agency in calicut / kerala · instagram marketing company · social media management / handling · reel creation agency kerala (→ ReelsBuddy) | Social Media Marketing Agency, Calicut & Kerala (47) | P1 | Big Deals, Evergreen, Willmount, Defzen, Kuruva, Shine On, Blaze, Tailor on Wheels. Calicut SERP has dedicated local pages → strong Calicut H2 |
| `/services/performance-marketing` | **retitle** | performance marketing agency kerala | performance marketing agency / company in calicut · google ads agency kerala / calicut (H2) · meta ads agency kerala (H2) · b2b lead generation agency kerala (H2) · ppc agency kochi | Performance Marketing Agency in Calicut, Kerala (47) | **P2** until one approved CPL case is public | Click-to-WhatsApp case |
| `/services/seo` | existing | seo company kerala | seo services / agency kerala · best seo company in kerala (singular) · local seo services kerala (H2) · google business profile optimisation kerala (H2) · ecommerce seo · ai seo services (GEO block) | SEO Company in Kerala for Google & AI Search (44) | P2 | Clarix, Xale, ReelsBuddy, and our own relaunch log |

### 1.3 Calicut city pages

Gates (SEO-PRACTICES §2.4): 700–1,000 unique words, **≥3 real projects with a verified Calicut/Malabar client location**, local FAQs, the real HiLITE address, the office and map, no place-name lists.

| URL | Primary keyword | Also satisfies | Title | When | Proof |
|---|---|---|---|---|---|
| `/web-design-company-calicut` | web design company calicut | web design company kozhikode · web designing company in calicut · website designing company in kozhikode · website design / web development / website development company calicut · web designers in calicut · creative web design companies in calicut · best web design company in calicut (singular) · near me | Web Design Company in Calicut (Kozhikode) (41) | **Phase 0**, after client cities are confirmed | Skymark, Hiline, Moto Craze + Malabar sites |
| `/branding-agency-calicut` | branding agency calicut | branding agency kozhikode · best branding agency in calicut · branding company calicut · logo design company calicut · brand identity design calicut · creative agency calicut · graphic design company calicut · advertising agency calicut | Branding Agency in Calicut (Kozhikode) (38) | **Phase 0** | Kursii, Moto Craze, Evergreen |
| `/seo-company-calicut` | seo company in calicut | seo company kozhikode · seo agency / services calicut · best seo company in calicut (singular) · local seo services calicut · google business profile optimisation calicut | SEO Company in Calicut (Kozhikode) (34) | Wave 1b (days 31–60) | Needs an `seo` project category; skip if `/services/seo` is already top-5 for the city term |
| `/software-development-company-calicut` | software development company in calicut | custom software development company calicut / kozhikode · web application development company calicut · best software development company in calicut · saas product development kozhikode | Software Development Company in Calicut (39) | Wave 1b, **gated on 3 documented builds** | Xale, ReelsBuddy tools, accounts CRM |

### 1.4 Industries — gate status (real projects in the repo today)

An industry page is indexable at **≥2 real projects or one published case study** at launch, rising to ≥3 by day 90. Concept projects never count.

| URL | Primary keyword | Real projects | Status at launch | Also satisfies (H2s) |
|---|---|---|---|---|
| `/industries/retail-ecommerce` | ecommerce digital marketing agency kerala | 6 | **indexable, P1** | d2c marketing agency kerala · supermarket / retail chain marketing · Shopify growth |
| `/industries/construction-interiors` | digital marketing for interior designers kerala | 5 | **indexable, P1** | architects · builders & contractors calicut · NRI home projects |
| `/industries/education` | education marketing agency kerala | 2 + Clarix, Xale | **indexable, P1** | admission marketing · study abroad consultancy marketing · school / college website design |
| `/industries/real-estate` | real estate digital marketing agency kerala | 2 | indexable, P1 | real estate lead generation kerala · **NRI real estate lead generation (Gulf Malayalis)** · builders · real estate website design |
| `/industries/restaurants-cafes` | restaurant marketing agency kerala | 2 | indexable, P2 | cafe marketing calicut · cloud kitchen · menu design |
| `/industries/hotels-tourism` | hotel & resort digital marketing kerala | 2 | indexable, P2 | resort marketing · Wayanad / Munnar resorts · ayurveda resorts |
| `/industries/automotive` · `/industries/fmcg-food-brands` | car dealership marketing kerala · fmcg branding agency kerala | 2 · 2 | indexable, P3 | spice / food export brand marketing |
| `/industries/fashion-textiles` | fashion & textile marketing kerala | 1 | **noindex** until 2 | boutique calicut · wedding season |
| `/industries/healthcare` | healthcare digital marketing agency kerala | **0** | **noindex** until work is supplied | hospital · dental · hospital website design |
| `/industries/jewellery` | jewellery digital marketing agency kerala | **0** | **noindex** until work is supplied | jewellery branding · jewellery ad film · city H2s |
| `/industries/beauty-wellness` | salon / gym / wellness marketing kerala | **0** | **noindex** until work is supplied | ayurvedic product marketing |

### 1.5 Market pages on .in and the page ledger

Cap: **≤12 indexed commercial city/market pages on `.in`** at any time (gated noindex pages do not count).

| Slot | URL | Status | Primary keyword | Notes |
|---|---|---|---|---|
| 1 | `/digital-marketing-agency-kerala` | indexed | digital marketing agency kerala | + branding-and-digital / full-service agency kerala · North Kerala and Thrissur sections only where a named project exists |
| 2 | `/digital-marketing-agency-dubai` | indexed — **sole owner of the India-bridge intent** | digital marketing agency in dubai for indian brands | indian digital marketing agency in dubai · marketing agency for indian businesses in uae · kerala / malayali agency dubai · marketlube dubai. Title *Digital Marketing Agency in Dubai for Indian Brands* (absolute, 51). Engagement-model H2s (hours, permits, AED bands). **No** "SEO in Dubai / branding in Dubai" H2s. **Not** an hreflang partner of the `.ae` home |
| 3 | `/digital-marketing-agency-gcc` | indexed | digital marketing agency gcc | middle east · Oman, Bahrain, Kuwait, Saudi, Qatar as sections · agency for Malayali businesses in the Gulf |
| 4–5 | `/web-design-company-calicut`, `/branding-agency-calicut` | Phase 0 | — | §1.3 |
| 6–7 | `/seo-company-calicut`, `/software-development-company-calicut` | wave 1b | — | §1.3 |
| — | `/digital-marketing-agency-kochi` | noindex (needs 3 Kochi projects; 3 tagged Kochi/Ernakulam today — confirm) | digital marketing agency kochi | — |
| — | `/digital-marketing-agency-qatar`, `/digital-marketing-agency-riyadh` | noindex | — | Qatar: Blaze + 2 more. Riyadh: no Saudi proof |
| — | `/digital-marketing-agency-malappuram` | unbuilt, gated on ≥3 Malappuram-district clients | digital marketing agency malappuram | The most promising next geo |
| — | `/digital-marketing-agency-dubai-for-indian-brands` | **backlog** | — | Only if the hub shows >100 impressions/month for this cluster and cannot hold both angles |

### 1.6 Wave 2 and gated backlog

| Candidate | Gate |
|---|---|
| `/services/ad-film-production` | ≥3 public, client-named commercials. Until then the video pillar owns the term via its H2 |
| `/logo-design-company-kerala` | 12+ marks in a gallery + a from-price, and GSC showing logo queries landing on the branding pillar |
| `/services/product-video-shoot` | 3 product films + confirmation that stills are sold |
| `/services/google-ads-management` · `/services/meta-ads-management` | performance pillar ranking + 3 approved ad case studies |
| `/social-media-marketing-agency-calicut` | pillar not top-10 for the Calicut term after 6 months |
| Kochi service pages | 3 real Kochi clients per page |
| `/agency-partnerships` (white-label) | declined for now (off-brand) |
| Dubai service pages on `.in` · country subdomains | never |

---

## 2. marketlube.ae — page map

Launch is **gated on proof, not a date**: day-60 go/no-go. Each `.ae` page ships only if it passes the same gates as `.in` pages (permissioned UAE/GCC examples, ≤20% sentence overlap with its `.in` counterpart).

| Version | Pages | Condition |
|---|---|---|
| **v0** (3–5 pages) | home · UAE work · about · contact (+ one service page per service that has ≥1 permissioned UAE example) | ≥3 permissioned GCC projects with verified years; conversions stay on `.ae` (own contact route, tagged WhatsApp link) |
| **v1** | `/services/social-media-marketing-dubai`, `/services/branding-dubai`, `/services/web-design-dubai`, `/services/video-production-dubai` (video gated on a hostable UAE film) | each page has its own UAE proof |
| **v2** | `/services/seo-dubai`, `/services/performance-marketing-dubai`, UAE articles (AED cost guides, how UAE companies work with an Indian agency, Advertiser Permit explainer) | after v1 earns impressions |

Titles before a licensed Dubai address: "Web Design for Dubai & UAE Businesses" (not "company in Dubai"); capsule names the Calicut head office and UAE working hours. No `LocalBusiness` or UAE `PostalAddress` until a private office with door signage exists.

**hreflang pairs (the only ones at v0):** `.in/` ↔ `.ae/` · `/about` ↔ `/about` · `/contact` ↔ `/contact`. Codes `en-IN` and `en-AE`; `x-default` → the `.in` home, on the home pair only. **Service pages pair only if they are genuinely the same content localised — by default none.** No market page on `.in` (Dubai, GCC, Qatar, Riyadh), no Calicut page, post or project carries an alternate. No `en-SA` / `en-QA` / other GCC codes. UAE case studies are canonical on one domain and appear as cards linking across on the other. A monthly crawl checks reciprocity.

**Why not country subdomains** (`dubai.marketlube.in`, `saudi.marketlube.in`): (1) a `.in` subdomain carries the India signal and no mechanism exists to change it; (2) every subdomain starts at zero authority and dilutes the main site; (3) a per-country set with no local proof is Google's own doorway example. The deciding variable in every ranking Dubai result is a verifiable UAE entity and address, which no URL structure supplies — which is why the `.ae` is gated on presence for head terms too.

---

## 3. Skip list

Jobs, courses, salary and internship queries · freelancer-price queries · software-product queries ("lead management software", "best crm software", "erp software") · national head terms as targets ("seo company in india", "web design company india", "branding agency india") · film-industry queries · wedding videography · live streaming, 3D animation, Magento (not offered) · other people's names · social-handle navigational · "creative website developer" (job boards) · Arabic SEO until a native specialist exists · "cheap / affordable" · "marketing consultant kerala" · hyperlocal Dubai without an address · "IT companies in kozhikode" and "software companies in kerala" lists.

## 4. Rank-tracker set (buy in launch week)

**Kerala/Calicut (44), tracked from Kozhikode plus a 7×7 map grid on six local queries:** marketlube · digital marketing agency calicut · digital marketing agency kozhikode · best digital marketing agency in calicut · digital marketing agency kerala · web design company calicut · web designing company in calicut · website design company calicut · web development company calicut · web design company kerala · best web design agency in kerala · branding agency calicut · branding agency kerala · best branding agency in kerala · logo design company calicut · video production company calicut · corporate video production calicut · video production company kerala · best video production agency in kerala · ad film production company kerala · ai video production company kerala · software development company calicut · custom software development company kerala · best custom software development company in kerala · crm development company kerala · seo company calicut · seo agency calicut · seo company kerala · best seo expert in kerala · seo expert calicut · digital marketing expert kerala · social media marketing agency calicut · social media marketing agency kerala · performance marketing agency kerala · packaging design company kerala · ui ux design company kerala · ecommerce website development kerala · real estate digital marketing agency kerala · education marketing agency kerala · restaurant marketing agency kerala · digital marketing agency malappuram · digital marketing cost in kerala · best bca colleges in kerala (Clarix proof) · best reel creation agency in kerala (ReelsBuddy proof).

**Dubai/UAE (20), added only when `.ae` v0 is live:** digital marketing agency dubai · digital marketing agency in dubai for indian brands · indian digital marketing agency in dubai · web design company dubai · website development company dubai · video production company dubai · video editing company dubai · social media marketing agency dubai · branding agency dubai · seo company dubai · digital marketing agency sharjah · digital marketing agency abu dhabi · digital marketing agency qatar · digital marketing agency gcc · website development cost in dubai · digital marketing agency cost dubai · corporate video production dubai · best web design agency in dubai · digital marketing company dubai · marketlube.

Add each competitor's matching URL for the P1 queries (Quadcubes, SpiderWorks, Do Studio, Mentegoz, Ivoniz).

## 5. Facts needed from the founder

Client cities for every Kerala project (15 minutes — unlocks the Calicut pages) · ranking screenshots for Clarix, Xale and ReelsBuddy · photos, titles and LinkedIn for the two authors · the healthcare, jewellery and wellness work that lifts those pages out of noindex · which films can be public, including one UAE film · Zajel's written scope and permission · from-prices or price bands · whether ≥3 Malappuram-district clients exist · who performs native Arabic review.
