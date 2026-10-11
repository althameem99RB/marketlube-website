# Tailora (the Wagly brief): build report

Written by the cloud build session on 11 Oct 2026 for the lead session on the founder's Mac.
Branch `claude/wagly-pet-software`, started from `odanta-base` (58b86f9). Nothing here is merged or deployed. Nothing was pushed to `main`, and no DNS or `next.config` image settings were changed.

## In short

- **What it is:** a third open proposal on marketlube.in, at `/proposals/pet-care-management-software`. It is pet care software for vet clinics, grooming salons, boarding and daycare, and pet shops, plus their pet parents. It was built the way Odanta was, on Odanta's template, ladder and terms.
- **The name is Tailora, not Wagly.** Wagly is already used by three pet apps (one of them Indian) and by a registered US mark for pet boarding and grooming (`seo.md`, name check). So, by the brief's rule, the build moved to Tailora. The only Tailora clashes found are a tailoring app and an unconfirmed pet goods brand. Neither is pet or vet software. `seo.md` would rather have Faunly, a name nobody uses; the founder can switch (W1, below).
- **All required checks pass** on the final tree (section 3), and the production build ends "seo-lint: all checks passed".
- **Held:**
  - the four posts are dated 2099-01-01;
  - Tailora's seven price rows print on the proposal only, never on `/pricing`;
  - the tour stage is ready for the voice, the music and the recording, which stay with the lead, as for Odanta;
  - the plan's order is to release after Odanta (W12).
- **The /proposals hub becomes indexable** on merge, with three proposals. I checked it at 390, 768 and 1440 wide. It reads well: three cards, newest first, a clear intro and no sideways scroll.

## 1. What was built

### Research and plan (`docs/research/pets-2026-10-11/`)

Each file is dated, and every outside fact carries its source and the day it was read.

- `features.md`: 232 features: 166 in the core, 42 add-ons, 23 for later and 1 rule.
- `seo.md`: the name check, searches, competitors, gaps, the page plan and the four posts.
- `rules.md`: India and Gulf rules for pet businesses, messages and calls.
- `brand.md`: the name, the bento paw logo, the palette with every pair measured, chips and charts.
- `screens.md`: the sample world (Sample Pet Care, Nadakkavu, Kozhikode; Wed 28 Oct 2026, 11:40 am), the 12 screens and the tour storyboard.
- `plan.md`: the founder summary (22 lines) on top, then decisions W1 to W13.
- `brand-logo/`: the wordmark outlining script (fontTools, from Poppins) and the logo writer.

### The page (`src/app/proposals/pet-care-management-software/`, `src/content/proposals/pet-care-management-software.ts`)

- Odanta's open-proposal contract:
  - 50% advance and 50% on completion and testing approval;
  - "Everything can be customised" and "We build other software too";
  - the CTAs "Start this project" and "Contact us";
  - prices printed only through their `prices.ts` ids.
- The honesty line is in the first lines: "No pet business runs Tailora yet."
- Proof appears only in marketlube.in's words: Xale's AI assistant and AI telecaller ("built by the team behind Marketlube"), ReelsBuddy ("a Marketlube company"), SafarDesk and Odanta.
- Title "Tailora: Pet Care Management Software for Vets and Groomers" (59 characters); its meta description runs 140 to 160 characters. Neither has "best", "top" or "#1".
- Its own route folder (`kit.tsx`), so the kit's CSS loads only on this page, as Odanta's does. It also has an OG image, print sheets and a hero.
- **The PDF:** `public/proposals/pet-care-management-software.pdf`, A4. It has 25 pages (Odanta's has 24), every picture loaded, and 96 links onto marketlube.in.
- **Logo files:** `public/proposals/pet-care-management-software/` holds `mark.svg`, `logo.svg` and `lockup-on-dark.svg`. The hub card's art is in `proposal-art.ts`.

### The kit (`src/components/proposals/pets/`, 29 files)

- **Look:**
  - Poppins and the founder's palette. Text on tangerine, lemon and the tints is always ink, and every pair passes AA (`brand.md` §4).
  - Six AA chart colours, status chips and bento cards with a 24 to 28 px radius.
  - A dark plum rail with lucide icons, geometric SVG pet avatars and plain SVG charts.
  - Frames: laptop, browser, front-desk tablet and a phone with a notch.
  - Subtle motion, off under reduced motion. No neon, glass, glows or loud gradients.
- **Data:** `data.ts`, one made-up centre whose numbers agree on every screen. Pets and parents are fictional, shown with initials and masked phones. "Sample data" is on every screen and every tour frame.
- **12 screens, each interactive in the viewer:**
  1. **Today (owner):** follow-up tabs, mark done and one-tap actions.
  2. **Ask Tailora (owner, add-on):** question chips, then Confirm and Undo. It acts only after Confirm and never diagnoses.
  3. **Bills and money (owner):** pick a bill; switch the money view.
  4. **Calendar (front desk):** day and week views; open a booking; drag it to another time or column.
  5. **AI receptionist, Tailora Voice (front desk, add-on):** tabs; open a call; take over.
  6. **Automations (front desk):** 34 rules (32 core, 2 add-on), each with an on/off toggle; open a rule; filter.
  7. **Stock and shop counter (front desk):** add and remove items; the reminder toggle; pay; reset.
  8. **Pet record (vet):** tabs.
  9. **Visit notes and vaccines (vet):** filter the vaccine grid; send.
  10. **Grooming board (groomer):** filter; drag cards between stages.
  11. **Kennels and stays (boarding staff):** pick a kennel. The daycare yard and report cards are on this screen too.
  12. **Pet parent app:** tabs; English and Malayalam; switch pets; book a groom or a stay; pick a slot; confirm.
- **Print:** static sheets of all 12 screens, drawn only when the page prints.
- **Hero:** a laptop with a phone.
- **Tour:**
  - 71 seconds in 14 scenes: title, today, voice, calendar, pet, visit, grooming, boarding, money, shop, automations, ask, app, end.
  - Deterministic: everything is a function of time, with eased camera keyframes and a cursor.
  - Served at `/dev/proposal-tour?kit=pets`, with `window.__tourSeek(ms)` and `window.__tourDuration`.
  - `record=1` and `wide=1` give the recording mode. `view=screens`, `view=print` and `view=hero` show the parts.

### Prices (`src/content/prices.ts`)

Seven rows on Odanta's ladder, all `listedOn: "proposal"`:

- `pets-core`: INR 1,00,000 · AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500, with 3 months of hosting.
- `pets-care`: INR 2,000 a month from month 4.
- `pets-branch` and `pets-paylink`: INR 25,000 each.
- `pets-apps`: INR 1,00,000.
- `pets-arabic`: for the Gulf only, AED 5,000.
- `pets-voice-flow`: INR 50,000 for each further flow.
- The AI add-ons use the list's own rows, `ai-assistant` and `ai-voice`.

### Posts (`src/content/blog/`, all held at 2099-01-01)

The rows are in `docs/SEO-BLOG-PLAN.md`, Wave 6.

- P1 `pet-dog-licence-kerala` (1,385 words)
- P2 `pet-registration-dubai` (1,297 words)
- P3 `pet-vaccine-reminder-calendar-india` (1,275 words). Not medical advice; a vet must read it before release.
- P4 `pet-grooming-software-cost-india` (1,261 words). The price lint reads its "from" figures.

### Tests and lints

- **`scripts/pets-kit.test.mjs`:** 9 tests. They cover:
  - formats;
  - today's counts agreeing with the calendar;
  - boarding agreeing with the kennel map;
  - the 45 follow-ups;
  - money, bills, and stock with the counter;
  - vaccines, calls, rules and Ask Tailora's answers agreeing with each other;
  - honesty: made-up people, masked phones, no banned names, no food or medicine brands.
- **Tailora blocks** at the end of `scripts/proposals.test.mjs` and `scripts/it-services.test.mjs`.
- **seo-lint pets-cluster:** the three proposals and the four posts, held ones included, at most 20% shared 8-word sequences and at least 5 unique facts each. Results:
  - the worst pair is Odanta ~ Tailora at 11.1%;
  - the worst pair of posts is P1 ~ P3 at 4.7%;
  - the fewest unique facts is 13 (P3).

## 2. Visual review

I checked everything in headless Chromium with sound muted:

- **The viewer's 12 screens** at 1440 and 390 wide, and at 768 for the first and last. Fixes made along the way:
  - six follow-up rows;
  - frames switched to percentage padding;
  - calendar block sizes;
  - stock rows;
  - the weight chart's label;
  - the visit notes' prescription and next visit;
  - groom lanes sorted by time;
  - the daycare yard;
  - the parent app's "Coming up".
- **The page top** at 1440 and 390.
- **The hub** at 390, 768 and 1440.
- **Every tour scene:** frames checked across all 14 scenes.
- **The PDF:** all 25 pages, on a contact sheet.

In the production build, neither the page nor the hub logs a page error or a hydration error, and neither scrolls sideways at 390, 768 or 1440 (the whole page and the hub were each loaded at all three widths). A hydration warning seen once in dev did not show in production.

## 3. Checks (final tree, 11 Oct 2026)

| Command | Result |
|---|---|
| `npm ci` | Pass (exit 0) |
| `node scripts/validate-posts.mjs` | Pass; the 4 Tailora posts are listed as going public on 2099-01-01 (held) |
| `node scripts/check-dashes.mjs` | Pass: 657 files, no em dash or spaced en dash in copy |
| `npx tsc --noEmit -p .` | Pass, no errors |
| `npm test` | Pass: 221 tests, 220 pass, 0 fail, 1 skipped (the live-mode test, skipped before this branch too) |
| `VERCEL_ENV=production npm run build` | Pass (exit 0): 212 pages, 197 sitemap URLs, ends "seo-lint: all checks passed" |

The PDF was printed from that final build by `scripts/proposal-pdf.mjs` against `next start`. One change was needed to run it here: the script launches Playwright's `channel: "chrome"`, and this container has only Playwright's Chromium. So I ran a scratchpad copy with that one option removed; the engine and the print settings are the same. Re-print it on the Mac with the real script if you prefer.

## 4. Shared files touched

In each file I added beside what was there and changed nothing of Odanta's. The only lines removed were lists and counts that grew (shown below).

| File | What changed |
|---|---|
| `src/content/prices.ts` | 7 `pets-*` ids in the union, `PETS_PRICE_SOURCE`, the `TAILORA` path, 7 proposal-only rows |
| `src/lib/offers.ts` | `PRICE_SECTION` entries for the 7 ids |
| `src/content/proposals/index.ts` | imports Tailora, adds it to the `ContentChecks` tuple, lists it first (newest first). Removed lines: the old two-item tuple and its comment |
| `src/app/proposals/_lib/proposal-art.ts` | Tailora's hub card art |
| `src/app/proposals/_components/kit-types.ts` | an optional `Hero` slot in `ProposalKit` |
| `src/app/proposals/_components/OpenSections.tsx` | renders `kit.Hero` after the cover card, screen only, when a kit has one (Odanta's has none, so its page is unchanged) |
| `src/app/dev/proposal-tour/page.tsx` | a `kit === "pets"` branch (404 in production, like all of `/dev`) |
| `scripts/lib/it-lint.mjs` | `PETS_PRICE_POSTS`, Tailora in `OPEN_PROPOSAL_PATHS` and `PROPOSAL_ROW_POSTS`. Removed line: the one-item `OPEN_PROPOSAL_PATHS` |
| `scripts/seo-lint.mjs` | the pets-cluster block, after the dental cluster |
| `scripts/it-services.test.mjs` | counts 21 + 7 + 7, dinar rows 5 + 7 + 7, both proposal paths, and a Tailora prices test at the end. Removed lines: the old counts |
| `scripts/proposals.test.mjs` | the registry test now expects three proposals and an indexable hub; a Tailora block at the end. Removed lines: the two-proposal, noindex test |
| `scripts/routes.json` | the page and the 4 post routes |
| `package.json` | `scripts/pets-kit.test.mjs` appended to `test` |
| `docs/SEO-BLOG-PLAN.md` | Wave 6 (pet care, held), before the consultant wave |

## 5. Shared-code issues found, not fixed (as the brief asks)

1. **The product name prints twice in the hub's JSON-LD and in each page's JSON-LD.** `src/app/proposals/page.tsx:60` and `src/app/proposals/_lib/proposal-seo.ts:231` build the name as `${p.productName}: ${p.h1}`. Both open proposals' H1s already start with their name, so the name reads "Odanta: Odanta: dental clinic management software, built for your clinic", and the same for Tailora. A fix: use `p.h1` when it already starts with the product name.
2. **"Prices reviewed" shows a future date.** The cover card in `OpenSections.tsx` (about line 173) labels `validUntil` "Prices reviewed", and both content files set it to `REVIEW_ON`, which is the *next* price review (9 January 2027). Odanta's terms also say "Prices reviewed on 9 January 2027". I fixed only Tailora's own terms line ("These prices hold until our next price review on 9 January 2027"). The shared label could read "Next price review", or the field could carry the last review day.
3. **The open template's fixed price-block notes are not marked `data-lint-template`.** So the proposal-family overlap counts template text as copy: Odanta ~ Tailora is 11.1%, under the 20% limit, but higher than the real copy overlap.
4. **`scripts/proposal-pdf.mjs` needs Google Chrome** (`channel: "chrome"`). A fallback to Playwright's Chromium, when Chrome is missing, would let cloud sessions print without a copy.

## 6. Skipped or not done

- **The tour film:** no voice, music, recording or MP4. The stage is ready at `/dev/proposal-tour?kit=pets` (`record=1`), and the page shows no film until one exists, as Odanta's tour was handled.
- **Keyword volumes:** not measured. There is no Keyword Planner access; `seo.md` §8 lists 48 phrases for the next run.
- **Outside pages were read only through search summaries.** This session's network blocked page fetches, so every fact is marked that way, and `rules.md` §11 and `features.md` §6 list what to open in full before release.
- **Arabic screens:** not built. They are a priced extra for the Gulf (W9), to be written with a native writer.
- **Malayalam:** the parent app's Malayalam labels need a native speaker's read before release.
- **No `/pricing` rows** (W10) and no IndexNow (no deploy).

## 7. The founder's decisions, with defaults

Each default holds unless the founder says otherwise. The full reasons are in `plan.md` §11.

| # | Decision | Default |
|---|---|---|
| W1 | Name | **Tailora.** Faunly if he wants a name no one uses at all. Either way, search IP India (classes 9, 42, 44), WIPO and the UAE register before any paid launch; never print a web address for the product. A switch to Faunly is about an hour: the wordmark script, the content file, the row names in `prices.ts`, the kit's strings and the four posts |
| W2 | Build the base once at our cost, so INR 1,00,000 holds | Yes (effort not estimated: estimate it before the first quote is signed) |
| W3 | AI by country | India at launch, with outgoing calls only after the business's TRAI declaration; the UAE only on UAE-hosted services; Saudi Arabia, Qatar, Kuwait, Oman and Bahrain off until the adviser and the telecom provider confirm |
| W4 | Core price | INR 1,00,000 · AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500, with 3 months of hosting |
| W5 | Care | From INR 2,000 a month with hosting, from month 4 |
| W6 | AI add-ons | The list's rows `ai-assistant` and `ai-voice`, then `pets-voice-flow` for each further flow |
| W7 | Payment | 50% advance, 50% on completion and testing approval |
| W8 | Tax on the sample bills | Vet lines exempt (a sourced fact). Grooming, boarding and shop lines at 18% as the sample business's own setting, labelled so; the page never states those rates as facts |
| W9 | Arabic | Not in the core; a priced extra for Gulf businesses, written with a native writer |
| W10 | `/pricing` | Tailora's rows stay proposal-only until release; then Core and care are listed, as Odanta's are |
| W11 | Posts | Four, held at 2099-01-01. P3 needs a vet's read. Release with the page or after it |
| W12 | Release order | After Odanta, because Tailora's page links Odanta's. Then IndexNow for the page, the hub and the posts |
| W13 | Vaccine schedules in the product | Each business's vets set them in Settings; Tailora ships none as advice |

### Before release (for the lead)

1. Merge after Odanta is live (W12). With three proposals, the hub joins the sitemaps and `llms.txt` by itself.
2. Give each post its real day, once its check in SEO-BLOG-PLAN Wave 6 is done.
3. Re-read the vendor prices (P4) and the rules (P1, P2) at source.
4. Get a native speaker's read of the Malayalam.
5. Record the tour, then re-print the PDF from the final build.
