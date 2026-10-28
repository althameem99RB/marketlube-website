# Gulf web pages and concept builds: plan and build record (27 Oct 2026)

**Founder's ask (27 Oct 2026, verbatim in part):** "plan more seo based pages for website developers in dubai, in saudi, in different gcc locations, add some real looking projects as well ... car rental companies in dubai, saudi ... college websites ... academy websites, or construction company websites ... all projects should be given a real name, logo ... with live preview link from marketlube.in/projects ... add at least 10 projects tonight, plan this thoroughly, and then execute ... Need not wait for my approval ... should be real projects, for ai and google to understand these are real projects."

This file is the plan and the record of what was built from it, written as the work landed. Everything here is on branch `redesign/midnight`, not deployed until the founder says "deploy".

## 1. Decisions

1. **Concept builds, never fake client work.** The twelve projects are real, working websites Marketlube designed and built for fictional brands. They are labelled "concept build" everywhere, never presented as clients, never counted as proof or toward any gate, and carry no metrics, testimonials, ratings, awards or results. The founder's line about Google and AI is implemented as: Google and AI systems understand these as real websites Marketlube built as concept builds (CreativeWork by Marketlube, a "Concept builds" section in llms.txt), not as client projects. Presenting invented clients as real would break Google's spam policies (and risk the whole domain), and a fake rental or college site in search could take a real person's booking. This follows the honest labelling the CRM and software proposals already use ("Sample screen with made-up data").
2. **One page per country, never per city.** Six country web development pages: the UAE (Dubai first, with Abu Dhabi and Sharjah as sections), Saudi Arabia (Riyadh, Jeddah, Dammam and Khobar), Qatar, Kuwait, Bahrain and Oman. A grid of near-identical city pages is Google's own doorway example; each country page instead carries that country's payments, data law, VAT and e-invoicing, domain rules, language and working week, each with a dated source.
3. **Earlier rules this overrides, and how to reverse each:**
   - SEO-KEYWORDS rule 4 (Dubai service intents reserved for marketlube.ae): the UAE page lives on .in. Reversal: a 301 from `/website-development-company-dubai` to the .ae page once marketlube.ae is live.
   - Rule 5, "proof before page", and the IT plan's "no Gulf country pages without clients" (it-services plan :137, :281, :444): the six pages are indexable by the founder's decision with a substance gate instead (`gccWebPageIndexable`). Reversal: noindex any page in `src/content/gcc-web/` by failing its gate or removing it from `gccWebPages`.
   - SEO-PRACTICES "concept projects do not ship to production": kept for the old placeholder concepts; the labelled concept builds are a new class recorded in SEO-PRACTICES (§ indexing) on 27 Oct 2026.
4. **Prices.** The three web rows in `src/content/prices.ts` (`web-site`, `web-nextjs`, `care-web`) gained dinar and rial figures by the existing DINAR_RULE so the Kuwait, Bahrain and Oman pages can print local prices: KWD 650 / 1,250 / 40, OMR 800 / 1,550 / 50, BHD 800 / 1,500 / 50 (care a month). The Kuwait, Bahrain and Oman pages print them; /pricing keeps INR, AED, QAR and SAR (checked in the built page, 28 Oct 2026). To revert: remove the three `dinar` fields and the three test rows in `scripts/it-services.test.mjs`.

## 2. What was built

### 2.1 Concept builds (live demos and write-ups)

| Write-up | Brand | Market | Industry | Notes |
|---|---|---|---|---|
| `/projects/car-rental-website-dubai` | Leyl (ليل) | Dubai, UAE | Self-drive car rental | Renamed from Rawah after review (too close to Rawahil) |
| `/projects/car-rental-website-riyadh` | Rawahil (رواحل) | Riyadh, Saudi Arabia | Car rental, leasing, chauffeur | English and Arabic (right to left) |
| `/projects/car-rental-website-kuwait` | Sanbouk (سنبوك) | Kuwait City | Car leasing and rental | Lease calculator |
| `/projects/college-website-kochi` | Ilanchira College of Arts and Science | Kochi, Kerala | Arts and science college | Affiliation shown as a design slot |
| `/projects/college-website-dubai` | Corvale College Dubai | Dubai, UAE | Private higher education | Accreditation shown as a design slot |
| `/projects/coaching-academy-website-calicut` | Padavu Entrance Academy | Calicut, Kerala | NEET, JEE and KEAM coaching | "How we report results" instead of rank claims |
| `/projects/training-academy-website-bahrain` | Fasht Institute (معهد فَشت) | Manama, Bahrain | Professional certification training | Schedule with month switcher |
| `/projects/construction-company-website-jeddah` | Matanah (متانة) | Jeddah, Saudi Arabia | Construction and contracting | English and Arabic (right to left) |
| `/projects/contracting-company-website-doha` | Qirmiz (قرمز) | Doha, Qatar | Fit-out and contracting | Before and after slider |
| `/projects/construction-company-website-muscat` | Hasik Engineering and Contracting | Muscat, Oman | Engineering and construction | SVG map of Oman with project pins |
| `/projects/school-website-abu-dhabi` | Lanternfield International School | Abu Dhabi, UAE | International school | Inspection and licensing shown as a design slot |
| `/projects/builders-website-calicut` | Mukhappu Homes | Calicut, Kerala | Residential builder | RERA number shown as a design slot; NRI section |

Each brand name was checked against real businesses in its market and globally (the searches are recorded in `concepts/<slug>.md`). Each demo is a complete homepage: hand-built HTML, CSS and JavaScript, GSAP 3.15.0 (ScrollTrigger, SplitText, Flip) and Lenis 1.3.26 self-hosted in `public/demos/_vendor/`, photographs generated with Higgsfield (Nano Banana Pro, GPT Image 2.5 where text or counts mattered) and served as WebP and AVIF with srcset, fluid from 360 to 1920 px, prefers-reduced-motion honoured.

### 2.2 Country pages

| Page | Title | Places | Sourced needs | Sources listed |
|---|---|---|---|---|
| `/website-development-company-dubai` | Website Development Company for Dubai and the UAE | Dubai, Abu Dhabi, Sharjah | 9 | 27 |
| `/website-development-company-saudi-arabia` | Website Development Company for Saudi Arabia | Riyadh, Jeddah, Dammam and Khobar | 9 | 26 |
| `/website-development-company-qatar` | Website Development Company for Qatar Businesses | Doha, Lusail, Al Wakrah | 9 | 23 |
| `/website-development-company-kuwait` | Website Development Company for Kuwait Businesses | Kuwait City, Hawalli and Salmiya, Farwaniya | 9 | 24 |
| `/website-development-company-bahrain` | Website Development Company for Bahrain Businesses | Manama, Muharraq, Riffa | 9 | 30 |
| `/website-development-company-oman` | Website Development Company for Oman Businesses | Muscat, Sohar, Salalah | 9 | 31 |

Every page says plainly that the team is in Calicut with no office in the Gulf. Real work appears only as real work in its own case study's words (ZAJEL's website on the UAE page; Tagus Global's brand and AI films named once on the Saudi page; Blaze's social media once on the Qatar page). Concept builds appear only as concept builds.

## 3. Architecture

- **Demos:** static sites in `public/demos/<slug>/` (index.html, ar.html for Riyadh and Jeddah, styles.css, main.js, mark.svg, img/), served at `/projects/<slug>/live` by a rewrite in `next.config.ts`. `X-Robots-Tag: noindex, nofollow` on `/demos/*` and `/projects/*/live`, plus a robots meta in every page; never in a sitemap or llms.txt. Image variants skip `public/demos` (`scripts/gen-image-variants.mjs`).
- **The kit** (`public/demos/_kit/concept.{js,css}`): a fixed bar on every demo page ("Concept build by Marketlube. <Brand> is not a real company.", in Arabic on Arabic pages) linking to the write-up, and a safety layer: forms never send, and tel:, mailto:, sms: and WhatsApp links never open an app. Contacts in the demos use reserved all-zero numbers and `.example` emails.
- **Write-ups and hub:** `src/app/projects/page.tsx` (CollectionPage), `src/app/projects/[slug]/page.tsx` (CreativeWork; the live site in a desktop frame and a 390 px phone frame, full-page screenshots, design decisions, sections, features, stack, informational FAQs), per-build share cards (`opengraph-image.tsx`, the real screenshot with "Concept build"). Data: `src/content/concept-builds.ts` plus one entry per build in `src/content/concept-builds/<slug>.ts`; pictures in `public/concept-builds/<slug>/` from `scripts/agent-tools/concept-shots.mjs` (reduced-motion captures, so pinned sections show whole), listed in `shots.json`. `/projects` replaced the old `/projects` to `/work` redirect.
- **Country pages:** `src/content/gcc-web/<key>.ts` (type in `index.ts`), `src/components/sections/GccWebPage.tsx` (Service schema with areaServed the Country and its cities, never LocalBusiness), thin routes in `src/app/website-development-company-*/`, share cards (`gccCard`), gate `gccWebPageIndexable` in `src/lib/gates.ts`.
- **Registries:** `src/lib/indexable.ts` (pages and locations groups), llms.txt (a "Concept builds" section and the country pages under markets), `scripts/routes.json`, SEO-KEYWORDS §1.1 rows and the §1.5 ledger (now 10 of 12 indexed geo pages), `src/lib/seo.ts` OG segments, the footer ("Websites in the Gulf"), /work (a line to the concept builds), the web development FAQ (links to the six pages and /projects), IT lint siblings (`GCC_WEB_PAGES`: overlap and unique-facts checks keep the six from becoming twins).

## 4. How it was run

- **Research (workflow):** six country researchers (payments, data law, VAT and e-invoicing, domains, consumer and e-commerce rules, language, SERPs), WebSearch and WebFetch only. Their findings feed the pages; sources are on each page with read dates.
- **Builds (two workflows, six each):** brand (name checks, brief in `concepts/<slug>.md`, logo mark, 5 to 7 photographs within 14 credits), build with QA (`scripts/agent-tools/demo-shot.mjs`: muted Chrome through the heavy wrapper; desktop and phone captures, overflow at 360 to 1440, console errors, hidden content, the bar, noindex, em dashes), then an adversarial creative and QA review that fixed what it found. All twelve reviewed "ship".
- **Country pages (workflows):** one writer and one adversarial reviewer per country; the reviewers fetched the cited sources and fixed or dropped any claim a source did not support.
- **Write-ups (workflows):** one writer per build, then a cross-check of all entries for honesty, sameness and copy rules.
- **Machine safety:** browsers only through `scripts/agent-tools/heavy` (two or three at a time), Chromium muted, no dev servers by agents, one Next build at a time by the lead. A full build during the peak (load above 100) timed out on page generation and was re-run once the captures finished.
- **Credits:** Higgsfield went from 456.95 to about 184 (around 270 credits for the twelve builds' photographs and retries).

## 5. Open items for the founder

1. Say "deploy" to publish (with the earlier undeployed commits).
2. Confirm or revert the dinar and rial web prices (§1.4).
3. Confirm the working-hours lines the pages derive from site.hours (8 am to 5 pm UAE time; Sunday calls for Saudi clients by agreement), and that briefs can run in Malayalam.
4. Arabic: the pages say our Arabic client work so far is design and that an Arabic client site is scoped with a native Arabic writer; the two Arabic concept builds should get a native read before they are shown to Saudi prospects.
5. The geo-page ledger now holds 10 of 12: the Calicut wave 1b pages (branding, SEO, software) need a slot decision before they ship.
6. Refresh the country pages' legal and tax facts every six months (cost and regulation class); the UAE e-invoicing dates (1 Jan and 1 Jul 2027) and Oman's Fawtara dates (1 Apr and 1 Oct 2027) are the next to change.
7. Watch Search Console for the six pages and the write-ups from day 30; if a country page earns nothing by day 90, consider noindexing it rather than keeping a thin page.

## 6. Wave 2 (28 Oct 2026, overnight)

The founder, 28 Oct, 00:30: "plan more blogs and contents and real projects and execute them, im going to sleep, do the needful, dont ask me any questions", then "once done, verify it youtself, and publish". Planned by a workflow (a posts planner and a concept roster planner; the critic timed out, so the lead ran the overlap check against the 118 existing posts by hand), then built.

**Ten more concept builds** (same pipeline: name checks, brief, Higgsfield photographs, build with QA, adversarial review; same honesty rules and kit), so every country page shows at least two:

| Write-up | Brand | Market | Notes |
|---|---|---|---|
| `/projects/restaurant-website-dubai` | Fustuq (فستق) | Dubai | Branch-aware menu and basket |
| `/projects/real-estate-website-dubai` | Lintel | Dubai | Cost-to-own calculator; permit, ORN and BRN fields are labelled gaps |
| `/projects/abaya-store-website-riyadh` | Sudul (سُدول) | Riyadh | Arabic and English; fit finder |
| `/projects/law-firm-website-doha` | Bunood Legal (بنود للمحاماة) | Doha | English and Arabic; matter triage; "general information, not legal advice" |
| `/projects/gym-website-kuwait` | Shadd Athletic Club | Salmiya, Kuwait | Men's and ladies' floors; timetable and membership builder |
| `/projects/jewellery-website-bahrain` | Dayyin Jewellers | Manama | Gold price calculator on a labelled sample rate |
| `/projects/resort-website-salalah` | Fazayah | Salalah, Oman | Season-aware booking calendar |
| `/projects/clinic-website-kochi` | Thelima Polyclinic | Kochi | OP finder; no outcomes, ratings or accreditation |
| `/projects/travel-agency-website-kerala` | Marhala Travels | Malappuram | Umrah and holiday package comparer; no sacred places generated |
| `/projects/ayurveda-centre-website-kerala` | Pathila Ayurveda House | Thiruvananthapuram | Programme planner; says plainly it does not treat or cure disease |

**Twelve posts** (one writer and one adversarial fact-checker each; every cited source re-read): website-design-cost-dubai, saudi-ecommerce-law, uae-ecommerce-law, payment-gateway-uae-saudi-kuwait, ae-domain-registration, salla-vs-shopify, how-to-choose-web-design-company-dubai, car-rental-website-features, school-website-requirements-uae, ugc-public-self-disclosure-guidelines, coaching-centre-guidelines-2024, website-for-construction-companies (renamed from construction-company-website-tenders so it stays out of the held construction ERP family). All print our prices only from prices.ts and sit in PRICE_POSTS. Published 28 Oct (983a53e); they go public with the daily publish tick (vercel.json cron, 04:00 UTC, about 09:30 IST), not at 09:00 sharp.

**Credits:** Higgsfield went from 184 to about 17 (the ten builds used about 167, over the 12-per-build cap through retries). Top up before more photography.

**Open items from wave 2:** a native read of the Arabic on the abaya store and the law firm demos and the Malayalam on the Kerala demos; the jeweller's name on Sijilat (the clinic's and the brokerage's fictional staff now use a first name and an initial, after the wave 2 review, so no full name can match a real practitioner or broker); the clinic hero photo shows a weathered wall (a cleaner one failed when credits ran out).

## 7. Industry website pages (28 Oct 2026)

The founder, 28 Oct, morning: "based on these websites, plan seo pages like how we did for crm, then make that live too". The software proposals (`/proposals/<slug>`) sell one product per industry; these pages are their website counterpart: one page per industry that sells a website for that kind of business, with the concept builds as live samples.

**The fourteen pages**, at the root like the country pages (no "-company-" in the slug, so the geo-cap rule never reads them as location pages):

| Page | Head term | Samples (concept builds) |
|---|---|---|
| `/car-rental-website-design` | car rental website design | Leyl (Dubai), Rawahil (Riyadh), Sanbouk (Kuwait) |
| `/college-website-design` | college website design | Ilanchira College (Kochi), Corvale College Dubai |
| `/school-website-design` | school website design | Lanternfield International School (Abu Dhabi) |
| `/coaching-centre-website-design` | coaching centre website design | Padavu Entrance Academy (Calicut), Fasht Institute (Bahrain) |
| `/construction-website-design` | construction company website design | Matanah (Jeddah), Qirmiz (Doha), Hasik Engineering (Muscat), Mukhappu Homes (Calicut) |
| `/real-estate-website-design` | real estate website design | Lintel (Dubai), Mukhappu Homes (Calicut) |
| `/restaurant-website-design` | restaurant website design | Fustuq (Dubai) |
| `/hotel-website-design` | hotel website design | Fazayah (Salalah) |
| `/clinic-website-design` | clinic website design | Thelima Polyclinic (Kochi) |
| `/jewellery-website-design` | jewellery website design | Dayyin Jewellers (Manama) |
| `/law-firm-website-design` | law firm website design | Bunood Legal (Doha) |
| `/gym-website-design` | gym website design | Shadd Athletic Club (Kuwait) |
| `/travel-agency-website-design` | travel agency website design | Marhala Travels (Kerala) |
| `/ayurveda-website-design` | ayurveda website design | Pathila Ayurveda House (Kerala) |

**What each page carries** (`src/content/industry-web/<key>.ts`, type in `index.ts`, layout `IndustryWebPage.tsx`): the buyer's question and an intro; six to eight needs, each with the feature we build and what the owner gets, sourced where it is a rule; the site map we usually build; notes for the UAE, Saudi Arabia, the other Gulf markets and Kerala where they differ, sourced; the concept builds as labelled samples (never clients) and real client work only where it exists, in its case study's words; prices from `prices.ts` in every currency the row sets (the dinar figures included), with the tax and quote note; included and not included; five process steps; informational FAQs beside the Calicut team block; further reading and dated sources. Schema: Service (areaServed India and the six Gulf countries), BreadcrumbList, FAQPage for informational answers only.

**Gate** (`gates.ts` `industryWebPageIndexable`): six needs or more, three dated https sources or more, a site map of six pages or more, four FAQs or more, a price row, and a concept build or real work to show. These are not location pages, so no local-proof rule applies.

**Twin guard:** the fourteen join `IT_PAGES` (`scripts/lib/it-lint.mjs` `INDUSTRY_WEB_PAGES`), so seo-lint runs the sibling overlap (max 20% shared 8-word sequences) and unique-facts (5 or more) checks across them, the IT pages and the country pages; the price rows, the team block and the samples note are marked `data-lint-template`. Their copy is price-linted like a service page (`pricePagePath`).

**Links in:** sitemap-services.xml, llms.txt ("Websites by industry"), a "By industry" list on `/projects`, each concept write-up ("what goes into car rental websites"), and a new FAQ on `/services/web-development` ("Do you build websites for my industry?") linking all fourteen.

**How it was run:** two workflows of seven pages each (writer, then an adversarial reviewer who re-read at least four cited sources and two sister pages and rewrote anything templated), then the lead's build, lint, tests, a desktop and phone check and a release review before the push.

**Release checks (28 Oct, 10:40 to 11:50):**
- A release review: seven fact checkers (two pages each, the six highest-stakes claims per page re-read at source), an SEO and doorway lens and a code lens, every high or medium finding put to a skeptic. 44 confirmed, 3 refuted.
- A device audit of the production build (Chrome, Galaxy S24 at 360 px and a 1366 px laptop): no overflow, overlap, console error, broken image or layout shift; only phone tap targets under 44 px (fixed). Then a design review of the full-page shots by six reviewers with skeptics: 88 confirmed, 3 refuted.
- A fix pass by ten fixers with strict file ownership (seven page pairs, the template, the shared components and the hub, the posts and docs), an integrator, and a completeness critic that found all 48 high and medium findings resolved; its few regressions were fixed by the lead.
- What changed, in short: needs became a short headline plus a `why` (the fact-checked wording moved word for word); price rows hold each currency with its figure on phones; one At a glance layout (Samples and Team rows on every page); grids sized by count; a single client project gets the feature layout; source dates never break; the hero title spans both columns (PageHero `wideTitle`); several claims narrowed to what their sources say; the construction post moved to "contractor website prequalification" so it no longer competes with /construction-website-design; the car rental and school posts link their industry pages; "complete website" overclaims about concept builds removed site-wide (they are working homepages). A new scripts/industry-web.test.mjs keeps the registry, the lint lists and the content rules in step.
- Lead decisions: the KHDA school advertisement fee stays AED 120 (AED 100 application plus the AED 20 knowledge and innovation fee, KHDA's service page, last updated 3 July 2026; a reviewer's "AED 100" was wrong); no new prices (store rows keep their four currencies, with a note on pages that also print dinars).

**Follow-ups, outside this release:** the footer wordmark dot's glow and the CTA collage crops (site-wide; the founder's no-AI-look rule); the hero wall's colour tile (inset, caption, colour per page); the Sanbouk cover cropped through its stats strip; a different phone screen for single-build walls; a picture aside for the /projects hero; dinar figures for the store rows (a pricing decision for the founder); shorter hero summaries on phones.

