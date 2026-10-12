# Xale as the platform: what was built (evidence, 12 Oct 2026)

**Status:** built on the branch `content/xale-platform` (worktree `.claude/worktrees/xale-platform`). Not pushed, not merged, not deployed.
**Written:** 12 Oct 2026, about 15:35 IST, by the cleanup and docs pass, from the source as it stood after commit `83cd66a`. No build had run on the branch at that point, so every number here is read from the source. The build-and-verify agent adds the built-page numbers (section 4.3).
**Read with:** `plan.md` (the plan), `narrative.md` (the copy deck), `links.md` (the link map) and `fact-check.md`. Where those files and this one differ, the founder's decisions in section 1 win.
**Changed on 13 Oct 2026:** the founder's go and four answers (section 10) replace section 3 (the price row is withdrawn), the origin line, and the price lines of sections 1, 5 and 9. Read section 10 first.

---

## 1. The decisions that changed the plan (the founder, 12 Oct 2026)

| # | Decision | What it changed |
|---|---|---|
| 1 | "subscription when taken as saas will be 1000 per user. When for enterprise custom setup, it should be quoted on request" (about 13:05 IST) | Our subscription is from ₹1,000 a user a month. So "per workspace, never per user", "no per-user licence" and "Xale charges per workspace" are never written, and the phrase gate fails them |
| 2 | Odanta, Tailora, Lintora and SafarDesk are real products made on the Xale backend | Each is "a ready product on the Xale platform (reported by our team)", and each page still says no customer runs it yet. "Ready design" left the rendered copy |
| 3 | Ownership: entirely customisable, made on the Xale platform | No source-code promise for a system. The line is: "Everything in it is customisable: fields, pipelines, roles, modules, automations and reports. Your data and your configuration are yours, exportable any time, in a workspace in your company's name." |
| 4 | The timelines "two weeks" and "four to six weeks" are not confirmed | Nothing prints them. "Live in weeks" stays. A price row's own timeline in `prices.ts` is unchanged |
| 5 | Links | The Xale case study may carry 20 body links to xale.in. Every link uses `https://www.xale.in/` |
| 6 | Xale's usage figures (the coordinator, later the same day) | Quoted only as `https://www.xale.in/xale-facts` states them on the day. On 12 Oct 2026: "10,000+ new leads captured every month" and "150+ user seats in our largest single workspace" (Platform figures, September 2026; our read of the page that day). The old pair, "1,000+ users and 5 lakh+ leads", is retired because xale.in no longer publishes it. The source edits for this were still in progress when this file was written |

---

## 2. What was built, by area

The build ran as ten lanes in one worktree: 54 commits, `e87bbd3` to `b939515`, between 14:20 and 14:55 IST on 12 Oct 2026, on top of `3b54847` (the link map). The diff `3b54847..b939515` is 123 files, 4,456 lines added and 1,069 removed.

| Area | Files | What changed |
|---|---|---|
| Shared code and the home page | 14 (`src/components`, `src/lib/xale-links.ts`, `src/lib/seo.ts`) | The home page's Xale tile, its CRM tile (Xale CRM, with a credit that links xale.in/platform) and three Xale customers' marks linked to their pages on xale.in. `src/lib/xale-links.ts`: a link to xale.in gets `rel="noopener"` only, so it is followed and keeps the referrer (Button, the blog's link renderer and the other shared components take the rel from it). The footer credit on every route: "Everything we build runs on Xale, the platform our team made. See the platform.", with two links (xale.in's home and `/platform`). A case-study chapter can carry a fixed anchor (`#built-on-xale`). The closing band can hand a buyer to xale.in. Posts and the Xale case study point at Xale's own entity (`https://www.xale.in/#software`) |
| Prices | 3 (`src/content/prices.ts`, `src/lib/price.ts`, `src/lib/offers.ts`) | One new row, `xale-saas` (section 3). `saasLine()` and `ENTERPRISE_LINE`. A per-user Offer. Every other row, figure and helper output unchanged |
| Lints and tests | 8 (`scripts`, `package.json`) | `scripts/lib/xale-lint.mjs` and `scripts/xale.test.mjs` (section 5). The price lint learns the per-user price. `scripts/data/xale-urls.txt`, xale.in's sitemap |
| Case studies | 1 (`src/content/case-studies.ts`) | The story's home: the chapter "The platform underneath, and what we build on it." at `/case-studies/xale#built-on-xale`, and the four after it (why Xale, what we add, the four products, who makes Xale). The origin line on the Xale and Skymark case studies. The Xale closing card sends education teams to xale.in first |
| Services | 1 (`src/content/services.ts`) | The deck's copy on the CRM, ERP, software, app and AI pages: built on Xale, two ways to pay with the per-user subscription from `prices.ts`, rule 7's ownership line in place of every source-code promise, the from-nothing break-even sums removed. One sentence on the web and e-commerce pages and the Calicut web page. Links to xale.in by intent |
| Industries | 3 | The CRM step on nine industry pages says built on Xale. The study abroad page carries the origin line |
| Products | 9 (`src/content/proposals`, `src/app/proposals`) | The four products are ready products on the Xale platform, reported by our team, that no customer runs yet: the status line, the Status tile, "In short", section E and the ready-product answers. Section E's columns read "On the platform already" and "Set up and added for you". No source-code promise. The two ways to pay with no figure. The hub says all four are made on the Xale platform |
| `/pricing` | 1 | The CRM and ERP lead on the Xale platform, the "Two ways to pay" block, the proof line with Odanta |
| About, `llms.txt`, people, markets, work and other pages | 16 | The entity line on `/about` and in `llms.txt`. The Zoho, Odoo or Tally answer on the person page. Each market page links xale.in's page for the place. The Xale CRM work project links xale.in twice |
| Posts | 67 (`src/content/blog`) | 30 commits. The comparison posts (Zoho vs custom CRM, custom ERP vs Odoo or Zoho, CRM and ERP implementation, WhatsApp CRM, real estate CRM, custom software cost, Odoo pricing, AI in CRM, AI in ERP) set out three routes and price our route per user. The four AI posts carry the "AI is the top layer" paragraph once. The dental posts and six held posts say the products are made on the Xale platform. Five posts carry the origin line. The rest gained links to xale.in by intent. Titles, slugs, dates and question H2s unchanged |

After the lanes, the cleanup pass (section 6) and this docs pass. Later fix commits by other agents are not summarised here.

---

## 3. The new price row

| Field | Value |
|---|---|
| Id | `xale-saas`, the last row of `src/content/prices.ts` |
| Name | On subscription (SaaS). It was "On subscription (SaaS on Xale)" until the review (section 9): the name is the Offer's name, and a price for each user must not sit beside Xale's name |
| Scope | a CRM or ERP on a Xale workspace, as a subscription |
| Price | from ₹1,000 a user a month in India; 50 a user a month in AED, QAR or SAR (the list's rule for Gulf software). No dinar or rial figure: those markets are quoted |
| Charged | for each user (`per: "user"`), monthly. It is the list's one per-user price |
| Enterprise | no row and no figure: "An enterprise custom setup is quoted on request." (`ENTERPRISE_LINE`) |
| Printed by | `saasLine()` in `src/lib/price.ts`: "from ₹1,000 a user a month (AED, QAR or SAR 50 a user a month in the Gulf)" on `/pricing`, and its shorter forms on the service pages. On `/pricing` it is a line in the "Two ways to pay" block, never a table row |
| Source | the founder's words in section 1, row 1. The Gulf figure is set under his pricing delegation of 8 Oct 2026 |
| Whose price | Marketlube's own. Xale's plan prices are never printed on marketlube.in |

---

## 4. Links to xale.in

### 4.1 Addresses written in the source

Counted with the lint's own readers (`codeBlocks` and `sourceXaleUrls` in `scripts/lib/xale-lint.mjs`) over `src`, at `83cd66a`: every xale.in address in a string of a `.ts` or `.tsx` file (links, and the few addresses in structured data), and every markdown link in a post. Comments are left out. An address a component builds from a constant (the footer's pair, the hub's platform link, the Xale case study's ranking rows) is not counted here, so the built pages carry more.

| Page type | Before (`3b54847`) | After | Files after |
|---|---|---|---|
| Posts | 34 in 18 posts | 152 in 68 posts | 68 |
| Service pages | 3 | 32 | 1 |
| Case studies (written out in the file) | 1 | 17 | 1 |
| Industries and the study abroad page | 3 | 17 | 3 |
| Product pages | 7 | 9 | 4 |
| People, consultation, authors (two of them are `sameAs` addresses in structured data) | 7 | 9 | 3 |
| Market and city pages | 0 | 8 | 2 |
| Home | 0 | 3 | 1 |
| `/pricing` | 0 | 2 | 1 |
| The proposals hub | 2 | 2 | 1 |
| Work projects | 0 | 2 | 1 |
| The link helper (`src/lib/xale-links.ts`, the one origin every link is built from) | 0 | 1 | 1 |
| About | 0 | 1 | 1 |
| Site captures (not links) | 3 | 3 | 1 |
| **All** | **60 in 29 files** | **258 in 89 files** | |
| Distinct xale.in paths | 28 | 66 | |

Most linked after: `/platform` 56 (it had none), `/ai-crm` 20, the home page 17, `/ai-telecaller` 12, `/crm-automation` 10, `/meta-lead-ads-crm` 10, `/industries/education` 8, `/features` 7, `/industries/academy` 7, `/whatsapp-crm` 7, `/crm-for-small-business` 6, `/pricing` 5.

### 4.2 Posts

106 post files. 68 carry at least one link to xale.in and 38 carry none. By number of links: 29 posts with one, 15 with two, 13 with three, 8 with four, 1 with six, 2 with eight. None is over the cap of eight.

56 posts carry "reported by our team" or "as our team reports". 42 of them carry it on a sentence about the platform. The other 14 carry it on other facts only. The two lists are in the Xale row of `docs/CONSENT-REGISTER.md` (section 2).

### 4.3 Built pages (to be added after the build)

The link count by page, the rel on every link and the footer pair on every page are checked on the built HTML, by `scripts/seo-lint.mjs`. Its summary line starts "xale links: the footer credit on N of M pages". The build-and-verify agent pastes that line here.

---

## 5. The lints and tests

| Check | Where | What it fails |
|---|---|---|
| `xale-url` | source and build | a link to xale.in that is not a page in its sitemap (`scripts/data/xale-urls.txt`, 184 URLs read 12 Oct 2026, plus `/llms.txt`, `/llms-full.txt` and `/rss.xml`), or not on `https://www.xale.in/`, or with a query string |
| `xale-rel` | build | nofollow, sponsored, ugc or noreferrer on a Xale link, or a UTM tag |
| `xale-count` | build | more than eight Xale links in a page's body (20 on `/case-studies/xale`); the footer pair is not counted |
| `xale-footer` | build | a page whose footer does not carry the credit with exactly its two links |
| `xale-phrase` | source and build | the retired lines in `src/content`, `src/app`, `src/components` and `src/lib` (the gate read only the first two until commit `fa00bcc`): "from scratch" (allowed only as the third route, in a block that says whose route it is), "off-the-shelf", "own the source code", "the source code is yours", "the source code is handed over", "custom CRM beats", "evolved into Xale", "grew into Xale", "two years on Xale", "per workspace, never per user", "no per-user licence", "charges per workspace". Since `fa00bcc`, in the same four folders, also six lines that fail only where they are said of Xale ("Xale" within 120 characters, in the same sentence or in the same table): the retired figures "5 lakh+ leads" and "1,000+ users", "the platform our team made", "from the house of Marketlube", "practise the SEO" and "practise the search work" |
| Price lint, per user | build | the subscription's figure anywhere but beside "a user a month" |

Run the source half with no build: `node scripts/lib/xale-lint.mjs` (add `--allowed` to list each line an allowance let through). At `83cd66a` it reads: 0 to fix; 87 lines allowed by name (74 by the three-route rule, 13 by nine named lines); 0 addresses to fix.

Tests: `scripts/xale.test.mjs` has 25 tests that prove each check bites. `npm test` at `83cd66a`: 330 tests, 329 pass, 0 fail, 1 skipped (the live-mode test, which runs only in the live environment, as before this release). `tsc --noEmit` passes. `node scripts/check-dashes.mjs` and `node scripts/validate-posts.mjs` pass.

---

## 6. The cleanup pass (seven commits, `5347df0` to `83cd66a`)

| Commit | Where | Before | After |
|---|---|---|---|
| `5347df0` | `prices.ts`, Odanta Core, scope | a dental clinic system on our ready design: one branch, ... | a dental clinic system, a ready product on the Xale platform: one branch, ... |
| | Tailora Core, scope | a pet care business system on our ready design: one branch, ... | a pet care business system, a ready product on the Xale platform: one branch, ... |
| | Lintora Core, scope | a construction ERP on our ready design: one company and office, ... | a construction ERP, a ready product on the Xale platform: one company and office, ... |
| | The line under the name, Odanta and Tailora | One branch, on our ready design | One branch, on the Xale platform |
| | The line under the name, Lintora | One company, on our ready design | One company, on the Xale platform |
| `f93e62d` | `/services`, the line under the build services | We publish ready designs with their sample screens, scope and price: the software we design and build. | We publish ready products on the Xale platform (reported by our team), with their sample screens, scope and prices: the software we design and build. None has a customer yet. |
| | `/proposals`, the H1's lighter line | four ready designs, each with its screens, scope and price | four ready products on the Xale platform, each with its screens, scope and price |
| `594b387` | The home FAQ "Who owns the ad accounts, website and code?" | ... design files and source code are set up in your business's name or handed over on completion. If we ever part ways, you keep everything ... | ... hosting and design files are set up in your business's name or handed over on completion, and a website we build is yours, with its code and content. A system we build on Xale (reported by our team) sits in a workspace in your company's name, with your data and your configuration yours to export at any time; the platform itself is Xale Private Limited's. If we ever part ways, you keep what is yours ... |
| | The "Yours to keep" value (`/about`) | Ad accounts, domains, designs and source code sit in your name from day one. | Ad accounts, domains, hosting, designs and websites sit in your name from day one. A system we build on Xale (reported by our team) sits in a workspace in your company's name, with your data and configuration yours to export at any time. |
| | The Kochi page, "Everything in your name" | Ad accounts, pixels, domains, files and code stay registered to your business. If we ever part ways, you keep all of it. | Ad accounts, pixels, domains, hosting, files and your website stay registered to your business. A system we build on Xale (reported by our team) sits in a workspace in your company's name, with your data and configuration yours to export at any time. If we ever part ways, you keep what is yours. |
| | A sample quote (never shown on the live site) | ... and we own the code and the data outright. | ... and our data is ours to export whenever we want. |
| `24f8e0e` | The software category's meta description (151 characters before and after) | ... e-invoicing, and when a custom system pays for itself. | ... e-invoicing, and how to choose a system for your team. |
| `4301dde` | The platform chapter, first and third paragraphs | Everything we build runs on Xale. ... on that one platform (reported by our team). | Everything we build runs on Xale (reported by our team). ... on that one platform. |
| `04a58af`, `83cd66a` | Comments only | "a ready design offered to ..." | "a ready product on the Xale platform ..." |

**The proof for `prices.ts`.** A script dumped every row and every helper's output for it before and after the edit: `priceIn` and `fromLine` in every market mix, `extraLine`, `figureIn`, `fromIn`, `sumIn`, `marketsFor`, `marketsLine`, `saasLine`, `priceOffer` in seven currencies and `serviceOffers` (11,544 lines each). With `scope`, `detail` and the Offer's description masked, the two dumps are byte-identical (the same SHA-256, `9f15f594...0c07e`). Unmasked, exactly 27 lines differ: three scopes, three detail lines and 21 Offer descriptions (three rows in seven currencies), all the words in the table above. No figure, id, unit, timeline or other helper output changed.

**Checks after the cleanup:** `grep -rn "ready design" src` finds no rendered string (one comment that forbids the phrase, and two lines where the letters fall inside other words: "already designed" and a quoted "print-ready design"). The source lint, the dash check, the post validator, the tests and `tsc` pass, as in section 5.

---

## 7. Not done yet, and what the next reader should know

1. **The four PDFs need a reprint** (`scripts/proposal-pdf.mjs`). The pages changed in the product lane, and the cleanup changed the line under each core price ("One branch, on the Xale platform"). The PDFs in `public/proposals` are still the morning's.
2. **The build checks have not run on this branch.** `xale-rel`, `xale-count`, `xale-footer`, the overlap and unique-facts checks and the price lint read the built pages.
3. **The footer credit: settled by the review (section 9).** It reads "Every system we build runs on Xale, the CRM platform by Xale Private Limited. See the platform." on every page, and `scripts/xale.test.mjs` pins those words. The first wording, "Everything we build runs on Xale, the platform our team made. See the platform.", is retired: the gate fails "the platform our team made" beside Xale, and the test fails "Everything we build" anywhere in the footer. The sentence carries no "reported by our team" label; the reviewer set its words without one.
4. **The hub's H1 now names the platform before the label.** Its lighter line says "four ready products on the Xale platform", and the label follows in the first sentence under it. It is also one H1 that now carries the word Xale. If a reviewer wants neither, the fallback is "four ready products, each with its screens, scope and price".
5. **The hub's body still says "designs"** ("See the four designs", "No customer runs any of these four designs yet"), while its H1 says "ready products". Both are true. A later pass may bring them in line.
6. **Lintora's page prints "a first working draft in about 2 weeks"** and "within 8 weeks". Those are Lintora's own dates from its plan of 11 Oct, not the unconfirmed platform timeline, so they stayed.
7. **SafarDesk's answer on hosting** still says its data is kept "on Supabase or AWS in Mumbai, India". The page also says SafarDesk is a product on the Xale platform. The founder should confirm the hosting line.
8. **The labels come off** page by page when xale.in publishes its own "Build on Xale" line (plan section 8).
9. **`docs/TASKS.md` has no row for this release yet** (plan section 10 names T23). This pass was told not to edit that file.
10. **Watch list:** rows K25, K119, K132, K133, K140 and K146 and the software rows, every week for four weeks. Retitle nothing in that time.

---

## 8. Changes outside the fixed list, accepted

The plan fixes what the release may not change: a page's title, H1, question H2s, slug, date and rank-tracker owner, with the schema as it was (plan 2.2 rule 5 and 9.4). The changes below are outside that list, or follow from the copy changes. The review of 12 Oct 2026 read each one and accepted it.

The "after" words are as they stood at commit `9291e8c`.

| What changed | Before | After | Why it is accepted |
|---|---|---|---|
| The CRM service page's meta description (`/services/crm-development`) | ... built around how your team sells, from the team behind Xale CRM. Let's talk. | ... built around how your team sells, on the Xale platform, so they go live in weeks. | It says how we build now. The page's title and H1 are as they were |
| The description of the post `zoho-crm-vs-custom-crm` | ... of Zoho CRM and a custom-built CRM for Indian and Gulf SMBs, including where Zoho is the smarter choice. | ... of Zoho CRM and a custom CRM built on Xale for Indian and Gulf SMBs, including where Zoho is the smarter pick. | The same. Its title, slug and `date` are as they were |
| The description of the blog category `crm-and-automation` | ... follow-up rules and when a custom CRM beats off-the-shelf. | ... follow-up rules and how to choose a CRM for your team. | The old line held two phrases the gate now fails |
| One H3 in the post `custom-erp-vs-odoo-zoho`, with its section | How much can a custom build cost and still break even? | How does ₹1,000 a user a month compare, plan by plan? | The break-even sums for a build from nothing left the post, so the section under the heading is a new one. It is an H3; the fixed list names question H2s |
| One H2 in the post `construction-erp-vs-site-app`, with its section | When an off-the-shelf construction ERP fits | When a packaged construction ERP fits | The gate fails "off-the-shelf". It is not a question H2 |
| Two process step titles on the CRM service page | Prototype · Build | Configure on Xale · Extend | The steps name what we do on the platform. No keyword row owns them |
| The CRM service page's FAQPage JSON-LD | emitted | no longer emits | Only one answer is still flagged as informational, and the markup needs two. Google has shown no FAQ rich result for sites like ours since August 2023, so nothing shown in search is lost. The questions and answers are still on the page |

---

## 9. After the review: the reviewer's fixes (12 Oct 2026, evening)

Commits `d52ed98`, `781df5a`, `a02fbb6` and `1fccfcf`, then the docs commit that added this section. The aim of each: help xale.in, and never blur the two companies.

| # | Where | Before | After |
|---|---|---|---|
| 1 | The footer credit, on every page | Everything we build runs on Xale, the CRM platform by Xale Private Limited. See the platform. | Every system we build runs on Xale, the CRM platform by Xale Private Limited. See the platform. (Websites, stores, brands and videos are not on Xale.) |
| | The platform chapter's first line, and the closing line under "What's inside Xale" | Everything we build runs on Xale (reported by our team). · Everything else we build runs on this platform. | Every system we build runs on Xale (reported by our team). · Every other system we build runs on this platform. |
| 2 | The home page, the heading over the Xale card, and its lead | From the house of Marketlube. · Our team builds and grows products of its own, then does the same for clients. | Built by our team. · Our team builds and grows products, then does the same for clients. |
| | The home page, the Xale card's line | The study abroad & academy CRM, built by the team behind Marketlube. Used by ... | Made by Xale Private Limited and built by the team behind Marketlube, for study abroad consultancies and academies. Used by ... |
| 3 | The Xale case study, "Who makes Xale?" | Xale is sold today to study abroad consultancies, academies and colleges on xale.in. | Xale is sold on xale.in to study abroad consultancies, academies and colleges, with ready templates for manpower, travel and video production teams too. (`https://www.xale.in/industries` lists six templates: study abroad, education, manpower, video production, academy and travel; read 12 Oct 2026.) |
| 4 | The Xale case study's JSON-LD | A SoftwareApplication node of ours under xale.in's `@id` (`https://www.xale.in/#software`), with our description, our image and a publisher given by name. The Article was about an Organization named "Xale Private Limited" | No SoftwareApplication node of ours. The Article is `about` a reference to xale.in's node: `@type`, `@id`, `name`, `url`, and `publisher` by `@id` (`https://www.xale.in/#organization`). So marketlube.in no longer states a second description of Xale's entity. This changes the plan's "the case study's SoftwareApplication node stays as it is" |
| 5 | A post's BlogPosting | `about` Xale's node on every post tagged "xale" (six posts) | `about` only when the post's title names Xale. Every other post that is tagged "xale" or links xale.in has `mentions` |
| 6 | The subscription's Offer | Name "On subscription (SaaS on Xale)"; `unitCode` MON with `unitText` "user per month" | Name "On subscription (SaaS)"; `unitCode` MON with `unitText` "month", and a `referenceQuantity` of 1 with `unitCode` C62 and `unitText` "user". No figure changed |
| 7 | `/pricing`, "Two ways to pay" | The figure, then the enterprise line | The figure, then "It is our price for a system we set up on Xale, not one of xale.in's own plans." (`SAAS_OURS_LINE`), then the enterprise line |
| | `/pricing`, the proof line under the CRM and ERP table | Xale CRM, built by the team behind Marketlube; the ERP ReelsBuddy runs on; and Odanta, our dental clinic software, on the same platform (reported by our team). | Xale CRM, built by the team behind Marketlube, and the ERP ReelsBuddy runs on. Odanta, our dental clinic software, is made on the Xale platform (reported by our team); no clinic runs it yet. |
| | `/pricing` on phones | The note on Odanta stood open under the "Two ways to pay" row (the page was 11.54 screens at 390 px, against 11.5) | The note folds inside that row on phones and is open from 640 px up. It stays in the HTML. No price figure is in the note |
| 8 | The price list, the ERP's first module | Scope "the first module with the foundation (users, roles, branches, audit log, backups)"; under the name "Roles, branches, audit log and backups" | Scope "the first module, on the foundation the platform already has (users, roles, branches, audit log, backups)"; under the name "On the platform's roles, branches, audit log and backups". Same id, figures, unit and timeline |
| 9 | Post dates (`docs/CONTENT-AUTHORING.md` §6) | The doc recorded an exception: every changed post dated 12 Oct | No exception. At commit `9291e8c`, 34 posts carry `updated: "2026-10-12"` (one had it before the release), and 28 posts that gained only a link sentence or a one-line correction keep the `updated` they had (19) or none (9), each with a YAML comment that ends "no date change, CONTENT-AUTHORING §6" |

The closing card of the Xale case study (a band that hands the buyer to xale.in) has no asking tile and passes its script no questions. The script was read for this case: it wires the tile only when it finds one, so it does nothing there and cannot fail. A test now pins that.

`scripts/xale.test.mjs` has 40 tests after these fixes (25 at `83cd66a`).

---

## 10. 13 Oct 2026: the founder's go and three answers

The founder said "okay go" on 13 Oct 2026 and gave three answers. A fourth came later the same night. The release ships with them in. His words, as he wrote them:

| | His words | What it decides |
|---|---|---|
| A. Price | "Pricing keep to what xale says, also for enterprise custom deployement and enterprise pricing on request is also available." | Our own subscription price ("from ₹1,000 a user a month", 50 in AED, QAR or SAR) is withdrawn everywhere. A subscription is one of Xale's own plans, said in xale.in's words and linked, with no figure on marketlube.in. Enterprise deployment and pricing are on request |
| B. Skymark | "Skymark was a crm we built, as a proof of our existence, need not say it evolved into xale, but something like the research and stronger knowledge of building a crm for a large enterprise gave the confidence production ideation and automations expertise, that eventually helped us build a greater product xale." | The origin line is rewritten. "The first team on what became the Xale platform" and "that build became Xale" are retired |
| C. Hosting and security | "xale is hosted in aws, with maximum security on data, data privacy, protection ... To offer greater performance and zero downtime, aws coupled with best practises (come up with some great explanation ...)" | Pages may say where Xale is hosted (as our team reports) and how it keeps a workspace (in xale.in/platform's words). Never a guarantee, never a region, and who at Xale can see data only as xale.in says it |
| D. Track record (later that night) | "none of our clients have had any downtimes, infact enterprises loved switching to xale, and none of the clients have had any attacks either, since the security layer is just super strong (back this technical jargons and expertise you have)." | One dated, labelled sentence for the track record, worded as what is known. The move onto Xale told with xale.in's own facts. Every security line names a measure xale.in documents and what it stops |

The approved sentences, the long and short hosting forms, the table of measures and the "never" lists are in `docs/CONTENT-AUTHORING.md` §5a. The short rules are in `docs/SEO-PRACTICES.md` §2.3a and `docs/SEO-KEYWORDS.md` §0 rule 8.

### 10.1 What changed in the price core

| Area | Before (12 Oct) | After (13 Oct) |
|---|---|---|
| `src/content/prices.ts` | 46 rows; the last, `xale-saas`: INR 1,000 and 50 in the Gulf, a month, for each user (`per: "user"`); `SAAS_PRICE_ID`, `SAAS_OURS_LINE`, `SAAS_PRICE_SOURCE`; `ENTERPRISE_LINE` "An enterprise custom setup is quoted on request." | 45 rows, the same 45 as before the row was added. No row, id or field for a subscription. `SUBSCRIPTION_LINE` "As a subscription, it runs on one of Xale's own plans: priced per workspace, with every feature included and no per-user licence, as Xale's pricing page lists them." and `ENTERPRISE_LINE` "Enterprise custom deployment and enterprise pricing are available on request." |
| `src/lib/price.ts` | `saasLine()`, and a per-user unit ("a user a month") in every helper | As it was before the release (commit `3b54847`), plus a note. No helper prints a price for each user |
| `src/lib/offers.ts` | A per-user `UnitPriceSpecification` with a `referenceQuantity` of one user; `PRICE_SECTION["xale-saas"]`; four Offers in `/pricing`'s catalogue | As it was before the release, plus a note. No Offer for a subscription, and no Offer with a per-user unit |
| `/pricing`, "Two ways to pay" | The figure in four currencies, "It is our price for a system we set up on Xale, not one of xale.in's own plans.", the enterprise line, and a closing sentence linking "Xale's own plans" | "One fee for the build: the prices in the table below. As a subscription, it runs on one of Xale's own plans: priced per workspace, with every feature included and no per-user licence, as Xale's pricing page lists them. Enterprise custom deployment and enterprise pricing are available on request. Either way, everything is customisable and your data exports any time." One link, on "Xale's pricing page". The block is shorter (367 characters against 501, 60 words against 98); its id, its fold on phones and the Odanta note inside the fold are as they were |
| The service pages (`src/content/services.ts`) | The CRM, ERP and AI cost answers printed the figure through `SAAS_WAY`; the Zoho and Odoo answers set it beside the other seller's list price | The three cost answers print the two sentences, each with its page's one link to xale.in/pricing. The Zoho and Odoo answers argue from how each is priced (they charge for each user, at their dated list prices; Xale's plans are per workspace with no per-user licence; a one-fee build has our published prices). No sum of ours remains |
| Hosting on the service pages | The CRM page's Dubai answer promised "hosting in the region where data rules require it"; the ERP page's data answer had one sentence in xale.in's words | Five answers are each page's home for where a system is hosted and who can see it: the CRM page's Dubai answer, the "who owns it" answers of the software, ERP, AI and app pages. AWS as our team reports, the rest in xale.in/platform's words, each page in its own sentences, no region. No FAQ question was added, and no title, H1, question or meta description changed |

**The proof for `prices.ts`.** A script dumped every row and every helper's output before and after the edit (`priceIn` and `fromLine` in every market mix, `extraLine`, `figureIn`, `fromIn`, `sumIn`, `marketsFor`, `marketsLine`, the Offer in seven currencies, each service's Offers and `/pricing`'s whole catalogue): 10,069 values. 9,801 are identical. The 268 that differ are the withdrawn row and what existed only for it: the row and its helper outputs (161 values), its four Offers in `/pricing`'s catalogue (92), its id in the three lists that named it (`PRICE_IDS`, `listedPrices`, the CRM page's prices), `SAAS_PRICE_ID`, `SAAS_PRICE_SOURCE`, `SAAS_OURS_LINE`, the six `saasLine` outputs, the new `SUBSCRIPTION_LINE`, and `ENTERPRISE_LINE`'s new words. All 45 remaining rows, with every helper output, are equal as JSON strings.

### 10.2 What changed in the lints and tests

- **The phrase gate** (`scripts/lib/xale-lint.mjs`). Gone: "per workspace, never per user", "no per-user licence", "charges per workspace" (they are xale.in's words and wanted). New in `PHRASES`: "our price for a system we set up on Xale", "became Xale". New in `XALE_PHRASES`, read beside Xale or AWS: "zero downtime" (fine as an aim), "100% uptime", "never goes down", "nobody at Xale can", "not even Xale's team", "cannot open or decode", "never been attacked", "no attacks", "unhackable", "100% secure", "bank-grade", "military-grade", "loved switching". A new list, `PRICE_PHRASES`: our withdrawn per-user price, "a user a month" in a sentence about Xale or a subscription, and Xale's own plan prices beside its name. Whose price it is decides: another seller's per-user price passes, in the same sentence as Xale too (`whosePrice`, `OTHER_SELLERS`).
- **The price lint** (`scripts/lib/it-lint.mjs`). The rule that passed the subscription's figure beside "a user" is gone with the row. The file reads per-user figures as it did before the release.
- **The tests.** `scripts/it-services.test.mjs`: the four tests of the subscription row became four tests of its absence (no id, no per-user unit on any row, helper output or Offer, the two sentences word for word, every row printing as it did, "from ₹1,000 a user a month" failing the price lint). `scripts/xale.test.mjs`: the pinned lists follow the gate, and three new tests prove the new rules both ways (the per-user price and other sellers' prices; Xale's plan prices; hosting and the track record), 43 tests at commit `0b3121a` (40 before).

### 10.3 What changed elsewhere

Other passes of the same night changed the posts, the product pages, the case studies, the About timeline, the study abroad page and the consent register, each in its own commits on this branch (from `bf889ef` on): the per-user figure left the cost and comparison posts, Skymark's history is told in the founder's new words, and the hosting line is on the product pages, the hub and the Xale case study. Two notes for the Xale team are in this folder: `for-xale-in.md` (item 3 is settled on our side; item 6 is new) and `xale-trust-evidence.md`.

