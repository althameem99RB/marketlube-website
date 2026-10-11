# Dental clinic software on marketlube.in: where it lives and how it fits (site plan)

**Stage:** research:site of the dental software plan (run wf_13d8b70f-0c0), 11 Oct 2026, 02:05 to 03:00 IST. **Read only:** nothing in the repo, its worktrees, the live site or any account was changed. Read: `src/content/proposals/` (types, registry, the SafarDesk file), `src/app/proposals/` (route, sections, kits, TourPlayer, proposal-seo, OG card, hub, print CSS), `src/components/proposals/transport/` (registry, viewer, tour, stage, timeline), `src/app/dev/proposal-tour`, `src/content/films.ts`, `scripts/proposal-pdf.mjs`, `scripts/proposals.test.mjs`, `src/content/prices.ts`, `src/lib/price.ts`, `src/lib/offers.ts`, `src/app/pricing/`, `scripts/lib/it-lint.mjs`, `scripts/lib/buyer-lint.mjs`, `scripts/seo-lint.mjs` (proposal and price parts), `src/lib/gates.ts`, `src/lib/indexable.ts`, `src/app/llms.txt/route.ts`, `docs/SEO-PRACTICES.md` (v2, 29 Sep 2026), `docs/SEO-KEYWORDS.md` (updated 9 Oct 2026), the held `/industries/healthcare` entry (`src/content/industries/part-1.ts`), the IT plan (`docs/research/it-services-2026-10-09/plan.md` and `pricing.md`), the proposals plan (`docs/research/proposals-2026-10-10/plan.md`), the AI agents facts (`docs/research/ai-agents-2026-10-09/facts.md`, 9 Oct 2026), `docs/CONSENT-REGISTER.md`, `docs/TASKS.md`, the SafarDesk tour pipeline (`~/marketlube-video/safardesk-tour/README.md`, `check.md`, `.claude/wf-resume/safardesk-tour-sync.js`), the six reference images, and the sibling stages' raw reads so far (`seo-work/` autocomplete and SERPs, 02:09 to 02:14 IST; `rules-work/text/uae-doh-ict-law.txt`). Web: six searches and three fetches (sources in §9). Every figure marked **[ours]** is my arithmetic; **(assumption)** marks every assumption.

---

## 0. In one screen

| Question | Answer |
|---|---|
| **(a) Where the page lives** | **`/proposals/dental-clinic-management-software`**, an *open proposal*: a system we designed in advance for a kind of clinic, priced from our list, with no clinic using it yet. Not `/products/<name>` (it would present unbuilt software as a product with users, beside Xale and ReelsBuddy, which run; a one-item section; a new money page that waits for 80% indexed). Not a root keyword URL such as `/dental-clinic-software` (the root is reserved for city and market pages; our skip list and the IT plan forbid industry-by-product money pages). The slug carries no product name (a rename never needs a redirect) and no place (no client anywhere). |
| **"Feels like Xale or ReelsBuddy"** | Comes from the brand inside the page: its own sticky product bar (logo and section links, the site's existing `--chrome-top` sticky pattern), a product-coloured cover card, the interactive screens, the narrated tour, its own share card and PDF cover. Graduation path: when a clinic runs it, a case study; if it becomes a subscription product, its own domain, as Xale has xale.in. |
| **(b) Brand on our site** | One rule: **Marketlube frames and sells; the product is what the clinic gets.** Product colours and type only on product surfaces (bar, cover card, module numbers, screens, tour, AI block, share card, PDF cover). Marketlube's dark page, Poppins copy, nav, footer, buttons, price block and contact stay. Charcoal on periwinkle 6.03:1 and on mint 9.87:1; **never white on periwinkle (2.38:1) or mint (1.45:1)**; slate #8495AC is 3.05:1 on white, so text uses a darker slate (#627189, 4.95:1). Luxora Grotesk is a paid Fontastica face: buy a web licence or use an open-licence face, loaded only with the dental kit. |
| **(c) Prices** | Core build **from ₹1,00,000 · AED 5,000 · QAR 5,000 · SAR 5,000 · KWD 400 · OMR 500 · BHD 500**. Care with hosting **from ₹2,000 a month** (Gulf: 500 in AED, QAR, SAR; KWD 40; OMR 50; BHD 50). AI add-ons from the list's existing rows: assistant from ₹1,50,000 (AED 8,000; KWD 650; OMR and BHD 800), receptionist from ₹2,00,000 (AED 10,000; KWD 800; OMR and BHD 1,000). **Rule:** one Gulf value per price, set by pricing.md's rule 2 (India × 1.3, or the Gulf floor), printed in each country's own currency as a fixed clean figure: the same numeral in AED, QAR and SAR; dinars and rials at the AED figure's dollar value, rounded down to the nearest 50 (10 below 100), so every Gulf figure sits between 4.5% below and 0.9% above the AED one. Never a live conversion; re-set only at the price review (9 Jan 2027). Lands in `prices.ts` as two rows (`dental-core`, `dental-care`) and an optional `dinar` field. |
| **(d) Supporting pages** | Allowed now: the one page, and four posts that each own an intent and carry their own facts (cost and ownership; India rules with a Kerala section; a GCC rules guide with a section per country; WhatsApp reminders for clinics). Allowed later, on evidence: a UAE or Saudi post split out of the GCC guide, a case study, the healthcare industry page once its own gate opens. **Never:** a page for the product per place (Kerala, Kochi, Calicut, Dubai, UAE, Abu Dhabi, Qatar, Kuwait, Saudi Arabia, Riyadh, Oman, Bahrain) under any URL pattern, wording-variant pages, feature sub-pages, an "AI receptionist for dental clinics" page or post, a `/products` twin, self-ranked lists. The founder's places appear as facts inside the page's one country table and the posts' sections. |
| **(e) Build** | About 30 files (§6.1); the proposal contract gains `kind`, `brand`, `prices`, `ai` and `markets` with SafarDesk unchanged; prices.ts, price.ts, offers.ts and the price lint learn KWD, OMR and BHD; the lint's proposal exemption narrows to client quotes; a new proposal-family overlap and unique-facts check. PDF from the page as SafarDesk's; tour through the SafarDesk pipeline (deterministic component, frame recording, Gemini Puck voice, a licensed bed, the same effects). **About 6 to 8 hours from the founder's go to live** with parallel agents and at most two heavy jobs at a time (SafarDesk: about 3 hours to live, 4 hours to the narrated tour). Posts follow as small releases of 1 to 1.5 hours each. |

---

## 1. (a) Where the dedicated page lives

### 1.1 The three options against our rules

| Test | `/products/<name>` | **`/proposals/<slug>`** | `/dental-clinic-software` (root) |
|---|---|---|---|
| Honest for a system no clinic uses yet | **No.** "Products" reads as shipped software with users. The only products on the site, Xale and ReelsBuddy, run and have users; they sit in the case-studies hub under "Products our team built, then grew." (`src/app/case-studies/page.tsx`). The own-brand lint already bans "Marketlube product" wording (`it-lint.mjs`). | **Yes.** A proposal is by definition a plan to build, with a price and a timeline; the template already says "Sample screens with made-up data" and labels the AI voice-over. | Weak: a root page reads as a vendor's product page. |
| URL rules (PRACTICES §2.2) | A new section whose hub would list one item: a thin page. | Exists: registry, sitemap group `proposals`, hub noindex until 3 (`PROPOSAL_HUB_MIN`). | The root is reserved for city and market pages (`/{service}-company-{city}` or `/{service}-agency-{city}`), capped at 12 indexed. |
| Keyword rules | A product page for "dental clinic software": the skip list's "software-product queries" and "industry ERP and business-software products ('erp for trading', 'school erp software')" (KEYWORDS §3). | The proposals plan §3 lets a proposal target its solution phrase (SafarDesk: "school transport management system"); `seo-lint.mjs` `ROW_ALLOW` already covers `/proposals/<slug>`. | The IT plan §2b.3 "Never as pages": "industry-by-product pages ('ERP for trading', 'CRM for real estate')". |
| Gates and pace (PRACTICES §4, IT plan §2b.4) | A new money page: waits for 80% indexed. | One URL through the daily indexing plan, as SafarDesk did; posts publish when ready (the founder's standing rule, 11 Oct 2026, 01:48). | A money page: waits. |
| Reuse | None. | Template, PDF script, tour stage and pipeline, FilmPlayer, JSON-LD, sitemaps, llms.txt, tests. | None. |
| Feels like a product | By name only. | Yes, through the brand bar, cover, screens and tour (§2). | Partly. |

Google "generally won't show more than two web page listings from the same site in our top results" (A guide to Google Search ranking systems, last updated 10 Dec 2025, quoted in the IT plan §2b.1), so a second page for the same offer (a `/products` page beside a proposal) would only trade places with the first. One intent, one URL (PRACTICES §1.1).

### 1.2 Recommendation

**`/proposals/dental-clinic-management-software`**, a proposal of a new kind, `kind: "open"`: made for a kind of buyer ("dental clinics with one to a few chairs, in India and the Gulf"), not prepared for one. It says so near the top in one plain line, for example: "No clinic runs <Name> yet. This is the system we would build for yours: the design, the scope and the price are ready." Everything else follows SafarDesk's template, with the variants in §6.2.

- **Slug:** keyword first, no product name (SafarDesk's slug is name-free too, and its name is a "working name"), no place. The SEO stage may prefer `custom-dental-clinic-software` if its Planner read favours the hire phrase; decide before launch, because a live slug changes only with a 301 (PRACTICES §10).
- **Why the place stays out:** a place in the slug, title or H1 would claim a client or a local presence we don't have, and it would be the first page of a place-swap set. If the SEO stage wants a place, only **Kerala** is honest (our home); never a Gulf place.
- **Graduation:** when a clinic runs it, publish `/case-studies/<clinic>` (the real proof, with consent) and link it from the proposal. If the founder builds the base first as our own product (the "house" route Xale took), it joins "Products our team built, then grew." only once a clinic uses it. If it becomes a subscription product, it gets its own domain and site, as Xale has xale.in; the proposal stays as the build offer.

### 1.3 Title, H1 and meta constraints (the SEO stage picks the words; counts measured with a script)

| Item | Constraint | Default draft (count) |
|---|---|---|
| Title | ≤ 60 with " \| Marketlube" or absolute (`proposal-seo.ts` switches to absolute past 60); keyword first; no "best", "top" or "#1"; no place unless Kerala | "Custom Dental Clinic Software: Proposal and Price" (49; absolute, 62 with the suffix) |
| H1 | One, server-rendered, contains the keyword (PRACTICES §3); the template's H1 is `h1` plus `subtitle` in one element | "Dental clinic management software" + "<Name>: calendar, patients, billing, a patient portal, reminders and an AI front desk, built for your clinic" |
| Meta | 140 to 160 (the proposals test enforces it); keyword, one proof point, a soft call to action; its "from ₹" figure is read by the price lint once the page is a price page (§3.5) | "Custom dental clinic software from ₹1,00,000, by the team behind Xale CRM: calendar, patient portal, billing, reminders and an AI receptionist. See it." (151) |
| Kicker | as SafarDesk's | "Proposal · Dental clinic management software" |
| Keywords (`keywords[0]` names the VideoObject) | product phrase first only if it is the title's | e.g. "dental clinic management software", "custom dental clinic software", "dental software kerala" (body only) |

**Evidence the SEO stage gathered tonight** (its raw reads in `seo-work/`, 02:09 to 02:14 IST, 11 Oct 2026; DuckDuckGo results are web search, not Google's order):
- Product phrases ("dental clinic software", "dental clinic management software", "dental practice management software") show subscription vendors (DentalFlow, Dentobees, Dentee, DentalCRM, Cliniify, Dento365) and lists (adrine.in, Software Advice, worldmetrics). Our page won't beat vendors for the shopping intent; it answers it honestly (a priced build with ownership) and should target the custom-build intent first.
- "custom dental software" shows custom-build firms (Velvetech, Daffodil, Intellectsoft, Sphyx's "Custom-Built ... Not Off-the-Shelf", SoftProgrammer): the intent our offer matches.
- "dental software in kerala" and "dental clinic software kochi" show vendors' city pages (dentsoft.in/dental-software/kerala.php and /kochi.php, drlogy.com/dental-software/kerala, simpld.in/dental-software-kochi.html, dento365.in/kochi): the place-swap pattern our rules forbid. "dental software calicut" shows Dentobees (with a Calicut Facebook page) and DentGrow: local sellers exist.
- "dental software qatar" and "dental software kuwait" show vendors' templated geo pages (patientbridge360.com/geo/qatar/, modirify.com/kw/en/, dentsoftware.com/...-kuwait).
- "ai receptionist for dental clinic" shows AI receptionist products (Viva AI, Dentalys, Aumy in India, Dentilia, Dentina): a product search (§4.4).

---

## 2. (b) How the product's brand sits on our site

### 2.1 The rule and where each brand appears

**Marketlube frames and sells; the product is what the clinic gets.** The product's colours and type mark what the clinic would own; Marketlube's mark what Marketlube sells and promises.

| Surface | Brand | How |
|---|---|---|
| Site header, footer, WhatsApp pill, breadcrumb | Marketlube | unchanged |
| **Product bar** (the sub-header, §2.4) | Product | charcoal bar, product mark and wordmark, section links |
| Cover card (SafarDesk's lime card) | Product | periwinkle #9BA0FC block, charcoal type, the wordmark above the name in text; "Made for", "Prepared by", "Date", "Prices reviewed" rows |
| Kicker square, module numbers in "What a clinic needs" | Product | periwinkle squares instead of lime |
| H1, subtitle, section headings, body copy | Marketlube | Poppins on the dark page, as every proposal |
| "Start this project", "Contact us", PDF download | Marketlube | the site's pills (lime and ghost), never product colours |
| Sample screens panel and frames, the tour | Product | the product's light UI in its palette and font inside device frames, as SafarDesk's |
| AI front desk block (§6.2 `ai`) | Product | mint #A1E79F solid block, charcoal type |
| At a glance, price, customise, other software, next steps | Marketlube | cream, sun and cyan blocks as SafarDesk's (Marketlube sells the build and the care) |
| Timeline bars | Marketlube | lime (delivery is our promise) |
| Hub card on `/proposals`, share card | Product | periwinkle tile with the wordmark (content `brand`, §6.2); SafarDesk keeps lime and cyan |
| PDF cover | Both | Marketlube logo at the top (as now), the product's periwinkle cover card |
| Tour title and end cards | Both | product logo first; "Built by Marketlube" end line in Puck's voice, as SafarDesk's |

### 2.2 Colour tokens, scoped, with contrast **[ours, WCAG 2.x formula]**

Scope every product token to the kit and the branded sections (`[data-product="<slug>"]` custom properties, or the kit's CSS module), never to the Tailwind theme or `globals.css`, so no other page changes (the print CSS already scopes everything to `[data-proposal]`).

| Pair | Ratio | Use |
|---|---|---|
| Charcoal #2A2A2A on periwinkle #9BA0FC | 6.03 | body text on the cover card and periwinkle blocks |
| Charcoal on mint #A1E79F | 9.87 | text on mint blocks |
| White on periwinkle | **2.38 (fails)** | never |
| White on mint | **1.45 (fails)** | never |
| Slate #8495AC on white | 3.05 | icons, borders, large text only; for small text use #627189 (4.95 on white, 4.55 on #F4F5FB) |
| Periwinkle on white | below 3 | never as text; links and active text on white use #5D63D9 (4.94) |
| Periwinkle on charcoal | 6.03 | active link in the product bar |
| Periwinkle on the site's ink #0b0d12 | 8.17 | product accents on the dark page |
| White on charcoal | 14.35 | product bar text |

The brand stage owns the palette and its tints; these are the site's floors (text at 4.5:1, large text and UI at 3:1).

### 2.3 Type, logo, pictures

- **Font.** Luxora Grotesk is a paid family by Fontastica (MyFonts and Fontspring list it, the family "from $89.00" on Fontspring; search results, 11 Oct 2026; licence terms not read). Either the founder buys a licence that covers web embedding on marketlube.in, or the brand stage picks an open-licence face from Google Fonts. Load it with `next/font` **inside the dental kit only**, and load each kit with `next/dynamic` in `kits.tsx`: today `kits.tsx` imports SafarDesk's screens statically, and `/proposals/[slug]` is one route for every proposal, so a static second kit could put its CSS and font (and possibly JavaScript) on the SafarDesk page too; measure each proposal's transfer before and after (PRACTICES §5.1: JS budgets per route type). Marketlube's copy stays in Poppins.
- **Logo.** An SVG mark and wordmark (brand stage), as an inline React component in the kit (so it can recolour) and a file in `public/proposals/<slug>/` for the share card and the hub. The share card renderer (`src/components/og/pageCard.tsx`, bundled Poppins) can't load the product font, so the wordmark goes in as SVG.
- **Pictures.** No photographs of people (the references use stock portraits and a "Medica" brand from someone else's design shot): initials avatars, the tooth chart as the hero visual. No gradients, glass or glows on Marketlube's frame (the founder's "no AI look" rule); inside the product UI, solid pastel fills, soft hairlines and the references' bento and pill navigation, which the founder chose. Take the visual language, never a reference's layout, names or data.
- **Never in the product UI:** ref-2's "AI Diagnosis", "Red Flag Detected" and "Confidence 40%" patterns. No diagnostic or treatment suggestions anywhere (§8, risk 2).

### 2.4 The product bar (the sub-header)

The site already has the pattern: in-flow sticky bars at `top: var(--chrome-top)` that slide to the top when the header hides (`globals.css`: `--chrome-top`, `--localnav-h: 52px`; used by `ChapterRail` on case studies and `PillarIndex` on `/services`), and `WhatsAppPill.tsx` already detects such bars.

- **Component:** `src/app/proposals/_components/ProductBar.tsx`, rendered only when the content has `brand`; SafarDesk shows none.
- **Look:** 52 px (`--localnav-h`), solid charcoal #2A2A2A, hairline below, z-30, `sticky top-[var(--chrome-top)]`. Left: the product mark (24 px) and wordmark, then "A Marketlube proposal" in small Poppins. Right, from `lg`: plain anchor links (Tour, Screens, AI, Price, Questions) in white, the current one in periwinkle; plain anchors work before hydration. Phones: the mark plus a scrolling row of 44 px chips, as `ChapterRail`.
- **Layout effects:** branded proposals' section `scroll-mt` becomes `calc(var(--nav-h) + var(--localnav-h) + 1rem)` so anchors don't land under the bar; zero in-flow height until it sticks, as `ChapterRail`, so nothing shifts.
- **Print and PDF:** hidden (`pp-screen-only`).

---

## 3. (c) The pricing model in prices.ts terms

### 3.1 The figures (before tax; Indian GST and Gulf VAT on top, as `TAX_LINE`)

| Market | Currency | Core build, from | Care with hosting, from (a month) | AI assistant, from | AI receptionist, from |
|---|---|---|---|---|---|
| India | INR | **₹1,00,000** (the founder's) | ₹2,000 | ₹1,50,000 (`ai-assistant`) | ₹2,00,000 (`ai-voice`) |
| UAE | AED | 5,000 | 500 | 8,000 | 10,000 |
| Qatar | QAR | 5,000 | 500 | 8,000 | 10,000 |
| Saudi Arabia | SAR | 5,000 | 500 | 8,000 | 10,000 |
| Kuwait | KWD | 400 | 40 | 650 | 800 |
| Oman | OMR | 500 | 50 | 800 | 1,000 |
| Bahrain | BHD | 500 | 50 | 800 | 1,000 |

Usage stays at cost, in the clinic's name: WhatsApp, SMS and email fees, call minutes, AI model usage, and the store, gateway and licence fees of any extra.

### 3.2 The rule (and the arithmetic)

1. **The Gulf value comes from pricing.md's rule 2**, not from the rupee price: the larger of India × 1.3 and the Gulf market floor. The core is software, so India × 1.3: ₹1,30,000, which our ladder writes as AED 5,000 (the same step as `docs-auto`, ₹1,00,000 to AED 5,000; AED 5,000 is ₹1,31,754 at FBIL's ₹96.7733 a dollar of 8 Oct 2026, pricing.md §1, so the 1.3 holds). Care takes the Gulf care floor, AED 500, as `care-web` and `care-sw` do. The AI rows keep the list's Gulf figures.
2. **AED, QAR and SAR share one numeral** (pricing.md rule 3; their pegs: 3.6725, 3.64 and 3.75 to the dollar).
3. **KWD, OMR and BHD get their own figures,** because the same numeral would be about ten times the price: the AED figure's dollar value at the pegs (OMR 0.3845, BHD 0.376 to the dollar; KWD at the Central Bank of Kuwait's basket rate on the day the figure is set, about 0.307 **(assumption)**), **rounded down to the nearest 50 (to the nearest 10 below 100)**. Rounding down keeps clean figures and never charges a dinar market more than a dirham one.
4. **Fixed, never live:** written into prices.ts once, re-set only at the price review (`REVIEW_ON`, 9 Jan 2027) or on pricing.md's review trigger (more than 6 of the first 10 Gulf software proposals won at the floor).
5. **Printed as the existing note says,** extended: "Gulf prices are fixed figures set for Gulf projects, never a live conversion of the rupee price: one value across the Gulf, in each country's own currency." Never "the price depends on your country" (pricing.md §1).

**Check [ours], at the pegs (KWD 0.307 assumed):** core AED 5,000 = $1,361.47; QAR 5,000 +0.9%; SAR 5,000 −2.1%; KWD 400 −4.3%; OMR 500 −4.5%; BHD 500 −2.3%. The same spread holds for care (KWD 40, OMR 50, BHD 50), the assistant (KWD 650 −2.8%, OMR 800 −4.5%, BHD 800 −2.3%) and the receptionist (KWD 800 −4.3%, OMR 1,000 −4.5%, BHD 1,000 −2.3%). Unrounded: AED 5,000 is KWD 418.0, OMR 523.5, BHD 511.9; AED 500 is KWD 41.8, OMR 52.3, BHD 51.2; AED 8,000 is KWD 668.8, OMR 837.6, BHD 819.1; AED 10,000 is KWD 835.9, OMR 1,047.0, BHD 1,023.8. A test pins it: every Gulf figure's dollar value within −5% and +1% of the AED figure's.

### 3.3 What each price buys (the `scope` and `detail` lines; plan-a's module split decides the exact list)

- `dental-core`: "a dental clinic system on our ready design: one clinic, the core modules, a phone app that installs from the browser and the desktop web app" · detail "One clinic, on our ready design" · timeline about 4 weeks (plan-c confirms). Why it can sit below the internal tool (₹2,00,000): the screens, data model and flows are already designed (they are the sample screens on the page), so the clinic pays for setting up, adapting and launching, not for designing. That sentence is only true if the kit is built as real, reusable UI (§8, risk 9).
- `dental-care`: "care and hosting for one clinic: hosting, daily backups, security updates and fixes" · detail "Hosting included for one clinic" · unit month. ₹2,000 is the floor of the founder's own band on the live SafarDesk proposal ("INR 2,000 to 4,000 a month, or less, depending on usage", hosting included). It holds only on shared infrastructure (one deployment per country serving several clinics, each clinic's data kept apart); a dedicated server per clinic is quoted. **Decision S4:** this departs from the list's `AT_COST` line ("Hosting ... billed at cost, in your name"); default: include hosting for this product, as the founder does for SafarDesk, and print a variant of `AT_COST` that names only usage.
- AI add-ons: the existing rows, unchanged in rupees and dirhams (`ai-assistant`: "an assistant that answers from your own data"; `ai-voice`: "one call flow in one language (English or Malayalam), on your existing telephony", then a 30-day pilot). A dental receptionist with several flows (confirm, remind, reschedule, recall, balance) is the first flow from ₹2,00,000 and each further flow quoted. **Decision S5:** default no new AI numbers (consistent with `/pricing` and the AI page); alternative, dental-specific floors on the ready design with their own scope lines. If push 27a lands first, its planned row "an assistant by chat and live voice" (₹2.5 lakh, AED 13,000; TASKS T21) is the match for a voice-capable assistant.
- Extras, each quoted: health information exchange connection (NABIDH in Dubai, Malaffi in Abu Dhabi, Riayati elsewhere in the UAE: rules stage), insurance e-claims (eClaimLink, Shafafiya, NPHIES), e-invoicing (ZATCA; the UAE's phases), an Arabic interface (scoped with a native Arabic writer, never promised: D16, D21, D64), store apps, an online payment gateway (KNET in Kuwait), more branches.

### 3.4 Changes in code

```ts
// src/content/prices.ts
export type PriceId = /* ...existing 21... */ | "dental-core" | "dental-care";
export type Currency = "INR" | "AED" | "QAR" | "SAR" | "KWD" | "OMR" | "BHD";
export interface Price {
  // ...existing fields...
  /** Kuwait, Oman and Bahrain: fixed figures set from the Gulf value (rule in GULF_DINAR_NOTE), only on rows a page prints in them */
  dinar?: { kwd: number; omr: number; bhd: number };
  /** true where care includes hosting (dental-care): the page prints AT_COST_USAGE instead of AT_COST */
  includesHosting?: true;
}
// dental-core: 100000 / 5000 (AED, QAR, SAR) / dinar { kwd: 400, omr: 500, bhd: 500 }
// dental-care: 2000 / 500 / dinar { kwd: 40, omr: 50, bhd: 50 }, unit "month", includesHosting
// ai-assistant gains dinar { kwd: 650, omr: 800, bhd: 800 }; ai-voice dinar { kwd: 800, omr: 1000, bhd: 1000 }
export const DINAR_PEGS = { set: "2026-10-??", omr: 0.3845, bhd: 0.376, kwd: /* CBK, build day */ 0 };
export const GULF_DINAR_NOTE = "...one value across the Gulf, in each country's own currency...";
export const AT_COST_USAGE = "Message fees, call minutes and AI model usage are billed at cost, in your name.";
```

- `service` for both new rows: `custom-software-development` (it is custom software); no service page lists them in `priceIds`, so no service FAQ or Service node prints them by accident (service pages read explicit `priceIds`, `src/content/services.ts`).
- `src/lib/price.ts`: `kwd()`, `omr()`, `bhd()` print whole units ("KWD 400"); the sample screens keep three decimals for dinar amounts, as SafarDesk's KWD.
- `src/lib/offers.ts`: `COUNTRY` gains Kuwait, Oman and Bahrain; `figure()` reads seven currencies; `PRICE_SECTION` needs the two new ids (it is a `Record<PriceId, string>`); `priceOffer()` takes the page URL for the Offer's `url` (today it always points at `/pricing#section`).
- **`/pricing`:** `pricingJsonLd()` offers *every* row of prices.ts (`args.prices ?? allPrices`), so the new rows must be **visible on /pricing** or its JSON-LD would offer what the page doesn't print. Default: list `dental-core` and `dental-care` in the CRM and ERP section (its Saudi e-invoicing note applies to a clinic's invoices), the row name linking the proposal. The section's proof line stays Xale and ReelsBuddy (a proposal is never proof).

### 3.5 The page's price block and JSON-LD

- **Open proposals print prices from prices.ts, never typed text** (content holds price ids, the template formats them), so the page, `/pricing`, the Offers and llms.txt can't disagree. SafarDesk's typed `price.total` stays for client quotes.
- The block says **"From"**, not "Total"; then the seven-market table (§3.1), the add-ons, care, the extras line, `GULF_DINAR_NOTE`, `TAX_LINE`, and "Prices reviewed on 9 January 2027" (from `REVIEW_ON`). **Decision S6:** payment terms; default SafarDesk's (50% advance, 50% on completion and testing approval), the founder's own; prices.ts says list terms are never invented, so this needs his yes.
- **JSON-LD:** keep `Service` (provider the Organization, audience "Dental clinics in India and the Gulf"); its `offers` become one Offer per currency for `dental-core` (seven), each with `priceSpecification.minPrice` (as offers.ts does: no `price`, which reads as exact), `areaServed` the country, `priceValidUntil` the review date, `url` the page's `#price`. Never `Product`, `SoftwareApplication` (Google's result needs ratings we don't have), `AggregateRating` or `Review`. No `FAQPage` (pitch answers).

### 3.6 Price lint changes (`scripts/lib/it-lint.mjs`, `scripts/seo-lint.mjs`)

| Today | Change | Why |
|---|---|---|
| `isClientQuotePath`: every `/proposals/...` path is exempt; `pricePagePath` excludes them | Exempt only client proposals; an open proposal is a price page (the lint gets the open slugs from the registry) | A list price must be checked; SafarDesk's INR 2,50,000 quote stays exempt |
| `FIGURE` reads ₹, Rs and AED only | Add INR, QAR, SAR, KWD, OMR, BHD | "from INR 1,00,000" (the proposals' house style) and "from KWD 400" would pass unread |
| `allowedValues` builds INR and AED sets | One set per currency, dinar figures included | |
| `MONEY` (unique facts) reads ₹, Rs, AED, QAR, SAR, USD, $ | Add INR, KWD, OMR, BHD | |
| `PRICE_POSTS`, `PRICE_ALLOW` | Add the dental cost post; list each vendor figure it quotes (for example a "from ₹399 a month" subscription), with its source | |

Before switching on QAR and SAR reading site-wide, run the existing negatives scan (`scripts/agent-tools/it-lint-negatives.mjs`) over the live build: any "from QAR ..." market figure on a price page that isn't ours needs a `PRICE_ALLOW` entry first.

---

## 4. (d) Supporting pages: allowed, gated, never

### 4.1 The test every page or post must pass

From our rules and Google's: one intent, one URL (PRACTICES §1.1); a new page needs a distinct intent, dedicated pages ranking for it, 3 real proof points and 700 words that don't repeat the parent (§2.3); no geo page, place list or city sub-section without local proof (§1.2, §2.4); never doorway pages (§12); the IT plan's "no city or country grids, no place twins, no wording variants as pages, no 'custom X in <place>' pages ..., no Gulf country pages without clients there" (§1); Google's doorway abuse, "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page" and "Creating substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy" (spam policies, last updated 28 Aug 2026, quoted in the IT plan §2b.2). Proposals, concepts and products never count toward any gate (`gates.ts` `segmentProof`).

### 4.2 Allowed now (each publishes when ready, then joins the daily indexing plan)

| # | Page or post (working URL; the SEO stage sets the words) | Intent it owns | Facts only it carries | Links |
|---|---|---|---|---|
| 1 | **`/proposals/dental-clinic-management-software`** | the custom build of a clinic system | the product, its screens, tour and prices in seven currencies; the country table (§4.5) | hub, `/pricing`, posts below, software pillar line, AI page line |
| 2 | Post: dental clinic software cost (the founder's "importance of custom dental software", told as cost and ownership) | "dental software price/cost", "how much does dental software cost" (India autocomplete, 11 Oct) | vendors' published plan prices, each linked and dated; our price list; a three-year cost at one, three and five chairs **[our model]**; what ownership means (export, source code); where a subscription is cheaper, said plainly | the page within 150 words; B11 |
| 3 | Post: dental clinic software rules in India (Kerala section) | rules a clinic system must follow in India | DPDP Act (consent from 13 May 2027; patients under 18 need verifiable parental consent, s. 9); TRAI's A2P rules for AI calls and DLT registration for SMS; WhatsApp template categories and rates; GST on dental care versus on software; Kerala's clinic registration; Malayalam reminders (rules stage verifies each) | the page; IT16 when live |
| 4 | Post: a GCC guide, one section per country (UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain) | "dental software uae / saudi arabia", "nabidh integration", "nphies integration" (Gulf autocomplete, 11 Oct) | per country: where health data must stay, record retention, health information exchange, insurance e-claims, VAT and e-invoicing, messaging and call rules (§5), payments (KNET), Arabic | the page's country table |
| 5 | Post: WhatsApp appointment reminders for dental clinics | "whatsapp appointment reminder for dental clinic" (the SERP is vendor guides, 11 Oct) | Meta's per-message rates and categories, dated (facts.md §3.2); opt-in and the 24-hour window; reminders with no clinical detail (§5, UAE); our reminder templates as a first-party element; no invented no-show percentages | the page; C3 |

Every post: a `> **Quick answer:**` block, the disclosure ("We build custom dental clinic software, and subscriptions compete with it"), one first-party element, every outside figure linked and dated, FAQ markup only for informational answers, 1,500 to 2,500 words, author Althameem Ali (systems topics, KEYWORDS §0 rule 3) with the provenance line, the "Software, ERP and Apps" category.

### 4.3 Allowed later, on evidence

| Page | Opens when |
|---|---|
| UAE post split from the GCC guide (Dubai and Abu Dhabi rules) | Search Console shows 20 or more impressions in 28 days on UAE dental queries landing on the GCC guide, **and** the split carries at least 5 facts the guide doesn't (the unique-facts lint). Saudi Arabia, the same rule. Qatar, Kuwait, Oman and Bahrain stay sections (no autocomplete for dental software in any of them, 11 Oct). |
| `/case-studies/<clinic>` | a clinic runs it, with written consent in the register |
| `/industries/healthcare` (held: 0 real projects, KEYWORDS §1.4) | its own gate: 2 real healthcare projects or 1 published case study (`gates.ts` `industryIndexable`). The proposal never counts. Once open, it may link the proposal as "a system we designed for dental clinics" |
| `/industries/healthcare/dental-clinics` (a buyer page) | its gate: 2 published client case studies tagged dental, 3 proof points, a dated intent check (PRACTICES §2.4). Not before |
| A third proposal (any) | opens the `/proposals` hub to search (`PROPOSAL_HUB_MIN = 3`); dental makes 2 |

### 4.4 Never (doorways or rule breaks)

- **A page for the product per place:** `/dental-clinic-software-kerala`, `-kochi`, `-calicut`, `-dubai`, `-uae`, `-abu-dhabi`, `-qatar`, `-doha`, `-kuwait`, `-saudi-arabia`, `-riyadh`, `-oman`, `-bahrain`, and the same under `/proposals/` or `/blog/` as near-copies. No client in any of these places; the place-swap set is Google's own doorway example; the vendors who rank with it (dentsoft.in, drlogy.com, dento365.in, patientbridge360.com) are the "generic sprawl" our competitor rules avoid (PRACTICES §11).
- **Wording variants as pages:** "dentist management software", "dental practice management software", "dental clinic management system", "dental EMR", "dental billing software", "dental appointment software". One intent, one URL; the variants live in the copy where they read naturally.
- **Feature sub-pages** of the proposal (`/proposals/<slug>/ai-receptionist`, `/appointments`, `/inventory`): thin pages; they are sections with anchors.
- **An "AI receptionist for dental clinics" page or post:** a product search held by AI receptionist products (§1.3); our rule 7 keeps product searches off marketlube.in (KEYWORDS §0); D82 ("No" to a packaged AI receptionist under Marketlube); and it would cut into the AI page's "ai receptionist" deliverable and the planned post IT16 "AI Receptionist in India: What It Does and Costs" (push 27b). Dental receptionist material goes into the page's AI section and, as one section, into IT16.
- A `/products/<name>` twin of the proposal; per-country price pages; "best dental software in ..." lists that rank us; Malayalam or Arabic machine translations (PRACTICES §4); Dubai service intents on `.in` (KEYWORDS §0 rule 4).

### 4.5 The founder's places, honestly

The page carries one section, **"What changes by country"**: one H2 and one table (no per-country H2s or H3s, no "dental software in <country>" headings), each row with sourced facts and its own currency. One line beside it: "We are in Calicut, Kerala; Gulf clinics work with us remotely, in their hours." This is information, not a list of places we serve (PRACTICES §1.2 forbids the latter without local proof).

| Founder's place | On the page (table row) | In the posts | Its own URL |
|---|---|---|---|
| Kerala | INR prices; Malayalam reminders; our office in Calicut | post 3's Kerala section | never (a Kerala product page fails the geo gate) |
| Kochi | one line in post 3 (about 190 km from our office; meetings in person) **(distance to check)** | post 3 | never |
| Dubai and the UAE | AED prices; data stays in the UAE; 25-year records; NABIDH, Malaffi, Riayati; e-claims | post 4's UAE section (later its own post, §4.3) | never as a page; Dubai service intents are marketlube.ae's |
| Qatar | QAR prices; prior consent for electronic marketing | post 4 | never |
| Kuwait | KWD prices; KNET; no general data protection law found for clinics | post 4 | never |
| Saudi Arabia, Oman, Bahrain | own currencies; PDPL rules; e-invoicing in Saudi Arabia | post 4 | never (Saudi split later, §4.3) |

### 4.6 Internal links in, and what never links

- In: `/pricing` (the row), the software pillar (one line naming both proposals: "Proposals with prices and sample screens: SafarDesk for school transport, <Name> for dental clinics"; the proposals plan wanted pillar links for SafarDesk too, never added), the AI page's voice deliverable (one labelled link to the proposal's AI section, after push 27a rewrites that page), `/blog/clinic-marketing-kerala` (one sentence; that post's links moved off the held healthcare page on 10 Oct), the four posts, llms.txt and the proposals sitemap (automatic from the registry).
- Never: the held `/industries/healthcare` (noindex; push 24a removed links to it), any noindex page, xale.in for AI receptionist claims beyond its own words.

### 4.7 Cannibalisation check

| Our page | Its intent | Dental page's | Verdict |
|---|---|---|---|
| `/services/custom-software-development` | custom software company in Kerala (hire) | custom dental clinic software | distinct; link up from the proposal (as SafarDesk does) |
| `/services/crm-development`, `/services/erp-development` | custom CRM, ERP (hire) | clinic system | distinct |
| `/services/ai-automation` | AI development, AI voice agents and receptionists (hire) | the clinic's AI front desk as a section | distinct; no "ai receptionist" in the dental title or H1 |
| SafarDesk proposal | school transport management system, Kuwait | dental clinic software | distinct; the proposal-family lint keeps the shared template text from making them near-copies (§6.3) |
| IT16, IT17 (push 27b) | AI receptionist and calling agent costs in India | none | dental content goes into IT16 as one section |
| xale.in | AI CRM, AI telecaller (rule 7) | none | never target "ai telecaller", "ai crm" |

---

## 5. Rules for reminder and follow-up calls by country (the AI receptionist and Automations)

India and the UAE come from the AI agents facts (`facts.md`, read 9 Oct 2026, tags kept); the UAE health law from DoH's copy read tonight; the other four from searches tonight, mostly secondary. The rules stage verifies and extends all of it.

| Country | Calls and messages about a patient's own booking (confirm, remind, reschedule) | Recalls and next-visit follow-ups | Offers and promotions | Data and AI processing |
|---|---|---|---|---|
| **India** | An AI-placed call is an "A2P call" (TRAI's Third Amendment, 18 Sep 2026): declare A2P calling and its numbers to the telecom provider before use, from 60 days after Gazette publication, "mid-November 2026 at the earliest"; undeclared calls are treated as spam (first offence: all outgoing services barred for 15 days). Service calls from ordinary numbers where no series is mandated for health **(assumption; ask the provider)**. Incoming calls answered by AI are not A2P **(assumption, facts §1.4)**. SMS: the clinic, its header and its templates registered on DLT (TCCCPR). WhatsApp: opt-in and approved utility templates, ₹0.115 each plus GST from 1 Oct 2026 **[secondary]** | Follow-ups on an enquiry within 7 days of a written or digital enquiry kept as proof (Third Amendment); otherwise with recorded consent; DND category 4 (health) blocks promotional health calls and messages | Promotional calls only on the 140 series with consent; marketing WhatsApp templates ₹0.8631 **[secondary]** | DPDP: notice and consent duties from 13 May 2027; recordings and transcripts are personal data; logs kept at least a year; patients under 18 need verifiable parental consent (s. 9). No TRAI rule found that requires saying it is an AI: we say it anyway |
| **UAE** | Reminders the patient asked for are the safest use: "Firms will not be penalised for making phone calls initiated at the consumer's request" (Khaleej Times on Cabinet Resolution 56 of 2024) **[secondary]**. **Electronic messages with patient information must be encrypted** (Cabinet Resolution No. 32 of 2020, Art. 6(6)): reminders carry the time and the clinic, never the treatment | Treat as marketing unless the patient asked: 9 am to 6 pm, local numbers registered to the clinic, no calls to Do Not Call Register numbers, ask whether the person wants to continue before marketing, announce recording at the start, no new call after a refusal, unanswered at most once a day and twice a week; fines AED 10,000 to 150,000 (Ministry of Economy and TDRA, 29 Aug 2024) | A health advertisement through the health "Central System" needs a licence (Federal Law No. 2 of 2019, Arts. 17 and 23: AED 100,000 to 200,000); DHA and DoH approve health ads (our healthcare page's FAQ) | **Health data "may not be stored, processed, generated or transmitted outside the State"** except where the Health Authority allows (Art. 13; fines AED 500,000 to 700,000, Art. 24); records kept at least 25 years from the last procedure (Art. 20); edits traceable with reason and signature (Cabinet Resolution 32 of 2020). So call audio, transcripts and the AI's processing must stay in the UAE or fall under an exception. The PDPL leaves health data with its own law to that law (Herbert Smith Freehills, Dec 2021) **[secondary]** |
| **Saudi Arabia** | CST's Regulations for Curbing SPAM Messages and Calls (Decision 493/1444, 17 Oct 2022, on cst.gov.sa); explicit consent for promotional messages, kept as proof, opt-out honoured within 24 hours **[search summary only; the regulation's PDF not read]** | With recorded consent | PDPL Art. 25: advertising or awareness material through personal means of communication needs prior consent and an opt-out **[secondary]** | Health data is sensitive under the PDPL; transfers outside the Kingdom restricted **(rules stage to confirm, including hosting)** |
| **Qatar** | No rule found on service calls | With consent | Law No. 13 of 2016, Art. 22: no direct electronic marketing without prior consent; the sender identified and a way to stop **[secondary, 2016 summaries]** | Health is personal data "of a special nature" **[secondary]**; any permit to process it **not verified** |
| **Kuwait** | No rule found | No rule found | No rule found | CITRA's Data Privacy Protection Regulation No. 26 of 2024 (in force 19 Feb 2024) binds CITRA-licensed telecom and internet providers, not clinics **[secondary]**; no general data protection law found **(absence of evidence)** |
| **Oman** | Explicit consent | Explicit consent | Explicit consent | PDPL (Royal Decree 6/2022, Executive Regulation 34/2024): a permit from the Ministry of Transport, Communications and IT before processing health data (decided within 45 days); fully enforceable from 5 Feb 2026 **[secondary: CMS, DLA Piper]** |
| **Bahrain** | Consent or another Art. 4 ground | as left | the right to object to direct marketing | PDPL (Law No. 30 of 2018, in force 1 Aug 2019): health data is sensitive, with stricter rules **[secondary: Clyde & Co, 2018]** |
| **WhatsApp, everywhere** | A business's own assistant is allowed; general-purpose AI assistants as the product are banned (Meta's terms §4.7, last modified 23 Sep 2026) | | | |

**What the page may promise at launch, so the copy matches the rules** (the AI page's wording, `services.ts`, is the model: "says up front that it is an AI, writes the note and the callback, and hands the caller to a person when asked"):
1. Incoming calls: answers, books and moves visits, takes messages; says it is an AI and that the call is recorded; hands over to a person when asked or unsure.
2. Outgoing calls only to patients about their own visits and balances, and recalls they agreed to; each patient's consent per channel recorded with its date; 9 am to 6 pm local time, never again after a "no", at most once a day and twice a week (the UAE's rule as our floor everywhere); no promotional or offer calls.
3. India first. In India the clinic declares AI calling to its telecom provider before go-live, registers SMS on DLT and uses approved WhatsApp templates.
4. The UAE: the AI assistant and receptionist are offered only once a UAE-hosted voice and model route is confirmed (rules stage). Saudi Arabia, Qatar, Kuwait, Oman and Bahrain: AI calls stay off until the clinic's adviser confirms; rules-based WhatsApp, SMS and email reminders can run.
5. Patients under 18: reminders and portal access go to a parent.

---

## 6. (e) Files, lints, tests, the PDF and the video

### 6.1 Files

| Path | New or changed | What |
|---|---|---|
| `src/content/proposals/types.ts` | changed | the contract additions in §6.2; every SafarDesk field kept |
| `src/content/proposals/dental-clinic-management-software.ts` | new | the content (plain data; price ids, never typed prices) |
| `src/content/proposals/index.ts` | changed | import, `pick`, `ContentChecks`, newest first |
| `src/content/prices.ts` | changed | two rows, `dinar`, `includesHosting`, `Currency`, `DINAR_PEGS`, `GULF_DINAR_NOTE`, `AT_COST_USAGE` |
| `src/lib/price.ts` | changed | `kwd()`, `omr()`, `bhd()`, a seven-market helper |
| `src/lib/offers.ts` | changed | seven currencies, `PRICE_SECTION`, Offer `url` per page |
| `src/app/proposals/_lib/proposal-seo.ts` | changed | open proposals: Offers per currency with `minPrice`, `priceValidUntil` from `REVIEW_ON` |
| `src/app/proposals/_components/ProposalSections.tsx` | changed | kind-aware labels, brand colours, the "From" price block, `AiSection`, `MarketsSection` |
| `src/app/proposals/_components/ProductBar.tsx` | new | §2.4 |
| `src/app/proposals/[slug]/page.tsx` | changed | section order with the AI and country sections; `data-product` |
| `src/app/proposals/_components/proposal.css` | changed | print rules for the new blocks; bar hidden; product colours print exact |
| `src/app/proposals/_components/kits.tsx` | changed | `next/dynamic` per kit; the dental kit and film |
| `src/app/proposals/[slug]/opengraph-image.tsx`, `src/app/proposals/page.tsx` | changed | tile and card colours and word from `brand`; hub copy that fits an open proposal ("what each buyer asked for" isn't true of one) |
| `src/app/llms.txt/route.ts` | changed | the open-proposal line: no "what the buyer asked for", no "in total"; "from" prices |
| `src/app/pricing/page.tsx` | changed | the two rows in the CRM and ERP section, linked |
| `src/content/films.ts` | changed | the dental tour film (title "<Name> product tour", seconds, wide, wideLite, captions) |
| `src/components/proposals/shared/` | new | extracted from SafarDesk's kit with no change to its output: `frames.tsx`, the formatters, the tour easing helpers, a `TourStage` that takes any tour |
| `src/components/proposals/dental/` | new | `data.ts` (sample data with checkable totals), `kit.tsx` (app shell, pill navigation), screens files, `registry.tsx`, `DentalScreens.tsx`, `DentalScreensPrint.tsx`, `DentalTour.tsx`, `tour-timeline.ts`, CSS modules, `logo.tsx`, `index.ts` |
| `src/app/dev/proposal-tour/page.tsx` | changed | `?kit=dental` for the stage, the screens and the print views (404 in production, as now) |
| `public/proposals/dental-clinic-management-software*` | new | `-tour-16x9.mp4`, `-tour-16x9-720.mp4`, `-tour-16x9.jpg`, `-tour.en.vtt`, `.pdf`; `public/proposals/dental-clinic-management-software/logo.svg` |
| `scripts/lib/it-lint.mjs`, `scripts/seo-lint.mjs` | changed | §3.6 and the proposal-family check (§6.3) |
| `scripts/proposals.test.mjs`, `scripts/it-services.test.mjs` | changed | §6.3 |
| `scripts/routes.json`, `scripts/agent-tools/cutover-check.sh` | changed | the new path; live markers (200, canonical, VideoObject, PDF 200) |
| `src/content/services.ts` | changed, two lines | the software pillar's proposals line; the AI page's link (after push 27a) |
| `src/content/blog/clinic-marketing-kerala.md` | changed, one sentence | the link, with its dated change line |
| `docs/SEO-KEYWORDS.md`, `docs/SEO-BLOG-PLAN.md`, `docs/CONSENT-REGISTER.md`, `docs/TASKS.md`, `docs/research/dental-2026-10-11/` | changed or new | the page's row and a §3 note that a proposal may carry its solution's product phrase when it offers a priced build; the posts; the register row (Xale AI and Skymark lines in their approved words, no clinic named); T, D and N rows (next free IDs after the pending audit lands); the plan copy |
| `~/marketlube-video/<name>-tour/` | new | `vo/`, `music/` (licence note), `sfx/` (copied from `safardesk-tour/sfx`), `check/`, `README.md` |

### 6.2 Contract additions (`types.ts`; all optional, so SafarDesk renders byte for byte as today)

- `kind?: "client" | "open"` (default "client"). With "open": "What a clinic needs" (not "What you asked for"), "A clinic needs" (not "You asked for"), the lead without "in your words", "Made for" (not "Prepared for"), "Prices reviewed" (not "Valid until"), and the price block from `prices`.
- `brand?: { bg; fg; accent; mint; logo; mark }` for the bar, the cover card, the hub card, the share card.
- `prices?: { core: PriceId; care?: PriceId; addOns?: PriceId[] }`.
- `ai?: { title; lead; blocks: { name; does: string[]; never: string[]; price?: PriceId }[]; rulesNote }` for the assistant, the receptionist, Automations and the follow-up widget.
- `markets?: { country; currency; rules: string[]; hosting: string; extras: string[] }[]` for "What changes by country".

### 6.3 Lints and tests

- **`scripts/proposals.test.mjs`:** the registry holds two proposals and the hub stays noindex; the dental page's title, meta (140 to 160), H1, kicker, slug; open-proposal wording never says "You asked for", "in your words", "in total" or "valid until"; every printed price equals prices.ts in all seven currencies; the Gulf figures within −5% and +1% of the AED figure's dollar value; Offers carry `minPrice`, never `price`; the tour files exist and the VideoObject is named "<Name> tour: <keyword>" with a dated `uploadDate` with its time zone; the sample data adds up (visits today equal the chairs' bookings; invoices raised equal collected plus advances applied plus still to collect; part payments sum; receivables ageing buckets sum to the total; low-stock flags match stock and thresholds; the follow-up widget's count equals its items; every AI chat answer equals the data it cites); honesty patterns never appear in content or kit strings: diagnos, detects (caries|decay|cavities), cures, guarantee, used by, trusted by, clinics use, customers love (and, as for every proposal, no "best", "top" or "#1" in the title or H1); "Sample data" appears in the screens and the tour; the receptionist copy says it is an AI; the Skymark line only in its approved words (CONSENT-REGISTER: "the AI receptionist we have in place for Skymark Education", "reported by our team"; never how it works, until G27d).
- **`scripts/it-services.test.mjs`:** the widened figure and money patterns (a wrong "from KWD 450" fails, "from KWD 400" passes, "from INR 1,00,000" is read); the narrowed exemption (SafarDesk's path exempt, the dental path checked).
- **New seo-lint check, proposal family:** each proposal's visible main text against every other proposal's: 8-word overlap at most 20% (`OVERLAP_MAX`) and at least 5 unique facts (`UNIQUE_MIN`), with the template's fixed strings marked `data-lint-template`. The proposals plan §3 promised "the unique-facts lint applies"; today `IT_PAGES` doesn't include proposals.
- **SafarDesk regression:** its page HTML diff limited to the dynamic kit loading; its PDF reprinted to a scratch path still prints 19 pages; its proposals tests unchanged and green.
- **Build gate:** a LIVE snapshot build ending "seo-lint: all checks passed".

### 6.4 The PDF

`scripts/proposal-pdf.mjs` needs no change (it prints any proposal slug from a running production server, A4, print media, links rewritten onto marketlube.in, analytics and MP4s blocked, every video muted). New print work: the product bar hidden, the AI block and the country table as `pp-keep` blocks, the seven-market price table on the price page, `DentalScreensPrint` two screens per A4 page, the tour block saying where to watch. Target at most 24 A4 pages (SafarDesk: 19 pages, 1.2 MB). Print from a build of the final content, commit `public/proposals/<slug>.pdf`, build and deploy again (the script's own note).

### 6.5 The video (the SafarDesk pipeline, reused)

- **Stage:** `DentalTour.tsx`, deterministic at 1280 × 720 (it draws the state at time `t`), recorded through the generalised dev stage (`window.__tourSeek(ms)`, `__tourDuration`, `__tourReady`, `__tourEvents`) at 60 fps with device scale 1.5 (1920 × 1080 frames), about 3,900 frames for 65 seconds.
- **Audio** in `~/marketlube-video/<name>-tour/`: the voice by Gemini TTS, voice Puck (Marketlube's brand voice: the brand film and SafarDesk's tour), all lines in one batch after the daily quota resets (about 10 requests a day per model; Kokoro as the fallback); a different licensed Mixkit bed in the same energy, with its licence note, so the two tours don't sound alike; SafarDesk's 14 synthesised effects reused; the same checks (two speech-to-text ears, loudness, onsets for the zooms; "Marketlube" heard clearly, the fix SafarDesk needed). Mix as SafarDesk's: voice −16 LUFS, bed ducked 9 dB plus a 5 dB voice-band dip, master −16 LUFS and −1 dBTP or better.
- **Encode and embed:** 1080p and 720p MP4s, a poster, WebVTT captions; the film object in `films.ts`; FilmPlayer through the kit (muted in view, sound one press away, captions, "Watch full screen"), labelled "Sample data" and "AI voice-over". About 25 to 30 MB for the 1080p file and 12 to 14 MB for the 720p **(assumption, from SafarDesk's 24.4 and 12.1 MB for 58 seconds)**.
- **House rules on the Mac:** heavy jobs through `bin/heavy`; one muted browser at a time (`--mute-audio`, a volume-0 init script); audio checked with ffmpeg and speech-to-text, never played aloud; tests never click the WhatsApp, phone or email links ("Start this project" is a wa.me link).

### 6.6 Effort with parallel agents (SafarDesk took about 3 hours from go to live, about 4 hours to the narrated tour)

| Step | Agents (at most two heavy jobs at a time on the 8 GB Mac) | Time |
|---|---|---|
| 0 | Founder: the name, the slug, the decisions in §7 (defaults run) | 15 minutes of his time |
| 1, in parallel | A: contract, template variants, product bar, prices.ts, price.ts, offers.ts, lints, tests, `/pricing`, llms.txt, hub and share card, dynamic kits (light, short heavy steps for type checks). B: dental kit part 1, sample data, app shell, dashboard with the follow-up widget, calendar, patient profile with the tooth chart, billing and receivables (heavy: dev server and one browser). C: content file from the plan and the rules (light). D: audio prep (light) | about 2 hours |
| 2 | B continues with part 2: AI chat, the receptionist's call log, Automations with the run log, inventory, accounts, the phone patient portal, print copies. E: tour component on the voice timings, then frame recording, mix, encodes (heavy). F: integrate, LIVE build, PDF (heavy, after B) | about 2 to 2.5 hours |
| 3 | Two verifiers sharing one LIVE server (words, facts, prices and rules; design, phones at 390 to 1440, PDF, video, accessibility, page weight), one fix round, a final build | about 1.5 hours |
| 4 | Release: merge `redesign/midnight` first (push 24b is building now), deploy from the worktree, live audit, IndexNow, the page first in that day's indexing plan | about 30 minutes |
| **Total** | | **about 6 to 8 hours** |
| Posts 2 to 5 | one agent each, research, fact-check, write, lint, then a small release | about 1 to 1.5 hours each |

More screens, harder ones (calendar, tooth chart, AI chat, call log, Automations), five template parts and two lint changes make it about twice SafarDesk.

---

## 7. Decisions for the founder (each default runs unless he says otherwise)

| ID | Question | Default |
|---|---|---|
| S1 | URL | `/proposals/dental-clinic-management-software`; `custom-dental-clinic-software` if the SEO stage's Planner read favours the hire phrase. Fixed before launch |
| S2 | Say plainly that no clinic runs it yet | Yes, near the top: "No clinic runs <Name> yet. This is the system we would build for yours." |
| S3 | Gulf prices | AED, QAR and SAR 5,000; KWD 400; OMR and BHD 500 (§3) |
| S4 | Care with hosting | From ₹2,000 a month with hosting for one clinic (his SafarDesk band); the list's `AT_COST` line prints its usage-only variant here |
| S5 | AI add-on prices | The list's rows (₹1,50,000 and ₹2,00,000; AED 8,000 and 10,000), no new numbers |
| S6 | Payment terms on the page | SafarDesk's: 50% advance, 50% on completion and testing approval |
| S7 | Font | An open-licence face, unless he buys a Luxora Grotesk web licence |
| S8 | Rows on `/pricing` | Yes, both, linked to the proposal |
| S9 | AI in the Gulf | India first; UAE AI only after a UAE-hosted route is confirmed; other Gulf AI calls off until confirmed |
| S10 | Skymark's AI receptionist on the dental page | Named in its approved words, with the page added to its register row; fallback: link the AI page instead |

---

## 8. Risks

| # | Risk | Mitigation |
|---|---|---|
| 1 | Reads as a product with users | open-proposal labels, the "no clinic runs it yet" line, "Sample data" on every screen and the tour, no testimonials, ratings, counts or "used by"; the honesty tests (§6.3) |
| 2 | Medical or diagnostic claims (software that diagnoses can be a regulated medical device; not verified per country) | no diagnosis, no treatment or dose suggestions, no "AI detects"; the assistant only finds and summarises the clinic's own records; ref-2's patterns excluded; the test patterns |
| 3 | AI calls break a country's rules | §5's launch scope; consent per channel with dates; India first; UAE AI only in-country |
| 4 | UAE health data leaves the UAE (Art. 13: AED 500,000 to 700,000) | UAE clinics hosted in the UAE; AI routes confirmed first; never "hosted in Mumbai" for a UAE clinic |
| 5 | Doorway drift (place pages "just for Kuwait") | §4.4; the proposal-family and unique-facts checks; any new place URL needs a client there |
| 6 | Cannibalisation with the AI page, IT16, IT17, xale.in | §4.7; no "ai receptionist" or "ai telecaller" targeting |
| 7 | Price contradictions (`/pricing`, the page, Offers, llms.txt) | prices only from prices.ts; the narrowed exemption; the widened lint |
| 8 | SafarDesk changes by accident | optional contract fields; the regression checks |
| 9 | The ₹1,00,000 floor is below the cost of a first build if no base exists | build the kit as real, reusable UI and the core back end once (or narrow the from-scope); the "ready design" sentence only when true |
| 10 | Care at ₹2,000 with hosting doesn't cover a dedicated server | shared infrastructure per country; dedicated servers quoted |
| 11 | Second kit and font slow the SafarDesk page | `next/dynamic` per kit; measure JavaScript per route before and after |
| 12 | Copying the references | visual language only; no "Medica", "Uxeto", portraits or layouts copied |
| 13 | Font licence | open-licence face unless a web licence is bought |
| 14 | Conflicts with work in flight (push 24b building, the pending-audit TASKS edits, push 27a rewriting the AI page, push 26) | branch from `redesign/midnight` after 24b merges and merge it again before deploy (the 24a lesson); the AI page line ships with or after 27a |
| 15 | The Mac (8 GB) | `bin/heavy`; one browser at a time; frames deleted after encoding |
| 16 | Indexing slots (34 of 118 known URLs indexed on 4 Oct) | one page now, posts as they are ready; the page first in that day's indexing plan; IndexNow on deploy |
| 17 | Repository weight (about 40 MB of video a tour) | tight encodes; the 720p lite file for phones |
| 18 | The Gemini TTS quota | record all lines in one batch after the daily reset; Kokoro fallback |

---

## 9. What I could not verify, and sources

**Not verified:** the KWD basket rate on the build day (0.307 a dollar assumed); the full text of CST Decision 493/1444 (search summaries only); Saudi rules on keeping health data in the Kingdom; whether Qatar requires a permit to process health data; that Kuwait has no general data protection law that reaches clinics (absence of evidence); any telemarketing rules in Oman and Bahrain; which UAE exceptions to Art. 13 (by Health Authority decision) cover a clinic's cloud and AI tools, and which voice and model services run in the UAE; the official texts of UAE Cabinet Resolutions 56 and 57 of 2024 (facts.md §8 item 7), so whether a patient's reminder counts as a marketing call; which TRAI number series a health service call should use (facts.md §8 item 25); Luxora Grotesk's web licence terms; per-clinic hosting costs behind the ₹2,000 care floor; the distance from Calicut to Kochi; demand volumes (the SEO stage's Keyword Planner run is still to come).

**Sources** (read 11 Oct 2026 unless stated):
- Repo files listed at the top (read 02:05 to 02:50 IST); the AI agents facts, `docs/research/ai-agents-2026-10-09/facts.md` (sources read 9 Oct 2026); the IT plan and `pricing.md` (9 Oct 2026); the proposals plan (10 Oct 2026).
- Federal Law No. 2 of 2019 on the Use of ICT in Health Fields, Arts. 13, 16, 17, 20, 23, 24, and Cabinet Resolution No. 32 of 2020, Arts. 6 and 7: Department of Health Abu Dhabi, *Encyclopedia of Health Legislation, Book 10: Legislation on ICT in Health Fields*, third issue, Feb 2023 (downloaded by the rules stage at 02:12 IST; read from `rules-work/text/uae-doh-ict-law.txt`).
- The SEO stage's autocomplete and DuckDuckGo reads, `seo-work/suggest/*.log` and `seo-work/raw-ddg/parsed.json`, 02:09 to 02:14 IST.
- [CST, Approval of Regulations for Curbing SPAM Messages and Calls](https://www.cst.gov.sa/en/regulations-and-licenses/decisions/Regulation-469) (decision 493/1444, 17 Oct 2022); the rules' content from a search summary only.
- [myctrl.tools, Saudi PDPL Article 25](https://myctrl.tools/frameworks/sa-pdpl/article-25) and [Latham & Watkins, Saudi Arabia's data protection law enters into force (Dec 2023)](https://www.lw.com/en/insights/2023/12/Saudi-Arabias-data-protection-law-enters-into-force), via search results.
- [Mondaq, New national privacy law in Qatar](https://www.mondaq.com/privacy-protection/544052/new-national-privacy-law-in-qatar) and [IntelligentCIO (20 Nov 2016)](https://www.intelligentcio.com/me/2016/11/20/new-national-privacy-law-in-qatar/), via search results.
- [Clym, Kuwait Data Privacy Protection Regulation 26 of 2024](https://clym.io/regulations/kuwait-data-privacy-protection-regulation-26-2024) and [Access Partnership](https://accesspartnership.com/access-alert-kuwaiti-regulator-introduces-new-data-protection-regulation), via search results.
- [CMS, Oman personal data protection law: entering the enforcement phase](https://cms.law/en/omn/legal-updates/oman-personal-data-protection-law-entering-the-enforcement-phase) and [DLA Piper (Mar 2024)](https://www.dlapiper.com/en/insights/publications/2024/03/omans-leap-towards-data-protection-unveiling-the-new-implementing-regulation), via search results.
- [Clyde & Co, Five questions you should ask about Bahrain's new data protection law (Sep 2018)](https://www.clydeco.com/en/insights/2018/09/five-questions-you-should-ask-about-bahrains-new-d), via search results.
- [Herbert Smith Freehills, New data protection law introduced in the UAE: 10 key takeaways (Dec 2021)](https://www.herbertsmithfreehills.com/latest-thinking/new-data-protection-law-introduced-in-the-uae-%E2%80%93-10-key-takeaways), via search results.
- [Fontspring, Luxora by Fontastica](https://fontspring.com/fonts/fontastica/luxora) and [MyFonts, Luxora Grotesk](https://myfonts.com/fonts/fontastica/luxora-grotesk), via search results.
