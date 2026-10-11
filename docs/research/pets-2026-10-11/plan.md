# Tailora: the pet care business software plan

## Founder summary (11 Oct 2026)

- **Name: Tailora** (tay-LOR-uh), not Wagly: three pet apps (one Indian) and a registered US mark for pet boarding and grooming already use Wagly. By your rule the build moved to Tailora, which no pet or vet software uses (a tailoring app and an unconfirmed pet goods brand do: W1). **Tagline: "Every tail, every visit, every bill."** Logo: the bento paw, an ink tile with a tangerine pad and four toes in your four colours, one per business.
- One system for **vet clinics, grooming salons, boarding and daycare, and pet shops**, built for each business from a ready design, scope and price. **No pet business runs it yet**, and the page says so in its first lines.
- **In the core** (166 of 232 features; features.md; the rest are 44 add-ons, 21 for later and 1 standing rule):
  - **Today:** every service's day, the kennel gauge, money, vaccines due, staff, low stock, and **Today's follow-ups** (visits to confirm, vaccines and grooms due, unpaid bills, calls), each with a status and one tap.
  - Calendar by vet, groomer and room · pet records with weight, chip, allergies and vaccines · visit notes the vet writes, plans, prescriptions, the vaccine grid · the grooming board · the kennel map, feeding, medicines and report cards · bills with deposits and a UPI QR on each, money owed by age, profit, commissions · stock with batches and expiry, and a shop counter.
  - **Automations, its own section:** every reminder is a rule (When, If, Send, At, and a run log); 32 starter rules.
  - **Pet parent app** in English and Malayalam.
- **AI, priced on its own:** **Ask Tailora** (answers from the records, acts only after Confirm, never diagnoses) and **Tailora Voice** (answers and makes calls about visits, vaccines and pickups; says it is an AI; 9 am to 6 pm; no offer calls).
- **The page:** marketlube.in/proposals/pet-care-management-software, "Tailora: Pet Care Management Software for Vets and Groomers": 12 interactive sample screens, a country table, a print layout for the PDF, and a 70-second, 14-scene tour stage waiting for your voice and music.
- **Prices** (Odanta's ladder, from, before tax; 50% to start, 50% on completion and testing approval):
  - **Core:** INR 1,00,000 · AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500, with 3 months of hosting; draft in 7 to 10 days, live within 6 weeks.
  - **Care with hosting** from month 4: INR 2,000 · AED, QAR or SAR 500 · KWD 40 · OMR or BHD 50 a month.
  - **AI** at the list's rows: Ask Tailora from INR 1,50,000; Tailora Voice from INR 2,00,000 for the first flow, INR 50,000 each further flow.
  - Each further branch or online payments INR 25,000; store apps INR 1,00,000; Arabic for Gulf businesses from AED, QAR or SAR 5,000. Country packs and lab links quoted. All Tailora rows print on the proposal only (W10).
- **Posts, never place pages:** four held posts (dated 2099-01-01): the Kerala dog licence, Dubai pet registration for clinics and boarders, a vaccine reminder calendar for India, and a grooming salon software cost in rupees.
- **Research limits:** this session's network let search work but blocked every page fetch, so every outside fact was read from search extracts of the official pages, marked as such, and lists what to open before release (rules.md §11, features.md §6).
- **Your decisions** (each default holds unless you say otherwise; all are in section 11):
  1. **W1 Name:** Tailora (default) or Faunly; a register search before any paid launch either way.
  2. **W2 Build the base once, at our cost,** so INR 1,00,000 holds: yes (not estimated).
  3. **W3 AI by country:** India first; UAE on UAE-hosted services; off elsewhere in the Gulf until checked.
  4. **W10 /pricing:** keep Tailora off /pricing until you release it (default), then two rows as Odanta.
  5. **W12 Release order:** Odanta first, then Tailora (its page links Odanta's).

---

**What this is.** The plan for the pet care business software proposal, written by the cloud build session on 11 Oct 2026 from the founder's brief and the four stage files in this folder (`features.md`, `seo.md`, `rules.md`, `brand.md`), with `screens.md` as the sample world. Odanta's plan (`docs/research/dental-2026-10-11/plan.md`) is the model; where this file is short, Odanta's reasoning applies unchanged and is named.

## 1. In one minute

Tailora is Odanta's offer for a different trade: a ready design we build into a working system for each business, priced "from", with the AI parts priced on their own. The market (seo.md §"The answer in brief"): Indian searches are held by directories and foreign tools; Kerala has one vet software (VetQure, Thiruvananthapuram) and no grooming or boarding software; the Gulf has one regional vet vendor (VetlinkPRO). Nobody sells one system for the four pet businesses with a local face, rupees, UPI, Malayalam and the local rules.

## 2. The brand

`brand.md`: the name check and the pick (§1), the bento paw (§2), Poppins through the site's setup (§3), the founder's palette with every pair measured (§4), shapes (§5), motion (§6), and Tailora's place on marketlube.in (§7).

## 3. The product

The module tree is `features.md` §3 (16 modules, 232 features), with two changes, so the page and the price list agree:

1. **Branches:** features.md marks BR-01 to BR-04 and BR-06 (many branches, prices per branch, number series, tax per branch, the owner's view) and TD-08 (the branch switch) as core. The price ladder sells each further branch, so they move to the add-on; the core keeps one branch of any type (BR-05).
2. **AI-09 "never diagnoses"** is a standing rule, not a feature, so it is counted as `rule`.

3. **Arabic** (review, 12 Oct 2026): features.md tagged the Arabic templates (AU-12) and the Arabic parent app (APP-15) "later", but W9 makes Arabic a priced extra that takes 3 to 4 weeks, so both count as add-ons. Saudi e-invoicing sits in the Saudi pack (quoted), and the page's Add-on column says so; UAE e-invoicing stays "later" (MN-23 is still one later feature).

Counts as the page prints them: **core 166, add-on 44, later 21, rule 1, total 232** (42 and 23 until 12 Oct 2026). The starter rules: features.md §4's 34, of which AR-07 (freed slots, with the waitlist) and AR-34 (the owner's evening summary) come with add-ons, so **32 run in the core.**

What the AI does and never does, and the call rules, are rules.md §8 (Odanta's C22, reused) plus the pet notes: no health advice by AI; sick, injured, poisoned or bitten mentioned → straight to staff; never an animal offered for sale (WhatsApp's own policy bars it: rules.md §7.3).

## 4. The screens

`screens.md`: the sample world (§1, every sum checked by `scripts/pets-kit.test.mjs`), the twelve screens (§2), the tour (§3).

## 5. The page

`/proposals/pet-care-management-software` (seo.md §5.1: the one phrase that covers the four businesses; no place in it). An open proposal on Odanta's template (`src/app/proposals/_components/OpenProposalPage.tsx`), in its own route folder so its kit loads nowhere else. Content: `src/content/proposals/pet-care-management-software.ts`.

| Item | Text |
|---|---|
| Title | Tailora: Pet Care Management Software for Vets and Groomers (59; an absolute title, since " \| Marketlube" would pass 60) |
| Meta | Tailora, pet care software from INR 1,00,000 for vet clinics, groomers, boarding and pet shops: bookings, vaccine reminders, billing, stock and AI add-ons. (155; the figure built from `pets-core`) |
| H1 | Tailora: pet care management software, built for your business (the four kinds of business are named in the line under it) |
| Honesty line | No pet business runs Tailora yet. This is the system we would build for yours: the design, the scope and the price are ready. |
| Sections | Odanta's order: at a glance, in short, the needs, the AI desk (does and never does), roles, sample screens, a day, coverage, the country table, how it is built, "Everything can be customised", "We build other software too", our work, the timeline, the price, extras, included, terms, questions, next steps |
| CTAs | "Start this project" (WhatsApp) and "Contact us" (/contact?need=build) |
| Proof | Xale CRM in xale.in's words (AG-P1; AG-P14 with AG-P15), ReelsBuddy's ERP in SafarDesk's words; Odanta and SafarDesk named as our other proposals. No ZAJEL card (the brief's proof list leaves it out) |

The country table (rules.md §0 to §6): India, the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain, one row each, every cell our reading and "not legal or tax advice". Only one tax fact is printed as a fact: vet treatment is GST-exempt (Notification 12/2017-CT(R), entry 46). Grooming, boarding and goods are "the rates your accountant sets", because the sources disagree (rules.md §1.5). Oman and Bahrain pet rules were not researched; their rows say so.

## 6. Pricing

`src/content/prices.ts`, seven rows after Odanta's, on Odanta's ladder and with its dinar figures (DINAR_RULE holds, since the Gulf figures are the same): `pets-core`, `pets-branch`, `pets-care`, `pets-voice-flow`, `pets-arabic`, `pets-paylink`, `pets-apps`. All are `listedOn: "proposal"` with `page` the Tailora page, so the price lint allows them on that page and its price post only (`scripts/lib/it-lint.mjs`: `PROPOSAL_ROW_POSTS`). The AI add-ons are the list's existing rows (`ai-assistant`, `ai-voice`, `ai-whatsapp`, `ai-step`, `care-sw`). The page prints every figure through the price helpers; none is typed.

| id | name | INR | AED, QAR, SAR | KWD, OMR, BHD | unit |
|---|---|---|---|---|---|
| pets-core | Tailora Core | 1,00,000 | 5,000 | 400, 500, 500 | once |
| pets-branch | Tailora: each further branch | 25,000 | 1,500 | 120, 150, 150 | once |
| pets-care | Tailora care with hosting | 2,000 | 500 | 40, 50, 50 | month |
| pets-voice-flow | Tailora Voice: each further call flow | 50,000 | 2,500 | 200, 250, 250 | once |
| pets-arabic | Tailora in Arabic | (never printed) | 5,000 | 400, 500, 500 | once |
| pets-paylink | Tailora online payments | 25,000 | 1,500 | 120, 150, 150 | once |
| pets-apps | Pet parent app in the stores | 1,00,000 | 5,000 | 400, 500, 500 | once |

## 7. Supporting content

Four posts in `src/content/blog/`, dated `2099-01-01` so none is public until the lead sets real dates: seo.md §6's P1 to P4, each with facts only it carries, a "checked on" date, "not legal or tax advice" where rules appear, and a box linking the page. A practising vet must read P3 before it is released (seo.md §6). Places live in the country table and in these posts, never in a page of their own (seo.md §5.9).

## 8. The tour

`screens.md` §3: 14 scenes, about 70 seconds, 1280 by 720, deterministic (`src/components/proposals/pets/TailoraTour.tsx`, every time in `tour-timeline.ts`), keyframe zooms on each feature, "Sample data" on every frame, at `/dev/proposal-tour?kit=pets` with `window.__tourSeek(ms)` and `window.__tourDuration`. The scene lines in the content's `tour.transcript` are the captions now and the voice-over script later; the lead adds the voice, the music and `tailoraTour` in `src/content/films.ts` on the Mac, which turns the page's tour section, its VideoObject and its video sitemap entry on.

## 9. The build

One cloud session, on `claude/wagly-pet-software` (from `odanta-base`), in stages pushed as they pass: (1) research, prices, content, route, logo, tests; (2) the kit and the twelve screens with the viewer; (3) print, the tour stage, the posts, the browser review, the report. Odanta's files are never edited; shared files get Tailora's parts beside Odanta's (BUILD-REPORT.md lists each).

## 10. SEO and measurement

seo.md §5 (keywords, heading map, FAQ list, schema, internal links) and §8 (48 phrases for one Keyword Planner run; no volumes were measured). With Tailora the registry holds three proposals, so `/proposals` turns indexable and joins the sitemaps (PROPOSAL_HUB_MIN = 3).

## 11. Founder decisions, with defaults

| # | Decision | Default |
|---|---|---|
| W1 | Name | **Tailora**. Faunly if you want a name no one uses at all (seo.md). Either way: IP India (9, 42, 44), WIPO and the UAE register before any paid launch; never print a web address for the product |
| W2 | Build the base once at our cost, so INR 1,00,000 holds | Yes (effort not estimated: estimate before the first quote is signed) |
| W3 | AI by country | India at launch (outgoing calls after the business's TRAI declaration); UAE only on UAE-hosted services; Saudi Arabia, Qatar, Kuwait, Oman, Bahrain off until the adviser and telecom provider confirm |
| W4 | Core price | INR 1,00,000 · AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500, with 3 months of hosting (your brief) |
| W5 | Care | From INR 2,000 a month with hosting from month 4 (your brief); with an AI add-on, `care-sw` |
| W6 | AI add-ons | The list's rows: `ai-assistant`, `ai-voice`, then `pets-voice-flow` per further flow |
| W7 | Payment | 50% advance, 50% on completion and testing approval (your brief) |
| W8 | Tax on the sample bills | Vet lines exempt (a sourced fact); grooming, boarding and shop lines 18% as the sample business's own setting, labelled so; the page never states those rates as facts |
| W9 | Arabic | Not in the core; a priced extra for Gulf businesses, written with a native writer |
| W10 | /pricing | Tailora's rows stay proposal-only (`listedOn: "proposal"`) until you release it; then list Core and care as Odanta's are |
| W11 | Posts | Four, held at 2099-01-01; P3 needs a vet's read; release with or after the page |
| W12 | Release order | After Odanta (Tailora's page links Odanta's); then IndexNow for the page, the hub and the posts |
| W13 | The vaccine schedules in the product | Set by each business's vets in Settings; Tailora ships none as advice |

## 12. Honesty rules and risks

- No pet business runs Tailora; no users, ratings, testimonials, counts or results anywhere. "Sample data" on every screen, print sheet and tour frame; fictional pets and parents (initials, masked phones).
- No medical or diagnostic claims: the AI finds, lists, drafts, books and reminds; the vet's assessment is typed by the vet; never "AI diagnosis", risk scores or symptom checks.
- AI that speaks says it is an AI, says the call is recorded, offers a person, and keeps the call window (rules.md §8). No offer calls by AI; birthday and win-back by message only.
- No approvals or connections claimed: never "AWBI approved", "connected to K-SMART", "TAMM integrated", "MEWA certified" (rules.md §10).
- Proof only in marketlube.in's words. Never: our accounting software, The Healthy Sugar Company's Shopify rebuild, Panashi's work, any ZAJEL `*.vercel.app` address, "Odoo partner" or "Zoho partner", the banned first name, or a web address for the product.
- **Risks:** every outside fact came from search extracts (open them before release: rules.md §11, features.md §6, seo.md §9); the name's register search is not done (W1); the pet goods brand "Tailora" is unconfirmed; GST on grooming, boarding and pet food after 22 Sep 2025 is unsettled (the page leaves it to the accountant); Kuwait's no-VAT fact rests on PwC only; Oman and Bahrain pet rules are not researched.
