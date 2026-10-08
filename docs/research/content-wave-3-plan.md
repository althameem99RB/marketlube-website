# Content wave 3: packaging design and website development

**Written 7 Oct 2026** by the wave 3 strategist session, on branch `posts/wave3` (from `redesign/midnight` 04afa41, which equals the live site: 63 posts, all published). **For:** the writers of wave 3 (start at §7), the lead who changes the money pages (§5, §6) and the founder (§11). **Status:** planned. Nothing here is written or live. **Raw evidence:** `docs/research/content-wave-3-evidence.json` (every autocomplete list, the Trends series and the zajel.com crawl rows quoted below).

**The brief.** The founder, 7 Oct 2026 (verbatim): "im getting enquiries for packaging design from seo search results, already. So help me rank on that keyword better. product designing agency in kerala, or india, or product or ecommerce products designing, fsscai approved product designing requirements blog, etc, find best volume keywords, etc then help me rank on that keyword. Also, i want you to focus on website development projects ranking as well, zajel.com is live now, using our codes from the vercel link that i gave you, so you can check the real link too. before planing blogs check existing blogs, published and yet to be published ones, then create the new ones, planned thoroughly. plan and create next 10 high quality blogs, 2026 guide etc."

## In one minute

- **Packaging.** The query to win is the one he is already getting leads from: **"packaging design company in kerala"**, with **"product packaging design company in kerala"** and **"label design"** beside it. They belong to `/services/packaging-design`, so the page changes first (§5): title "Packaging & Label Design Company in Kerala", an honest "FSSAI approved?" FAQ, a "product design?" FAQ and a reading list of the new posts. In Kerala, Google Trends shows people search "label design" more than "packaging design" (§3.1). "Product design agency kerala" is the wrong head term: in Kerala it means industrial design and courses (§3.1).
- **One fix on an existing post matters most:** `packaging-design-kerala-gulf` declares the keyword "packaging design Kerala", the money page's own query. It is a Gulf labelling guide and should say so (§9, fix 1).
- **ZAJEL.** zajel.com is live on the code we built (Next.js, 26 pages in its sitemap, read 7 Oct 2026). But every page's canonical, `og:url`, JSON-LD id, the sitemap and robots.txt point at `http://localhost:3000`; the old site's URLs answer 404; `www` serves a duplicate; plain `http` doesn't answer; and the customs portal link has gone from the footer (§6.2). Those are fixed first, in ZAJEL's build, before we send anyone to the site as proof. Then the case study drops "launching soon", links zajel.com, and stops saying the site is bilingual until an Arabic version exists (§6.3).
- **Web pages.** "Website development company" has out-searched "web design company" in India since 2022 (Trends), so the web pillar's title becomes "Website Design & Development Company in Kerala" (§6.4). The Calicut web page planned in `SEO-KEYWORDS.md` (Phase 0) now meets its proof gate and should be built: autocomplete returns ten Calicut variants of "website development company" (§6.5).
- **Ten new posts (§7):** six packaging (cost, product label design, FSSAI packaging regulations, process, food packaging design, e-commerce packaging) and four web (logistics website design on ZAJEL, a redesign SEO checklist on our own relaunch, maintenance cost, corporate website examples we built). Each owns one intent that no money page, live post or draft owns (§2, §7).
- **Publish one a day** once written, packaging first; the two ZAJEL-led posts wait for the zajel.com fixes (§8).

## Contents

1. How this was researched
2. Inventory: who owns what today
3. Keyword research
4. The chosen primary queries
5. The packaging money page
6. ZAJEL and website development
7. The ten posts
8. Publish order and dependencies
9. Quick fixes to existing posts
10. Off-page actions
11. Open questions for the founder (each defaulted)
12. Considered and not planned
13. Registry changes to make when the posts are written

---

## 1. How this was researched

- **No paid keyword tool.** There are no search volumes here. Demand is shown three ways, all free: Google autocomplete, Google Trends and reading the results pages.
- **Autocomplete:** `suggestqueries.google.com` with `gl=in` (India) and `gl=ae` (UAE), `hl=en`, 7 Oct 2026, 15:00 to 15:20 IST: 126 packaging seeds, 87 extra packaging and regulation seeds, 83 web seeds, 39 e-commerce and redesign seeds (India) and 38 seeds for the UAE. Autocomplete says people type a phrase; it does not say how many.
- **Google Trends:** India (`IN`), Kerala (`IN-KL`) and the UAE (`AE`), weekly, 1 Oct 2021 to 31 Oct 2025, read 7 Oct 2026. **We stop at October 2025 on purpose:** from the week of 2 to 8 November 2025 Trends jumps three to five times on unrelated marketing phrases at once, a sampling change, not demand (`docs/research/education-keywords-2026-10.md` §1). Figures below are yearly averages of the index; "2025" is January to October. Terms in one request share one scale; numbers from two requests are compared only through a term both share, and then only roughly.
- **Results pages:** the session's search tool, 7 Oct 2026. Its backend is US-located, not Google India, Kozhikode or Dubai, so the "who ranks" lines show the kind of page that ranks, not positions (`SEO-KEYWORDS.md` evidence caveat).
- **zajel.com:** `curl` from Calicut, 7 Oct 2026, 15:10 to 15:25 IST: the home page, 25 inner pages, `robots.txt`, `sitemap.xml`, 13 old-site and probe URLs, response headers and the home page's scripts. No browser was opened. The PageSpeed Insights API refused both runs (its shared daily quota was used up), so there are no lab or field speed figures; time to first byte comes from `curl`.
- **The repository, 7 Oct 2026:** the front matter and H2s of all 63 posts in `src/content/blog`; the drafts in `docs/drafts/` (B1, B2, B3, B4 and the A13 and A21 patches; B5 went live on 7 Oct); `SEO-BLOG-PLAN.md`; `SEO-KEYWORDS.md`; `content-wave-2-plan.md` (§3 cross-domain rules: xale.in owns education CRM intents, none of which wave 3 touches); `services.ts`; `projects/real.ts`; `case-studies.ts`; `brand-studies.ts`; `reading.ts`; `looks.ts`; `service-meta.ts`; `CONSENT-REGISTER.md`; `CONTENT-AUTHORING.md`; `CUTOVER-RUNBOOK.md`; `docs/research/zajel.md`.
- **Rule kept throughout:** the old preview address of the ZAJEL website is never written here. Only zajel.com.

## 2. Inventory: who owns what today

**Posts.** 63 are live (24 dated 29 Sep, 1 on 5 Oct, 1 on 6 Oct, 37 on 7 Oct 2026). Not yet published: the drafts B1 `nextjs-vs-wordpress-kerala-business`, B2 `marketlube-relaunch-seo-log` (a skeleton), B3 `freelancer-vs-agency-kerala`, B4 `web-design-companies-kerala` (pilot buying guide), and the A13 and A21 seasonal patches. Planned but unwritten: B6 to B10 and B12 (cost posts waiting on price bands, and the Gulf NRI property post).

**Packaging today.** Six live posts name `packaging-design` in their front matter: A3 `branding-cost-india`, A23 `packaging-design-kerala-gulf`, A24 `rebrand-vs-refresh`, C20 `how-to-start-a-food-brand`, C21 `fssai-labelling-requirements`, C28 `brand-guidelines-examples`. Only A23 and C21 are about packaging; the other four mention it.

**Web today.** Thirteen live posts name `web-development`; the ones about building websites are A2 `website-development-cost-kerala`, C14 `landing-page-checklist`, C25 `arabic-english-website-design`, A19 `shopify-vs-woocommerce-india`, C10 `pwa-vs-native-app` (UI/UX), C24 `outsource-software-development-india-uae` and C11 `how-to-choose-software-development-company`.

### 2.1 Packaging and product design: owner of each query

| Query (and close variants) | Owner today | Note |
|---|---|---|
| packaging design company in kerala · product packaging design company in kerala · best / top packaging design company in kerala · packaging design kerala · label design kerala · food label design company in kerala | `/services/packaging-design` | Money page. **Conflict:** A23's front matter also declares `keyword: "packaging design Kerala"` (§9, fix 1) |
| packaging design company in dubai · packaging design agency dubai | `marketlube.ae` (later) | One sentence on `.in` only (`SEO-KEYWORDS` §0 rule 4) |
| packaging design cost / price / charges in india · label design cost in india | nobody | A3 has an H3 saying packaging is outside a branding quote; A23 prices Gulf adaptations; the service page has one planning-range FAQ. **W1** |
| fssai labelling regulations · fssai label requirements · front of pack labelling india | C21 | Keeps them. Its design H2 stays; fix 2 in §9 adds a label layout template and an "approval" FAQ |
| fssai label format · fssai label template · fssai logo size on label | C21 (implicitly) | Fix 2 in §9: a template, not a new post |
| fssai packaging regulations · fssai packaging material · food packaging regulations in india · epr for plastic packaging | nobody | **W3** |
| product label design · label design for products / food / ayurvedic / cosmetics | nobody | **W2** |
| packaging design process · packaging design brief | nobody | A23's step list is Gulf-only; the service page's process is the pitch. **W4** |
| food packaging design · packaging design for food products · spice / snack / pickle packaging design · food packaging design trends 2026 | nobody | §G slug `spice-packaging-design-guide` folds in here. **W5** |
| ecommerce packaging design · d2c packaging design · unboxing experience packaging | nobody | **W6** |
| uae food labelling requirements · gso labelling · dubai municipality label assessment | A23 | A23's real intent; fix 1 makes it its keyword |
| how to start a food brand in india | C20 | Unchanged |
| branding cost in india · logo design cost | A3 (B9 planned for logo) | Unchanged |
| product design agency / company in kerala | nobody | Mixed intent (industrial design, courses, UI). **Not targeted**; one honest FAQ on the money page (§5) |

### 2.2 Website development: owner of each query

| Query (and close variants) | Owner today | Note |
|---|---|---|
| web design company kerala · website development company in kerala · best / top web design company in kerala | `/services/web-development` | Title change in §6.4 |
| website development company in calicut · web design company calicut · web designing company in calicut | `/web-design-company-calicut` (planned Phase 0, **not built**) | §6.5: build it now |
| website development company in kochi | none (Kochi pages are gated) | Not planned |
| ecommerce website development company in kerala | `/services/ecommerce-development` | Unchanged |
| website development cost in kerala / india | A2 | Unchanged; its maintenance FAQ links W9 |
| top web design companies in kerala (list) | B4 draft | Unchanged |
| next js vs wordpress | B1 draft | Unchanged |
| website relaunch seo (our own log) | B2 draft | Unchanged; W8 is a checklist, B2 a monthly diary |
| arabic website design | C25 | Fix 7 in §9 |
| landing page checklist | C14 | Unchanged |
| outsource software development to india | C24 | Unchanged |
| logistics website design · courier website design | nobody | **W7** |
| website redesign seo checklist · redesign website without losing seo | nobody | **W8** |
| website maintenance cost in india | nobody (A2 has a one-line FAQ) | **W9** |
| corporate website design examples | nobody | **W10** |
| website development company dubai · website development cost in dubai | `marketlube.ae` (later) | Not on `.in` |
| zajel case study · zajel courier | `/case-studies/zajel` | §6.3 |

## 3. Keyword research

### 3.1 Packaging and product design

**Google Trends, India, yearly average of the weekly index (one request: the five terms share a scale).**

| Term | 2021 (Oct to Dec) | 2022 | 2023 | 2024 | 2025 (Jan to Oct) |
|---|---:|---:|---:|---:|---:|
| packaging design | 36.7 | 49.6 | 56.5 | 69.0 | 78.5 |
| label design | 28.6 | 38.5 | 42.6 | 48.6 | 54.6 |
| product packaging design | 0.4 | 3.1 | 4.8 | 5.4 | 6.0 |
| food packaging design | 0.5 | 1.1 | 1.4 | 1.4 | 1.4 |
| fssai label | 0.0 | 0.2 | 0.3 | 0.4 | 0.3 |

- **"packaging design" rose every year in India**, from 49.6 in 2022 to 78.5 in 2025 (up about 58%; the 2021 figure covers only October to December). The founder's enquiries ride a growing search.
- **In Kerala, "label design" beats "packaging design".** Kerala request: label design 1.7, 3.4, 4.6 and 3.3 in 2022 to 2025 against packaging design 1.4, 2.1, 1.7 and 0.0 (both small; "product design" is 46 to 48 in the same request). So the money page's title should carry "Label".
- **"fssai packaging" is searched more than "fssai labelling".** "fssai packaging" sits at 2.4 to 3.3 against "packaging design" at 36.7 to 78.5 in one request (about 1 to 24 in 2025); "fssai labelling" sits at 0.3 to 0.5 against "packaging design" at 9.5 to 20.1 in another (about 1 to 40). Roughly 1.7 times. That is the founder's "fssai approved" search, and C21 doesn't answer it.
- **"epr registration"** 1.9 to 3.3 against "packaging design" 14.4 to 20.1 (2023 to 2025): plastic packaging rules are a live worry for brand owners.
- Price, cost and "company" phrases are below Trends' floor (0.0 to 1.2) but are rich in autocomplete: long tail, high intent.

**Autocomplete, India (7 Oct 2026), the lists that decided the plan.**

| Seed | What Google suggests |
|---|---|
| packaging design company in kerala | packaging design company in kerala · **product packaging design company in kerala** · **best packaging design company in kerala** · top packaging design company in kerala · packaging companies in kerala |
| packaging design kerala | packaging design kerala · packaging design company in kerala · packaging design services in kerala · packaging design price in india · packaging design price list |
| packaging design company in calicut / kozhikode / trivandrum / thrissur / malappuram | nothing · **package design company kochi** for Kochi |
| label design company in kerala | **food label design company in kerala** · label design cost in india · label design price |
| packaging design cost in india | product packaging design cost in india · average packaging design cost in india · box packaging design price in india · packaging design price in india |
| packaging design charges / price | packaging design charges in india · product packaging design price in india · packaging design price list · packaging design quotation sample |
| label design cost | label design cost in india · product label design cost in india |
| product label design | ai free · designer near me · templates · **price** · ideas · software · **size** |
| label design for products | label design for food products · **for masala products** · for herbal products · **for ayurvedic products** · for cosmetics products · for beauty products |
| fssai packaging | fssai packaging and labelling regulations 2026 · fssai packaging regulations (2018, 2025, 2024, 2020) · fssai packaging requirements · **fssai packaging material** · fssai regulations for packaging material · fssai license for packaging material |
| fssai approved | fssai approved food colours · **fssai approved labs** · fssai approved lab list · fssai approved products list · fssai approved label · fssai product approval process |
| fssai label | fssai label format · fssai label format pdf download · fssai label template · fssai logo size on label · fssai veg logo size · fssai new labeling rules 2027 |
| epr for plastic packaging | epr guidelines · epr portal · epr certificate · **epr registration for plastic packaging** |
| packaging design process | packaging design process steps · pdf · flowchart · product packaging design process |
| packaging design brief | template · generator · examples · pdf · creative brief · product packaging design brief |
| packaging design for | food products · dry fruits · makhana · **spices** · cookies · saree · perfume |
| food packaging design | ideas · templates · agency · **trends 2026** · mockup |
| spice / masala / banana chips / pickle packaging design | ideas · template · mockup · size · pouch design · jar and bottle design |
| ayurvedic packaging design | ayurvedic packaging design agency · ayurvedic product packaging design · ayurvedic oil and soap packaging design |
| d2c packaging | d2c packaging solutions · d2c packaging design · d2c brand packaging |
| ecommerce packaging design | (only itself) |
| unboxing experience | unboxing experience packaging · examples · design · ideas |
| product design agency in kerala | product design companies in kerala · product designer description |
| product design company in kerala | **industrial design company in kerala** · product packaging design company in kerala |
| product design kerala | **industrial design kerala** · **product design courses / colleges in kerala** · product design jobs / internship in kerala |

**What "product design" means to Kerala searchers.** Industrial design and mould design (Top Tech Eng Packaging, Kottayam; GFA, Kochi, "Product Design and Packaging Design"), courses and colleges, and jobs. The only packaging meaning comes through "product packaging design company in kerala". UI product design is a third meaning that our `/services/ui-ux-design` already covers. **Decision:** we use "product packaging" (title, H1 and copy) and answer "Do you do product design?" honestly on the money page; we never claim industrial or mould design.

**What "FSSAI approved" means to searchers.** Approved labs, colours, ingredients and product lists, the product approval process and "fssai approved label". FSSAI publishes standards and approves some products and labs; the brief for W3 asks the writer to confirm on fssai.gov.in that FSSAI does not pre-approve label or pack artwork, and to say so plainly. The honest phrase for our work is "designed to the FSSAI rules", never "FSSAI approved".

**Results pages (US-located search tool, 7 Oct 2026).** "packaging design company in kerala": a KSIDC article, five IndiaMART pages for one Ernakulam firm (Design & Communication), DesignRush's package design list, a packaging machinery firm. No agency page with real packs and a clear Kerala promise in the results the tool showed: **a winnable results page** for a money page with proof. Kerala firms that appear for product packaging: GFA (Kochi), Design Seeds (Calicut), Bytset (Kerala), Brands N Codes (Malappuram). "packaging design cost in india 2026": global guides in US dollars (4over4, ManyPixels, Branded Agency); **no rupee guide** among them. "FSSAI packaging regulations 2018": the regulation PDF, FSSAI news packs, consultancies (Food Safety Helpline, Lexplosion, ChemLinked); no designer's guide with the 2025 amendment. "packaging design process steps": global agency and tool blogs (Filestage, SmashBrand, Deuce, Catalpha); nothing Indian with FSSAI, printers and barcodes.

**UAE.** "packaging design company in dubai", "packaging design agency dubai", "packaging design uae" exist; they belong to `marketlube.ae` later. Strong UAE demand for A23's real topic: **"dubai municipality label assessment / approval / food label requirements / registration"**, "uae labelling requirements", "uae food labelling regulations", "gso labelling requirements" (fix 1 in §9).

### 3.2 Website development

**Google Trends, India (two requests sharing "website development company").**

| Term | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---:|---:|---:|---:|---:|
| website development company | 20.4 | 23.7 | 21.1 | 26.6 | 31.0 |
| web design company | 29.6 | 27.8 | 23.4 | 23.0 | 24.9 |
| website maintenance | 12.6 | 13.3 | 11.5 | 13.5 | 15.1 |
| website development cost | 1.1 | 4.1 | 4.4 | 5.1 | 4.8 |
| website redesign | 0.0 | 1.6 | 1.8 | 2.3 | 3.1 |
| corporate website | 12.4 | 16.9 | 16.4 | 18.0 | 22.1 |
| website requirements | 11.6 | 18.9 | 16.9 | 15.2 | 20.1 |
| logistics website | 3.6 | 6.7 | 6.9 | 7.2 | 8.8 |
| next js development | 0.0 | 0.0 | 0.1 | 0.3 | 0.1 |

- **"website development company" overtook "web design company" in 2022** and the gap widened to 2025. The pillar's title should lead with both words (§6.4).
- **"website maintenance" is about half of "website development company"**, the biggest non-company web term we tested: W9.
- **"logistics website" keeps rising** (6.7 in 2022 to 8.8 in 2025, up about 31%): W7.
- "corporate website" and "website requirements" are big but noisy (brand navigation, "website requirements for ...").
- In the UAE, "web design" leads (52.1 in 2025) and "website development" rose (10.9 to 18.8, 2024 to 2025); both are `.ae` intents.

**Autocomplete, India (7 Oct 2026).**

| Seed | What Google suggests |
|---|---|
| website development company in kerala | website design company in kerala · best · ecommerce · **shopify** · top · best ecommerce · best website design · top website designing · web development companies in kerala |
| website development company in calicut | website design company in calicut · website development company in kozhikode · best · **cms website development company in calicut** · ecommerce · top · website design and development company in calicut · best website design company in calicut |
| web designing company in calicut | web development company in calicut · ... · creative web design companies in calicut · leading web development company in calicut (10 variants) |
| website development company in kochi | website design company in kochi · best · ecommerce |
| logistics website design | template · ideas · figma · inspiration · **logistics web design** · transport website design · **best logistics website design** |
| courier website design | delivery website design · courier service website design · **courier tracking website design** · best courier website design |
| logistics company website | template · design · **examples** · ui design · transport company website |
| website development for logistics company | **website design for logistics companies** |
| website redesign | services · case study · rfp · **cost** · examples · before and after |
| website redesign seo | **website redesign seo checklist** · **redesign website without losing seo** · **does website redesign affect seo** |
| website migration | **website migration seo checklist** · website migration checklist · plan · plan template |
| website maintenance cost in india | **per month** · **per year** · **annual maintenance cost** · wordpress · ecommerce · website creation and maintenance cost |
| website maintenance | services · cost · **hsn code** · **sac code** · **tds rate** · charges |
| corporate website examples | business website examples · company website examples · **best corporate website examples** · **corporate website design examples** |
| website requirements document | template · example · pdf · specification |
| next js development company | india · in dubai · in pune (no Kerala suggestion) |

**UAE (gl=ae).** "web design company dubai" (top, best, firm, ecommerce; named Dubai agencies), "website design dubai price", "website development cost in dubai", "website maintenance dubai / services / company", "next js development company in dubai", "logistics website design" and "courier website design" (the same lists as India). The hire and price intents belong to `.ae`; the logistics and courier design intents are global and W7 can take them from `.in`.

**Results pages (US-located tool, 7 Oct 2026).** "website development company in calicut": TechBehemoths' Calicut web development list, company sites (Adox, Codeneos, Wisbato, Artifitia, Noviindus), GoodFirms and an achisystems listicle. Directories rank, so the TechBehemoths action in §10 matters. "logistics website design examples": templates and inspiration lists (Webflow, TemplateMonster, Zarla, Subframe); **no team writing about a live logistics site it built**. "website redesign without losing SEO": seo.com, element8 (a Dubai agency), Tvisha (Hyderabad), Carril, Makesite; generic checklists, none from a launch with its checks published.

## 4. The chosen primary queries

| Owner | Primary query | Evidence (7 Oct 2026) | Why it's winnable |
|---|---|---|---|
| `/services/packaging-design` | packaging design company in kerala | Autocomplete self-suggests, plus product, best and top variants; the founder's enquiries | Results show IndiaMART and directories, not agencies with real packs |
| `/services/packaging-design` | product packaging design company in kerala | Autocomplete under both "packaging design company in kerala" and "product design company in kerala" | Same page; carries the founder's "product designing" |
| `/services/packaging-design` | label design (Kerala) · food label design company in kerala | Trends Kerala: label design > packaging design; autocomplete | Title gains "Label" |
| W1 | packaging design cost in india | Seven cost and price variants in autocomplete | No rupee guide in the results |
| W2 | product label design | Trends India label design 54.6; autocomplete price, size, product types | Label printers and template sites rank; no Indian guide across food, cosmetics and Ayurveda |
| W3 | fssai packaging regulations | Trends 1.7× "fssai labelling"; ten autocomplete variants | Results are PDFs and consultancies; the 2025 amendment is barely covered |
| W4 | packaging design process | Autocomplete: steps, pdf, flowchart, brief | Global blogs only |
| W5 | food packaging design (India) | Autocomplete: food products, spices, snacks, pickles, trends 2026 | Category plus Kerala audit is unique |
| W6 | ecommerce packaging design | Founder's phrase; d2c and unboxing variants | Weakest demand of the ten; Proteinuts pack and store make it ours |
| `/services/web-development` | website development company in kerala · web design company kerala | Trends: "website development company" leads since 2022 | Existing P1 pillar |
| `/web-design-company-calicut` (to build) | website development company in calicut · web design company calicut | Ten Calicut variants in autocomplete | Gate met (§6.5) |
| W7 | logistics website design | Trends 6.7 (2022) to 8.8 (2025); India and UAE autocomplete | Templates rank; we have a live 26-page logistics site |
| W8 | website redesign seo checklist | Autocomplete: checklist, without losing seo, migration checklist | Our own relaunch with its published checks |
| W9 | website maintenance cost in india | Trends about half of "website development company"; per month, per year, AMC | Commercial; A2 answers it in one line only |
| W10 | corporate website design examples | Trends "corporate website" 16.9 (2022) to 22.1 (2025); examples variants | Examples we built, each checked on the day |

## 5. The packaging money page (`/services/packaging-design`)

Read 7 Oct 2026 in `src/content/services.ts` (lines 250 to 296), `looks.ts` and `reading.ts`. Today: title "Packaging Design Company in Kerala: Food & FMCG" (47), H1 "Packaging design company in Kerala for food & FMCG brands", six deliverables, four process steps, six FAQs (two informational), hero wall of Tea Today and Proteinuts, no lead case study (`caseStudy: null`), the brand studies strip (Ynad Mount Resort and Tagus Global list packaging), related reading C21, A23, C20, A3.

**Proof we can show (real work only, as published):** Proteinuts (`/work/proteinuts-packaging`: logotype, tub label system, flavour colour coding, product renders, truck livery, billboard, product film; and `/work/proteinuts-ecommerce`, the store "matched to the Proteinuts packaging system"); Tea Today (`/work/tea-today-packaging`: cups, burger and snack boxes, paper snack bags, wrapping paper, delivery box; GCC, never "UAE"); the Ynad Mount Resort guest amenities and Tagus Global cartons in their brand studies; Evergreen's brochures (print). The Healthy Sugar Company: we built its first store, on Shopify, and gave inputs on its WooCommerce store (founder, 7 Oct 2026). The founder also reports its launch creatives and packaging design as ours; its /work page lists them as reported by our team, but no packaging picture of ours is published, so posts make no HSC packaging claim.

**Changes (in order of value):**

1. **Title:** "Packaging & Label Design Company in Kerala" (42 characters, so " | Marketlube" fits). Evidence: Kerala Trends (label > packaging) and "food label design company in kerala". "Food & FMCG" moves to the H1 kicker and the meta.
2. **H1 kicker:** "Product packaging and label design company in Kerala" (52). It carries "product packaging design company in kerala" and the place, as the H1 rule requires.
3. **Meta description:** "Packaging design company in Kerala for food, FMCG and D2C brands: product packs, FSSAI labels, pouches, boxes and Gulf packs, as for Proteinuts. Get a quote." (157)
4. **Summary:** keep, adding "product packaging" and "labels" in the first sentence and "for brands selling in shops, online and in the GCC".
5. **Deliverables:** rename "Pack & label design" to "Label design to FSSAI rules" (body: "Labels laid out to the FSS Labelling and Display Regulations and Legal Metrology rules, checked by your food technologist before print"); add one line to "3D renders & mock-ups": "and the listing images marketplaces ask for". No new deliverable we can't prove.
6. **FAQs (hiring questions are unmarked; the regulation answer is informational):**
   - "Is your label design FSSAI approved?" (informational, after W3's writer confirms the facts): "FSSAI doesn't approve label or pack designs before print. It sets the rules, and food safety officers check packs in the market. We lay out the mandatory details to the FSS (Labelling and Display) Regulations, 2020 and the Legal Metrology rules, and your food technologist or a lab checks the artwork before the run." Links C21.
   - "Do you do product design as well as packaging?" (unmarked): "We design the packaging, labels and renders for physical products, and the interface for digital ones through our UI/UX team. We don't do industrial or mould design."
   - "Can you design packaging for products sold on Amazon, Flipkart or your own store?" (unmarked): Proteinuts' tubs and store as the example; links W6.
   - The cost FAQ keeps its ranges **after** the reconciliation in §11 Q2, and links W1.
   Six FAQs today plus three = nine; drop or merge "Do you also design catalogues and print collateral?" into the deliverable if the page feels long.
7. **Proof:** link `/work/proteinuts-ecommerce` from the proof row (pack and store as one system). Upgrade `/work/proteinuts-packaging` into the page's lead case study **only if** the founder sends three facts we don't have (photos of printed tubs, where they sell, the year); otherwise leave `caseStudy: null` (one intent, one URL).
8. **Images:** alt text and captions name the format and job ("peanut butter tub label with a flavour colour band", "takeaway snack bag"), not keywords.
9. **Schema:** no change needed. The page already emits Service (with `serviceType`, `areaServed` and an OfferCatalog of the deliverables) and FAQPage for the informational answers; the new FAQ joins it.
10. **Related reading** (`reading.ts`): picks W1, C21, W2, W4; fallbacks A23, C20, A3 (each pick takes its place on its day).
11. **Internal links into the page:** from W1 to W6 (first link within 150 words), A23, C20, C21, A3's packaging H3, C28, `/industries/fmcg-food-brands` and `/industries/retail-ecommerce` (its "Packaging that sells on a screen" deliverable).
12. **Keyword map:** update the `SEO-KEYWORDS.md` row: primary "packaging design company kerala"; also "product packaging design company in kerala", "label design kerala", "food label design company in kerala", "package design company kochi" (one sentence only if a real Kochi packaging client exists; none today).

**Not doing:** a Calicut or Kochi packaging page (no Calicut demand in autocomplete; Kochi has one suggestion and no Kochi packaging client); "product design" in the title (wrong intent); "FSSAI approved" anywhere.

## 6. ZAJEL and website development

### 6.1 What is live on zajel.com (read 7 Oct 2026, 15:10 to 15:25 IST, `curl` from Calicut)

| Item | What we read |
|---|---|
| Home | 200. Title "Courier, Freight & Logistics in the UAE \| Zajel"; description "Same-day courier, international shipping, air, sea and land freight, customs clearance and warehousing across the UAE and to 195 countries. Book, track and ship with Zajel." H1 "Intelligent Movement, Nationwide and Beyond" (twice in the HTML) |
| Stack | `x-powered-by: Next.js`, prerendered pages (`x-nextjs-cache: HIT`), gzip; no Vercel headers, so it appears to be self-hosted by ZAJEL |
| Pages | 26 URLs in `sitemap.xml`: home, domestic-courier, international-courier, air-freight, sea-freight, land-freight, customs-clearance, warehouse, ecommerce, projects, business-solutions, individual-solutions, industry, secure-solutions, secure-gov, secure-id, secure-docs, secure-mail, send-shipment, track, quotation, about, network, careers, support, faq. Also `/login` and `/legal` (privacy and terms). `/contact` 307 to `/support`; `/blog` 307 to `/#news` |
| Titles | One per page, for example "Customs Clearance UAE \| Zajel", "Warehousing Services in Dubai \| Zajel", "Air Freight Forwarding in the UAE \| Zajel", "Courier Rate Calculator \| Zajel", "Shipping FAQ UAE \| Freight & Logistics Questions \| Zajel" |
| Copy | 240 to 1,850 words a page (home about 830); "195 countries" on the international and network pages ("195 countries and 500+ destinations") |
| Schema | Organization (legal name ZAJEL Courier Services, founded 2008, Dubai and Abu Dhabi addresses, +971600531111, contact point in English and Arabic) and WebSite on every page; FAQPage on `/faq` |
| Languages | English only: `lang="en"`, no Arabic text in the 30 pages read, `/ar` and `/en` 404, no `hreflang` |
| Speed signals | Time to first byte 0.31 to 0.50 s on most pages (1.2 s once on `/about`); HTML 14 to 43 KB compressed; home loads 15 scripts and 3 stylesheets, about 315 KB compressed; hero image preloaded with a responsive `srcset`; 24 of 30 images lazy-loaded. No PageSpeed or field data (API quota) |
| Links out | LinkedIn (zajel-logistics-services), Instagram (zajel_official), YouTube (@zajel_official), X (zajelcs), App Store, Google Play. No Marketlube credit |

### 6.2 Defects to fix in ZAJEL's build first (our code; priority order)

These are in the site we built, so they are ours to fix, and they decide whether zajel.com can be shown as proof of "built for search".

1. **Canonical, `og:url`, `og:image`, `twitter:image`, every JSON-LD `@id` and `url`, all 26 sitemap `<loc>` entries and `robots.txt` (`Host` and `Sitemap`) say `http://localhost:3000`.** The site URL was never set for production. Set it in ZAJEL's production environment (whatever variable the code reads for `metadataBase` and the sitemap) to `https://zajel.com`, rebuild and redeploy. Google can't use a sitemap whose URLs sit on another host, and a canonical pointing at localhost is worse than none.
2. **Old-site URLs answer 404:** `/AboutUs/Index`, `/Services/Moresrv`, `/Services/domestic`, `/Services/OtherServices`, `/Home/Index`, `/ContactUs/Index`; `/Tracking/` goes 308 to `/Tracking`, which is 404. Add permanent redirects (in `next.config` or the proxy) to the new pages, from a list built from ZAJEL's Search Console "Pages" export and the Wayback index, as we did for marketlube.in (`CUTOVER-RUNBOOK.md` §9).
3. **`https://www.zajel.com` serves the same pages with 200**, no redirect. Redirect `www` to the apex (permanent), or the reverse; one host only.
4. **`http://zajel.com` doesn't answer** (port 80 timed out after 75 s). Answer on port 80 with a permanent redirect to `https`. Add `Strict-Transport-Security` once that works.
5. **The customs portal is no longer linked.** The old zajel.com footer linked it as "Customs Submission"; the new pages read on 7 Oct have no link to it (the portal itself still answers 200). Put the link back in the footer, or tell us it was dropped on purpose (our case study says it is linked: §6.3).
6. **Two H1s on the home page** (likely a desktop and a phone copy). One H1.
7. **Sitemap `lastmod`** is the build time for every URL. Use real dates or leave it out.
8. **A public image named after the tool that made it** (`/ChatGPT-Image-Sep-16-2026-10_20_26-AM.webp`, preloaded on the home page). Rename it to what it shows.
9. **zajel.ae** fails TLS ("unrecognized name"). If ZAJEL owns it, point it at zajel.com with a redirect and a valid certificate.
10. When an Arabic version ships: `/ar/...` pages, `hreflang` pairs and `lang="ar" dir="rtl"` (C25's checklist).

**How to check:** run our own `scripts/agent-tools/cutover-check.sh` logic against zajel.com (hosts, redirects, robots, sitemap host, canonical), then ZAJEL submits the sitemap in its Search Console and requests indexing of the home and the five main service pages. Owner: the lead with whoever deploys ZAJEL's server (§11 Q3).

### 6.3 The ZAJEL case study (`src/content/case-studies.ts`, the `zajel` entry)

Today it says the website "launches soon", that "today's zajel.com is still the older site", that the screens were "captured from the new website's preview", that the site "is designed for English and Arabic", and that the portal is "linked from zajel.com as Customs Submission". Changes, **after** fixes 1 to 5 above are live:

1. **Status and facts:** "Status: Ongoing: portal, app and the new zajel.com live" (date checked). Remove "launching soon" from the facts, the hero caption, the gallery note and the presence note.
2. **Website chapter:** "We designed and built ZAJEL's new website, live at zajel.com since <launch date, founder>." Keep the description of the first screen and the page-per-service structure (verified 7 Oct: 26 pages, each service with its own title). Replace "It is designed for English and Arabic; the screens here are the English version" with "zajel.com is in English today" until `/ar` exists (§11 Q4). Add a visible "Visit zajel.com" link (the entry already carries `url` and `urlLabel`).
3. **Portal chapter:** "Live, linked from zajel.com (checked 30 Sep 2026)" becomes true again only if fix 5 restores the link; otherwise "Live; its sign-in page checked <date>". Never print the portal's subdomain.
4. **SEO chapter:** "we claim no rankings while the new site is still a preview" becomes "the new site went live in October 2026; we'll publish its search results here once there are some to show, with dates". Only after fix 1. Track "zajel", "zajel courier", "customs clearance uae", "warehousing services in dubai" from Dubai in the rank tracker (new rows) once `.ae` tracking exists, or by hand monthly.
5. **Captures to redo from zajel.com** (muted Chromium only, at most two browsers at once, viewport only): the scroll loops at 1440 × 810 and 390 × 693 at 2x; stills at 1440 × 900 and 390 at 2x of home, customs-clearance, international-courier (it now says 195 countries, and our alt text says "200+": fix it), quotation, track, send-shipment, secure-solutions (its hero failed on 30 Sep: check it now), business-solutions. Captions say "zajel.com, captured <date>".
6. **Entity `sameAs`:** use the profiles zajel.com links today (LinkedIn zajel-logistics-services, Instagram zajel_official, YouTube @zajel_official, X zajelcs) in place of the older handles, after checking each is ZAJEL's own.
7. **`modified`** to the change day, and a new constant for the website captures' date (keep `ZJ_CHECKED` for the Google Maps counts, which were read on 30 Sep).
8. **Consent register** (`CONSENT-REGISTER.md` §1, the ZAJEL row): "the new website we built, live at zajel.com (checked <date>)" in place of "preview address never shown"; new facts read from zajel.com are `public` reads; a launch date or timeline from the founder is `reported`. Ask 12 (ZAJEL's written approval) now also asks for a footer credit and a Clutch review (§10).
9. **Posts that mention ZAJEL's site:** C25 says it "launches soon" and C11 says the portal is linked from zajel.com: fixes 7 and 8 in §9.

### 6.4 `/services/web-development`

1. **Title:** "Website Design & Development Company in Kerala" (46, fits with " | Marketlube"). **H1 kicker:** "Website design and development company in Kerala". Evidence: §3.2 (Trends crossover in 2022; ten autocomplete variants of "website development company in kerala"). Update the `SEO-KEYWORDS.md` row to name both primaries.
2. **Meta description** (after the ZAJEL fixes): "Website development company in Kerala: fast Next.js and WordPress sites for India and Gulf brands, like zajel.com and Clarix, built for search and leads." (153)
3. **Proof:** add `"zajel"` to `PROOF["web-development"]` in `service-meta.ts` (first, ahead of DiYES, Luxart and Yesjay); the lead stays Clarix (it carries published rankings) until zajel.com has been indexed for a month, then the founder can make ZAJEL the lead. Swap one hero-wall cell (Moto Craze) for a live zajel.com capture.
4. **FAQ "Do you build websites for Dubai and GCC companies?"** names zajel.com, and stops promising Arabic sites until one is live (today it says "We build English and Arabic (right-to-left) websites"; C25 itself says our published Arabic work is design). Suggested: "Yes. We built zajel.com, a 26-page logistics site for a Dubai courier, in Next.js, and we plan Arabic (right-to-left) versions with native writers." Founder's call (§11 Q4).
5. **An AMC H2 or deliverable** ("Website care and maintenance"), which the keyword map already lists, linking W9.
6. **Related reading:** picks A2, W8, W7, W10; fallbacks C14, C25, A19.
7. **`/services/ui-ux-design`:** add the ZAJEL website beside its app and portal in the proof; reading picks add W7.

### 6.5 Build `/web-design-company-calicut` now

`SEO-KEYWORDS.md` §1.3 plans it (Phase 0) with a gate of three real projects with a verified Calicut or Malabar client location. On file: **Luxart Builders** (Calicut, HiLITE Business Park; site designed and built), **Hiline Developers** (its live title reads "Construction Company in Calicut, Kerala"; our first site for it), **Skymark Education** (head office Manjeri, Malappuram district; website on `/work`), and **Clarix Education** (offices in Kochi and Calicut; site with CMS). That is four. Autocomplete gives ten Calicut variants (§3.2) and the results page is directories plus small firms. Title "Web Design Company in Calicut (Kozhikode)" (41), as planned. While it is unbuilt, the pillar can't take Calicut in its title (rule 2), so these queries have no owner. Founder input: confirm the four client cities (the old PENDING #5).

## 7. The ten posts

Rules from `content-wave-2-plan.md` §2 apply unchanged: title is the H1 (≤ 60, no "best", "top" or "#1"); a `> **Quick answer:**` block; a disclosure line where we sell the thing; the first money-page link within 150 words; 1,500 to 2,500 words; H2s as buyer questions; informational FAQs only; one first-party element; facts with their labels; Indian English; no em dashes; growth partner, never studio. Links to a sibling that isn't live yet render as plain text until its day (`CONTENT-AUTHORING.md` §9), so writers may include them.

### Summary table

| # | Slug | Title (characters) | Primary query | Money page (first link) | First-party element | Consent |
|---|---|---|---|---|---|---|
| W1 | `packaging-design-cost-india` | Packaging Design Cost in India (2026 Price Guide) (49) | packaging design cost in india | `/services/packaging-design` | Our published planning ranges; Proteinuts' scope itemised (no price); a dated survey of public Indian price pages | Proteinuts (deliverables only) |
| W2 | `product-label-design` | Product Label Design: A 2026 Guide for Indian Brands (51) | product label design | `/services/packaging-design` | Proteinuts' tub label system and Tea Today's lid and sticker roundel; a container-to-label worksheet | Proteinuts, Tea Today |
| W3 | `fssai-packaging-regulations` | FSSAI Packaging Regulations 2026: Materials and Plastics (56) | fssai packaging regulations | `/services/packaging-design` | A who-checks-what table (brand owner, designer, printer, lab); our pre-press checks for the plastic marking and QR space | none |
| W4 | `packaging-design-process` | Packaging Design Process: From Brief to Print (45) | packaging design process | `/services/packaging-design` | Our four steps with Tea Today's range rollout and Proteinuts' concept-to-livery; a brief template and an artwork sign-off sheet | Tea Today, Proteinuts |
| W5 | `food-packaging-design` | Food Packaging Design in India: A 2026 Guide (44) | food packaging design | `/services/packaging-design` | A dated audit of Kerala spice, snack and pickle packs on public listings; Proteinuts' flavour system | Proteinuts |
| W6 | `ecommerce-packaging-design` | E-commerce Packaging Design for D2C Brands in India (51) | ecommerce packaging design | `/services/packaging-design`, then `/services/ecommerce-development` | Proteinuts' tubs, renders and store as one system; a thumbnail test of our own renders | Proteinuts |
| W7 | `logistics-website-design` | Logistics Website Design: What Courier Sites Need (49) | logistics website design | `/services/web-development` | zajel.com, which we built, read on the day; a dated feature check of UAE courier sites | ZAJEL |
| W8 | `website-redesign-seo-checklist` | Website Redesign Without Losing SEO: A Checklist (48) | website redesign seo checklist | `/services/web-development` | marketlube.in's relaunch: the URL map and the launch-day checks we ran | none (ours) |
| W9 | `website-maintenance-cost-india` | Website Maintenance Cost in India (2026 Guide) (46) | website maintenance cost in india | `/services/web-development` | What running marketlube.in involves (services and their list prices); a maintenance task worksheet | none (ours) |
| W10 | `corporate-website-design-examples` | Corporate Website Design Examples: Sites We Built (49) | corporate website design examples | `/services/web-development` | Seven sites we built, each read on the day | ZAJEL, Clarix, Yesjay, Luxart, Hiline, Skymark, DiYES (case-study facts only) |

### W1 · `packaging-design-cost-india`

- **Title:** Packaging Design Cost in India (2026 Price Guide) (49). Promotes the §G slug `packaging-design-cost-india` (it waited on price bands; the default in `SEO-BLOG-PLAN.md` §H, market ranges with a method, applies).
- **Primary:** packaging design cost in india. **Secondary:** packaging design price in india · product packaging design cost in india · average packaging design cost in india · packaging design charges in india · box packaging design price in india · label design cost in india · product label design cost in india · packaging design price list · packaging design quotation sample. **Evidence:** autocomplete (§3.1); below Trends' floor (long tail); results show only US-dollar guides.
- **Intent:** cost (informational, pre-hire).
- **No cannibalisation:** A3 prices brand identities and says packaging is extra (its H3 links here); A23 keeps Gulf adaptation costs (its cost H2 links here for India); the service page's cost FAQ is one line and links down.
- **Links:** `/services/packaging-design` first; `/services/branding`; siblings A3, A23, C20, W2, W4, C21.
- **First-party:** (1) the planning ranges the service page publishes, once reconciled with A23 (§11 Q2); (2) Proteinuts' launch system itemised as a scope example (logotype, tub label system, flavour colour coding, renders, truck livery, billboard, product film), **no price attached to Proteinuts**; (3) a public price survey: every Indian packaging designer, agency or marketplace that publishes rupee prices and that the writer can find on the day, alphabetical, each with link and date, no verdicts, a method box.
- **Sources:** the providers' price pages (dated); GST on design services (the CBIC rate schedule, 18%: verify the SAC); GS1 India's barcode fees (a line item brands forget); IP India trade mark fees (link C28 and A3 rather than repeat); printing is outside the scope and says so.
- **Outline:** How much does packaging design cost in India in 2026? · What does each price band include? · Label, pouch, box or a full range: how do costs compare? · What isn't in a design quote (printing, plates and cylinders, barcodes, photography, the regulatory check)? · What makes a quote go up or down (SKUs, structure, languages, renders, rounds of changes)? · Freelancer, contest site or agency: what do you get for the money? · How do you brief for an accurate quote? (short; W4 owns the brief) · FAQ: How much does a label design cost in India? Is GST charged on packaging design? Do we pay again for every flavour? How long does packaging design take? Who owns the artwork files?
- **Byline:** fidal-p (default; approved by the founder, 7 Oct 2026). **Front matter:** category `branding-and-design`; services `packaging-design`, `branding`; industries `fmcg-food-brands`, `retail-ecommerce`. **Refresh:** cost class (6-monthly) and year in title (by 15 Jan 2027).

### W2 · `product-label-design`

- **Title:** Product Label Design: A 2026 Guide for Indian Brands (51).
- **Primary:** product label design. **Secondary:** label design for products · label design for food products · product label design size · product label design ideas · label design for masala products · label design for ayurvedic products · label design for cosmetics products · how to design a label for a product · product label design price (one line, links W1). **Evidence:** Trends India "label design" 38.5 (2022) to 54.6 (2025); Kerala label design > packaging design; autocomplete (§3.1).
- **Intent:** how to design a physical product label: size, stock, finish, layout per container, where the legal panel goes, across food, cosmetics and Ayurveda.
- **No cannibalisation:** C21 owns what FSSAI requires; W2 links C21 for every food rule and covers non-food regimes in one table with official links. The money page owns "label design company" and "food label design company in kerala". "fssai label format" stays with C21 (fix 2).
- **Links:** `/services/packaging-design` first; siblings C21, W4, W1, A23 (Arabic labels), C28.
- **First-party:** Proteinuts' tub label system (white tub, a colour band per flavour, as published) and Tea Today's roundel "sized for lids, stickers and box tops" (as published); a container-to-label worksheet we draw (jar, bottle, tub, pouch, sachet: label shape, wrap, where the legal panel and coding patch sit); our pre-press checks from the service page.
- **Sources:** FSS (Labelling and Display) Regulations, 2020, Version VIII (via C21); Legal Metrology (Packaged Commodities) Rules, 2011 (principal display panel and minimum letter sizes); the Cosmetics Rules, 2020 labelling rule (CDSCO); Drugs Rules, 1945, rule 161 for Ayurvedic, Siddha and Unani medicines (AYUSH); GS1 India barcode size and quiet-zone guidance. Writers open each on the day and quote it as it reads.
- **Outline:** What makes a product label work on a shelf and a screen? · How do you size a label for a jar, bottle, tub or pouch? · Which label stock and finish suits which product? · Where do the legal details go on a small label? · How do food, cosmetic and Ayurvedic labels differ? · What does a printer need from your label file? · FAQ: What size should a product label be? What is the best material for food labels? Can a label be only in Malayalam? Do cosmetics need a manufacturing licence number on the label? How much does label design cost?
- **Byline:** fidal-p. **Front matter:** category `branding-and-design`; services `packaging-design`; industries `fmcg-food-brands`, `beauty-wellness`. **Refresh:** year in title.

### W3 · `fssai-packaging-regulations`

- **Title:** FSSAI Packaging Regulations 2026: Materials and Plastics (56).
- **Primary:** fssai packaging regulations. **Secondary:** fssai packaging requirements · fssai packaging rules · fssai packaging material · fssai regulations for packaging material · fssai packaging regulations 2018 · fssai packaging and labelling regulations (answered by explaining the split) · food packaging regulations in india · food grade packaging material in india · epr registration for plastic packaging (one H2) · newspaper food packaging ban · printing ink for food packaging · the founder's "fssai approved" (one H2). **Evidence:** Trends 1.7× "fssai labelling" (§3.1); autocomplete; results are PDFs and consultancies.
- **Intent:** what the law says about the package itself (materials, inks, plastics, marking), not the label.
- **No cannibalisation:** C21 owns the label (W3 sends label readers there in its first screen); W5 owns design choices; A23 owns GSO.
- **Links:** `/services/packaging-design` first ("we design packs to these rules; the printer certifies the material"); siblings C21, C20, W5, W2, A23.
- **First-party:** a who-checks-what table (brand owner: licence and EPR registration; designer: artwork, marking space, printed side away from food; printer or converter: materials and inks to the listed standards, test reports; lab: migration tests): our position, labelled as such; the artwork checks we add for the plastic marking and QR space.
- **Sources (open each on the day; dates as read):** FSS (Packaging) Regulations, 2018 (FSSAI's latest compendium); FSS (Packaging) First Amendment Regulations, 2025 (recycled PET; in force from 28 March 2025 as reported: confirm on fssai.gov.in); FSSAI's draft amendment of October 2025 on PFAS and BPA in food-contact materials (check whether it has been finalised); the schedules naming the Indian Standards (IS 15495 for printing inks, IS 9833 for colourants in plastics, the plastics specifications); FSSAI's advisories on newspaper use; Plastic Waste Management Rules, 2016 and amendments (EPR guidelines 2022; the 2024 amendment on marking: producer, importer or brand owner name and registration number, and a barcode or QR code from 1 July 2025, as reported: confirm in the Gazette or on CPCB's site); CPCB's EPR portal; FSSAI's list of notified and NABL-accredited labs. **Fact to settle before writing:** whether FSSAI pre-approves any label or pack artwork (expected: no; product approval is a separate route for non-specified foods) and whether packaging material makers need FSSAI registration (autocomplete asks "fssai license for packaging material").
- **Outline:** Which rules govern food packaging in India, and what happened to the 2011 packaging and labelling regulations? · What must every food package meet? · Which materials and inks are allowed, and to which standards? · What changed in 2025 and 2026? · What must plastic packaging print under the EPR rules? · Is there such a thing as FSSAI-approved packaging? · What should a brand owner ask the printer for? · FAQ: Can food be wrapped in newspaper? Is recycled plastic allowed for food in India? Does a small food brand need EPR registration? Does FSSAI approve packaging designs? What does food grade packaging mean?
- **Law rule:** quote the official text, link it, say plainly when to ask a food regulatory consultant.
- **Byline:** althameem-ali (C21's author). **Front matter:** category `branding-and-design`; services `packaging-design`; industries `fmcg-food-brands`. **Refresh:** year in title; check the PFAS and BPA draft quarterly.

### W4 · `packaging-design-process`

- **Title:** Packaging Design Process: From Brief to Print (45).
- **Primary:** packaging design process. **Secondary:** packaging design process steps · product packaging design process · packaging design brief · packaging design brief template · packaging design brief examples · packaging design checklist · packaging artwork approval process · packaging design requirements. **Evidence:** autocomplete; global blogs only in the results.
- **No cannibalisation:** A23's steps are for Gulf export; the service page's four steps are the pitch and link down; C20's checklist is business order (licence, store, ads), not design steps.
- **Links:** `/services/packaging-design` first; siblings W1, W2, C21, C28, A23.
- **First-party:** our four steps (shelf audit, concepts, range rollout, pre-press) and timelines from the service page; Tea Today's range rollout across cups, burger and snack boxes, bags, wrapping paper and the delivery box; Proteinuts from logotype to renders, livery and film; an on-page brief template and an artwork sign-off sheet.
- **Sources:** GS1 India; C21 for the legal panel; FSSAI's e-commerce display rule (regulation 4(2)) for listing artwork.
- **Outline:** What are the steps, and how long does each take? · What goes in a packaging design brief? (the template) · What happens in a shelf and marketplace audit? · How many concepts, and how do you judge them (the two-metre test, the thumbnail test)? · How does a range roll out across sizes and formats? · What happens in pre-press? · Who signs off the artwork, and how? · FAQ: How long does packaging design take? What should I send a packaging designer? What is a dieline? Who checks the legal text? What files do I get at the end?
- **Byline:** fidal-p. **Front matter:** category `branding-and-design`; services `packaging-design`, `branding`; industries `fmcg-food-brands`, `restaurants-cafes`. **Refresh:** evergreen, checked yearly.

### W5 · `food-packaging-design`

- **Title:** Food Packaging Design in India: A 2026 Guide (44).
- **Primary:** food packaging design (India). **Secondary:** packaging design for food products · food packaging design ideas · food packaging design trends 2026 · packaging design for spices · masala packaging design · snack packaging design · banana chips packaging design · pickle packaging design · tea packaging design · packaging design for small business. **Evidence:** autocomplete; "food packaging design" is small in Trends (1.1 to 1.4) but its category modifiers are many. Retires the §G slug `spice-packaging-design-guide` into this post.
- **No cannibalisation:** C20 (launch order), C21 (label rules), W3 (material law), W2 (labels), W6 (selling online), A23 (Gulf). W5 owns design choices by food category and format.
- **Links:** `/services/packaging-design` first; `/industries/fmcg-food-brands`; siblings C20, C21, W3, W2, W6, A23.
- **First-party:** an audit, on the writing day, of about 30 packs from about 10 Kerala spice, snack and pickle brands on public marketplace listings: format, what the front panel carries, where the veg mark sits, languages, number of claims, photo or illustration. Reported as counts, no brand criticised, method box, date. Proteinuts' flavour colour coding as the range example.
- **Sources:** our audit; C21 and W3 for rules; FSSAI's e-commerce advisory of 3 Dec 2024 (shelf life at delivery); the 2025 recycled PET amendment and the plastic marking rules (via W3). "Trends" means rule and channel changes we can source, never invented style trends.
- **Outline:** What does a food pack have to do in 2026? · Which format suits which food (pouch, jar, tub, carton, tin, sachet)? · What did our audit of Kerala spice and snack packs find? · How do you design a range so flavours read at a glance? · How do you design for a kirana shelf and a quick-commerce thumbnail at once? · What is changing for food packs in 2026? · FAQ: What is the best packaging for spices? How do you make a snack pack stand out? Should a Kerala food brand use Malayalam on the pack? How many SKUs should launch first?
- **Byline:** fidal-p. **Front matter:** category `branding-and-design`; services `packaging-design`, `branding`; industries `fmcg-food-brands`. **Refresh:** year in title.

### W6 · `ecommerce-packaging-design`

- **Title:** E-commerce Packaging Design for D2C Brands in India (51).
- **Primary:** ecommerce packaging design (the founder's own phrase). **Secondary:** d2c packaging design · d2c brand packaging · unboxing experience packaging · unboxing packaging design · mailer box design · packaging for online business · amazon listing images requirements (one H2) · product listing images. **Evidence:** the weakest of the ten: "ecommerce packaging design" suggests only itself, "d2c packaging" and "unboxing experience" suggest packaging variants. It is in the plan because the founder asked for it and Proteinuts makes it ours; it publishes late.
- **No cannibalisation:** A19 (platform), C20 (which channel), A2 and the e-commerce page (building the store). W6 is the pack and listing visuals for online sale.
- **Links:** `/services/packaging-design` first, `/services/ecommerce-development` second; `/industries/retail-ecommerce`; siblings W5, C20, A19, W2, W4.
- **First-party:** Proteinuts' tubs, renders and the store "matched to the Proteinuts packaging system", mobile first (both `/work` pages, as published); a thumbnail test we run on our own Proteinuts renders at listing sizes; the retail page's "Packaging that sells on a screen" rule.
- **Sources:** Amazon's and Flipkart's public product image guidelines (dated); FSSAI regulation 4(2) and the 3 Dec 2024 e-commerce advisory; the Legal Metrology declarations for e-commerce listings (Packaged Commodities Rules, the e-commerce rule: verify the number).
- **Outline:** How is selling online different for a pack? · How do you design a pack that reads as a thumbnail? · What do Amazon and Flipkart ask of listing images? · How do you design the outer box and the unboxing? · What must an online listing show by law? · How do the pack, the renders and the store stay one brand? · FAQ: Do D2C brands need special shipping boxes? What size should product images be? Are 3D renders allowed as main images? Is an unboxing insert worth it?
- **Byline:** fidal-p. **Front matter:** category `branding-and-design`; services `packaging-design`, `ecommerce-development`; industries `retail-ecommerce`, `fmcg-food-brands`. **Refresh:** guide, quarterly (marketplace rules change).

### W7 · `logistics-website-design`

- **Title:** Logistics Website Design: What Courier Sites Need (49).
- **Primary:** logistics website design. **Secondary:** courier website design · website design for logistics companies · logistics company website examples · courier service website design · courier tracking website design · transport company website design · freight forwarding website design · logistics web design. **Evidence:** Trends India "logistics website" 6.7 (2022) to 8.8 (2025); the same autocomplete lists in India and the UAE; results are templates.
- **No cannibalisation:** `/case-studies/zajel` is the brand page (ZAJEL's own name); C25 owns Arabic; C24 outsourcing; C14 landing pages. W7 owns how to build a site for this industry.
- **Links:** `/services/web-development` first; `/case-studies/zajel`; `/services/ui-ux-design`; `/digital-marketing-agency-dubai`; siblings C25, C24, W8, W10.
- **First-party:** zajel.com, read on the writing day: 26 pages in the sitemap, tracking by AWB in the first screen, the rate calculator, send-a-shipment and track pages, one page per service with its own title, the phone shortcut bar, an FAQ page with FAQPage markup, Next.js; plus a dated feature check of about eight UAE courier and freight sites (public pages only, alphabetical, neutral: tracking above the fold, rate calculator, online booking, Arabic version, WhatsApp, a page per service).
- **Gate:** §6.2 fixes 1 to 5 live, and the founder's OK to name the site in a post (§11 Q3). A reader who opens zajel.com's source must not find localhost.
- **Sources:** zajel.com; Google Search Central (Organization structured data; FAQ rich results limits since August 2023; site names); web.dev Core Web Vitals; UAE PDPL basics for tracking and booking forms (link, not legal advice).
- **Outline:** What do people come to a logistics website to do? · What belongs in the first screen? · Which pages does a courier or freight site need? · How should tracking, quotes and booking work on a phone? · How does a logistics site earn trust (government work, licences, certifications, reviews)? · What does search need (a page per service, titles, schema, Arabic)? · How did UAE courier sites compare in our check? · FAQ: What features should a courier website have? Should tracking live on the website or an app? Does a logistics site need Arabic in the UAE? How long does a logistics website take to build?
- **Byline:** althameem-ali. **Front matter:** category `websites-and-ecommerce`; services `web-development`, `ui-ux-design`; industries none (no logistics slug). **Refresh:** guide, quarterly (re-read zajel.com).

### W8 · `website-redesign-seo-checklist`

- **Title:** Website Redesign Without Losing SEO: A Checklist (48).
- **Primary:** website redesign seo checklist. **Secondary:** redesign website without losing seo · does website redesign affect seo · website redesign seo · website migration seo checklist · website migration checklist · website redesign checklist. **Evidence:** autocomplete; Trends "website redesign" 1.6 to 3.1; results are generic checklists.
- **No cannibalisation:** B2 (draft) is our monthly results diary ("website relaunch seo"); B1 is the platform choice; A2 prices builds (its planned redesign-cost H2 stays there); the web page's FAQ "Will a website redesign hurt our Google rankings?" is the hire answer and links down.
- **Links:** `/services/web-development` first (its "Website redesign" deliverable); `/services/seo`; siblings A2, B1 and B2 when live, C14, C16.
- **First-party:** marketlube.in's relaunch on 2 Oct 2026, ours: the old site answered 200 on every path (soft 404s); the URL map (`CUTOVER-RUNBOOK.md` §9); the host, redirect, robots, sitemap and canonical checks we ran (`scripts/agent-tools/cutover-check.sh`, all passing on launch day); IndexNow and Search Console steps; a printable checklist. One common mistake written generically, never naming a client: a canonical, sitemap or robots file that still points at a development address because the production site URL was never set.
- **Sources:** Google Search Central (site moves with URL changes; redirects and Google Search; canonicalisation; build and submit a sitemap; robots.txt); Bing's IndexNow documentation; our runbook.
- **Outline:** Does a redesign hurt SEO? · What should you record before you start? · How do you map old URLs to new ones? · What must be right on launch day (redirects, canonicals, robots, sitemap, analytics)? · What did we check on launch day for marketlube.in? · What do you watch in the first 30 days? · Which mistakes cost the most? · FAQ: Will changing my website affect my Google ranking? Do I need 301 or 308 redirects? How long does Google take to settle after a redesign? Should I change URLs in a redesign?
- **Byline:** althameem-ali. **Front matter:** category `websites-and-ecommerce`; services `web-development`, `seo`. **Refresh:** evergreen; add B2's results when it is live.

### W9 · `website-maintenance-cost-india`

- **Title:** Website Maintenance Cost in India (2026 Guide) (46).
- **Primary:** website maintenance cost in india. **Secondary:** website maintenance cost per month in india · website maintenance cost per year in india · website annual maintenance cost india · wordpress website maintenance cost in india · ecommerce website maintenance cost in india · website maintenance charges · website maintenance sac code and tds (one H2). **Evidence:** Trends "website maintenance" about half of "website development company"; autocomplete.
- **No cannibalisation:** A2 prices the build (its maintenance FAQ links here); the web page owns "website maintenance company kerala" (hire, the AMC H2 in §6.4); `/services/it-support` owns managed IT.
- **Links:** `/services/web-development` first; `/services/it-support`; siblings A2, B1 when live, A19, W8.
- **First-party:** what running marketlube.in involves: the services we use and their public list prices on the day (hosting plan, domain, analytics, uptime monitor), our own maintenance tasks with hours (a weekly, monthly and quarterly worksheet). List prices only, never invoices (§11 Q7). Market ranges with a method: public AMC price pages, dated.
- **Sources:** hosting and platform price pages (dated); a registrar's `.in` renewal price; WordPress plugin licence prices; GST on IT services (CBIC; verify the SAC); TDS on contract and professional payments (Income-tax Act sections; verify which applies). Say when to ask an accountant.
- **Outline:** How much does website maintenance cost in India in 2026? · What does maintenance actually include? · WordPress, Shopify or a custom Next.js site: how do running costs differ? · What does it take to run our own site? · An AMC or pay as you go? · What should a maintenance contract say? · How are GST, SAC and TDS handled on maintenance invoices? · FAQ: How much is a website AMC per year? Do I need maintenance for a small static site? Who should own the hosting account? What happens if I stop paying for maintenance?
- **Byline:** althameem-ali. **Front matter:** category `websites-and-ecommerce`; services `web-development`, `it-support`, `ecommerce-development`. **Refresh:** cost class, 6-monthly; year in title.

### W10 · `corporate-website-design-examples`

- **Title:** Corporate Website Design Examples: Sites We Built (49). The V1 pattern ("SaaS Explainer Video Examples: 10 We Made for Xale").
- **Primary:** corporate website design examples. **Secondary:** corporate website examples · best corporate website examples · business website examples · company website examples · b2b website design examples · corporate website design ideas. **Evidence:** autocomplete; Trends "corporate website" 16.9 (2022) to 22.1 (2025). Global results are listicles of famous brands; we win on "examples from India and the Gulf, with why each decision was made".
- **No cannibalisation:** the case studies own each client's name; B4 owns the list of companies; the web page owns the hire intent.
- **Links:** `/services/web-development` first; each example links its case study; siblings W7, W8, A2, C14.
- **First-party:** seven sites we built, each read on the writing day: zajel.com (logistics, UAE), clarixeducation.com (education consultancy, Next.js, rankings as published), yesjay.in (CA firm, 14 service pages, our footer credit), luxartbuilders.com (builder, projects grouped by architect, WhatsApp enquiry), hilinedevelopers.com (builder), skymark.in (study abroad), DiYES's admissions page. Only facts the case studies publish, plus dated public reads.
- **Gate:** a site goes in only if its live state is one we'd sign today. On 7 Oct, skymark.in's title was "Skymark" with no canonical and luxartbuilders.com's was "Luxart": fix with the client first, or show those two without any search claims (§11 Q8). zajel.com waits for §6.2.
- **Outline:** What makes a corporate website work in 2026? · Seven examples we built (an H3 each: who it's for, what the first screen does, the structure, one decision we'd make again) · What do these sites have in common? · What should a corporate site include? (checklist) · FAQ: How many pages does a corporate website need? What should a company website's home page show? Should a corporate site be on WordPress or custom? How long does a corporate website take?
- **Consent:** one `CONSENT-REGISTER.md` §7 row naming the seven clients, "only facts already published in the case studies, plus dated public reads".
- **Byline:** althameem-ali. **Front matter:** category `websites-and-ecommerce`; services `web-development`, `ui-ux-design`; industries `education`, `real-estate`, `construction-interiors`. **Refresh:** guide, quarterly (re-read every site).

## 8. Publish order and dependencies

One post a day once written (the founder's daily pattern; he can say "publish all" again). Packaging leads, because it already brings enquiries.

| Day | Post | Waits on | If it isn't ready |
|---|---|---|---|
| 1 | W1 cost | §11 Q2 (ranges; default applies) | none |
| 2 | W3 FSSAI packaging regulations | the two facts to settle in its brief | none |
| 3 | W2 product label design | none | none |
| 4 | W4 process | none | none |
| 5 | W8 redesign SEO checklist | none | none |
| 6 | W7 logistics website design | §6.2 fixes 1 to 5 live; founder's OK | swap with W5 |
| 7 | W5 food packaging design | the listing audit on its writing day | none |
| 8 | W10 corporate examples | §6.2; §11 Q8 | swap with W6 |
| 9 | W6 e-commerce packaging | none | none |
| 10 | W9 maintenance cost | §11 Q7 (default applies) | none |

The money-page changes in §5 and §6.4 ship with Day 1 (they don't wait for posts). The ZAJEL case-study changes in §6.3 ship as soon as §6.2 is live, independent of W7.

## 9. Quick fixes to existing posts

Each fix changes `updated` only when the content really changes, with a changelog line (`CONTENT-AUTHORING.md` §6). A link alone doesn't.

1. **A23 `packaging-design-kerala-gulf`:** change `keyword: "packaging design Kerala"` to `keyword: "uae food labelling requirements"`, so the post stops claiming the money page's query. Add an H2 "How does Dubai Municipality's label assessment work?" (UAE autocomplete: label assessment, approval, food label requirements, registration; source: Dubai Municipality's and Montaji's own pages, read on the day). Its cost H2 links W1 for India and its ranges match the service page after §11 Q2. Link W4 from its step list.
2. **C21 `fssai-labelling-requirements`:** add an FSSAI label layout template (autocomplete: "fssai label format", "fssai label template", "fssai label format pdf download"), the FSSAI logo and veg-mark sizes if the regulation sets them, and an FAQ "Does FSSAI approve label designs?" (after W3 settles the fact). Link W3 from "Which rules govern food labels in India?" and W2 from its design H2.
3. **C20 `how-to-start-a-food-brand`:** link W1 from "What does a launch kit look like?", W3 and W2 from the pack H2, W6 from the store H2.
4. **A3 `branding-cost-india`:** the "Packaging and labels" H3 links W1.
5. **C28 `brand-guidelines-examples`:** the packaging H2 links W4.
6. **A2 `website-development-cost-kerala`:** the maintenance FAQ links W9; the quote H2 links W8 for redesigns; once §6.2 is live, the custom Next.js row can cite zajel.com as a live Next.js build.
7. **C25 `arabic-english-website-design`:** it says ZAJEL's new website "is designed for English and Arabic and launches soon". As of 7 Oct 2026 it is live in English only. Rewrite the sentence to the facts (§11 Q4). **Accuracy fix: do it now.**
8. **C11 `how-to-choose-software-development-company`:** its ZAJEL bullet says the portal is "live and linked from zajel.com as Customs Submission (checked 30 September 2026)". The new zajel.com has no such link. Change to "live (checked <date>)", or keep it if §6.2 fix 5 restores the link. **Accuracy fix.**
9. **C24 `outsource-software-development-india-uae`:** "designed and built its new website" can add "now live at zajel.com" after §6.2.
10. **Reading lists (`reading.ts`):** packaging (§5 item 10), web development (§6.4 item 6), UI/UX (adds W7), e-commerce (adds W6 ahead of A13), `/industries/fmcg-food-brands` (W5, W1, C21, C20) and `/industries/retail-ecommerce` (W6 replaces C13 in the picks).
11. **Industry copy:** `/industries/fmcg-food-brands` links W5 and W3 from its "Packaging that wins the aisle" deliverable; `/industries/retail-ecommerce` links W6 from "Packaging that sells on a screen" (`CopyLink`, held until each post's day).

## 10. Off-page actions

| Action | Why (evidence) | Owner, when |
|---|---|---|
| **TechBehemoths:** add the Packaging Design and Web Development categories to the planned profile (SEO-V2 §5 #5), Calicut, three portfolio items each (Proteinuts, Tea Today, a brand study; ZAJEL, Clarix, Luxart) | Its Calicut web development list ranks for our Calicut query (§3.2); it has per-city packaging lists (a Kannur page with three firms is in the search index; the pages answered 403 to our fetch on 7 Oct, so counts are unverified) | Team, with the settled name, address and phone |
| **Clutch:** add Packaging Design and Web Development service lines and the same portfolio items | Clutch's India packaging list appears in the Kerala packaging results; the profile exists with 0 reviews | Team; reviews come from the kit's one ask (D6) |
| **ZAJEL:** ask for a footer credit ("Website by Marketlube", linking `/case-studies/zajel`) and a Clutch review, with ask 12 | zajel.com has no credit today; a UAE logistics site linking to our proof page | Founder, after §6.2 |
| **Behance:** publish Proteinuts packaging and Tea Today packaging as two projects linking their `/work` pages; **Dribbble:** pack renders | Free; "behance" appears in packaging and listing-design autocomplete; galleries are searched by brand owners | Team; SEO-V2 #15's paid galleries rule stays (pay only for a `rel="sponsored"` link) |
| **DesignRush** package design list | Appeared in the Kerala packaging results | Team; citations wave 2, free listing only |
| **Google Business Profile:** add "Packaging design", "Label design" and "Website development" as services with one-line descriptions; post Proteinuts and Tea Today images | Local packaging and web searches | Founder, **after the edit pause ends (about 10 Oct)**; no category or name change |
| **Printers and converters we work with:** a "design partner" line on their sites | Packaging buyers ask printers for designers | Only for real relationships; founder names them |
| **LinkedIn:** the founder posts each wave 3 post in its week | `CONTENT-AUTHORING.md` §9 distribution | Founder |
| IndiaMART free listing | IndiaMART pages rank for "packaging design company in kerala" | **Default: no** (a manufacturers' marketplace, poor fit for a growth partner); founder can reverse |

## 11. Open questions for the founder (each defaulted)

1. **Which page or search brings the packaging enquiries?** Default: we read Search Console (Performance, queries containing "packag" and "label", pages) and GA4 landing pages for the WhatsApp and form events ourselves, with the access already in althameem99@gmail.com, and adjust §5.
2. **Packaging prices.** The service page says ₹20,000 to ₹40,000 for one SKU and ₹75,000 to ₹3 lakh for a range; A23 says ₹40,000 to ₹1.5 lakh for a first bilingual SKU and ₹1.5 to ₹5 lakh for a 5 to 10 SKU system; timelines differ too (3 to 5 weeks against 6 to 10). Default: the service page's ranges are ours; A23 keeps its higher figures only as the bilingual Gulf case and says why; W1 quotes the service page.
3. **ZAJEL's site fixes (§6.2).** Who deploys zajel.com, and may we push the fixes? Default: we fix the code and send ZAJEL's IT the environment variable, the redirect list and the server redirects to apply; the case-study changes, W7 and W10's ZAJEL part wait until a re-read shows them live.
4. **Arabic on zajel.com.** Planned, and when? Default: every page of ours says "zajel.com is in English today" until `/ar` exists; the web page's Gulf FAQ stops promising Arabic builds (§6.4 item 4).
5. **ZAJEL footer credit and Clutch review.** Default: asked with ask 12 after the fixes.
6. **Proteinuts.** Photos of the printed tubs, where they sell, the year, and whether the store is live (and its address). Default: posts use only what the `/work` pages publish; no case study.
7. **W9.** May the post list the services we pay for to run marketlube.in, at public list prices? Default: yes, list prices only, no invoices.
8. **W10.** Which built sites may we show, and shall we offer Skymark and Luxart a title and canonical fix? Default: include only sites that pass our check on the day; the others link to their case studies without search claims.
9. **The Calicut web page (§6.5).** Confirm Luxart, Hiline, Skymark (Manjeri) and Clarix (Calicut office) as the four location proofs. Default: build it with those four.
10. **Bylines.** Default: packaging posts fidal-p (as A23; Fidal's bylines approved by the founder, 7 Oct 2026), W3 and the web posts althameem-ali (as C21 and the software posts).

## 12. Considered and not planned

| Topic | Decision | Why |
|---|---|---|
| "product design agency / company kerala" as a page or post | Not targeted | Industrial design, courses and jobs (§3.1); one money-page FAQ |
| Packaging pages for Calicut or Kochi | No | No Calicut suggestions; one Kochi suggestion and no Kochi packaging client |
| FSSAI label format / template as its own post | Into C21 (fix 2) | Same intent as C21; a second post would split it |
| How to get a barcode for products in India | Next pool | Strong autocomplete ("how to get barcode for products in india", "is barcode mandatory for food products in india", "gs1 barcode india price"), but GS1 India owns it; a design angle ("barcode size and placement on packaging") later |
| Ayurvedic product packaging design | Next pool (§G) | Autocomplete exists; needs AYUSH labelling depth and Ayurveda work we can show |
| Amazon A+ content and listing design | Not now | Service intent with no published work of ours; W6 covers listing images in one H2 |
| 3D product rendering cost in India | Next pool | Autocomplete exists; Proteinuts renders and Bosq films could carry it later |
| Packaging design trends 2026 on its own | Into W5 | Thin; trends without sources become invention |
| Dubai Municipality label assessment as a post | Into A23 (fix 1) | A23 owns Gulf labelling |
| Website requirements document template | Next pool | Real demand (template, pdf, example), but generic; W8 and W10 serve the same buyer first |
| Website development process | Next pool | Mixed with students' "pdf notes" intent |
| Next.js development company | Money page | Hire intent; B1 owns the comparison |
| Website redesign cost | A2's planned H2 | `content-wave-2-plan.md` §6 |
| Website development cost in Dubai · web design company dubai | `.ae` | `SEO-KEYWORDS.md` §0 rule 4 |
| EPR registration for plastic packaging as a post | H2 in W3 | Registration is a consultants' service intent |
| Label or packaging printing in Kerala | No | Printers' intent; not our service |

## 13. Registry changes to make when the posts are written

- `SEO-BLOG-PLAN.md`: a new section "Wave 3: packaging design and website development (planned 7 Oct 2026)" with rows W1 to W10; move `packaging-design-cost-india` out of §G; mark `spice-packaging-design-guide` "merged into W5"; add the next-pool items from §12.
- `SEO-KEYWORDS.md`: rows for W1 to W10; the packaging and web pillar rows (§5 item 12, §6.4 item 1); A23's keyword change; the Calicut page row's status.
- `scripts/routes.json`: the ten slugs, so drafts validate.
- `CONSENT-REGISTER.md` §7: rows for W1, W2, W4, W5, W6 (Proteinuts and Tea Today, facts as published), W7 (ZAJEL: public reads of zajel.com as `public`, scope as `reported`) and W10 (seven clients); §1's ZAJEL row (§6.3 item 8).
- `src/content/reading.ts`: §9 item 10, each pick ahead of its day.
- `docs/FOUNDER-CHECKLIST.md`: §11's questions as one block, each with its default.
