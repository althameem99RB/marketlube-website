# Product SEO pages: our own rules, and what already exists

**Written 11 Oct 2026, about 19:30 to 20:30 IST, for the product SEO pages plan.** Planning only. Nothing in any repo, worktree, live site or account was changed, and nothing was published.

**The founder's ask (Althameem Ali, 11 Oct 2026, 19:10 IST):** "we built the safar, odanta, then construction erp, then pet management erp ... And our rules too, seo pages, explaining why our products are the best, ffeatures we have in it, why we are the best partners for construction erp custom build, etc based on industry, product and city based pages pricing or so."

**What this file is.** A map, not a recommendation: (a) every rule of ours that touches product, feature, pricing, comparison, industry and place pages, quoted with its file and section, who set it and why; (b) what exists or is planned for each product; (c) for each page type he asks for, which rules allow it, which forbid it, and what would have to change; (d) the indexing state and the pace rule as last recorded; (e) what I could not verify, and where our own files disagree.

**What I read (all on 11 Oct 2026).**
- Main line, `/Users/althameem/Marketlube website`, branch `redesign/midnight` at `2ff6b70`: `docs/SEO-PRACTICES.md`, `docs/SEO-KEYWORDS.md`, `docs/SEO-BLOG-PLAN.md`, `docs/TASKS.md`, `docs/launch/scorecard.md`, `docs/research/it-services-2026-10-09/plan.md`, `docs/research/dental-2026-10-11/plan.md` (sections 5, 7, 10, 11, 12.1) and `site.md` and `seo.md`, `docs/research/proposals-2026-10-10/plan.md`, `docs/research/it-founder-answers-2026-10-08.md`, `docs/research/pending-audit-2026-10-11/PENDING.md`, the Cowork reports of 7 and 9 Oct, `src/lib/gates.ts`, `src/lib/indexable.ts`, `scripts/seo-lint.mjs`, `scripts/lib/*.mjs`, `src/content/locations.ts`, `src/content/city-pages.ts`, `src/app/pricing/`, `src/content/proposals/`.
- The Odanta worktree, `.claude/worktrees/dental`, branch `feat/dental` at `0011283` (one uncommitted change, in `dental-software-cost-india.md`).
- The Lintora worktree, `.claude/worktrees/lintora`, branch `review/lintora` at `8c08092`, read only: `docs/HANDOFF-PROPOSALS.md`, the pets and construction `plan.md` and `seo.md`, `docs/SEO-BLOG-PLAN.md` (waves 5, 6 and 7), `src/content/prices.ts`, `scripts/lib/it-lint.mjs`, `scripts/seo-lint.mjs`, `scripts/proposals.test.mjs`, and the 18 product posts in `src/content/blog/`.

**Two things to know before reading.**
1. **The rules live on three branches, and they are not the same.** The note that lets a proposal carry a product phrase (SEO-KEYWORDS section 3), the product price rows, the proposal lints and the blog plan's waves 5 to 7 exist only on `feat/dental` and `review/lintora` (Tailora's and Lintora's parts on `review/lintora` alone). The main line has none of them yet. Where a rule is branch-only, the tables say so.
2. **No web research was done for this file.** Every outside fact below is quoted from one of our own files, with the date that file says it was read. Google's policy pages were read on 9 Oct 2026 by the IT plan's stages; I did not re-read them today.

---

## 0. The short version

| Question | What the files say |
|---|---|
| Do product pages exist? | Yes, one per product, as proposals under `/proposals/`. SafarDesk is live (a client quote for Kuwait). Odanta, Tailora and Lintora are built as "open proposals" on branches, none live. |
| What rule let them exist? | A note added on 11 Oct 2026 to SEO-KEYWORDS section 3, on the branches only: a proposal may carry its product phrase when it offers a priced build, says near the top that no one runs the product yet, and carries no product, rating or review markup. Before that note, the skip list and the IT plan forbade industry software pages outright. |
| Feature pages? | Forbidden as pages by all three product plans ("feature sub-pages of the proposal": never). Features are sections and H2s of the proposal. Feature posts are allowed later, on search evidence. |
| Pricing? | One price list in code (`src/content/prices.ts`), one `/pricing` page ("never one page per city or country"), a price block on each proposal, and cost posts. No per-product or per-country price page is planned. |
| Comparison? | Allowed as posts with dated public facts, alphabetical and unranked. Never on the product page. Never "best", "top" or "#1" lists. |
| Industry pages? | Industry pages are for marketing searches and need real client work. A proposal never counts as proof. Industry-by-product money pages are on the IT plan's never list. |
| City and country pages? | Forbidden for products by every file that mentions them, and by the founder's own words of 8 Oct 2026. Places live in one country table on each proposal and in place guides (posts), each with at least 5 facts no sibling has. |
| "Best" in copy? | Banned in titles and H1s (lint) and in proposal titles and H1s for "best", "top" and "#1" (test). Not banned in body copy or FAQ questions; one live page already answers a "best" search with a neutral FAQ question. |
| Indexing | 34 of 118 known URLs indexed (29%), on Search Console's 4 Oct 2026 data, the last reading on file. The weekly URL budget was set aside by the founder on 11 Oct at 01:44. The 80% line for new money pages is still written in SEO-PRACTICES and the scorecard, with two waivers on record. |
| What is staged behind this | 3 product pages, the `/proposals` hub and 18 written posts (plus 6 planned dental posts), about 28 new URLs, against 179 sitemap pages today. |

---

## (a) The rules

Columns: the rule in the file's own words; where it is; who set it and when; why, as the file records it; what enforces it.

"Set by" is recorded honestly. Most of these rules were written by our own planning sessions and their critics, and the founder accepted them, either by a direct answer or by letting a stated default run. A few are his own words. The table says which.

### A1. Wording: "best", proof, honesty

| # | Rule (quoted) | File and section | Set by, when | Why (as recorded) | Enforced by |
|---|---|---|---|---|---|
| 1 | "Proof beats adjectives. "Best" is what reviews and third-party lists say about us." | `docs/SEO-PRACTICES.md` §1, principle 5 | The audit of 29 Sep 2026 (version 2, "audited"); accepted by the founder | The file's preamble: each rule comes from Google's documentation, our market research or a competitor's mistake | Nothing in code |
| 2 | ""Best" does not go in our own titles or H1s." | SEO-PRACTICES §2.5 | Same audit | "No confirmed Google action against such guides exists; the rule rests on Google's helpful-content guidance and on the reported drops for sites mass-publishing self-ranked lists." | `scripts/seo-lint.mjs`, check `best`: fails the build on the word "best" in any page's title or H1. It does not read H2s, body copy or FAQ questions, and it does not look for "top" or "#1" |
| 3 | "no "best", "top" or "#1" in titles or H1s" | IT plan §1, "What we won't do" (`docs/research/it-services-2026-10-09/plan.md`, line 137) | IT plan, revision 2, 9 Oct 2026; ran on the founder's go late on 8 Oct ("so make a proper plan, with good calculations, then execute it, and get it published") | Listed with "no self-ranked lists" | `scripts/proposals.test.mjs`: every proposal's title and H1 must not match "best", "top" or "#1" |
| 4 | "No "best", "top" or "#1" in a title, H1 or heading." | `docs/HANDOFF-PROPOSALS.md`, "House rules every proposal keeps" (Lintora worktree) | A cloud session, 11 Oct 2026 | House rule for proposals. Note it is wider than rule 2: it adds "heading" | Not in code beyond rule 3's test (headings other than the H1 are not checked) |
| 5 | Singular "best" searches go to the money page; lists go to a guide: ""best seo company in kerala" → `/services/seo`; "best seo companies in kerala" → the buying guide." | `docs/SEO-KEYWORDS.md` §0, rule 1 | Version 3 of the keyword map, 29 Sep 2026 | One intent, one URL | The keyword rows; no lint |
| 6 | The buyer's "best" phrase may sit in a neutral FAQ question: "The buyer's "best" phrase (critique §11) in a neutral checklist that ranks nobody: FAQ questions render as summary text, never as a title or heading." The live question is "How do you choose the best AI video production company in Kerala?" | `src/content/services.ts`, the AI video page's FAQs (about line 598) | Release 16, 4 Oct 2026 | Answers the "best" search without ranking ourselves | Passes the `best` lint because an FAQ question is not a title or H1 |
| 7 | A "best" search the founder names is tracked "to show" and mapped to its money page, never put in a title or H1: for example "best academy marketing agency in kerala (the founder's phrase: singular, so this page; never "best" in the title or H1 ...)" | SEO-KEYWORDS §1.4, the education row (K59). Other "best" searches are tracked the same way: K65, K74, K87, K127 (§4) | 7 to 11 Oct 2026 | Keeps the phrase covered without breaking rule 2 | Rank-tracker rows |
| 8 | "Nothing invented" on a live page: "No fake metrics, testimonials, reviews, ratings, addresses, team sizes, job openings or client logos." | SEO-PRACTICES §1, principle 3; §12 | The audit, 29 Sep 2026 | Honesty; the never list | The `placeholder` lint on LIVE builds; the consent register |
| 9 | Open proposals: "No clinic runs Odanta yet. This is the system we would build for yours: the design, the scope and the price are ready." The same line, reworded, on Tailora and Lintora | Dental plan §11, C4 ("None: required by the house rules"); `HANDOFF-PROPOSALS.md` | Dental plan, 11 Oct 2026 | No customer runs any of the products | `scripts/proposals.test.mjs`: the honesty line in the first 150 words; "Sample data" on every screen |
| 10 | Never on a proposal: `used by`, `trusted by`, `customers love`, testimonials, ratings, client logos, user counts; `guarantee`; "NABIDH approved", "DHA certified", "ZATCA compliant" and the like; "ready-made software" | Dental plan §12.1 and §5.9; pets plan §12; construction plan §12 | 11 Oct 2026 | No users yet; no certification held | Test patterns in `scripts/proposals.test.mjs` (one list per product) |
| 11 | Own-brand wording: never "Our own product" within 80 characters of "Xale", never "Marketlube product" | `scripts/lib/it-lint.mjs` header; IT plan §17.11 | Push 25, 9 Oct 2026 | Xale is made by Xale Private Limited, "built by the team behind Marketlube" | Lint `own-brand`, every page. Note for this plan: a heading such as "Marketlube products" would fail the build |
| 12 | Partner wording: never "Odoo partner", "Zoho partner", "certified Odoo or Zoho", "implementation partner" in a title, H1, H2 or meta description | `scripts/lib/it-lint.mjs`; SEO-KEYWORDS §3 | The founder, 8 Oct 2026: "We are not zoho partners or odoo." | We hold no partner status | Lint `partner-wording`. It does not stop the word "partner" about a client's build ("your build partner") |
| 13 | Voice: "Marketlube is a growth partner, never a "studio"." No em dashes | SEO-PRACTICES §1, principle 11; the founder, 30 Sep 2026 | The founder's own words | His positioning; em dashes "give ai vibes" | Lints `studio` and `dashes` |

### A2. Product pages

| # | Rule (quoted) | File and section | Set by, when | Why | Enforced by |
|---|---|---|---|---|---|
| 14 | Skip list: "software-product queries ("lead management software", "best crm software", "erp software")" and, since push 25, "industry ERP and business-software products ("erp for trading", "school erp software")" | SEO-KEYWORDS §3 | Keyword map version 3 (29 Sep); the IT plan added the second part on 9 Oct 2026 (§17.8) | IT plan §11.1: "software product shopping: vendors and lists hold page 1" | No lint; it is a planning rule |
| 15 | "Our IT pages target the hiring intent ("crm development company", "ai development company"), never the product ("crm software", "ai crm", "ai voice agent")." | SEO-KEYWORDS §0, rule 7 | IT plan §17.8, push 25, 9 Oct 2026 (Critic, SEO 14) | Product searches for CRM and AI belong to xale.in; one owner across our own domains | Keyword rows |
| 16 | Never as pages: "industry-by-product pages ("ERP for trading", "CRM for real estate")" | IT plan §2b.3, "Never as pages" | IT plan, 9 Oct 2026 | Its coverage table row 205: Kerala industry software searches, "none (industry software is product shopping)", "never". The ERP-INDUSTRY cluster measured about 6,200 searches a month in India (range 1,240 to 12,400; Keyword Planner, run 8 Oct 2026) and was skipped | Planning rule |
| 17 | **The exception that already exists (branches only):** "a proposal page may carry its solution's product phrase in its slug, title and H1 when it offers a priced build of that solution ... It answers the product search with a build, a scope and a "from" price, says near the top that no one runs the product yet, and never reads as a vendor's product page (no Product, SoftwareApplication, rating or review markup). Every other page and every post keep the software-product rule above, and a proposal never gets a page per place or per wording" | SEO-KEYWORDS §3, "Proposals and their product phrase", on `feat/dental` and `review/lintora`. Not on `redesign/midnight` | The dental release, 11 Oct 2026 (dental `site.md` §6.1), on the founder's 02:20 go | The founder asked for a named product page; the proposals plan (10 Oct) already let SafarDesk target "school transport management system" | `ROW_ALLOW` in `seo-lint.mjs` lets any `/proposals/<slug>` route exist without a keyword row |
| 18 | Where a product page lives: `/proposals/<slug>`, "not `/products/odanta` (it would present unbuilt software beside Xale and ReelsBuddy, which run and have users) and not a root keyword URL (the root is kept for city and market pages)" | Dental plan §5.1; `site.md` §1.1 | Dental plan, 11 Oct 2026; default C2 | Honest for a system no one uses yet; reuses the template, PDF, tour and sitemap group | The registry in `src/content/proposals/index.ts` |
| 19 | Slug: "no product name (a rename never needs a redirect) and no place (no client anywhere)" | Dental plan §5.1, C2; pets `seo.md` §5.1; construction `seo.md` §5.1 | 11 Oct 2026 | A place in the slug "would claim a client or a local presence we don't have, and it would be the first page of a place-swap set" (`site.md` §1.2) | Nothing in code. SafarDesk's slug ends in "-kuwait" because a real Kuwait buyer asked for that quote |
| 20 | Proposal markup: "Never `Product`, `SoftwareApplication`, `AggregateRating`, `Review` or `FAQPage`." An open proposal carries one Service with one `minPrice` Offer per currency | Dental plan §5.7; SEO-PRACTICES §5.4 ("Forbidden: ratings or reviews about ourselves") | 11 Oct 2026; the audit | No users, so no ratings; a "from" price is a minimum | Lint `proposal-ld` (`PROPOSAL_LD_NEVER`) |
| 21 | The `/proposals` hub "stays noindex until it holds 3, so it is never a thin page" | Proposals plan §1 (`docs/research/proposals-2026-10-10/plan.md`) | 10 Oct 2026; the founder's "go." at 13:55 | Thin page rule | `PROPOSAL_HUB_MIN = 3` in `src/content/proposals/index.ts`; `indexable.ts` |
| 22 | "Every new proposal must carry its own facts (the unique-facts lint applies), never a template with a new name swapped in, so the library never reads as doorway pages." | Proposals plan §3 | 10 Oct 2026 | The founder's own idea of compounding ("so we can use that for seo as well. compounded as we generate more proposals") made safe | Lint `proposal-family`: at most 20% shared 8-word sequences between any two proposals, at least 5 numbers, dates or names no other proposal carries. Elements marked `data-lint-template` are left out of the count |
| 23 | A proposal never counts as proof: "Concepts (real: false), proposals and products never count" | `src/lib/gates.ts`, `segmentProof`; SEO-PRACTICES §2.4 | Push 23, 10 Oct 2026 | Proof must be real client work | Gate code |
| 24 | Proposals themselves have no proof gate: every proposal in the registry is indexable and in the sitemap | `src/lib/indexable.ts`, `proposalUrls` | 10 Oct 2026 | A proposal is a plan to build; its honesty line stands in for proof | By design; the only guards are rules 20 and 22 and the tests |

### A3. Feature pages and wording variants

| # | Rule (quoted) | File and section | Set by, when | Why | Enforced by |
|---|---|---|---|---|---|
| 25 | "Never: a page per place, wording variants as pages, feature sub-pages of the proposal, or a standalone "AI receptionist for dental clinics" post (plan §7.7)." | `docs/SEO-BLOG-PLAN.md`, Wave 5 (branches); dental plan §7.7 | Dental plan, 11 Oct 2026 | `site.md` §4.4: feature sub-pages are "thin pages; they are sections with anchors"; variants break "one intent, one URL" | Planning rule. The cluster lints (rule 46) would bite near-copies |
| 26 | "No wording variants as pages: construction management software, construction project management software, construction crm, builder crm, contractor billing, ra bill software, boq software, labour management, construction payroll, equipment management, site camera." and "No feature sub-pages of the proposal ...; modules are H2s." | Construction `seo.md` §7 | Cloud session, 11 Oct 2026 | Each H2 of the page "owns one phrase family" (§5.4) | Planning rule |
| 27 | Feature topics may become posts later, on evidence: "each needs the evidence and at least 5 facts no sibling has", for example dental inventory when "Keyword Planner shows 10 to 100 or more in India ... and the Google read shows guides or templates (not only products) on page one" | Dental plan §7.7 (DN12 to DN15); construction `seo.md` §6.4 (BOQ, daily progress report, equipment cost, paying subcontractors) | 11 Oct 2026 | Features the page already shows earn a URL only when searched as guides | Planning rule |
| 28 | One page per intent: "Google "generally won't show more than two web page listings from the same site in our top results"" | IT plan §2b.1, quoting Google's "A guide to Google Search ranking systems" (page dated 10 Dec 2025; read 9 Oct 2026 by the IT plan's stages) | IT plan, 9 Oct 2026 | "a second page for the same pool trades places with the first" | Stop rule in IT plan §2b.4: "two of our pages trading impressions for one query merge" |

### A4. Pricing

| # | Rule (quoted) | File and section | Set by, when | Why | Enforced by |
|---|---|---|---|---|---|
| 29 | `/pricing` is "a single page, never one per city or country" | IT plan §5.11 (Gate); SEO-KEYWORDS §1.1, the `/pricing` row | Push 25, 9 Oct 2026; the founder delegated pricing on 8 Oct at 23:58 (D56) | One owner for our own prices | `indexable.ts` lists one `/pricing` |
| 30 | `/pricing` owns "price" and "package" words; cost posts own "cost": "no "cost" in its title, H1 or H2s" | SEO-KEYWORDS §1.1; IT plan §5.11 (Critic, SEO 4) | 9 Oct 2026 | Stops `/pricing` and the cost posts competing | Keyword rows |
| 31 | Prices only from `src/content/prices.ts`, "never typed on a page"; printed as "From", before tax; Gulf figures "fixed figures set for Gulf projects, ... never a live conversion of the rupee price" | IT plan §5.11; dental plan §11 (C5) and §12.1 item 6; `HANDOFF-PROPOSALS.md` house rules; `prices.ts` header | 9 and 11 Oct 2026 | Page, `/pricing`, Offers and `llms.txt` can never disagree | Lint `price-consistency`: every "from" figure on a price page or a listed price post must equal a row in `prices.ts`, in its own currency. It reads only the pages in `pricePagePath` (service pages, `/pricing`, the Calicut page, open proposals) and the posts in `PRICE_POSTS` |
| 32 | A row marked `listedOn: "proposal"` may print only on its own page and on the posts that sell it | `scripts/lib/it-lint.mjs`, `PROPOSAL_ROW_POSTS` (branches) | Dental build, 11 Oct 2026 | Keeps product add-on prices off unrelated pages | The same lint |
| 33 | "No FAQ markup on our own prices." | IT plan §5, rule 4 (Critic, proof 15); SEO-PRACTICES §3 ("`FAQPage` markup only for informational answers ..., never for pitch") | 9 Oct 2026 | An answer that states our price is pitch | Lint `proposal-ld` (no FAQPage on proposals); content flags elsewhere |
| 34 | Which product rows `/pricing` shows: Odanta Core and Odanta care only (C10); Tailora's stay "proposal-only ... until you release it; then list Core and care" (W10); Lintora's "Proposal only until you release the page; then list Core and care" (PD13) | Dental plan §11; pets plan §11; construction plan §11 | 11 Oct 2026, defaults | `/pricing`'s JSON-LD offers every listed row, so a listed row must be visible there | `listedPrices` in `prices.ts` |
| 35 | Never: "per-country price pages" | Dental `site.md` §4.4 | 11 Oct 2026 | Place-swap sets | Planning rule |
| 36 | Rule 4 across domains: `/pricing`'s "AED, QAR and SAR columns move to marketlube.ae's price page when `.ae` v0 opens" | SEO-KEYWORDS §1.1; IT plan §5.11 | 9 Oct 2026 (Critic, SEO 4) | One owner per intent across both domains | Not built; marketlube.ae showed no DNS on 11 Oct 2026, "so most likely still free for anyone to take" (TASKS D42) |

### A5. Comparison pages and lists

| # | Rule (quoted) | File and section | Set by, when | Why | Enforced by |
|---|---|---|---|---|---|
| 37 | A blog post owns "one informational or comparison intent" and never "any "[service] agency/company [place]" head term" | SEO-PRACTICES §2.1 | The audit, 29 Sep 2026 | Money pages own hire terms | Post validator and plan rows |
| 38 | "Buying guides are a pilot of two. Every statement about a named agency is a public, sourced, dated fact; no subjective verdicts; a method box; disclosure in the first paragraph; alphabetical order; quarterly re-check. A competitor-mention check (accuracy and legal) happens before publishing." | SEO-PRACTICES §2.5; SEO-BLOG-PLAN §F | The audit, 29 Sep 2026 | Reported drops for sites mass-publishing self-ranked lists | Review step before publishing |
| 39 | Never: "self-ranked "#1" lists"; ""best dental software" lists that rank anyone"; "a "best" or "top" construction software list" | SEO-PRACTICES §12; dental plan §7.7; SEO-BLOG-PLAN Wave 7 (branches) | 29 Sep and 11 Oct 2026 | As above | Planning rule |
| 40 | "Competitors named only in posts, with public, dated facts; never on the page." | Construction `seo.md` §6.3; dental plan §7.8 | 11 Oct 2026 | Accuracy and legal risk stay in posts that carry a "checked on" date | Review step; `PRICE_ALLOW` lists every vendor figure a post quotes |
| 41 | Every product post opens with a disclosure: "We build custom dental clinic software (Odanta), and monthly plans compete with it." | Dental plan §7.3; SEO-BLOG-PLAN Wave 5 | 11 Oct 2026 | We are a party to the comparison | In the posts |
| 42 | Vendor-pricing posts: "capped at 12, re-checked quarterly by lint, no affiliate links" | IT plan §12.2, D59 | 9 Oct 2026, default "Yes" | "the cap keeps the site's purpose clear" | Not found as a lint yet (IT plan puts the freshness lint in push 26) |
| 43 | Custom against Odoo or Zoho "is told as a break-even build, never at our floor prices alone" | IT plan, "The five things", item 4 | 9 Oct 2026 (Critic, proof 8) | Honest comparison | Posts B14, A6, IT3 |

### A6. Industry pages

| # | Rule (quoted) | File and section | Set by, when | Why | Enforced by |
|---|---|---|---|---|---|
| 44 | An industry page targets ""[industry] marketing agency kerala"" and never "generic service terms" | SEO-PRACTICES §2.1 | The audit | Industry pages are marketing pages | Keyword rows |
| 45 | "Industry pages: indexable at ≥2 real projects or one published case study at launch, ≥3 by day 90." | SEO-PRACTICES §2.4; SEO-KEYWORDS §1.4 | The audit | Proof before page | `industryIndexable()` in `gates.ts`. Today: `/industries/construction-interiors` and `/industries/education` are indexable; `/industries/healthcare` has 0 projects and is noindex; there is no pets industry page |
| 46 | Buyer pages under an industry need "≥2 published client case studies tagged with that buyer, ≥3 proof points in all (concepts, proposals and Xale's customers never count), a recorded intent check ... and ≥700 words not on the hub or a sibling"; they live at `/industries/{industry}/{buyer}`, "never at the root, never as new sibling industries, never one per city" | SEO-PRACTICES §2.2, §2.4; SEO-KEYWORDS §1.4a | Push 23, 10 Oct 2026, after the founder's "plan all this thoroughly first" (7 Oct) | Proof and a real search intent | `segmentIndexable()`; lints `island`, `overlap`, `h2-family` |
| 47 | The held healthcare page and the proposal: "`/industries/healthcare` (held) ... its own gate: 2 real healthcare projects or 1 published case study; the proposal never counts"; "Never linked: the held `/industries/healthcare` (noindex)" | Dental plan §7.5, §7.7 | 11 Oct 2026 | No links to noindex pages | SEO-PRACTICES §5.2, site-wide lists (main line only) |
| 48 | The construction industry page keeps its marketing intent and may link the product in one sentence: ""Need software, not marketing? See Lintora"" | Construction `seo.md` §5.8 | 11 Oct 2026 | Two intents, two pages | Planning rule |
| 49 | No construction client is named on the product page: "The builders Marketlube markets for (Luxart Builders, Hiline Developers) never named on the page (SD1), and never described as software clients anywhere." | Construction `seo.md` §5.9, §7; plan §11, SD1 ("Decided: no") | 11 Oct 2026 | "the consent register shows no consent on file for a new sentence" | Test patterns for Lintora's content |

### A7. Place pages: city, country, the Gulf

| # | Rule (quoted) | File and section | Set by, when | Why | Enforced by |
|---|---|---|---|---|---|
| 50 | "Earn every geo page. A city or country page exists only with real local proof. The rule covers *sections* as well as URLs: no place-name lists, neighbourhood chips or city sub-sections without a named local project." | SEO-PRACTICES §1, principle 2 | The audit, 29 Sep 2026 | Competitor mistakes (§11: Bluepin and Dinero, "geo doorway matrices; hundreds of thin posts") | Gates below |
| 51 | Geo gate: at least 3 local projects "with a verified client location", local buyers' questions, local price bands, local FAQs. "A real address only where we have one." | SEO-PRACTICES §2.4 | The audit | Real local proof | `locationIndexable()` (`gate: "local-proof"`, 3 verified real projects in the place) and `cityPageIndexable()` (3 published client case studies for that service in that city). Our own products and stakes never count (push 24b, main line only) |
| 52 | "At most 12 indexed commercial city/market pages on `.in`" | SEO-PRACTICES §2.2; SEO-KEYWORDS §1.5 | The audit | Keeps the set small and earned | `MAX_INDEXED_GEO_PAGES = 12`; lint `geo-cap`. The lint counts only root URLs shaped `/{words}-company-{place}` or `/{words}-agency-{place}`. 4 slots are used today (Kerala, Dubai, GCC, the Calicut web page) |
| 53 | "Doorway pages · place-name lists without proof" on the list of things we will never do | SEO-PRACTICES §12 | The audit | Google's spam policies | Planning rule |
| 54 | **The founder's own words:** "Page count alone doesn't rank. Each location page needs its own content (local clients, pricing, case studies). Near-duplicate city pages can be treated by Google as doorway pages and hurt the site. so keep in mind, every pages you build are very data rich and not some template like writing, very proper based on pages specific contents" | `docs/research/it-founder-answers-2026-10-08.md`, 8 Oct 2026, 23:50 | The founder | His own correction, 15 minutes after he suggested "300+ pages" | The IT plan applies it: "no city or market page without its own local clients, local pricing and case studies" |
| 55 | "No city or country grids, no place twins (Dubai and UAE, Doha and Qatar), no wording variants as pages, no "custom X in <place>" pages (242 of the 708 phrases have no data anywhere), no Gulf country pages without clients there, no UAE service pages on .in" | IT plan §1, "What we won't do" | IT plan, 9 Oct 2026 | Demand data and Google's policy | Planning rule |
| 56 | Google's own words, as the IT plan quotes them: doorway abuse includes "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page" and "Creating substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy"; scaled content abuse applies "no matter how it's created" | IT plan §2b.2, quoting Google's "Spam policies for Google web search" (page dated 28 Aug 2026; read 9 Oct 2026 by the IT plan's stages; not re-read today) | Google | Google's spam policy | Outside rule |
| 57 | "Dubai service intents belong to `marketlube.ae`; on `.in` they are one-sentence mentions, never H2s, and are not tracked." In the gated backlog, "Dubai service pages on `.in` · country subdomains" carry the gate "never" | SEO-KEYWORDS §0, rule 4; §1.6 | Keyword map version 3, 29 Sep 2026 | "The deciding variable in every ranking Dubai result is a verifiable UAE entity and address" (§2) | Keyword rows; no hreflang lint until `.ae` exists |
| 58 | Product place pages: "**No product page for any place, ever** (doorways). Country guides as **posts**, each with at least 5 facts no sibling has, at most 20% shared text, "not legal or tax advice", a checked-on date and the local price" | Dental plan §11, C11 | Dental plan, 11 Oct 2026; default ran on the founder's 02:20 go | He "asked for the places by name ... and hates near-duplicate city pages" (plan §7.1) | Lints `dental-cluster`, `pets-cluster`, `construction-cluster` |
| 59 | The never list by name: "a product page per place (`/dental-clinic-software-kerala`, `-kochi`, `-calicut`, `-dubai`, `-uae`, `-abu-dhabi`, `-qatar`, `-doha`, `-kuwait`, `-saudi-arabia`, `-riyadh`, `-oman`, `-bahrain`, under any folder)" | Dental plan §7.7; the same list for construction in `seo.md` §7, and for pets in `seo.md` §5.9 | 11 Oct 2026 | "No client in any of these places; the place-swap set is Google's own doorway example" (`site.md` §4.4) | Planning rule only. No lint would stop such a URL (see section (c), lint gaps) |
| 60 | How places appear on the product page: "One H2, one table, no per-country H2s or H3s, no "dental software in <country>" headings", with the line "We are in Calicut, Kerala. Gulf clinics work with us remotely, in their hours." | Dental plan §5.5.11; `site.md` §4.5 | 11 Oct 2026 | "This is information, not a list of places we serve" | The page's `MarketsSection` |
| 61 | Why a guide per place is not a doorway: "each answers "what must a dental clinic system do in this place", with its own outline (no shared skeleton), its own facts and its own currency; none is titled or worded as "dental software company in <place>"; each sends the reader to the one page that sells". Guard R15: a Qatar or Kuwait guide publishes "only while at least 5 of their own facts stand at a primary or secondary source on publish day, else they fold into DN6" | Dental plan §7.1, Review fixes R15 | 11 Oct 2026 | Google's "island" test for doorways | The cluster lints |
| 62 | Kochi and Calicut "get no URL: no rule differs from the rest of Kerala and we have no clinic there"; both sit in one Kerala guide's title and one section | Dental plan §7.1, §7.4 | 11 Oct 2026 | Nothing only Kochi has | Planning rule |
| 63 | A place split is allowed later on evidence: "20 or more impressions in 28 days on Abu Dhabi or Malaffi queries landing on DN2, and at least 5 facts DN2 doesn't carry" | Dental plan §7.7 | 11 Oct 2026 | Search Console proves the demand first | Dated checks in plan §10.4 |
| 64 | "Arabic only with a named native reviewer. No machine-translated pages." | SEO-PRACTICES §4; dental C13 | The audit; 11 Oct 2026 | Quality | No Arabic route exists |

### A8. When a new page is allowed, and the pace

| # | Rule (quoted) | File and section | Set by, when | Why | Enforced by |
|---|---|---|---|---|---|
| 65 | A new page needs "All four: (1) a distinct intent, (2) dedicated pages rank for it, (3) ≥3 real proof points recorded in the content files, (4) ≥700 words that do not repeat the parent. Otherwise an H2 or a post." | SEO-PRACTICES §2.3 | The audit, 29 Sep 2026 | Stops thin and duplicate pages | For service pages only: `proofGate` and `serviceProof()` (3 distinct proof subjects). Not applied in code to proposals or posts |
| 66 | "Our own builds (Xale, ReelsBuddy, our accounting software) count as proof points for service pages, labelled as ours, each subject once; never for city or market gates" | SEO-PRACTICES §2.3; IT plan D54 | The founder, 8 Oct 2026 (D54, "a rule change the founder sees first") | Opened the ERP and app pages | `serviceProof()` |
| 67 | "One home per proof. Each build is told in full on one page and named in one plain sentence, linked to that home, anywhere else" | IT plan §5, rule 1 (Critic, SEO 2, proof 13) | 9 Oct 2026 | So sibling pages never read as a template | Lints `it-overlap` and `unique-facts` |
| 68 | The ERP page itself is on trial: "90 days after indexing, fewer than 20 impressions in 28 days on the ERP group, page-filtered, merges it into the software page with a 301" | SEO-KEYWORDS §1.2, the ERP row; IT plan D55 | 9 Oct 2026 | "Every Kerala ERP build wording has no data" | A dated check |
| 69 | A child page splits off only when "a parent page [is] showing 20+ impressions in 28 days at position 8 to 30" | IT plan §2b.4, the ramp, months 4 to 6 | 9 Oct 2026 | Evidence before a split | A dated check |
| 70 | The pace rule, as written: "below 70% of known URLs indexed, new indexable URLs next week ≤ max(2, half of the URLs Google newly indexed this week) ... New money pages (service, city, market) wait for 80% indexed, the scorecard's line, except push 25's ERP page, app page and `/pricing` (D67, to the 1 Dec review). A freeze ... only on a falling trend" | SEO-PRACTICES §4; IT plan §2b.4; `docs/launch/scorecard.md` | IT plan D61, 9 Oct 2026 | "indexing, not drafting, is now the limit (34 of 118 known URLs indexed on 4 Oct 2026)" | Weekly reading. **Changed on 11 Oct: see section (d)** |
| 71 | Proposals: "one new URL now, inside the weekly budget (Google has indexed about 30% of our pages, so proposals go out one or two a week, not in bulk)" | Proposals plan §3 | 10 Oct 2026 | Indexing | Superseded in part on 11 Oct; see section (d) |
| 72 | A proposal is not a "money page" for the 80% line: `/proposals/<slug>` is "One URL through the daily indexing plan, as SafarDesk did", while `/products/<name>` or a root page is "A new money page: waits for 80% indexed" | Dental `site.md` §1.1 | 11 Oct 2026 | The reason the product pages sit under `/proposals/` | Reading of the rule, not code |
| 73 | Big SEO page families are planned first and built on the founder's go: "plan all this thoroughly first, okay? then only implement" | The founder, 7 Oct 2026 (saved preference) | The founder | He wants the reasoning before pages multiply | Working practice |

### A9. Uniqueness checks in code

| # | Check | Where | What it does |
|---|---|---|---|
| 74 | `overlap` (20%) | `scripts/lib/buyer-lint.mjs` (`OVERLAP_N = 8`, `OVERLAP_MAX = 0.2`) | Two pages may share at most 20% of the smaller page's 8-word sequences. Template elements, navigation, breadcrumb and footer are left out |
| 75 | `unique-facts` (5) | `scripts/lib/it-lint.mjs` (`UNIQUE_MIN = 5`) | Each page in a family must carry at least 5 numbers, dates or names no sibling carries |
| 76 | `proposal-family` | `seo-lint.mjs` (branches) | Rules 74 and 75 across every proposal |
| 77 | `dental-cluster`, `pets-cluster`, `construction-cluster` | `seo-lint.mjs` (branches) | Rules 74 and 75 across a product's page, the other proposals and that product's posts on disk, held ones too. Each cluster is a hand-written block with its own list of posts |
| 78 | `h2-family`, `island` | `buyer-lint.mjs` | No two pages in an industry family share more than two H2s; a buyer page and its hub must link each other |
| 79 | "A rule that is not enforced by a checklist or by code is not a rule" | SEO-PRACTICES, preamble | The audit's own finding: "most of our failures were written rules nobody enforced" |

---

## (b) What exists or is planned, per product

No customer runs any of the four. Every page says so, or, for SafarDesk, says it is a proposal prepared for one buyer.

### B0. Shared pieces

| Piece | State |
|---|---|
| `/proposals` hub | Title "Software Proposals, Prices and Sample Screens". Noindex on the live site (1 proposal). It turns indexable by itself at 3 proposals (`PROPOSAL_HUB_MIN`), so with Odanta and Tailora merged it joins the sitemaps and `llms.txt` |
| `/pricing` | Live since 9 Oct 2026. Title "Website Packages and Software Prices in Kerala". Six priced sections, each an H2 in price words, then what is billed separately and the FAQs. On the branches it gains two rows, Odanta Core and Odanta care, in the CRM and ERP section |
| `/services/erp-development` | Live since 9 Oct 2026, "Custom ERP Development Company in Calicut, Kerala". Owns the hire intent ("custom erp development company kerala"). On a 90-day exit test (rule 68). Proof: ReelsBuddy's ERP, our accounting software (modules only), Xale's modules |
| `/services/custom-software-development` | Live. The dental plan adds one line naming the proposals ("Proposals with prices and sample screens: SafarDesk for school transport, Odanta for dental clinics"). The proposals plan wanted pillar links to SafarDesk too; `site.md` §4.6 says they were "never added" |
| Related live posts | B14 `custom-erp-vs-odoo-zoho`, A6 `zoho-crm-vs-custom-crm`, IT3 `odoo-pricing-india`, IT2 `erp-implementation`, IT1 `app-development-cost-india`, B11 `custom-software-development-cost-india`, A5 `real-estate-crm-kerala`, C9 `low-code-vs-custom-software`, A17 `clinic-marketing-kerala`. The blog category "Software, ERP and Apps" opened on 11 Oct 2026 |
| Industry pages | `/industries/construction-interiors` indexable (marketing intent, 5 projects and the Luxart case study); `/industries/education` indexable; `/industries/healthcare` noindex (0 projects); no pets page |
| Keyword Planner | No run has covered dental, pet or school transport phrases. The dental prompt (98 phrases) and the dental Google read (25 searches) are written, proposed as N55 and N56, and not run. A few construction phrases were measured in the 8 Oct 2026 IT run (below) |

### B1. SafarDesk (school transport)

| Item | Detail |
|---|---|
| Kind | A **client** proposal: one buyer's quote, "A student transport company in Kuwait (about 60 vehicles, 60 staff and 700 students)". It is not an open product page |
| URL and state | `/proposals/school-transport-management-system-kuwait`. Live since 10 Oct 2026, 16:57 IST; narrated tour (58 seconds) since 18:07; 19-page PDF. First URL in the daily indexing plan |
| Title | "School Transport Management System, Kuwait: Proposal" (51) |
| H1 | "Student and Driver Management Platform", with "A transport management system for a student transport company in Kuwait" |
| Meta | "A school transport management system for Kuwait: students, fees, trips, drivers, payroll and accounts in one app, by the team behind Xale CRM. See the price." |
| Phrases it targets | "school transport management system", "transport management system kuwait", "student transport software", "bus fee management" (proposals plan §3) |
| Price | INR 2,50,000 in total, typed on the page (a quote, so the price lint leaves it alone); 50% in advance, 50% on completion and testing approval; "Valid until 9 November 2026". No row in `prices.ts`, none on `/pricing` |
| Posts | None written, none planned. DN4 (the dental Kuwait guide) will name it "as a proposal" |
| Keyword row, tracker | No SEO-KEYWORDS row (allowed by `ROW_ALLOW`); no rank-tracker row. The plan's "Keyword Planner check of 30 school-transport phrases" is not on file as run |
| Gaps for this plan | There is no general SafarDesk page. The only page is a dated quote for one Kuwait company, and "SafarDesk is a working name" in its own text. A general page would be a new open proposal (for example a place-free slug), with its own rows in `prices.ts` |

### B2. Odanta (dental clinics)

| Item | Detail |
|---|---|
| Kind and state | Open proposal. Built on `feat/dental` (worktree `.claude/worktrees/dental`), in review, **not live**. The film is not in yet: no Odanta tour files in `public/proposals/` and no tour entry in `films.ts` on the worktree. PDF printed (24 pages) |
| URL | `/proposals/dental-clinic-management-software` |
| Title | "Odanta: Dental Clinic Management Software" (41; 54 with the site suffix). Fallback "Odanta: Custom Dental Clinic Management Software", only by the plan's §10.2 rule after the Google read |
| H1 | "Odanta: dental clinic management software, built for your clinic" |
| Meta | "Odanta, custom dental clinic software from INR 1,00,000: calendar, billing, stock, reminders and a patient app; AI as add-ons. By the team behind Xale CRM." (155) |
| Kicker | "Proposal · Custom dental clinic software" |
| Phrases | Primary "dental clinic management software"; also "custom dental clinic software", "custom dental software", "dental clinic software", "dental practice management software". Tracker rows K186 to K207 and B14 (the name) |
| Features on the page | 282 listed: 199 core, 33 add-ons, 48 later, 2 standing rules. Ten interactive sample screens. Sections "What a clinic needs, and what Odanta does" (11 needs), "The AI front desk", "Every area of a dental clinic" (a 26-area coverage table), "What changes by country" (7 rows) |
| "Why us" on the page | "Work we have done" (Xale CRM, ReelsBuddy's ERP, ZAJEL, each in its published words); "Anything and everything can be customised"; "We can build other software too" |
| Price rows (`prices.ts`, branches) | `dental-core` INR 1,00,000 · AED, QAR or SAR 5,000 · KWD 400 · OMR or BHD 500 (listed on `/pricing`); `dental-care` INR 2,000 a month · 500 · KWD 40 · OMR or BHD 50 (listed on `/pricing`); proposal-only: `dental-branch` 25,000 · 1,500; `dental-voice-flow` 50,000 · 2,500; `dental-arabic` Gulf only, 5,000; `dental-paylink` 25,000 · 1,500; `dental-apps` 1,00,000 · 5,000. AI at the list's rows: `ai-assistant` from INR 1,50,000, `ai-voice` from INR 2,00,000. Quoted, no row: insurance e-claims and the Gulf country packs |
| Posts written (4, dated 2026-10-11, the planned release day; not live) | DN7 "Custom Dental Software or a Monthly Plan? How to Decide" (keyword "custom vs off the shelf dental software"; also "importance of custom dental software", the founder's words) · DN1 "Dental Clinic Software in Kerala: Kochi to Calicut" ("dental software kerala") · DN2 "Dental Software in Dubai and the UAE: What It Must Do" ("dental software dubai") · DN8 "Dental Software Cost in India (2026): Plans and Custom" ("dental software price in india") |
| Posts planned, no file yet (6) | DN4 "Dental Clinic Software in Kuwait: KNET, Arabic, Data" · DN3 "Dental Clinic Software in Qatar: Data, Consent, Costs" · DN11 "Dental Recalls and Follow-Up Calls: Rules and Automations" · DN10 "WhatsApp Appointment Reminders for Dental Clinics" · DN6 "Dental Clinic Software Rules in India and the GCC" (Saudi Arabia, Oman and Bahrain inside) · DN9 "Dental Clinic Software Features: A Buyer's Checklist" |
| Held for evidence | DN5 (a Saudi split), DN12 inventory, DN13 billing, DN14 patient portal, DN15 lab cases; an Abu Dhabi split |
| Open before any paid launch | C1: the name checks (a ten-speaker check, a trademark search). C23: the cost of building the Odanta base once is "not estimated", so INR 1,00,000 and "within 6 weeks" are at risk for a first clinic |

### B3. Tailora (pet care)

| Item | Detail |
|---|---|
| Kind and state | Open proposal. Built by a cloud session; in the Lintora worktree's tree. **Not live, held.** No film (a 14-scene tour stage waits for voice and music). PDF 25 pages. Release order: after Odanta (W12) |
| URL | `/proposals/pet-care-management-software` |
| Title | "Tailora: Pet Care Management Software for Vets and Groomers" (59, absolute) |
| H1 | "Tailora: pet care management software, built for your business" |
| Meta | "Tailora, pet care software from INR 1,00,000 for vet clinics, groomers, boarding and pet shops: bookings, vaccine reminders, billing, stock and AI add-ons." (155) |
| Phrases | Primary "pet care management software". Secondary, one H2 each: veterinary practice management software, vet clinic software, pet grooming software, pet boarding software, kennel software, pet shop billing software and more. **Every pet phrase is "volume not measured"**; 48 phrases are listed for one Keyword Planner run |
| Features | 232: 166 core, 42 add-ons, 23 later, 1 rule. Twelve sample screens. Four kinds of business on one page (vet clinic, grooming, boarding and daycare, pet shop) |
| Price rows (all proposal-only until release, W10) | `pets-core` INR 1,00,000 · 5,000 · KWD 400 · OMR or BHD 500; `pets-care` INR 2,000 a month · 500; `pets-branch` 25,000 · 1,500; `pets-voice-flow` 50,000 · 2,500; `pets-arabic` Gulf only, 5,000; `pets-paylink` 25,000 · 1,500; `pets-apps` 1,00,000 · 5,000 |
| Posts written (4, all held, dated 2099-01-01) | P1 "Pet Dog Licence in Kerala: Steps on K-SMART" ("dog licence kerala") · P2 "Pet Registration in Dubai: What Clinics and Boarders Check" ("pet registration dubai") · P3 "Dog and Cat Vaccine Reminders in India: A Calendar" ("vaccine reminder for pets"; a practising vet must read it first) · P4 "Grooming Salon Software Cost in India: A Rupee Breakdown" ("pet grooming software price") |
| Later | "Pet Shop Rules 2018: Records Your Billing Must Keep", after Keyword Planner and a read of the Gazette |
| Open | W1: the name. Tailora's own SEO file says of Tailora "taken as software and as a pet brand, do not use" and recommends Faunly; the build kept Tailora by the brief's rule. Every outside fact came from search summaries, not opened pages |

### B4. Lintora (construction ERP)

| Item | Detail |
|---|---|
| Kind and state | Open proposal. Built by two cloud sessions; branch `review/lintora` at `8c08092`. **Not live, held.** Production build passed on the cloud branch ("seo-lint: all checks passed"); the screens have had no independent visual review; an audit is running on the Mac today. No film. PDF 30 pages. Release order: after Odanta and Tailora (PL3) |
| URL | `/proposals/construction-erp-software` |
| Title | "Lintora: Construction ERP for Contractors and Builders" (54, absolute) |
| H1 | "Lintora: construction ERP for contractors, builders and interior fit-out firms" |
| Meta | "Lintora, construction ERP from INR 1,40,000: leads, BOQ estimates, team boards, purchases, labour, equipment, accounts, a client portal, WhatsApp updates." (154) |
| Kicker | "Proposal · Custom construction ERP software" |
| Phrases, with the only measured volumes any product has | Keyword Planner, Google only, run 8 Oct 2026 (1 Sep 2025 to 31 Aug 2026, ranges): "construction erp software" 1K to 10K a month in India, 10 to 100 in Kerala, the UAE and the five other Gulf states together; "construction erp" 100 to 1K in India; "construction crm" 100 to 1K in India; "best erp software for construction industry" 100 to 1K in India ("never in our titles"); "erp for construction company in dubai" no data in all six locations. Everything else is "volume not measured"; 66 phrases wait for a run |
| Planned headings | 19 H2s, each owning one phrase family, among them "Why custom, not another monthly app (custom construction erp; links CN7)" and "Work we have done" |
| Features | 380: 279 core, 71 add-ons, 29 later, 1 rule. Sixteen sample screens |
| Price rows (all proposal-only, PD13) | `construction-core` INR 1,40,000 · AED, QAR or SAR 5,500 · KWD 450 · OMR or BHD 550 (the founder's "from USD 1,500"; USD is not printed); `construction-care` INR 3,000 a month · 500; `construction-branch` 25,000 · 1,500; `construction-company` 50,000 · 2,500; `construction-site-view` INR 1,000 a month · 250; `construction-payroll-gcc` Gulf only, 5,000; `construction-arabic` Gulf only, 10,000; `construction-sales` 2,00,000 · 10,000; `construction-paylink` 25,000 · 1,500; `construction-apps` 1,00,000 · 5,000 |
| Posts written (10, all held, dated 2099-01-01) | CN1 "Construction ERP Cost in India (2026): Apps, ERPs, Custom" ("construction erp price india") · CN2 "Construction Software in Kerala: Kochi to Calicut" ("construction software kerala") · CN3 "Construction Software in the UAE: WPS, VAT, Midday Break" ("construction erp uae") · CN4 "Construction Software in Saudi Arabia: ZATCA, Mudad, GOSI" ("construction erp saudi arabia") · CN5 "RA Bills and Retention for Contractors in India and the GCC" ("ra bill format") · CN6 "Construction Payroll in the GCC: WPS and Summer Work Hours" ("wps payroll software") · CN7 "Construction ERP or a Site App? How Contractors Choose" ("construction erp vs construction management software"; also "custom construction erp") · CN8 "Live Site Cameras for Clients: Privacy Rules for Builders" (only after a lawyer's read) · CN9 "Construction CRM for Contractors: Enquiry to Signed Job" ("construction crm") · CN10 "Construction Software Cost in the GCC: Six Countries, 2026" ("construction software price uae") |
| Later, on evidence | BOQ and estimates; a daily progress report template; equipment cost per hour; paying subcontractors on time |
| Open | N1 and PL4: the name is "Not cleared: no web, app store or register search could run"; "No release before the web, app store and register searches". PD1: the base's build cost is not estimated. Twelve outside facts to re-read at source (`critic.md` §3). SD1: no construction client named |

### B5. The count of staged URLs

| Product | Page | Posts written | Posts planned | New URLs |
|---|---|---|---|---|
| Odanta | 1 | 4 | 6 | 11 |
| Tailora | 1 (and the hub turns on) | 4 | 0 | 6 |
| Lintora | 1 | 10 | 0 | 11 |
| Total | 3 pages and the hub | 18 | 6 | 28 |

Against this: 179 pages in the sitemaps on 11 Oct 2026 (TASKS G32) and 34 indexed on the last reading (section (d)).

---

## (c) Each page type he asks for, against the rules

For each: what our files allow today, what forbids it, what already answers it, and what would have to change (a rule, a lint, a gate). Risks are the ones our own files record.

### C1. "Why our products are the best": a page that explains why the product is the right choice

| | |
|---|---|
| Allowed today | A "why" section or heading on the product page. Two product plans already map one: "Why custom, not another monthly plan" (pets `seo.md` §5.4, item 11) and "Why custom, not another monthly app" (construction `seo.md` §5.4, item 16). A decision post per product: DN7 and CN7 exist. A neutral FAQ question that carries the buyer's "best" phrase (rule 6). "Best" in body copy (no rule or lint forbids it) |
| Forbidden today | "Best", "top" or "#1" in a title or H1 (rules 2 and 3; lint and test). Self-ranked lists (rule 39). Any claim that rests on users, ratings, results or certifications (rule 10), because no one runs the products. Naming competitors on the product page (rule 40) |
| Already answers it | The proposals' "What a clinic needs, and what Odanta does", coverage table, price block and "Work we have done"; DN7 (a five-year cost model at 1, 3 and 5 chairs against eight Indian plans), CN7 (a 13-area coverage table and five-year figures), P4 |
| A separate "Why Odanta" URL | Not named in any never list, but it meets rule 28 (two of our pages for one intent trade places), rule 65 (a distinct intent that dedicated pages rank for) and the watch already set between the page and DN7 on "custom dental software" (K187 and K207) |
| What would have to change | To put "best" in a title or H1: SEO-PRACTICES §2.5, the `best` lint, and the proposals test. To say "best" as a claim in body copy: nothing in code, but principle 5 ("Proof beats adjectives") and the honesty rules would be broken in spirit unless each claim is a checkable fact |
| Risk on record | "the reported drops for sites mass-publishing self-ranked lists" (SEO-PRACTICES §2.5). Construction research: "best erp software for construction industry" is searched 100 to 1K a month in India, and one vendor site answered almost every India search the researchers ran with near-identical "Best ... 2026" and "Top 10 ... 2026" posts (construction `seo.md`; web search, read 11 Oct 2026, not Google's order) |

### C2. Feature pages

| | |
|---|---|
| Allowed today | Features as sections and H2s of the product page (Lintora's 19 H2s each own a phrase family). A features checklist post (DN9, planned, with a downloadable checklist). Feature guides as posts once Keyword Planner and a Google read support them (rule 27) |
| Forbidden today | "feature sub-pages of the proposal" and "wording variants as pages" (rules 25 and 26), in all three product plans and in the blog plan's waves 5, 6 and 7 |
| What would have to change | The never lists in dental plan §7.7, pets `seo.md` §7 and construction `seo.md` §7, and SEO-BLOG-PLAN's wave notes. Each new page would need adding by hand to its cluster lint (rule 77) and, if it prints a price, to the price lint's lists (rule 31). SEO-PRACTICES §2.3's test (3) asks for 3 real proof points; a feature of an unbuilt product has none of its own |
| Risk on record | Thin pages (`site.md` §4.4). Google's scaled content policy applies "no matter how it's created" (rule 56). Feature phrases are unmeasured for every product |

### C3. "Why we are the best partners for a custom construction ERP build": a hire page per industry

| | |
|---|---|
| Allowed today | The hire intent in general belongs to `/services/erp-development` (rule 15). The product page already carries the custom-build intent for its trade: Lintora's kicker is "Proposal · Custom construction ERP software" and CN7 answers "custom construction erp"; Odanta's kicker and meta carry "custom dental clinic software", and its plan says the custom-build search "is the intent our offer matches". The ERP page may link the proposal in "one sentence ("a construction ERP we have scoped, with a price"), never "construction erp software" as its own heading" (construction `seo.md` §5.8) |
| Forbidden today | A separate money page for an industry and a service: the IT plan's never list (rule 16) and its coverage row "none (industry software is product shopping)". Every new service page carries `proofGate`: 3 distinct proof subjects (rule 65), and "one home per proof" (rule 67) means the ERP page's three subjects cannot be retold as construction proof. We have no construction software client, and SD1 forbids any line that suggests we built software for Luxart or Hiline (rule 49). New money pages wait for 80% indexed (rule 70) unless waived. The ERP page is itself on a 90-day exit test (rule 68), and a child splits off only on evidence (rule 69) |
| What would have to change | IT plan §2b.3's never list; SEO-PRACTICES §2.3 (3) or the `proofGate` on the new page; a waiver of the 80% line like D67; cluster and price lint membership. Or no rule at all, if the "partner" case is written as a section of the proposal and of the ERP page |
| Risk on record | Two of our own URLs for one intent (rule 28). "Partner" is safe as a plain word; "implementation partner" and any Odoo or Zoho partner wording fail the build (rule 12) |

### C4. Pricing pages

| | |
|---|---|
| Allowed today | The price block on each proposal, in seven currencies, with one `minPrice` Offer per currency. Rows on `/pricing` for a released product's Core and care (rule 34). Cost posts: DN8, P4, CN1 and CN10 are written |
| Forbidden today | A `/pricing` page per city or country (rule 29); per-country price pages (rule 35); a typed price anywhere (rule 31); FAQ markup on our own prices (rule 33); "cost" in `/pricing`'s own title or headings (rule 30) |
| A price page per product | No file names it, either way. It would repeat the proposal's own price block (rule 28) |
| What would have to change | For a new price URL: add it to `pricePagePath` so its figures are read; add it to `PROPOSAL_ROW_POSTS` if it prints proposal-only rows; decide its JSON-LD (the proposal already carries the Offers). For Tailora and Lintora rows on `/pricing`: flip `listedOn` at release (W10, PD13), no rule change |
| Risk on record | INR 1,00,000 and USD 1,500 hold only if each base is built once at our cost, and that cost is "not estimated" (C23, W2, PD1). The KWD figures rest on a rate assumption (`DINAR_RULE`) |

### C5. Comparison pages

| | |
|---|---|
| Allowed today | Comparison posts with public, dated, sourced facts, alphabetical and unranked, with our disclosure and an accuracy and legal check before publishing (rules 37, 38, 40, 41). DN7, DN8, CN1, CN7 and P4 already compare against named products. The founder's own lane: "we can custom built, better than zoho and odoo. So tackle odoo developers, by custom built, because we can compare them" (8 Oct 2026); B14, A6 and IT3 are live |
| Forbidden today | "Best" and "top" lists (rule 39); a verdict on a named competitor ("no subjective verdicts"); competitors on the product page (rule 40); more than 12 vendor-pricing posts (rule 42); buying guides beyond the pilot of two until its 90-day data is in (rule 38) |
| What would have to change | For "X or Odanta" style posts: nothing, if each owns a measured intent. For comparison tables on the product page itself: rule 40 in the dental and construction plans. Vendor figures must be added to `PRICE_ALLOW` with source and date |
| Risk on record | Vendor facts go stale: "Unico Connect changed its rupee figures on 9 Oct and kept its page's 11 June date" (SEO-BLOG-PLAN, IT1). Many of Lintora's vendor prices "were read as search summaries on 11 Oct 2026" and must be re-read on the vendors' own pages |

### C6. Industry pages

| | |
|---|---|
| Allowed today | Each product page is already the page for its industry. Existing indexable industry pages may link a product in one sentence (rule 48). A buyer page under an industry, once 2 client case studies are tagged to that buyer (rule 46) |
| Forbidden today | An industry page without real client work (rule 45): healthcare has none, pets has no page. A proposal as proof (rule 23). Industry-by-product money pages (rule 16). Pages per kind of buyer inside a product (a vet page, a groomer page, a contractor page, a fit-out page) are "wording variants as pages" under rules 25 and 26 |
| What would have to change | For software-led industry pages: SEO-PRACTICES §2.1 (industry pages target marketing terms) and §2.4, and `industryIndexable()`. For pages per kind of buyer of a product: the never lists, plus search evidence that does not exist yet (pets phrases are all unmeasured; the pets SEO file itself says the slug changes once, before launch, if "veterinary software" proves many times larger and the founder wants the page led by clinics) |
| Risk on record | Links to noindex pages are barred (rule 47) |

### C7. Product pages

| | |
|---|---|
| Allowed today | One open proposal per product, under the proposals note (rule 17), indexable with no proof gate (rule 24), each with its own facts (rule 22) |
| Forbidden today | `/products/<name>` and root URLs (rule 18); Product, SoftwareApplication, rating, review or FAQ markup (rule 20); "Marketlube product" wording (rule 11) |
| Gaps | SafarDesk has no general page (B1). The proposals note is not on the main line yet. The hub's title is about proposals, not products |
| What would have to change | Merge the branches so the note, the lints and the price rows exist on the main line. A general SafarDesk page needs a new content file, price rows and a place in `OPEN_PROPOSAL_PATHS` |

### C8. City and country pages

| | |
|---|---|
| Allowed today | One country table on each product page (rule 60). Place guides as posts, each with at least 5 facts only that place has (rules 58 and 61): DN1, DN2, CN2, CN3, CN4, CN6, CN10, P1 and P2 are written; DN3, DN4 and DN6 are planned. A place in a proposal's own URL when a real buyer there asked for the quote (SafarDesk; `ROW_ALLOW`'s comment reads "its solution + place long tail"). A split to a new place guide on Search Console evidence (rule 63). A city or market page with 3 verified local clients (rule 51), within the cap of 12 (rule 52) |
| Forbidden today | A product page for any place, "ever" (rule 58), by name (rule 59), in SEO-PRACTICES §1.2, §2.4 and §12, SEO-KEYWORDS §0 rule 4, §1.6 and the proposals note, IT plan §1 and §2b.3, the dental, pets and construction plans, and the founder's own words of 8 Oct (rule 54). Dubai service intents on `.in` (rule 57). Per-country headings on the product page (rule 60). Arabic pages (rule 64) |
| What would have to change | **Rules:** SEO-PRACTICES §1.2, §2.2, §2.4, §12; SEO-KEYWORDS §0 rule 4, §1.5, §1.6 and the proposals note's last sentence; IT plan §1 and §2b.3; dental C11 and §7.7, pets `seo.md` §5.9 and §7, construction `seo.md` §5.10 and §7. **Gates:** either a new gate for product place pages or an explicit waiver of `locationIndexable` and `cityPageIndexable`; we have no software client in any of these places, so the present gates would hold every such page at noindex. **Lints:** see the gaps below |
| Lint gaps a place page would slip through (read in the code today) | (1) `geo-cap` counts only root URLs with `-company-` or `-agency-` in them; a URL such as `/construction-erp-software-kerala` or `/proposals/construction-erp-software-kuwait` is not counted and not gated (a root route would need only a row in SEO-KEYWORDS to pass the `keyword-row` check). (2) `ROW_ALLOW` accepts any `/proposals/<slug>` without a keyword row, and `indexable.ts` lists every proposal with no gate. (3) The only code that would stop a place-swap set of proposals is `proposal-family` (20% shared text, 5 unique facts), and it leaves out everything marked `data-lint-template`. (4) The cluster lints are hand-written per product, so a new page type is unchecked until someone adds it |
| Demand on record | Construction: every place phrase measured is 10 to 100 a month, and "erp for construction company in dubai" has no data (Keyword Planner, run 8 Oct 2026); the construction file concludes "the case for one page and no place pages is in the data, not only in our rules". Dental: Google suggests "dental software kerala", "dental practice management software dubai" and "dental software saudi arabia"; Kochi, Calicut, Kuwait, Oman, Bahrain and Riyadh dental phrases returned no suggestions (dental `seo.md`, 11 Oct 2026). IT plan: "242 of the 708 phrases have no data anywhere" |
| What ranks on record | Competitors' swapped-name place pages do rank on Bing and DuckDuckGo: 72 of 160 Gulf dental results were such pages, and one vendor's UAE, Kuwait and Saudi pages share 91% to 93% of their text (dental `seo.md` §3.8, read 11 Oct 2026; web search, not Google's order). "how Google treats them is unknown until the read in section 9", and that Google read has not been run. IT plan §3.3: Kerala firms rank in the Gulf "with Gulf offices"; "Indian firms with no Gulf office rank only with templated city pages, which Google's policy calls doorways" (Bing, read through DuckDuckGo on 8 and 9 Oct 2026; web search, not Google's order). The same plan notes how small that field is: "Bing is about 2% of searches in India and 4% in the UAE" (StatCounter, September 2026, the IT plan critic's read, not re-read by me) |
| Risk on record | Dental plan §12.4, risk 10: "Doorway drift (a "quick page for Kuwait")", rated medium likelihood, high impact. Google: "Sites with large and well-established doorway campaigns might see a broad impact" (Search Central blog, 16 Mar 2015, as quoted in IT plan §2b.2) |

### C9. One table: page type by rule

| Page type he asks for | In the rules today | Exists | Smallest change that would allow more |
|---|---|---|---|
| Why the product is the right choice | Sections and posts: yes. Own URL: discouraged (one intent, one URL). "Best" in title or H1: no | Sections; DN7, CN7 | None for sections, FAQs and posts |
| Features | Sections and H2s: yes. Sub-pages: no. Posts: on evidence | Coverage tables; DN9 planned | Product plans' never lists; cluster lint lists |
| Why Marketlube is the right build partner | On the ERP page and inside the proposal: yes. Industry-by-service money page: no | ERP page; proposal kickers; "Work we have done" | IT plan never list; proof gate; 80% waiver |
| Prices | Proposal price block, `/pricing` rows, cost posts: yes. Per-country price pages: no | Yes for all three open products | `listedOn` at release; lint lists for any new price URL |
| Per industry | The product page is the industry page. Extra industry or buyer pages: only with client proof | 4 proposals; 2 indexable industry pages that fit | Industry gates; never lists |
| Per product | Yes, as open proposals | 1 live (a client quote), 3 built | Merge the branches; a general SafarDesk page |
| Per city or country | Country table and place guides: yes. Product place pages: no, in every file | 9 place guides written, 3 planned | The largest change: about a dozen rule passages, the geo gates, and four lint gaps |

---

## (d) Indexing and the pace rule, as last recorded

### D1. The numbers

| Measure | Figure | Source and date |
|---|---|---|
| Google, Pages report | **34 indexed, 84 not indexed, of 118 known URLs (29%)** | Search Console, data of 4 Oct 2026, read by Cowork on 7 Oct and again in check-up 3 on 9 Oct ("still ... on 4 Oct data"); the founder's screenshot of 11 Oct, 01:40, "shows the same counts" (TASKS O7) |
| The 84 not indexed | 74 "Discovered, currently not indexed"; 7 "Crawled, currently not indexed"; 2 redirects; 1 duplicate (the home page, resolving) | Cowork check-up 3, 9 Oct 2026 |
| Sitemaps | 167 URLs on 9 Oct; 179 on 11 Oct | IT plan §2b; TASKS G32 |
| Bing | 2 URLs indexed (the home page and its http form) of 113 in its copy of the sitemap; 0 Copilot citations | Cowork check-up 3, 9 Oct 2026; TASKS K10 |
| Videos | 0 of 28 indexed; 9 pages "Video isn't on a watch page" | Check-up 3, 9 Oct 2026; TASKS D50. The dental plan expects the same for a proposal's tour and says to keep the VideoObject |
| Google positions on file | #1 for "education marketing agency kerala" and "study abroad marketing agency kerala"; #7 for "saas explainer video india" (not personalised, from Kozhikode) | Cowork, 9 Oct 2026 |
| Day-30 target | 80% indexed by 1 Nov 2026; "at risk: 29% of pages indexed" | TASKS K12; scorecard |
| Next reading | Check-up 4, 12 to 14 Oct 2026 | TASKS, "Next" |

Note the denominator: "118 known URLs" is Google's count on 4 Oct. The site has since grown to 179 sitemap pages, so today's true share is not known and may be lower than 29%.

### D2. The pace rule, and what changed on 11 Oct

1. **As written on 9 Oct (D61):** rule 70 above. It is still printed, unchanged, in SEO-PRACTICES §4 and in `docs/launch/scorecard.md`.
2. **The founder, 11 Oct 2026, 01:44:** "need not schedule anything for future, just publish all the website pages we have to be published from today onwards".
3. **How the tracker settled it** (TASKS section "Settled"; PENDING.md §9, row 5): "The weekly URL budget (D61) and IT's first claim on it (D68) no longer set dates; Google requests run about 10 a day through the daily indexing plan (G32). Pages held for missing proof (Kochi, Qatar, Riyadh, the four industries, the /proposals hub until it lists 3) stay held: that is proof, not timing." The session's 01:45 reply called the weekly limit "a cautious rule of ours ... not a real constraint". Ten posts went public together that morning.
4. **The 80% line for new money pages** (service, city and market pages): not named in the founder's message or in the settlement. On file it still stands, with two waivers: D67 (push 25's ERP page, app page and `/pricing`, "Yes (live)", reviewed 1 Dec 2026) and D69 (the logistics industry page, opened in the week of 9 Nov, "an exception to the 80% indexing line, as D67 was"). So today a new service, city or market page would need a third waiver; a proposal or a post would not (rule 72).
5. **Still in force by the files:** the freeze on a falling trend (indexed count down two weeks running, or "Crawled, currently not indexed" doubling in a month); "a page type with under half its URLs indexed 28 days after submission gets no more URLs"; two pages trading impressions for one query merge; readings taken outside a confirmed Google update (IT plan §2b.4, items 4 to 6).
6. **The practical limit now:** Search Console's request quota, about 10 URLs a day, worked by Cowork from a ranked list (G32, 11 to about 25 Oct). Each product release goes "the page first in the day's indexing plan", then its posts.

### D3. What the product plans promised about pace

- Dental C15: the page first, "with up to 4 posts from wave A that pass"; the rest "as each passes"; "C15 capped the first release at four".
- Tailora and Lintora: posts held at 2099-01-01 until the lead sets each real day, "inside the weekly pace rule" (construction `seo.md` §6.1, written before the 11 Oct settlement reached that branch).
- Honest expectations, from the dental plan §10.5: Bing and DuckDuckGo long tails "within 1 to 3 months is possible; Google's Kerala long tails 3 to 6 months; India's heads 12 months or more and uncertain; no guarantees, and no figure on any page".

---

## (e) What I could not verify, and where our own files disagree

### E1. Not verified

1. **Google's policy wording.** Quoted from the IT plan's saved reads of 9 Oct 2026. I did not open Google's pages today.
2. **How Google itself ranks product place pages** in dental, pets or construction searches. Every "who ranks" list on file is DuckDuckGo, Bing or a US web index, which is web search, not Google's order. The dental Google read (N56) and the dental Keyword Planner run (N55) are written but not run.
3. **Search volumes** for every dental, pet and school transport phrase, and for most construction phrases.
4. **Today's indexed count.** The last reading is on 4 Oct data.
5. **Whether the Odanta page and its four posts are live.** The files say built and in review; I did not open the live site. The blog plan's label "published 11 Oct" on DN7, DN1, DN2 and DN8 is the planned release day, not a record of a deploy.
6. **The outside facts inside the pets and construction research.** Both files say their facts came from search summaries because page fetches failed in the cloud sessions.
7. **The state of the Lintora worktree's working copy.** An audit is running there today; I read the committed files at `8c08092`.

### E2. Where our files disagree

| # | Disagreement | Where |
|---|---|---|
| 1 | SEO-PRACTICES §4 and the scorecard still print the weekly URL budget; TASKS and SEO-BLOG-PLAN say it was set aside on 11 Oct | Main line |
| 2 | The proposals note (rule 17) contradicts the skip list and the IT plan's never list unless read as an exception. It exists only on the branches; on the main line the skip list still bans "industry ERP and business-software products" with no exception | SEO-KEYWORDS §3 |
| 3 | "No best, top or #1" is scoped three ways: titles and H1s (SEO-PRACTICES, the lint), plus "top" and "#1" (IT plan, the proposals test), plus "heading" (the handoff). Only the first two are enforced | A1 above |
| 4 | Tailora's SEO file says "Tailora: taken as software and as a pet brand, do not use"; the plan and the build use Tailora | Pets `seo.md` and `plan.md` W1 |
| 5 | SEO-BLOG-PLAN's Wave 7 says "No construction CRM post: A5 owns that buyer", and lists CN9, a construction CRM post, in the same section. The construction SEO file's summary still says "Eight posts"; ten are written | Lintora worktree |
| 6 | The handoff lists `PRICE_POSTS` as taking in the dental and pets lists only; the code also takes in the construction list | `HANDOFF-PROPOSALS.md` §1.8 against `it-lint.mjs` |
| 7 | SafarDesk is called a product by the founder; on the site it is a client's quote with an expiry date | B1 |

### E3. One thing found on the way that matters for the merge

The cloud branches (Tailora and Lintora) are built on the snapshot `58b86f9` ("odanta-base"). That snapshot's parent is GitHub `main` at `7cb0bd5` (push 24b), but its files are a copy of the Mac's `feat/dental`, which branched before push 24b landed. I compared the trees: 76 files changed on the main line after Odanta branched (push 24b and the tracker commits beside it); **67 of them, which Odanta never touched, sit in the snapshot byte for byte in their older form**, among them `src/lib/gates.ts` (it lacks the rule that our own ventures never count toward a city gate) and `docs/SEO-PRACTICES.md` (it lacks §5.2's line on site-wide lists). `review/lintora` carries the same older copies. Because `7cb0bd5` is an ancestor of those branches, a plain merge or fast-forward of a cloud branch into `main` would silently put the older files back and undo much of push 24b, with no conflict shown. The handoff's cherry-pick path (§5.4, "no snapshot") avoids this; a plain merge does not. The local `redesign/midnight` shares no history with the GitHub branches, so `git merge` between them is not possible without an unrelated-histories merge. This is outside the SEO question, and I changed nothing.
