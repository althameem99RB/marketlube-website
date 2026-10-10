# AI agents on marketlube.in: site fit and build constraints (T21, push 27)

**Written 9 Oct 2026, about 16:20 to 16:50 IST. Research only:** nothing in `/Users/althameem/Marketlube website`, its worktrees, the live site or any account was changed. One web request: a single `curl` of `https://marketlube.in/services/ai-automation` (9 Oct, 16:33 IST) to confirm the live title and robots tag. xale.in was not fetched by this stage; its wording is read from the sibling stage's saved copies (`ai-agents-plan/raw-xale/`, fetched 16:16 IST) with a text extractor (`site-tools/htmltext.py`).

**State read:**
- **Push 25:** worktree `.claude/worktrees/it-25`, branch `content/it-services`, HEAD `e1aeeee` (16:21:58), with uncommitted edits in 16 files by the push 25 agent while this was read (services.ts among them). RELEASE_DAY in the code is 10 Oct 2026; TASKS says it releases this evening. Lint figures below come from push 25's own snapshot build of 15:47 (`scratchpad/it25f-before/.next`, since deleted by that agent), re-run here with push 25's own functions (`scripts/lib/it-lint.mjs`, `buyer-lint.mjs`) through `site-tools/facts.mjs`. The final pass may move them slightly.
- **Live:** `redesign/midnight` at `52e34dc` (16:19:30): pushes 22 and 23, 16 services, "Services" stat 16, `serviceIndexable` = open unless held, no `ProofNote`, `SampleArt`, `proofGate` or `prices.ts` yet. Live `/services/ai-automation` answers 200 with `<title>AI Automation Company in Calicut, Kerala | Marketlube</title>`, `index, follow`, canonical to itself, and none of push 25's changes (no question H2, no voice deliverable, no cost FAQ).
- **Push 26 (logistics):** `scratchpad/logistics-plan/plan.md` §9 and §10.1 (in its critiques).
- **Docs:** the IT plan (revision 2 with its round 2 line), the round 2 README and CSV, round 1's `volumes-708.csv`, the founder answers (rounds 1 to 3, the follow-up and the screenshots), CONSENT-REGISTER, SEO-KEYWORDS (live and push 25's), SEO-PRACTICES, CONTENT-AUTHORING, MOBILE-DESIGN-PLAN, `launch/scorecard.md`, TASKS (N37, T21, the ID line).

**Labels:** "(assumption)" marks what I could not check. Volumes are Keyword Planner ranges. "Subject" means a distinct proof subject as `serviceProof()` is meant to count it.

---

## 0. The answer in one screen

**(a) A new service page (`/services/ai-agent-development` or `/services/ai-agents`) can be built the way push 25 built `erp-development`** (about 20 files, all listed in §3.1), and it would pass the overlap and unique-facts lints with fresh copy (simulated: 1.3% overlap with the AI page; 7 own facts against a minimum of 5, once the voice deliverable moves over). **It cannot open to search today:**
1. **Gate:** a new service page carries `proofGate: true`, which needs 3 distinct subjects. Honestly counted, it has **1**: Xale AI, whose assistant, telecaller and chat-built automations are modes of one product (the screenshot shows Assistant and Telecaller as two toggles in one screen). Skymark's receptionist may not sit on a `proofGate` page until G27d (IT plan §8.6). ReelsBuddy's quotation tool isn't AI until G27e.
2. **SEO-PRACTICES §2.3** asks for 3 real proof points before a new page. "Otherwise an H2 or a post."
3. **The scorecard's Indexing line:** new money pages wait for 80% of URLs indexed (34 of 118 on 4 Oct). Only push 25's three pages have a waiver (D67).
4. **A code loophole to close first:** today's `serviceProof()` keys a note by its `href`. Three Xale notes linking `xale.in/ai-crm`, `xale.in/ai-telecaller` and `/case-studies/xale` would count as 3 and open the page. That would be dishonest; push 27 should key notes by subject (§3.2).

**(b) Making `/services/ai-automation` the AI agents page fits every rule now.** No new URL (so no pace-rule slot and no 80% line). The page has no `proofGate`, already counts as the home of Xale AI, Xale's telecaller and Skymark's receptionist, and round 2's verdict already says "The AI automation page stays its home". It has to be a **rewrite at constant length, not an addition**: appending the agent sections takes the page from 1,743 to 3,089 visible words (simulated). Replacing the seven blocks they overlap keeps it at about 1,750 to 1,780 words. Main risks: one URL serving two intents, a title that doesn't say "agent" unless retitled, phone length (10.5 screens at 390), and a second rewrite of copy push 25 only just finished.

**Recommendation (for the plan stage to weigh):** in push 27, do (b) plus the real screens, the WhatsApp AI agent FAQ (N37) and posts IT16 and IT17 for "ai receptionist" and "ai calling agent". Keep (a) as a gated follow-up that opens on G27d plus G27e or G27k, a Google read showing service pages for the agent searches, and 80% indexing or a founder waiver. Don't ship (a) noindex now. It would add an 18th service to the stats and a tenth Build tile to the home grid and `/services` (both list gated pages until 24b-2), for a page held from search.

**(e) Effort, one build lead on the 8 GB Mac:** (b) about 4 working days (3.5 to 4.5). (a) about 7 (6.5 to 8). N37's other items add 2 to 3. The IT plan's old "push 26" outline, now push 27's, adds 3 to 4 more (lints and posts IT4, IT7, IT10, IT11). §7 suggests splitting it into 27a and 27b.

---

## 1. What the founder's screenshots prove, and what showing them takes

**Seen in the two files** (`source-media/xale-ai/`, git-ignored; viewed with the Read tool):
- `xale-ai-voice-malayalam-2026-10-09.png` (3360 × 2100) shows Xale AI's live voice screen on app.xale.in, "live voice · Malayalam · 0:15", with the Assistant and Telecaller toggles, a "≡ 3" button, a Malayalam language button, the orb, "listening, speak", the spoken question and the answer naming a staff member and "132 calls". Also visible: the Chrome tabs, the URL bar, the "'Claude' started debugging this browser" banner, the macOS menu bar and the dock.
- `xale-ai-panel-2026-10-09.png` (934 × 1612) shows the Xale AI panel with Malayalam, Clear, the model picker ("Gemini 2.5 Flash"), Voice, Telecaller and mute, "Ask Xale AI", and the Analytics, Build automations and Learn the CRM prompts, input and hint line. A client dashboard strip sits at the left edge ("Pre Visa 530", "Leads that rea…").

**Crop and blur boxes, measured on test crops** (in original pixels; the test crops were deleted after checking, because they show the name):
- **Voice screen:** keep x 0 to 3360, y 358 to 1918. That removes the menu bar, tabs, URL bar, debugging banner and dock, and keeps the header with "Xale AI", the Assistant and Telecaller toggles and the bottom buttons.
- **Voice screen blur:** the name sits at about x 1790 to 1925, y 1505 to 1542, and "132" at about x 2075 to 2140. One box, x 1780 to 2150 and y 1495 to 1555, covers both.
- **Panel:** keep x 140 to 934, y 22 to 1612. That removes the client dashboard strip and the dark top bar; the panel's own left border becomes the image edge.

**Already public on xale.in, so it can be quoted with "as xale.in describes it":** xale.in/ai-crm, "Updated 8 October 2026 · By Arjun CV, Founder, CTO & Director" (sibling stage's copy, 16:16 IST), says:
- "Talk to Xale AI in Malayalam or English, ask your own CRM data by chat, run reports, let it draft your automations, and transcribe calls on demand."
- "A live voice call in the web CRM. Malayalam by default, English on a click. Interrupt it mid-sentence, read the live transcript…"
- "call counts, the top-caller ranking, the user list and workspace setup cover the whole workspace". This is the screenshot's question.
- Telecaller mode: "Malayalam in a Kozhikode and Malabar flavour or standard Malayalam".

**Founder-only, so it carries "reported by our team":**
- live for Xale's customers and used every day, by text or by voice, whichever the user picks;
- the backend that analyses the data is written in Rust.

None of the 15 xale.in pages saved by the sibling stage mentions Rust or the model picker, says that Xale AI is used every day, or gives its answer speed (checked with a pattern search over all of them). The only "daily" lines are about the CRM as a whole: xale.in/platform says "Consultancies run their daily work on Xale", which is not a claim about Xale AI. "Without any delays" becomes "built for fast answers on large call and CRM logs".

**What it takes on the site:**
1. **`SampleScreen` can't show them.** Its fixed caption says "Not a client's system, and not one of our own products", its `<figure>` carries `data-sample="true"`, and the lint fails any image under `/samples/` outside such a figure. Push 27 needs a new component (for example `RealScreen`) with:
   - a new type: src, alt, caption, `source: "app.xale.in"`, the date, what was blurred, frame, placement;
   - files outside `/samples/` (for example `public/screens/`);
   - a `<figure data-real-screen="true">` whose caption is the page's own copy (not `data-lint-template`), because it carries facts;
   - the English translation of the Malayalam in the caption or the alt text.
2. **A new lint** (in `scripts/lib/it-lint.mjs`, wired in `seo-lint.mjs`, with negatives in `scripts/agent-tools/it-lint-negatives.mjs` and tests in `it-services.test.mjs`):
   - every real-screen figure has an alt that doesn't start "Sample screen", and a caption with a date and its source;
   - a `/screens/` file never appears outside such a figure or as a share card;
   - every file is listed in a register-backed allow list.
3. **A CONSENT-REGISTER section for real screens**, beside push 25's §11 for sample screens: file, page, what was cropped and blurred, source date (9 Oct 2026, 16:17 IST) and the founder's permission (shared as proof, 9 Oct).
4. **An image script** (sharp, as `scripts/gen-image-variants.mjs` already uses): crop, blur, WebP under 200 KB, `next/image`. This is a light job, not a browser render.
5. **Two founder questions before publishing** (proposed G31a and G31b):
   - **Whose workspace is shown?** If it is a Xale customer's, "132 calls" is a client's figure too. Default: blur the name and the count.
   - **The model picker** shows "Gemini 2.5 Flash". D19 ("no tools list on the AI automation page" until the founder names platforms and models) means the copy never names a model. Default: the screenshot keeps the picker visible as part of a true screen and nothing in the copy names it. If he prefers, blur it.

---

## 2. Search facts that set the frame (from the round 1 and round 2 files; ranges)

| Phrase | India | Kerala | Top bid India | Read as |
|---|---|---|---|---|
| ai calling agent | 1K to 10K | 10 to 100 | ₹401 | product or service (SERP stage decides) |
| ai receptionist | 1K to 10K (+900%) | 10 to 100 | ₹249 | product or service |
| ai voice agent (round 1) | 1K to 10K | 10 to 100 | ₹302 | product (push 25's rule 7 gives it to xale.in) |
| ai development company (round 1) | 1K to 10K | 100 to 1K | ₹248 | hire; the AI page's question H2 owns "ai development company in kerala" |
| ai automation agency (round 1) | 1K to 10K | 10 to 100 | ₹89 | hire; the AI page |
| ai agent development (round 1) | 100 to 1K | 10 to 100 | ₹222 | **a build phrase at 100 to 1K** |
| ai agents for business (round 1) | 100 to 1K | 10 to 100 | ₹387 | C6 owns it (post) |
| ai telecaller | 100 to 1K | 10 to 100 | ₹432 | Xale's product name |
| whatsapp ai agent | 100 to 1K | 10 to 100 | ₹135 | N37: an FAQ on the AI page |
| ai business analytics | 100 to 1K | 10 to 100 | ₹133 | product-ish; a wording in the assistant deliverable |
| malayalam ai chatbot | 100 to 1K | **100 to 1K** | **₹29** | low bids: likely consumer seekers; one natural use, a watch row |
| ai voice agent development, ai voice agent company | 10 to 100 | 10 to 100 | ₹679, ₹351 | the gate the IT plan set for `/services/ai-voice-agents` fails |
| malayalam voice bot, ai crm development, custom ai crm, ai erp development | no data | | | |

Ownership today (push 25's SEO-KEYWORDS, its AI row and rule 7):
- `/services/ai-automation` owns "ai automation company kerala" (primary), "ai development company in kerala" (question H2), "ai voice agent development" and "ai receptionist" (the voice deliverable), "ai agent development company" and "ai chatbot development company" (FAQ).
- Posts own C6 "ai agents for business", C3 "whatsapp ai chatbot for business", N3 "ai agent development cost", C8 "llm integration", C1 and C7.
- Rule 7: "CRM product, AI CRM and AI telecaller product searches belong to xale.in; marketlube.in never targets them … never the product ('crm software', 'ai crm', 'ai voice agent')."

**Push 27 must amend rule 7** for the founder's 16:10 answer. A proposed wording: marketlube.in may target the AI agent build and hire searches ("ai calling agent", "ai receptionist", "whatsapp ai agent", "malayalam ai chatbot", "ai agent development"); xale.in keeps Xale's product names ("ai crm", "ai telecaller", "Xale AI"). This is my proposal and needs a founder D.

**The Search Console AI regex** (IT plan §9.2) misses six of the new wordings: "ai business analytics", "malayalam voice bot" and "voice bot", "ai phone answering service" and "ai answering service", "ai assistant", "conversational ai", "ai call center". Tested in Python with the same syntax. This widened pattern catches them and still leaves out "ai video production…", "ai consultant…", "ai seo consultant…" and "marketing automation agency":

`\bai (automation|agents?|development|developers?|chatbots?|crm|erp|receptionists?|voice|integration|calling|assistants?|business analytics|analytics|phone|answering|call cent(er|re)s?|sales agents?|telecallers?)\b|\bai[- ]powered (crm|erp|business)|chatbot|voice ?bot|voice agent|receptionist|telecaller|workflow automation|conversational ai|malayalam (ai|voice|chat)`

Under (a), the saved Page filter also needs the new slug.

---

## 3. (a) A new service page, the way push 25 added `erp-development`

### 3.1 Every touch point (the ERP slug's footprint in push 25, read file by file)

| Area | File | What a new slug needs | Enforced by |
|---|---|---|---|
| Route | `src/app/services/[slug]/page.tsx` | nothing for the route: `generateStaticParams` maps `services.ts`, `dynamicParams = true`, `revalidate = 3600`, robots from `serviceIndexable`. Add `SERVICE_PERSON` (Althameem); a real-screen hero needs a branch beside the `sample` one (line 242) | typecheck (Partial map: optional) |
| Types | `src/content/types.ts` | `ServiceSlug` union += the slug; new real-screen type; `ProofNote.subject?` (§3.2) | typecheck |
| Content | `src/content/services.ts` | the entry: `proofGate: true`, `proofNotes`, `priceIds`, `includedTitle`, `art`, `updated` | lints below |
| Stat | `src/content/site.ts` | "Services" 17 → 18 (it counts every entry, gated ones too) | `stats` lint fails otherwise |
| Home grid | `src/components/home/ServicesBento.tsx` | `SPAN` is `Record<ServiceSlug, Span>`: an entry is mandatory. The Build band was laid out for nine (`BUILD_NINE`, "so its rows close at every width"), so ten needs a new span set and a muted check at 390, 768, 1280 and 1440. The bento lists **all** services, gated ones included | typecheck; layout by eye |
| Home tile | `src/components/home/ServiceVisual.tsx` | `SERVICE_LOOK` is `Record<ServiceSlug, …>`: mandatory (a Xale AI film poster or a colour word, plus `WORD_EM` for a word) | typecheck |
| Work page | `src/app/work/_components/project-meta.ts` | `SERVICE_FALLBACK` is `Record<ServiceSlug, string>`: mandatory | typecheck |
| Share card, places | `src/components/sections/places/markets.ts` | `serviceArt` is `Record<ServiceSlug, …>`: mandatory (it feeds the OG card through `serviceCard`) | typecheck |
| Hero and gallery | `src/app/services/_components/looks.ts`, `HeroWall.tsx`, `Included.tsx` | a `LOOKS` entry, and the slug in both `CURATED` lists. A new service has no work in the feed, and the AI page already curates its Xale films | by eye |
| Related | `service-meta.ts` (`RELATED`), `cta-asks.ts` (`ASK_BY_SERVICE`, `ASK_ORDER`), `src/lib/work-slides.ts` (`NAV_WORDS`, the mega menu's preview word) | entries; optional but every IT page has them | by eye |
| Sitemap, nav, footer, llms.txt | `src/lib/indexable.ts`, `src/app/layout.tsx`, `Footer.tsx`, `nav-previews.json/route.ts`, `llms.txt/route.ts` | nothing: all filter by `serviceIndexable`. The page joins them only when its gate passes. llms.txt lists a held page without a link ("Its page is not yet open to search") | `service-gate` lint (sitemap and robots agree) |
| Gate | `src/lib/gates.ts` | `proofGate: true` ("every new service page from now on", types.ts and gates.ts comments); the subject-key fix (§3.2) | `service-gate` lint, `it-services.test.mjs` |
| Lints | `scripts/lib/it-lint.mjs` | **`IT_SERVICE_SLUGS` += the slug, or overlap and unique facts never read the page.** The list is hard-coded; price consistency covers any `/services/*` page by itself. Plus the real-screen check | `it-overlap`, `unique-facts` |
| Lints | `scripts/seo-lint.mjs` | `EXPECTED_PROOF` += the slug at its count (else only the generic gate check runs); `PRICE_ALLOW` for any quoted market figure; wiring for the real-screen check | lint |
| Mobile | `scripts/mobile-audit.mjs` | nothing: its `/^\/services\/[^/]+$/` rule holds every service page to **10.5 screens at 390** | audit |
| Routes | `scripts/routes.json` | `/services/<slug>` | validators, audits |
| Reading | `src/content/reading.ts` | `services.<slug>` picks. The AI page's picks are CP1, C6, C8 and N3; split them (C6, C3, IT16, IT17 to the new page) or both pages show the same list (the list is `data-lint-template`, so lint-neutral) | `src/lib/blog.ts` build check |
| Category | `src/app/blog/_components/category-meta.ts` | "crm-and-automation" `services` += the slug | by eye |
| Prices | `src/content/prices.ts`, `src/lib/offers.ts` (`PRICE_SECTION` is `Record<PriceId, …>`), `src/app/pricing/page.tsx` (`SECTIONS` ids, `services`, proof link; `GLANCE`), `LEAD_PRICE` | see §3.4 | typecheck; `it-services.test.mjs` pins **21 prices**, each row's service, figures, unit and timeline |
| JSON-LD | `serviceSchema()` in `[slug]/page.tsx`, `src/lib/offers.ts` | automatic: a `Service` node with `@id …#service`, `alternateName` = keyword, an `OfferCatalog` of the deliverables, `offers` from `priceIds` (INR for India, AED for the UAE). BreadcrumbList from `PageHero`. FAQPage only for `informational` answers, never one that states our prices. No Product, rating or review. `/pricing` names an Offer's Service by `@id` only while that page is listed, else by name only | push 25 tests and lint |
| Case study | `src/content/case-studies.ts` | Xale's `services` += the slug, so the case study is the page's first subject and proof card | gate |
| Tests | `scripts/it-services.test.mjs` | the gate tests (`EXPECTED_PROOF`, "the real entries"), the price tests if rows move, the real-screen tests | `node --test` |

### 3.2 The gate: what it needs, honestly counted

`serviceProof(s)` adds each published case study listing the service (key `/case-studies/<slug>`), then each note by `href` (no href: `note:<title>`). `SERVICE_MIN_PROOF = 3` for `proofGate` pages. Push 25 counts ERP 3 and app 3 (log of 15:47: "erp-development 3 (open), app-development 3 (open)").

| Candidate subject | Counts today? | What unlocks it |
|---|---|---|
| 1. **Xale AI** (assistant, telecaller and chat-built automations; the real screens; xale.in's pages; live use reported by our team) | **yes, once** (own build under D54) | nothing. By push 25's own precedent it is **one** subject: the ERP page counts "Xale's CRM, ERP and HR modules" once, the app page "Xale's Android app" once |
| 2. Skymark Education's AI receptionist | **no** | G27d: a separate build (if it is Xale's feature, it is subject 1 again; push 23's buyer-page rule in SEO-PRACTICES §2.4 likewise never counts Xale's customers), live, Skymark happy to be named, ask 2 covering it. Until then IT plan §8.6: "a client note worded as 'we have in place' (Skymark's receptionist) is never on a `proofGate` page" (a review rule; no lint checks it today) |
| 3. ReelsBuddy's proposals, quotations and invoices | **no** | G27e: a model drafts them. It would then be an AI drafting build, its subject `/case-studies/reelsbuddy` (distinct from Xale). Whether a drafting tool is an "agent" is a wording question for the page |
| 4. A client AI or automation build we may name | **no** | G27k (also G4d, D19) |
| DiYES's campaign-tagged lead flow | never | a lead flow, not AI (register) |

**So the page opens only with subject 1 plus two of rows 2 to 4**, each worded as the founder confirms it.

**Close the loophole first.** As coded, notes linking `xale.in/ai-crm`, `xale.in/ai-telecaller` and `/case-studies/xale` count as 3 subjects. Push 25's lint self-test only proves that a note linking an already-counted case study adds nothing. Proposed fix:
- add `subject?: string` to `ProofNote`, and key on `n.subject ?? n.href ?? note:<title>`;
- map case studies to the same keys (for example `xale`), so a Xale note and Xale's case study collide;
- add a test that three Xale notes with three hrefs count once;
- add a lint that a `proofGate` page holds no `kind: "client"` note labelled "reported by our team" without an href (the §8.6 rule in code).

The fix leaves ERP and app at 3 each (checked by hand against their notes).

**Rules beyond the code:**
- **SEO-PRACTICES §2.3:** all four of a distinct intent, dedicated pages ranking for it, 3 or more real proof points, and 700 or more words not repeating the parent. Otherwise an H2 or a post.
- **The scorecard:** Indexing red below 80% blocks new money pages, "with one waiver: push 25's ERP page, app page and `/pricing` … until the 1 Dec 2026 review (D67)".
- **The pace rule:** a new indexable URL takes a slot in the weekly budget; IT goes first (D68).

### 3.3 The overlap and unique-facts lints, next to `ai-automation`

**Today's figures** (push 25 snapshot, 15:47; 11 siblings):

| Page | Unique facts | Visible words | Notes |
|---|---|---|---|
| ai-automation | 10 | 1,743 | its unique facts: "26", "september 2026", "whatsapp-ready", "trai", "dpdp act", "whatsapp business", "aed 1,500", "anything ai", "24", "althameem ali thameem" |
| **custom-software-development** | **6** | 1,235 | **one step from failing.** Its unique facts: "clarix education cms", "clarix", "otp", "2026", "qatar", "mvp". Push 27 copy on **any** IT sibling (the AI page, a new page, `/pricing`, the Calicut page, the web pillar's N37 edits) must not add two of these. A Gulf line naming "Qatar" plus an "Our 2026 guide" link would fail the build |
| ERP | 36 | 1,685 | |
| CRM | 14 | 1,143 | |
| web | 14 | 1,144 | |
| e-commerce | 21 | 945 | |
| UI/UX | 12 | 705 | |
| app | 12 | 1,074 | |
| IT support | 17 | 951 | |
| `/pricing` | 55 | 1,556 | |
| Calicut page | 37 | 1,433 | |

The worst overlap pair is CRM against software at 3.6%; the limit is 20%.

**Simulation for (a)** (`site-tools/draft-ai-agents.txt`, about 1,350 words of plain blocks, written only to exercise the lints, not reviewed copy):
- **Overlap** with the AI page is 1.3% (18 of 1,339 shingles, mostly the house phrase "the proof is software our own team built and runs"). Overlap is not the risk with fresh copy: crossing 20% of a 1,300-word page takes about 250 shared 8-word sequences, which only copied paragraphs produce.
- **Unique facts are the binding constraint.** The draft alone had **5** (the minimum): "8 october 2026" (xale.in's update date), "rust", "whatsapp ai", "whatsapp business platform", "aed 4,000". The rest of its 30 facts (Xale AI, Malayalam, the ₹ prices) already appear on siblings.
- **With the voice deliverable moved** from the AI page (as one home per proof requires), the new page has **7** and the AI page drops from 10 to **8**. Both pass. "TRAI" and "DPDP Act" move with it.
- "AED 4,000" counts as unique only because the AI page writes "AED 1,500, 2,500, 4,000…" with one currency label. That is fragile.
- **So the page needs about 5 substantive facts of its own:**
  - Rust (reported by our team);
  - xale.in's 8 October 2026 update;
  - app.xale.in, with the screenshot date;
  - the WhatsApp Business Platform and Meta's AI Providers rule, with its date (read on the day);
  - TRAI's commercial-communication regulations by name, if the voice deliverable moves;
  - optionally a price row only this page prints.
- Avoid stripping the AI page's own facts (TRAI and DPDP move only with the deliverable; "26" automation actions and "September 2026" stay there).

### 3.4 Prices and Offers: the choices

1. **Leave the five `ai-*` rows on `ai-automation` and give the new page the same `priceIds`** (`ai-whatsapp`, `ai-assistant`, `ai-voice`). This passes every lint; the same three Offers sit in two Service nodes. Simplest, but it blurs one owner.
2. **Move those three rows' `service` to the new slug.** The AI page then names them in one sentence (the price lint still passes, since the figures are in `prices.ts`) and offers only `ai-workflow` and `ai-step`. Changes: the test's `PLAN` table, `/pricing`'s AI section (`services`, proof link) and `LEAD_PRICE`. While the new page is held, `/pricing` names those Offers by name only. Cleaner once the page is open.
3. **A new row** (for example an assistant on your data by text and voice, in Malayalam or English): the `PriceId` union, a `row()`, `PRICE_SECTION`, `/pricing`'s table, the tests ("21 prices" twice), and possibly N3's line (`ai-automation-cost-india` prints "a logged workflow from ₹25,000, a WhatsApp chatbot from ₹50,000, an AI voice agent from ₹2 lakh") and llms.txt. Pricing is delegated (8 Oct), so the plan may set it. A row only this page prints is also a unique fact.

### 3.5 Slug and title options (measured with the plan's `measure.py`; `site-tools/strings.txt`)

| Option | Title (characters, as rendered) | Comment |
|---|---|---|
| `/services/ai-agent-development` | "AI Agent Development Company in Calicut, Kerala" (47; renders with the suffix at exactly 60) | matches the Build slugs (`crm-development`, `erp-development`, `app-development`) and the measured build phrase "ai agent development" (100 to 1K India). My pick for (a) (assumption) |
| `/services/ai-agents` | same title | shorter. The word "agents" alone sits next to C6's "ai agents for business" |
| `/services/ai-voice-agents` | "AI Voice Agent Development in Calicut, Kerala" (45; renders 58) | the IT plan's parked page (§5.13); voice only; its gate (a third voice build and a build phrase at 100 to 1K) failed in round 2 |
| voice-led | "AI Calling Agents and Receptionists in Calicut, Kerala" (54; renders alone) | chases the 1K to 10K pair directly; only if the SERP stage finds service pages for them |

- H1 "AI agent development company in Calicut, Kerala" (47).
- Meta (159): "AI agent development company in Calicut, Kerala: calling agents, WhatsApp agents and Malayalam assistants on your data, by the team behind Xale AI. Talk to us."
- Question H2 (64), a shape no sibling uses: "Which calls and chats can an AI agent take before a person does?"

All pass the dash, "best", "top", "#1" and "studio" checks.

### 3.6 Risks of (a) beyond the gate

- **A held page in the site's lists.** It shows on the home bento and the `/services` hub, which list every service, until SpiderWorks 24b-2 ("held-out pages off site-wide lists", D53k) lands. The stat reads 18.
- **One home per proof forces a second rewrite.** The AI page has to hand over Xale AI's assistant, the telecaller and the voice deliverable, keeping one plain sentence each. That reworks copy push 25 just reviewed.
- **The receptionist story splits.** It stays on the AI page (not a `proofGate` page) until G27d, while "ai receptionist" is a target of the new page.
- **Cannibalisation.** "ai development company", "ai chatbot development company" and "ai agent development company" move in SEO-KEYWORDS from the AI row to the new row; the AI page keeps workflows, WhatsApp automation and "ai automation company".
- **Rule 7** has to change first (§2).

---

## 4. (b) `/services/ai-automation` as the AI agents page

### 4.1 Why it fits now

- **No new URL:** no pace-rule slot, no 80% line, no new tile, no stat change.
- **Not gated:** the page is an older pillar with no `proofGate` ("open unless held"). SEO-PRACTICES §2.3's fallback is exactly this ("an H2 or a post").
- **Already the home of the proof:** push 25 makes it the home of Xale AI's assistant ("AI assistants on your own data", with the film link), Xale's telecaller (the voice deliverable) and Skymark's receptionist (a note). The founder's new facts and the real screens join them there.
- **Round 2 already decided it:** "The AI automation page stays its home", and N37 already puts the WhatsApp AI agent FAQ there.
- **Little ranking to lose:** live and indexable, but not in Google's top 10 for "ai automation company in kerala" or "ai development company in kerala" (Cowork's Google read, 9 Oct 14:26 to 14:27). Not in the top 50 for AI automation searches on 7 Oct. Whether Google has indexed it is unknown: indexing was requested 7 Oct; check-up 3 didn't inspect it.

### 4.2 What changes (a rewrite at constant length)

Simulated with `site-tools/draft-b-sections.txt` (469 words):
- **Remove or merge** about 435 words: "AI assistants on your own data", "Reports that answer back", the voice deliverable, "Do you build AI agents and chatbots?", "How do we start?" (the process says it), "What do you need from us?" and the Malayalam FAQ.
- **Replace** them with agent deliverables: calling agents (Xale's telecaller in xale.in's words, plus the TRAI and DPDP line); receptionists (Skymark as D66 words it); WhatsApp AI agents; Malayalam assistants on your data (the founder's facts, labelled, "ai business analytics" and "malayalam ai chatbot" once each, naturally); agents that draft automations.
- **FAQs:** "Do you build WhatsApp AI agents?" (N37) and "Can an AI agent talk in Malayalam on a phone call?".
- **Proof:** the two real screens under "Work that proves it." The made-up `ai-step-approval` sample stays only if the page holds 10.5 screens at 390 with push 25's phone fold. Two real screens and a sample on one page need captions that leave no doubt which is which.
- **Result:** about 1,750 to 1,780 visible words (1,743 today). A naive append reaches **3,089**. The AI page's unique facts rise (Rust, 8 October 2026, WhatsApp Business Platform, app.xale.in), so it stays at 10 or more.

**Title and H1** (house rule: the H1 carries the primary keyword and the title's place):
- **(b1) Keep** "AI Automation Company in Calicut, Kerala" and the H1. Agents go in the meta (measured 157: "AI automation company in Calicut, Kerala: AI agents that take calls, answer on WhatsApp and reply in Malayalam, from the team that built Xale AI. Let's talk."), the capsule, the deliverables under the existing question H2 ("Which jobs can an AI development company in Kerala take off your team?") and the FAQ questions. The service template has no slot for a second agent H2 without a template change.
- **(b2) Retitle** to "AI Agent and Automation Company in Calicut, Kerala" (50; renders alone), H1 "AI agent and automation company in Calicut, Kerala" (50), meta (155): "AI agent and automation company in Calicut, Kerala: calling agents, WhatsApp agents and Malayalam assistants, from the team that built Xale AI. Let's talk." This uses push 25's condition for retitles: on the build day, the page's own Search Console row shows no top-20 position and fewer than 20 impressions in 28 days. It is a logged primary-keyword change (PRACTICES §10), and K50's exact phrase leaves the title.

### 4.3 Risks of (b)

1. **One URL, two intents** (automation and agents): Google may rank it for neither head. Mitigation: agents lead the deliverables; workflows stay as the method.
2. **Weak for the 1K to 10K searches.** A section won't rank for "ai receptionist" or "ai calling agent" heads. Posts IT16 and IT17 carry them as guides, if the SERP stage finds guides or mixed results there.
3. **Phone length:** push 25 measured this page at 11.05 screens at 390 before its fold; the audit's budget is 10.5. Real screens must sit inside the fold.
4. **Churn:** a second rewrite within about two weeks of push 25's reviewed copy. Re-run the sweep (Skymark only "we have in place"; never "AI" beside the quotation module; Xale labels).
5. **A later dedicated page moves the agent intents a second time.** Under (b1) the move is cheap (sections and FAQs); under (b2) the title moves back. If (a) is the long-term plan, prefer (b1).
6. **Visual identity:** the poster word "Automated.", the hero word "workflows", the home tile, `NAV_WORDS` and `serviceArt` say workflows. Optional small edits in five files under (b2).

---

## 5. (c) Pages and posts that would need a link or a wording change

Line numbers: `services.ts` and the pages as in the push 25 worktree; posts as on `redesign/midnight`. Re-derive each "Old" string after push 25 merges. "Optional" means a stronger internal link, not a correctness fix.

### 5.1 Pages (`src/content/*.ts`, `src/app/*`)

| Where | Today | (b) AI page is the agents home | (a) a new agents page |
|---|---|---|---|
| `/services/ai-automation` (`services.ts` 1332 to 1471) | meta, summary, 7 deliverables, 10 FAQs, Skymark note, sample | the rewrite of §4.2; meta, capsule, maybe title and H1 | cut back: voice deliverable, assistant deliverable and agent FAQs become one-sentence pointers to the new page; the Skymark note stays until G27d; "Pairs well with" names the new page |
| `/services/crm-development`, "AI features" (902 to 905) | "AI voice agents, and the AI receptionist … are covered on our AI automation page" (no link) | wording: "AI agents" in place of "AI voice agents" (optional) | re-point the sentence to the new page (add a link) |
| `/services/erp-development`, "AI on your ERP data" (1193 to 1197) | "Voice agents and AI receptionists … are part of our AI automation work" → `/services/ai-automation` | none, or "AI agents" wording | re-point to the new page |
| `/services/custom-software-development`, "AI integrations" (1029 to 1033) | "… as Xale AI does … and we can automate the work around it" → AI page | none | optional second link for the assistant |
| `/pricing` (`page.tsx` 168 to 184, `GLANCE` 231) | H2 "What are our AI automation prices?", proof "Xale's telecaller…" → AI page | H2 "What are our AI agent and automation prices?" (measure it); proof line names the Malayalam assistant | proof link to the new page; `services`, `GLANCE` row; prices per §3.4 |
| `/digital-marketing-agency-kerala` (`locations.ts` 61 to 63) | "an AI assistant … should answer in Malayalam…" → "AI assistant" link to the AI page | none | re-point to the new page |
| `/business-consultation` (`page.tsx` 141) | link "AI automation" | none | optional "AI agents" link |
| `/people/althameem-ali` (`profile.ts` 340 to 352) | AI topic links the AI page, C6, C8, N3, CP1 | none | optional link to the new page |
| Home FAQ (`company.ts` 58) | "… custom CRMs, software and AI automation." | optional "AI agents and automation" | add "AI agents" |
| `/case-studies/xale` (`case-studies.ts` 686 to 695, 766) | services include `ai-automation`; "Xale AI answers questions from your own data, in Malayalam or English" | optional: one labelled line on live daily use (reported by our team) | `services` += the new slug (its first subject); the same line |
| `/case-studies/skymark-education` | no AI claim (push 25) | none until G27d | none until G27d |
| `/services/saas-explainer-videos` (`saas-videos.ts` 86 to 107) | Xale AI films ("Who made the most calls this week?") | none | optional link from the film captions |
| Blog category "crm-and-automation" (`category-meta.ts`) | `services: ["crm-development", "ai-automation"]` | none | += the new slug |
| llms.txt | a line per service; IT prices from `LEAD_PRICE` | automatic (from `short`) | automatic; `LEAD_PRICE` entry |
| `/web-design-company-calicut`, `/services/web-development` | N37: the three Calicut wordings once each | same | same |

### 5.2 Posts (each edit to a published post gets `updated` and a changelog line)

| Post (slug, date, keyword, category) | Today | (b) | (a) |
|---|---|---|---|
| C6 `ai-agents-for-business` (7 Oct; "ai agents for business"; crm-and-automation) | disclosure, line 16: "we are an [AI automation company in Calicut](/services/ai-automation)"; "rules before agents" | optional anchor "we build AI agents and automations" | **re-point the first money link to the new page.** Keep its honest "rules first" advice consistent with the page |
| CP1 `how-to-use-ai-in-business-operations` (**publishes 15 Oct**; "how to use ai in business operations") | line 16 money link "workflows with AI where it pays" → AI page; its Xale AI section already describes the Malayalam voice call as xale.in does | optional: one sentence and a link in its Xale AI section. An edit after 15 Oct is an update | the same link to the new page |
| C3 `whatsapp-ai-chatbot-business` (7 Oct; "whatsapp ai chatbot for business") | line 56 "our [AI automation](/services/ai-automation) service covers" | none (the page's WhatsApp AI agent FAQ links C3, not the reverse) | re-point line 56 |
| C8 `llm-integration-guide` (7 Oct; "llm integration") | line 40 "[AI assistants on a business's own data](/services/ai-automation)" | none | re-point line 40 |
| `dpdp-compliance-checklist` (7 Oct; "dpdp compliance checklist") | line 75 "If an [AI assistant](/services/ai-automation) handles the first reply…" | none | re-point line 75 (its calls section suits the calling agent) |
| N3 `ai-automation-cost-india` (7 Oct, updated 10 Oct by push 25; "ai automation cost in india") | line 16 prints our AI prices (push 25) | only if a price row or figure changes (the price lint reads N3) | same |
| C1 `ai-in-crm` (7 Oct; "ai in crm") | line 100 "[workflow automation](/services/ai-automation)" | none | none |
| C7 `ai-in-erp` (7 Oct, updated 10 Oct by push 25; category moves to software-erp-and-apps) | line 125 "[automated workflow](/services/ai-automation)"; assistant and agent table | none | none (optional link where it defines an agent) |
| `ai-lead-scoring` (7 Oct; "ai lead scoring") | line 113 "[automated nurture sequence](/services/ai-automation)" | none | none |
| `scalable-crm-lessons-xale` (7 Oct, updated 9 Oct; "how to build a scalable crm") | line 92 "Xale AI answers … in Malayalam or English"; links C6 and C1 | none | optional link at line 92 |
| `whatsapp-crm-guide` (29 Sep, updated 4 Oct; "whatsapp crm") | line 126 "[WhatsApp automations](/services/ai-automation)"; Meta Business Agent lines 66 to 77 | none | none (optional "WhatsApp AI agent" link) |
| B11 `custom-software-development-cost-india` (category moves in push 25) | line 111 "[AI automation](/services/ai-automation)" | none | none |
| CP3 `how-to-scale-a-service-business` (11 Oct), CP4 `how-to-scale-a-small-business` (17 Oct), CP8 `crm-implementation` (16 Oct), E6 `coaching-centre-marketing-strategy`, `saas-explainer-video-examples` | mention Xale AI or the telecaller as xale.in describes them | none | none (register row lists them) |

**New posts in push 27 or soon after** (N37 and T21), each a URL in the weekly budget:
- **IT16:** AI receptionist, what it does and costs. Needs Skymark's register row and G27d.
- **IT17:** AI calling agents, using the "AI calling agent" wording.

Both carry TRAI and DPDP primary sources read on the day (critic proof 14), and each puts its first money link on the agents home: the AI page under (b), the new page under (a). They must not take "ai agents for business" from C6 or "whatsapp ai chatbot for business" from C3.

---

## 6. (d) Files push 27 would touch, and the clashes

### 6.1 Push 27's files (T21 plus N37), by option

- **Both options:**
  - **Code:** `src/content/services.ts` (ai-automation; pointer sentences on crm, erp and software; web-development for N37); `src/content/types.ts` (real-screen type, `ProofNote.subject`); `src/components/art/RealScreen.tsx` (new); `src/app/services/_components/ServiceWork.tsx` (render and fold real screens); `src/lib/gates.ts` (subject key); `scripts/lib/it-lint.mjs` and `scripts/seo-lint.mjs` (the real-screen check); `scripts/agent-tools/it-lint-negatives.mjs` and `scripts/it-services.test.mjs`.
  - **Images:** `public/screens/*.webp` (new) and an image script; `src/app/pricing/page.tsx` (the AI section's line).
  - **Content:** `src/content/prices.ts`, `src/lib/offers.ts` and the tests only if a row or service moves; `src/content/city-pages.ts` (N37 Calicut wordings); `src/content/case-studies.ts` (Xale line; Skymark only after G27d); `src/content/reading.ts`.
  - **Posts:** B14 `custom-erp-vs-odoo-zoho.md` (N37 rekey and retitle; re-run the vendor posts' h2-family and overlap check, B14 against IT3, A6 and IT2); C24 `outsource-software-development-india-uae.md` (H2); new IT4, IT5, IT16, IT17 as scheduled; the post edits of §5.2; `scripts/routes.json`.
  - **Docs:** CONSENT-REGISTER (Xale AI row: the live-use and Rust lines "reported by our team"; a real-screens section); SEO-KEYWORDS (AI row, rule 7, B14, Calicut rows); SEO-BLOG-PLAN; `launch/rank-tracker.csv`; TASKS; the AI regex wherever CW6 reads it; `docs/research/ai-agents-2026-10-09/` (new).
- **(a) adds:** `site.ts`, `ServicesBento.tsx`, `ServiceVisual.tsx`, `project-meta.ts`, `markets.ts`, `cta-asks.ts`, `looks.ts`, `HeroWall.tsx`, `Included.tsx`, `service-meta.ts`, `[slug]/page.tsx`, `work-slides.ts`, `category-meta.ts`, `locations.ts`, `business-consultation/page.tsx`, `people/_lib/profile.ts`, `company.ts`, and `EXPECTED_PROOF` and `IT_SERVICE_SLUGS`.

### 6.2 Clash table

| File | Push 25 (final fix; live this evening) | Push 26 (logistics; cut after push 25 merges, about 4.75 to 5 days) | N37 (inside push 27) | Push 27's change |
|---|---|---|---|---|
| `src/content/services.ts` | owns every IT entry | `relatedIndustries` on web, software, UI/UX, app, IT support, AI video and branding; one FAQ each on app and software | ai-automation (WhatsApp AI agent FAQ), web-development (Calicut wordings) | ai-automation; pointers on crm, erp, software; (a) a new entry. **Same entries as push 26 on software and web: merge by hand** |
| `src/content/types.ts` | `ServiceSlug`, `ProofNote`, `SampleArt`, fields | `IndustrySlug`, `IndustrySection`, `Industry.sections` | | real-screen type, `ProofNote.subject`; (a) `ServiceSlug`. Separate blocks |
| `src/lib/gates.ts` | `serviceProof`, `serviceIndexable` | `HELD_INDUSTRIES`, `industryIndexable` | | `serviceProof` subject key. Separate functions |
| `scripts/lib/it-lint.mjs` | the file | `pricePagePath` += `/industries/logistics` | | the real-screen check; (a) `IT_SERVICE_SLUGS` |
| `scripts/seo-lint.mjs` | the IT block | `H2_FAMILIES`, page and post pairs | the h2-family re-run for B14 | the real-screen wiring; (a) `EXPECTED_PROOF`. Separate blocks |
| `scripts/routes.json` | appended | appends 4 routes | new post slugs | **both append at the end: a certain textual conflict (trivial)** |
| `src/content/reading.ts` | ERP and app picks | `industries.logistics` | | the AI page picks; (a) a new block |
| `src/app/work/_components/project-meta.ts` | `SERVICE_FALLBACK` | `INDUSTRY_FALLBACK` | | (a) only |
| `src/content/case-studies.ts` | services lists | ZAJEL's `industry` | | Xale's line; (a) Xale's `services` |
| `src/content/locations.ts` | Dubai and GCC services lists | Dubai and GCC `industries` | | (a) the Kerala page's link |
| `src/app/pricing/page.tsx`, `prices.ts`, `offers.ts`, tests | the files | none | | the AI section; rows per §3.4 |
| `ServiceWork.tsx`, `[slug]/page.tsx`, `looks.ts`, `ServicesBento.tsx`, `ServiceVisual.tsx`, `markets.ts`, `cta-asks.ts`, `service-meta.ts`, `work-slides.ts`, `site.ts`, `category-meta.ts` | push 25 edited each | none | | (b) `ServiceWork` only; (a) all |
| Docs: CONSENT-REGISTER, SEO-KEYWORDS, SEO-BLOG-PLAN, rank tracker, TASKS | push 25 rows | push 26 rows, SEO-PRACTICES §2.1, scorecard | rows | rows. **IDs:** push 26 takes D69 to D73, G29a to G29k, N41 to N44, K28, rank K154 to K170, P04 and P05. Push 27 starts at D75, G31, N45, K29 (known issues), rank K171 and P06. D74, G30 and N37 are taken |
| `scripts/mobile-audit.mjs`, `og/pageCard.tsx`, `buyer-lint.mjs`, `segments.test.mjs`, the industry files | | push 26 only | | none |

### 6.3 Sequencing rules that follow

1. **Never build in `.claude/worktrees/it-25`.** Push 27 is cut from `redesign/midnight` after push 25 merges, in its own worktree, and re-derives every "Old" string from the merged files. Push 25's uncommitted final-pass edits can still move line numbers.
2. **Push 26 and push 27 share files in separate blocks**, except `routes.json` (append) and the docs' ID ranges. Use the rule the logistics plan uses for 24b: whichever merges second rebases. The IT plan wanted its next IT push to wait for 24b's first cut (both touch `seo-lint.mjs`). That is a merge-order preference, not a blocker.
3. **Under (b), push 27 adds no URL,** so its deploy isn't held by the weekly budget. Its posts (IT4, IT5, IT16, IT17) are, and IT goes first (D68).
4. **N37's WhatsApp AI agent FAQ goes on the agents home only:** the AI page under (b), the new page under (a). Never both.

---

## 7. (e) Effort, one build lead on the 8 GB Mac

The IT plan's measured model: about half a working day per post, and 1 to 1.5 days of build and checks per release. Heavy jobs (snapshot builds, muted browser passes) run at most two at once, through `scripts/agent-tools/heavy`, never in the repo root, with the Mac on power. Image cropping with sharp is a light job.

| Work | (b) days | (a) days |
|---|---|---|
| Docs-only commit (the AI agents plan and research) | 0.25 | 0.25 |
| Real screens: crop and blur script, two WebP, the founder's look at the blur | 0.25 to 0.5 | 0.25 to 0.5 |
| `RealScreen`, its type, lint, negatives and tests; the gate's subject key and test | 0.75 | 1 (plus `EXPECTED_PROOF`) |
| New slug plumbing (about 20 files), a ten-tile Build band, checked at 390, 768, 1280 and 1440 | 0 | 1 to 1.5 |
| Copy: the AI page rewritten at constant length (b), or a new page of about 1,200 to 1,400 words with 5 or more own facts plus the AI page cut back (a); pointer sentences; `/pricing`'s AI section | 1 to 1.25 | 1.75 to 2 |
| Prices (a row or a service move), Offers, tests, N3's line | 0 to 0.5 | 0.25 to 0.5 |
| Post links and wording (§5.2), each with `updated` and a changelog line | 0.25 to 0.5 | 0.5 to 0.75 |
| Registers and docs (rule 7, the AI row, rank rows from K171, TASKS, the AI regex) | 0.5 | 0.5 to 0.75 |
| Snapshot build, lint, muted browser pass (AI, CRM, ERP, `/pricing`; (a) also the new page, home and `/services`), the 10.5-screen and LCP checks, deploy, live curl audit, IndexNow | 0.75 to 1 | 1 |
| **T21 total** | **about 4 (3.5 to 4.5)** | **about 7 (6.5 to 8)**, and the page stays noindex until §3.2's gate and the 80% line or a waiver |
| N37's other items: B14 rekey and retitle with the h2-family re-run (0.5), Calicut wordings (0.25), C24 H2 (0.1), IT4 (0.5 to 1), IT5 (0.5 to 1) | 2 to 3 | 2 to 3 |
| IT16 and IT17 (TRAI and DPDP primary sources; xale.in re-read; Skymark row for IT16) | 1 to 2, scheduled months 2 to 3 inside the budget | same |
| The IT plan's old "push 26" outline, now push 27's: the vendor-post H2-family and 120-day freshness lints, IT7, IT10, IT11, IT6, C23 and C24 refreshes (IT4 and IT5 overlap N37's) | 3 to 4 (the plan's own figure) | same |
| **Founder** | about 30 minutes: rule 7, (a) or (b), the retitle, workspace and blur (G31a), the model picker (G31b); G27d and G27e unlock (a) | same |

**Suggested split:** push 27a is T21 plus N37's page edits (about 4.5 to 5.5 days for (b)); push 27b is the posts and lints (budget-paced). This keeps the AI work from waiting on the post queue. With agents drafting in parallel, 27a is about 2 elapsed days (assumption, from pushes 22 and 23's pace).

---

## 8. Decisions and questions this stage would put to the founder (proposed IDs, next free)

- **D75:** Push 27 makes `/services/ai-automation` the home of AI agents (b), not a new page now? Default: yes. A new page opens later at its gate.
- **D76:** Amend rule 7: marketlube.in may target the AI agent build and hire searches; xale.in keeps "ai crm", "ai telecaller" and "Xale AI". Default: yes (the founder, 9 Oct 16:10).
- **D77:** Retitle the AI page "AI Agent and Automation Company in Calicut, Kerala" (b2) if its Search Console row allows on the build day? Default: no. Keep the title (b1) while a dedicated page is still planned.
- **D78:** A price row for an assistant on your data by text and voice, in Malayalam or English (§3.4)? Default: no new row; the `ai-assistant` detail line names text and voice.
- **G31a:** Whose workspace are the screenshots from? Default: blur the staff name and the call count, and never name the customer.
- **G31b:** May the model picker ("Gemini 2.5 Flash") show in the published panel? Default: visible in the screen, never named in copy (D19).
- **G27d, G27e, G27k (existing):** the answers that open (a)'s gate (§3.2).

---

## 9. Could not verify, and assumptions

- **Lint figures** come from push 25's 15:47 snapshot. Its final pass (16:21 commits and uncommitted edits) may move unique-fact counts by a few. Re-run `site-tools/facts.mjs` on the final snapshot (it takes a `.next` path).
- **The simulations** use plain-text drafts (`site-tools/draft-ai-agents.txt`, `draft-a-with-handover.txt`, `draft-b-sections.txt`). They are lint inputs, not reviewed copy, and contain claims nobody has checked. Two examples: what Meta allows for WhatsApp AI agents, and how the Indian call rules apply. Real counts depend on the template text around the copy; template modules are excluded from both checks.
- **Indexing** of `/services/ai-automation` is unknown (requested 7 Oct). Its Search Console row was not read.
- **Search intent** of "ai calling agent", "ai receptionist" and "malayalam ai chatbot" on Google was not read by this stage (the SERP stage's job). §0's recommendation leans on round 2's verdicts and the low "malayalam ai chatbot" bids. If Google shows Kerala service pages for the 1K to 10K pair, (a) gains weight, but the gate is still unmet.
- **Founder-reported, label "reported by our team":** Xale AI live for customers and used every day, text or voice; the Rust backend. Not on xale.in on 9 Oct, 16:16 IST.
- **Whether Skymark's receptionist is Xale's feature** (G27d) decides whether it can ever be a second subject.
- **Effort figures** use the IT plan's measured model (pushes 22 and 23). The elapsed estimates assume agents in parallel.
- **Slug and title picks** in §3.5 and the rule 7 wording in §2 are my proposals, not decisions.

## Files written by this stage

- `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/ai-agents-plan/site.md` (this report).
- `…/ai-agents-plan/site-tools/`:
  - `facts.mjs`: push 25's unique-facts and overlap checks over a snapshot, with `APPEND` and `REMOVE` simulation;
  - `htmltext.py`: a text extractor for saved pages;
  - `strings.txt`: the measured titles and metas;
  - `draft-*.txt` and `handover.txt`: simulation inputs;
  - `live-ai-automation.html`: the one curl, 9 Oct.

The test crops of the screenshots were deleted, because they showed the staff name.
