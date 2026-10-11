# Lintora: the construction ERP plan

## Founder summary (11 Oct 2026)

- **Name: Lintora** (lin-TOR-uh), from *lintel*, the beam over every door and window: a word builders know, three beats like Odanta and Tailora, easy in English, Malayalam, Hindi and Arabic, and no product in our trade uses its root as far as we know. **Not cleared:** no web, app store or register search could run (N1). Fallback: Corbely. Logo: an amber beam on two white posts.
- One system for **contractors, builders and developers, and interior fit-out firms** in India (Kerala first) and the six Gulf states, built for each company from a ready design, scope and price. **No construction company runs it yet**, and the page says so in its first lines.
- **In the core** (279 of 380 features; features.md §5.26):
  - Every ask in your brief: leads; projects with **their own board for each team** and hand-offs between them; accounts; automations (45 starter rules); WhatsApp updates; the **client portal** (work status, live view from the site's own CCTV at one site, amounts paid, **where the money went**, change approvals); estimating; purchases, stores and subcontractors; equipment and fleet; labour, payroll and HR with India's PF, ESI and the 1% cess.
  - What the brief missed: change orders, drawings and RFIs, quality, safety and snags, RA bills with retention and TDS, work in progress and unbilled revenue, post-dated cheques, insurance and guarantees, an offline site app, roles and an audit log.
  - **Languages:** English, Malayalam and Hindi on the site app and the wage slip; the client portal in English and Malayalam.
  - **For a Gulf company:** VAT tax invoices in its currency, three-decimal dinars, a bilingual Arabic and English invoice and receipt.
- **Add-ons:** Ask Lintora (AI), site reports by voice, the WhatsApp enquiry assistant, each further branch, company or live view site, the Gulf payroll pack (one country), Arabic screens, developer sales, online payments, the client app in the stores. **Quoted:** e-invoicing connections, hosting inside a Gulf country, other worker languages.
- **The page:** marketlube.in/proposals/construction-erp-software, "Lintora: Construction ERP for Contractors and Builders": sixteen interactive sample screens, a country table for India and the six Gulf states, a print layout for the PDF, and a 75-second, 16-scene tour waiting for your voice and music.
- **Prices** (from, before tax; 50% to start, 50% on completion and testing approval):
  - **Core, from USD 1,500:** INR 1,40,000 · AED, QAR or SAR 5,500 · KWD 450 · OMR or BHD 550, with 3 months of hosting and live view at one site; a first draft in about 2 weeks, live within 8 weeks.
  - **Care with hosting** from month 4: INR 3,000 · AED, QAR or SAR 500 · KWD 40 · OMR or BHD 50 a month.
  - Further live view sites INR 1,000 or AED 250 a month each; Gulf payroll pack AED 5,000 a country; Arabic AED 10,000; developer sales INR 2,00,000; AI at the price list's own rows.
- **Ten posts, never place pages,** all held until released: CN1 cost in India, CN2 Kerala, CN3 UAE, CN4 Saudi Arabia, CN5 RA bills and retention, CN6 GCC payroll and summer hours, CN7 ERP or site app, CN8 site cameras and privacy, and two being written now: **CN9** a construction CRM for contractors (/blog/construction-crm-contractors) and **CN10** what construction software costs across the six GCC countries (/blog/construction-software-cost-gcc).
- **Research limits:** the run's shared search budget ran out early and every page fetch failed, so outside facts come from search extracts and earlier repo reads (4 to 11 Oct 2026). Nothing we could not confirm is printed as settled; twelve facts to re-read are in critic.md §3.
- **Your decisions** (each default holds unless you say otherwise; all are in section 11):
  1. **N1 Name:** Lintora, and no release until the web, app store and register searches pass.
  2. **PD1 Build the base once, at our cost,** so "from USD 1,500" holds: yes (effort not estimated yet).
  3. **PL1 Where the money went:** cost-plus clients see real spend; lump-sum and item-rate clients see the value of work done by package.
  4. **PL2 Worker languages:** English, Malayalam and Hindi in the core; others quoted, each with a native speaker.
  5. **PL3 Release order:** after Odanta and Tailora (Lintora's page links theirs).

---

**What this is.** The plan for the construction ERP open proposal, written on 11 Oct 2026 on branch `claude/construction-erp` from the founder's brief and the stage files in this folder (`features.md`, `seo.md`, `rules-india.md`, `rules-gcc.md`, `pricing.md`, `name.md`, `brand.md`, `screens.md`), after the critic's review (`critic.md`) and the fixes it asked for. Tailora's plan (`docs/research/pets-2026-10-11/plan.md`) is the model, and Odanta's (`docs/research/dental-2026-10-11/plan.md`) behind it; where this file is short, their reasoning applies unchanged and is named.

## 1. In one minute

Lintora is Odanta's and Tailora's offer for a bigger trade: a ready design we build into a working system for each construction company, priced "from", with AI and heavier parts priced on their own. The market (`seo.md`, "The answer in brief"): "construction erp software" is a real Indian search (1K to 10K a month on Keyword Planner); Indian results are lists, directories and one content farm; Kerala has thin listings and no page on its own rules; the Gulf has vendors and implementers who rarely print a price. Nobody we read joins a board for each team, a client portal with live CCTV and an honest money view, and WhatsApp-first rules, with Indian and Gulf money and labour rules, at a dated price in seven currencies.

## 2. The brand

`brand.md`: the name and why (§1, from `name.md`), the lintel logo (§2), Poppins through the site's own font setup (§3), the palette with every pair measured (§4: ink, paper, blueprint blue for action, amber as the one accent, night for the rail), shapes and the site-camera art (§5), motion (§6), and Lintora's place on marketlube.in (§7). If the name changes, `brand.ts` (`PRODUCT`) and `brand.md` §2.4 carry the switch in one place.

## 3. The product

The module tree is `features.md` §4 (25 modules). After the review it holds **380 features: 279 core, 72 add-on, 29 later** (§5.26). The changes made on 11 Oct 2026, so the page and the price list agree:

1. **The Gulf, one meaning** (`critic.md` must fix 3). "The Gulf pack" meant three things across the files. Now: the **Gulf core** (in Lintora Core) holds VAT tax invoices in the company's currency, three-decimal dinars and a bilingual Arabic and English invoice and receipt (AC-19, AC-20, RP-13 and SG-08 moved to core); the **Gulf payroll pack** is priced per country (salary file, gratuity, midday break, Ramadan hours, nationals counts); **Arabic screens** are priced on their own; **e-invoicing connections** are quoted (AC-25, split out). One table: `pricing.md` §5.15. `rules-gcc.md` §14 is retagged to match.
2. **Worker languages** (must fix 2): English, Malayalam and Hindi on the site app and the wage slip are core (MB-04, HR-14); Bengali, Assamese, Odia, Tamil and other worker languages are an add-on, quoted per language, each written with a native speaker (MB-07, MB-10).
3. **Gaps a buyer will ask about** (must fix 10; `features.md` §5.27): 12 new rows. Core: work in progress and unbilled revenue, UAE corporate tax fields, post-dated cheques, an insurance and guarantee register, the GSTR-2B check, TDS certificates, liquidated damages, approval evidence for OTP approvals. Quoted: the percentage of completion schedule, price variation claims, a licensed e-signature. Later: Saudi zakat fields.
4. **Law and rule fixes** (must fix 13): TDS on contractors under s. 393 of the Income-tax Act, 2025 from 1 Apr 2026 (s. 194C before); the MSME payment rule under s. 37(2)(g) (s. 43B(h) before); wages by bank transfer or electronic mode, never cash (HR-06); the owner's evening summary (AR-29) and the PM's missing-report alert (AR-20) move to 8:30 pm, outside the 9:00 pm to 8:00 am quiet hours.

**Counts as the page prints them:** AI-08 ("never approves bills, moves money or messages a client on its own") is a standing rule, not a feature, as Tailora counted its rule: **core 279, add-on 71, later 29, rule 1, total 380.** Starter rules: 50, of which **45 run in the core** (AR-27 and AR-47 come with the Gulf payroll pack; AR-48 to AR-50 with developer sales).

**What the AI does and never does:** Ask Lintora answers from the company's own records, shows what it looked up, and acts only after Confirm; it never approves a bill, moves money or messages a client by itself (`features.md` §5.25). Lintora makes no AI phone calls in this plan (`features.md` §6.1; PD14). AI by country as Odanta's C14: India first, the UAE only on UAE-hosted services, the other Gulf states off until the company's adviser confirms (`pricing.md` §5.10).

**Where the money went** (`features.md` §8; decision PL1): the contract type decides what the client sees. Cost-plus and owner-managed jobs: real spend with bill photos, by package and cost type, with the company's fee on its own line. Lump-sum jobs: value of work done per package against billed and paid. Item-rate jobs: quantity done times the agreed rate, by package, with measurement sheets. The contractor's own costs, rates and margins never show on a fixed-price job. The sample villa is lump sum.

## 4. The screens

`screens.md`: the sample world (§2), the **sixteen screens** (§3) and the tour (§4). The viewer's order: Today · Leads and sales · Estimate and BOQ · Project and schedule · Team boards · Daily site report (site tablet) · Site cameras · Procurement and stock · Subcontractors · Equipment and fleet · Workforce, attendance and payroll · Accounts and billing · Automations and WhatsApp · Quality, safety and drawings (site tablet) · Ask Lintora (add-on) · Client portal (phone).

**What is folded where** (`features.md` §12 listed 17 screens; the build shows sixteen):

- **Drawings and RFIs** sit in the quality screen (its "Drawings and RFIs" tab: the current revision, RFI-014 pinned on the drawing).
- **Change orders** sit in the client portal (CO-03 approved with an OTP) and in Today's approvals; the change register has no screen of its own.
- **Developer sales, reports, and settings and roles** have no screen of their own: developer sales is an add-on for developers only; reports and settings are described in the coverage table.
- **Site cameras** and **Ask Lintora** each get a screen, which `features.md` §12 did not have.

## 5. The page

`/proposals/construction-erp-software` (`seo.md` §5.1: it carries the measured head "construction erp software" and no place name). An open proposal on Odanta's template, in its own route folder so its kit loads nowhere else. Content: `src/content/proposals/construction-erp-software.ts`.

| Item | Text |
|---|---|
| Title | Lintora: Construction ERP for Contractors and Builders (54; an absolute title, since " \| Marketlube" would pass 60) |
| Meta | Lintora, construction ERP from INR 1,40,000: leads, BOQ estimates, team boards, purchases, labour, equipment, accounts, a client portal, WhatsApp updates. (154; the figure built from `construction-core`) |
| H1 | Lintora: construction ERP for contractors, builders and interior fit-out firms |
| Honesty line | No construction company runs Lintora yet. This is the system we would build for yours: the design, the scope and the price are ready. |
| Sections | Odanta's order: at a glance, in short, the needs, the AI block (does and never does), roles, sample screens, a day, coverage, the country table, how it is built, "Everything can be customised", "We build other software too", our work, the timeline, the price, extras, included and not included, terms, questions, next steps |
| CTAs | "Start this project" (WhatsApp) and "Contact us" (/contact?need=build) |
| Proof | Xale CRM in xale.in's words (AG-P1; AG-P14 always with AG-P15), ReelsBuddy's ERP in the words SafarDesk's page prints; SafarDesk, Odanta and Tailora named as other systems we have scoped, never as delivered work. **No construction client is named on the page** (SD1, decided): the two Calicut builders we market for stay on their own case studies |

**The country table** (`rules-india.md`, `rules-gcc.md`; `seo.md` §5.5): India, the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain, one row each, every cell our reading and "not legal or tax advice". India's row uses the cess as it stands since the labour codes: 1% of the cost of construction without land, own houses up to ₹50 lakh outside it (`rules-india.md` §3.5). The UAE row says the 30 Oct 2026 e-invoicing provider deadline (revenue of AED 50 million or more) in the past, since it passes before release. GST rates on works contracts are "the rates your accountant sets", because the sources disagree after 22 Sep 2025 (`rules-india.md` §1.1).

## 6. Pricing

`src/content/prices.ts`, ten rows after Tailora's (`pricing.md` §7), all `listedOn: "proposal"` with `page` the Lintora page, so the price lint allows them on that page and its price posts only. The core is your "from USD 1,500": FBIL's INR 96.7733 a dollar (8 Oct 2026) gives INR 1,45,159.95, rounded down within 5% to INR 1,40,000 (it holds from 93.34 to 98.24 rupees a dollar); AED 5,508.75 rounds to 5,500; the dinars follow `DINAR_RULE` (`pricing.md` §4). The Gulf figure sits at dollar parity, not the list's India × 1.3 rule, on your word (PD3). USD is not printed (§4.4). The AI add-ons are the list's existing rows (`ai-assistant`, `ai-step`, `ai-whatsapp`, `care-sw`); the voice agent stays off the page (PD14). The page prints every figure through the price helpers; none is typed.

| id | name | INR | AED, QAR, SAR | KWD, OMR, BHD | unit |
|---|---|---|---|---|---|
| construction-core | Lintora Core | 1,40,000 | 5,500 | 450, 550, 550 | once |
| construction-care | Lintora care with hosting | 3,000 | 500 | 40, 50, 50 | month, from month 4 |
| construction-branch | Lintora: each further branch | 25,000 | 1,500 | 120, 150, 150 | once |
| construction-company | Lintora: each further company | 50,000 | 2,500 | 200, 250, 250 | once |
| construction-site-view | Live site view: each further site | 1,000 | 250 | 20, 25, 25 | month |
| construction-payroll-gcc | Gulf payroll pack, one country | (never printed) | 5,000 | 400, 500, 500 | once |
| construction-arabic | Lintora in Arabic | (never printed) | 10,000 | 800, 1,000, 1,000 | once |
| construction-sales | Developer sales | 2,00,000 | 10,000 | 800, 1,000, 1,000 | once |
| construction-paylink | Lintora online payments | 25,000 | 1,500 | 120, 150, 150 | once |
| construction-apps | Client app in the stores | 1,00,000 | 5,000 | 400, 500, 500 | once |

**Quoted, never "from"** (`pricing.md` §5.11): e-invoicing connections (UAE, Saudi Arabia, Oman), hosting inside a Gulf country until a shared deployment runs there, Kuwait payroll until KWPS is read, Dubai off-plan fields, camera service and GPS tracker links, face attendance, worker languages beyond the core three, Tally export, the percentage of completion schedule, price variation claims, a licensed e-signature. Tally's own prices were dropped from the research as unconfirmed (`pricing.md` §3.1).

## 7. Supporting content

Ten posts in `src/content/blog/`, each dated `2099-01-01` (held) until the lead sets its real day on release, each with facts only it carries, a "checked on" date, "not legal or tax advice" where rules appear, and a box that links the page (`seo.md` §6). Places live in the country table and in these posts, never in a page of their own (`seo.md` §5.10).

| ID | Title | Slug | State |
|---|---|---|---|
| CN1 | Construction ERP Cost in India (2026): Apps, ERPs, Custom | /blog/construction-erp-cost-india | held; Tally left out (no confirmed price) |
| CN2 | Construction Software in Kerala: Kochi to Calicut | /blog/construction-software-kerala | held; the ₹50 lakh cess rule |
| CN3 | Construction Software in the UAE: WPS, VAT, Midday Break | /blog/construction-software-uae | held; the 30 Oct 2026 deadline in the past |
| CN4 | Construction Software in Saudi Arabia: ZATCA, Mudad, GOSI | /blog/construction-software-saudi-arabia | held; GOSI rates to read on gosi.gov.sa first |
| CN5 | RA Bills and Retention for Contractors in India and the GCC | /blog/ra-bill-retention-contractors | held |
| CN6 | Construction Payroll in the GCC: WPS and Summer Work Hours | /blog/construction-payroll-wps-gcc | held |
| CN7 | Construction ERP or a Site App? How Contractors Choose | /blog/construction-erp-vs-site-app | held |
| CN8 | Live Site Cameras for Clients: Privacy Rules for Builders | /blog/construction-site-camera-privacy | held; only after a lawyer reads the India and UAE lines |
| CN9 | Construction CRM for Contractors: Enquiry to Signed Job (working title) | /blog/construction-crm-contractors | being written now (a held draft exists); builders selling units stay with `/blog/real-estate-crm-kerala` |
| CN10 | What construction software costs across the six GCC countries | /blog/construction-software-cost-gcc | being written now; Gulf prices only from `prices.ts`, and CN1 links it for the Gulf |

CN9 and CN10 answer your brief's "construction crm" and "pricing based on different nationals" (`critic.md` must fix 8); `seo.md` §6.2 records the change. A post led by project management tools is still open: CN7 and the page's H2 "Projects with a board for every team" carry that phrase for now.

## 8. The tour

`screens.md` §4: 16 scenes, about 75 seconds (75.36 s on a 125 BPM grid), 1280 by 720, deterministic, "Sample data" on every frame, no prices of ours. The stage is planned at `/dev/proposal-tour?kit=construction` with `window.__tourSeek(ms)` and `window.__tourDuration`, as the pets kit has. The scene lines in the content's `tour.transcript` are the captions now and the voice-over script later; the lead adds the voice, the music and `lintoraTour` in `src/content/films.ts` on the Mac, which turns the page's tour section, its VideoObject and its video sitemap entry on. A 14-scene cut (about 67 s) drops equipment and accounts.

## 9. The build

One cloud session on `claude/construction-erp`, which carries Tailora's branch and the Odanta snapshot before it (`docs/HANDOFF-PROPOSALS.md` §1). Done so far, in commits: the research, the ten price rows with their offers, lint entries and tests, eight held posts and their routes, the kit foundation (tokens, frames, charts, camera art), the logo, brand and screens plan, the name, the handoff file and the critic's report. In progress: the page content, the kit's screens and sample data (`src/components/proposals/construction/data.ts`), and CN9 and CN10. Odanta's and Tailora's files are never edited; shared files get Lintora's parts beside theirs.

**Build fixes still to do** (from the review; none is in the research files):

1. **`data.ts`, the sample day** (`critic.md` must fix 11): it repeats Tailora's day and time, Wednesday 28 October 2026 at 11:40 am. Pick another day and time so the two proposals look different and keep their own dates for the proposal-family check, then re-check every weekday, deadline and "days left" figure in the sample (`screens.md` §2).
2. **`data.ts`, the portal's dirham rate:** the sample rate of ₹24.00 for AED 1 sits about 9% under FBIL's ₹26.3477 (8 Oct 2026, `pricing.md` §2), which a Gulf-based owner will notice. Use ₹26.00, still labelled "for reference only, set by Sample Builders" (paid ₹49,92,000 is then AED 192,000). While there: P-101's 54.3% uses ₹1,07,10,000 as its base while its package table adds to ₹1,04,00,000; add the two approved changes as package rows, or use one base.
3. **`data.ts`, the rules:** AR-29 runs at 8:30 pm, not 9:00 pm (the day already says 8:30 pm), and AR-20's PM alert too; the rules' add-on tag "GCC pack" becomes "Gulf payroll pack".
4. **The page's coverage block:** counts to core 279, add-on 71, later 29, rule 1, total 380; Gulf currency, VAT, weekend and VAT summaries move to the core column; the review's rows join the accounts, change orders and company rows; the site app row's add-on reads "Bengali, Assamese, Odia, Tamil and other worker languages (quoted); Arabic", with no "later" item; the workforce row says "wage slips in English, Malayalam or Hindi".
5. **Add-on labels in the sample** (`critic.md` must fix 4): the Dubai company (each further company), the UAE payroll pack (the WPS card), live view at two further sites, the portal's Pay button and AR-13's pay link (online payments), and every wage slip in Bengali, Assamese, Odia or Tamil carry an "Add-on" tag, as Tailora's screens do. The tour's line "wage slips in each worker's own language" follows the same decision.
6. **`screens.md`** (not edited in this pass): §2.1 and §3.13 still say "the GCC pack"; they become "the Gulf payroll pack" and "Arabic (add-on)".
7. **`prices.ts`:** `construction-arabic`'s scope names receipts, which the Gulf core already prints in Arabic and English; it should name statements and letters instead.
8. **The tagline** (N2): if the default holds, `brand.md` §0 and the content's `brand.tagline` change to "Every site, every team, every bill."
9. **`docs/HANDOFF-PROPOSALS.md` §4** (must fix 15): filled at the end of the build.

## 10. SEO and measurement

`seo.md` §5: the keywords (primary "construction erp software"), the heading map (one phrase family per H2), the FAQ list, the schema (a Service with Offers and a BreadcrumbList; never FAQPage, Product, SoftwareApplication, AggregateRating or Review) and the internal links. §8 holds 66 phrases for one Keyword Planner run; only a few construction phrases were measured (S1). With Lintora the registry holds four proposals, so the `/proposals` hub stays indexable. Rank tracker IDs K208 and B15 are free (`seo.md` §8). The slug changes once, before launch, only if Planner shows "construction management software" far larger and you want the page led by project management (`seo.md` §5.1).

## 11. Founder decisions, with defaults

Every default holds unless you say otherwise. PD are from `pricing.md` §8, N from `name.md` §7, SD from `seo.md` §5.9, PL are this plan's.

| # | Decision | Default |
|---|---|---|
| PD1 | Build the Lintora base once, at our cost, so the core can be INR 1,40,000 | **Yes.** Estimate the base's effort before the first quote is signed (not estimated) |
| PD2 | The rupee core | **INR 1,40,000** (USD 1,500 at 96.7733, rounded down within 5%) |
| PD3 | The Gulf core | **AED, QAR or SAR 5,500; KWD 450; OMR or BHD 550** (your brief: dollar parity), not AED 7,000 by the list's × 1.3 rule |
| PD4 | Go-live | **Within 8 weeks**, a first working draft in about 2 weeks |
| PD5 | Care with hosting | **INR 3,000 a month**; AED 500; KWD 40; OMR or BHD 50; from month 4; the Gulf figure once a shared deployment runs there |
| PD6 | Gulf basics in the core | **Yes:** VAT tax invoices in the company's currency, three decimals, a bilingual invoice and receipt (`pricing.md` §5.15) |
| PD7 | Branches and companies | **Branch INR 25,000; company INR 50,000** (AED 1,500 and 2,500) |
| PD8 | Live site view | **First site in the core; INR 1,000 or AED 250 a month for each further active site** |
| PD9 | Gulf payroll pack | **Priced, AED 5,000 a country** |
| PD10 | Kuwait payroll | **Quoted until KWPS's file rules are read** |
| PD11 | Arabic | **AED 10,000** for screens, the client portal, the site app and the documents |
| PD12 | Developer sales | **Priced, INR 2,00,000 or AED 10,000** |
| PD13 | /pricing | **Proposal only** until you release the page; then list Core and care, as Odanta's |
| PD14 | AI voice agent | **Off the page at launch**; `ai-voice` at its list price on request |
| PD15 | Payment terms | **50% to start, 50% on completion and testing approval** (yours) |
| PD16 | Tally export | **Quoted** |
| N1 | Name | **Lintora**, once `name.md` §6 steps 1 to 3 pass; Corbely if it fails. Never a web address for the product |
| N2 | Tagline | **"Every site, every team, every bill."** (`name.md`). `brand.md` and the page print "Every site, every rupee, every day.", which names one currency and does not suit the Gulf; change both if the default holds |
| N3 | Who runs the IP India search (it needs a person for the captcha) and the Gulf registers (a local agent) | **You**, before any paid launch |
| SD1 | Name the two Calicut builders we market for on the page | **Decided: no.** No construction client is named on the page; never any line that says or suggests we built software for them |
| PL1 | What "where that cost went" shows the client (`critic.md` must fix 9) | **Set by the contract:** cost-plus and owner-managed jobs show real spend with bills; lump-sum and item-rate jobs show the value of work done by package against billed and paid, never the contractor's own costs or margins. Other choice: real spend for every client |
| PL2 | Worker languages (must fix 2) | **English, Malayalam and Hindi in the core** (site app and wage slip); Bengali, Assamese, Odia, Tamil and others an add-on, quoted per language, each with a native speaker |
| PL3 | Release order | **After Odanta and Tailora** (Lintora's page links theirs); then IndexNow for the page, the hub and the posts |
| PL4 | The name's clearance (must fix 5) | **No release before the web, app store and register searches** of `name.md` §6 steps 1 to 3; keep the one-constant switch (`brand.ts` `PRODUCT`) so a new name is one change |
| PL5 | Posts | **Ten** (CN1 to CN10), each released the day it passes its checks; CN8 only after a lawyer reads it |
| PL6 | The review's 12 new feature rows (`features.md` §5.27) | **8 in the core** at the same price (under PD1), 3 quoted, 1 later |
| PL7 | Your brief's numbered list starts at "3." | **Read items 1 and 2 as projects and money**, both covered; tell us if the list was cut |

## 12. Honesty rules and risks

- No construction company runs Lintora: no users, ratings, testimonials, client counts, savings or results anywhere. "Sample data" on every screen, print sheet and tour frame; a made-up firm (Sample Builders) and made-up people, with initials and masked phones; camera pictures are illustrations.
- No approvals or connections claimed: never "ZATCA approved", "FTA accredited", "MOHRE approved", "SIRA approved", "WPS certified" or "PDPL compliant" (`rules-gcc.md` §15). Lintora hands e-invoices to the company's own provider; it never claims its own engine.
- An OTP approval is a record of consent, never called a legal e-signature (`features.md` AD-13); a licensed e-signature is quoted.
- Cameras: audio off, the client's own project only, site hours only, live view and time-lapse but never recordings; on Saudi sites, live view stays off until the company's lawyer confirms it.
- Money and approvals belong to people: Ask Lintora finds, explains and drafts; Lintora makes no AI phone calls.
- Proof only in marketlube.in's words (section 5). No construction client named on the page (SD1). Nothing from the house never list (as in Tailora's plan §12), and never a web address for the product.
- **Risks:**
  - Every outside fact came from search extracts or earlier repo reads; re-read the twelve in `critic.md` §3 before release, F1 (UAE e-invoicing), F7 (EPF ceiling), F8 (the cess) and F12 (Tally, now dropped) first.
  - The name is not cleared (N1, PL4).
  - The base's own build cost is not estimated, and it is the biggest risk to "from USD 1,500" (PD1).
  - The Gulf gratuity formulas outside the UAE, Kuwait's KWPS file and every bank's salary file format are unread.
  - GST on works contracts after 22 Sep 2025 is unsettled; the page leaves rates to the accountant.
  - The laws named in `features.md` §5.27 (revenue standards, UAE corporate tax, Saudi zakat, price variation, e-signature) come from general knowledge only.
  - `DINAR_RULE` finds no KWD figure for AED 250 or 500 above a rate of 0.30926 (`pricing.md` §9, item 6), shared with Odanta and Tailora.
  - Malayalam, Hindi and Arabic strings, and the name in each script, wait for native speakers.
