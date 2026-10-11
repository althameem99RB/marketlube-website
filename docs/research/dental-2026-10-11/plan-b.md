# Odanta, Part B: the page, the prices, the supporting content, SEO and measurement

**Part B of the dental clinic software plan** (sections 5, 6, 7 and 10), written 11 Oct 2026, about 03:10 to 04:10 IST, for the founder's brief and addition of 11 Oct 2026 (tracker T22). **Planning only:** nothing in the repo, the live site or any account was changed, nothing was published or deployed.

**Read in full for this part:** `features.md`, `seo.md`, `rules.md`, `brand.md`, `screens.md`, `site.md` (this folder); the six reference images `source-media/dental-refs/ref-1.png` to `ref-6.png` (opened with the Read tool); and, read only, in the repo: `src/content/prices.ts`, `src/lib/offers.ts` (head), `src/content/proposals/types.ts`, the SafarDesk content file, the proposal page's section order (`src/app/proposals/[slug]/page.tsx`, `_components/ProposalSections.tsx`), `docs/SEO-KEYWORDS.md` §0, `docs/SEO-BLOG-PLAN.md` (rules), `docs/launch/rank-tracker.csv`, `docs/TASKS.md` (head, reserved IDs), the IT plan's "won't do" list, `scripts/seo-lint.mjs` (title and description rules), and the two Cowork prompt templates.

**Name:** Odanta (brand.md §0; Amelo is the one-word swap if the founder prefers it). **Font on product surfaces:** Outfit (brand.md §7 and §8.5 over screens.md's Figtree).

**How the numbers were made:** every title, H1 and meta below was measured with `partb-work/measure.py` (output in §5.2 and §7.2; 33 strings, 0 failing); every price with `partb-work/prices.py` (output in §6.1). No new web research in Part B: every outside fact is carried from the sibling stages with their tags and dates ([primary], [secondary], [search only], [site], [ours], (assumption), as in rules.md), and cited as, for example, [rules §2.2].

**Files written by Part B:** this file; `cowork-kp-dental.md` (Keyword Planner, 98 phrases, six locations); `cowork-google-dental.md` (Google read, 25 searches and 5 controls, five places); `partb-work/` (the two scripts, `strings.json`, `counts.txt`).

---

## 0. In one screen

| Item | Part B decision (each default runs unless the founder says otherwise; the Part B decisions list near the end has them) |
|---|---|
| **The page** | `/proposals/dental-clinic-management-software`, an **open proposal** (`kind: "open"`): a system designed in advance for dental clinics, priced from our list, saying near the top that no clinic runs it yet (site.md §1). |
| **Title, H1, meta** | Title "Odanta: Dental Clinic Management Software" (41; 54 with " \| Marketlube"). H1 "Odanta: dental clinic management software, built for your clinic" plus a 146-character subtitle. Meta (158): "Odanta, custom dental clinic management software from INR 1,00,000: calendar, billing, stock, a patient app and AI, by the team behind Xale CRM. See the tour." Fallback title if the Google read shows the custom-build intent wins: "Odanta: Custom Dental Clinic Management Software" (48, absolute). |
| **Brand on the page** | Marketlube frames and sells; Odanta is what the clinic gets. A sticky charcoal product bar (Odanta mark and wordmark, six anchors), a periwinkle cover card with charcoal type, a mint AI block, the light Odanta screens and tour in Outfit. Marketlube's dark page, Poppins copy, buttons, price block and footer stay. Never white text on periwinkle or mint. |
| **The video** | "Take the 68-second tour": Part C's film (§8: 14 scenes, 149 words, Gemini voice Puck, a licensed Mixkit bed, the SafarDesk pipeline); "Sample data" and "AI voice-over" on the player; the receptionist's call shown as a transcript, not a second voice; VideoObject "Odanta product tour: dental clinic management software". |
| **Prices** | **Odanta Core from INR 1,00,000 · AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500**: one clinic and one branch, every core feature of Part A §3.3 (194 of 277), the first 3 months of hosting. Each further branch INR 25,000 · AED, QAR or SAR 1,500 · KWD 120 · OMR or BHD 150. Care with hosting from month 4: INR 2,000 a month · AED, QAR or SAR 500 · KWD 40 · OMR or BHD 50 (in the Gulf once a shared deployment runs in that country; quoted until then). One Gulf value per price, printed in each country's currency, never a live conversion; every Gulf figure within −4.5% and +0.9% of the AED figure's dollar value (script-checked). |
| **Priced add-ons** | Ask Odanta (AI assistant) INR 1,50,000 · AED 8,000; Odanta Voice (AI receptionist, first call flow) INR 2,00,000 · AED 10,000; each further call flow INR 50,000 · AED 2,500 (so all five dental flows from INR 4,00,000); WhatsApp booking assistant INR 50,000 · AED 4,000; voice notes INR 50,000 · AED 2,500; Arabic AED 5,000; insurance e-claims, one platform, AED or SAR 10,000; online payments, one gateway (KNET in Kuwait) INR 25,000 · KWD 120; store apps INR 1,00,000 · AED 5,000. Dinar and rial figures for each in §6.3. **Quoted, as Parts A and C decide:** the country packs (UAE, Dubai's NABIDH, Abu Dhabi's Malaffi with ADHICS, Riayati, Saudi Arabia with ZATCA, Kuwait, Qatar). |
| **Care and usage** | Care with hosting from month 4 (above); with the AI add-ons, the list's software and AI care plan (from INR 10,000 a month, AED 500). Usage always at cost, in the clinic's name: WhatsApp, SMS, email, call minutes, AI model usage, gateway and store fees. |
| **Payment terms** | SafarDesk's, the founder's own: **50% advance to start, 50% on completion and testing approval**, for every build and add-on. |
| **prices.ts** | 3 currencies (KWD, OMR, BHD), 8 new rows (`dental-*`), dinar figures on 5 existing rows, a `dinar` field, a `markets` field (which currencies a row prints in), a `listedOn` field (only `dental-core` and `dental-care` print on `/pricing`), `DINAR_RULE`, `GULF_DINAR_NOTE`, `AT_COST_USAGE`; the price lint learns INR, QAR, SAR, KWD, OMR and BHD (§6.7). |
| **Supporting content** | 10 posts in three waves, each carrying facts only it has: Kerala with Kochi and Calicut (DN1), Dubai and the UAE (DN2), Qatar (DN3), Kuwait (DN4), rules by country with Saudi Arabia, Oman and Bahrain (DN6, as Part C's C11 sets it), custom or a monthly plan (DN7, the founder's "importance of custom dental software"), cost (DN8), features checklist (DN9), WhatsApp reminders (DN10), recalls and follow-up calls with the AI call rules by country (DN11). Five more only on evidence, a Saudi split (DN5) among them. |
| **The founder's places** | Kerala and Kochi in DN1 (Kochi in its title and a section; the sample clinic in our screens is a made-up clinic in Kakkanad), Dubai in DN2, Qatar in DN3, Kuwait in DN4; all seven countries as one row each in the page's "What changes by country" table. No page for the product per place, ever. |
| **Never** | Place-swap product pages (`/dental-clinic-software-kochi` and the like), wording-variant pages, feature sub-pages, a standalone "AI receptionist for dental clinics" post (its content goes into DN11 and IT16), a `/products` twin, "best", "top" or "#1" in titles, any diagnostic claim, any client, figure or certification we don't have. |
| **SEO and measurement** | Keyword Planner run (98 phrases, six locations) and a Google read (25 searches, 5 controls: Kozhikode signed out; Dubai, Doha, Kuwait City and Riyadh through Ad Preview) before titles lock; 22 rank-tracker rows K186 to K207 and a brand row B14; Search Console checks on days 0, 3, 7, 28 and 90 with fixed actions (§10). |
| **Parts A and C** | Prices and the content map are Part B's; product marks are Part A's; the tour and the decision list are Part C's. §6.8 lists every difference and the recommended answer. |

---

## 5. The dedicated page

### 5.1 Where it lives

**`/proposals/dental-clinic-management-software`**, as site.md §1 recommends and seo.md DS1 agrees: an open proposal in the existing proposals section (registry, template, PDF script, tour stage, FilmPlayer, sitemap group, `llms.txt`), not `/products/odanta` (it would present unbuilt software beside Xale and ReelsBuddy, which run and have users) and not a root keyword URL (the root is kept for city and market pages). The slug carries the head phrase, no product name (a rename never needs a redirect) and no place (no client anywhere). It is the second proposal; the `/proposals` hub stays noindex until a third (`PROPOSAL_HUB_MIN = 3`).

**Graduation, unchanged from site.md §1.2:** a case study when a clinic runs it (with consent in the register); its own domain only if it becomes a subscription product (odanta.dental was free on 11 Oct 2026, brand.md §3; never print odanta.com, .in or .app, which others hold).

### 5.2 Title, H1, meta and the other strings (measured)

Rules (`scripts/seo-lint.mjs`, read 11 Oct 2026): the rendered title is at most 60 characters, keeping " | Marketlube" only when it fits; descriptions 140 to 160 on indexable pages; no "best", "top" or "#1" in a title or H1; no em dashes. Measured with `partb-work/measure.py`:

| String | Text | Characters |
|---|---|---|
| Title (default) | Odanta: Dental Clinic Management Software | 41 raw; **54 rendered** with " \| Marketlube" |
| Title (fallback) | Odanta: Custom Dental Clinic Management Software | 48, absolute (61 with the suffix, so the suffix drops) |
| H1, `h1` part | Odanta: dental clinic management software, built for your clinic | 64 |
| H1, `subtitle` part (same element) | Calendar, patients, billing and accounts, stock, a patient app, reminders, and an AI assistant and receptionist, for clinics in India and the Gulf | 146 |
| Meta description | Odanta, custom dental clinic management software from INR 1,00,000: calendar, billing, stock, a patient app and AI, by the team behind Xale CRM. See the tour. | **158** |
| Kicker | Proposal · Custom dental clinic software | 40 |
| VideoObject name (`tour.name`) | Odanta product tour: dental clinic management software | 54 (the `films.ts` title stays Part C's "Odanta product tour") |

- **Why the name leads the title:** the SEO stage's spec (seo.md §6.2) and the brand stage agree that "the title always pairs it with 'Dental Clinic Management Software', because nobody searches the name yet". The head phrase sits whole in the title and the H1; "custom dental clinic software" sits in the kicker and the meta, so the page also answers the custom-build search, whose results are dev agencies (seo.md §3.6), the intent our offer matches.
- **When the fallback title wins (decision rule, after the Google read, §10.2):** if Google's top 10 for "dental clinic management software" from Kozhikode holds 8 or more vendor product pages or lists and "custom dental software" holds 5 or more dev agencies or custom builders, switch to the fallback title before launch (a live title changes only with a logged reason, PRACTICES §10).
- **Meta's three parts:** the keyword and "custom" (intent), INR 1,00,000 (the price, read by the price lint once the lint learns INR, §6.7), "by the team behind Xale CRM" (one proof point, as SafarDesk's meta), "See the tour" (soft call to action).
- **Keywords array** (`keywords[0]` names the VideoObject's subject): "dental clinic management software", "custom dental clinic software", "dental clinic software", "dental practice management software", "ai receptionist for dental clinics" (body only; never in the title or H1, §7.7).
- **Share card (OG image):** a periwinkle tile with the Odanta lockup as SVG (the card renderer's bundled Poppins can't load Outfit) and "A Marketlube proposal" in Poppins, charcoal on periwinkle (6.03:1); title and description as above.

### 5.3 The product's own header and brand

One rule (site.md §2.1): **Marketlube frames and sells; Odanta is what the clinic gets.** Odanta's colours and Outfit appear only on Odanta surfaces, scoped to `[data-product="dental-clinic-management-software"]` or the kit's CSS module, never in the Tailwind theme or `globals.css`.

| Surface | Brand | Spec |
|---|---|---|
| Site header, footer, breadcrumb, WhatsApp pill | Marketlube | unchanged |
| **Product bar** (sticky sub-header, `ProductBar.tsx`, only when the content has `brand`) | Odanta | 52 px (`--localnav-h`), solid charcoal #2A2A2A, hairline below, `sticky top-[var(--chrome-top)]`, z-30, zero in-flow height until it sticks (as `ChapterRail`). Left: the colour mark at 24 px (no tile) and the wordmark in white (14.35:1), then "A Marketlube proposal" in small Poppins. Right, from `lg`: plain anchor links **Tour · Screens · AI · Countries · Price · Questions**, white, the current one periwinkle (6.03:1 on charcoal). Phones: the mark plus a scrolling row of 44 px chips. Hidden in print (`pp-screen-only`). Section `scroll-mt` becomes `calc(var(--nav-h) + var(--localnav-h) + 1rem)` |
| **Cover card** (where SafarDesk has its lime card) | Odanta | solid periwinkle #9BA0FC block, charcoal type (6.03:1), radius 28; the Odanta lockup (mark 48 px, charcoal wordmark) at the top; the tagline "From the first call to the next visit."; four rows: Made for · Prepared by · Date · Prices reviewed |
| Kicker square, module numbers in "What a clinic needs" | Odanta | periwinkle squares in place of lime |
| H1, subtitle, section headings, body copy | Marketlube | Poppins on the dark page, as every proposal |
| "Start this project", "Contact us", the PDF link | Marketlube | the site's lime and ghost pills, never product colours |
| Sample screens panel, device frames, the tour | Odanta | the light Odanta UI (slate-50 ground, white cards, charcoal rail, pill tabs, bento cards) in Outfit, inside SafarDesk's frames; the address pill reads "Odanta, {screen title}" |
| The AI block (§5.5.6) | Odanta | a solid mint #A1E79F header block with charcoal type (9.87:1) for Odanta Voice, a periwinkle one for Ask Odanta, white cards for Automations and Today's follow-ups |
| At a glance, price, customise, other software, next steps | Marketlube | cream, sun and cyan blocks as SafarDesk's: Marketlube sells the build and the care |
| Timeline bars | Marketlube | lime (delivery is our promise) |
| Hub card on `/proposals`, share card | Odanta | periwinkle tile with the wordmark; SafarDesk keeps lime and cyan |
| PDF cover | both | Marketlube's logo at the top, as now, then the periwinkle cover card |
| Tour title and end cards | both | title card: the lockup on charcoal (white wordmark) with a 96 px mark; end card: Marketlube's navy with "Built by Marketlube", spoken in Puck's voice as SafarDesk's |

**Type and loading.** Outfit (Google Fonts, SIL OFL; tabular figures measured, brand.md §7.2) loads with `next/font/google` inside the dental kit only; Readex Pro and Noto Sans Malayalam only on screens that show Arabic or Malayalam. `kits.tsx` loads each kit with `next/dynamic`, so neither Outfit nor the dental kit's CSS or JavaScript reaches the SafarDesk page (measure each proposal's transfer before and after; site.md §2.3). **Logo:** `brand-logo/odanta-mark.svg` and the lockups, as an inline React component in the kit (so it can recolour) and files in `public/proposals/dental-clinic-management-software/`. **Pictures:** no photographs of people anywhere (initials avatars, the drawn tooth chart as the hero visual); no gradients, glass or glows on Marketlube's frame or in the product (brand.md §8.3). **Never in the product UI:** ref-2's "AI Diagnosis", "Red Flag Detected" and confidence bars.

### 5.4 Section order

SafarDesk's order (header, tour, at a glance, in short, needs, roles, screens, a day, tech, customise and other software, work, timeline, price, extras, included, terms, questions, next steps, related) with four additions: the AI block, the coverage table, the country table and the product bar. Anchor ids in **bold** are the product bar's.

| # | id | H2 (as printed) | Brand | Notes |
|---|---|---|---|---|
| 0 | (header) | H1 and subtitle | Marketlube type, Odanta cover card | honesty line, cover card, two CTAs, PDF link |
| 1 | **tour** | Take the 68-second tour | Odanta (film) | FilmPlayer, §5.5.2 |
| 2 | at-a-glance | At a glance | Marketlube | 6 tiles |
| 3 | summary | In short | Marketlube | 4 paragraphs |
| 4 | needs | What a clinic needs, and what Odanta does | Marketlube, periwinkle numbers | 11 needs in the founder's words (open-proposal wording) |
| 5 | **ai** | The AI front desk: Ask Odanta, Odanta Voice and Automations | Odanta | new `AiSection` |
| 6 | roles | Who logs in, and what they see | Marketlube | 7 roles and the AI receptionist's limited role |
| 7 | **screens** | Sample screens | Odanta | 10 interactive screens |
| 8 | a-day | A day with Odanta | Marketlube | a sample day at the made-up clinic |
| 9 | coverage | Every area of a dental clinic | Marketlube | new: the coverage table (core, add-on, later: Part A's marks) |
| 10 | **countries** | What changes by country | Marketlube | new `MarketsSection`: one table, seven rows, each linking its post |
| 11 | tech | How it is built | Marketlube | 6 cards |
| 12 | customise / other-software | Anything and everything can be customised · We can build other software too | Marketlube | as SafarDesk |
| 13 | work | Work we have done | Marketlube | Xale CRM, ReelsBuddy's ERP, ZAJEL |
| 14 | timeline | Timeline | Marketlube, lime | Core's weeks; add-ons' timelines |
| 15 | **price** | Price | Marketlube | the "From" block, seven currencies, §6 |
| 16 | extras | Optional extras, priced | Marketlube | the add-ons table |
| 17 | included | What is included | Marketlube | included and not included |
| 18 | terms | Terms | Marketlube | payment terms and the rest |
| 19 | **questions** | Questions clinics ask | Marketlube | 15 questions, no FAQ markup |
| 20 | next-steps | Next steps | Marketlube | 4 steps and the CTAs |
| 21 | related | Related pages | Marketlube | screen only |

### 5.5 Copy outlines, section by section

Copy rules for every line: very plain English for a clinic owner reading on a phone; no em dashes; units written out ("4 to 6 weeks"); prices in the proposals' house style ("INR 1,00,000", "AED 5,000", "KWD 400"); "Sample data" on every screen; no "used by", "trusted by", "clinics love", "detects", "diagnoses", "cures", "guarantee"; "growth partner", never "studio".

#### 5.5.1 Header and cover card

- **Kicker:** "Proposal · Custom dental clinic software".
- **H1:** "Odanta: dental clinic management software, built for your clinic" / subtitle "Calendar, patients, billing and accounts, stock, a patient app, reminders, and an AI assistant and receptionist, for clinics in India and the Gulf".
- **First line under the H1 (server-rendered, required by the honesty test):** "No clinic runs Odanta yet. This is the system we would build for yours: the design, the scope and the price are ready."
- **Cover card rows:** Made for: "Dental clinics in India and the Gulf, one branch or several" · Prepared by: "Althameem Ali, co-founder, Marketlube" · Date: the publish day ("11 October 2026" if it ships today) · Prices reviewed: "9 January 2027" (from `REVIEW_ON`; open proposals print "Prices reviewed", never "Valid until").
- **Name story (one line in the cover card or under it):** "Odanta joins two old words for tooth: *odont*, from Greek, and *danta*, from Sanskrit, which Malayalam still uses in ദന്തചികിത്സ, dental treatment." (brand.md §4; the Malayalam word checked by the team before printing.)
- **Buttons:** "Start this project" and "Contact us" (§5.6); a text link "Download the proposal (PDF)".

#### 5.5.2 The tour (the video block)

- **H2:** "Take the 68-second tour" (the template's `Take the ${seconds}-second tour`; Part C §8 sets the film at about 68 s, 67.87 s on its draft grid; the recorded file fixes the number).
- **Player:** the site's FilmPlayer: muted when it scrolls into view, sound one press away, captions on by default (WebVTT), "Watch full screen"; two badges on the frame: **"Sample data"** and **"AI voice-over"**.
- **Caption (printed under the player):** "A short narrated tour of Odanta's sample screens: the dashboard and today's follow-ups, a call the AI receptionist answers, the calendar, a patient's chart and bill, the accounts, the stock, the automations, the AI assistant and the patient app, all with made-up data. The voice-over is AI-made, and the receptionist's call is shown as a transcript."
- **The film is Part C's (§8):** 14 scenes, 16 lines, 149 words, on the made-up "Sample Dental Clinic" in Kakkanad; Gemini TTS, voice Puck (Marketlube's voice on the brand film and SafarDesk's tour); the Mixkit "Razor Edge" bed at 122 BPM; frames at 60 fps in 1920 by 1080 plus a 720p copy; every zoom keyed to a word; Odanta Voice gets 9.4 s and Ask Odanta 7.4 s, each opening on a solid mint or periwinkle wipe; the end card says "Built by Marketlube".
- **Rules in the film:** the AI receptionist's call is a typed transcript labelled "Sample call", never a second voice (Part C's C20); no price on any frame (one film for every country); no medical claims; "Sample data" in every product frame.
- **Files:** `public/proposals/dental-clinic-management-software-tour-16x9.mp4` (1080p, about 25 to 30 MB, assumption from SafarDesk's 24.4 MB for 58 s), `-tour-16x9-720.mp4` (about 12 to 14 MB), `-tour-16x9.jpg` (poster: the dashboard at about 7 s, not a logo), `-tour.en.vtt` (captions from the script).
- **`films.ts`:** `odantaTour` as Part C §8.10 sets it (title "Odanta product tour", 68 seconds, `wide`, `wideLite`, `captions`). The proposal's `tour.name`, which names the VideoObject and the video sitemap entry, adds the search phrase: "Odanta product tour: dental clinic management software" (54 characters).

#### 5.5.3 At a glance (6 tiles)

| Label | Value |
|---|---|
| Made for | Dental clinics, one branch or several, in India and the Gulf |
| Price | From INR 1,00,000 · AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500 |
| Go-live | Within 6 weeks; a first working draft in about 7 to 10 days |
| Care and hosting | From INR 2,000 a month, from month 4 |
| AI | Assistant from INR 1,50,000 · receptionist from INR 2,00,000 |
| Status | A ready design and scope. No clinic runs it yet |

(Every figure from `prices.ts` through the template, never typed text; the timeline is Part C's to confirm.)

#### 5.5.4 In short (four paragraphs)

1. **What it is.** "Odanta is a dental clinic system we build for your clinic from a ready design: the calendar, patients, the dental chart, billing and accounts, stock, a patient app, reminders and one list of follow-ups. An AI assistant and an AI receptionist can be added. No clinic runs it yet: the design, the screens and the price are ready, and we build it around how your clinic works."
2. **Price and time.** "Odanta Core starts at INR 1,00,000 in India, with the first 3 months of hosting; in the Gulf, AED, QAR or SAR 5,000, KWD 400, or OMR or BHD 500. It goes live within 6 weeks, with a first working draft in about 7 to 10 days. From month 4, care with hosting starts at INR 2,000 a month. You pay half to start and half after your team has tested it."
3. **Who builds it.** "The team behind Marketlube built Xale CRM. Xale AI, the assistant inside Xale CRM, answers by chat or on a live voice call, as xale.in describes it, and Xale's telecaller is an AI voice agent built into Xale CRM that runs the call in Malayalam or English, as xale.in describes it. We also built the ERP that runs ReelsBuddy, a Marketlube company. You can read about both below." (AG-P1 and AG-P14 in their approved words.)
4. **Where.** "We are in Calicut, Kerala. Clinics in Kochi and across Kerala can meet us in person. Gulf clinics work with us remotely, in their own hours, with patient data hosted in their own country where the law asks."

#### 5.5.5 What a clinic needs, and what Odanta does (11 needs)

Open-proposal labels: "A clinic needs" (never "You asked for"), the lead without "in your words": "Each need a clinic told us about, and the part of Odanta that does it." Needs 1 to 9 are in Odanta Core; 10 and 11 are add-ons, tagged "Add-on" in the card.

| # | A clinic needs (the founder's words, lightly edited) | Odanta's part | You get (3 to 6 lines each) |
|---|---|---|---|
| 1 | Today's visits and appointments, in a calendar view | Calendar and front desk | The day by chair or by dentist, the week and the month · Colours by visit type, with the type in words · Drag a visit to move it; clashes are blocked · Walk-ins with token numbers and a live queue · Tomorrow's visits not yet confirmed, in one list · Visiting dentists on their own days |
| 2 | Adding patients, and the whole patient record | Patients | A new patient in seconds: name, phone, age · A file number per patient, by branch · Medical history and alert chips on every screen · Families on one phone number · Documents, X-rays and photos by visit · Each patient's consent per channel, with its date |
| 3 | The dental work itself | Chart, plans and prescriptions | A tooth chart in FDI numbers (Universal or Palmer as a view), tooth by tooth and surface by surface · Treatment plans in steps, with an estimate the patient accepts · Prescriptions on your letterhead, with each dentist's registration number · Lab orders with due dates |
| 4 | A patient login to see prescriptions, visits and bills | Patient app | Login with a phone number and a one-time code · One login for the family · Visits and what was done · Prescriptions as PDFs · Bills, receipts and the balance · Book or move a visit; installs from the browser |
| 5 | Part payment collections and advances | Billing | Bills from completed work and medicines · Part payments by cash, card, UPI or bank transfer · Advances held, then used on later bills · Receipts on WhatsApp · The day's cash count |
| 6 | Revenue, expenses and what is still to be received | Accounts | Billed and collected, by day, dentist and procedure · Expenses with a photo of each bill · Still to receive: bills raised minus payments received, by how late · Advances held · Profit and loss by month · Each visiting dentist's share |
| 7 | Reminders on WhatsApp, SMS and email, and next-visit automations | Automations | Every reminder is a rule you can read: when, who, which channel, and a log of what ran · 27 starter rules, from confirmations to recalls · Next sitting and next visit date followed up until booked · Consent and quiet hours on every rule |
| 8 | Stock for medicines and materials | Stock | Batches and expiry dates; the first to expire is used first · Low-stock alerts and purchase orders · Medicines given to patients, taken off stock and billed |
| 9 | Follow-ups in one place | Today's follow-ups | One list on the dashboard: visits to confirm, recalls due, unpaid balances, calls to make or returned · A status on each, and one tap to call, message, book or send a payment link |
| 10 | An AI screen to ask anything (add-on) | Ask Odanta | Questions in plain words, answered from your own records · What it looked up, shown under every answer · Books, moves or messages only after you confirm · English or Malayalam, typed or spoken |
| 11 | A voice AI receptionist for calls in and out (add-on) | Odanta Voice | Answers calls: books, moves and confirms visits · Calls your patients about their own visits, next sittings, recalls and balances · Says it is an AI and that the call is recorded · Hands the call to your team when asked or unsure |

#### 5.5.6 The AI front desk (`id="ai"`, new `AiSection`)

- **H2:** "The AI front desk: Ask Odanta, Odanta Voice and Automations".
- **Lead:** "Four parts that work together. Each one works from your clinic's own records, says when it is an AI, and leaves every decision about care to your dentists."
- **Four blocks** (content `ai.blocks`: name, does, never, price):

| Block | Does | Never | Price |
|---|---|---|---|
| **Ask Odanta** (periwinkle header) | Answers in plain words from your records: "Which payments are pending?", "Who missed their cleaning recall?", "What did we prescribe Athira last time?" · Shows what it looked up and the filters it used, so a number can be checked · Books, moves, reminds or asks the receptionist to call, only after you press Confirm · Follows each login's permissions (a front-desk login cannot ask for profit) · English or Malayalam, typed or spoken · Every question and action logged for the owner | Gives medical advice, diagnoses, reads X-rays, suggests treatment or medicines · Acts without a Confirm · Guesses when the records can't answer | Add-on, from INR 1,50,000 (§6.3) |
| **Odanta Voice** (mint header) | Answers calls when you choose (all, after hours, when lines are busy): books, moves and confirms visits, answers timings, address and fees from your price list, takes messages · Calls your own patients about their own visits, next sittings, recalls they agreed to and balances, inside the hours you set · Opens every call with your clinic's name, says it is the clinic's AI assistant and that the call is recorded · Hands over to your team when the caller asks, when it is unsure, or when a caller mentions pain, swelling, bleeding or an injury · Writes a summary, the outcome and the next step on the patient's record | Pretends to be a person · Gives medical advice · Calls anyone who said no or opted out · Makes offer or marketing calls (off by default) · Dials lists in bulk | Add-on, from INR 2,00,000 for the first call flow; each further flow from INR 50,000 |
| **Automations** (`/automations`, white) | Every reminder and follow-up is a rule: When (the trigger) · If (the conditions) · Do (WhatsApp, SMS, email or an AI call) · At (the timing), with quiet hours, limits and consent checks on every rule · A run log in plain words ("Called Kiran Das about the 10:30 filling he missed. No answer after two tries.") · 27 starter rules, each one off or on | Messages a patient who hasn't agreed to that channel · Sends offers without the separate "offers and news" consent | In Odanta Core (WhatsApp, SMS, email); AI call steps need Odanta Voice |
| **Today's follow-ups** (white) | One list on the dashboard: visits to confirm, recalls due, unpaid balances, calls to make or returned, aftercare check-ins · A status on each row, and one tap: Call, Let AI call, WhatsApp, Book, Pay link, Done | Shows a completion rate as a result | In Odanta Core |

- **Rules note (content `ai.rulesNote`, linking DN11):** "Reminder and follow-up calls follow each country's rules. In India, your clinic declares automated calling to its telecom provider before the receptionist makes calls (TRAI's rules of 18 September 2026, from mid-November 2026 at the earliest). In the UAE, patient data and call recordings stay in the UAE, so the receptionist goes live there only on a voice service hosted in the UAE. Elsewhere in the Gulf, AI calls stay off until your telecom provider and adviser confirm the rules; WhatsApp, SMS and email reminders can run from day one." [rules §1.6, §2.2, §8; facts-AI §1.3]
- **Proof line (content, consent-checked, approved words only):** "Built by the team behind Xale CRM. Xale AI, the assistant inside Xale CRM, answers by chat or on a live voice call, as xale.in describes it. Xale's telecaller is an AI voice agent built into Xale CRM that runs the call in Malayalam or English, as xale.in describes it." [features §6.7 AG-P1, AG-P14] Then, only once the CONSENT-REGISTER row names this page: "We have an AI receptionist in place for Skymark Education (reported by our team)." (AG-P25, word for word; never "built for", never how it works; brand.md §4's "built for Skymark" wording must not reach the page). Until then: "See our AI work" linking `/services/ai-automation#ai-agents` (or the page top if that anchor isn't live).
- **The one honest gap, said on the page:** Xale's telecaller is a call a person starts on one student; Odanta Voice's outgoing calls are started by your rules. So the page describes them only as "calls to your own patients about their own visits, bills and follow-ups, inside the hours you set", never with volumes or results (features §6.7, Q4).

#### 5.5.7 Who logs in, and what they see

| Role | Logs in to | Sees and does |
|---|---|---|
| Owner | staff app | everything: money, reports, automations, the AI log |
| Dentist | staff app | their day, chart, notes, plans, prescriptions, images, lab work, their share |
| Visiting dentist | staff app | only their days and their patients; their share |
| Front desk | staff app | calendar, patients, follow-ups, messages, billing and collections; no profit and loss |
| Accounts | staff app | billing, still to receive, expenses, cash and bank, dentists' shares, tax summaries |
| Assistant | staff app | stock, sterilisation, lab status, check-in |
| Patient or parent | patient app | their family's visits, prescriptions, bills, appointments and documents |
| Odanta Voice (add-on) | a limited system role | free slots, booking and confirming, balances after an identity check, messages, follow-ups; never clinical notes |

#### 5.5.8 Sample screens (`id="screens"`)

The 10 interactive screens of screens.md §8 (role chips Owner · Front desk · Dentist · Accounts and stock · Patient or family; Previous and Next; canned interactions; no network; no `tel:`, `mailto:` or `wa.me` links in the mock):

| # | Screen | Caption (each caption block starts "Sample screen with made-up data") |
|---|---|---|
| 1 | Clinic dashboard | Today at a glance: every chair, every visit, the day's collections, money still owed, alerts, and one list of follow-ups to act on. |
| 2 | Ask Odanta · Add-on | Ask in plain words and get answers from your own records, with what it looked up. It books, moves or reminds only after you confirm. |
| 3 | Calendar | The day by chair or by dentist, the week and the month, coloured by visit type. Drag a visit to move it. |
| 4 | AI receptionist · Add-on | It answers and makes calls: books, confirms and moves visits, follows up on recalls and balances. It says it is an AI and hands over to your team. |
| 5 | Automations | Every reminder and follow-up is a rule: when it runs, who it reaches by WhatsApp, SMS, email or an AI call, and a log of what happened. AI call steps need Odanta Voice. |
| 6 | Patients | Each patient's alerts, family, documents, visits and bills, next to a list you can search by name, phone or file number. |
| 7 | Chart and treatment plan | Chart every tooth and surface, plan the treatment in steps, and send the estimate to the patient. |
| 8 | Bills and accounts | Bills with advances and part payments, money owed by age, expenses, profit, and each visiting dentist's share. |
| 9 | Stock | Medicines and materials with batches and expiry dates, low-stock alerts and purchase orders. |
| 10 | Patient app (phone) | Patients log in with their phone number to see visits, prescriptions, bills and documents, and to book a visit. |

A line above the viewer: "The screens show Odanta's core build with the AI add-ons, on a made-up clinic in Kakkanad, Kochi, in rupees. Screens 2 and 4 are add-ons." Alt text on every screen image names the screen and says sample data ("Sample screen: today's appointments by chair (sample data)"). The print copy is `DentalScreensPrint`, two screens to an A4 page.

#### 5.5.9 A day with Odanta (a sample day)

Heading note: "An example day at the made-up clinic in our screens, with the AI add-ons switched on." From screens.md §4:

| Time | What happens |
|---|---|
| 8:45 am | The owner opens the dashboard: 34 visits today, 43 follow-ups, 3 batches expiring within 30 days |
| 9:00 am | Tomorrow's 28 visits get a WhatsApp asking to confirm; 19 have confirmed by 11:40 |
| 9:20 am | Odanta Voice returns a missed call and books a check-up for Wednesday |
| 10:00 am | It calls a patient after her Saturday extraction: no pain, no bleeding, marked fine |
| 10:12 am | A caller with wisdom tooth pain asks for help: the call goes straight to the front desk, with the AI's summary |
| 11:38 am | A new caller books a cleaning for 4:30 pm by phone; the visit appears in Chair 3 with an "AI" tag |
| 1:00 pm | The receptionist calls the patient whose 5:00 pm root canal isn't confirmed yet |
| 3:00 pm | A balance of INR 1,200, 15 days old: a payment link went on WhatsApp; now a call |
| 7:00 pm | The front desk closes the day: cash counted, collections by UPI, cash and card |
| 9:00 pm | The owner gets the day's summary on WhatsApp: collected, still to receive, tomorrow's list |

#### 5.5.10 Every area of a dental clinic (the coverage table, `id="coverage"`)

The founder's "make sure all areas of dental software is covered": one table of 26 areas built from features.md's 31 modules, with **Part A's marks** (§3.3: 194 core, 33 add-on, 48 later, 2 rules; feature IDs in brackets for the build). Lead: "What Odanta covers, and what the core build includes." Part B only prices the add-ons (§6.3).

| Area | In the core build | Add-on (priced in §6.3, or quoted) | Later, or never |
|---|---|---|---|
| Dashboard | visits by chair and status, money cards, today's follow-ups, alerts, a home screen per role, the owner's evening summary on WhatsApp (DB-01 to 07, 10) | the Odanta Voice card; the branch switch (branches) | |
| Calendar and front desk | day, week and month; chairs and dentists; visiting days; drag to move; walk-ins and tokens; confirmations; waitlist and freed slots; unbooked treatment; every sitting booked at once; recalls; repeat visits; booking requests from the app and a booking link (FD-01 to 19) | booking by WhatsApp (WhatsApp booking assistant) | rooms and machines as resources; video consultations |
| Patients | fast add, file numbers, history, alerts, families, documents, photos, consents signed on a tablet, merge, tags, children with guardians, before-visit forms, import (PT-01 to 13, 15 to 20) | Gulf insurance details (e-claims) | referral letters |
| Chart and gums | FDI, Universal or Palmer; surfaces; layers with a date slider; tooth history; the six-point gum chart and screening scores (CH-01 to 06; PE-01, 03) | | voice charting; two gum exams side by side; voice gum charting |
| Notes | templates, signing, dated additions (NT-01, 02, 04) | voice-to-note drafts (voice notes); diagnosis and procedure codes (e-claims) | vitals; a form builder |
| Plans and procedures | phases and sittings, options side by side, estimates accepted by a one-time code, advances and a plan ledger, progress, acceptance; the procedure list with fees, time, materials and each dentist's share (TP-01 to 07; PC-01 to 03) | Gulf pre-approval (e-claims) | warranty periods |
| Prescriptions | medicines, dose patterns, ready sets, the recorded-allergy match, two-language instructions, dispensing from stock, the letterhead PDF with the registration number (RX-01 to 06) | | national e-prescription links |
| X-rays and images | files by tooth and visit, a viewer (IM-01, 02) | | 3D CBCT viewing, sensor bridges, sharing by link; **never AI reading** (rule) |
| Lab work | orders, status, lab bills and margins, "work is back" messages (LB-01 to 03, 05) | | the lab updates by link |
| Braces and aligners | the braces fee as a payment plan, braces run as a treatment plan (OR-03) | | braces cases, aligner tracking, progress photos |
| Implants | records by brand and lot, lot search, stages, stock by lot (IP-01 to 04) | | |
| Sterilisation | the steriliser log per cycle, weekly spore tests (SZ-01, 02) | | batch labels to patients, checklists, waste and equipment logs, vaccination records |
| Billing | bills, part payments, advances, still to receive by age, payment plans, receipts, refunds, tax per country, day close, write-offs, statements, a UPI QR on every bill (BL-01 to 08, 10 to 12, 16 to 18) | pay links and gateways (online payments); Gulf claims (e-claims) | memberships; company billing |
| Accounts | revenue, expenses, still to receive, cash and bank, profit and loss, bills to pay, visiting dentists' shares, tax summaries, day lock (AC-01 to 08, 10, 11) | | Tally export; targets |
| Stock | batches and expiry, low stock, purchase orders, kits per procedure, medicines sold with tax, implant stock, stock value (IN-01 to 07, 10 to 12) | stock per branch (branches) | barcode scanning |
| Messages | WhatsApp on the official API, SMS with DLT, email, templates in English and Malayalam, opt-outs (CM-01 to 03, 05, 06) | click to call and call recordings (with Odanta Voice) | one shared inbox; broadcasts; internal notes |
| Automations and follow-ups | rules, run log, 27 starter rules, test mode, an approval step, escalation; the follow-up queue, the widget, one-tap actions, the team view (AU-01 to 07; FU-01 to 06) | rules drafted from a sentence (Ask Odanta); AI call steps (Odanta Voice) | |
| AI | smart recall lists (AI-05) | Ask Odanta; Odanta Voice; the WhatsApp booking assistant; voice notes; the owner's briefing; the AI log | reply drafts and translation; reading bills and cards; review replies; **never diagnosis** (rule) |
| Patient app | code login, family switch, appointments, visits, prescriptions, bills, estimates, forms, documents, care instructions, English and Malayalam, installs from the browser (PP-01 to 09, 11 to 13) | store apps; Arabic | the aligner tray tracker |
| Online booking | a booking page, real free times, a code check for new patients (OB-01 to 03) | booking by WhatsApp; deposits (online payments) | |
| Branches | one branch, any number of chairs and dentists | each further branch (MB-01 to 04) | stock transfers |
| Staff | records and licences, the roster, licence reminders (HR-01, 03, 05) | | attendance, payroll (never claimed as past work), tasks, training |
| Reports | all 13: daily, revenue, chair use, no-shows, recalls, acceptance, still to receive, sources, age groups, stock losses, lab turnaround, automations, exports (RP-01 to 13) | | |
| Marketing | enquiries with their source, a feedback request to every patient, birthday wishes (off by default), win-back to opted-in patients (MK-01, 03, 05, 06) | | campaigns, referrals, link tracking |
| Security and settings | roles, audit trail, two-step login, encryption and daily backups of data and files, consent records, export, hosting in the right country, retention rules, phone numbers hidden by role; clinic profile, fees, taxes, templates, hours, number series (SE-01 to 07, 09, 10; SG-01 to 05) | the AI log (with any AI add-on); Arabic staff screens (Arabic) | break-the-glass access |
| Country packs and running it | India: GST lines, UPI, DLT SMS, WhatsApp (CP-01); the web and phone app, hosting by country, migration from Excel or the old software, uptime checks, daily backups (DH-01 to 03, 05, 06) | **quoted:** the UAE, Dubai (NABIDH), Abu Dhabi (Malaffi with ADHICS), northern emirates (Riayati), Saudi Arabia (ZATCA, citizen VAT, Saudi hosting), Kuwait (Arabic bills; KNET is the online payments add-on) and Qatar packs; **priced:** Gulf claims (e-claims) | ABDM in India; device bridges; accounting exports; an API; offline mode |

#### 5.5.11 What changes by country (`id="countries"`, new `MarketsSection`)

One H2, one table, no per-country H2s or H3s, no "dental software in <country>" headings (site.md §4.5). Cells that rest on [search only] sources (the Saudi citizen VAT rule; Kuwait's Arabic invoices) are re-read at source before the page ships, or dropped from the table. A line above it: "We are in Calicut, Kerala. Gulf clinics work with us remotely, in their hours. Not legal or tax advice: your adviser and accountant confirm these before go-live." Each row links its post (DN1 to DN4, and DN6 for Saudi Arabia, Oman and Bahrain). Facts and tags from rules.md §0 and §11.

| Country (currency) | On a bill | Records and connections | Where the data lives | AI calls at launch | More |
|---|---|---|---|---|---|
| India (INR, 2 decimals) | Treatment is GST-exempt; cosmetic lines as your accountant sets them; our fee carries 18% GST | Records kept at least 3 years, copies within 72 hours; Kerala: the fee list in Malayalam and English | Mumbai | Incoming at launch; outgoing once you have declared automated calling to your telecom provider (TRAI's rule, from mid-November 2026 at the earliest) | DN1 |
| UAE (AED) | 0% for treatment, 5% for cosmetic work | Dubai: NABIDH; Abu Dhabi: Malaffi; northern emirates: Riayati (in the UAE packs, quoted); records kept 25 years; Emirates ID in every file | Inside the UAE, with backups and call recordings | Only on a voice service hosted in the UAE | DN2 |
| Saudi Arabia (SAR) | 15%, or 0% for Saudi citizens with the National ID on file; Fatoora by 1 February 2027 for Wave 25 | NPHIES claims (an extra) | Dammam or Riyadh | Off until checked | DN6 |
| Qatar (QAR) | No VAT | A permit before processing health data | Doha | Off until checked | DN3 |
| Kuwait (KWD, 3 decimals) | No VAT; KNET for online payments | Written consent before sharing patient information | A Kuwaiti data centre, or the nearest region with your agreement | Off until checked | DN4 |
| Oman (OMR, 3 decimals) | Healthcare exempt | A permit before processing health data | The nearest region, with your agreement | Off until checked | DN6 |
| Bahrain (BHD, 3 decimals) | 0% for treatment, 10% for whitening | Transfers abroad need approval or the patient's consent | Not AWS Bahrain; agreed with you | Off until checked | DN6 |

#### 5.5.12 How it is built (6 cards)

1. **A phone app, no app store needed.** "Odanta installs from the browser. On Android, open the link in Chrome, tap the menu, then Install. On iPhone, open it in Safari, tap Share, then Add to Home Screen." (SafarDesk's words, adapted.)
2. **A desktop web app for the front desk and the chair.** "The front desk works in any browser; dentists chart on a desktop or a tablet at the chair. One system, one set of data."
3. **Hosted in your country where the law asks.** "India: Mumbai. The UAE: inside the UAE, with backups and call recordings there too, because UAE law does not allow health data from care given in the UAE to be stored or processed abroad except in a few narrow cases. Saudi Arabia: Dammam or Riyadh. Qatar: Doha. Kuwait, Oman and Bahrain: the nearest region with your agreement, or a local data centre." [rules §9, §12] Never "hosted in Mumbai" for a Gulf clinic.
4. **Daily backups of your data and your files.** "Your records and the files you upload (X-rays, PDFs) are backed up every day, and we test a restore." (Files need their own backup job: rules §9.)
5. **Safe logins and a full record of changes.** "Two-step login, a login for each person, roles that decide what each person sees, and a record of who opened or changed what. A change to a clinical note keeps the original and asks for a reason."
6. **Your data is always yours.** "Export your data to Excel at any time. The source code is handed over on request after the final payment."

#### 5.5.13 Anything and everything can be customised

- **Title:** "Anything and everything can be customised" (SafarDesk's).
- **Body:** "Every part of Odanta can be changed to fit the way your clinic works. Tell us how you work today, and we build Odanta around it."
- **Points:** Screens and fields: add, remove or rename any of them · Your price list, tax settings and bill numbers · The reminder rules and message templates · Roles: who sees what, and who can change it · Reports with the numbers you need · Your clinic's name and logo on the patient app, messages and calls; Odanta stays a small "Runs on Odanta" line in the staff app, which you can remove (brand.md §4) · Arabic screens and documents as an extra; the patient app and messages already come in English and Malayalam.

#### 5.5.14 We can build other software too

- **Body:** "Based on your needs, we can build other software for your clinic or group: a website with online booking, a CRM for enquiries, an app, HR and payroll, or an ERP for a hospital group."
- **Links:** Custom software (`/services/custom-software-development`) · CRM development · ERP development · App development · AI automation · and "SafarDesk, our proposal for a school transport company in Kuwait" (`/proposals/school-transport-management-system-kuwait`).

#### 5.5.15 Work we have done (our proof)

Labels and words only as marketlube.in already publishes them (SafarDesk's `work` cards are the model):

| Card | Label | What (copy) | Image | Link |
|---|---|---|---|---|
| **Xale CRM** | Built by the team behind Marketlube | SafarDesk's Xale card, plus the AI lines: "Xale AI, the assistant inside Xale CRM, answers by chat or on a live voice call, as xale.in describes it. Each answer shows what it looked up and the filters it used, so a number can be checked. Xale's telecaller is an AI voice agent built into Xale CRM that runs the call in Malayalam or English, as xale.in describes it. Someone on the team opens it on one student and hands the phone over. In xale.in's words, 'It is a call with that person, not a list being dialled.' Xale's customers use Xale AI every day, by text or by voice (reported by our team)." (AG-P1, P6, P14, P15, P20) | `xale-home-hero-desktop.webp`, as SafarDesk | `/case-studies/xale` |
| **ReelsBuddy's ERP** | ReelsBuddy, a Marketlube company | SafarDesk's ReelsBuddy card, word for word (leads and sales, a production board, accounts, HR and hiring, reports; one web app made for phones) | none (the private app is described, never shown) | `/case-studies/reelsbuddy` |
| **ZAJEL** (default on: Gulf work) | A customs portal, an app and a new website for a Dubai courier | SafarDesk's ZAJEL card, word for word | the portal sign-in, as SafarDesk | `/case-studies/zajel` |

Never on this page: Brightbite Dental (a concept project, `src/content/projects/concepts-a.ts`, seo.md DS9); "AI agents for clinics" or any Gulf AI build as past work (AG-X11, X19); Arabic, Hindi or Tamil voice agents as built (AG-X9); any count, percentage or "answers every call" (AG-X16).

#### 5.5.16 Timeline (Core; Part C confirms the weeks)

| When | What |
|---|---|
| Within 7 to 10 days | The first draft, on your price list, chairs and dentists, for you to try |
| Weeks 2 to 4 | Odanta Core in full: the phone app, the desktop web app, every role; your WhatsApp and SMS templates sent for approval (Meta, and DLT in India) |
| Week 5 | Testing with your team; your patients, appointments and balances imported |
| By week 6 | Go-live, and a walkthrough, role by role |
| Then | Add-ons on their own timelines: Ask Odanta 4 to 6 weeks; Odanta Voice 4 to 6 weeks, then a 30-day pilot; Arabic 3 to 4 weeks; NABIDH, Malaffi, NPHIES and e-invoicing on the authority's onboarding timeline |

#### 5.5.17 Price (`id="price"`; the numbers and rules in §6)

The block says **"From"**, never "Total" (open proposal). In order: (1) the seven-market table for Core, each further branch and care (§6.2), and the add-on ladder line; on phones a pill switch shows one market at a time (India first; no location detection, and never "the price depends on your country"); (2) one line on what Core includes, linking the coverage table; (3) `GULF_DINAR_NOTE`; (4) `TAX_LINE` and `AED_VAT_NOTE`; (5) `AT_COST_USAGE`; (6) "Payment: 50% advance to start, and 50% on completion and testing approval."; (7) "Prices reviewed on 9 January 2027." All figures render from `prices.ts` by id; nothing typed.

#### 5.5.18 Optional extras, priced

The add-ons table of §6.3, each with its scope line, its "from" price in the markets it applies to, and one note (proof or rule), for example "Odanta Voice: in the Gulf, AI calls start only after your telecom provider and adviser confirm; in the UAE, only on a voice service hosted in the UAE."

#### 5.5.19 What is included

- **Included in Odanta Core:** the phone app and the desktop web app · every Core area in the coverage table, for one branch, any number of chairs and dentists · logins for every role, and the patient app · your price list, chairs, dentists, roles and message templates set up · patients, appointments and balances imported from Excel · WhatsApp, SMS and email connected to your clinic's own accounts · the 27 starter rules, switched on with you · hosting for the first 3 months · daily backups of your data and files · testing with your team, and a walkthrough.
- **Not included:** care with hosting from month 4 (from INR 2,000 a month) · usage, billed at cost in your clinic's name: WhatsApp, SMS and email fees, call minutes, AI model usage, payment gateway fees · a new domain, if you want one (about INR 1,000 to 2,000 a year for a .com, SafarDesk's figure) · the AI parts and the extras, each priced above, and the country packs, quoted · new features and changes after approval, quoted before we start.

#### 5.5.20 Terms

1. Payment: 50% advance to start, and 50% on completion and testing approval (each build and each add-on).
2. Prices reviewed on 9 January 2027. Your written quote fixes your price.
3. Changes asked for after approval are quoted separately.
4. Your data is always yours. The source code is handed over on request after the final payment.
5. From month 4, care covers hosting, daily backups, security updates and fixes. New features are quoted separately.
6. Usage is billed at cost, in your clinic's name.
7. AI calls go live country by country: in India once your telecom provider has your declaration of automated calls; in the UAE only on a voice service hosted in the UAE; elsewhere in the Gulf once your telecom provider and adviser confirm.
8. Your accountant confirms the tax settings, and your adviser the consent wording and record periods, before go-live. Nothing on this page is legal or tax advice.

#### 5.5.21 Questions clinics ask (15; no FAQ markup: the answers are about our own offer, site.md §3.5)

| Question | Answer outline |
|---|---|
| Is Odanta a ready product? | Not yet: no clinic runs it today. The design, these screens, the scope and the price are ready; we build it around your chairs, dentists, price list and roles. First draft in 7 to 10 days; the second half is paid only after your testing approval. |
| What does it cost in India and in the Gulf? | Core from INR 1,00,000 (AED, QAR or SAR 5,000; KWD 400; OMR or BHD 500), before tax, with 3 months of hosting; care from month 4 from INR 2,000 a month; the AI parts and insurance claims are priced in the extras, and each country pack is quoted. |
| Who owns the data and the code? | You. Export to Excel any time; the source code on request after the final payment. |
| Where is our data kept? | By country, as "How it is built" says; UAE records, backups and call recordings stay in the UAE; in Abu Dhabi, support also comes from inside the UAE or under a DoH exemption, planned with you before we start (rules §12). |
| Does the AI receptionist say it is an AI? When does a person take over? | In its first sentence, with your clinic's name and the recording notice; "staff" or 0 reaches a person any time; it hands over when asked, when unsure, and on pain, swelling, bleeding or an injury. |
| Can the AI diagnose, read X-rays or suggest treatment? | No. "The AI works on your schedule, bills, stock and messages. It does not read X-rays or suggest a diagnosis, treatment or medicine." (rules §12) |
| Can patients see their prescriptions, visits and bills? | Yes, in the patient app, with a phone number and a one-time code; one login for a family; a parent manages a child's record. |
| Does it work in Malayalam and Arabic? | The patient app, patient messages and the printed fee list in English and Malayalam come with Core; Ask Odanta takes English or Malayalam. Arabic screens, prescriptions, invoices and consent forms are an extra, written with a native Arabic writer, never machine-translated. An Arabic voice for Odanta Voice is new work for us: tested on your own calls before it goes live. |
| Are NABIDH, Malaffi, Riayati, NPHIES or ZATCA included? | Not in the core. Insurance claims on eClaimLink, Shafafiya or NPHIES are a priced extra; NABIDH, Malaffi, Riayati and ZATCA come with each country's pack, quoted once the authority's steps are known. Each connection is approved for your clinic by the authority, so we set it up with you and their onboarding team. We have not yet connected a system to NABIDH, Malaffi or NPHIES, and we plan the authority's testing into the timeline. Never "approved" or "certified" on our side. |
| What do WhatsApp messages and calls cost? | At cost, in your name: in India about INR 0.115 for a reminder and INR 0.8631 for a marketing message, plus GST; in the UAE AED 0.0576 and AED 0.2115, plus VAT (Meta's rates from 1 Oct 2026, as resellers publish them); AI call minutes about INR 1.78 to 2.39 a minute in India on our build, by our estimate of 9 Oct 2026. [facts-AI §3.2, §5.4] |
| Does it work when the internet drops? | It is cloud software: saving needs a connection, and normal mobile data is enough. If your connection drops often, a read-only view of today's list with changes queued can be scoped. |
| Can we move our records from our current software or Excel? | Yes: one import from Excel or your current software is part of the core build. |
| How long does it take, and what support follows? | Within 6 weeks to go live, with a first working draft in about 7 to 10 days; then care: hosting, backups, security updates and fixes; reach us on WhatsApp, phone or email, Monday to Saturday, 9:30 am to 6:30 pm India time (8:00 am to 5:00 pm in the UAE and Oman; 7:00 am to 4:00 pm in Qatar, Kuwait, Saudi Arabia and Bahrain). |
| Why trust a team with no dental client yet? | Check the work first: Xale CRM and its AI, ReelsBuddy's ERP, ZAJEL's portal and app; see the first draft within 7 to 10 days and pay the second half only after your testing approval. |
| Can we change things later? | Yes: fixes are part of care; new features or changes after approval are quoted before we start. |

#### 5.5.22 Next steps

1. Tell us about your clinic on WhatsApp or by email: chairs, dentists, branches and country.
2. Approve the written quote and pay the 50% advance (INR 50,000 for Odanta Core).
3. Join a kick-off call: your price list, roles, templates and reminders.
4. See the first draft within 7 to 10 days.

Then the two CTAs again.

#### 5.5.23 Related pages (screen only)

Custom software development · CRM development · ERP development · AI automation · App development · `/pricing` · the posts DN1, DN2, DN7, DN8 (the first wave) · the SafarDesk proposal · the Xale, ReelsBuddy and ZAJEL case studies.

### 5.6 The two calls to action

| CTA | Label | Href | Where |
|---|---|---|---|
| Primary | **Start this project** | `whatsappHref("starting the Odanta project (the dental clinic software proposal)")` (a `wa.me` link, as SafarDesk's) | header, after the price block, after the questions, next steps |
| Secondary | **Contact us** | `/contact?need=build` | the same places |
| Text link | Download the proposal (PDF) | `/proposals/dental-clinic-management-software.pdf` | header, price block |

House rules: lime and ghost pills, never product colours; browser tests check the hrefs but **never click** the WhatsApp, phone or email links (memory: test browsers open apps on the founder's Mac). Measurement uses the site's existing GA4 key events (`whatsapp_click`, `generate_lead`, `call_click`, `email_click`, as `track-ai-traffic-ga4.md` describes them): each CTA carries `data-track-location="proposal-odanta-<place>"` (header, price, questions, next-steps), so `link_location` tells which block sent the lead; no new tracking code.

### 5.7 Schema (JSON-LD)

Built by `proposal-seo.ts` for open proposals (site.md §3.5). **Never** `Product`, `SoftwareApplication`, `AggregateRating`, `Review` or `FAQPage`.

```json
[
  {
    "@type": "Service",
    "@id": "https://marketlube.in/proposals/dental-clinic-management-software#service",
    "name": "Odanta: dental clinic management software (custom build)",
    "serviceType": "Custom software development",
    "description": "<the meta description>",
    "provider": { "@id": "https://marketlube.in/#organization" },
    "audience": { "@type": "BusinessAudience", "audienceType": "Dental clinics in India and the Gulf" },
    "areaServed": ["India", "United Arab Emirates", "Qatar", "Saudi Arabia", "Kuwait", "Oman", "Bahrain"],
    "offers": [
      {
        "@type": "Offer",
        "name": "Odanta Core",
        "description": "One branch, every Core area, the first 3 months of hosting",
        "areaServed": "India",
        "priceSpecification": { "@type": "PriceSpecification", "minPrice": 100000, "priceCurrency": "INR" },
        "priceValidUntil": "2027-01-09",
        "url": "https://marketlube.in/proposals/dental-clinic-management-software#price"
      }
      /* six more, one per currency: AED 5000 (United Arab Emirates), QAR 5000 (Qatar), SAR 5000 (Saudi Arabia),
         KWD 400 (Kuwait), OMR 500 (Oman), BHD 500 (Bahrain); always minPrice, never price */
    ]
  },
  {
    "@type": "VideoObject",
    "name": "Odanta product tour: dental clinic management software",
    "description": "<the tour caption>",
    "thumbnailUrl": "https://marketlube.in/proposals/dental-clinic-management-software-tour-16x9.jpg",
    "uploadDate": "2026-10-11T12:00:00+05:30",
    "duration": "PT68S",
    "contentUrl": "https://marketlube.in/proposals/dental-clinic-management-software-tour-16x9.mp4",
    "transcript": "<Part C's 149-word script>"
  },
  { "@type": "BreadcrumbList", "itemListElement": ["Home", "Proposals", "Odanta"] }
]
```

Notes: `uploadDate` is the recorded film's publish time with its time zone (the proposals test checks it); `duration` from the recorded file; the Offers' `url` points at the page's `#price` (`priceOffer()` takes the page URL, site.md §3.4); the add-ons are not Offers (the page prints them; one offer per currency keeps the markup honest and small); the video joins `sitemap-videos.xml` from the registry.

### 5.8 The PDF

- **How:** `scripts/proposal-pdf.mjs`, unchanged: it prints any proposal slug from a running production server, A4, print media, links rewritten onto marketlube.in, analytics and MP4s blocked, every video muted. Print from a build of the final content, commit `public/proposals/dental-clinic-management-software.pdf`, build and deploy again (the script's own note).
- **What prints:** Marketlube's logo, then the periwinkle cover card · the honesty line · at a glance and in short · the 11 needs · the AI block as one kept block (`pp-keep`) · roles · `DentalScreensPrint`: the 10 screens two to an A4 page (5 sheets) · the coverage table · the country table (kept together) · tech · customise and other software · work · timeline · **the price block on its own page** (`breakBefore`) with all seven markets, the add-ons and the terms · included · terms · questions · next steps. The tour block prints "Watch the 68-second tour at marketlube.in/proposals/dental-clinic-management-software". The product bar and related pages are screen only.
- **Targets:** at most 24 A4 pages (SafarDesk: 19 pages, 1.2 MB); fonts embedded (Outfit only inside the screens); every price equal to `prices.ts` (the proposals test reads the PDF's text layer for the seven core figures); links rewritten to absolute marketlube.in URLs; no `wa.me` link is opened by the print run.

### 5.9 Honesty checks the page must pass (into `scripts/proposals.test.mjs`)

- The honesty line in the first 150 words; "Sample data" in every screen and every tour frame; "AI voice-over" on the player; "Add-on" on screens 2 and 4.
- Banned in content and kit strings: `diagnos`, `detects (caries|decay|cavities)`, `cures`, `guarantee`, `used by`, `trusted by`, `clinics use`, `customers love`, `approved by`, `certified`, `HIPAA`, "best", "top" or "#1" in the title or H1, em dashes.
- Open-proposal wording never says "You asked for", "in your words", "in total" or "valid until".
- The receptionist's copy says it is an AI; the Skymark line only in AG-P25's words and only with its register row; the Xale lines only in AG-P1, P6, P14, P15, P20 words.
- Every printed price equals `prices.ts` in every currency it prints; Gulf figures within −5% and +1% of the AED figure's dollar value; Offers carry `minPrice`, never `price`.
- The proposal-family check against SafarDesk: 8-word overlap at most 20%, at least 5 unique facts (template strings marked `data-lint-template`, site.md §6.3).

---

## 6. Pricing

**Authority.** The founder delegated pricing on 8 Oct 2026, 23:58 IST ("You can decide pricing on your own", `prices.ts` header); the INR 1,00,000 starting price and the 50/50 payment terms are his own (the brief of 11 Oct 2026; the SafarDesk proposal of 10 Oct 2026). Every other figure below is set by this plan on the list's existing ladder, so the page, `/pricing`, the JSON-LD and `llms.txt` stay one source.

### 6.1 The rule, and the arithmetic (`partb-work/prices.py`)

1. **One Gulf value per price** (pricing.md rule 2, as `prices.ts` applies it): the larger of India × 1.3 and the Gulf market floor, written on the ladder steps the list already uses (INR 25,000 → AED 1,500; INR 50,000 → AED 2,500; INR 1,00,000 → AED 5,000; INR 1,50,000 → AED 8,000; INR 2,00,000 → AED 10,000; INR 3,00,000 → AED 15,000; monthly care → the AED 500 floor).
2. **AED, QAR and SAR print the same numeral** (rule 3; pegs 3.6725, 3.64 and 3.75 to the dollar).
3. **KWD, OMR and BHD get their own clean figures:** the AED figure's dollar value at the pegs (OMR 0.3845, BHD 0.376; KWD at the Central Bank of Kuwait's rate on the day the figure is set, 0.307 assumed here), **rounded down to the nearest 50; if that lands more than 5% below the exact value, to the nearest 10; then to the nearest 5.** This refines site.md §3.2's rule, which gave KWD 100 for AED 1,500 (20% below); every figure site.md printed is unchanged.
4. **Fixed, never live.** Re-set only at the price review (`REVIEW_ON`, 9 Jan 2027) or on pricing.md's trigger. Printed beside the table as `GULF_DINAR_NOTE`; never "the price depends on your country".
5. **Tested:** every Gulf figure's dollar value sits within −5% and +1% of the AED figure's (a unit test reproduces each dinar figure from its AED figure by rule 3).

**Script output (11 Oct 2026; INR at FBIL's 96.7733 a dollar, 8 Oct 2026):**

| id | India (INR) | AED · QAR · SAR | KWD | OMR | BHD | Exact KWD, OMR, BHD | Spread vs AED (QAR, SAR, KWD, OMR, BHD) | Gulf value from |
|---|---|---|---|---|---|---|---|---|
| dental-core | 1,00,000 | 5,000 | 400 | 500 | 500 | 418.0, 523.5, 511.9 | +0.9, −2.1, −4.3, −4.5, −2.3% | × 1.3 (AED 4,933) |
| dental-branch | 25,000 | 1,500 | 120 | 150 | 150 | 125.4, 157.0, 153.6 | same | floor (1,233) |
| dental-care (a month) | 2,000 | 500 | 40 | 50 | 50 | 41.8, 52.3, 51.2 | same | floor (99) |
| care-sw (existing, a month) | 10,000 | 500 | 40 | 50 | 50 | 41.8, 52.3, 51.2 | same | × 1.3 (493) |
| ai-assistant (existing) | 1,50,000 | 8,000 | 650 | 800 | 800 | 668.8, 837.6, 819.1 | +0.9, −2.1, −2.8, −4.5, −2.3% | floor (7,400) |
| ai-voice (existing) | 2,00,000 | 10,000 | 800 | 1,000 | 1,000 | 835.9, 1,047.0, 1,023.8 | +0.9, −2.1, −4.3, −4.5, −2.3% | × 1.3 (9,867) |
| dental-voice-flow | 50,000 | 2,500 | 200 | 250 | 250 | 209.0, 261.7, 256.0 | same | × 1.3 (2,467) |
| ai-whatsapp (existing) | 50,000 | 4,000 | 330 | 400 | 400 | 334.4, 418.8, 409.5 | +0.9, −2.1, −1.3, −4.5, −2.3% | floor (2,467) |
| ai-step (existing; voice notes) | 50,000 | 2,500 | 200 | 250 | 250 | 209.0, 261.7, 256.0 | +0.9, −2.1, −4.3, −4.5, −2.3% | × 1.3 (2,467) |
| dental-arabic | 1,00,000 | 5,000 | 400 | 500 | 500 | 418.0, 523.5, 511.9 | +0.9, −2.1, −4.3, −4.5, −2.3% | × 1.3 |
| dental-claims | 2,00,000 | 10,000 | (800) | (1,000) | (1,000) | prints AED and SAR only | same | × 1.3 |
| dental-paylink | 25,000 | 1,500 | 120 | 150 | 150 | 125.4, 157.0, 153.6 | as branch | floor |
| dental-apps | 1,00,000 | 5,000 | 400 | 500 | 500 | as core | as core | × 1.3 |

Every row passes the band (0 out of band; the full printout is in `partb-work/prices-output.txt`). **KWD sensitivity for the core:** at 0.305 to 0.309 KWD a dollar the rule gives KWD 400 (−3.7% to −4.9%); at 0.310 it gives KWD 420 (−0.5%). So the build sets KWD figures from the Central Bank of Kuwait's rate on the build day and the test confirms them; at today's assumed 0.307 they are as printed.

### 6.2 The ladder: the core build, branches, care, then the add-ons

The founder's "starting at 100,000 INR" is the first rung; every other rung is a priced row on the same list, so a clinic sees its whole price before it asks. There is one core build, as Part A defines it (no second tier).

| Rung | India | UAE | Qatar | Saudi Arabia | Kuwait | Oman | Bahrain | What it buys | Go-live |
|---|---|---|---|---|---|---|---|---|---|
| **1. Odanta Core** | **INR 1,00,000** | AED 5,000 | QAR 5,000 | SAR 5,000 | KWD 400 | OMR 500 | BHD 500 | one clinic, one branch, any number of chairs and dentists; every core feature of Part A §3.3 (194 of 277), from the calendar to the patient app in English and Malayalam; set-up on the ready design with the clinic's name, logo, fees, chairs, dentists and templates; one import from Excel or the old software; testing and a walkthrough; **hosting for the first 3 months** | within 6 weeks; a first working draft in about 7 to 10 days (Part C's C6) |
| 2. Each further branch | INR 25,000 | AED 1,500 | QAR 1,500 | SAR 1,500 | KWD 120 | OMR 150 | BHD 150 | its chairs, dentists, price list, stock and number series; one patient record across branches; reports by branch and combined; the branch switch | about 1 week each |
| 3. Care with hosting, a month, from month 4 | INR 2,000 | AED 500 | QAR 500 | SAR 500 | KWD 40 | OMR 50 | BHD 50 | §6.4; in the Gulf, once a shared deployment runs in that country (quoted until then) | from month 4 |
| 4. The add-ons | §6.3 | | | | | | | Ask Odanta, Odanta Voice and its further flows, the WhatsApp assistant, voice notes, Arabic, e-claims, online payments, store apps | each its own |

- **Why Core can start at INR 1,00,000** (printed as one sentence under the table): "The design, the screens and the data model are ready, so you pay for setting Odanta up around your clinic, adapting it and launching it, not for designing it from nothing." It holds only if the Odanta base is built once, at our cost, as real reusable software (Part A's P1; site.md risk 9); otherwise the first clinic is quoted higher or the from-scope narrows to Part A P1's short list.
- **The add-on ladder, one line on the page** (computed by the template from the rows, never typed): Core INR 1,00,000 · with Ask Odanta INR 2,50,000 · with Odanta Voice's first flow INR 4,50,000 · with all five call flows INR 6,50,000; in the Gulf AED, QAR or SAR 5,000 · 13,000 · 23,000 · 33,000.
- **What is never in a rung:** usage (at cost); the country packs (quoted); changes after approval (quoted).

### 6.3 Add-ons, priced

| id | Add-on (as printed) | Scope line (`detail`) | India | AED · QAR · SAR | KWD | OMR | BHD | Prints in | Go-live | Note on the page |
|---|---|---|---|---|---|---|---|---|---|---|
| ai-assistant (list row) | **Ask Odanta**, the AI assistant | Answers from your own records, shows what it looked up, acts after you confirm; drafts rules from a sentence; the owner's briefing; English or Malayalam | INR 1,50,000 | 8,000 | 650 | 800 | 800 | all seven | 4 to 6 weeks | UAE clinics: only on a model route that keeps processing in the UAE, confirmed first |
| ai-voice (list row) | **Odanta Voice**, the AI receptionist: first call flow | One call flow in one language (English or Malayalam), on your existing telephony, then a 30-day pilot; the default first flow is incoming reception (Part A's P3) | INR 2,00,000 | 10,000 | 800 | 1,000 | 1,000 | all seven | 4 to 6 weeks, then a 30-day pilot | Gulf: AI calls start only after your telecom provider and adviser confirm; UAE: only on a voice service hosted in the UAE. An Arabic voice is new work for us, tested on your own calls first |
| dental-voice-flow | Each further call flow | Confirmations, next sittings and recalls, balances due, after-surgery check-ins, missed-call returns: one flow each | INR 50,000 | 2,500 | 200 | 250 | 250 | all seven | 1 to 2 weeks each | outgoing calls only to your own patients about their own visits and bills, inside your hours; never offers by AI call |
| ai-whatsapp (list row) | WhatsApp booking assistant | On the official API: books, moves and confirms visits, answers your approved questions, hands over to a person | INR 50,000 | 4,000 | 330 | 400 | 400 | all seven | 2 to 3 weeks | a clinic's own assistant is allowed; general-purpose AI bots are not (Meta §4.7, 23 Sep 2026) |
| ai-step (list row) | Voice notes | The dentist speaks; AI drafts the note into the procedure's template; nothing is saved until the dentist signs (Part A) | INR 50,000 | 2,500 | 200 | 250 | 250 | all seven | 2 to 4 weeks | English first; Malayalam after tests on your own recordings |
| dental-arabic | **Arabic** for staff and patients | Right-to-left staff screens and the patient app; Arabic and English prescriptions, bills, receipts and consent forms; written with a native Arabic writer | (INR 1,00,000, not printed) | 5,000 | 400 | 500 | 500 | the six Gulf markets | 3 to 4 weeks | never machine-translated; Dubai consent forms must be in Arabic and English (DHA GU-05, effective 27 May 2024) [rules §2.3]; no Arabic voice in this price |
| dental-claims | **Insurance e-claims**, one platform | eClaimLink (Dubai), Shafafiya (Abu Dhabi) or NPHIES (Saudi Arabia): insurer details, claims from the bill, co-pay, pre-approval, remittance and rejections, the codes each platform needs | (INR 2,00,000, not printed) | AED or SAR 10,000 | | | | AED, SAR | 6 to 10 weeks, with the platform's onboarding | the ADA's CDT licence for Dubai at cost; we have not yet connected to these platforms and plan their testing into the timeline; Qatar, Kuwait, Oman and Bahrain claims quoted after we read the insurers' rules |
| dental-paylink | **Online payments**, one gateway | Pay links on WhatsApp and in the patient app, deposits on online booking, payments matched to the bill: UPI and cards in India, KNET in Kuwait, cards in the Gulf | INR 25,000 | 1,500 | 120 | 150 | 150 | all seven | 1 to 2 weeks | Kuwait: KNET through a gateway licensed by the Central Bank of Kuwait (Tap Payments, MyFatoorah, UPayments or Hesabe) [rules §5]; gateway fees at cost; the core already prints a UPI QR on every bill |
| dental-apps | Patient app in the stores | The patient app in the App Store and Google Play under the clinic's name, with notifications | INR 1,00,000 | 5,000 | 400 | 500 | 500 | all seven | 3 to 5 weeks, with store review | store fees at cost |

- **The AI rows stay the list's rows** (site.md decision S5 default; Part C's C8): Ask Odanta, Odanta Voice, the WhatsApp assistant and voice notes cost what `/pricing` and `/services/ai-automation` already print, in rupees and dirhams; only their dinar figures are new. If push 27a lands first with its planned "assistant by chat and live voice" row (INR 2,50,000, AED 13,000; TASKS T21), that row becomes a third AI option on this page, never a replacement.
- **The full dental call set, said once on the page:** "Odanta Voice with all five dental flows (incoming calls, confirmations, next sittings and recalls, balances, after-surgery check-ins) starts at INR 4,00,000 (AED 20,000)": INR 2,00,000 + 4 × 50,000, list arithmetic the template computes, never typed. Parts A (P3) and C (C8) default to quoting further flows; §6.8 explains why Part B prices them, and what to drop if the founder prefers quotes.
- **Quoted, never "from" (Parts A and C):** the country packs (the UAE: VAT lines, Emirates ID, 25-year records, in-UAE hosting, Arabic and English consent forms, the e-invoicing export to the clinic's accredited provider; Dubai: NABIDH, timed after DHA's onboarding steps; Abu Dhabi: Malaffi with ADHICS; the northern emirates: Riayati; Saudi Arabia: ZATCA through the clinic's Fatoora solution, citizen VAT, Saudi hosting; Kuwait: Arabic bills and three decimals; Qatar: Fawran, Doha hosting, the NCSA permission); telephony on its own; a dedicated server; an Abu Dhabi set-up under ADHICS (dedicated hosting in the UAE, keys held by the clinic, support from inside the UAE or a DoH exemption; rules §2.4); everything on Part A's "Later" list.

### 6.4 Care, hosting and usage

- **`dental-care`, care with hosting, one clinic:** from INR 2,000 a month (AED, QAR or SAR 500; KWD 40; OMR or BHD 50), **from month 4** (months 1 to 3 are inside the build price, as SafarDesk's "including 3 months of server charges"). It covers hosting on shared infrastructure in the clinic's country region (one deployment per country, each clinic's data kept apart), daily backups of data and uploaded files with a tested restore, security updates, fixes and uptime monitoring. INR 2,000 is the floor of the founder's own SafarDesk band ("INR 2,000 to 4,000 a month, or less, depending on usage", hosting included); the page prints the usage-only line `AT_COST_USAGE` instead of the list's `AT_COST`, because hosting is included (site.md decision S4 default).
- **With Ask Odanta or Odanta Voice:** the list's software and AI care plan (`care-sw`) instead: from INR 10,000 a month (AED 500; KWD 40; OMR or BHD 50). We read failed calls and answers, update call flows and prompts, and re-test after model changes.
- **Gulf hosting (Part A's P6):** in-country hosting is quoted until a shared deployment runs in that country; the Gulf care figures print with that line beside them ("once a shared deployment runs in your country; quoted until then"), so the page shows each country's price without promising a floor we can't yet meet.
- **Quoted, never "from":** a dedicated server for one clinic; Abu Dhabi's isolated set-up; a Kuwaiti local data centre.
- **Where the hosting runs** (rules §9, read 11 Oct 2026): India: Mumbai. UAE: Azure UAE North, with encrypted backups at a second UAE provider (Oracle Dubai or Abu Dhabi); AWS's UAE region was damaged in 2026 and Vercel and Supabase have no Middle East region. Saudi Arabia: Google Dammam or Oracle Riyadh or Jeddah. Qatar: Google Doha or Azure Qatar Central. Kuwait, Oman, Bahrain: no hyperscaler region found; the nearest region with the clinic's informed agreement, or a local data centre; never AWS Bahrain.
- **Usage, at cost, in the clinic's name** (`AT_COST_USAGE`: "Meta's message fees, SMS and email fees, call minutes, AI model usage and payment gateway fees are billed at cost, in your name."):

| Usage | Rate (dated, tagged) |
|---|---|
| WhatsApp to Indian numbers | utility or service INR 0.115, marketing INR 0.8631, plus 18% GST; service replies free for the first 1,000 a month per number since 1 Oct 2026 [facts-AI §3.2; rates secondary] |
| WhatsApp to UAE numbers | utility AED 0.0576, marketing AED 0.2115, plus 5% VAT [same] |
| SMS | the clinic's DLT registration in India and its provider's per-message fee (not researched) |
| AI calls (Odanta Voice), India | about INR 1.78 to 2.39 a minute on our own build including Indian telephony, so 1,000 calls of 3 minutes cost about INR 5,548 to 7,383 a month [facts-AI §5.4 A, our estimate of 9 Oct 2026] |
| Ask Odanta | about INR 0.27 a question on a Flash-class model, about INR 162 a month at 20 questions a day; Malayalam text takes about 1.95 times the tokens of English [facts-AI §5.4 C; features §6.1] |
| Others | payment gateway fees per transaction; store fees; the ADA's CDT licence for Dubai claims; a new domain, if wanted |

### 6.5 Payment terms and the other terms

- **Payment (the founder's, from SafarDesk):** 50% advance to start, and 50% on completion and testing approval, for every build and every add-on. For Odanta Voice the second half falls due at completion and testing approval, before its 30-day pilot. Care is charged a month at a time from month 4 (the list never prints a billing schedule the founder hasn't set, so the page says "a month", nothing more).
- **Tax:** prices before tax: `TAX_LINE` ("before GST (18%) in India and before VAT where it applies in the Gulf") and `AED_VAT_NOTE` beside AED. Qatar and Kuwait have no VAT [rules §0]. DN8 (not the page) explains that an exempt Indian clinic usually cannot reclaim the 18% GST on our fee [rules §1.5, ours].
- **Currency:** the quote and invoices use the currency printed for the clinic's country, at the list figure (SafarDesk invoiced KWD "at the day's rate"; an open proposal prints KWD figures, so it invoices them as printed).
- **Other terms:** prices reviewed on 9 Jan 2027, the written quote fixes the clinic's price; changes after approval quoted; data always the clinic's, source code on request after the final payment; care covers hosting, backups, security updates and fixes; usage at cost; AI calls go live country by country (§5.5.20 item 7); tax settings and consent wording confirmed by the clinic's own advisers.

### 6.6 Worked examples (before tax; usage at cost; `partb-work/prices.py`, printout in `prices-output.txt`)

| Clinic | Build | Then |
|---|---|---|
| Kerala, one branch, Odanta Core | INR 1,00,000 | care from month 4, INR 2,000 a month: **first year INR 1,18,000 before GST (INR 1,39,240 with 18% GST); five years INR 2,14,000 before GST (INR 2,52,520 with GST)** |
| Kerala, Core and a second branch | INR 1,25,000 | care per clinic as above |
| Kerala, Core, Ask Odanta, Odanta Voice with two further flows | INR 5,50,000 (AED 28,000 in the Gulf) | care moves to the software and AI care plan, from INR 10,000 a month; call minutes and questions at cost |
| Dubai, Core and Arabic | AED 10,000, plus the UAE and Dubai packs (NABIDH), quoted | e-claims (eClaimLink) AED 10,000 more; care AED 500 a month once a shared UAE deployment runs, quoted until then |
| Kuwait, Core, Arabic, online payments (KNET) | KWD 920, plus the Kuwait pack, quoted | care KWD 40 a month on the same terms |
| Doha, Core and Arabic | QAR 10,000, plus the Qatar pack, quoted | care QAR 500 a month on the same terms |
| Riyadh, Core, Arabic, NPHIES claims | SAR 20,000, plus the Saudi pack (ZATCA), quoted | care SAR 500 a month on the same terms |

**An honest finding for DN7:** over five years, Kerala's Core with care (INR 2,14,000 before GST) costs more than many monthly plans cost for the same core work (published plans run INR 333 to 2,999 a month and INR 6,999 to 38,000 a year, seo.md §3.2, read 11 Oct 2026). Custom wins on fit, ownership, the AI and the Gulf, not on price. DN7 says so in its first section.

### 6.7 How it lands in `prices.ts` (the plan; the build writes it)

```ts
// src/content/prices.ts
export type PriceId =
  /* ...the 21 existing ids... */
  | "dental-core" | "dental-branch" | "dental-care" | "dental-voice-flow"
  | "dental-arabic" | "dental-claims" | "dental-paylink" | "dental-apps";

export type Currency = "INR" | "AED" | "QAR" | "SAR" | "KWD" | "OMR" | "BHD";

export interface Price {
  /* ...every existing field, unchanged... */
  /** Kuwait, Oman, Bahrain: fixed figures from the Gulf value by DINAR_RULE */
  dinar?: { kwd: number; omr: number; bhd: number };
  /** The currencies a page prints this row in (default: INR, AED, QAR, SAR, plus the dinars when `dinar` is set) */
  markets?: readonly Currency[];
  /** "pricing" (default: /pricing prints it and its OfferCatalog offers it) or "proposal" (only `page` prints it) */
  listedOn?: "pricing" | "proposal";
  /** The open proposal that sells the row (its Offer url and the lint's allowed page) */
  page?: string;
  /** Care that includes hosting: pages print AT_COST_USAGE instead of AT_COST */
  includesHosting?: true;
}

const ODANTA = "/proposals/dental-clinic-management-software";
const SEVEN = ["INR", "AED", "QAR", "SAR", "KWD", "OMR", "BHD"] as const;
const GULF6 = ["AED", "QAR", "SAR", "KWD", "OMR", "BHD"] as const;

// added after "it-support", in /pricing's order (only dental-core and dental-care are listed on /pricing)
row("dental-core", "custom-software-development", "Odanta Core",
  "a dental clinic system on our ready design: one branch, the phone and desktop apps, 3 months of hosting",
  100000, 5000, "once", "within 6 weeks",
  { detail: "One branch, on our ready design", dinar: { kwd: 400, omr: 500, bhd: 500 }, markets: SEVEN, listedOn: "pricing", page: ODANTA }),
row("dental-branch", "custom-software-development", "Odanta: each further branch",
  "each further branch: its chairs, dentists, prices, stock and bill numbers, one patient record",
  25000, 1500, "once", "about 1 week", { dinar: { kwd: 120, omr: 150, bhd: 150 }, markets: SEVEN, listedOn: "proposal", page: ODANTA }),
row("dental-care", "custom-software-development", "Odanta care with hosting",
  "care and hosting for one clinic: hosting in your country's region, daily backups of data and files, security updates and fixes",
  2000, 500, "month", "from month 4",
  { detail: "Hosting included, one clinic", dinar: { kwd: 40, omr: 50, bhd: 50 }, markets: SEVEN, listedOn: "pricing", page: ODANTA, includesHosting: true }),
row("dental-voice-flow", "ai-automation", "Odanta Voice: each further call flow",
  "each further call flow (confirmations, next sittings and recalls, balances, after-surgery check-ins), in the first flow's language",
  50000, 2500, "once", "1 to 2 weeks each", { dinar: { kwd: 200, omr: 250, bhd: 250 }, markets: SEVEN, listedOn: "proposal", page: ODANTA }),
row("dental-arabic", "custom-software-development", "Odanta in Arabic",
  "Arabic for staff and patients: right-to-left screens, Arabic and English prescriptions, bills and consent forms, with a native Arabic writer",
  100000, 5000, "once", "3 to 4 weeks", { dinar: { kwd: 400, omr: 500, bhd: 500 }, markets: GULF6, listedOn: "proposal", page: ODANTA }),
row("dental-claims", "custom-software-development", "Insurance e-claims",
  "insurance claims on one payer platform (eClaimLink, Shafafiya or NPHIES): from the bill, with co-pay, pre-approval and remittance",
  200000, 10000, "once", "6 to 10 weeks, with the platform's onboarding", { markets: ["AED", "SAR"], listedOn: "proposal", page: ODANTA }),
row("dental-paylink", "custom-software-development", "Online payments",
  "pay links and online payments through one licensed gateway (UPI and cards in India, KNET in Kuwait, cards in the Gulf)",
  25000, 1500, "once", "1 to 2 weeks", { dinar: { kwd: 120, omr: 150, bhd: 150 }, markets: SEVEN, listedOn: "proposal", page: ODANTA }),
row("dental-apps", "app-development", "Patient app in the stores",
  "the patient app in the App Store and Google Play, with notifications",
  100000, 5000, "once", "3 to 5 weeks, with store review", { dinar: { kwd: 400, omr: 500, bhd: 500 }, markets: SEVEN, listedOn: "proposal", page: ODANTA }),

// existing rows: dinar figures only; INR and the Gulf figure unchanged
// ai-assistant: { kwd: 650, omr: 800, bhd: 800 } · ai-voice: { kwd: 800, omr: 1000, bhd: 1000 }
// ai-whatsapp: { kwd: 330, omr: 400, bhd: 400 } · ai-step: { kwd: 200, omr: 250, bhd: 250 } · care-sw: { kwd: 40, omr: 50, bhd: 50 }

/** How every dinar and rial figure is set (plan-b §6.1); a unit test reproduces each one */
export const DINAR_RULE = { set: "<the build day>", usdPegs: { omr: 0.3845, bhd: 0.376, kwd: 0 /* CBK rate, build day */ }, steps: [50, 10, 5], maxBelow: 0.05 } as const;
export const GULF_DINAR_NOTE =
  "Gulf prices are fixed figures set for Gulf projects, never a live conversion of the rupee price: one value across the Gulf, the same number in dirhams, Qatari riyals and Saudi riyals, and its own figure in Kuwaiti dinars, Omani rials and Bahraini dinars.";
export const AT_COST_USAGE =
  "Meta's message fees, SMS and email fees, call minutes, AI model usage and payment gateway fees are billed at cost, in your name.";
```

- **`row()`** gains a sixth optional group (`dinar`, `markets`, `listedOn`, `page`, `includesHosting`) passed through like `detail` and `extra`; the 21 existing rows render exactly as today.
- **`src/lib/price.ts`:** `kwd()`, `omr()`, `bhd()` print whole units ("KWD 400"); the sample screens keep three decimals for amounts ("KWD 12.500"); a `fromIn(price, currency)` helper and `marketsFor(price)`.
- **`src/lib/offers.ts`:** `COUNTRY` adds Kuwait, Oman and Bahrain; `figure()` reads seven currencies; `PRICE_SECTION` (a `Record<PriceId, string>`) maps the two listed rows to "crm-and-erp" and the six proposal-only rows to the proposal's `#price`; `priceOffer()` takes the page URL; **`pricingJsonLd()` offers only rows with `listedOn !== "proposal"`**, so `/pricing`'s markup never offers a row it doesn't print.
- **`/pricing`:** two rows in the CRM and ERP section, "Odanta Core" and "Odanta care with hosting", each row name linking the proposal; the section's proof line stays Xale and ReelsBuddy (a proposal is never proof).
- **Service pages:** none lists a `dental-*` id in `priceIds`, so no service FAQ or Service node prints them by accident.
- **The price lint** (`scripts/lib/it-lint.mjs`, `scripts/seo-lint.mjs`; site.md §3.6): the proposal exemption narrows to client quotes (SafarDesk's INR 2,50,000 stays exempt; the dental path is checked); `FIGURE` and `MONEY` read INR, QAR, SAR, KWD, OMR and BHD; `allowedValues` builds one set per currency including `dinar` figures; proposal-only rows are allowed on their `page` and on the DN posts; `PRICE_POSTS` adds DN1 to DN4 and DN6 to DN8 (each prints local prices); `PRICE_ALLOW` lists every vendor figure DN7 and DN8 quote, each with its URL and read date. Run `scripts/agent-tools/it-lint-negatives.mjs` over the live build before QAR and SAR reading goes on site-wide.
- **Tests:** `proposals.test.mjs` (§5.9); `it-services.test.mjs` (a wrong "from KWD 450" fails, "from KWD 400" passes, "from INR 1,00,000" is read; the narrowed exemption); a new unit test for `DINAR_RULE` that recomputes every dinar figure from its AED figure and fails if one drifts out of −5% to +1%.

### 6.8 Where Part B differs from Parts A and C (for the merge)

Part A owns the product's marks (§3), Part C the tour and the decision list (§8, §11), Part B the prices and the content map (§6, §7). Where they differ:

| Topic | Part A | Part C | Part B | Recommended |
|---|---|---|---|---|
| A second tier | none: the core holds 194 features | none | none (an earlier draft of this part had "Odanta Complete"; dropped) | one core build |
| Further call flows | quoted one by one (P3) | quoted (C8) | INR 50,000 each (`dental-voice-flow`) | **Part B**: the flows are designed already, so a list price is honest and lets the page show the whole call set (INR 4,00,000 with the first). If the founder prefers quotes, drop the row and the "all five flows" line |
| Branches | quoted (P5) | | INR 25,000 each | **Part B**: Part A §3.8 already puts a branch on every record from day one, so a branch is set-up work |
| Online payments | quoted | | INR 25,000, one gateway | **Part B** |
| Arabic | quoted | a scoped extra, not in the core (C13) | AED 5,000, with a native Arabic writer | **Part B's price with Part C's scope**: not in the core; screens and documents; no Arabic voice until a tested build exists |
| Insurance e-claims | quoted | | AED or SAR 10,000 a platform | **Part B** (this part's brief asks for e-claims priced) |
| Store apps | quoted | | INR 1,00,000 | **Part B** |
| Voice notes | from INR 50,000 (`ai-step`) | | adopted | Part A |
| Moving records from old software | in the core | in the core (C6) | adopted (its add-on dropped) | Parts A and C |
| Country packs (NABIDH, Malaffi, Riayati, ZATCA, UAE e-invoicing) | quoted | quoted (C14) | adopted (an earlier draft priced NABIDH and e-invoicing) | Parts A and C |
| Gulf care | in-country hosting quoted until a shared deployment exists (P6) | the AED 500 floor (C7) | prints the floor with "once a shared deployment runs in your country; quoted until then" | Part B's wording meets both |
| Go-live | about 4 weeks | within 6 weeks (C6) | within 6 weeks | Part C |
| The tour | 12 moments, about 69 s (§4.6) | 14 scenes, about 68 s, 149 words (§8) | Part C's film | Part C |
| Film name | | `films.ts` "Odanta product tour" | `tour.name` adds the phrase: "Odanta product tour: dental clinic management software" | Part C for `films.ts`, Part B for the VideoObject |
| Saudi Arabia's post | | inside the rules-by-country post (C11) | a section of DN6; DN5 held for a split on evidence | Part C |
| Skymark's receptionist line | | not on this page (C19) | adopted | Part C |
| Call window and tries | | 9 am to 6 pm; an unanswered patient called at most once a day and twice a week (C22) | adopted in DN11 and the page | Part C |
| Meta description | | a 159-character draft (C3 says "Plan B's words win") | 158 characters, §5.2 | Part B |

---

## 7. Supporting content

### 7.1 What we publish, and why this set

The two research stages disagreed: site.md allowed the page plus four posts (one GCC guide with a section per country, splitting later on evidence); seo.md proposed six place guides and eight topic posts. Part B settles it as **the page plus 10 posts**, matching Part C's C11, because:

- **The founder asked for the places by name** ("dental clinic software kuwait, qatar, kerala, kochi, dubai, etc should be there as well, either as blogs or pages or something, linked to this project") and hates near-duplicate city pages. rules.md §11 found at least five sourced facts that only each place has (Kerala's bilingual fee rule and 2025 High Court ruling; Dubai's NABIDH licensing condition; Qatar's health-data permit; Kuwait's Law 70/2020, KNET and three-decimal dinars; Saudi Arabia's NPHIES oral claims and Wave 25), so a guide per place passes the unique-facts check and is not a doorway.
- **They are guides, not landing pages:** each answers "what must a dental clinic system do in this place", with its own outline (no shared skeleton), its own facts and its own currency; none is titled or worded as "dental software company in <place>"; each sends the reader to the one page that sells (Google's doorway test: pages that exist as islands and funnel to one page; IT plan §2b.2).
- **Kochi and Calicut get no URL:** no rule differs from the rest of Kerala and we have no clinic there (seo.md DS3); both sit in DN1's title and one section. **Saudi Arabia, Oman and Bahrain are sections of DN6**, as Part C's C11 sets it (Saudi Arabia has autocomplete demand and the richest rules, so DN5 is held for a Saudi post split from DN6 on evidence, §7.7; Oman and Bahrain have no autocomplete, seo.md §2.1).
- **No standalone "AI receptionist for dental clinics" post** (seo.md's T7): the search is held by AI receptionist products (10 of 10 on 11 Oct, seo.md §3.5), our rule 7 keeps product searches off marketlube.in, D82 said no to a packaged AI receptionist under Marketlube, and IT16 ("AI Receptionist in India", push 27b) owns the Indian plan table. Its useful part, the call rules by country, lives in DN11; the dental call flows go into IT16 as one section.
- **Inventory, billing, the patient portal and lab cases wait** (seo.md's T5, T6 and "later"): they are features the page already shows; each becomes a post only on Keyword Planner evidence (§7.7).

### 7.2 The list (titles and metas measured by `partb-work/measure.py`; all pass)

| ID | URL | Title (characters; rendered) | Meta (characters) | Primary phrase | Also answers | Wave |
|---|---|---|---|---|---|---|
| Page | `/proposals/dental-clinic-management-software` | Odanta: Dental Clinic Management Software (41; 54 with suffix) | 158 | dental clinic management software | custom dental clinic software · custom dental software · dental clinic software · dental practice management software | A |
| DN7 | `/blog/custom-vs-monthly-dental-software` | Custom Dental Software or a Monthly Plan? How to Decide (55; absolute) | 159 | custom vs off the shelf dental software | dental software subscription · importance of custom dental software (the founder's words) · benefits of dental practice management software | A |
| DN1 | `/blog/dental-clinic-software-kerala` | Dental Clinic Software in Kerala: Kochi to Calicut (50; absolute) | 158 | dental software kerala | dental software in kerala · dental clinic software kerala · dental clinic software kochi · dental software calicut · dental software kozhikode · clinic management software kerala | A |
| DN2 | `/blog/dental-software-dubai-uae` | Dental Software in Dubai and the UAE: What It Must Do (53; absolute) | 155 | dental software dubai | dental software uae · dental clinic management software dubai · dental practice management software dubai · dental software abu dhabi · nabidh approved clinic management software dubai (answered as what NABIDH asks) · dental software sharjah | A |
| DN8 | `/blog/dental-software-cost-india` | Dental Software Cost in India (2026): Plans and Custom (54; absolute) | 156 | dental software price in india | dental software price · dental clinic software price · how much does dental software cost · dental software cost · clinic management software price | A |
| DN4 | `/blog/dental-clinic-software-kuwait` | Dental Clinic Software in Kuwait: KNET, Arabic, Data (52; absolute) | 155 | dental software kuwait | dental clinic software kuwait · clinic management software kuwait · clinic management system kuwait | B |
| DN3 | `/blog/dental-clinic-software-qatar` | Dental Clinic Software in Qatar: Data, Consent, Costs (53; absolute) | 155 | dental software qatar | dental clinic software qatar · dental software doha · clinic management software qatar | B |
| DN11 | `/blog/dental-recall-follow-up-automation` | Dental Recalls and Follow-Up Calls: Rules and Automations (57; absolute) | 149 | dental recall system | dental patient recall · dental recall software · dental follow up · dental clinic automation · reduce no shows dental | B |
| DN10 | `/blog/whatsapp-reminders-dental-clinic` | WhatsApp Appointment Reminders for Dental Clinics (49; absolute) | 155 | whatsapp appointment reminder for dental clinic | dental appointment reminder message · dental appointment reminder template · whatsapp appointment reminder | B |
| DN6 | `/blog/dental-software-rules-india-gcc` | Dental Clinic Software Rules in India and the GCC (49; absolute) | 159 | dental software saudi arabia (its Saudi H2) | dental software riyadh · nphies integration · dental software oman · dental software bahrain · the long tails of every country; the hub table every guide links | C |
| DN9 | `/blog/dental-clinic-software-features-checklist` | Dental Clinic Software Features: A Buyer's Checklist (52; absolute) | 154 | dental clinic software features | dental software features · what software do dentists use | C |

**The metas, word for word (characters):**

- **Page** (158): Odanta, custom dental clinic management software from INR 1,00,000: calendar, billing, stock, a patient app and AI, by the team behind Xale CRM. See the tour.
- **DN7** (159): Custom dental software or a monthly plan? A five-year cost model at 1, 3 and 5 chairs, what you own, and when a monthly plan is the better buy for your clinic.
- **DN1** (158): What dental clinic software must do in Kerala, from Kochi to Calicut: fee lists in Malayalam and English, records kept 3 years, DPDP from May 2027, and costs.
- **DN2** (155): What dental software must do in Dubai and the UAE: connect to NABIDH, keep patient data in the UAE for 25 years, bill VAT at 0% or 5%, and the cost in AED.
- **DN8** (156): What dental software costs in India in 2026: monthly plans compared, custom builds from ₹1,00,000, Gulf prices, and the running costs of messages and calls.
- **DN4** (155): What dental clinic software needs in Kuwait: KNET payments, Arabic invoices, three-decimal dinars, written consent under Law 70 of 2020, and prices in KWD.
- **DN3** (155): What dental clinic software needs in Qatar: a permit to process health data, consent for marketing messages, no VAT yet, Fawran payments and prices in QAR.
- **DN11** (149): How a dental clinic runs recalls and follow-ups: automation rules, one follow-up list, and which calls an AI may make in India, the UAE and the Gulf.
- **DN10** (155): How dental clinics send WhatsApp appointment reminders: templates in English, Malayalam and Arabic, opt-in, Meta's rates from 1 Oct 2026, and the evidence.
- **DN6** (159): One table of what dental clinic software must handle in India, the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain: tax, records, claims, data and currency.
- **DN9** (154): A checklist of every area dental clinic software should cover, from the chair calendar to sterilisation logs, with the questions to ask. Free to download.

The same strings are in `partb-work/strings.json`, and the script's printout in `partb-work/counts.txt`. **Categories:** DN1 to DN4 and DN6 to DN9 in "Software, ERP and Apps" (opened 11 Oct 2026); DN10 and DN11 in "CRM and Automation". **Author:** Althameem Ali (systems topics, KEYWORDS §0 rule 3), with the provenance line "Drafted with AI tools; researched, edited and approved by Althameem Ali". **Tracker IDs:** DN1 to DN4 and DN6 to DN11 are new rows in `docs/SEO-BLOG-PLAN.md`; DN5 is held for the Saudi split and DN12 to DN15 for the later posts (no "DN" ID is in use, checked 11 Oct 2026).

### 7.3 Each post: the facts only it carries, its outline and its links

Every post opens with a `> **Quick answer:**` block, then the disclosure "We build custom dental clinic software (Odanta), and monthly plans compete with it.", and links the page within its first 150 words. The guides (DN1 to DN4 and DN6) say "Not legal or tax advice; checked on <date>" in the first section. Each ends with an "How Odanta handles this" box (three lines and the page link) and one honest line: "No clinic runs Odanta yet; this guide is written by the team that would build it." Tags as in rules.md; every [verify] item is re-read at its source on publish day or cut.

#### DN1 · Dental Clinic Software in Kerala: Kochi to Calicut (wave A)

- **First-party element:** a Kerala clinic set-up checklist (registration numbers on prescriptions and receipts, the bilingual fee list, a complaints register, DLT, WhatsApp opt-in, the automated-call declaration, the AERB licence date), and our read of the Kerala and Kochi ranking pages (15 pages, 11 Oct 2026: none mentions Kerala's bilingual fee rule; Malayalam "on the roadmap" on two; seo.md §3.3, §5).
- **Facts only it carries (at least 5 needed; 10 here):**
  1. Kerala Clinical Establishments Act, 2018, s. 39: fee and package rates displayed in Malayalam and English, and no charge above them [site: `clinic-marketing-kerala.md`; the Act's text **verify**: the state portal returned 403 on 11 Oct].
  2. Kerala High Court, 27 Nov 2025 (Kerala Private Hospitals Association v State of Kerala): the Act upheld; a complaints desk with reference numbers, resolution within 7 days, escalation to the District Medical Officer, a monthly complaint register, and facility information at reception and on the website [secondary: Bar & Bench, 27 Nov 2025].
  3. 37,760 dentists from Kerala on the Indian Dentists Register (India 405,777; Tamil Nadu 36,824), registrations not active practitioners [primary: NDC site, read 11 Oct 2026].
  4. The 2014 dentists' code of ethics: records kept at least 3 years from the start of treatment, copies within 72 hours, the State Dental Council registration number on every prescription, certificate and receipt, generic names "as far as possible", medicines may be supplied in the clinic but no open shop [primary: Gazette, 27 Jun 2014]; the National Dental Commission now runs the site [primary].
  5. The AERB licence for dental X-ray (OPG, CBCT, intra-oral, hand-held) through eLORA [primary: AERB guidelines, 14 Jul 2016; licence period not found].
  6. GST: health care by a clinical establishment is exempt (CBIC schedule of 19 May 2017, item 82 [primary]; Notification 12/2017 entry 74 [**verify**]); our software carries 18% GST, which an exempt clinic usually cannot claim back [ours].
  7. Malayalam: "regional language support is on the roadmap" (simpld.in) and "Full Malayalam UI is on our roadmap" (clinemo.com), read 11 Oct 2026 [primary, vendor pages]; our Malayalam proof: Xale's assistant and telecaller run in Malayalam or English, as xale.in describes them.
  8. Gulf patients: Kerala Migration Survey 2023, about 2.2 million emigrants, 80.5% in the GCC [secondary: IIMAD; **verify**]; UPI for NRIs with international numbers from the UAE, Saudi Arabia, Qatar and Oman, not Kuwait or Bahrain (NPCI OC/161/2022-23, 10 Jan 2023) [secondary; **verify** later additions].
  9. A worked example (first-party, labelled sample): visiting consultants' shares per procedure on the sample clinic's three visiting dentists (40%, 45% and 35% of fees collected; screens.md §4.1).
  10. Kochi and Calicut, honestly: our office at HiLITE Business Park, Kozhikode; Kochi about 190 km away by road (**verify**), where we meet clinics in person by appointment; the sample clinic in our screens is a made-up clinic in Kakkanad; Dentobees, a dental software firm in the same business park, named with its public facts and dated (plans and prices live in DN8).
- **Outline (H2s):** What Kerala's clinic law asks of your software · The India-wide rules every Kerala clinic follows · Malayalam for patients, not only for staff · Patients in the Gulf: payments, WhatsApp and visits around leave · Visiting dentists and treatment in sittings · Kochi and Calicut: what changes, and what we can do in person · A monthly plan or your own system? (three lines, links DN7) · What it costs in Kerala (Core INR 1,00,000, care INR 2,000 a month, GST, usage) · How Odanta handles this.
- **Links out:** the page (first 150 words; anchor "dental clinic software we build for Kerala clinics"), DN7, DN8, DN10, DN11, DN6, `/blog/clinic-marketing-kerala` (marketing, never repeated here), `/blog/dpdp-compliance-checklist`, `/services/custom-software-development`.
- **Links in:** the page (India row), DN6, DN7, DN8, `/blog/clinic-marketing-kerala` (one sentence, with its dated change line).

#### DN2 · Dental Software in Dubai and the UAE: What It Must Do (wave A)

- **First-party element:** the UAE go-live checklist for a dental clinic system (licensing authority, exchange, consent forms, hosting, VAT, e-invoicing, calls), and our read of 44 Gulf ranking pages (8 print a price; 1 names the UAE telemarketing rules; the UAE health data law named by 1; seo.md §3.4, §5).
- **Facts only it carries (14):**
  1. DHA's Manual for Licensing Health Facility v1.1 (20 Nov 2024): "evidence of the installation of Electronic Medical Record (EMR) system that complies with the NABIDH Minimum Data Set, connectivity requirements, and other NABIDH standards" and a "Copy of approval email for tested connectivity with NABIDH" [primary, features §8].
  2. NABIDH Technical and Operational Standards v1.0 (Sept 2020): all DHA-licensed facilities; HL7 v2 messages ADT, MDM, ORM, ORU, RDE, VXU [primary].
  3. DHA's EMR transition guideline (effective 25 Sep 2024): single sign-on to NABIDH, CPT, ICD and SNOMED-CT, an audit trail, record merge, an e-consent module [primary].
  4. DHA GU-05 Guidelines for Patient Consent (effective 27 May 2024): a form per procedure, in Arabic and English, no abbreviations, e-signatures acceptable [primary].
  5. Federal Law No. 2 of 2019, Art. 13: health data may not be stored, processed or transmitted outside the UAE except in cases set by the health authority; fines AED 500,000 to 700,000 (Art. 24); Ministerial Decision 51 of 2021's ten exceptions, none of them ordinary hosting abroad [primary; exceptions secondary, Latham & Watkins, 29 Aug 2021].
  6. Art. 20: records kept at least 25 years from the last procedure; Art. 21: the Emirates ID number in every health file [primary].
  7. Cabinet Resolution 32 of 2020, Art. 6: electronic messages with patient information must be encrypted; edits keep the original with a reason and e-signature; one login per person [primary].
  8. Abu Dhabi: ADHICS v2 (effective Aug 2024): cloud, backups and disaster recovery inside the UAE; no remote support from outside the UAE without a DoH exemption; keys not supplied by the cloud provider; small clinics included [primary]; Malaffi circulars 2026/10 (19 Jan 2026: minimum datasets, future appointments included, within six months) and 2026/144 (28 Jul 2026: referrals as REF messages with SNOMED specialty) [primary].
  9. Claims: eClaimLink lists CDT, Universal tooth numbering and ICD-10-CM; the ADA licenses CDT for software (2 to 4 weeks) [primary].
  10. VAT: 0% for necessary treatment by a licensed dentist, 5% for elective cosmetic work (Cabinet Decision 52 of 2017, Art. 41, consolidated; Cabinet Decision 149 of 2026 for goods from 1 Oct 2026); registration at AED 375,000 of taxable turnover including zero-rated supplies, and zero-rated suppliers recover input VAT [primary].
  11. E-invoicing: revenue of AED 50 million or more, provider by 30 Oct 2026 and live 1 Jan 2027; the rest, provider by 31 Mar 2027 and live 1 Jul 2027; patient (B2C) invoices excluded until the Minister decides; e-invoices stored in the UAE [primary, MoF page updated 9 Oct 2026].
  12. Hosting in 2026: AWS's UAE region damaged (30 Apr and 15 Sep 2026 notices); Azure UAE North (3 zones), Oracle Dubai and Abu Dhabi; no Google, Vercel or Supabase region in the UAE [primary].
  13. Insurance: dental is excluded from basic worker plans [secondary, Gulf News, 2 Jan 2025]; one insurer's Dubai Essential Benefits Plan covers emergency dental at 20% co-insurance [primary for that insurer] (so self-pay, co-pay and claim states sit side by side).
  14. 9,413 dentists in the UAE in 2023, 8.85 per 10,000 [primary, WHO].
- **Outline:** Who licenses your clinic decides what your software must connect to · Dubai: an EMR that connects to NABIDH · Abu Dhabi: Malaffi, and ADHICS for software vendors · The northern emirates: MOHAP and Riayati · Patient data stays in the UAE, for 25 years · Consent forms in Arabic and English · Claims: eClaimLink, Shafafiya and their codes · VAT and e-invoicing for a dental clinic · Reminder calls and marketing calls (one paragraph and a link to DN11) · Where the system can be hosted in 2026 · What it costs in AED (Core, Arabic, claims and care; the UAE and Dubai packs, NABIDH included, quoted) · What we have and haven't done in the UAE (ZAJEL's portal and app for a Dubai courier; no NABIDH or Malaffi connection yet; our hours, 8:00 am to 5:00 pm UAE time) · How Odanta handles this.
- **Links out:** the page, DN6, DN11, DN8, `/blog/uae-e-invoicing`, `/blog/outsource-software-development-india-uae`, `/case-studies/zajel`.
- **Rule 4 check (SEO-KEYWORDS §0):** DN2 is an informational guide to rules, not a Dubai service page: it never says "dental software company in Dubai" and is not tracked as a service intent; its rows (§10.3) are product-information watches from Dubai, as K148 and K149 already are. Decision B9 records this.
- **Later split:** an Abu Dhabi post (Malaffi, ADHICS, Shafafiya) only when §10.4's evidence rule fires.

#### DN8 · Dental Software Cost in India (2026): Plans and Custom (wave A)

- **First-party element:** the dated table of Indian vendors' published plans (read 11 Oct 2026, re-checked every 6 months, blog rule), our seven-currency price list, and a running-cost table.
- **Facts only it carries:**
  1. Vendor plans, read 11 Oct 2026 [primary vendor pages, seo.md §3.2]: MolarPlus from INR 399 a month (INR 319 billed yearly); Dentomate INR 333 a month (INR 3,990 a year); DentiSoft INR 799 to 1,799 a month; Densmart INR 1,499 and 2,999 a month; Dentospire free, INR 7,497 and 14,997 a year; Dentobees INR 12,000, 20,000 and 38,000 a year plus GST; Qvickbill INR 800 a month or 8,000 a year; D-Dental INR 6,999 and 8,999 a year; Smile Ledger INR 999 once (list 7,999), an Excel-based file; Aumy from INR 5,000 a month plus INR 50,000 to 1,00,000 set-up for an AI receptionist; Sphyx, custom, from INR 50,000, "you own the code". Each figure goes into `PRICE_ALLOW` with its URL and date.
  2. Gulf published prices: heyAnaya "three plans from AED 1,500 a month"; Mawidi "from ~SAR 840/mo"; only 8 of 44 Gulf pages print a price [seo.md §3.4, §3.5].
  3. Running costs: WhatsApp INR 0.115 (utility) and INR 0.8631 (marketing) plus GST; AI call minutes about INR 1.78 to 2.39; about INR 0.27 per assistant question [facts-AI §3.2, §5.4].
  4. The GST point: our 18% is usually a cost to an exempt clinic, not a credit [ours, rules §1.5].
  5. First-year cost at one, three and five chairs for a plan and for Odanta Core (INR 1,18,000 before GST in year one, §6.6).
- **Outline:** Monthly and yearly plans: what Indian vendors publish · Custom builds: what they cost · Running costs most price lists leave out · What it costs in the Gulf · First-year cost at one, three and five chairs · How Odanta is priced.
- **Links out:** the page, DN7, DN9, DN10, `/blog/custom-software-development-cost-india`, `/blog/ai-automation-cost-india`, `/pricing`. **Watch overlap with** `custom-software-development-cost-india` and IT16.

#### DN7 · Custom Dental Software or a Monthly Plan? How to Decide (wave A)

- **The founder's "importance of custom dental software", told honestly:** its first section says when a monthly plan is the better buy.
- **First-party element:** a five-year cost model at one, three and five chairs [our model: each plan's published per-clinic or per-doctor rule, read on the day, against Odanta Core plus care], and our study of 108 ranking pages (seo.md §5).
- **Facts only it carries:**
  1. Five years of Odanta Core with care: INR 2,14,000 before GST (INR 2,52,520 with GST) against published plans of INR 333 to 2,999 a month or INR 6,999 to 38,000 a year: for most single-chair clinics a plan is cheaper (§6.6).
  2. Of 108 ranking pages read on 11 Oct 2026: 0 mention Kerala's bilingual fee rule, 0 explain UAE zero-rated care or the Saudi citizen VAT rule, 0 note three-decimal dinars, 19 cite HIPAA (a US law), 0 cite a reminder study while 7 print no-show cuts of 30% to 70% with no method, 12 mention visiting dentists' shares, usually in a feature list [seo.md §5].
  3. What ownership means here: data export any time, the source code on request after the final payment, the clinic's own WhatsApp number and Meta account, no per-user fees.
  4. The workflows that decide it: visiting dentists' shares, treatment in sittings with advances, Gulf patients, Malayalam or Arabic, per-country tax and records, AI working by your own rules.
  5. The disclosure, said twice: we sell the custom option.
- **Outline:** When a monthly plan is the better buy · What five years cost at one, three and five chairs · What you own with a custom build · What we found on 108 dental software pages · The workflows that decide it · Questions to ask before you choose, either way · How Odanta fits.
- **Links out:** the page, DN8, DN9, `/blog/low-code-vs-custom-software`, `/blog/zoho-crm-vs-custom-crm`, `/services/custom-software-development`. **One intent, one URL:** "custom dental software" belongs to the page; DN7 owns the comparison ("custom vs off the shelf", "subscription"); the rank tracker watches both (K187, K207).

#### DN4 · Dental Clinic Software in Kuwait: KNET, Arabic, Data (wave B)

- **First-party element:** a sample bill in KWD with three decimals (a root canal and a crown, an advance, a KNET payment, the Arabic and English lines; labelled sample) and the Kuwait set-up list.
- **Facts only it carries (11):**
  1. No single, state-wide data protection statute; the E-Transactions Law No. 20 of 2014 and the Cybercrime Law No. 63 of 2015 apply [secondary: Chambers 2026, updated 10 Mar 2026].
  2. Law No. 70 of 2020 (medical profession, patients' rights, health facilities; published 25 Oct 2020): secure records, written consent before disclosure, files or copies for patients if a facility closes [secondary].
  3. CITRA's Data Privacy Protection Regulation (Resolution 26 of 2024, gazetted 18 Feb 2024) binds telecom licensees: breach notice to CITRA within 24 hours, do-not-spam lists, commercial messages only 7 am to 10 pm Kuwait time, which reach a clinic through its SMS provider [secondary].
  4. KNET through a gateway licensed by the Central Bank of Kuwait: Tap Payments, MyFatoorah, UPayments or Hesabe [facts-SD].
  5. KWD has three decimals (1 dinar = 1,000 fils) [primary: ISO 4217 list, 17 Sep 2026].
  6. The Consumer Protection Law No. 39 of 2014 asks for invoices "written in Arabic" [search only; whether it covers a clinic's bill **not confirmed**].
  7. The Afya retiree insurance at private clinics was repealed (Decree-Law No. 105 of 2024, gazetted October 2025) [secondary]: never a billing route.
  8. No VAT; the 2026 to 2030 fiscal plan leaves it out [search only, VATupdate, 24 Jul 2026].
  9. No Azure, Google, Oracle, Vercel or Supabase region in Kuwait in the lists read on 11 Oct 2026 [primary]; CITRA's cloud framework sets no mandatory localisation [secondary].
  10. A Sunday to Thursday week, UTC+3; our hours 7:00 am to 4:00 pm Kuwait time.
  11. 3,829 dentists in 2022, 8.34 per 10,000 [primary, WHO].
- **Outline:** No general privacy law, but the medical law asks for written consent · KNET and online payments · Three decimals, Arabic invoices and a Sunday to Thursday week · Insurance after Afya · How the telecom rules reach a clinic's messages · Where to host a Kuwaiti clinic's data · What it costs in Kuwaiti dinars (Core KWD 400, Arabic KWD 400, online payments KWD 120, care KWD 40 a month; the Kuwait pack quoted) · What we have done for Kuwait (SafarDesk, our proposal for a Kuwaiti transport company, with KNET, three-decimal KWD and a Sunday to Thursday week designed in; a proposal, not delivered work; no clinic in Kuwait yet) · How Odanta handles this.
- **Links out:** the page, the SafarDesk proposal, DN6, DN11, DN8.

#### DN3 · Dental Clinic Software in Qatar: Data, Consent, Costs (wave B)

- **First-party element:** the Qatar set-up list for a clinic system, and our read of "dental software qatar" (8 of 10 results were vendor country pages on 11 Oct; one vendor's Qatar and Kuwait pages share 74.8% of their text; seo.md §3.1, §3.8), told as a reason this guide carries only Qatar's own facts.
- **Facts only it carries (10):**
  1. PDPPL (Law No. 13 of 2016), Art. 16: health and children's data are "special nature" data that need the National Cyber Security Agency's permission before processing [secondary: DLA Piper, 17 Jan 2024].
  2. Art. 22: no electronic direct marketing without prior consent; the sender identified and a way to stop [secondary].
  3. Art. 15: controllers should not curb cross-border data flows; breach notice within 72 hours; fines up to QAR 5 million in the 2016 text [secondary: Pinsent Masons, 16 Nov 2016].
  4. MOPH closed a private dental unit on 22 May 2025 for practitioners working "outside their defined scope of practice" [secondary: The Peninsula], so the system sets procedure privileges per dentist's licence category.
  5. Law No. 22 of 2021 on health insurance (published 4 Nov 2021): visitors first, from 1 Feb 2023 [search only].
  6. No VAT in force; a draft law approved, not published [secondary: PwC, reviewed 17 Sep 2026].
  7. Fawran, Qatar Central Bank's instant payments by mobile number (March 2024) [search only].
  8. Google Cloud Doha and Azure Qatar Central (3 zones) [primary]; no Qatari rule found that requires health data to stay in Qatar; we host in Doha anyway [ours].
  9. 2,204 dentists in 2024, 7.23 per 10,000 [primary, WHO].
  10. UTC+3; our hours 7:00 am to 4:00 pm Doha time.
- **Outline:** A permit before you process health data · Reminders, marketing messages and calls · Each dentist's scope of practice, in the software · Insurance, payments and tax in 2026 · Hosting in Doha · What it costs in Qatari riyals · What we have not done in Qatar (no clinic or client there yet) · How Odanta handles this.
- **Links out:** the page, DN6, DN11, DN8.

#### DN11 · Dental Recalls and Follow-Up Calls: Rules and Automations (wave B)

- **First-party element:** the 27 starter rules (trigger, steps, stop, WhatsApp category; features.md §6.3), the call-rules-by-country table, and the call openings in English with Malayalam and Arabic drafts (brand.md §9; checked by native speakers before publishing).
- **Facts only it carries:**
  1. TRAI's TCCCPR Third Amendment (18 Sep 2026): an "Application-to-Person call" is any call "initiated by an application, software system, or automated platform without direct human dialling", including artificial voice; senders declare A2P calling and its number ranges in advance or the calls count as spam; it applies 60 days after Gazette publication, mid-November 2026 at the earliest (Gazette date not found) [primary, saved text; facts-AI §1.3].
  2. Clause 2(bh): a service call gives a customer "information pertaining to a product or service procured by such customer" and needs no explicit consent; promotional calls only on 140-series numbers, with consent and DND respected; follow-ups on an enquiry within 7 days of a written or digital enquiry kept as proof [primary].
  3. How a six-month recall call is classed is not settled in the text, so recalls go by WhatsApp or SMS first and the AI calls only patients who agreed to reminder calls [ours, seo.md §7].
  4. The per-country call table (India, the UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain; rules.md §8) and the safe defaults: AI disclosure and recording notice first, a person on request, no clinical advice, calls 9 am to 6 pm local time, an unanswered patient called at most once a day and twice a week, never again after a "no", no offer calls by AI (Part C's C22).
  5. The starter rules' timings (confirm 48 hours before; day-of reminder 3 hours before; no-show 30 minutes after; next sitting 1 day after; recall 14 days before due; next-day check-in at 10:00 after surgery; balance 3 days after the bill) [features §6.3].
- **Outline:** The follow-ups a clinic should chase every day · Recall rules that run themselves · Which calls an AI may make, country by country · India: TRAI's 2026 rule for automated calls, in plain words · How an AI receptionist should open a call · When the AI must hand over to a person · Measuring recalls without fooling yourself (due against booked; never sample numbers as results) · How Odanta handles this.
- **Links out:** the page (`#ai`), DN10, DN2, DN6, `/services/ai-automation`, `/blog/dpdp-compliance-checklist`, IT16 when live. **Watch overlap with** IT16 and IT17 (the AI post family check).

#### DN10 · WhatsApp Appointment Reminders for Dental Clinics (wave B)

- **First-party element:** ten reminder templates in English, Malayalam and Arabic, each tagged utility or marketing, and a timing table.
- **Facts only it carries:**
  1. Cochrane review CD007458 (Gurol-Urganci and others, 2013): 7 studies, 5,841 people; text reminders raised attendance (risk ratio 1.14, 95% CI 1.03 to 1.26; 67.8% without reminders, 78.6% with texts, 80.3% with calls) [primary].
  2. Meta's template categories: a utility template "Must be non-promotional" and specific to or requested by the user; any promotional element makes it marketing; a birthday greeting is Meta's own marketing example [primary, Meta pages read 11 Oct 2026].
  3. Opt-in: name the business and WhatsApp; opt-in by phone (IVR) is allowed [primary, Meta's opt-in page, Nov 2024].
  4. Rates from 1 Oct 2026: India utility INR 0.115 and marketing INR 0.8631 plus GST; UAE AED 0.0576 and AED 0.2115 plus VAT; service replies free for the first 1,000 a month per number [secondary rates; facts-AI §3.2].
  5. No treatment detail in reminders: the UAE requires encryption for messages with patient information (Cabinet Resolution 32 of 2020, Art. 6(6)) [primary]; details stay behind the patient app's login.
  6. SMS as the fallback: DLT templates in India; promotional SMS in the UAE use "AD-" sender IDs, 7 am to 9 pm [secondary].
- **Outline:** What the evidence says about reminders · Utility or marketing: how Meta classes a reminder · What each message costs from 1 October 2026 · Opt-in, done right · Ten templates in English, Malayalam and Arabic · When to send them · What a reminder must never say · SMS as the fallback · How Odanta handles this.
- **Links out:** the page (`#ai`), DN11, DN8, `/blog/whatsapp-crm-guide`, `/blog/whatsapp-ai-chatbot-business`. **Watch overlap with** both WhatsApp posts.

#### DN6 · Dental Clinic Software Rules in India and the GCC (wave C; Saudi Arabia, Oman and Bahrain inside)

- **First-party element:** the seven-country table (rules.md §0, our compilation, each cell sourced and dated), the hub every guide links; and a walk-through of one sample NPHIES oral claim (tooth 36 in FDI, its surfaces, a code from the public dental billing value set; labelled sample).
- **Facts only it carries:**
  1. The table as a whole: tax per bill line, e-invoicing, document language, money decimals, patient ID, tooth numbering for claims, claim codes, health exchange, record retention, hosting, breach notice and online payments, for India, the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain; the rows for India, the UAE, Qatar and Kuwait stay one line each, so the 20% overlap check holds against DN1 to DN4.
  2. **Saudi Arabia (its own section, the post's primary phrase):** NPHIES's implementation guide (v1.0.0, draft of 3 Dec 2025): FHIR R4.0.1, the "Nphies Claim Oral" profile with FDI tooth and surface codes, a dental billing value set (version 111, 24 Dec 2024), ICD-10-AM diagnoses [primary]; from 1 Nov 2026 insurers must offer a product without pre-approval for out-patient services (Insurance Authority, 20 Aug 2026) [primary]; ZATCA Wave 25 (24 Jul 2026): VAT revenue above SAR 187,500 in any year from 2022 to 2025 means connecting to Fatoora by 1 Feb 2027 [site, read 9 Oct 2026], simplified invoices reported within 24 hours with a QR code, Arabic on tax invoices (VAT Regulations Art. 53(5)) [primary]; VAT 15%, borne by the state for Saudi citizens' private healthcare with the National ID kept [search only; ZATCA's Jan 2023 guideline now returns 404; **verify**]; SFDA authorised "Dental IQ", an AI medical software product, on 10 Sep 2026 and "cautions against relying solely on the outputs of AI-enabled medical software" [primary], which is why Odanta's AI stays administrative; the PDPL (in force 14 Sep 2023, enforced from 14 Sep 2024) [search only] and draft amendments open to 5 Nov 2026 that would keep personal data in the Kingdom and report breaches within 72 hours whether or not harm is likely [secondary: Clyde & Co, 8 Oct 2026]; promotional SMS with "-AD" sender IDs, none from 8 pm to 8 am [secondary]; hosting in Google Cloud Dammam or Oracle Riyadh and Jeddah [primary], AWS's Saudi region due by December 2026 [facts-SD]; 25,970 dentists in 2023, 7.81 per 10,000 [primary, WHO].
  3. **Oman:** the PDPL (Royal Decree 6/2022, Executive Regulation 34/2024) "fully enforceable as of 5 February 2026"; a permit before processing health data (decided within 45 days); transfers abroad need consent and possibly the Cyber Defence Centre's approval; breach notice within 72 hours [secondary: CMS, 11 Feb 2026; search only]; VAT 5% since 16 Apr 2021 with healthcare exempt, so a clinic cannot recover VAT on our fee [search only; ours]; Fawtara e-invoicing from Aug 2026 in phases [search only]; Dhamani still in development [search only]; 1,727 dentists in 2024 [primary, WHO].
  4. **Bahrain:** NBR's healthcare VAT guide v1.2 (31 Mar 2026): a check-up and a filling at 0%, whitening at 10% as cosmetic, braces for a health condition at 0% "regardless of type", even though the clear brace costs BHD 110 more [primary]; the PDPL (Law No. 30 of 2018): a licensed professional may process health data for care without consent (Art. 5(5)), transfers only to listed countries, with approval or with consent (Arts. 12, 13), and a stop within 10 working days after an objection to direct marketing (Arts. 19, 20) [primary]; AWS's Bahrain region "unable to restore" data held only there (15 Sep 2026) [primary].
  5. India's breach rules side by side: the Board without delay and in detail within 72 hours; CERT-In within 6 hours [primary].
- **Outline:** One table, seven countries · Saudi Arabia: NPHIES, ZATCA and VAT for citizens · No AI diagnosis: what SFDA's 2026 decision means for clinic software · Oman: a permit before you process health data · Bahrain: whitening at 10%, fillings at 0% · Hosting by country in 2026 · Calls and messages (one line, linking DN11; no second table) · What it costs in SAR, OMR and BHD (Core SAR 5,000, OMR 500, BHD 500; Arabic; e-claims for NPHIES SAR 10,000; the packs quoted) · How Odanta handles each row · What we have not done there (no NPHIES or ZATCA connection yet; Arabic documents written with a native Arabic writer).
- **Links out:** each guide from its row (DN1 to DN4), DN11, DN8, the page, `/pricing` (its ZATCA note). **Links in:** every guide.
- **Later split:** DN5, a Saudi post, only on §7.7's rule.

#### DN9 · Dental Clinic Software Features: A Buyer's Checklist (wave C)

- **First-party element:** a downloadable checklist (PDF and CSV) of 25 areas and about 120 checks, each marked must-have, worth having or later, with the question to ask a vendor; condensed from features.md's 277 features.
- **Facts only it carries:**
  1. The checklist itself.
  2. CDC on sterilisation monitoring: mechanical monitoring of every load, a chemical indicator in every package, a spore test at least weekly and with every load that carries an implant [primary: CDC, 15 May 2024].
  3. FDI two-digit tooth numbering is ISO 3950:2016; Universal numbering is the US system [features §5.4].
  4. Implant traceability: brand, system, lot and reference numbers per placement, searchable by lot for maker recalls [features §5.13].
  5. What clinic software should never claim: AI that "detects" decay is a regulated medical device question (Dentrix Ascend calls its tool "FDA-cleared Detect AI", read 11 Oct 2026) [primary vendor page]; Odanta's AI does none of it.
- **Outline:** How to use this checklist · Front desk and calendar · Patients and records · Clinical: chart, gums, notes, plans, prescriptions, images · Lab, braces and aligners, implants · Sterilisation · Money: billing, advances and accounts · Stock · Messages, automations and follow-ups · AI: what to ask, and what software should never claim · The patient app · Security, data and your country's rules · Download the checklist.
- **Links out:** the page (`#coverage`), DN7, DN8, DN10, DN11, DN6.

### 7.4 The founder's places, honestly

| Place | Where it is covered | What we say | What we never say | Own URL |
|---|---|---|---|---|
| Kerala | DN1; the page's India row | the rules, Malayalam, Gulf patients, visiting dentists; we are in Calicut | "Kerala's leading", "clinics across Kerala use", any Kerala dental client | DN1 (a guide) |
| Kochi | DN1's title and its "Kochi and Calicut" section | the rules are Kerala-wide; we meet Kochi clinics in person; the clinic in our sample screens is a made-up one in Kakkanad | "our Kochi clinics", "dental software company in Kochi" | never |
| Calicut | DN1's section | our office at HiLITE Business Park; a dental software firm in the same park, named with public, dated facts | any Calicut dental client | never |
| Dubai | DN2; the page's UAE row | what NABIDH, DHA's consent rules and UAE data law ask of a system; ZAJEL as our Dubai work (a courier, not a clinic) | "NABIDH approved", "DHA approved", "DHA-certified", any Dubai dental client, Dubai service intents (rule 4) | DN2 (a guide, never a service page) |
| Qatar | DN3; the page's Qatar row | the health-data permit, consent, scope of practice, Fawran, Doha hosting | any Qatari client | DN3 (a guide) |
| Kuwait | DN4; the page's Kuwait row | Law 70 of 2020, KNET, three-decimal KWD, Arabic invoices; SafarDesk as a Kuwait proposal, labelled a proposal | "our Kuwait clients"; SafarDesk as delivered work | DN4 (a guide) |
| Saudi Arabia, Oman, Bahrain (beyond the founder's list, for the currencies he asked for) | DN6's sections; the page's rows | their own rules and currencies | any client | no URL now (DN5, a Saudi post, only on evidence) |

### 7.5 Links in and out

```
   /services/custom-software-development (pillar line naming both proposals)   /pricing (Odanta Core and care rows)
   /services/ai-automation (one labelled link to #ai, after push 27a)          /blog/clinic-marketing-kerala (one sentence)
                                        \                 |                 /
                          /proposals/dental-clinic-management-software  (the one page that sells)
          ________________________________________|_________________________________________________
         |          |           |           |           |            |            |            |      |
   DN1 Kerala  DN2 UAE    DN3 Qatar   DN4 Kuwait  DN6 rules (Saudi, Oman, Bahrain)  DN7 custom  DN8 cost  DN9 checklist
   (Kochi,      |           |           |           |                |              |            |       |
    Calicut)    +-----------+-----------+-----------+---- every guide links DN6 and DN11 ----+       |
                                                                                 DN10 WhatsApp <-> DN11 recalls and calls
   Every post's first link (within 150 words) goes to the page; the page's country table links DN1 to DN4 and DN6;
   DN7 <-> DN8; DN9 links all; DN11 links /services/ai-automation and IT16 (when live); DN4 links SafarDesk.
```

- **Existing pages that link in** (site.md §4.6): `/pricing` (the two rows), the software pillar's one line ("Proposals with prices and sample screens: SafarDesk for school transport, Odanta for dental clinics"), the AI page's voice deliverable (after push 27a), `/blog/clinic-marketing-kerala` (one sentence), `llms.txt` and the sitemaps (automatic from the registry and the blog).
- **Never linked:** the held `/industries/healthcare` (noindex), any noindex page, xale.in for anything beyond its own words.

### 7.6 Order of release and indexing

| Wave | URLs | Why in this wave |
|---|---|---|
| **A** | the page, DN7, DN1, DN2, DN8 | the page needs its "why custom" (the founder's importance of custom), its home market with Kochi, the founder's Gulf place with the most facts, and its cost answer, at once |
| **B** | DN4, DN3, DN11, DN10 | the founder's other two places, then the AI call rules and the reminders |
| **C** | DN6, DN9 | the table that ties the guides together, with Saudi Arabia, Oman and Bahrain inside it, and the checklist that links everything |

- Each URL publishes the day it passes its checks (the founder, 11 Oct 2026: no future scheduling); nothing is dated ahead.
- The daily indexing plan (G32) requests them in this order, the page first; IndexNow on each publish; each joins `llms.txt` and its sitemap.
- Effort: about 1 to 1.5 hours a post with one agent each (site.md §6.6), after the page.

### 7.7 Later, on evidence, and never

**Later (each needs the evidence and at least 5 facts no sibling has):**

| Post | Opens when |
|---|---|
| DN12 "Dental Inventory: Stock, Expiry Dates and Implant Lots" (54) | Keyword Planner shows 10 to 100 or more in India for "dental inventory management software" or "dental inventory list", and the Google read shows guides or templates (not only products) on page one |
| DN13 "Dental Billing: Part Payments, Advances and Dues" (48) | the same test for "dental billing software india" |
| DN14 "Dental Patient Portal: What Patients Should See" (47; 60 with suffix) | the same test for "dental patient portal" (8 of 10 results were login pages on 11 Oct) |
| DN15 "Dental Lab Cases: Tracking Crowns and Aligners" (46; 59 with suffix) | the same test for "dental lab management software" |
| An Abu Dhabi post split from DN2 | 20 or more impressions in 28 days on Abu Dhabi or Malaffi queries landing on DN2, and at least 5 facts DN2 doesn't carry |
| DN5, a Saudi post split from DN6 ("Dental Software in Saudi Arabia: NPHIES, ZATCA, Arabic", 54) | 20 or more impressions in 28 days on Saudi queries landing on DN6, or Planner set F at 100 to 1K or more, and at least 5 facts the split carries that DN6 then drops |
| An Oman or a Bahrain post split from DN6 | Keyword Planner 10 to 100 or more for "dental software oman" or "dental software bahrain", or 20 impressions in 28 days on that country's queries |
| A dental section in IT16 ("AI Receptionist in India", push 27b) | when IT16 is written: dental call flows and the TRAI line, linking DN11 |
| `/case-studies/<clinic>` | a clinic runs Odanta, with written consent in the register |
| `/industries/healthcare` (held) | its own gate: 2 real healthcare projects or 1 published case study; the proposal never counts |

**Never:** a product page per place (`/dental-clinic-software-kerala`, `-kochi`, `-calicut`, `-dubai`, `-uae`, `-abu-dhabi`, `-qatar`, `-doha`, `-kuwait`, `-saudi-arabia`, `-riyadh`, `-oman`, `-bahrain`, under any folder); wording variants as pages ("dentist management software", "dental EMR", "dental billing software" pages); feature sub-pages of the proposal; a standalone "AI receptionist for dental clinics" post or page; a `/products` twin; "best dental software" lists that rank anyone; free-download or open-source pages; Arabic or Malayalam machine translations; anything about AI diagnosis or X-ray reading; a separate product domain now.

### 7.8 The rules every post follows (and the checks that enforce them)

- One intent, one URL; titles at most 60 characters; metas 140 to 160; no "best", "top" or "#1" in titles or H1s; no em dashes; plain English; "growth partner", never "studio".
- At least one first-party element; every outside figure linked and dated; "checked on" dates on the guides; [verify] items re-read at source on publish day or cut; "not legal or tax advice" on DN1 to DN4, DN6, DN10 and DN11.
- The cluster lint: at most 20% shared 8-word sequences between any two of the page, SafarDesk and the 10 posts; at least 5 numbers, dates or names on each that no sibling carries (`IT_PAGES` gains the cluster; site.md §6.3).
- Prices only from `prices.ts`; vendor figures only through `PRICE_ALLOW` with source and date.
- No testimonials, ratings, client logos or counts for Odanta; competitors named in posts only with public, dated facts, never on the page; FAQ markup only on informational answers, never on our prices.
- Each post 1,500 to 2,500 words (site.md §4.2); each carries the "No clinic runs Odanta yet" line in its Odanta box.

---

## 10. SEO and measurement

### 10.1 The two Cowork prompts (written; run before titles lock)

| File | What it does | Format followed | Proposed tracker row |
|---|---|---|---|
| `cowork-kp-dental.md` | Keyword Planner, "Get search volume and forecasts", **98 phrases in 12 sets** (heads, custom and the choice, price, Kerala with Kochi and Calicut, the UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain, Arabic, modules, reminders and AI), six runs (India; Kerala; UAE; Qatar; Saudi Arabia; Oman, Bahrain and Kuwait together), the 8 and 9 Oct settings; optional Kuwait-alone run and "Discover new keywords" for India and the UAE; files copied to `docs/research/keyword-planner/2026-10-dental/` | `docs/prompts/cowork-keyword-planner-it-round2-2026-10-09.md` (account, rules, steps, sets, "PROMPT FOR CLAUDE CODE") | N55 (next free N; the build confirms the ID after the pending audit lands) |
| `cowork-google-dental.md` | The Google read: **13 searches from Kozhikode signed out**, then through Ad Preview **6 for Dubai (2 controls), 2 each for Doha, Kuwait City and Riyadh (1 control each)**; for each: map pack, AI Overview and its sources, ads, the 10 organic results with page type, place in title and local address, 11 tracked domains, People also ask; Google Trends for India and the UAE; CSV back | `docs/prompts/cowork-google-it-signed-out-2026-10-09.md`, with the Dubai Ad Preview block of `cowork-logistics-google-planner-2026-10.md` | N56 |

Both are read-only, never click phone, email or WhatsApp links, and stop at a CAPTCHA, a password prompt or any campaign or billing screen. Phrase and search counts were checked by script (98 unique phrases; 25 searches and 5 controls; no em dashes).

### 10.2 What the two reads decide

| Read | Decides | Rule |
|---|---|---|
| Planner sets A and B; Google searches 1 to 3 | the page's title | Fallback title ("Odanta: Custom Dental Clinic Management Software") if Google's top 10 for "dental clinic management software" holds 8 or more vendor product pages or lists **and** "custom dental software" holds 5 or more dev agencies or custom builders, or if "custom dental software" measures a higher band than the head in India; otherwise the default |
| Set D; searches 4 to 6 | DN1's title and primary | lead with the highest-measured of "dental software kerala", "dental clinic software kerala", "dental software in kerala"; Kochi and Calicut stay in the title and a section whatever the numbers (no clinic there) |
| Set E; searches 14 to 18 | DN2's title | lead with "Dubai" or "UAE", whichever measures higher; if Google shows UAE clinics' own pages or official pages instead of vendor templates, keep "What It Must Do" (the guide framing) |
| Sets F to I; searches 20 to 25 | the waves, never existence | Qatar and Kuwait guides publish whatever their volume (the founder named them); Saudi, Oman or Bahrain splits from DN6 only on §7.7's rules |
| Set J; search 19 | an Arabic page | none until a named native Arabic writer exists (seo.md DS6; D21) |
| Sets K and L; searches 8 to 12 | DN9, DN10, DN11 primaries; DN12 to DN15 | each later post opens only on §7.7's test; a standalone AI receptionist post stays "no" unless "ai receptionist for dental clinic" measures 100 to 1K or more in India **and** Google shows guides, not products, and IT16 is live |
| People also ask (every search) | the page's 15 questions and the posts' H2s | replace a planned question with a PAA question that our facts answer; never answer a clinical question |
| AI Overview sources | where we can be cited | if an Overview cites vendor geo pages for a place, the guide for that place adds a short, sourced "In one paragraph" answer under its quick answer |
| Tracked domains | competitor notes | Dentobees' Google positions for Calicut and Kerala; whether Google ranks the templated geo pages Bing ranks (seo.md §3.8) |

### 10.3 Rank-tracker rows (for `docs/launch/rank-tracker.csv`; K130 to K185 and P04 to P06 are reserved by other plans, so dental starts at K186; B12 stays Drillshore's)

```csv
K186,dental clinic management software,dental,P3,/proposals/dental-clinic-management-software,"Kozhikode, Kerala, India",mobile,,,,,,,"The page's title phrase (T22). DDG/Bing 11 Oct: 8 vendor product pages, 2 lists; Dentobees 4th. SaaS and lists hold it: page 1 is a 12-month-plus aim; volume from N55"
K187,custom dental software,dental,P2,/proposals/dental-clinic-management-software,"Kozhikode, Kerala, India",mobile,,,,,,,"Custom-build intent: dev agencies 7 of 10 on 11 Oct, no Kerala builder ranks. One intent, one URL: watch DN7 (K207) for the same query"
K188,dental clinic software,dental,P3,/proposals/dental-clinic-management-software,"Kozhikode, Kerala, India",mobile,,,,,,,"Head: product 5, list 3, guide 2 on 11 Oct (DDG/Bing)"
K189,dental software kerala,dental-place,P2,/blog/dental-clinic-software-kerala,"Kozhikode, Kerala, India",mobile,,,,,,,"DN1's primary (Google suggests it, 11 Oct). Geo pages 6 of 10 for 'dental software in kerala' (dentsoft.in, drlogy.com, simpld.in)"
K190,dental clinic software kochi,dental-place,P2,/blog/dental-clinic-software-kerala,"Kochi, Kerala, India",mobile,,,,,,,"The founder's Kochi: DN1's title and section, no Kochi URL. Vendor city pages hold it; dento365.in's Kochi page was a 404 on 11 Oct"
K191,dental software calicut,dental-place,P1,/blog/dental-clinic-software-kerala,"Kozhikode, Kerala, India",mobile,,,,,,,"Dentobees (HiLITE Business Park, our complex) first on 11 Oct; DN1's Calicut section"
K192,dental software price in india,dental-cost,P2,/blog/dental-software-cost-india,"Kozhikode, Kerala, India",mobile,,,,,,,"DN8's primary. Product 4, marketplace 3, list 2, guide 1 on 11 Oct"
K193,importance of custom dental software,founder,P3,/blog/custom-vs-monthly-dental-software,"Kozhikode, Kerala, India",mobile,,,,,,,"The founder's own words (11 Oct 2026), answered by DN7; no demand data, tracked to show"
K194,dental software dubai,dental-place,P3,/blog/dental-software-dubai-uae,"Dubai, United Arab Emirates",mobile,,,,,,,"The founder's Dubai: DN2, an informational guide (rule 4: never a Dubai service page). Geo pages 5 of 10 on DDG's Arabia region, 11 Oct"
K195,dental software uae,dental-place,P3,/blog/dental-software-dubai-uae,"Dubai, United Arab Emirates",mobile,,,,,,,"DN2; healthcluster.co, softwaresuggest.com, patientbridge360.com top 3 on 11 Oct (DDG)"
K196,nabidh approved clinic management software dubai,dental-place,P3,/blog/dental-software-dubai-uae,"Dubai, United Arab Emirates",mobile,,,,,,,"Google suggests it (11 Oct); DN2 answers what NABIDH asks and never says 'approved'. Watch only"
K197,dental software qatar,dental-place,P2,/blog/dental-clinic-software-qatar,"Doha, Qatar",mobile,,,,,,,"The founder's Qatar: DN3. 8 of 10 vendor country pages on 11 Oct (DDG); a sourced guide may rank on Bing first"
K198,dental software kuwait,dental-place,P2,/blog/dental-clinic-software-kuwait,"Kuwait City, Kuwait",mobile,,,,,,,"The founder's Kuwait: DN4. Geo 5, product 5 on 11 Oct (DDG); one vendor's Kuwait page is 91% the same text as its UAE page"
K199,dental software saudi arabia,dental-place,P3,/blog/dental-software-rules-india-gcc,"Riyadh, Saudi Arabia",mobile,,,,,,,"DN6's Saudi H2 (Part C's C11); a Saudi post (DN5) splits on evidence. Google suggests it (11 Oct); sfda.gov.sa 8th on DDG"
K200,dental software oman,dental-place,P3,/blog/dental-software-rules-india-gcc,"Muscat, Oman",mobile,,,,,,,"DN6's Oman H2; no autocomplete on 11 Oct"
K201,dental software bahrain,dental-place,P3,/blog/dental-software-rules-india-gcc,"Manama, Bahrain",mobile,,,,,,,"DN6's Bahrain H2; no autocomplete on 11 Oct"
K202,whatsapp appointment reminder for dental clinic,dental-post,P2,/blog/whatsapp-reminders-dental-clinic,"Kozhikode, Kerala, India",mobile,,,,,,,"DN10. 6 guides and 4 products on 11 Oct; one titled 'Reduce Patient No-Shows by 70%' with no source"
K203,dental recall system,dental-post,P3,/blog/dental-recall-follow-up-automation,"Kozhikode, Kerala, India",mobile,,,,,,,"DN11; volume from N55"
K204,ai receptionist for dental clinic,dental-watch,P3,/proposals/dental-clinic-management-software,"Kozhikode, Kerala, India",mobile,,,,,,,"A product search: 10 of 10 AI receptionist products on 11 Oct; no owner by design (rule 7, D82). Record which of our URLs shows (#ai, DN11, IT16 later)"
K205,dental clinic software features,dental-post,P3,/blog/dental-clinic-software-features-checklist,"Kozhikode, Kerala, India",mobile,,,,,,,"DN9; volume from N55"
K206,dental clinic management software dubai,dental-place,P3,/blog/dental-software-dubai-uae,"Dubai, United Arab Emirates",mobile,,,,,,,"DN2; dentalsoftwaredubai.com, remedico.app, toplineuae.com top 3 on 11 Oct (DDG)"
K207,custom vs off the shelf dental software,dental-post,P3,/blog/custom-vs-monthly-dental-software,"Kozhikode, Kerala, India",mobile,,,,,,,"DN7's primary; volume from N55. Watch with K187 (one intent, one URL)"
B14,odanta,brand,P3,/proposals/dental-clinic-management-software,"Kozhikode, Kerala, India",mobile,,,,,,,"The product name (brand.md). A non-dental 'Odanta LLC' publishes an app on Google Play; record what holds #1"
```

22 K rows and one brand row; the founder's five places each have a row (K189 Kerala, K190 Kochi, K191 Calicut, K194 Dubai, K197 Qatar, K198 Kuwait). Until D41 buys a tracker, Cowork's manual checks read them monthly; the rows go in `rank-tracker.csv` with the release, and the build adds K186 to K207 and B14 to the reserved-ID line at the top of `docs/TASKS.md`.

### 10.4 Search Console checks (the marketlube.in domain property, in the founder's Search Console account)

| When | Report | Check | If not |
|---|---|---|---|
| Day 0, deploy | URL Inspection, Test live URL, for the page | indexable; the canonical is the page itself; Breadcrumb and Video detected; no FAQ item; the page renders the H1, honesty line and price block in the HTML | fix before requesting; then **Request indexing**, first in that day's indexing plan (G32); IndexNow on deploy |
| Day 0 | Sitemaps | the blog, proposals and video sitemaps read after deploy, with the new URL and the tour | resubmit the index |
| Day 3 | Pages | the page's state: indexed, or "Discovered" or "Crawled, currently not indexed" | by day 7, add the links in §7.5 that aren't live yet and request again; never change the slug |
| Day 7 | Videos | the tour indexed, or its reason | "not the main content of the page" is expected on a proposal: keep the VideoObject and the video sitemap; never rebuild the page around the film |
| Day 7, then weekly | Performance, Search results, Page = the page; then each post as it publishes | queries, countries (India, UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain), position | nothing to change before day 28 |
| Day 28 | Performance, query regex `(?i)dental\|dentist\|odanta\|nabidh\|malaffi\|nphies\|zatca\|recall` (the pipes unescaped when typed into Search Console) | (a) **cannibalisation**: two of our URLs for one query (watch "custom dental software": the page and DN7); (b) the country split; (c) **CTR**: a query at position 10 or better with 100 or more impressions and CTR under 1% | (a) sharpen the owner's title and first H2, add a link from the other to the owner; (c) test one title change, logged (PRACTICES §10) |
| Day 28 | Enhancements: Breadcrumbs, Videos; Core Web Vitals for `/proposals/*` | valid items; the dental page's mobile LCP and INP no worse than SafarDesk's URL group | check the kit loads only on its page (`next/dynamic`), the font only on product surfaces |
| Day 28 | Links | internal links to the page (at least 15 after wave A) | add the missing ones in §7.5 |
| Day 90 | Performance by page and query | §7.7's evidence rules: the Abu Dhabi split (20 or more impressions in 28 days on Abu Dhabi or Malaffi queries landing on DN2), the Oman and Bahrain splits, DN12 to DN15 | open a later post only when its rule fires; DN3 and DN4 stay whatever their numbers (the founder asked), with no further Qatar or Kuwait URLs |
| Monthly | Performance, Queries contains "odanta" | the brand row B14 | none |

**Bing Webmaster:** IndexNow on every publish; URL inspection for the page; Bing ranks the templated geo pages today (seo.md §3.8), so DN2 to DN4 and DN6 may show there before Google.

### 10.5 Other measurement

- **Leads:** GA4 key events `whatsapp_click` and `generate_lead` with `link_location` "proposal-odanta-<place>" (§5.6) and the page path; the lead register tags "dental proposal" or "dental post DNx". Check whether FilmPlayer already sends play events; add none if it doesn't (no new tracking in this release).
- **Clarity:** scroll depth and clicks on the page (does the price block get read; is the AI block skipped).
- **Monthly SERP re-run:** `seo-work/tools/serp.py` and `classify.py` on the same 37 searches (seo.md §6.9).
- **Honest expectations** (seo.md §6.9): Bing and DuckDuckGo long tails (custom dental software, dental software calicut, the Gulf guides) within 1 to 3 months is possible; Google's Kerala long tails 3 to 6 months; India's heads 12 months or more and uncertain; no guarantees, and no figure on any page.

---

## Part B decisions for the founder (each default runs unless he answers)

| ID | Question | Default |
|---|---|---|
| B1 | The page's title | "Odanta: Dental Clinic Management Software"; the fallback by §10.2's rule |
| B2 | The slug | `/proposals/dental-clinic-management-software`, fixed before launch |
| B3 | The ladder | one core build, Core INR 1,00,000 (Part A's 194 core features); each further branch INR 25,000; Gulf figures by §6.1 (Part C's C5, C6) |
| B4 | The first 3 months of hosting inside the build | Yes, as SafarDesk |
| B5 | Care | INR 2,000 a month with hosting from month 4; with the AI add-ons, the list's INR 10,000 plan |
| B6 | AI prices | the list's rows (INR 1,50,000; INR 2,00,000; WhatsApp assistant and voice notes INR 50,000); each further call flow INR 50,000 (Parts A and C default to quoting it: §6.8) |
| B7 | Add-on prices | as §6.3: Arabic AED 5,000; e-claims AED or SAR 10,000; online payments INR 25,000; store apps INR 1,00,000; the country packs quoted (Parts A and C) |
| B8 | Payment terms | SafarDesk's: 50% advance, 50% on completion and testing approval |
| B9 | Country content as guides (posts), DN2 included under rule 4 | Yes |
| B10 | Qatar and Kuwait guides whatever their Planner volume; Saudi Arabia inside DN6 | Yes (he named Qatar and Kuwait); seo.md DS4's fold rule is dropped; Saudi Arabia, Oman and Bahrain stay in DN6 (Part C's C11) |
| B11 | A standalone "AI receptionist for dental clinics" post | No: DN11 and IT16 carry it |
| B12 | The Skymark line on the page | not on this page (Part C's C19); one sentence links the AI page; the alternative adds this page to Skymark's register row, in its approved words |
| B13 | ZAJEL's card on the page | Yes, in its published words |
| B14 | Malayalam patient messages and the bilingual fee list in Core | Yes |
| B15 | Rows on `/pricing` | Odanta Core and care only |
| B16 | KWD figures | set on the build day from the Central Bank of Kuwait's rate by `DINAR_RULE` |

Part C's decision list (§11) carries the same ground under its own numbers: B1 is C3, B2 C2, B3 C5 and C6, B5 C7, B6 C8, B8 C9, B9 and B10 C11, B11 C12, B12 C19, B15 C10. Where they differ, §6.8 says which wins.

## Part B risks

| Risk | Mitigation |
|---|---|
| Core at INR 1,00,000 costs more to build than it earns if no reusable base exists (site.md risk 9) | a build-order rule for Part C: the kit is real, reusable UI and the core back end is built once; the "ready design" sentence prints only when true |
| Twelve new price rows multiply the ways a figure can disagree | prices only from `prices.ts`; `listedOn` keeps `/pricing` and its JSON-LD to two rows; the widened lint and the `DINAR_RULE` test |
| The guides read as a doorway set | distinct outlines, at least 5 facts only each carries, the 20% overlap lint, no "company in <place>" wording, one page that sells |
| Legal facts drift (TRAI's Gazette date, Saudi PDPL draft, UAE e-invoicing, Oman's Fawtara) | "checked on" dates; [verify] items re-read on publish day or cut; guides refreshed quarterly |
| The AI page, IT16 and IT17 overlap DN11 and the AI block | DN11 stays dental and rules-led; the AI post family overlap check; no "ai receptionist" in any dental title or H1 |
| The NABIDH price is a floor for work we have never done | the page says so; the quote is timed after DHA's onboarding steps; the beside-your-EMR option |
| Naming a competitor in our own business park | posts only, public and dated facts only, never on the page |
| Widening the price lint flags other firms' QAR or SAR figures on our price pages | run the negatives scan first and add `PRICE_ALLOW` entries |
| Indexing slots (34 of 118 known URLs indexed on 4 Oct) | the page first; three waves; the daily indexing plan |

## Part B: what I could not verify

Part B did no new web research; these stay open from the sibling stages and are re-checked at the step named:

1. The Kerala Clinical Establishments Act's s. 39 wording (our own post is the source; the state portal returned 403): before DN1.
2. Notification 12/2017-CT (Rate), entry 74, and its cosmetic exclusion: before DN1 and DN8.
3. The road distance from Calicut to Kochi (about 190 km assumed): before DN1.
4. The Kuwaiti dinar rate on the build day (0.307 a dollar assumed): `DINAR_RULE` on the build day.
5. TRAI's Gazette date for the Third Amendment, and how a recall call is classed: before DN11 and before any outgoing AI call in India.
6. ZATCA's citizen VAT guideline (its URL returns 404): before DN6.
7. Kuwait's Arabic-invoice rule for clinics; Qatar's e-invoicing status; Oman's Fawtara dates; NPHIES's owner and mandate: before DN3, DN4 and DN6.
8. Whether speech and model services run inside the UAE (for Ask Odanta and Odanta Voice there): before any UAE AI sale.
9. How Meta classes a recall template (Meta decides on review): at template approval.
10. The effort behind a NABIDH, Malaffi or NPHIES connection (no proof on file): at the first Gulf quote.
11. Whether FilmPlayer sends GA4 play events: at build.
12. The timelines in §5.5.16 and §6.2 are estimates for Part C to confirm.
13. The Malayalam and Arabic lines (name story, call openings, templates): a native speaker checks each before it prints.
14. Every vendor price in DN8: re-read on publish day; prices change.

## Part B sources

- **This plan's own inputs (11 Oct 2026, this folder):** `features.md` (02:05 to 02:45 IST), `seo.md` (02:09 to 02:35), `rules.md` (02:05 to 03:05), `brand.md` (02:10 to 03:10), `screens.md`, `site.md` (02:05 to 03:00); each holds its full, dated source list, which this part cites by section.
- **Repo files read (11 Oct 2026, read only):** `src/content/prices.ts`; `src/lib/offers.ts`; `src/content/proposals/types.ts` and `school-transport-management-system-kuwait.ts`; `src/app/proposals/[slug]/page.tsx`; `src/app/proposals/_components/ProposalSections.tsx` (section ids and headings); `docs/SEO-KEYWORDS.md` §0 and §4; `docs/SEO-BLOG-PLAN.md` (rules); `docs/launch/rank-tracker.csv`; `docs/TASKS.md` (head and reserved IDs); `docs/research/it-services-2026-10-09/plan.md` (what we won't do, never as pages); `scripts/seo-lint.mjs` (title and description rules); `src/app/blog/[slug]/page.tsx` (the title suffix rule); the GA4 events named in `src/content/blog/track-ai-traffic-ga4.md`; the prompt templates `docs/prompts/cowork-keyword-planner-it-round2-2026-10-09.md`, `cowork-google-it-signed-out-2026-10-09.md` and `cowork-logistics-google-planner-2026-10.md`.
- **The founder's references:** `source-media/dental-refs/ref-1.png` to `ref-6.png`, opened with the Read tool on 11 Oct 2026.
- **Outside sources carried from the siblings (with their dates):** TRAI TCCCPR Third Amendment, 18 Sep 2026 (facts-AI §1.3); Federal Law No. 2 of 2019 and Cabinet Resolution 32 of 2020 (DoH's Book 10, Feb 2023); DHA's licensing manual v1.1 (20 Nov 2024), NABIDH standards v1.0 (Sept 2020), GU-05 (27 May 2024); ADHICS v2 (May 2024) and DoH circulars 2026/10, 2026/144; eClaimLink coding page; MoF e-invoicing decisions (page updated 9 Oct 2026); Cabinet Decisions 52 of 2017 and 149 of 2026; NPHIES IG v1.0.0 (3 Dec 2025); Insurance Authority news (20 Aug 2026); SFDA news 19462 (10 Sep 2026); NBR VAT healthcare guide v1.2 (31 Mar 2026); Bahrain PDPL official text; the 2014 dentists' code (27 Jun 2014); NDC register (read 11 Oct 2026); AERB eLORA guidelines (14 Jul 2016); CBIC GST schedule (19 May 2017); WHO GHO dentist counts (updated 23 Jan 2026); ISO 4217 list (17 Sep 2026); Cochrane CD007458 (2013); Meta's WhatsApp terms §4.7 (23 Sep 2026), template categorisation and opt-in pages; CDC sterilisation monitoring (15 May 2024); Chambers Kuwait 2026 (10 Mar 2026); DLA Piper Qatar (17 Jan 2024); CMS Oman (11 Feb 2026); Clyde & Co Saudi PDPL draft (8 Oct 2026); Bar & Bench (27 Nov 2025); vendor price pages read 11 Oct 2026 (seo.md §3.2, §11).
