# Open proposals: handoff for the lead session

Written on 11 Oct 2026 by a cloud session on branch `claude/construction-erp`. It is for Claude Code in VS Code on the founder's Mac: the lead session that reviews, merges and deploys.

Every fact here comes from this repo's files and its git history, read on 11 Oct 2026. Nothing here was merged, pushed to `main` or deployed.

> **Update, late on 11 Oct 2026 (Lintora's independent review).** This is now out of date in one way that matters. The three open proposals went live at 7:35 pm IST (deploy `885917d`), merged with push 24b on the Mac. **Do not merge any cloud branch into `main`:** section 5 says why, and what to do now. The current state is in `docs/PROPOSALS-STATUS-2026-10-11.md`.

## How to use this file

1. Read section 1 once. It explains how an open proposal is put together on marketlube.in.
2. Sections 2 and 3 say what exists for Odanta and Tailora, and what is still open.
3. Section 4 is for the construction ERP (Lintora): what exists, what is left, and how to finish it.
4. Section 5 gives the merge order and the checks to run on each branch.

### The branches

| Branch | Tip | Built on | What it holds |
|---|---|---|---|
| `origin/main` | `7cb0bd5` | | Push 24b (SpiderWorks part 2), merged with the live branch |
| `origin/odanta-base` | `58b86f9` | `7cb0bd5` | A snapshot of Odanta as built on the Mac, "before its reviews, fixes and film. Not for production." Cloud sessions start from it |
| `origin/claude/wagly-pet-software` | `2010eb7` | `58b86f9` | Tailora, the pet care proposal: 8 commits |
| `origin/claude/construction-erp` | see `git log` | `2010eb7` | The construction ERP proposal (Lintora), part built and paused: section 4 |
| On the Mac only | | | The live Odanta work. The build manifest (§1.3) names branch `feat/dental` in the worktree `.claude/worktrees/dental`. Check with `git branch` on the Mac |

So the chain is: `main`, then the Odanta snapshot, then Tailora, then the construction ERP. Each cloud branch carries the one before it.

**The chain is history now.** `main` moved on (`5459764`), and the snapshot under the chain was taken before push 24b, so the chain lacks it. All further work merges into `redesign/midnight` on the Mac.

### House rules every proposal keeps

- Very easy English. No em dashes and no spaced en dashes (ranges are written "7 to 10 days").
- Marketlube is a "growth partner".
- No "best", "top" or "#1" in a title, H1 or heading. Titles at most 60 characters. Meta descriptions 140 to 160 characters, measured.
- An honesty line under the H1: no business runs the product yet. "Sample data" on every sample screen, print sheet and tour frame. Made-up people, shown with initials, phones masked.
- Prices only from `src/content/prices.ts` ids, never typed on a page.
- No invented clients, figures, testimonials or certifications. Proof only in the words marketlube.in and `docs/CONSENT-REGISTER.md` already publish.
- The full "never" list (banned names, banned claims, banned links) is in `docs/research/dental-2026-10-11/build-manifest.md` §1.1 and `docs/research/pets-2026-10-11/plan.md` §12. It is not repeated here.

---

## 1. How open proposals work on marketlube.in

### 1.1 Two kinds of proposal

| Kind | Example | What it is | How it renders |
|---|---|---|---|
| client (`kind` absent) | SafarDesk, `/proposals/school-transport-management-system-kuwait` (10 Oct 2026) | One buyer's quote, with typed totals | The `src/app/proposals/[slug]/` route, with its kit in `src/app/proposals/_components/kits.tsx` |
| open (`kind: "open"`) | Odanta, Tailora, and next the construction ERP | A ready design, scope and price offered to any business of a kind, priced "from" | Each in its own route folder, through `OpenProposalPage` |

The `[slug]` route serves client proposals only. Its static params skip open proposals, and their own folders serve their paths.

### 1.2 The template

All in `src/app/proposals/`:

- `_components/OpenProposalPage.tsx` renders one open proposal. It takes the content (`p`) and the proposal's own kit. The order is: header and cover card, the product bar, the tour (only once its film exists), at a glance, in short, the needs, the AI block, roles, sample screens (only when the kit has them), a day, the coverage table, the country table, how it is built, "Everything can be customised" and "We build other software too", our work, the timeline, the "From" price block, the priced extras, what is included, terms, questions, next steps, related pages.
- `_components/OpenSections.tsx` holds the open-only sections: the header and cover card, the product bar, the tour, needs, the AI block, roles, screens, the day, coverage, the country table (`MarketsSection`), the price block, extras, questions and next steps. `productStyle` puts the product's colours on the wrapper (`data-product`) as custom properties. Since Tailora it also draws `kit.Hero` after the cover card, on screen only, when a kit has one.
- `_components/ProposalSections.tsx` holds the sections client and open proposals share (at a glance, summary, tech, customise and other software, work, timeline, included, terms, related). With `tpl`, a section's fixed heading is marked `data-lint-template`, so the overlap lints leave it out.
- `_components/ProductBar.tsx` (the sticky product bar), `MarketSwitch.tsx` (the country switch on the price block), `proposal.css` (the print layout: a cover page, light pages, page breaks; the product bar hidden in print), `TourPlayer.tsx` (SafarDesk's plain player).
- `_components/kit-types.ts` defines `ProposalKit`: `Logo`, `Screens`, `ScreensPrint`, `film` (client proposals) and `Hero` (added by Tailora).
- `_lib/proposal-seo.ts`: the metadata (title, meta, canonical through `buildMetadata`), the Service JSON-LD with one `minPrice` Offer per currency of the core price, and the VideoObject once the film exists.
- `_lib/proposal-prices.ts`: the computed price lines (pure functions). The page, the PDF and the tests all read the same functions, so they cannot disagree.
- `_lib/proposal-art.ts`: each product's lockup as SVG, for its share card and its card on the hub.
- `page.tsx` is the `/proposals` hub. It stays noindex and out of the sitemaps until the registry lists `PROPOSAL_HUB_MIN = 3` proposals.

### 1.3 The content contract

- `src/content/proposals/types.ts`: `Proposal = ClientProposal | OpenProposal`. It is a union, so an open proposal that misses a field fails `tsc`, while SafarDesk's file stays valid.
- Open-only fields: `honesty` (server-rendered under the H1), `brand` (wordmark, tagline, logo paths, colours, product bar links), `headings`, `tour` (`filmId`, `name`, `caption`, `description`, `transcript`), `ai`, `screensNote`, `dayNote`, `coverage` (counts and rows), `markets` (one row per country), `prices` (`core`, `rows`, `ladder`, `callSet`, and the notes).
- `src/content/proposals/<slug>.ts` is plain data, never a React component. Every figure is built from ids with the helpers in `src/lib/price.ts` (`fromIn`, `marketsLine`, `sumIn`, `figureIn`, `marketsFor`). `date` is the day it goes public (the cover card prints it, and the VideoObject's upload date reads it). `validUntil` is `REVIEW_ON` (9 January 2027), printed "Prices reviewed".
- `src/content/proposals/index.ts` is the registry: import the module, add it to the `ContentChecks` tuple, and add it to `PROPOSALS`, newest first. `isOpenProposal(p)` tells the kinds apart.
- Open wording (the tests check it): never "You asked for", "in your words", "in total" or "valid until". The calls to action are "Start this project" (WhatsApp) and "Contact us" (`/contact?need=build`). Payment is 50% advance and 50% on completion and testing approval.

### 1.4 Prices

- `src/content/prices.ts`: every row has an id in the `PriceId` union. Currencies: INR, AED, QAR, SAR, KWD, OMR, BHD. The Gulf has one figure, printed the same in AED, QAR and SAR. Kuwait, Oman and Bahrain have their own fixed figures (`dinar`), set by `DINAR_RULE` (build manifest §5.2). Never a live conversion.
- `listedOn: "pricing"` shows a row on `/pricing`. `listedOn: "proposal"` keeps it on its own page (and the posts that sell it). `page` is the proposal's path.
- Each proposal adds a source constant (`DENTAL_PRICE_SOURCE`, `PETS_PRICE_SOURCE`) and a path constant (`ODANTA`, `TAILORA`).
- `REVIEW_ON = "2027-01-09"` is the next price review.
- The AI add-ons reuse the list's own rows: `ai-assistant`, `ai-voice`, `ai-whatsapp`, `ai-step` and `care-sw`.
- `src/lib/offers.ts`: one `PRICE_SECTION` entry per new id.

### 1.5 Each open proposal's own route folder and kit

- `src/app/proposals/<slug>/page.tsx` calls `OpenProposalPage` with the folder's kit (`revalidate = 3600`).
- `kit.tsx` sets the kit: `Logo`, `Screens`, `ScreensPrint`, and optionally `Hero`.
- `opengraph-image.tsx` is the share card. `print-sheets.tsx` draws the static screens only when the page prints.
- **Why a folder of its own:** one route loads every client component its modules import, with its CSS, on every page it renders (measured on a LIVE build). In its own folder, a kit loads on its own page only.
- **Import each component from its own file**, never from the kit folder's `index.ts`. That index also exports the tour and its CSS.
- **Why print sheets draw on demand:** server-rendered, Odanta's sheets took the page to 1,868 KB of HTML, past seo-lint's 1,500 KB limit.
- The UI lives in `src/components/proposals/<kit>/` (`dental`, `pets`, `transport`; `construction` is being built). `data.ts` holds one made-up business whose numbers agree on every screen.
- Public files: `public/proposals/<slug>/` (`mark.svg`, `logo.svg`, `lockup-on-dark.svg`) and `public/proposals/<slug>.pdf`.
- Every `/dev` page is 404 in production.

### 1.6 The tour stage: `/dev/proposal-tour`

- No `kit`: SafarDesk's tour. `?kit=dental`: Odanta's. `?kit=pets`: Tailora's.
- `record=1`: the recorder's bare 1280 by 720 stage. A recorder waits for `window.__tourReady`, then steps `await window.__tourSeek(ms)` up to `window.__tourDuration`.
- `wide=1`: the camera reset, for the poster.
- `view=screens`: the interactive screens. `view=print`: the A4 sheets. `view=hero`: Tailora's hero.
- The tours are deterministic: every frame is a function of time.
- The voice, the music, the recording and the encodes are done on the Mac, with SafarDesk's pipeline (build manifest §6.M).
- The film then goes into `src/content/films.ts` under the content's `tour.filmId`. That one entry turns on the page's tour section, its VideoObject and its video sitemap entry.
- A new kit adds one `kit === "<name>"` branch in `src/app/dev/proposal-tour/page.tsx`.
- **Update, 11 Oct 2026 (the live tree):** each kit now has its own stage route, `/dev/dental-tour`, `/dev/pets-tour` and `/dev/construction-tour`, and `/dev/proposal-tour?kit=<name>` redirects there with its other parameters. One page that imported several kits put every kit's CSS into a chunk that every proposal page loaded. A new kit adds its own route, never a branch in the shared page.

### 1.7 The PDF

- Command: `node scripts/proposal-pdf.mjs <slug> [--base http://localhost:3000]`, run against a production server (`next build`, then `next start`).
- It writes `public/proposals/<slug>.pdf`: A4, print media, every same-site link rewritten onto marketlube.in, analytics and MP4s blocked, videos muted.
- Print it from a build of the final content, commit the PDF, then build and deploy again.
- The script launches Playwright with `channel: "chrome"`, so it needs Google Chrome.
- PDFs now: SafarDesk 19 pages, Odanta 24 pages (3.0 MB), Tailora 22 pages (1.8 MB; reprinted by its review on 12 Oct 2026, section 3.10).

### 1.8 The lints

- `npm run build` runs `validate-posts`, `check-dashes`, `next build` and then `seo-lint`, in that order.
- `node scripts/validate-posts.mjs` checks every post's front matter and dates. A post may only link to routes listed in `scripts/routes.json`.
- `node scripts/check-dashes.mjs`: no em dash or spaced en dash in copy.
- The proposal checks in `scripts/seo-lint.mjs` (logic in `scripts/lib/it-lint.mjs`):
  - **price-consistency.** Every "from" figure on a price page or a price post must be a price in `prices.ts`, in its own currency, or a listed outside quote in `PRICE_ALLOW`.
    - An open proposal counts as a price page (`OPEN_PROPOSAL_PATHS`). A client quote is exempt.
    - A `listedOn: "proposal"` row may print only on its own page and on its posts (`PROPOSAL_ROW_POSTS`).
    - The price posts are listed in `PRICE_POSTS`, which takes in `DENTAL_PRICE_POSTS` and `PETS_PRICE_POSTS`.
  - **proposal-ld.**
    - Never Product, SoftwareApplication, AggregateRating, Review or FAQPage markup.
    - An open proposal gets a Service with one `minPrice` Offer per currency (never `price`).
    - A VideoObject only with a dated upload date.
    - `OPEN_PROPOSAL_PATHS` must equal the registry's open proposals.
  - **proposal-family.** Each proposal's visible main text, with the `data-lint-template` elements left out, may share at most 20% of its 8-word sequences with any other proposal. It must also carry at least 5 numbers, dates or names that no other proposal carries.
  - **The clusters.** `dental-cluster` and `pets-cluster` run each page, the other proposals and every post of that cluster on disk (held posts too, read as markdown). The limits are the same. A new proposal adds its own block after the pets block.
  - **html-size:** a page fails above 1,500 KB of HTML.
- A good build ends with the line "seo-lint: all checks passed".

### 1.9 The tests (`npm test`)

- `scripts/proposals.test.mjs` (38 tests on Tailora's branch) has one block per proposal:
  - the registry: the count and order, and the hub turning indexable at 3;
  - the strings: the title, the meta (140 to 160, with the core figure), the H1 and the kicker;
  - the honesty line, word for word, and the banned patterns;
  - the AI says it is an AI and says the call is recorded;
  - Xale only in xale.in's approved words;
  - every "from" figure, the computed price lines and the Offers;
  - the coverage counts, and the film staying off until it exists.
- `scripts/it-services.test.mjs`: the price list's row counts and dinar rows, the price lint's behaviour, and one prices test per proposal.
- `scripts/<kit>-kit.test.mjs` (`dental-kit`: 18 tests; `pets-kit`: 18 tests since its review of 12 Oct 2026, 9 before) checks:
  - the formats;
  - every sum in `data.ts`;
  - the canned AI answers against the rows they cite;
  - the call rules;
  - the words in the kit's files.
  Each kit test is added to the `test` script in `package.json`.

### 1.10 The files a new open proposal touches

This list comes from Tailora's report (§4). It added its parts beside Odanta's and changed nothing of Odanta's.

New files:
- the content file `src/content/proposals/<slug>.ts`;
- the route folder `src/app/proposals/<slug>/` (`page.tsx`, `kit.tsx`, `opengraph-image.tsx`, `print-sheets.tsx`);
- the UI folder `src/components/proposals/<kit>/`;
- the logo SVGs and the PDF in `public/proposals/`;
- the kit test `scripts/<kit>-kit.test.mjs`;
- the research and plan in `docs/research/<topic>-<date>/`;
- the posts in `src/content/blog/`.

Shared files, each with additions only:
- `src/content/prices.ts`: the ids in `PriceId`, a price source constant, a path constant, and the rows;
- `src/lib/offers.ts`: `PRICE_SECTION` entries;
- `src/content/proposals/index.ts`: the import, the `ContentChecks` entry, and its place in `PROPOSALS`, newest first;
- `src/app/proposals/_lib/proposal-art.ts`: the hub card's art;
- `src/app/dev/proposal-tour/page.tsx`: a `kit` branch;
- `scripts/lib/it-lint.mjs`: the price posts list, `OPEN_PROPOSAL_PATHS` and `PROPOSAL_ROW_POSTS`;
- `scripts/seo-lint.mjs`: a cluster block;
- `scripts/proposals.test.mjs` and `scripts/it-services.test.mjs`: new counts, and a block at the end;
- `scripts/routes.json`: the page and the post routes;
- `package.json`: the kit test;
- `docs/SEO-BLOG-PLAN.md`: a wave for the posts.

---

## 2. Odanta (dental clinic software)

### 2.1 What it is

- Odanta is a dental clinic system Marketlube would build for each clinic, from a ready design, scope and price.
- The honesty line: "No clinic runs Odanta yet. This is the system we would build for yours: the design, the scope and the price are ready."
- Tagline: "From the first call to the next visit."
- Logo: the "bento tooth", a periwinkle crown over two mint roots.
- Font: Outfit, loaded only with the dental kit (decision C18).
- Features: 282 in all. 199 are in the core price, 33 are add-ons, 48 are for later, and 2 are standing rules (no AI reading of X-rays, no diagnosis).
- The AI parts are priced on their own:
  - **Ask Odanta:** the AI chat screen;
  - **Odanta Voice:** the AI receptionist, for calls in and out.
- In the core:
  - **Automations:** its own route, with 27 starter rules;
  - **Today's follow-ups:** a widget on the dashboard;
  - **the patient app:** in English and Malayalam.
- The sample clinic: "Sample Dental Clinic", Kakkanad, Kochi, with a second branch at Edappally. The screens are set on Monday 26 October 2026 at 11:40 am, in rupees.

The plan: `docs/research/dental-2026-10-11/plan.md` (founder summary at the top, 27 decisions in §11). The build's rules: `build-manifest.md`. The site plan: `site.md`. Facts checked before the build: `checks.md`.

### 2.2 Where it lives

- **`origin/odanta-base` (`58b86f9`, 11 Oct 2026, 11:39 IST).** One commit on top of `main` (`7cb0bd5`), changing 155 files: the Odanta build as it stood on the Mac, with the shared site files it touched. Its message says it is "before its reviews, fixes and film. Not for production." The founder asked for it ("push odanta branch") so cloud sessions could start from it.
- **The live Odanta work is on the Mac.** The build manifest (§1.3) names the branch `feat/dental` in the worktree `.claude/worktrees/dental`. Anything done after the snapshot (reviews, fixes, the film) is only there.

### 2.3 The page

- URL: `/proposals/dental-clinic-management-software`.
- Title: "Odanta: Dental Clinic Management Software" (41 characters; 54 with " | Marketlube").
- Meta: "Odanta, custom dental clinic software from INR 1,00,000: calendar, billing, stock, reminders and a patient app; AI as add-ons. By the team behind Xale CRM." (155 characters; the figure comes from `dental-core`).
- H1: "Odanta: dental clinic management software, built for your clinic".
- Content: `src/content/proposals/dental-clinic-management-software.ts` (`kind: "open"`, `date: "11 October 2026"`, `tour.filmId: "odanta-tour"`).
- Route folder: `src/app/proposals/dental-clinic-management-software/` (`page.tsx`, `kit.tsx`, `opengraph-image.tsx`, `print-sheets.tsx`).
- JSON-LD: a Service with seven `minPrice` Offers, one per currency.
- The PDF: `public/proposals/dental-clinic-management-software.pdf` (24 pages).
- Logo files: `public/proposals/dental-clinic-management-software/` (`mark.svg`, `mark-mono.svg`, `logo.svg`, `lockup-on-dark.svg`).
- **The ten sample screens** (owner, front desk, dentist, accounts and stock, patient):
  1. Clinic dashboard
  2. Ask Odanta (add-on)
  3. Calendar
  4. AI receptionist (add-on)
  5. Automations
  6. Patient and tooth chart
  7. Bills and money owed
  8. Accounts
  9. Stock
  10. Patient app

### 2.4 The kit

- **Folder:** `src/components/proposals/dental/`, 25 files:
  - the data and formats (`data.ts`, `format.ts`), the shell (`kit.tsx`), and the parts (`charts.tsx`, `frames.tsx`, `logo.tsx`);
  - the screen groups: `office-a.tsx`, `office-b.tsx`, `office-c.tsx` and `phone.tsx`, each with its CSS module;
  - the viewer (`registry.tsx`, `DentalScreens.tsx`) and the print copy (`DentalScreensPrint.tsx`);
  - the tour (`DentalTour.tsx`, `DentalTourStage.tsx`, `tour-timeline.ts`), with `index.ts` exporting the folder.
- **Dev pages:**
  - the kit and the screen groups: `/dev/dental-kit`, `/dev/dental-office-a`, `/dev/dental-office-b`, `/dev/dental-office-c`, `/dev/dental-phone`;
  - the tour stage: `/dev/proposal-tour?kit=dental` (with `record=1`, `view=screens` and `view=print`).
- **Test:** `scripts/dental-kit.test.mjs`.
- **The tour:** planned at about 68 seconds in 14 scenes, with Gemini's Puck voice and its own music (plan §8). On the snapshot the stage exists, but there is no film: `films.ts` has no `odantaTour` entry, and there are no Odanta MP4 files in `public/proposals/`.

### 2.5 Prices

Seven rows in `src/content/prices.ts`. All are "from", before tax.

| id | Name | INR | AED, QAR, SAR | KWD, OMR, BHD | Unit | listedOn |
|---|---|---|---|---|---|---|
| `dental-core` | Odanta Core | 1,00,000 | 5,000 | 400, 500, 500 | once (with 3 months of hosting) | pricing |
| `dental-branch` | Odanta: each further branch | 25,000 | 1,500 | 120, 150, 150 | once | proposal |
| `dental-care` | Odanta care with hosting | 2,000 | 500 | 40, 50, 50 | month, from month 4 | pricing |
| `dental-voice-flow` | Odanta Voice: each further call flow | 50,000 | 2,500 | 200, 250, 250 | once | proposal |
| `dental-arabic` | Odanta in Arabic | (never printed) | 5,000 | 400, 500, 500 | once, Gulf only | proposal |
| `dental-paylink` | Online payments | 25,000 | 1,500 | 120, 150, 150 | once | proposal |
| `dental-apps` | Patient app in the stores | 1,00,000 | 5,000 | 400, 500, 500 | once | proposal |

- **AI:** `ai-assistant` from INR 1,50,000 and `ai-voice` from INR 2,00,000 for the first call flow.
- **Quoted, with no row:** insurance e-claims and the Gulf country packs.
- **`/pricing`:** two rows, "Odanta Core" and "Odanta care with hosting" (decision C10).
- **Timing:** a first draft in about 7 to 10 days, live within 6 weeks (C6).

### 2.6 Posts

Ten guides are planned (plan §7; `docs/SEO-BLOG-PLAN.md` Wave 5). Four have files, each dated `2026-10-11` (the release day: "if the release slips, the real publish day"):

| Id | Slug | Title |
|---|---|---|
| DN7 | `custom-vs-monthly-dental-software` | Custom Dental Software or a Monthly Plan? How to Decide |
| DN1 | `dental-clinic-software-kerala` | Dental Clinic Software in Kerala: Kochi to Calicut |
| DN2 | `dental-software-dubai-uae` | Dental Software in Dubai and the UAE: What It Must Do |
| DN8 | `dental-software-cost-india` | Dental Software Cost in India (2026): Plans and Custom |

- **The six still waiting (no file, no route):** DN4 Kuwait, DN3 Qatar, DN11 recalls and call rules, DN10 WhatsApp reminders, DN6 India and GCC rules, DN9 the features checklist.
- **No place pages, ever:** places live in the country table and in these posts (C11).

### 2.7 Status, as the files show

- **The snapshot is not for production.** Its own commit message says so.
- **Planned and still to do on the Mac** (build manifest §10 and §11, note 9):
  - the three reviewers and one fix round;
  - the voice and the film;
  - the PDF re-print;
  - the release: a production build, the deploy, the live audit (`scripts/agent-tools/cutover-check.sh` has the Odanta markers), and IndexNow for the page, `/pricing` and the posts.
- **One release with the narrated film** (C16).
- **If the release slips past 11 Oct 2026,** the content's `date` and the four posts' `date` move to the real day.
- **On the snapshot the hub is noindex.** The registry holds two proposals (Odanta and SafarDesk), and `PROPOSAL_HUB_MIN` is 3.
- **Before any paid launch:**
  - C1: the name checks (a ten-speaker check that "oda-" doesn't sound like "broken", and a trademark search);
  - C23: an estimate of the cost to build the Odanta base once, at our cost, so INR 1,00,000 holds.

---

## 3. Tailora (pet care software)

### 3.1 What it is

- **The page:** `/proposals/pet-care-management-software`, a third open proposal.
- **Who it is for:** vet clinics, grooming salons, boarding and daycare, and pet shops, plus their pet parents.
- **How it was built:** on Odanta's template, ladder and terms.
- **The name is Tailora, not Wagly.** Wagly is already used by three pet apps (one Indian) and by a registered US mark for pet boarding and grooming. So, by the brief's rule, the build moved to Tailora. Faunly is the fallback (W1).
- **The brand:**
  - tagline: "Every tail, every visit, every bill.";
  - logo: the "bento paw";
  - font: Poppins, with the founder's palette.
- **Title:** "Tailora: Pet Care Management Software for Vets and Groomers" (59 characters, absolute).
- **Honesty line:** "No pet business runs Tailora yet."
- **Features:** 232 in all: 166 in the core, 44 add-ons, 21 for later and 1 rule (42 and 23 until the review of 12 Oct 2026: the two Arabic features are the priced Arabic extra).
- **The sample business:** "Sample Pet Care", Nadakkavu, Kozhikode. The screens are set on Wednesday 28 October 2026 at 11:40 am.

Everything is in `docs/research/pets-2026-10-11/`:
- `BUILD-REPORT.md`: the full report;
- `plan.md`: the founder summary and decisions W1 to W13;
- `features.md`, `seo.md`, `rules.md`, `brand.md`, `screens.md`, and `brand-logo/`.

### 3.2 The commits (on `claude/wagly-pet-software`, after `58b86f9`)

| Commit | What |
|---|---|
| `ca5e87b` | Research: features, SEO, rules, brand, screens and the plan |
| `3f2c63b` | Prices: Tailora's seven rows on Odanta's ladder, proposal-only, with their offers and lint entries |
| `43de24c` | The page: the open proposal's content, route, logo and share card, and its tests |
| `2b4162c` | The kit: twelve sample screens, the interactive viewer, device frames and the sample centre's sums |
| `4252eb6` | Print sheets, the hero, the 71-second tour stage, and the page wired to its kit |
| `a7715fa` | Posts: four held guides (dated 2099-01-01), their routes, blog-plan rows and the pets-cluster lint |
| `0f529be` | The PDF, printed from the page (A4, 25 pages), and the terms line on the price review date |
| `2010eb7` | The build report |

### 3.3 What was built

- **The content and route:**
  - `src/content/proposals/pet-care-management-software.ts`;
  - `src/app/proposals/pet-care-management-software/` (`page.tsx`, `kit.tsx` with a `Hero`, `opengraph-image.tsx`, `print-sheets.tsx`).
- **The kit:** `src/components/proposals/pets/` (29 files). It has 12 interactive screens:
  1. Today
  2. Ask Tailora (add-on)
  3. Bills and money
  4. Calendar
  5. AI receptionist, Tailora Voice (add-on)
  6. Automations (34 rules: 32 core, 2 add-on)
  7. Stock and shop counter
  8. Pet record
  9. Visit notes and vaccines
  10. Grooming board
  11. Kennels and stays
  12. Pet parent app (English and Malayalam)
- **The tour stage:** 71 seconds in 14 scenes at `/dev/pets-tour` (`/dev/proposal-tour?kit=pets` redirects there). No film yet.
- **The PDF:** `public/proposals/pet-care-management-software.pdf` (22 pages, 93 links onto marketlube.in, since the review of 12 Oct 2026; the cloud print had 25 pages and 27 link annotations, not the 96 first written here).
- **The logo files:** `public/proposals/pet-care-management-software/`.
- **Prices:** seven rows, all `listedOn: "proposal"`:
  - `pets-core`: INR 1,00,000 · AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500, with 3 months of hosting;
  - `pets-care`: INR 2,000 a month, from month 4;
  - `pets-branch` and `pets-paylink`: INR 25,000 each;
  - `pets-apps`: INR 1,00,000;
  - `pets-arabic`: Gulf only, from AED 5,000;
  - `pets-voice-flow`: INR 50,000 for each further flow.
  The AI parts use `ai-assistant` and `ai-voice`.
- **Four posts, all held at `2099-01-01`** (`docs/SEO-BLOG-PLAN.md` Wave 6):
  - P1 `pet-dog-licence-kerala`
  - P2 `pet-registration-dubai`
  - P3 `pet-vaccine-reminder-calendar-india` (a vet must read it before release)
  - P4 `pet-grooming-software-cost-india` (the price lint reads its "from" figures)
- **Tests and lints:**
  - `scripts/pets-kit.test.mjs` (18 tests since the review; 9 as built);
  - Tailora blocks at the end of `scripts/proposals.test.mjs` and `scripts/it-services.test.mjs`;
  - the `pets-cluster` block in `scripts/seo-lint.mjs`. Its results: the worst page pair is Odanta and Tailora at 11.1%, the worst post pair is P1 and P3 at 4.7%, and the fewest unique facts is 13 (P3).
- **The hub:** with three proposals in the registry, `/proposals` turns indexable on merge. It was checked at 390, 768 and 1440 wide.

### 3.4 The checks (Tailora's final tree, 11 Oct 2026)

| Command | Result |
|---|---|
| `npm ci` | Pass |
| `node scripts/validate-posts.mjs` | Pass; the 4 posts are listed as going public on 2099-01-01 (held) |
| `node scripts/check-dashes.mjs` | Pass: 657 files |
| `npx tsc --noEmit -p .` | Pass |
| `npm test` | Pass: 221 tests, 220 pass, 0 fail, 1 skipped (the live-mode test, skipped before this branch too) |
| `VERCEL_ENV=production npm run build` | Pass: 212 pages, 197 sitemap URLs, ends "seo-lint: all checks passed" |

- **The PDF was printed in the cloud with a copy of the script.** The copy removed only `channel: "chrome"`, because the container had only Playwright's Chromium. Re-print it on the Mac with the real script if you prefer.
- **Browser checks:**
  - the 12 screens at 1440 and 390 wide;
  - the page top, the hub and every tour scene;
  - the PDF's 25 pages.
- **In the production build:** no page errors, no hydration errors, and no sideways scroll at 390, 768 or 1440.

### 3.5 The founder's decisions, with defaults

Each default holds unless the founder says otherwise (plan §11).

| # | Decision | Default |
|---|---|---|
| W1 | Name | Tailora. Faunly if he wants a name no one uses. Either way, search IP India (classes 9, 42, 44), WIPO and the UAE register before any paid launch, and never print a web address for the product. A switch to Faunly is about an hour of work: the wordmark script, the content file, the row names in `prices.ts`, the kit's strings and the four posts |
| W2 | Build the base once at our cost, so INR 1,00,000 holds | Yes. The effort is not estimated: estimate it before the first quote is signed |
| W3 | AI by country | India at launch, with outgoing calls only after the business's TRAI declaration. The UAE only on UAE-hosted services. Saudi Arabia, Qatar, Kuwait, Oman and Bahrain off until the adviser and the telecom provider confirm |
| W4 | Core price | INR 1,00,000 · AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500, with 3 months of hosting |
| W5 | Care | From INR 2,000 a month with hosting, from month 4 |
| W6 | AI add-ons | The list's rows `ai-assistant` and `ai-voice`, then `pets-voice-flow` for each further flow |
| W7 | Payment | 50% advance, 50% on completion and testing approval |
| W8 | Tax on the sample bills | Vet lines exempt (a sourced fact). Grooming, boarding and shop lines at 18% as the sample business's own setting, labelled so. The page never states those rates as facts |
| W9 | Arabic | Not in the core. A priced extra for Gulf businesses, written with a native writer |
| W10 | `/pricing` | Tailora's rows stay proposal-only until release. Then Core and care are listed, as Odanta's are |
| W11 | Posts | Four, held at 2099-01-01. P3 needs a vet's read. Release with the page or after it |
| W12 | Release order | After Odanta, because Tailora's page links Odanta's. Then IndexNow for the page, the hub and the posts |
| W13 | Vaccine schedules in the product | Each business's vets set them in Settings. Tailora ships none as advice |

### 3.6 The shared files Tailora touched

Tailora added beside what was there and changed nothing of Odanta's. The only lines it removed were lists and counts that grew.

| File | What changed |
|---|---|
| `src/content/prices.ts` | 7 `pets-*` ids in the union, `PETS_PRICE_SOURCE`, the `TAILORA` path, 7 proposal-only rows |
| `src/lib/offers.ts` | `PRICE_SECTION` entries for the 7 ids |
| `src/content/proposals/index.ts` | Imports Tailora, adds it to `ContentChecks`, lists it first (newest first) |
| `src/app/proposals/_lib/proposal-art.ts` | Tailora's hub card art |
| `src/app/proposals/_components/kit-types.ts` | An optional `Hero` slot in `ProposalKit` |
| `src/app/proposals/_components/OpenSections.tsx` | Draws `kit.Hero` after the cover card, screen only, when a kit has one (Odanta's has none, so its page is unchanged) |
| `src/app/dev/proposal-tour/page.tsx` | A `kit === "pets"` branch |
| `scripts/lib/it-lint.mjs` | `PETS_PRICE_POSTS`; Tailora in `OPEN_PROPOSAL_PATHS` and `PROPOSAL_ROW_POSTS` |
| `scripts/seo-lint.mjs` | The pets-cluster block, after the dental cluster |
| `scripts/it-services.test.mjs` | Counts 21 + 7 + 7, dinar rows 5 + 7 + 7, both proposal paths, a Tailora prices test |
| `scripts/proposals.test.mjs` | The registry test expects three proposals and an indexable hub (the old two-proposal, noindex test removed); a Tailora block at the end |
| `scripts/routes.json` | The page and the 4 post routes |
| `package.json` | `scripts/pets-kit.test.mjs` added to `test` |
| `docs/SEO-BLOG-PLAN.md` | Wave 6 (pet care, held), before the consultant wave |

`git diff --name-only 58b86f9 origin/claude/wagly-pet-software` confirms that these 14 are the only files outside Tailora's own that changed.

### 3.7 Shared-code issues found and not fixed

1. **The product name prints twice in JSON-LD.**
   - Where: `src/app/proposals/page.tsx:60` (the hub) and `src/app/proposals/_lib/proposal-seo.ts:231` (each page) build the name as `${p.productName}: ${p.h1}`.
   - Why it doubles: both open proposals' H1s already start with their name, so it reads "Odanta: Odanta: dental clinic management software, built for your clinic", and the same for Tailora.
   - A fix: use `p.h1` when it already starts with the product name.
2. **"Prices reviewed" shows a future date.**
   - Where: the cover card in `OpenSections.tsx` (line 171) labels `validUntil` "Prices reviewed". That value is `REVIEW_ON`, the next review (9 January 2027). Odanta's terms also say "Prices reviewed on 9 January 2027".
   - Already done: Tailora fixed only its own terms line.
   - A fix: label it "Next price review", or let the field carry the last review day.
3. **The open template's fixed price-block notes are not marked `data-lint-template`.** So the proposal-family overlap counts template text as copy. Odanta and Tailora overlap 11.1%: under the 20% limit, but higher than their real overlap.
4. **`scripts/proposal-pdf.mjs` needs Google Chrome** (`channel: "chrome"`). A fallback to Playwright's Chromium would let cloud sessions print without a copy of the script.

### 3.8 Skipped or not done

- **The tour film:** no voice, music, recording or MP4. The stage is ready at `/dev/pets-tour?record=1`. The page shows no film until one exists.
- **Keyword volumes:** not measured. `seo.md` §8 lists 48 phrases for one Keyword Planner run.
- **Outside pages:** read only through search summaries, because the network blocked page fetches. `rules.md` §11 and `features.md` §6 list what to open in full before release.
- **Arabic screens:** not built (W9).
- **The Malayalam labels:** need a native speaker's read.
- **Not done:** no `/pricing` rows (W10), and no IndexNow (there was no deploy).

### 3.9 Before release (for the lead)

1. Merge after Odanta is live (W12). With three proposals, the hub joins the sitemaps and `llms.txt` by itself.
2. Give each post its real day, once its check in `docs/SEO-BLOG-PLAN.md` Wave 6 is done.
3. Re-read the vendor prices (P4) and the rules (P1, P2) at their sources.
4. Get a native speaker's read of the Malayalam.
5. Record the tour, then re-print the PDF from the final build.

One more thing to check: the content's `date` is "11 October 2026". If Tailora goes public later, move it to the real day, as Odanta's manifest does for Odanta (§11, note 9). The cover card prints this date, and the VideoObject reads it.

Where the list above stands after the review of 12 Oct 2026 (section 3.10): 1 is done (the page is live). 3 is done for P1, P2 and P3 (each rule re-read at its source; `rules.md` §13), and open for P4's vendor prices and Dubai's newer clinic requirements. 5: the PDF is reprinted from a LIVE build; the film is still to record, and the stage changed. 2 and 4 are open.

### 3.10 The independent review (12 Oct 2026)

Tailora went live on 11 Oct 2026 without a review. The review ran on the Mac on `review/tailora`, cut from the live branch. Its full account is `docs/research/pets-2026-10-11/BUILD-REPORT.md` §8. In short:

- **Screens:** three fixers rebuilt the office, care and phone screens in their own files (commits `24000a3`, `34d6e87`, `8bb1732`).
- **Everything else** (commits `dfdfab6` to the last "Tailora review" commit): the viewer reads on phones and tablets; no headings inside sample screens; the sample data agrees with itself and `scripts/pets-kit.test.mjs` proves it (18 tests); the tour carries "Sample data" on every frame with its pills on a strip of their own; the page's words, the print layout and the PDF; the four held posts re-read at their sources.
- **Shared files touched by the review, all additive:**
  - `src/content/proposals/types.ts`: two optional fields on an open proposal, `reviewLabel` and `reviewLine`;
  - `src/app/proposals/_components/OpenSections.tsx`: prints those two fields when a proposal sets them, else what it printed;
  - `src/app/proposals/_components/proposal.css`: print rules under `[data-product="pet-care-management-software"]` only;
  - `src/content/prices.ts`: the scope words of Tailora's own row `pets-voice-flow` (no figure changed);
  - `scripts/proposals.test.mjs`: Tailora's block (three tests added; the protected name built from letter codes);
  - `docs/CONSENT-REGISTER.md`: a row for Tailora.
- **The last look** (the review's final step, BUILD-REPORT §8.5): every screen, the page, the hero, the print sheets and the tour seen again as pictures at 390, 768 and 1440; nine small leftovers fixed (the owner's summary rule, the rules' weekly limit, "Start again" at the shop counter, a chart label, the call rules' line breaks, two tour scenes, the hero's laptop base, and a run log the page quoted that no screen held); the PDF printed again.
- **Checks on the final tree:** `validate-posts`, `check-dashes` and `tsc` pass; `npm test` passes (268 tests: 267 pass, 0 fail, 1 skipped, the live-mode test); a `VERCEL_ENV=production` build of a snapshot ends "seo-lint: all checks passed" (213 pages), and so does a `VERCEL_ENV=preview` build of the same snapshot; on the LIVE build every interaction of the twelve screens passes at 390, 768 and 1440.
- **To release it:** merge `review/tailora` into the live branch, run the checks of 5.2, build and deploy. The PDF in the branch was printed from a LIVE build of the tree it sits in (less the PDF itself), so no reprint is needed unless the content changes again.
- **Still open:** BUILD-REPORT §8.4 (a scope call on pay links for the founder; the film; a vet's read of P3; a native read of the Malayalam; P4's vendor pages; the name's register search; four shared items for the lead; a look on a real phone), and §8.6: the review's own calls the founder may want to see before the release (the call flows' words, the feature counts, "Next price review", three country cells, how some sample screens now look). No price, name or tagline changed.

---

## 4. Construction ERP: Lintora (branch `claude/construction-erp`)

**Status (update, later on 11 Oct 2026): built.** A second cloud session finished it on branch `claude/elegant-cori-gc85vl` (= `claude/construction-erp` plus its commits, so `claude/construction-erp` can fast-forward to it). Done:
- §4.3 items 1 to 9: the screens polished, `sales.module.css` written (it was missing, which broke every build of `78391cb`), the `data.ts` fixes with a new sample day (Thu 29 Oct 2026, 10:25 am), the tour stage, `cx-*` deleted, every check, the production build ("seo-lint: all checks passed"), the PDF (30 pages) and `docs/research/construction-2026-10-11/BUILD-REPORT.md`.

Still open:
- the founder's decisions (item 10);
- an independent visual review of the screens (cancelled to save budget);
- the film on the Mac;
- the release steps (item 11).

**Status (update, late on 11 Oct 2026): live, and reviewed.** Lintora went live at 7:35 pm IST with Odanta and Tailora (deploy `885917d`). The founder chose to go live without the name's register search and without a noindex. An independent review ran that evening: its fixes are on the Mac's local branch `review/lintora` and land as section 5 says. `docs/PROPOSALS-STATUS-2026-10-11.md` §4.3 lists what the review changed, and §6 what is still open; `docs/research/construction-2026-10-11/BUILD-REPORT.md` §7 has the full account and the final checks.

**Read the build report first.** The text below is the state when the first session paused.

**Status then: part built, paused on 11 Oct 2026 when the cloud session's credits ran low.** Everything made is committed and pushed. Nothing is merged or deployed. This section says what exists, what is left, and how to finish it.

### 4.1 What it is

- **Lintora** (say lin-TOR-uh, from "lintel"), a construction ERP for contractors, builders and developers, and interior fit-out firms in India (Kerala first) and the GCC. The page is `/proposals/construction-erp-software`. The tagline on the page and in `brand.md` is "Every site, every rupee, every day."; `plan.md` (decision N2) suggests "Every site, every team, every bill." because "rupee" does not suit Gulf buyers. The founder picks one.
- **The name:** Wagly-style rule. Lintora showed no clash in a short web search (11 Oct 2026); Corbely is the fallback. A full register search (IP India, WIPO, the UAE) is still needed before any paid launch (`name.md` §6; plan.md PL4). The name lives in one constant, `src/components/proposals/construction/brand.ts` (`PRODUCT`).
- **The founder's brief, covered:** leads and CRM; estimating and BOQ (preconstruction); projects with their own boards for each team; daily site reports; site cameras with a client live view and time-lapse; procurement, stock and subcontractors (RA bills, retention); equipment and fleet; workforce, attendance and payroll (WPS in the Gulf); accounts, billing and the cost breakdown ("where the money went"); automations with WhatsApp updates; quality, safety and drawings; the client portal (work status, live view, amounts paid, cost breakdown, change order approvals). The critic's "what the brief missed" list is in `features.md` §9 and §5.27.

### 4.2 What is done (all on the branch)

| Area | Files | State |
|---|---|---|
| Research | `docs/research/construction-2026-10-11/`: `features.md` (380 features: 279 core, 72 add-on, 29 later; 50 starter rules), `seo.md` (searches, page plan, the posts), `rules-india.md`, `rules-gcc.md`, `pricing.md`, `name.md`, `brand.md`, `screens.md` (16 screens, the sample world, a 16-scene tour storyboard), `critic.md`, `plan.md` (24-line founder summary, decisions PD1 to PD16, N1 to N3, SD1, PL1 to PL7) | Done. Page fetches were blocked in the cloud, so outside facts come from search summaries, marked [search extract] or [verify]. Re-read them at source before release |
| Prices | `src/content/prices.ts`: ten `construction-*` rows, proposal-only; `src/lib/offers.ts`; `scripts/lib/it-lint.mjs` (`CONSTRUCTION_PRICE_POSTS`, `OPEN_PROPOSAL_PATHS`, `PROPOSAL_ROW_POSTS`); `scripts/it-services.test.mjs` | Done; tests pass. Core from USD 1,500 (the founder): INR 1,40,000 (FBIL 96.7733 on 8 Oct 2026, rounded down within 5%), AED, QAR or SAR 5,500, KWD 450, OMR or BHD 550 (DINAR_RULE). Care INR 3,000 a month (AED 500) from month 4. USD is not printed |
| Posts | Ten held posts (date 2099-01-01) in `src/content/blog/`: `construction-erp-cost-india`, `construction-software-kerala`, `construction-software-uae`, `construction-software-saudi-arabia`, `ra-bill-retention-contractors`, `construction-payroll-wps-gcc`, `construction-erp-vs-site-app`, `construction-site-camera-privacy`, `construction-crm-contractors`, `construction-software-cost-gcc`; their routes in `scripts/routes.json`; Wave 7 rows in `docs/SEO-BLOG-PLAN.md`; the construction-cluster block in `scripts/seo-lint.mjs` | Written and reviewed; `validate-posts` and `check-dashes` pass. Each needs its "before its day" check from Wave 7 (vendor prices re-read, rules re-read, a lawyer for CN8) |
| Kit foundation | `src/components/proposals/construction/`: `kit.tsx` + `kit.module.css` (tokens and primitives), `charts.tsx` (Gantt, S-curve, cash flow, budget bars, cost breakdown), `art.tsx` (avatars, project thumbnails, machines, the `CameraFeed` site-camera art with a time-lapse `progress`), `frames.tsx`, `format.ts`, `qr.tsx`, `README-kit.md` (how to build a screen) | Done. Gallery: `/dev/construction-kit` |
| Logo | `logo-art.ts`, `logo.tsx` (`LintoraMark`, `LintoraLockup`), `public/proposals/construction-erp-software/` (mark, logo, lockup on dark), `docs/research/construction-2026-10-11/brand-logo/` | Done |
| Sample data | `data.ts` (one source for every number) and `scripts/construction-kit.test.mjs` (21 tests, in `npm test`) | Done; tests pass |
| Page | `src/content/proposals/construction-erp-software.ts`; `src/content/proposals/index.ts` (four proposals, newest first); `scripts/proposals.test.mjs`; `src/app/proposals/construction-erp-software/` (page, share card, kit binding, print sheets); `src/app/proposals/_lib/proposal-art.ts` (hub card) | Written; the proposal tests pass. Not yet looked at in a browser: it renders only once the screens and viewer compile |
| Handoff | this file | Done |

### 4.2a The screens: where they stand

All sixteen screens are written, in eight files, and the whole project type-checks with no errors (npx tsc, 11 Oct 2026, after the builders were paused). The builders were stopped mid-polish when credits ran low, so **no screen has had its final visual review** at 390, 768 and 1440 wide.

| File | Screens (ids) | Preview route |
|---|---|---|
| `screens-owner.tsx` + `owner.module.css` | today, ask (Ask Lintora, add-on) | `/dev/cx-owner` |
| `screens-sales.tsx` | leads, estimate | none yet (its builder stopped before making one) |
| `screens-projects.tsx` + `projects.module.css` | schedule, boards | `/dev/cx-projects` |
| `screens-site.tsx` + `site.module.css` | site-report, quality (site tablet) | `/dev/cx-site` |
| `screens-client.tsx` + `client.module.css` | cameras, client-portal (phone) | `/dev/cx-client` |
| `screens-supply.tsx` + `supply.module.css` | procurement, subcontractors | `/dev/cx-supply` |
| `screens-resources.tsx` + `resources.module.css` | equipment, workforce | `/dev/cx-resources` |
| `screens-finance.tsx` + `finance.module.css` | accounts, automations | `/dev/cx-finance` |
| `registry.tsx`, `ConstructionScreens.tsx`, `ConstructionScreensPrint.tsx`, `Hero.tsx`, `index.ts` | the viewer, print sheets, hero | `/dev/proposal-tour?kit=construction&view=screens` (also `view=print`, `view=hero`) |

All files are in `src/components/proposals/construction/`; the preview routes are in `src/app/dev/`.

Not started: the tour (`ConstructionTour.tsx`, `ConstructionTourStage.tsx`, `tour-timeline.ts`), the PDF, the build report, and a production build on this branch.

### 4.3 What is left, in order

1. **Finish the sixteen screens** (the table above says which exist). Each group has a temporary preview at `/dev/cx-<group>` (for example `/dev/cx-owner`). The brief every screen builder followed is in section 4.5 below; the contract is in `src/components/proposals/construction/README-kit.md`; the numbers come only from `data.ts`.
2. **The viewer, print sheets and hero** (`registry.tsx`, `ConstructionScreens.tsx`, `ConstructionScreensPrint.tsx`, `Hero.tsx`, `index.ts`; the `kit === "construction"` branch in `src/app/dev/proposal-tour/page.tsx`): check them at `/dev/proposal-tour?kit=construction&view=screens`, `view=print` and `view=hero` once every screen compiles.
3. **Look at every screen and the page** at 390, 768 and 1440 wide in a muted browser, and polish to the bar Odanta and Tailora set. Add an "Add-on" chip wherever a screen shows an add-on (the list is in section 4.5).
4. **`data.ts` fixes from `plan.md`'s build list:** the sample day repeats Tailora's (Wed 28 Oct 2026, 11:40 am): pick another; the client portal's AED rate (about ₹26, not ₹24); P-101's base.
5. **The tour:** `ConstructionTour.tsx`, `ConstructionTourStage.tsx`, `tour-timeline.ts` and `tour.module.css`, modelled on Tailora's (`src/components/proposals/pets/TailoraTour*.tsx`, `tour-timeline.ts`), from the storyboard in `screens.md` §4 (about 75 seconds, 16 scenes), at `/dev/proposal-tour?kit=construction` with `window.__tourSeek(ms)` and `window.__tourDuration`. Then the film on the Mac (voice and music), as for Odanta.
6. **Delete the temporary preview routes** `src/app/dev/cx-*/` (dev only, but they are not meant to ship).
7. **Run every check** (section 5.2) and fix what fails. Watch: the proposal family overlap (Odanta, Tailora, Lintora: at most 20% shared 8-word sequences), the construction cluster, the price lint on the posts (vendor figures need `PRICE_ALLOW` rows once re-read), and the keyword rows.
8. **Print the PDF**: `node scripts/proposal-pdf.mjs construction-erp-software` against `next start` of the final build, to `public/proposals/construction-erp-software.pdf`, and check every page.
9. **Write `docs/research/construction-2026-10-11/BUILD-REPORT.md`** in the format of Tailora's (what was built, every check, every shared file touched, what was skipped, the founder's decisions).
10. **Founder decisions** before release: `plan.md`'s decision table (prices PD1 to PD16, the name N1 to N3, the tagline, the cost breakdown reading PL1, worker languages PL2, release order PL3).
11. **Release** after Odanta and Tailora: merge, IndexNow for the page, the hub and each post on its day.

### 4.4 Shared files this branch touched (added beside; nothing of Odanta's or Tailora's changed except lists and counts that grow)

`src/content/prices.ts`, `src/lib/offers.ts`, `src/content/proposals/index.ts`, `src/app/proposals/_lib/proposal-art.ts`, `src/app/dev/proposal-tour/page.tsx`, `scripts/lib/it-lint.mjs`, `scripts/seo-lint.mjs`, `scripts/it-services.test.mjs`, `scripts/proposals.test.mjs`, `scripts/routes.json`, `package.json` (one test file appended), `docs/SEO-BLOG-PLAN.md`.

### 4.5 The screen builders' brief (for finishing or redoing a screen)

> Repo: /home/user/marketlube-website (branch claude/construction-erp). Do NOT commit, push or switch branches. Edit ONLY the files your task names. Today is 11 Oct 2026.
>
> Product: Lintora (say lin-TOR-uh, from "lintel"), a construction ERP that marketlube.in (a growth partner in Calicut, Kerala) proposes to build for contractors, builders and developers in India and the GCC. It is an "open proposal" page with interactive SAMPLE screens, like Tailora's (pet care; its kit is src/components/proposals/pets/, the model for patterns).
>
> Read first: src/components/proposals/construction/README-kit.md (the kit, the canvas and the screen contract), the exports of src/components/proposals/construction/kit.tsx, charts.tsx, art.tsx, frames.tsx, format.ts, data.ts; docs/research/construction-2026-10-11/screens.md (section 1.7 the twelve rules, section 2 the sample world, section 3 the screens); docs/research/construction-2026-10-11/plan.md (what is core and what is an add-on); and the matching Tailora files for patterns (pets/screens-office.tsx, pets/screens-care.tsx, pets/screens-phone.tsx, pets/registry.tsx). An already built screen file to match in quality and style: src/components/proposals/construction/screens-owner.tsx (Today and Ask Lintora).
>
> ## Rules
> - Every number comes from src/components/proposals/construction/data.ts (import it; never re-type a figure data.ts has). If data.ts lacks a number you need, append a small, clearly commented block at the END of data.ts named for your group (other builders may append too: re-read the file right before you edit, keep the edit small), and keep scripts/construction-kit.test.mjs passing (node --experimental-strip-types --no-warnings --test scripts/construction-kit.test.mjs).
> - All people and firms are fictional, shown with initials and masked phones (for example +91 98xxx xx210). "Sample data" shows on every screen (TopBar and PhoneShell already add it). No real brands of materials, machines, cameras or banks (generic names such as "Sample Cements"). No web addresses for the product. No legal or medical claims. Very easy English in every label. No em dashes and no spaced en dashes in any string. Never "studio".
> - Add-ons must be labelled where a screen shows them (a small "Add-on" chip): Ask Lintora and the other AI rows, a second company (the Dubai LLC switcher), the Gulf payroll pack (the WPS file), live view on more than one site (each further site), pay links and card payments (online payments), worker languages other than English, Malayalam and Hindi, developer sales, Arabic screens.
> - Design bar: a top 2026 SaaS product: calm, aligned, dense where the data is and quiet elsewhere, consistent radii and spacing, clear hierarchy, nothing clipped or overlapping, legible when the frame is scaled down to 390 wide (desk text at least 11 design px; key figures large). Use the kit's primitives and tokens; add a screen-level CSS module only for layout.
> - Never kill processes with pkill -f patterns that could match your own shell. A shared Next dev server runs on http://localhost:3650 (do not start another; if it is down, wait 30 s and retry, then say so in your report).
>
> ## The screen contract (exact export names; the registry imports them by name)
> For each screen with id X (kebab-case in screens.md section 3), export: the page component <Pascal>Page (for example TodayPage, SiteReportPage, ClientPortalPage), the types <Pascal>State and <Pascal>Action, <UPPER_SNAKE>_DEFAULT, the reducer <camel>Reduce, and <UPPER_SNAKE>_BOXES (camera targets for the tour, in design px). Follow README-kit.md exactly: pure, server-safe, no hooks, inert without `on`, `p` for intro progress, `cue` for the tour (ringFor, cueK). Check src/components/proposals/construction/registry.tsx (already written by the shell builder) to see how it imports your exports, and match it.
> Build every interaction screens.md section 3 lists for your screens (drags, clicks, chips, toggles, sliders as steps), through the reducer.
>
> ## Preview and polish
> Create the temporary dev route src/app/dev/cx-GROUP/page.tsx (GROUP is your group name) with a small client component that holds each screen's state with useReducer and renders it inside the right frame from frames.tsx (laptop or browser for desk screens, the rugged tablet for site-tablet screens, the phone for the portal), each in a ScreenRoot and AppShell as README-kit.md shows (see src/app/dev/cx-owner/page.tsx, already made by the owner builder, as the model). Screenshot with Playwright (import { createRequire } from "node:module"; const require = createRequire("/opt/node22/lib/node_modules/"); const { chromium } = require("playwright"); launch({ args: ["--mute-audio"] })) at 1440, 768 and 390 wide; click through the interactions and screenshot the changed states. Read every PNG and polish until it meets the design bar. Save PNGs under a scratch folder outside the repo.
>
> ## Checks
> npx tsc --noEmit -p . (fix every error in your files; ignore errors in files other builders are writing) and node scripts/check-dashes.mjs on your files.
>
> Return a short report: files written, screens done, checks with results, screenshot paths, anything left undone.

### 4.6 How to continue in VS Code

**Update, 11 Oct 2026:** work on the Mac's `redesign/midnight` (or a branch cut from it), never on `claude/construction-erp`, which lacks push 24b and the review's fixes.

```bash
git switch redesign/midnight      # on the Mac
npm ci
npm run dev            # then open the dev routes below
```

- `/dev/construction-kit`: the kit gallery.
- `/dev/construction-tour?view=screens` (and `view=print`, `view=hero`, `record=1`): the viewer, the print sheets, the hero and the tour's recording stage. `/dev/proposal-tour?kit=construction` redirects there.
- `/proposals/construction-erp-software`: the page.
- The temporary `/dev/cx-<group>` routes are deleted.

A good first prompt for Claude Code: "Read docs/HANDOFF-PROPOSALS.md section 4 and docs/research/construction-2026-10-11/plan.md, then finish Lintora in the order of section 4.3, checking each screen at 390, 768 and 1440 wide."

---

## 5. Merging and checks

### 5.1 What changed on 11 Oct 2026

This section first said: merge Odanta, then Tailora's cloud branch, then the construction ERP's cloud branch, each into `main`. **Do not do that now.**

- The three proposals are live (`885917d`, 7:35 pm IST). The release was made on the Mac: the cloud work was merged with `redesign/midnight`, which holds push 24b, and deployed as one snapshot commit.
- The four GitHub branches `odanta-base`, `claude/wagly-pet-software`, `claude/construction-erp` and `claude/elegant-cori-gc85vl` sit on a snapshot taken before push 24b. Their work is already in the live tree.
- A trial merge of `claude/elegant-cori-gc85vl` into today's `main` showed only 3 conflicts, all in documents, yet the merged tree changed 74 files and deleted 2. Sixty-eight of them went back to their content from before push 24b (the header, the footer, the FAQ fold, the services pages, `gates.ts`; `held-links.ts` and `LocalProof.tsx` were deleted). It would look like a safe merge and would roll the live site back.

**The rule now:**

1. All work merges into `redesign/midnight` on the Mac. A new branch is cut from it. A new cloud session starts from `main`.
2. Never `git merge` or `git push` one of the four cloud branches into `main`. Ask the founder whether to delete them on GitHub.
3. Deploy only with `scripts/agent-tools/deploy-git.sh` (one snapshot commit in the founder's name). The script's own note says Vercel builds only commits whose author is linked to its account. `odanta-base` was never built (0 ms, no log), most likely for that reason: its author is the Mac's own git name. The commit itself builds cleanly on the Mac.
4. After a deploy, check with `vercel ls` that a build ran and is Ready.

### 5.2 The checks for every branch

Run these in the repo root, in order, after each merge and before each deploy:

```sh
npm ci
node scripts/validate-posts.mjs
node scripts/check-dashes.mjs
npx tsc --noEmit -p .
npm test
VERCEL_ENV=production npm run build
```

The last command must end with the line `seo-lint: all checks passed`. Any `fail` line above it stops the release.

Run the build in a clean copy of the commit (`git archive <commit> | tar -x -C <folder>`, then copy `node_modules` in). The type check alone is not enough: a missing `.module.css` file passes `tsc` and fails only in `next build`. That is how four cloud checkpoints failed on Vercel (`sales.module.css`).

Vercel builds on Node 24. The Mac runs Node 22.15.1 and the repo pins no version. Both pass today.

### 5.3 Landing a review's fixes (Lintora's, then Tailora's)

Lintora's review fixes are on the Mac's local branch `review/lintora`. It is the cloud tip `8c08092` plus the review's commits, and `8c08092` is already inside `redesign/midnight`, so this is a plain merge:

```sh
git switch redesign/midnight
git merge --no-ff review/lintora
```

- A trial merge on 12 Oct 2026, after the review's final check, was clean (`redesign/midnight` at `c1f5a3d` with `review/lintora` at `0343060`): no conflict, and only Lintora's files, the hub page and one part of `OpenSections.tsx` changed. A clean copy of that merged tree passed every check of 5.2, the production build among them.
- Then run the six checks of 5.2 on the merged tree, deploy, and check the build.
- Lintora's PDF was reprinted by the review from a production build of that merged tree (27 pages). Reprint it again only if the page changes after the merge.

Tailora has not had its independent review yet. Cut its review branch from `redesign/midnight`. Its PDF was printed in the cloud and shows grey bars between cards in Apple's Preview, as Lintora's did: reprint it on the Mac with Chrome.

### 5.4 Shared files

A merge can only conflict in the shared files (section 3.6 and section 4.4). For each one, keep every proposal's own lines and add the new part beside them. The registry test expects four proposals.

### 5.6 After each release

- **IndexNow:** submit the new page, the hub (from Tailora on) and any post that goes public that day.
- **Posts:** keep held posts held until the lead sets their real day. A page links a post only once it is public.
- **Prices:** re-run the price lint whenever a `prices.ts` row changes. Every page and post that prints that figure follows it.
