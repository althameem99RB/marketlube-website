# AI agents on marketlube.in: site fit and build constraints (T21, push 27)

**Written 9 Oct 2026, 16:20 to 16:50 IST; brought up to date 18:10 to 18:45 IST, after the 16:55 pause.** Research only: nothing in `/Users/althameem/Marketlube website`, its worktrees, the live site or any account was changed. Web requests: one `curl` of `https://marketlube.in/services/ai-automation` (9 Oct, 16:33 IST) to confirm the live title and robots tag; none in the update. xale.in was not fetched by this stage; its wording is read from the sibling stages' saved copies (`ai-agents-plan/raw-xale/`, 16:16 IST) with a text extractor (`site-tools/htmltext.py`). The 16:46 version is kept at `site-tools/site-1646.md`.

**What the update changed**
1. **Lint figures re-run on push 25's final snapshot** (`scratchpad/it-fin-vb/.next`, built 16:49 to 16:53). Same verdicts: the AI page has 10 unique facts, the software page 6 (one above the floor of 5), and the worst sibling overlap is 3.6% (the limit is 20%).
2. **A new push 25 test binds the prices** (commit `e1aeeee`): every price a service page offers in its JSON-LD must be printed on that page, in rupees and in dirhams (§3.4).
3. **Two gaps for a held new page** (option a): the post linter's `GATED` list and the held-link rule in `LinkedText` don't know a `proofGate` page held by its proof count. So posts and pages re-pointed to it would link a noindex page, and nothing would fail (§3.1, §3.6).
4. **Phone length:** after push 25's phone folds, the AI page measures 9.94 screens at 390 px against a 10.5 budget. The portrait panel screenshot (about 0.85 screens at full width) must sit inside the "More proof" fold on phones (§4.3).
5. **Corrections:** the (b) simulation (the rewrite keeps 1,735 words; appending the (b) sections gives 2,212; appending a whole agents page gives 3,089); the CP4, CP8 and E6 row; N3's link lines; the IT plan's outline release (N30, numbered when it is cut, not push 27); the crop boxes (now the proof stage's).
6. **Push 26 rows** re-read from the logistics plan's revision 2 (16:51), filed in TASKS at 18:12 (`6efaa0c`). It shares more files than revision 1 did (`validate-posts.mjs`, `LinkedText.tsx`, `app/layout.tsx`, `mobile-audit.mjs`). C23's fix is no longer push 26's: it landed in push 25 (`5b5cbc5`, 18:08). Cut A builds after 24b's first cut, or from 26 Oct.
7. **IDs:** D74 was merged into D50 and retired, so D75 is still the next free decision. G29a to G29l are the logistics plan's (§6.2).
8. **Cross-checked with the sibling stages** (`serp.md`, `demand.md`, `facts.md`, `proof.md`). "ai calling agent" and "ai receptionist" are product searches on Bing and DuckDuckGo. The Kerala builder searches are service searches that the AI page already owns. xale.in already names Xale AI's model sources. This strengthens (b) and moves two defaults (D77, G31b).

**State read**
- **Push 25:** worktree `.claude/worktrees/it-25`, branch `content/it-services`, HEAD `5b5cbc5` (18:08:55, C23's air cargo fix), working tree clean at 18:10. TASKS (18:15): its two reviewers re-run, then the release. The final snapshot `it-fin-vb` has the same `src/`, `scripts/` and `docs/` as HEAD except `uae-e-invoicing.md` (C23), a post outside the IT lints' sibling set. Lint figures come from push 25's own functions (`scripts/lib/it-lint.mjs`, `buyer-lint.mjs`), run through `site-tools/facts.mjs`. Phone figures come from push 25's own audit output (`scratchpad/it25f-final-m/m390.json`, 16:44).
- **Live:** `redesign/midnight` at `6efaa0c` (18:12:27; docs only since `52e34dc`): pushes 22 and 23, 16 services, "Services" stat 16, `serviceIndexable` = open unless held, and no `ProofNote`, `SampleArt`, `proofGate` or `prices.ts` yet. Live `/services/ai-automation` (16:33) answers 200 with `<title>AI Automation Company in Calicut, Kerala | Marketlube</title>`, `index, follow` and a canonical to itself, and has none of push 25's changes.
- **Push 26 (logistics):** `docs/research/logistics-2026-10-09/plan.md` (identical to `scratchpad/logistics-plan/plan.md`), §9 and §10.1.
- **Docs:** the IT plan (revision 2 with its round 2 line), the round 2 README and CSV, round 1's `volumes-708.csv`, the founder answers (rounds 1 to 3, the follow-up and the screenshots), CONSENT-REGISTER, SEO-KEYWORDS (live and push 25's), SEO-PRACTICES, CONTENT-AUTHORING, MOBILE-DESIGN-PLAN, `launch/scorecard.md`, TASKS (T21, N28, N29, N37, the ID line), and the SpiderWorks action plan (24a and 24b).

**Labels:** "(assumption)" marks what I could not check. Volumes are Keyword Planner ranges. "Subject" means a distinct proof subject, as `serviceProof()` is meant to count it.

---

## 0. The answer in one screen

**(a) A new service page (`/services/ai-agent-development` or `/services/ai-agents`) can be built the way push 25 built `erp-development`.** It touches about 20 files (§3.1). With fresh copy it would pass the overlap and unique-facts lints. Simulated on push 25's final snapshot: 1.3% overlap with the AI page, and 7 facts of its own against a minimum of 5, once the voice deliverable moves over. **It cannot open to search today:**
1. **Gate:** a new service page carries `proofGate: true`, which needs 3 distinct subjects. Counted honestly, it has **1**: Xale AI. Its assistant, telecaller and chat-built automations are modes of one product; the screenshot shows Assistant and Telecaller as two toggles on one screen. Skymark's receptionist may not sit on a `proofGate` page until G27d (IT plan §8, item 6). ReelsBuddy's quotation tool isn't AI until G27e. And no AI agent built for a client outside Xale, and no WhatsApp AI agent at all, is on file (proof stage).
2. **Search:** SEO-PRACTICES §2.3 asks for four things: a distinct intent, dedicated pages ranking for it, 3 or more real proof points, and 700 or more words. Otherwise it is "an H2 or a post". The SERP stage read the 1K to 10K searches as product searches: page 1 on Bing and DuckDuckGo is SaaS products and lists. It read "ai agent development company in kerala" and "ai chatbot development company in kerala/calicut" as service searches whose owner is the AI page. Google's order is unread. The demand stage finds no build wording at 100 to 1K in Kerala; round 3 measures them.
3. **Indexing:** the scorecard holds new money pages until 80% of URLs are indexed (34 of 118 on 4 Oct). Only push 25's three pages have a waiver (D67).
4. **Two code gaps to close first.** (i) `serviceProof()` keys a note by its `href`, so three Xale notes with three hrefs would count as 3 subjects (§3.2). (ii) A page held by its proof count is missing from the post linter's `GATED` list and from `isHeldHref`. Links re-pointed to it would go to a noindex page with no failure (§3.1).

**(b) Making `/services/ai-automation` the AI agents page fits every rule now.** It adds no new URL, so it needs no slot in the weekly budget, no 80% line, no tile and no change to the stat. The page has no `proofGate`. It is already the home of Xale AI, Xale's telecaller and Skymark's receptionist, and round 2 says "The AI automation page stays its home". It has to be a **rewrite at constant length**: the agent sections (469 words, simulated) replace the 14 blocks they overlap (477 words), and the page stays at 1,735 visible words (1,743 today). Appending them instead gives 2,212 words, and appending a whole agents page's copy gives 3,089. Main risks:
- one URL serving two intents;
- a title without "agent" unless it is retitled (D77);
- the phone budget (9.94 of 10.5 screens at 390 today);
- a second rewrite of copy that push 25 only just finished.

**Recommendation (for the plan stage to weigh):** in push 27, do (b). Add the real screens, the WhatsApp AI agent FAQ (N37) and two one-owner fixes: IT16 owns "ai receptionist" and IT17 owns "ai calling agent". Retitle under push 25's condition (D77). Keep (a) as a gated follow-up that opens only when all of these hold:
- G27d, plus G27e or G27k;
- a build wording at 100 to 1K in round 3;
- Google showing dedicated service pages for that wording;
- 80% of URLs indexed, or a founder waiver.

Don't ship (a) noindex now. It would add an 18th service to the stats, a tenth Build tile to the home grid and to the `/services` hub and its ItemList JSON-LD (all list every service until 24b-2), and noindex link targets, all for a page held out of search.

**(e) Effort, one build lead on the 8 GB Mac:** (b) about 4.25 working days (3.5 to 5.25). (a) about 6.75 (6 to 7.5) to build, plus 0.75 to 1 at its opening. N37's other items add 2 to 3. §7 suggests splitting the work into 27a (pages) and 27b (posts, paced by the budget).

---

## 1. What the founder's screenshots prove, and what showing them takes

**Seen in the two files** (`source-media/xale-ai/`, git-ignored; viewed with the Read tool):
- `xale-ai-voice-malayalam-2026-10-09.png` (3360 × 2100) shows Xale AI's live voice screen on app.xale.in, "live voice · Malayalam · 0:15". It has the Assistant and Telecaller toggles, a "≡ 3" button, a Malayalam language button, the orb, "listening, speak", the spoken question, and an answer naming a staff member and "132 calls". Also visible: the Chrome tabs, the URL bar, the "'Claude' started debugging this browser" banner, the macOS menu bar and the dock.
- `xale-ai-panel-2026-10-09.png` (934 × 1612) shows the Xale AI panel: Malayalam, Clear, the model picker ("Gemini 2.5 Flash"), Voice, Telecaller and mute, "Ask Xale AI", the Analytics, Build automations and Learn the CRM prompts, the input and the hint line. A client dashboard strip sits at the left edge ("Pre Visa 530", "Leads that rea…").

**Crop and blur:** use the proof stage's checked boxes (`proof.md` §5.1 and §5.2; previews in `proof-media/`):
- **Voice screen:** crop x 6, y 350, 3,348 × 1,575. Then blur two boxes inside the crop: the name at x 1,772 to 1,948 and the count at x 2,052 to 2,148, both at y 1,138 to 1,214.
- **Panel:** crop x 138, y 24, 786 × 1,576. Nothing to blur.

This stage's own test boxes agree within about 12 pixels. They were: voice crop y 358 to 1,918, and one blur box at x 1,780 to 2,150 and y 1,495 to 1,555 in original pixels; panel crop x 140 to 934. The proof stage's blur boxes are taller, so prefer them. This stage's test crops were deleted, because they showed the name.

**Already public on xale.in, so it can be quoted "as xale.in describes it":** xale.in/ai-crm ("Updated 8 October 2026 · By Arjun CV, Founder, CTO & Director") says:
- "Talk to Xale AI in Malayalam or English, ask your own CRM data by chat, run reports, let it draft your automations, and transcribe calls on demand."
- "A live voice call in the web CRM. Malayalam by default, English on a click. Interrupt it mid-sentence, read the live transcript…"
- Call counts and the top-caller ranking cover the whole workspace. That is the screenshot's question.
- Telecaller mode: "Malayalam in a Kozhikode and Malabar flavour or standard Malayalam".
- "Models come from Anthropic, Google Gemini or OpenRouter, managed by Xale." (also /xale-facts and /llms.txt). So the picker's "Gemini 2.5 Flash" shows nothing xale.in doesn't already say. It shows the model picked for that chat session, not the one that runs the live voice call (facts stage §0).
- Xale AI is on every Xale plan (xale.in/pricing; proof stage AG-P7). That is the public form of "live for Xale's customers today". Answering by text or by voice is public too.

**Founder-only, so it carries "reported by our team":** Xale's customers use it every day, by text or by voice, whichever the user picks; and the backend that analyses the data is written in Rust. **Never printed:** "without any delays"; any count or share of customers; customer names beside it. "Built for fast answers on large call and CRM logs" is the checkable wording.

None of the 15 xale.in pages the sibling stage saved mentions Rust, says Xale AI is used every day, or gives its answer speed (re-checked in the update with a whole-word search). The nearest lines are about other things:
- xale.in/platform: "Consultancies run their daily work on Xale" (the CRM as a whole);
- xale.in/crm-reports-analytics: reports are "Near real-time" and refresh "within a few minutes" (reports, not Xale AI's answers).

**What it takes on the site:**
1. **`SampleScreen` can't show them.** Its fixed caption says "Not a client's system, and not one of our own products". Its `<figure>` carries `data-sample="true"`, and push 25's lint fails any `/samples/` image outside such a figure or as a share card. Push 27 needs a new component (for example `RealScreen`) with:
   - a new type: src, alt, caption, `source: "app.xale.in"`, the date, what was blurred, frame and placement;
   - files outside `/samples/`. The proof stage suggests putting them beside the Xale case study's images, so `public/case-studies/xale/screens/` serves both that suggestion and a path the lint can key on;
   - a `<figure data-real-screen="true">` whose caption is the page's own copy (not `data-lint-template`), because it carries facts;
   - the English translation of the Malayalam in the caption or the alt text, with the translation checked by a native reader (proof stage §5).
2. **A new lint** (in `scripts/lib/it-lint.mjs`, wired in `seo-lint.mjs`, with negatives in `scripts/agent-tools/it-lint-negatives.mjs` and tests in `it-services.test.mjs`):
   - every real-screen figure has an alt that doesn't start "Sample screen", and a caption with a date and its source;
   - no file from the screens folder appears outside such a figure or as a share card;
   - every file is listed in an allow list backed by the register.
3. **Register rows:** the ones the proof stage lists in `proof.md` §5.3. That is a §2 row for the Xale AI screenshots (crops, blurred name and count, the label), a §4 note for the blurred staff name, and a §9 note if the workspace is Skymark's. They sit beside push 25's §11 for sample screens.
4. **An image script** (sharp, as `scripts/gen-image-variants.mjs` already uses): crop, blur, WebP under 200 KB, served with `next/image`. This is a light job, not a browser render.
5. **The phone layout:** the panel is portrait, so on phones it sits inside the fold (§4.3).
6. **Two founder questions** (proposed G31a and G31b):
   - **Whose workspace is shown?** The proof stage reads it as very likely a client's: "Pre Visa" is a study abroad stage, and register §9 records that our Xale connector signs in as Skymark's admin. Default: blur the name and the count, and never name the customer.
   - **The model picker:** default now **visible**, because xale.in names Google Gemini as a model source. The copy never names a model for our client builds (D19) and never says "runs on Gemini 2.5 Flash" (proof stage AG-P10).

---

## 2. Search facts that set the frame (round 1 and round 2 files; ranges; SERP and demand stages)

| Phrase | India | Kerala | Top bid India | Read as (SERP stage: Bing and DuckDuckGo, 9 Oct; Google unread) |
|---|---|---|---|---|
| ai calling agent | 1K to 10K | 10 to 100 | ₹401 | product: 6 SaaS products and 4 lists, no Kerala page. IT17 for the long tail |
| ai receptionist | 1K to 10K (+900%) | 10 to 100 | ₹249 | product: 10 global SaaS products. IT16 |
| ai voice agent (round 1) | 1K to 10K | 10 to 100 | ₹302 | product; push 25's rule 7 gives it to xale.in |
| ai development company (round 1) | 1K to 10K | 100 to 1K | ₹248 | hire; the AI page's question H2 owns "ai development company in kerala" |
| ai automation agency (round 1) | 1K to 10K | 10 to 100 | ₹89 | hire; the AI page |
| ai agent development (round 1) | 100 to 1K | 10 to 100 | ₹222 | **a build phrase at 100 to 1K** (India-wide) |
| ai agents for business (round 1) | 100 to 1K | 10 to 100 | ₹387 | C6 owns it (a post) |
| ai telecaller | 100 to 1K | 10 to 100 | ₹432 | Xale's product name; xale.in |
| whatsapp ai agent | 100 to 1K | 10 to 100 | ₹135 | Meta pages, lists and guides; an FAQ on the AI page (N37), no target |
| ai business analytics | 100 to 1K | 10 to 100 | ₹133 | informational (BI vendors, courses); one wording in the assistant deliverable |
| malayalam ai chatbot | 100 to 1K | **100 to 1K** | **₹29** | consumer chat apps; latest month down 99% on three months earlier (demand stage). Proof, not a keyword |
| ai voice agent development, ai voice agent company | 10 to 100 | 10 to 100 | ₹679, ₹351 | the gate the IT plan set for `/services/ai-voice-agents` fails |
| malayalam voice bot, ai crm development, custom ai crm, ai erp development | no data | | | |
| ai agent development company in kerala; ai chatbot development company in kerala / in calicut | not measured | | | service: agency pages (3, 4 and 6 Kerala-based in the top 10), a weak field. Owner: the AI page. Round 3 measures them |

**Ownership today** (push 25's SEO-KEYWORDS, its AI row and rule 7):
- `/services/ai-automation` owns:
  - "ai automation company kerala" (primary);
  - "ai development company in kerala" (the question H2);
  - "ai voice agent development" and "ai receptionist" (the voice deliverable);
  - "ai agent development company" and "ai chatbot development company" (FAQ).
- Posts own C6 "ai agents for business", C3 "whatsapp ai chatbot for business", N3 "ai automation cost in india", C8 "llm integration", C1 and C7.
- Rule 7: "CRM product, AI CRM and AI telecaller product searches belong to xale.in; marketlube.in never targets them … never the product ('crm software', 'ai crm', 'ai voice agent')."

**Push 27 must amend rule 7 and fix two owners** (proposed D76; the wording is my proposal):
- On the AI page, marketlube.in may target AI agent build and hire searches: "ai agent development company", "ai chatbot development company", "ai voice agent development", and Kerala and Malayalam variants such as "ai voice agent kerala" and "malayalam ai voice agent".
- In posts, it may target AI agent guide searches: "ai receptionist" (IT16) and "ai calling agent" (IT17).
- xale.in keeps Xale's product names and the bare product heads: "ai crm", "ai telecaller", "Xale AI" and "ai voice agent".
- **One owner:** "ai receptionist" moves from the AI page's row to IT16's. The AI page keeps the words but not the target. "ai calling agent" is IT17's.

**The Search Console AI regex** (IT plan §9.2) misses six of the new wordings: "ai business analytics", "malayalam voice bot" and "voice bot", "ai phone answering service" and "ai answering service", "ai assistant", "conversational ai" and "ai call center". **Use the demand stage's widened pattern** (`demand.md` §2, safe for Google's regex syntax). Re-tested here in Python, it catches all six and still leaves out "ai video production…", "ai consultant…", "ai seo consultant" and "marketing automation agency". This stage's earlier, narrower pattern is withdrawn. Under (a), the saved Page filter also needs the new slug.

---

## 3. (a) A new service page, the way push 25 added `erp-development`

### 3.1 Every touch point (the ERP slug's footprint in push 25, read file by file)

| Area | File | What a new slug needs | Enforced by |
|---|---|---|---|
| Route | `src/app/services/[slug]/page.tsx` | Nothing for the route: `generateStaticParams` maps `services.ts`, with `dynamicParams = true`, `revalidate = 3600` and robots from `serviceIndexable`. Add `SERVICE_PERSON` (Althameem). A real-screen hero needs a branch beside the `sample` one | typecheck (a Partial map: optional) |
| Types | `src/content/types.ts` | `ServiceSlug` union += the slug; a new real-screen type; `ProofNote.subject?` (§3.2) | typecheck |
| Content | `src/content/services.ts` | the entry: `proofGate: true`, `proofNotes`, `priceIds`, `includedTitle`, `art` and `updated`. While held, also `indexable: false` (see "Post links") | lints below |
| Stat | `src/content/site.ts` | "Services" 17 → 18 (it counts every entry, gated ones too) | the `stats` lint fails otherwise |
| Home grid | `src/components/home/ServicesBento.tsx` | `SPAN` is `Record<ServiceSlug, Span>`, so an entry is mandatory. The Build band was laid out for nine (`BUILD_NINE`, "so its rows close at every width"). Ten needs a new span set and a muted check at 390, 768, 1280 and 1440. The bento lists **every** service, gated ones included | typecheck; layout by eye |
| Home tile | `src/components/home/ServiceVisual.tsx` | `SERVICE_LOOK` is `Record<ServiceSlug, …>`: mandatory (a Xale AI film poster or a colour word, plus `WORD_EM` for a word) | typecheck |
| Work page | `src/app/work/_components/project-meta.ts` | `SERVICE_FALLBACK` is `Record<ServiceSlug, string>`: mandatory | typecheck |
| Share card, places | `src/components/sections/places/markets.ts` | `serviceArt` is `Record<ServiceSlug, …>`: mandatory (it feeds the OG card through `serviceCard`) | typecheck |
| Hero and gallery | `src/app/services/_components/looks.ts`, `HeroWall.tsx`, `Included.tsx` | a `LOOKS` entry, and the slug in both `CURATED` lists. A new service has no work in the feed; the AI page already curates its Xale films | by eye |
| Work section, related | `service-meta.ts` (`PROOF`: the AI page's is `["xale", "reelsbuddy", "diyes"]`; `MORE_PROOF`, `SEE_ALL`, `RELATED`, `CATEGORY`), `cta-asks.ts` (`ASK_BY_SERVICE`, `ASK_ORDER`), `src/lib/work-slides.ts` (`NAV_WORDS`), `src/lib/portfolio.ts` (`SERVICE_CHIP`) | entries: optional for the typecheck, but every IT page has them, and the Work section needs `PROOF` | by eye |
| Sitemap, nav, footer, llms.txt | `src/lib/indexable.ts`, `src/app/layout.tsx`, `Footer.tsx`, `nav-previews.json/route.ts`, `llms.txt/route.ts` | nothing: all filter by `serviceIndexable`, so the page joins them only when its gate passes. llms.txt lists a held page without a link ("Its page is not yet open to search") | `service-gate` lint (sitemap and robots agree) |
| `/services` hub | `src/app/services/page.tsx` | nothing, but its ItemList JSON-LD and pillar lists name **every** service, held or not, until 24b-2 | none |
| **Post links** | `scripts/validate-posts.mjs` | `GATED` = services held with `indexable: false` (read as text) plus a fixed list. A page held only by its proof count is not in it, so a post whose first money link is that page passes. That breaks SEO-PRACTICES §3 ("it must be an INDEXABLE one"). Fix: hold the page with `indexable: false` as well while it waits (then `heldServices()` lists it), and re-point no post until the opening | the gap; no check today |
| **In-page links** | `src/components/ui/LinkedText.tsx` | `isHeldHref` covers held posts and buyer pages (push 26 adds held industries), not held services. Links from the CRM, ERP and Kerala pages would render as live links to a noindex page. Fix: re-point them at the opening, or extend `isHeldHref` (push 26 edits the same function) | none |
| Gate | `src/lib/gates.ts` | `proofGate: true` ("every new service page from now on", per the comments in types.ts and gates.ts); the subject-key fix (§3.2) | `service-gate` lint, `it-services.test.mjs` |
| Lints | `scripts/lib/it-lint.mjs` | **`IT_SERVICE_SLUGS` += the slug, or the overlap and unique-facts checks never read the page.** The list is hard-coded. Price consistency covers any `/services/*` page by itself (`pricePagePath`). Plus the real-screen check | `it-overlap`, `unique-facts` |
| Lints | `scripts/seo-lint.mjs` | `EXPECTED_PROOF` += the slug at its count (else only the generic gate check runs); `PRICE_ALLOW` for any quoted market figure; wiring for the real-screen check | lint |
| Mobile | `scripts/mobile-audit.mjs` | nothing: its `/^\/services\/[^/]+$/` rule holds every service page to **10.5 screens at 390**, each section to 1.3 | audit |
| Routes | `scripts/routes.json` | `/services/<slug>` | validators, audits |
| Reading | `src/content/reading.ts` | `services.<slug>` picks. The AI page's picks are CP1, C6, C8 and N3. Split them (C6, C3, IT16 and IT17 to the new page), or both pages show the same list (the list is `data-lint-template`, so it doesn't affect the lints) | `src/lib/blog.ts` build check |
| Category | `src/app/blog/_components/category-meta.ts` | "crm-and-automation" `services` += the slug | by eye |
| Prices | `src/content/prices.ts`, `src/lib/offers.ts` (`PRICE_SECTION` is `Record<PriceId, …>`), `src/app/pricing/page.tsx` (`SECTIONS` ids, `services`, proof link; `GLANCE`), `LEAD_PRICE` | see §3.4. **Push 25's final-pass test:** every `priceIds` row must be printed in that page's summary, meta, deliverables or FAQs, in ₹ and in AED | typecheck; `it-services.test.mjs` pins **21 prices** and each row's service, figures, unit and timeline |
| JSON-LD | `serviceSchema()` in `[slug]/page.tsx`, `src/lib/offers.ts` | Automatic. The page gets a `Service` node with `@id …#service`, `alternateName` = its keyword, an `OfferCatalog` of the deliverables, and `offers` from `priceIds` (INR for India, AED for the UAE). Each Offer is named once, with /pricing's line as its description (push 25 final pass). BreadcrumbList comes from `PageHero`. FAQPage holds only `informational` answers, never one that states our prices. No Product, rating or review. `/pricing` names an Offer's Service by `@id` only while that page is listed, otherwise by name only | push 25's tests and lint |
| Case study | `src/content/case-studies.ts` | Xale's `services` += the slug, so the case study is the page's first subject and proof card | gate |
| Consultant title | `src/content/site.ts` (`aiProof`) | nothing: Althameem's "AI Consultant" rule links xale.in/ai-crm, `/services/ai-automation` and his AI posts. Keep the AI page link | lint |
| Tests | `scripts/it-services.test.mjs` | the gate tests (`EXPECTED_PROOF`, "the real entries"), the price tests if rows move, the real-screen tests | `node --test` |

### 3.2 The gate: what it needs, honestly counted

`serviceProof(s)` first adds each published case study that lists the service (key `/case-studies/<slug>`). It then adds each note by its `href`; a note with no href is keyed `note:<title>`. `SERVICE_MIN_PROOF = 3` for `proofGate` pages. Push 25 counts ERP at 3 and app at 3.

| Candidate subject | Counts today? | What unlocks it |
|---|---|---|
| 1. **Xale AI** (assistant, telecaller and chat-built automations; the real screens; xale.in's pages; daily use reported by our team) | **yes, once** (our own build, under D54) | Nothing. By push 25's own precedent it is **one** subject: the ERP page counts "Xale's CRM, ERP and HR modules" once, and the app page counts "Xale's Android app" once. xale.in's MCP connection (AG-P12) and its "more than 40 things" (AG-P13) are Xale AI again |
| 2. Skymark Education's AI receptionist | **no** | G27d's answers: whether it is a separate build or Xale's feature, whether it is live today, whether Skymark is happy to be named, and whether ask 2 confirms it. If it is Xale's feature, it is subject 1 again; push 23's buyer-page rule never counts Xale's customers. Until then, IT plan §8 item 6 applies: "a client note worded as 'we have in place' (Skymark's receptionist) is never on a `proofGate` page". That is a review rule; no lint checks it today. xale.in describes no AI receptionist: it routes incoming calls to people (proof stage) |
| 3. ReelsBuddy's proposals, quotations and invoices | **no** | G27e: a model drafts them. It would then be an AI drafting build, with the subject `/case-studies/reelsbuddy` (distinct from Xale). Whether a drafting tool counts as an "agent" is a wording question for the page |
| 4. A client AI or agent build we may name | **no** | G27k (also G4d and D19) |
| DiYES's campaign-tagged lead flow | never | a lead flow, not AI (register) |

**So the page opens only with subject 1 plus two of rows 2 to 4**, each worded as the founder confirms it.

**Close the loophole first.** As coded, notes linking `xale.in/ai-crm`, `xale.in/ai-telecaller` and `/case-studies/xale` count as 3 subjects. Push 25's lint self-test only proves that a note linking an already-counted case study adds nothing. Proposed fix:
- add `subject?: string` to `ProofNote`, and key on `n.subject ?? n.href ?? note:<title>`;
- map case studies to the same keys (for example `xale`), so a Xale note and Xale's case study collide;
- add a test that three Xale notes with three hrefs count once;
- add a lint that a `proofGate` page holds no `kind: "client"` note labelled "reported by our team" without an href (the §8 item 6 rule in code).

The fix leaves ERP and app at 3 each (checked by hand against their notes). It is optional under (b) and required before (a).

**Rules beyond the code:**
- **SEO-PRACTICES §2.3:** all four of these: a distinct intent, dedicated pages ranking for it, 3 or more real proof points, and 700 or more words that don't repeat the parent. Otherwise an H2 or a post. The SERP stage gives the AI page the Kerala builder searches, so the "distinct intent" leg is weak today.
- **The scorecard:** an indexing share below 80% is red and blocks new money pages, "with one waiver: push 25's ERP page, app page and `/pricing` … until the 1 Dec 2026 review (D67)".
- **The pace rule:** a new indexable URL takes a slot in the weekly budget, and IT goes first (D68). The logistics plan reads it so that a held page, and the days a page stays held, use no slot; the opening uses one.
- **Demand:** round 3 (demand stage §10) measures "ai agent development company" and the Kerala wordings. The IT plan's own bar for a page is a build phrase at 100 to 1K.

### 3.3 The overlap and unique-facts lints, next to `ai-automation`

**Final figures** (push 25's snapshot `it-fin-vb`, built 16:49 to 16:53; 11 siblings):

| Page | Unique facts | Visible words | Notes |
|---|---|---|---|
| ai-automation | 10 | 1,743 | Its unique facts: "26", "september 2026", "whatsapp-ready", "trai", "dpdp act", "whatsapp business", "aed 1,500", "anything ai", "24", "althameem ali thameem" |
| **custom-software-development** | **6** | 1,224 | **One step from failing.** Its unique facts: "clarix education cms", "clarix", "otp", "2026", "qatar", "mvp". Push 27 copy on **any** IT sibling must not add two of these: the AI page, a new page, `/pricing`, the Calicut page, or the web pillar's N37 edits. A Gulf line naming "Qatar" plus an "Our 2026 guide" link would fail the build. Push 26's two logistics FAQs (on this page and the app page, both about ZAJEL) name none of the six |
| ERP | 36 | 1,705 | |
| CRM | 14 | 1,143 | |
| web | 13 | 1,144 | was 14 at 15:47 |
| e-commerce | 21 | 945 | |
| UI/UX | 12 | 705 | |
| app | 12 | 1,081 | |
| IT support | 17 | 952 | |
| `/pricing` | 54 | 1,560 | |
| Calicut page | 37 | 1,433 | |

The worst overlap pair is CRM against software at 3.6% (41 of 1,126 shingles); the limit is 20%.

**Simulation for (a)** (`site-tools/draft-ai-agents.txt`, 1,346 words of plain blocks, written only to exercise the lints; not reviewed copy), re-run on the final snapshot:
- **Overlap** with the AI page is 1.3% (18 of 1,339 shingles, mostly the house phrase "the proof is software our own team built and runs"); with `/pricing` it is 0.4%. Overlap is not the risk with fresh copy: crossing 20% of a 1,300-word page takes about 250 shared 8-word sequences, which only copied paragraphs produce.
- **Unique facts are the binding constraint.** The draft alone has **5**, exactly the minimum: "8 october 2026" (xale.in's update date), "rust", "whatsapp ai", "whatsapp business platform" and "aed 4,000". Its other 25 facts (Xale AI, Malayalam, the ₹ prices) already appear on siblings.
- **With the voice deliverable moved** from the AI page (as one home per proof requires), the new page has **7** and the AI page drops from 10 to **8**. Both pass. "TRAI" and "DPDP Act" move with the deliverable.
- "AED 4,000" counts as unique only because the AI page writes "AED 1,500, 2,500, 4,000…" with one currency label. That is fragile.
- **So the page needs about 5 substantive facts of its own.** Candidates, each needing its source re-read on the day:
  - Rust (reported by our team);
  - xale.in's 8 October 2026 update;
  - app.xale.in, with the screenshot date;
  - Meta's Terms for WhatsApp Business Platform, §4.7 "AI Providers" (last modified 23 Sep 2026): a business's own assistant is allowed, while AI providers whose AI is the primary product are barred (facts stage §3);
  - TRAI's Third Amendment Regulations of 18 Sep 2026 and their "A2P call" definition (facts stage §1.3), if the voice deliverable moves;
  - optionally, a price row that only this page prints (§3.4).
- Don't strip the AI page's own facts. TRAI and the DPDP Act move only with the deliverable; the "26" automation actions and "September 2026" stay there.

### 3.4 Prices and Offers: the choices

1. **Leave the five `ai-*` rows on `ai-automation` and give the new page the same `priceIds`** (`ai-whatsapp`, `ai-assistant`, `ai-voice`). Since `e1aeeee`, the new page must then print each of the three in ₹ and AED itself (₹50,000 / AED 4,000, ₹1.5 lakh / AED 8,000, ₹2 lakh / AED 10,000), and the AI page keeps printing all five. The same three Offers would sit in two Service nodes. It is simple, but it blurs one owner.
2. **Move those three rows' `service` to the new slug.** The AI page then names them in one sentence (the price lint still passes, since the figures are in `prices.ts`) and offers only `ai-workflow` and `ai-step`, which it must print. Changes: the test's `PLAN` table, `/pricing`'s AI section (`services`, proof link) and `LEAD_PRICE`. While the new page is held, `/pricing` names those Offers by name only. Cleaner once the page is open.
3. **A new row** (for example an assistant on your data by text and voice, in Malayalam or English). It touches:
   - the `PriceId` union, a `row()`, `PRICE_SECTION`, `/pricing`'s table, and the tests ("21 prices" twice);
   - possibly N3's line (`ai-automation-cost-india` prints "a logged workflow from ₹25,000, a WhatsApp chatbot from ₹50,000, an AI voice agent from ₹2 lakh"), and llms.txt.

   Pricing is delegated (8 Oct), so the plan may set it. A row only this page prints is also a unique fact.

### 3.5 Slug and title options (measured with the plan's `measure.py`; `site-tools/strings.txt`)

| Option | Title (characters, as rendered) | Comment |
|---|---|---|
| `/services/ai-agent-development` | "AI Agent Development Company in Calicut, Kerala" (47; renders with the suffix at exactly 60) | Matches the Build slugs (`crm-development`, `erp-development`, `app-development`) and the measured build phrase "ai agent development" (100 to 1K India). My pick for (a) (assumption) |
| `/services/ai-agents` | same title | shorter; the word "agents" alone sits next to C6's "ai agents for business" |
| `/services/ai-voice-agents` | "AI Voice Agent Development in Calicut, Kerala" (45; renders 58) | The IT plan's parked page (§5.13). Voice only; its gate (a third voice build, and a build phrase at 100 to 1K) failed in round 2 |
| voice-led | "AI Calling Agents and Receptionists in Calicut, Kerala" (54; renders alone) | chases the 1K to 10K pair, which the SERP stage reads as product searches: not advised |

- H1: "AI agent development company in Calicut, Kerala" (47).
- Meta (159): "AI agent development company in Calicut, Kerala: calling agents, WhatsApp agents and Malayalam assistants on your data, by the team behind Xale AI. Talk to us."
- Question H2 (64), a shape no sibling uses: "Which calls and chats can an AI agent take before a person does?"

All pass the dash, "best", "top", "#1" and "studio" checks.

### 3.6 Risks of (a) beyond the gate

- **A held page in the site's lists.** It shows on the home bento, on the `/services` hub and in the hub's ItemList JSON-LD, which list every service, until SpiderWorks 24b-2 ("held-out pages off site-wide lists", D53k) lands. The stat reads 18.
- **Links to a noindex page.** Posts and pages re-pointed to it while it is held would link a noindex page, and neither `validate-posts` nor `LinkedText` would catch it (§3.1). Keep every inbound link on the AI page until the opening, and re-point them in the opening commit.
- **One home per proof forces a second rewrite.** The AI page has to hand over Xale AI's assistant, the telecaller and the voice deliverable, keeping one plain sentence each. That reworks copy push 25 just reviewed.
- **The receptionist story splits.** It stays on the AI page (not a `proofGate` page) until G27d, while "ai receptionist" belongs to IT16.
- **Cannibalisation.** "ai development company", "ai chatbot development company" and "ai agent development company" would move in SEO-KEYWORDS from the AI row to the new row. The AI page keeps workflows, WhatsApp automation and "ai automation company".
- **Rule 7** has to change first (§2).

---

## 4. (b) `/services/ai-automation` as the AI agents page

### 4.1 Why it fits now

- **No new URL:** no pace-rule slot, no 80% line, no new tile, no change to the stat.
- **Not gated:** the page is an older pillar with no `proofGate` ("open unless held"). SEO-PRACTICES §2.3's fallback is exactly this ("an H2 or a post").
- **Already the home of the proof.** Push 25 makes it the home of:
  - Xale AI's assistant ("AI assistants on your own data", with the film link);
  - Xale's telecaller (the voice deliverable);
  - Skymark's receptionist (a note).

  The founder's new facts and the real screens join them there.
- **Round 2 already decided it:** "The AI automation page stays its home", and N37 already puts the WhatsApp AI agent FAQ there.
- **The searches it can win are already its own.** The SERP stage names the AI page as the owner of the Kerala and Calicut builder searches. On Bing and DuckDuckGo their page 1 is agency pages, with out-of-state firms' Kerala pages and a few Calicut and Kochi firms. None of the 9 Kerala builders read shows Malayalam script or mentions TRAI, DPDP or consent, and only one prints prices.
- **Little ranking to lose.** The page is live and indexable but not in Google's top 10 for "ai automation company in kerala" or "ai development company in kerala" (Cowork's Google read, 9 Oct, 14:26 to 14:27). It was not in the top 50 for AI automation searches on 7 Oct. Whether Google has indexed it is unknown: indexing was requested on 7 Oct, and check-up 3 didn't inspect it.

### 4.2 What changes (a rewrite at constant length)

Simulated with `site-tools/draft-b-sections.txt` (469 words) on the final snapshot:
- **Remove or merge** 14 blocks (477 words): the deliverables "AI assistants on your own data", "Reports that answer back" and the voice deliverable, and the FAQs "Do you build AI agents and chatbots?", "How do we start?" (the process says it), "What do you need from us?" and the Malayalam FAQ.
- **Replace** them with agent deliverables:
  - calling agents: Xale's telecaller in xale.in's words, with "a call with that person, not a list being dialled" and the xale.in/ai-telecaller link, plus the TRAI and DPDP line;
  - receptionists: Skymark as D66 words it;
  - WhatsApp AI agents: an offer, since none is on file;
  - Malayalam assistants on your data: the founder's facts, labelled, with "ai business analytics" and "malayalam ai chatbot" once each at most, as natural wording and never as targets. This deliverable inherits the two links of the deliverables it replaces: the film "watch Xale AI answer by voice" (`?film=xale-call-audit-ai`) and xale.in/ai-crm;
  - agents that draft automations.
- **FAQs:** "Do you build WhatsApp AI agents?" (N37) and "Can an AI agent talk in Malayalam on a phone call?". That takes the FAQ list from 10 to 8 questions, which helps the FAQ section (1.22 of its 1.3 screens at 390). The removed agents FAQ carries the page's only link to C6 ("our guide to AI agents for business"). Give that link a new place, in the section lead or a deliverable.
- **Proof:** the two real screens under "Work that proves it." (§4.3 for phones). The made-up `ai-step-approval` sample can stay. With two real screens and a sample on one page, the captions must leave no doubt which is which.
- **Result:** 1,735 visible words (1,743 today). The AI page's unique facts rise from 10 to 14: "whatsapp ai", "whatsapp business platform", "rust" and "8 october 2026" are added, and "trai" and "dpdp act" stay. Appending the sections without removing anything gives 2,212 words. Appending a whole agents page's copy (the (a) draft) gives 3,089.

**Title and H1** (house rule: the H1 carries the primary keyword and the title's place):
- **(b1) Keep** "AI Automation Company in Calicut, Kerala" and the H1. Agents go in:
  - the meta (157): "AI automation company in Calicut, Kerala: AI agents that take calls, answer on WhatsApp and reply in Malayalam, from the team that built Xale AI. Let's talk.";
  - the capsule;
  - the deliverables, under the existing question H2 ("Which jobs can an AI development company in Kerala take off your team?");
  - the FAQ questions.

  The service template has no slot for a second agent H2 without a template change.
- **(b2) Retitle:**
  - title "AI Agent and Automation Company in Calicut, Kerala" (50; renders alone);
  - H1 "AI agent and automation company in Calicut, Kerala" (50);
  - meta (155): "AI agent and automation company in Calicut, Kerala: calling agents, WhatsApp agents and Malayalam assistants, from the team that built Xale AI. Let's talk."

  This uses push 25's condition for retitles: on the build day, the page's own Search Console row shows no top-20 position and fewer than 20 impressions in 28 days. It is a logged primary-keyword change (PRACTICES §10). K50's exact phrase leaves the title, and the K50 note in the rank tracker changes with it. The demand stage advises titles that say "AI agents" and "automation" (both rising). The SERP and demand reads put (a) months away at best, so the risk that the title moves back is small. That is why D77's default is now (b2) under the condition.

### 4.3 Risks of (b)

1. **One URL, two intents** (automation and agents): Google may rank it for neither head. Mitigation: agents lead the deliverables, and workflows stay as the method.
2. **Weak for the 1K to 10K searches.** No section will rank for the "ai receptionist" or "ai calling agent" heads; their page 1 is products. Posts IT16 and IT17 carry them as guides for the long tail.
3. **Phone length.** After push 25's folds the page measures **9.94 screens at 390** (8,391 px), against the audit's budget of 10.5. By section: hero 1.17, intro 1.03, deliverables 1.11, process 1.33, Work 0.89, reading 0.80, FAQ 1.22, closing 0.98. The audit's limit is 1.3 per section, and MOBILE-DESIGN-PLAN §3.3 sets a 1.0 target for the Work section. I did not check how the audit reads the process section's 1.33 in push 25's measurement file. At the 358 px content width (assumption: 16 px gutters):
   - the voice crop is about 168 px (0.20 screens);
   - the portrait panel crop is about 718 px (0.85 screens).

   So the panel goes inside push 25's "More proof" fold (`ProofFold` in `ServiceWork.tsx`, which is open from sm up), or it sits beside the voice screen from sm up. Only the voice screen can sit above the fold on phones.
4. **Churn:** a second rewrite about two weeks after push 25's reviewed copy. Re-run the sweep: Skymark only "we have in place"; never "AI" beside the quotation module; Xale's labels.
5. **A later dedicated page moves the agent intents a second time.** Under (b1) the move is cheap (sections and FAQs); under (b2) the title moves back.
6. **Visual identity:** the poster word "Automated.", the hero word "workflows", the home tile, `NAV_WORDS` ("workflows") and `serviceArt` ("Workflows.") all say workflows. Under (b2) these are optional small edits in five files.
7. **24a and 24b were planned against the live AI page.** 24a-11's AI cost FAQ and 24b's buyer-question heading for the AI page ("Which tasks can an AI automation company in Kerala take over?") are already replaced by push 25's cost FAQ and question H2. Record in N28 and N29 that the AI page's items are done, so neither push re-edits the page push 27 rewrites.

---

## 5. (c) Pages and posts that would need a link or a wording change

Line numbers: `services.ts` and the pages as in the push 25 worktree at `5b5cbc5`; posts as on `redesign/midnight`, with push 25's lines where they differ. Re-derive each "Old" string after push 25 merges. "Optional" means a stronger internal link, not a correctness fix. Under (a), every re-point waits for the opening (§3.6).

### 5.1 Pages (`src/content/*.ts`, `src/app/*`)

| Where | Today (push 25) | (b) AI page is the agents home | (a) a new agents page |
|---|---|---|---|
| `/services/ai-automation` (`services.ts` 1332 to 1471) | meta, summary, 7 deliverables, 10 FAQs, Skymark note, sample | the rewrite of §4.2; meta and capsule; title and H1 under (b2) | Cut back: the voice and assistant deliverables and the agent FAQs become one-sentence pointers to the new page. The Skymark note stays until G27d. "Pairs well with" names the new page |
| `/services/crm-development`, "AI features" (903) | "AI voice agents, and the AI receptionist … are covered on our AI automation page" (no link) | optional: "AI agents" in place of "AI voice agents" | re-point the sentence to the new page and add a link |
| `/services/crm-development`, "Automations & reminders" (885 to 888) | "For automations beyond the CRM, see AI automation" → AI page | none | none (workflows stay on the AI page) |
| `/services/erp-development`, "AI on your ERP data" (1195) | "Voice agents and AI receptionists … are part of our AI automation work" → `/services/ai-automation` | none, or "AI agents" wording | re-point to the new page |
| `/services/custom-software-development`, "AI integrations" (1031) | "… as Xale AI does … and we can automate the work around it" → AI page | **none: leave this entry alone** (push 26 edits it) | optional second link for the assistant |
| `/pricing` (`page.tsx` 169 to 184, `GLANCE` 231) | H2 "What are our AI automation prices?"; proof "Xale's telecaller…" → AI page | H2 "What are our AI agent and automation prices?" (measure it); the proof line names the Malayalam assistant | proof link to the new page; `services` and the `GLANCE` row; prices per §3.4 |
| `/digital-marketing-agency-kerala` (`locations.ts` 63) | "AI assistant" link → AI page | none | re-point to the new page |
| `/business-consultation` (`page.tsx` 141) | link "AI automation" | none | optional "AI agents" link |
| `/people/althameem-ali` (`profile.ts` 346 to 349) | the AI topic links the AI page, C6, C8, N3 and CP1 | none (the `aiProof` rule needs the AI page link) | optional: add the new page |
| Home FAQ (`company.ts` 58) | "… custom CRMs, software and AI automation." | optional "AI agents and automation" | add "AI agents" |
| `/case-studies/xale` (`case-studies.ts` 686 to 695, 766) | services include `ai-automation`; "Xale AI answers questions from your own data, in Malayalam or English" | optional: one labelled line on daily use (reported by our team) | `services` += the new slug (its first subject); the same line |
| `/case-studies/skymark-education` | no AI claim (push 25) | none until G27d | none until G27d |
| `/services/saas-explainer-videos` (`saas-videos.ts` 86 to 107) | Xale AI films ("Who made the most calls this week?") | none | optional link from the film captions |
| Blog category "crm-and-automation" (`category-meta.ts` 70) | `services: ["crm-development", "ai-automation"]` | none | += the new slug |
| llms.txt | a line per service; IT prices from `LEAD_PRICE` | automatic (from `short`) | automatic; a `LEAD_PRICE` entry |
| `/web-design-company-calicut`, `/services/web-development` | N37: the three Calicut wordings, once each | same | same |

### 5.2 Posts (slug, date, keyword, category; each edit to a published post gets `updated` and a changelog line)

| Post | Today | (b) | (a) |
|---|---|---|---|
| C6 `ai-agents-for-business` (7 Oct; "ai agents for business"; crm-and-automation) | disclosure, line 16: "we are an [AI automation company in Calicut](/services/ai-automation)"; "rules before agents" | optional anchor "we build AI agents and automations" | **re-point the first money link to the new page** (at the opening). Keep its honest "rules first" advice consistent with the page |
| CP1 `how-to-use-ai-in-business-operations` (**dated 15 Oct**; "how to use ai in business operations"; crm-and-automation) | line 16 money link "workflows with AI where it pays" → AI page; its Xale AI section already describes the Malayalam voice call as xale.in does; the home of xale.in's MCP line (AG-P12) | optional: one sentence and a link in its Xale AI section. An edit after 15 Oct is an update | the same link to the new page |
| C3 `whatsapp-ai-chatbot-business` (7 Oct; "whatsapp ai chatbot for business"; crm-and-automation) | line 56: "our [AI automation](/services/ai-automation) service covers" | none (the page's WhatsApp AI agent FAQ links C3, not the reverse) | re-point line 56 |
| C8 `llm-integration-guide` (7 Oct; "llm integration"; crm-and-automation) | line 40: "[AI assistants on a business's own data](/services/ai-automation)" | none | re-point line 40 |
| `dpdp-compliance-checklist` (7 Oct; "dpdp compliance checklist"; crm-and-automation) | line 75: "If an [AI assistant](/services/ai-automation) handles the first reply…" | none | re-point line 75 (its calls section suits the calling agent) |
| N3 `ai-automation-cost-india` (7 Oct; updated 10 Oct by push 25; "ai automation cost in india"; crm-and-automation) | three AI-page links (lines 16, 37 and 39 live; 17, 38 and 40 in push 25); push 25 prints our AI prices in its disclosure | only if a price row or figure changes (the price lint reads N3) | same |
| C1 `ai-in-crm` (7 Oct; "ai in crm"; crm-and-automation) | line 100: "[workflow automation](/services/ai-automation)" | none | none |
| C7 `ai-in-erp` (7 Oct; updated 10 Oct by push 25, which also moves it to software-erp-and-apps; "ai in erp") | line 125: "[automated workflow](/services/ai-automation)"; an assistant and agent table | none | none (optional link where it defines an agent) |
| `ai-lead-scoring` (7 Oct; "ai lead scoring"; crm-and-automation) | line 113: "[automated nurture sequence](/services/ai-automation)" | none | none |
| `scalable-crm-lessons-xale` (7 Oct; updated 9 Oct; "how to build a scalable crm"; crm-and-automation) | line 92: "Xale AI answers … in Malayalam or English"; links C6 and C1 | none | optional link at line 92 |
| `whatsapp-crm-guide` (29 Sep; updated 4 Oct; "whatsapp crm"; crm-and-automation) | line 126: "[WhatsApp automations](/services/ai-automation)"; Meta Business Agent lines 66 to 77 | none | none (optional "WhatsApp AI agent" link) |
| B11 `custom-software-development-cost-india` (7 Oct; push 25 moves it to software-erp-and-apps) | line 111: "[AI automation](/services/ai-automation)"; its table lists Xale AI | none | none |
| CP3 `how-to-scale-a-service-business` (dated 11 Oct; playbooks), `saas-explainer-video-examples` (7 Oct; social-and-video) | mention Xale AI as xale.in describes it (CP3 line 95; the films' questions) | none | none |
| CP4 `how-to-scale-a-small-business` (17 Oct), CP8 `crm-implementation` (16 Oct), E6 `coaching-centre-marketing-strategy` | name Xale CRM only (CP4, CP8); E6 uses "telecaller" as a job role | none | none |

**New posts in push 27 or soon after** (N37 and T21), each a URL in the weekly budget:
- **IT16:** "AI receptionist: what it does and costs". Owns "ai receptionist" (§2). It needs Skymark's register row and G27d. Until then it stands on one founder-reported sentence, and the proof stage offers Xale's rules-based call routing as the honest no-AI option (AG-P19).
- **IT17:** AI voice agents, with the "AI calling agent" wording. Owns "ai calling agent". It needs the sentence "a call with that person, not a list being dialled" wherever "AI calling agent" appears (AG-P15).

Both carry TRAI and DPDP primary sources read on the day (facts stage §1), and each puts its first money link on the agents home: the AI page under (b), the new page under (a) once it is open. They must not take "ai agents for business" from C6 or "whatsapp ai chatbot for business" from C3. A screenshot in a post needs a `src/content/blog-figures.ts` entry (`validate-posts` checks it).

---

## 6. (d) Files push 27 would touch, and the clashes

### 6.1 Push 27's files (T21 plus N37), by option

- **Both options:**
  - **Code:**
    - `src/content/services.ts`: ai-automation; under (b), optional wording on crm (903) and erp (1195), and not the software entry; web-development for N37;
    - `src/content/types.ts`: the real-screen type, and `ProofNote.subject` (required only before (a));
    - `src/components/art/RealScreen.tsx` (new);
    - `src/app/services/_components/ServiceWork.tsx`: the screens inside `ProofFold`;
    - `src/lib/gates.ts`: the subject key (optional under (b));
    - `scripts/lib/it-lint.mjs` and `scripts/seo-lint.mjs`: the real-screen check;
    - `scripts/agent-tools/it-lint-negatives.mjs` and `scripts/it-services.test.mjs`.
  - **Images:** `public/case-studies/xale/screens/*.webp` (new), and a crop and blur script.
  - **Pricing:** `src/app/pricing/page.tsx` (the AI section's H2 and proof line).
  - **Content:** `src/content/prices.ts`, `src/lib/offers.ts` and the tests only if a row or service moves; `src/content/city-pages.ts` (N37's Calicut wordings); `src/content/case-studies.ts` (Xale's line; Skymark only after G27d); `src/content/reading.ts`; `src/content/blog-figures.ts` if a post shows a screen.
  - **Posts:**
    - B14 `custom-erp-vs-odoo-zoho.md` (N37 rekey and retitle; re-run the vendor posts' h2-family and overlap check, B14 against IT3, A6 and IT2);
    - C24 `outsource-software-development-india-uae.md` (its H2);
    - new IT4, IT5, IT16 and IT17 as scheduled;
    - the post edits of §5.2;
    - `scripts/routes.json`.
  - **Docs:** CONSENT-REGISTER (the Xale AI row with the daily-use and Rust lines "reported by our team", and the screenshot rows of §1); SEO-KEYWORDS (the AI row, rule 7, IT16 and IT17 owners, B14, the Calicut rows); SEO-BLOG-PLAN; `launch/rank-tracker.csv` (K50's note under (b2), rows from K171); TASKS (N28 and N29 notes, §4.3 item 7); the AI regex wherever CW6 reads it; `docs/research/ai-agents-2026-10-09/` (new).
- **(a) adds:** `site.ts`, `ServicesBento.tsx`, `ServiceVisual.tsx`, `project-meta.ts`, `markets.ts`, `cta-asks.ts`, `looks.ts`, `HeroWall.tsx`, `Included.tsx`, `service-meta.ts`, `[slug]/page.tsx`, `work-slides.ts`, `portfolio.ts` (optional), `category-meta.ts`, `EXPECTED_PROOF` and `IT_SERVICE_SLUGS`. At the opening it adds `locations.ts`, `business-consultation/page.tsx`, `people/_lib/profile.ts`, `company.ts`, and the post re-points. If it holds by `isHeldHref` instead of `indexable: false`, add `LinkedText.tsx`.

### 6.2 Clash table

| File | Push 25 (final reviewers since 18:08; release next) | Push 26 (logistics, revision 2; cut A after 24b's first cut or from 26 Oct, about 5 to 5.25 days) | N37 (inside push 27) | Push 27's change |
|---|---|---|---|---|
| `src/content/services.ts` | owns every IT entry | `relatedIndustries` += logistics on web, software, UI/UX, app, IT support, AI video and branding; one FAQ each on app and software | ai-automation (WhatsApp AI agent FAQ), web-development (Calicut wordings) | ai-automation; optional crm and erp wording; (a) a new entry. **web-development is shared with push 26 (different fields): merge by hand.** Under (b), leave software alone |
| `src/content/types.ts` | `ServiceSlug`, `ProofNote`, `SampleArt`, fields | `IndustrySlug`, `IndustrySection`, `Industry.sections`, `eyebrow`, `solutionsLead`, `playbookLead` | | the real-screen type and `ProofNote.subject`; (a) `ServiceSlug`. Separate blocks |
| `src/lib/gates.ts` | `serviceProof`, `serviceIndexable` | `HELD_INDUSTRIES`, `industryIndexable`, `isHeldIndustryPath` | | the `serviceProof` subject key. Separate functions |
| `src/components/ui/LinkedText.tsx` | | `isHeldHref` += held industries | | none, unless (a) holds by `isHeldHref`: **the same function** |
| `scripts/validate-posts.mjs` | | `GATED` gains and later loses `/industries/logistics` | | none (under (a), `indexable: false` feeds `heldServices()` by itself) |
| `scripts/lib/it-lint.mjs` | the file | `pricePagePath` += `/industries/logistics` | | the real-screen check; (a) `IT_SERVICE_SLUGS`. Separate blocks |
| `scripts/seo-lint.mjs` | the IT block | `H2_FAMILIES`, the logistics pairs, the industry-overlap check | the h2-family re-run for B14 | the real-screen wiring; (a) `EXPECTED_PROOF`. Separate blocks |
| `scripts/routes.json` | appended | appends 4 routes | new post slugs | **both append at the end: a certain textual conflict (trivial)** |
| `src/content/reading.ts` | ERP and app picks | `industries.logistics` | | the AI page picks; (a) a new block |
| `src/app/work/_components/project-meta.ts` | `SERVICE_FALLBACK` | `INDUSTRY_FALLBACK` | | (a) only |
| `src/content/case-studies.ts` | services lists | ZAJEL's `industry` only | | Xale's line; (a) Xale's `services` |
| `src/content/locations.ts` | Dubai and GCC services lists | Dubai and GCC `industries` | | (a) at the opening: the Kerala page's link |
| `src/app/layout.tsx`, `scripts/mobile-audit.mjs` | | the header's industries filter; the page list | | none |
| `src/app/pricing/page.tsx`, `prices.ts`, `offers.ts`, tests | the files | none | | the AI section; rows per §3.4 |
| `ServiceWork.tsx`, `[slug]/page.tsx`, `looks.ts`, `ServicesBento.tsx`, `ServiceVisual.tsx`, `markets.ts`, `cta-asks.ts`, `service-meta.ts`, `work-slides.ts`, `site.ts`, `category-meta.ts` | push 25 edited each | none | | (b) `ServiceWork` only; (a) all |
| Docs: CONSENT-REGISTER, SEO-KEYWORDS, SEO-BLOG-PLAN, rank tracker, TASKS | push 25's rows | push 26's rows, SEO-PRACTICES §2.1 and §2.3, the scorecard, a Cowork prompt | rows | rows. **IDs:** push 26 has D69 to D73, G29a to G29l, N41 to N44, K28 (filed in TASKS), plus rank rows K154 to K170, P04, P05, LG1 and LG2 (reserved). D74 was merged into D50 and retired; G30 and N37 are taken. Push 27 starts at **D75, G31, N45, K29** (a TASKS known issue; the rank tracker's own K29 is a different list), **rank row K171 and P06** (checked free in TASKS, FOUNDER-CHECKLIST and the rank tracker at 18:30) |
| `uae-e-invoicing.md` (C23) | fixed in push 25 (`5b5cbc5`) | no longer push 26's | | none |
| Push 24a and 24b (SpiderWorks; N28, N29) | | 24b-2 overlaps push 26 (its §9.4) | | `services.ts` and `seo-lint.mjs` again; their AI page items are already done (§4.3 item 7) |

### 6.3 Sequencing rules that follow

1. **Never build in `.claude/worktrees/it-25`.** Push 27 is cut from `redesign/midnight` after push 25 merges, in its own worktree, and re-derives every "Old" string from the merged files.
2. **Push 26 and push 27 share files, mostly in separate blocks.** The exceptions are `routes.json` (both append), web-development in `services.ts`, and the docs' ID ranges. Use the rule the logistics plan uses: whichever merges second rebases. The IT plan wanted its next IT push to wait for 24b's first cut (both touch `seo-lint.mjs`); that is a merge-order preference, not a blocker.
3. **Order.** N37 files "Push 26 (logistics) first". Push 26 itself can't start before 24b's first cut (or 26 Oct). Under (b), push 27a needs neither 24b nor a URL slot. The logistics plan's §9.1 allows push 27 first if push 26 is still waiting ("either order works with one rebase"). Only one of the two can build at a time on the 8 GB Mac. Proposed D79; the default is N37's order.
4. **Under (b), push 27 adds no URL,** so the weekly budget doesn't hold its deploy. Its posts (IT4, IT5, IT16, IT17) are held by it, and IT goes first (D68).
5. **N37's WhatsApp AI agent FAQ goes on the agents home only:** the AI page under (b), the new page under (a). Never both.

---

## 7. (e) Effort, one build lead on the 8 GB Mac

The IT plan's measured model: about half a working day per post, and 1 to 1.5 days of build and checks per release. Heavy jobs (snapshot builds, muted browser passes) run at most two at once, through `scripts/agent-tools/heavy`, never in the repo root, with the Mac on power. Push 25's reviewers are running now, so push 27's heavy jobs wait for its release. Image cropping with sharp is a light job.

| Work | (b) days | (a) days |
|---|---|---|
| Docs-only commit (the AI agents plan and research) | 0.25 | 0.25 |
| Real screens: crop and blur script, two WebP files, the founder's look at the blur | 0.25 to 0.5 | 0.25 to 0.5 |
| `RealScreen`, its type, lint, negatives and tests (and under (a) the gate's subject key, its test and `EXPECTED_PROOF`) | 0.5 to 0.75 | 1 |
| New slug plumbing (about 20 files) and a ten-tile Build band, checked at 390, 768, 1280 and 1440 | 0 | 1 to 1.5 |
| Copy: (b) the AI page rewritten at constant length; (a) a new page of about 1,200 to 1,400 words with 5 or more facts of its own, plus the AI page cut back. Both: pointer sentences and `/pricing`'s AI section | 1 to 1.25 | 1.75 to 2 |
| Prices (a row or a service move), Offers, tests, N3's line | 0 to 0.5 | 0.25 to 0.5 |
| Post links and wording (§5.2), each with `updated` and a changelog line | 0.25 to 0.5 | at the opening (below) |
| Registers and docs (rule 7, the AI row, IT16 and IT17 owners, rank rows from K171, TASKS, the AI regex) | 0.5 | 0.5 to 0.75 |
| Snapshot build, lint, muted browser pass (AI, CRM, ERP and `/pricing`; under (a) also the new page, home and `/services`), the 10.5-screen and LCP checks, deploy, live curl audit, IndexNow | 0.75 to 1 | 1 |
| **T21 total** | **about 4.25 (3.5 to 5.25)** | **about 6.75 (6 to 7.5)**, held: noindex and `indexable: false` until §3.2's gate and the 80% line or a waiver |
| (a) only, the opening: pointer sentences and post links re-pointed, the Kerala page's link, deploy, open checks, IndexNow, URL Inspection | | 0.75 to 1 |
| N37's other items: B14 rekey and retitle with the h2-family re-run (0.5), Calicut wordings (0.25), C24's H2 (0.1), IT4 (0.5 to 1), IT5 (0.5 to 1) | 2 to 3 | 2 to 3 |
| IT16 and IT17 (TRAI and DPDP primary sources; xale.in re-read; Skymark's row for IT16) | 1 to 2, scheduled for months 2 to 3 inside the budget | same |
| Not push 27: the IT plan's outline release (N30, its §17.14: the vendor-post H2-family and 120-day freshness lints, IT7, IT10, IT11, IT6, C23 and C24 refreshes). TASKS numbers it when it is cut (logistics plan §9.5); IT4 and IT5 overlap N37's | 3 to 4 (the plan's own figure) | same |
| **Founder** | about 30 minutes: D75 to D79, G31a and G31b. G27d and G27e unlock (a) | same |

**Suggested split:**
- **Push 27a:** T21 under (b), plus N37's page edits: the WhatsApp FAQ, the Calicut wordings, and B14's rekey and retitle with C24's H2. About 4.5 to 6 working days. With agents drafting in parallel, about 2 to 2.5 elapsed days (assumption, from the pace of pushes 22 and 23).
- **Push 27b:** IT4, IT5, IT16 and IT17, paced by the budget.

This keeps the AI page from waiting on the post queue.

---

## 8. Decisions and questions this stage would put to the founder (proposed IDs, the next free ones)

- **D75:** Push 27 makes `/services/ai-automation` the home of AI agents (b), not a new page now? Default: yes. A new page opens later, at its gate (§0).
- **D76:** Amend rule 7 as in §2. marketlube.in may target the AI agent build and hire searches on the AI page, and the guide searches in posts (IT16 "ai receptionist", IT17 "ai calling agent"). xale.in keeps "ai crm", "ai telecaller", "Xale AI" and the bare "ai voice agent". Default: yes (the founder, 9 Oct, 16:10).
- **D77:** Retitle the AI page "AI Agent and Automation Company in Calicut, Kerala" (b2) if its Search Console row meets push 25's retitle condition on the build day? Default: **yes under that condition**, otherwise keep (b1). Changed from "no": the SERP and demand reads put a dedicated page months away.
- **D78:** A price row for an assistant on your data by text and voice, in Malayalam or English (§3.4)? Default: no new row; the `ai-assistant` detail line names text and voice.
- **D79:** Push 27a before push 26 if push 26 is still waiting on 24b's first cut? Default: N37's order (push 26 first).
- **G31a:** Whose workspace are the screenshots from? Default: blur the staff name and the call count, and never name the customer (the proof stage reads it as very likely a client's).
- **G31b:** May the model picker ("Gemini 2.5 Flash") show in the published panel? Default: **visible**. xale.in names Google Gemini as a model source, and the copy never names a model for our builds (D19).
- **G27d, G27e and G27k (existing):** the answers that open (a)'s gate (§3.2).

---

## 9. Could not verify, and assumptions

- **Lint figures** come from push 25's final snapshot. Push 25's reviewers may still change copy before the release; re-run `site-tools/facts.mjs` on the merged build (it takes a `.next` path).
- **The simulations** use plain-text drafts (`site-tools/draft-ai-agents.txt`, `draft-a-with-handover.txt` and `draft-b-sections.txt`). They are lint inputs, not reviewed copy, and they contain claims nobody has checked; the facts stage's §1 and §3 give the checked wording for the call rules and WhatsApp. Real counts depend on the template text around the copy; template modules are excluded from both checks.
- **Phone heights of the screenshots** are computed from their crop ratios at an assumed 358 px content width, not measured in a browser.
- **Indexing** of `/services/ai-automation` is unknown (requested 7 Oct). Its Search Console row was not read, and D77's condition depends on it.
- **Search intent** comes from the SERP stage's Bing and DuckDuckGo reads (9 Oct). Google's order for the agent searches is unread, and Google showed Kerala firms and directories for the two nearby searches it read. The Kerala builder wordings are unmeasured until round 3.
- **Founder-reported, label "reported by our team":** daily use of Xale AI by Xale's customers, and the Rust backend. Neither is on xale.in (pages saved 9 Oct, 16:16 IST).
- **Whose workspace the screenshots show** (G31a) is the proof stage's inference, not confirmed.
- **Whether Skymark's receptionist is Xale's feature** (G27d) decides whether it can ever be a second subject.
- **Effort figures** use the IT plan's measured model (pushes 22 and 23). The elapsed estimates assume agents working in parallel.
- **Slug and title picks** in §3.5, the folder name for the screens and the rule 7 wording in §2 are my proposals, not decisions.

## Files written by this stage

- `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/ai-agents-plan/site.md` (this report).
- `…/ai-agents-plan/site-tools/`:
  - `facts.mjs`: push 25's unique-facts and overlap checks over a snapshot, with `APPEND` and `REMOVE` simulation;
  - `blocks.mjs` (update): one page's lint blocks with word counts;
  - `posts.py` (update): the AI-related posts with date, keyword, category and AI-page link lines, live against push 25;
  - `htmltext.py`: a text extractor for saved pages;
  - `strings.txt`: the measured titles and metas;
  - `draft-*.txt` and `handover.txt`: simulation inputs;
  - `live-ai-automation.html`: the one curl, 9 Oct;
  - `site-1646.md`: this report as written at 16:46.
