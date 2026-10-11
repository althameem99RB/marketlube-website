# Tailora (the Wagly brief): build report

> **Read section 8 first.** The page went live on 11 Oct 2026 without an independent review. The founder asked for one that day ("idk if it is reviewed or built correctly, check"); it ran that night on his Mac and ended on 12 Oct 2026 at about 5:00 am IST. It found and fixed what sections 1 to 7 could not see from the cloud: screens too small to read on phones and tablets, a PDF with sentences cut between pages, sample figures that could not all be true, and outside facts that had been read only as search extracts. Sections 1 to 7 are the build session's own report, left as written; where a line in them is no longer true, section 8 says what is.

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

## 8. The independent review (asked for on 11 Oct 2026, ended 12 Oct 2026)

Done on the founder's Mac, on the branch `review/tailora` (cut from the live branch `redesign/midnight`), in five steps:

1. **Setup:** the six checks and a LIVE build of the tree as it went live, and the live page read against it (the same page, apart from the cookie button).
2. **Six audits**, each one listing what was wrong and fixing nothing: the office screens, the care screens, the parent app, the code, the words and outside facts, and everything around the screens (the viewer, the page, print, the PDF, the tour).
3. **Three screen fixers,** each in its own files (office, care, phone).
4. **One step for everything else** (the viewer, the kit, the data and its test, the page's words, the posts, the tour, the print layout and the PDF).
5. **The last look** (8.5): every screen, the page, the print sheets, the hero and the tour seen again as pictures at 390, 768 and 1440 wide; nine small leftovers fixed; the six checks, a LIVE build and a preview build; the PDF printed again.

Nothing was pushed, merged or deployed by the review: its commits wait on `review/tailora` (`24000a3` to the last "Tailora review" commit). 8.6 lists what the founder may want to see before it goes live, and 8.4 what is still open.

### 8.1 What is no longer true in sections 1 to 7

| Section | It says | Now |
|---|---|---|
| In short, §1 | 232 features: 166 core, 42 add-ons, 23 later, 1 rule | 166, **44, 21**, 1: the two Arabic features are the priced Arabic extra (W9), so they are add-ons |
| §1 | The PDF has 25 pages and 96 links | **22 pages**, 1.8 MB. The file carries 27 links: 22 onto marketlube.in, 3 to WhatsApp, 1 phone and 1 email (the 25-page file also carried 27, not 96; the script's "93 links" is the count of page links it points at the live site, most of them not printed). Printed by the real script with Chrome from a LIVE build |
| §1 | The tour is served at `/dev/proposal-tour?kit=pets` | `/dev/pets-tour` (the old address redirects there) |
| §1 | `scripts/pets-kit.test.mjs`: 9 tests | **18 tests**. The first 9 missed 14 of 19 single changes to `data.ts`; the 18 catch 40 of 41 (the one they cannot prove is pinned to `screens.md`) |
| §2 | "Sample data" is on every screen and every tour frame | It was missing from the tour's title and end cards, and off the first view of every screen on a phone. Both fixed |
| §2 | No hydration error | There was one on every load (the kennel gauge's tick coordinates). Fixed |
| §5.2 | "Prices reviewed" shows a future date | Tailora's page says "Next price review" (two optional fields beside the template's default). Odanta's and Lintora's pages still print "Prices reviewed": for the lead |
| §6 | Outside pages read only through search summaries | The primary texts were opened on 12 Oct 2026 and five facts corrected: `rules.md` §13 |

### 8.2 What changed, by area

- **The viewer** (`viewer.module.css`, `TailoraScreens.tsx`): below 900 px the panel is up to 700 px tall and a desktop screen pans sideways at about 1,010 px wide (Odanta's reviewed rule). Words are 8.3 to 9.1 px at 390 and 768 (they were 6.6 and 5.9), the parent app about 300 px wide (223 and 192). "Sample data" stays on the panel's foot; the lit chip is scrolled into view; a toast is cleared when the viewer leaves its screen.
- **The kit** (`kit.tsx`, `charts.tsx`, `print.module.css`): no h2 or h3 inside a sample screen (the page has 21 h2 and 58 h3, none of them a screen's; the PDF's outline 79 items, down from 121); the gauge's track and ticks; hairlines for soft shadows on paper, so macOS Preview no longer draws grey blocks behind the cards.
- **The sample data** (`data.ts`): Ask Tailora's money answer (it claimed a "largest" bill smaller than the average), the vaccine rule's log, two rules' timings, a medicine line marked tax-exempt on two bills, a maker's product name for the cats' vaccine, a daycare dog whose visit showed Missed. Then the lines the screens had held themselves moved here, and each kennel got its stay, each call its summary, each follow-up tab five or six rows.
- **The tour** (`TailoraTour.tsx`, `tour.module.css`): a 56 px strip along the top carries the scene's name and "Sample data", and the camera works in the view under it, so neither pill covers a screen (before, they covered a result chip, a figure and the screen's own pill at most zooms). The badge is on the title and end cards. The grooming scene's toast is in frame and a cursor carries the card.
- **The page's words** (the content file, `prices.ts`' own row): the five call flows named once; Arabic and Saudi e-invoicing out of "Later"; the stores' fees; the receptionist's opening as the sample call has it; three country cells that rested on unopened pages.
- **The print layout** (`proposal.css`, rules scoped to Tailora's page): the AI notes in two columns, "A day" whole, the Gulf note with its table, two work cards across, the timeline three across.
- **The posts** (all four still held at 2099-01-01): each rule re-read at its source; what was untrue or unsourced corrected or cut; what Tailora does not build yet marked as planned.
- **Docs:** `rules.md` §13 (the sources opened), `screens.md`, `plan.md` §3, `features.md`, `checks.md` (new: the sample names searched), `docs/CONSENT-REGISTER.md` (a row for Tailora).

### 8.3 Checks on the final tree (12 Oct 2026, after the last look)

| Check | Result |
|---|---|
| `node scripts/validate-posts.mjs` | Pass: 106 posts, the 4 pet posts still held at 2099-01-01 |
| `node scripts/check-dashes.mjs` | Pass: 716 files |
| `npx tsc --noEmit -p .` | Pass |
| `npm test` | Pass: 268 tests, 267 pass, 0 fail, 1 skipped (the live-mode test, skipped before too) |
| `VERCEL_ENV=production npm run build` on a snapshot of the tree | Pass: 213 pages, 198 sitemap URLs, mode LIVE, ends "seo-lint: all checks passed". Tailora's HTML is 797 KB (the lint warns above 1,000). Odanta and Tailora overlap 10.9% (the limit is 20%) |
| `VERCEL_ENV=preview npm run build` on the same snapshot | Pass: mode REVIEW, ends "seo-lint: all checks passed" |
| The page on the LIVE build at 360, 390, 768 and 1440 | No console error, no sideways scroll, one h1, 21 h2 and 58 h3 (none inside a screen), no id used twice, title 59 characters, description 155, "Next price review" twice and "Prices reviewed" nowhere |
| The twelve screens on the LIVE build, used as a visitor would, at 390, 768 and 1440 | 27 to 29 steps pass at each width: the follow-up tabs and one taps, Ask Tailora's chips, Confirm and Undo, a bill and the money views, the calendar's drawer, a drag (a finger drag at 390 and 768: the page does not scroll and the screen does not change), week and month, a call's record and Take over, a rule's switch, the shop cart, Paid and Start again, the pet record's tabs, the vaccine filter, the grooming board by arrow key, two kennels, a booking in the parent app, Malayalam. Both toasts clear in under 5 seconds |
| The viewer at 390, 768 and 1440 | All twelve screens: nothing clipped, page height fixed, the lit chips in view, "Sample data" in view |
| The tour, every 250 ms of its 71 seconds, and 43 frames seen as pictures | "Sample data" on every frame; no word of a screen under the badge or the scene's name; the toast in frame |
| The PDF, all 22 pages as images | No cut sentence or table row, no heading alone at a foot, the price panel whole on page 18, "Sample data" on every sheet and screen |

### 8.4 Still open (for the founder and the lead)

1. **A scope call (founder):** pay links and online deposits are in the core's coverage ("pay links", "online booking; deposits") and also sold as the "Online payments" extra from INR 25,000. Either move them to the Add-on column (core 164, add-on 46), or keep a plain UPI link in the core and word the extra as the card and KNET gateway.
2. **The film** is not recorded (no voice or music in the repo). Record it from `/dev/pets-tour?record=1`; the stage changed in this review.
3. **A vet's read of P3** and **a native speaker's read of the Malayalam** in the parent app: both still open.
4. **P4's vendor prices** are Capterra's listings; open each vendor's own page before the post is released. **P2:** open Dubai Municipality's 2024 or 2025 clinic requirements (the 2023 release was read).
5. **The name's register search** (W1) before any paid launch.
6. **Shared, for the lead:** "Prices reviewed" on Odanta's and Lintora's pages; "Apple and Google charge their own yearly fees" in Lintora's content (Google's fee is one-time); the protected name written out in two of Lintora's test lines; no consent register row for Lintora.
7. **Polish, in the screen files:**
   - the grooming board's smallest words are 5.9 px on a phone (6.7 px at 1440);
   - Coco's, Polo's and Kitty's bills do not open (the sample holds no lines for them), and October's split by service is drawn on no screen;
   - on a phone the calendar's message can be cut by about 26 px when the column under it is partly off the panel, and the arrow keys stop a booking at its neighbour where a drag can jump over it;
   - New booking, Book, New bill, Print, Check in and the drawer's WhatsApp and AI call are sample buttons that do nothing, as on Odanta's screens.
8. **Not tested on a real phone.** Every phone check ran in desktop Chrome set to a phone's size, with real touch events. Open the page once on an iPhone and an Android phone before the next campaign.
9. **Re-record nothing yet, but note it:** all twelve screens and four tour scenes changed in this review, so the film must be recorded from this tree, never from the tree that went live.

### 8.5 The last look (12 Oct 2026, the review's final step)

Every screen was opened again and looked at as a picture, not only measured: the twelve screens and 83 of their second states at 1440 (each scanned for cut text, and about 65 of them looked at), the same states scanned at 390, the twelve screens at 768 and at 390 with the panel panned to its end, the whole page at 390, 768 and 1440, the hero, the six print sheets, the hub and 43 frames of the tour. The fix steps had landed: nothing was clipped, overlapping or empty at any width. Nine small things were left, and all nine are fixed:

| # | Where | What was wrong | Now |
|---|---|---|---|
| 1 | Automations | "Owner's day summary" goes to the owner, but its steps read as a message to a pet parent (the parent's consent, the pet, "in the parent's language", a weekly limit) | Its own steps: every day at 8:30 pm, to the owner's phone, with what "A day with Tailora" says it holds |
| 2 | Automations | Every rule borrowed the vaccine rule's "At most 2 messages a week", which a daily report card cannot keep | "Inside its weekly limit for each parent"; the vaccine rule keeps its own figure |
| 3 | Shop counter | After "Paid by UPI" nothing put the sample back | "Start again" beside Print once a sale is paid |
| 4 | Pet record | The weight chart's last date ran past the chart and touched the card's edge | It ends at the chart's edge |
| 5 | AI receptionist | "Outgoing calls 9:00 am to 6:00" left "pm" alone on a line | Balanced lines; a time keeps its am or pm |
| 6 | Tour, grooming | Coco's card flew along the top of the Dry lane, over the card there, and jumped a place down when let go | Carried across and down, and let go in its own place |
| 7 | Tour, shop | At the cart the frame sat left of the view, with a third of the picture bare for a second and a half | The camera pans to the cart at the counter's zoom |
| 8 | Hero | Under about 1,250 px wide the laptop's base ran 2 to 7 px past the panel's edge and was cut square | The panel's side padding is never less than the base's overhang |
| 9 | The page, AI section | The Automations card quoted a run log no screen holds ("Rabies booster due Mon 2 Nov for Bruno... Booked for Sat 31 Oct": his reminder went on 26 Oct, his booster is not booked, and 31 Oct is his groom) | It quotes the screen's own log (Snowy, due Wed 4 Nov, booked by the parent for Tue 3 Nov), and a test reads the quote back from `data.ts` |

The PDF was printed again from a LIVE build of the corrected tree, because items 2, 4, 5 and 9 show on its pages 5, 9 and 10. `screens.md` §1.9 says items 1 and 2.

What the last look checked and found right, so nobody has to check it again:

- **The known patterns from Lintora's review:** no text clipped in a second tab or chip; both toasts clear (3.6 seconds, and when the viewer leaves the screen); no list inside a screen scrolls by itself, so the page's smooth scroll steals nothing; a finger drag on a booking or a grooming card never scrolls the page or changes the screen; no id is used twice on the page; the print sheets have round avatars and no dark picture; the price panel is whole on its page; the tour's two pills sit on a strip of their own.
- **Numbers:** every figure on the screens is read from `data.ts` and its 18 tests pass; the page's sums were added again by hand (the ladder INR 1,00,000, 2,50,000, 4,50,000 and 6,50,000; the Gulf 5,000, 13,000, 23,000 and 33,000; the five call flows INR 4,00,000 and AED 20,000).
- **House rules:** "No pet business runs Tailora yet" is under the H1 and in the summary; "Sample data" is on every screen, sheet and tour frame; screens 2 and 5 and every AI part carry "Add-on"; no "studio", no em dash, no banned name, no web address for the product; the AI never diagnoses, in the screens and in the page's words.

### 8.6 What the founder may want to see before it goes live

No price, name or tagline changed, and W1 to W13 stand. These are the review's own calls. Each is small and each can be undone alone:

1. **The call flows' words** (`prices.ts`, the row `pets-voice-flow`, its figure untouched): the five flows are now incoming calls, visit confirmations, vaccine reminders, boarding pickups and after-surgery checks. "Grooming rebooking" is no longer a call flow, because the page also says the AI makes no offer calls and a "time for a groom" call is an offer; a grooming reminder goes by WhatsApp. Unpaid bill calls and missed-call returns are named as further flows at the same price.
2. **The feature counts:** 166 core, 44 add-ons, 21 later (42 and 23 before). The two Arabic features moved from "later" to "add-on", since W9 already sells Arabic as a priced extra.
3. **"Next price review: 9 January 2027"** on the cover and in the price block, where the template printed "Prices reviewed" over a date still to come. Odanta's and Lintora's pages still print the old label.
4. **Three country cells say less:** Dubai (no line on the clinics' own system), Qatar and Kuwait (the pet rules are checked with the buyer before a quote), because their official pages could not be opened.
5. **The sample screens look different in places:** the kennel gauge's card is white; the vet tile reads "6 done · 2 here now · 5 to come · 1 missed"; the billed bars are ink; the calendar's week is a chart per day and its booking card is as tall as its words; Oreo's bill is dated the sample day; every kennel and every call opens a filled card; the parent app books only free times and keeps Luna's booking when Pepper is picked.
6. **The scope call in 8.4 (1)** is still the founder's: pay links are in the core's list and also sold as the "Online payments" extra.
