# Content authoring: how a Marketlube post gets written, checked and published

**Written 30 Sep 2026 (Phase B, item B8).** This is for whoever writes or edits a blog post: a Claude session, a team member or the founder. The rules come from `SEO-PRACTICES.md` §3–4 and `SEO-BLOG-PLAN.md`; if this file and those two ever disagree, **they win**, and this file gets fixed. Query ownership comes from `SEO-KEYWORDS.md`.

**Updated 12 Oct 2026 (the Xale platform release):** §5a, how to write about Xale and about what we build (with the rule for Xale's usage figures: only as xale.in/xale-facts states them on the day), and two more checks in §8. The rules are SEO-PRACTICES §2.3a and SEO-KEYWORDS §0 rule 8.

The short version:

1. The slug must be in the SEO-BLOG-PLAN registry.
2. Fill in the brief.
3. Get the inputs.
4. Draft.
5. Run the validator and the lint.
6. Get a preview approved.
7. Give it its publish date and merge it, any day before: it goes live by itself at 09:00 IST on that date (§9).
8. Share it.

---

## 1. Before writing: is this post allowed?

- **The slug is in `SEO-BLOG-PLAN.md`** (sections A–C and G). If it is not there, it is not planned. Add it to the plan first, with a reason, in its own change.
- **It targets one informational or comparison intent.** A post **never** targets `[service] agency/company [place]` (for example "branding agency kerala" or "seo company calicut"). Those queries belong to money pages. Before starting, search `SEO-KEYWORDS.md` for the target query. If a money page owns it, the post takes a different angle (cost, how-to-choose, comparison, process) and links to that page.
- **Singular vs plural:** "best seo company in kerala" belongs to the money page; "best seo companies in kerala" (a list) belongs to a buying guide (KEYWORDS §0.1). Buying guides are a **pilot of two** (B4, B5). Nobody writes a third before the pilot's 90-day data.
- **It has a first-party element that needs no client consent** (§4). If there is none, it is not a post yet.

---

## 2. The brief (copy this block into the PR description or a note next to the draft)

```md
### Brief: <slug>
- Registry row: SEO-BLOG-PLAN <A#/B#/C>          Status: planned → briefed → drafted → approved → live
- Title (≤ 60 chars, from the registry's title column): "<title>"   (<n> chars)
- Target query (from the registry): "<query>"   Intent: informational | comparison | cost | how-to-choose | list guide
- Money-page check: SEO-KEYWORDS searched for the query → owner: <none | URL>. The post does not target "[service] agency/company [place]": ✔
- Money page it links to (first link within 150 words): <URL>
- Other internal links (services ↔ projects ↔ industries ↔ posts): <URLs>
- First-party element (no client consent needed): <what it is + where the data comes from>
- Inputs needed from the founder: <price bands / screenshots / approved numbers / none>
  Default if they don't arrive (SEO-BLOG-PLAN §H): <e.g. market ranges with method; "reported">
- Author (who supplies the data and approves the post): althameem-ali | fidal-p
- Numbers and sources: <each number → our anonymised data, or a public source link + date read>
- Client names or metrics used: <none | client + written approval date (consent register)>
- FAQ questions (informational only, §7): <3–6 questions>
- Refresh class: year-in-title (by 15 Jan) | cost (6-monthly) | guide (quarterly) | evergreen   Next check: <date>
- Competitor mentions (buying guides only): method box ✔, disclosure ✔, alphabetical ✔, facts dated ✔, accuracy + legal check by <name>
- Distribution: founder LinkedIn post ✔, YouTube companion: <yes/no>
```

---

## 3. The title column and the page head

| Field | Rule | Enforced by |
|---|---|---|
| **Title** (`title:`) | **≤ 60 characters.** Copy it from the registry's title column (SEO-BLOG-PLAN B-wave rows have one; add one for older rows before drafting). Keyword near the front. No "best", "#1" or "top" in our own titles (PRACTICES §2.5). A year in the title commits us to the January refresh. Qualifiers go in the description or the first H2 | lint (≤ 60) |
| **How it renders** | The page adds " \| Marketlube" only while the whole string stays ≤ 60, i.e. when the title is ≤ 47 characters. Longer titles render on their own. Never shorten a good title just to fit the suffix | `src/app/blog/[slug]/page.tsx` |
| **H1** | The title *is* the H1: the template prints it. **Never write a `#` heading in the body.** Start at `##` | validator |
| **Description** (`description:`) | **140–160 characters**: the query, one concrete proof point or number, and a soft next step. No clickbait, and no promise the post does not keep | lint (140–160). The validator's own range is looser (110–170); the lint is the one that counts |
| **H2s** | Phrased as the buyer's questions ("How much does a Shopify store cost in Kerala?"), in order, no skipped levels. H3s only inside an H2 | review |
| **Opening** | A `> **Quick answer:**` block of 2–3 sentences, then a disclosure line whenever we sell the thing discussed ("We build custom CRMs, and we still point some teams to Zoho"). The facts an AI engine would quote go in the first 100 words (PRACTICES §8) | review |
| **First money-page link** | Within the first **150 words**, to the money page named in the brief. Across the post, **≤ 30% exact-match** anchors; use descriptive anchors instead | review |
| **Length** | 1,500–2,500 words (PRACTICES §3). The validator's floor is 1,200 | validator (floor) |
| **Format** | Plain Markdown, no HTML or JSX. Tables are fine. Internal links must point at routes in `scripts/routes.json`, otherwise the validator fails | validator |

### Frontmatter template (example values)

```yaml
---
title: "Zoho CRM vs Custom CRM: Which Should SMBs Pick?"
description: "An honest three-year cost and adoption comparison of Zoho CRM and a custom-built CRM for Indian and Gulf SMBs, including where Zoho is the smarter choice."
date: "2026-10-14"            # the day it goes public on marketlube.in, at 09:00 IST (§6, §9)
# publishAt: "2026-10-14T18:30:00+05:30"   # optional: another time that same day (§9)
# updated: "2027-01-15"       # only with a changelog line (§6)
category: "crm-and-automation" # performance-marketing | social-and-video | seo-and-ai-search | branding-and-design | websites-and-ecommerce | crm-and-automation | playbooks
tags: ["crm", "zoho", "custom-crm"]
keyword: "zoho crm vs custom crm"   # the registry's target query, verbatim
author: "althameem-ali"             # or "fidal-p" (§4)
cover: { from: "#280cf2", to: "#8fa8ff", motif: "bars" }  # motif: rings | grid | bars | orbit | wave | prism
services: ["crm-development"]       # slugs from src/content/services.ts
industries: ["education"]           # slugs from src/content/industries.ts
---
```

---

## 4. Authors, byline and provenance

- **Author keys:** `althameem-ali` (Althameem Ali, known as Thameem) and `fidal-p` (Fidal P). Both are "Co-founder, Marketlube". The registry is `authors` in `src/content/site.ts`; the post validator and the blog loader accept only `AUTHOR_KEYS`. An unknown key fails the build. There is **no team or house byline**, ever (PRACTICES §5.4: no invented author persona).
- **The byline belongs to the person who supplied the data and approved the post.** It does not go to whoever typed it or to whoever is "better known". If Fidal ran the campaign the numbers come from, Fidal is the author. If the author did not approve the final text, it does not publish.
- **Adding a person:** they must be real and agree to it. Add them to `authors` (name, jobTitle, url, `id`) and to `AUTHOR_KEYS`, and give them an author box. Both co-founders have person pages: `/people/althameem-ali` (AI consultant and SEO expert) and `/people/fidal-p` (digital marketing consultant). Photos (`image`) and LinkedIn (`sameAs`) are added only when the person has supplied or confirmed them.
- **Fidal P's byline (the founder, 7 Oct 2026, about 18:40 IST: 'Add his name, you do the guessing, and execution'):** the founder approves Fidal's byline on his 3 live posts, the 5 packaging posts of wave 3 and the consultant posts CP6 and CP7. For these posts the founder's approval stands for the author's (§4, §9); Fidal gets each preview link before its day and can still ask for a change, applied within 48 hours. No years, campaigns or clients are named as Fidal's own unless a public first-party page says so (his LinkedIn, xale.in's author page, our pages). Write 'Fidal P, Marketlube' wherever the bare name could be ambiguous.
- **Consultation links:** a post's closing paragraph (never its FAQ) may link the consultation that fits its topic, with a fragment that ticks the form: `/people/fidal-p#topic-<slug>` (marketing, ads-audit, social, branding), `/people/althameem-ali#topic-<slug>` (systems, leads, crm-erp, ai, projects, tech, seo, scaling) or `/business-consultation#topic-<slug>` (sales, ecommerce, or any of the others). Fragments only, never `?topic=`; the validator checks the slug. Never write 'free consultation': the hour is paid, and free for Marketlube clients.
- **Provenance line:** every post prints "Drafted with AI tools; researched, edited and approved by <author>." under the byline, linked to **`/editorial-policy`**. The template adds it from the author key (`provenanceLine` in `src/components/blog/meta.ts`), so **do not type it in the body**. It has to be true: the named author really did research, edit and approve.

---

## 5. Numbers, names and sources

- **Every number is either our own anonymised data or a cited public source.** A public source gets a link and the date it was read. Our own data says what it covers (for example: "across N of our Meta lead campaigns, Jan–Aug 2026", with the real N).
- **Ranges are labelled as ranges** (for example: "₹X–₹Y, typical for a 10-page site in Kerala in 2026"), never shown as a single precise-looking figure. Cost posts state their method.
- **Client names and client metrics** appear only with **written approval recorded in the consent register** (PRACTICES §4). Until that register exists as a file, store the approval (an email or WhatsApp screenshot) with the brief and mention it in the PR. Without approval, use sector and city only ("a Calicut furniture brand").
- **Ranking claims** name the query, the engine and the date checked. Otherwise they are labelled "reported" (the founder's ranking screenshots are still pending).
- **Never** use invented quotes, testimonials, "studies show" without a study, stock photos captioned as client work, or self-ratings. Marketlube is a **growth partner**, never a "studio" (PRACTICES §1.11).
- **Competitors** (buying guides only): public, sourced, dated facts. No verdicts, a method box, disclosure in the first paragraph, alphabetical order, a quarterly re-check, and an accuracy and legal check before publishing (PRACTICES §2.5, SEO-BLOG-PLAN §F).
- **The Healthy Sugar Company:** its figures appear only in the consent register's wording (CONSENT-REGISTER §1), as two things in the same 30 days, never divided, and every page that prints one carries the partner disclosure (the lint enforces it). About HSC's store, only two facts: our first store, on Shopify, and our inputs on the WooCommerce store it runs today.
- **ReelsBuddy's output:** '3,000+ videos so far (our count, October 2026)'.

---

## 5a. Writing about Xale, and about what we build

Since the Xale platform release (12 Oct 2026; `docs/research/xale-platform-2026-10-12/narrative.md` is the copy deck). The founder's decisions win where the deck differs: its "two weeks" and "four to six weeks" are not printed, and his four answers of 13 Oct 2026 (quoted in `evidence.md`, section "13 Oct 2026") set the rules below on **prices**, **the Skymark origin line**, **hosting and security** and **the track record**. Where a line here and the deck disagree, this section is right.

**The narrative, in three sentences.** Every system we build runs on Xale, the CRM platform by Xale Private Limited: every CRM, ERP, AI agent, portal and product is configured and extended on it, and we never start from a blank repository. Custom means built around your process, and on Xale it also means fast, because the backend, automations, roles, reports and AI already exist and are tested. Xale CRM is made by Xale Private Limited, built by the team behind Marketlube, and sold on xale.in to study abroad consultancies, academies and colleges, with ready templates for manpower, travel and video production teams too.

Write "every system", never "everything": the websites, stores, brands and videos we make are not on Xale.

A post carries one sentence of this and a link, never the whole paragraph. The story's home is `/case-studies/xale#built-on-xale`.

**Words to use:** built on Xale · the Xale platform (as words; as a link anchor to xale.in/platform vary it: "Xale's platform page", "the platform Xale runs on", "xale.in's platform page", "Xale", so one anchor and target pair does not repeat across dozens of pages) · configured and extended · your workspace · one fee or a subscription · live in weeks · the platform underneath · a ready product on the Xale platform (no customer yet).

**Words the gate fails** (`scripts/lib/xale-lint.mjs`; a hyphen for a space, a plural or a few words in between do not get past it):

| Never write | Write instead |
|---|---|
| "from scratch" as our offer | Name it only as the third route, what other builders sell, in a paragraph or table that says so |
| "off-the-shelf" | "packaged", or the product's name |
| "you own the source code", "the source code is yours", "the source code is handed over" | "Your data and your configuration are yours, exportable any time, in a workspace in your company's name." |
| "custom CRM beats ..." | the three routes below |
| "evolved into Xale", "grew into Xale", "two years on Xale" | the origin line below |
| "became Xale": "that build became Xale", "the first team on what became the Xale platform", "what became Xale" (also "turned into Xale", "what is now Xale") | the origin line below, in the founder's words of 13 Oct 2026 |
| "It is our price for a system we set up on Xale" | nothing: the price it explained is withdrawn. Print the two subscription sentences under **Prices** |

"Per workspace", "no per-user licence" and "every feature included" are **not** on this list any more. They are xale.in's own words for its plans, and since 13 Oct 2026 they are the words we use for the subscription.

More lines fail only where they are said of Xale: when "Xale" (also "Xale's", "xale.in" or a link to `/case-studies/xale`) sits within 120 characters of the words, in the same sentence, or in the same table. The same words about something else pass.

| Never write of Xale | Write instead |
|---|---|
| "5 lakh+ leads" (a retired figure; also "5 lakh leads", "5,00,000 leads") | Xale's figure as `https://www.xale.in/xale-facts` states it on the day, word for word, with that page's own date |
| "1,000+ users" (a retired figure; also "1,000 users", "over a thousand users") | the same: only a figure that page states today, with its date |
| "the platform our team made" | "Xale CRM, made by Xale Private Limited and built by the team behind Marketlube" |
| "from the house of Marketlube" | the same attribution line. Xale is a product of a separate company (ReelsBuddy, our own brand, may still be "from the house of Marketlube") |
| "practise the SEO" (Xale as the place where we practise) | "We do this search work for Xale too", and what was measured |
| "practise the search work" | the same: say what we did for Xale and what was measured |

Thirteen lines fail beside "Xale" (the same nearness; the uptime, attack and superlative lines beside "AWS" or "Amazon Web Services" too). They are what nobody can prove about the platform:

| Never write of Xale or its hosting | Write instead |
|---|---|
| "zero downtime" as a fact (also "no downtime") | "the aim is zero downtime" or "built to stay up". The gate passes the words only when "aim" or "aims" stands within 40 characters before them |
| "100% uptime", "99.9% uptime", any uptime or availability percentage | no percentage at all. xale.in publishes none |
| "never goes down" | "built to stay up", with the mechanism: a cluster of API processes and a separate worker server |
| "nobody at Xale can ..." | xale.in's own sentence on who can see data, under **Hosting and security** |
| "not even Xale's team ..." | the same sentence |
| "cannot open or decode" (also "can't read or decrypt") | the same sentence. xale.in does not say data is encrypted at rest |
| "never been attacked" (also "never hacked", "never been breached") | the track-record sentence, under **The track record** |
| "no attacks" (also "zero attacks", "never had an attack") | the same sentence. Every public service is probed all day; what can be true is that none got in |
| "unhackable" (also "hack-proof") | a measure xale.in documents, and what it stops |
| "100% secure" (also "100% safe") | the same |
| "bank-grade" | the same |
| "military-grade" | the same |
| "loved switching" | how a team moved, in xale.in's words, under **The track record** |

Three more lines are about a price. They fail when the price is said of Xale or of a subscription, and pass when it is another seller's:

| Never write | Write instead |
|---|---|
| "₹1,000 a user a month", "1,000 a user", "AED 50 a user" (our per-user price, withdrawn on 13 Oct 2026), in a sentence that names Xale, a subscription or SaaS, or within 120 characters of one | the two subscription sentences under **Prices**, with no figure |
| "a user a month" (also "per user per month") with any figure or none, in a sentence about Xale or a subscription | "priced per workspace, with no per-user licence, as Xale's pricing page lists them" |
| one of Xale's own plan prices beside Xale's name | no figure. Link `https://www.xale.in/pricing` |

Another seller's per-user price still passes, in the same sentence as Xale too: "Zoho CRM Professional lists ₹1,400 a user a month, billed yearly, on Zoho's India price list (read 9 Oct 2026). Xale's own plans are priced per workspace." The gate reads whose price it is from the nearest name before the figure, or the seller named right after it ("₹725 a user a month on Odoo Standard"). When it fails a quoted price of a seller it does not know, add the seller's name to `OTHER_SELLERS` in `scripts/lib/xale-lint.mjs`. Never reword a real price to get past it.

Also never: a Xale plan price or a seat or lead limit of a Xale plan as a number · "Xale for dentists" or "Xale for builders" (the products are ours, made on the platform) · Rust or any backend language · "Our own product" beside "Xale" (the own-brand lint) · "custom beats packaged" · a number of weeks for a first version or a go-live on Xale (the founder has not confirmed one) · the one exception: a timeline that is a row of `src/content/prices.ts`, quoted with its source, as in "6 to 12 weeks to a first working version; 10 to 16 with a WhatsApp inbox (our price list)" (since the 12 Oct 2026 review: a bare "Weeks" for our route beside another route's figure is a false contrast, so tables print the price-list figure).

**A comparison has three routes.** Any post that compares ways to get a CRM, an ERP or other software sets out three routes, as a table or one paragraph, with the post's own dated numbers:

1. **A packaged subscription** (Zoho, HubSpot, Odoo and the like): fits a standard process and a small team, and is often the cheaper answer for them. Say so.
2. **A system on Xale** (our route): fits a distinctive process, many users, or heavy WhatsApp and portal work. Configured and extended on a platform that already exists, paid as one fee at our published prices or as a subscription on one of Xale's own plans, and live in weeks (in a table or beside another route's figure, print the price-list figure instead).
3. **A from-scratch build:** what other builders sell. We don't, because the platform already covers what a from-scratch build spends its first year on.

"Custom" in our mouth always means "on Xale". No comparison puts Xale on the losing side.

A comparison argues from **how each route is priced**, never from a sum of ours for each user: Zoho, HubSpot and Odoo charge for each user, at their own dated list prices; Xale's plans are priced per workspace, with no per-user licence (xale.in's words); a one-fee build has our published prices. No table multiplies a per-user price of ours by a headcount, and no row puts a rupee or dirham figure on the subscription route.

**Who the post sends where.**

| Reader | First call | Second |
|---|---|---|
| A study abroad consultancy, academy, college or school | xale.in: its pricing, its trial or the matching solution page | "Need it configured further? Talk to Marketlube." |
| Any other business | our contact page: "Have Xale configured for your process" | the chapter |
| A clinic, pet business, contractor or transport company | "Start this project" on the product's page | the chapter |
| An AI enquiry | our contact page: "An AI agent on Xale" | xale.in/ai-crm for education teams |

**Two labels.**
- **"reported by our team"** (or "as our team reports"): on every claim only our founder makes, on its first use on the page. That we build on Xale, that portals and apps use it as the backend, that a product is made on it, that our team built Xale's CRM, ERP and HR modules. xale.in does not publish these yet.
- **"as xale.in describes it"**, with a link to the page that says it: on Xale's own features (workspaces, roles, automations, call and WhatsApp capture, reports, Xale AI, the telecaller).
- **Xale's usage figures: only as `https://www.xale.in/xale-facts` states them on the day you write.** Open the page, copy the figure word for word, and give the page's own date beside it. Today (read 12 Oct 2026) that is "10,000+ new leads captured every month" and "150+ user seats in our largest single workspace" (Platform figures, September 2026). The old pair, "1,000+ users and 5 lakh+ leads", is retired: xale.in no longer publishes it, so no post prints it. Never round, add up or reword a figure. When a refresh finds that a figure has left that page, it leaves the post too.
- The attribution line: "Xale CRM, made by Xale Private Limited and built by the team behind Marketlube".
- **The origin line** (the founder, 13 Oct 2026: "Skymark was a crm we built, as a proof of our existence, need not say it evolved into xale ..."). The long form, once on a page: "Our team built a CRM for Skymark Education (reported by our team). Building it for a large consultancy gave us the research, the product thinking and the automation know-how that later helped us build a bigger product, Xale. Skymark moved onto Xale in March 2026, as xale.in's story of the move tells it." The short form, after the long one or where space is tight: "Skymark's first CRM was built by our team (reported by our team), and it runs on Xale today."
  - Retired, never again: "Skymark Education was the first team on what became the Xale platform", "that build became Xale", "became Xale", "grew into Xale", "evolved into Xale". The gate fails each.
  - Never contradict `https://www.xale.in/customers/skymark-education`, which says "On Xale since March 2026" and "Moved from their previous CRM" (read 13 Oct 2026).
  - Skymark is "a large consultancy" or "a consultancy with six offices across Kerala". Never "a large enterprise" with a number.
- A product (Odanta, Tailora, Lintora, SafarDesk) is "a ready product on the Xale platform (reported by our team)", and the post says no customer runs it yet.

**Links to xale.in.**
- The www host, always: `https://www.xale.in/...`.
- Only a page in `scripts/data/xale-urls.txt` (xale.in's sitemap, refreshed every month). No query string, no UTM tag.
- At most eight in a post, one for each target, each in a sentence that needs it. Link the page that answers the sentence, not the home page every time. (The Xale case study alone may carry 20.)
- In markdown, write a plain link. The blog's link renderer gives a Xale link `rel="noopener"` only, so it is followed and keeps the referrer. Never add nofollow.

**Prices** (the founder, 13 Oct 2026: "Pricing keep to what xale says, also for enterprise custom deployement and enterprise pricing on request is also available.").
- A build has two ways to pay. **One fee:** the prices in `src/content/prices.ts`, unchanged, printed through `src/lib/price.ts`.
- **Or a subscription, on one of Xale's own plans.** Two approved sentences, in this order (adapt the grammar, keep the facts): "As a subscription, it runs on one of Xale's own plans: priced per workspace, with every feature included and no per-user licence, as Xale's pricing page lists them." and "Enterprise custom deployment and enterprise pricing are available on request." In a content file (`.ts`), never type them: use `SUBSCRIPTION_LINE` and `ENTERPRISE_LINE` from `src/content/prices.ts`. Link "Xale's pricing page" to `https://www.xale.in/pricing`, once on the page.
- **No figure for the subscription, ever.** Our own "from ₹1,000 a user a month" (50 in AED, QAR or SAR) is withdrawn: no sentence, table cell, sum or worked example is built on it. The price list holds no row for a subscription, and no Offer is emitted for one.
- **Xale's own plan figures are never printed**, nor a plan's seat or lead limits as numbers. They change, and xale.in/pricing is their one source.
- "Per workspace", "every feature included" and "no per-user licence" are allowed and wanted, as xale.in's words. xale.in/pricing says (read 13 Oct 2026): "CRM pricing per workspace, every feature included." and "Every plan starts with a free trial. Plans differ only in seats, leads, branches and limits. No per-user licence, no per-feature add-ons, no per-message markup."
- A product page (Odanta, Tailora, Lintora, SafarDesk) keeps its own line: "One fee as priced here, or as a subscription, quoted on request."
- Retired with the figure: "It is our price for a system we set up on Xale, not one of xale.in's own plans."

**Hosting and security** (the founder, 13 Oct 2026: "xale is hosted in aws, with maximum security on data, data privacy, protection ..."). Three kinds of sentence, each with its source. Never mix them.
- **What our team reports** (label it "reported by our team" on its first use on a page): Xale is hosted on Amazon Web Services (AWS); our team runs it with the practices AWS recommends; the aim is zero downtime. Print "the aim is zero downtime" or "built to stay up". Never a guarantee, and never an uptime percentage.
- **A fact about AWS itself**, not about Xale's setup: AWS looks after the data centres, the power, the network and the hardware, and builds each of its regions from several separate data centres, so a fault in one building need not stop a service. Never say which AWS region Xale is in, and never claim Xale runs in several zones or regions.
- **What xale.in/platform says**, in its words, with "as xale.in describes it" and a link to `https://www.xale.in/platform` where the page has room and does not already link it (read 13 Oct 2026): the API "runs as a cluster of worker processes, not one server process"; imports, automations and bulk updates run on "a separate worker server" and retry automatically; "Hourly database backups stream to off-site object storage" and "Each backup is verified before older copies rotate out"; "Your workspace is kept to itself" (every standard read and write is stamped or filtered with your workspace ID, and a request without one is refused); "more than 90 automated test suites, including dedicated tests that check one organisation cannot see another's data"; access is set "stage by stage, branch by branch and field by field" and enforced on the server; passwords are "Stored as bcrypt hashes, never in plain text"; app secrets and mailbox tokens are "stored encrypted with AES-256-GCM"; the admin system log records sign-ins and destructive actions "with the user, IP address and device"; admins can list workspace snapshots, "run one on demand and download them".
- **Who at Xale can see data**, only in xale.in's own words: "Xale's own team operates the platform and its backups, and helps inside your workspace when you ask for onboarding or support." Never "nobody at Xale can read your data": xale.in says otherwise.
- **Where it is hosted:** "If your contract needs the hosting location in writing, ask and we get it from Xale." Never a city or a region for the Xale platform.
- **The short form** (a card, a table cell, a one-line answer): "It runs on the Xale platform, hosted on Amazon Web Services (AWS) (reported by our team). Your workspace is kept apart from every other, the database is backed up every hour to off-site storage, and Xale's team helps inside your workspace when you ask for onboarding or support, as xale.in describes it."
- **The long form** (a page with room; vary the wording a little on each page, keep every fact and its source): "Where your data lives, and who can see it. Xale is hosted on Amazon Web Services (AWS), as our team reports. AWS looks after the data centres, the power, the network and the hardware, and builds each of its regions from several separate data centres, so a fault in one building need not stop a service. Our team runs Xale on that with the practices AWS recommends, and the aim is zero downtime. The platform is built so one heavy job cannot slow everyone else, as xale.in describes it: the API runs as a cluster of processes, not one server process; imports, automations and bulk updates run on a separate worker server and retry on their own; and the whole database is backed up every hour to off-site storage, with each backup verified. Your workspace is kept to itself: every read and write carries your workspace's ID, a request without one is refused, and more than 90 automated test suites check that one organisation cannot see another's data. Inside your workspace you decide who sees what, stage by stage, branch by branch and field by field. Passwords are stored as hashes, never in plain text, connected app secrets are encrypted with AES-256-GCM, and every sign-in and deletion is logged with the user, IP address and device. Xale's own team operates the platform and its backups, and helps inside your workspace when you ask for onboarding or support. Your admins can download a snapshot of your workspace whenever they like, so you always hold your own copy."
- Two pages never share the paragraph word for word (the overlap lint). On a service page the answer that already says who owns the data is its home; no new FAQ question is added for it.

**The track record, and the technical backing** (the founder, later on 13 Oct 2026: "none of our clients have had any downtimes, infact enterprises loved switching to xale, and none of the clients have had any attacks either, since the security layer is just super strong ...").
- **The track record**, once on a page that tells the hosting and security story, word for word, with its label and its date: "To date, no customer has reported an outage, and there has been no known breach of any workspace's data, as our team reports (October 2026)." It is worded as what is known. Never "zero downtime" as a fact, "never been attacked", "no attacks", "unhackable", "100% secure", "super strong", or any superlative without a mechanism beside it.
- **Switching**, in place of "enterprises loved switching": the fact xale.in publishes. `https://www.xale.in/customers/skymark-education` says Skymark "Moved from their previous CRM", and "A live bridge kept the old system and Xale in step until the previous CRM was retired" (read 13 Oct 2026; quote it exactly). xale.in's fact sheet gives "150+ user seats in our largest single workspace". Write it as: large teams have moved onto Xale without stopping work, and say how (the live bridge). Never "loved", and never an unnamed "enterprises".
- **A measure, then what it stops.** Never a claim of strength on its own. Name a measure xale.in/platform documents, then the attack or the failure it stops. The measures, and nothing beyond them:

| The measure xale.in documents | What it stops |
|---|---|
| A workspace ID stamped on every read and write; a request without one is refused | The most common leak in a product many customers share: a request for record 1001 returns another customer's record because nobody checked whose it was. The check is in the data layer, so a new screen or a new API cannot forget it |
| More than 90 automated test suites, with dedicated cross-workspace tests | The isolation is proved again on every change before release, not assumed |
| Access set stage by stage, branch by branch and field by field, enforced on the server | Hiding a button is not security. The server refuses the request, so a changed web address or a scripted call gets nothing the role may not see. Exports and scheduled report emails follow the same scope |
| Passwords stored as bcrypt hashes | bcrypt is slow and salted on purpose, so even a stolen password table cannot be turned back into passwords at any useful speed |
| App secrets and mailbox tokens encrypted with AES-256-GCM | Authenticated encryption: a secret can neither be read nor quietly altered without the key |
| Files go straight to object storage through upload links that expire after five minutes | Files never pass through the application server, and a leaked link is dead in minutes |
| Payment webhooks signature-verified and processed exactly once | A forged payment notice is rejected, and a replayed one cannot record a payment twice |
| Website forms reach Xale through a webhook protected by an API key; live updates travel over WebSockets that are authenticated before they receive anything | A stranger cannot post leads into a workspace or listen to its screens |
| An admin log of sign-ins and destructive actions with the user, IP address and device; every change to a lead or deal on its timeline with who and when | If something does go wrong, it can be traced to a person, a place and a minute |
| Hourly full-database backups streamed to off-site object storage, each verified before older copies rotate out, a failed backup alerting Xale's operations team; weekly full and daily incremental workspace snapshots the customer's admins download | Ransomware, a bad deploy or a human mistake: there is a clean copy at most one hour old, held somewhere else |
| A cluster of API processes and a separate worker server with automatic retries | One heavy import or one crashed process does not take the service down for everyone. That is the practical meaning of "built to stay up" |
| AWS underneath (reported by our team that Xale is hosted there) | Under AWS's shared responsibility model, AWS secures the buildings, the hardware, the power and the network, and its standard protection against common network floods (DDoS) covers the services it hosts (AWS's own description of AWS Shield Standard). Xale's team secures the application on top. Say "AWS secures ..." only for those things |

- **Never claim for Xale**, because xale.in documents none of them: a web application firewall, encryption of the database at rest, a private network or VPC design, multi-factor authentication, several availability zones or regions, automatic failover, a penetration test, a certification (ISO 27001, SOC 2), an uptime percentage, a recovery time. And no superlative without a mechanism.
- When xale.in publishes more (a status page, a restore test, the hosting provider), quote it from there and drop the "reported by our team" label for that line. What the Xale team is asked to publish is in `docs/research/xale-platform-2026-10-12/xale-trust-evidence.md` and `for-xale-in.md`.

**Ownership.** For a system we build: "Everything in it is customisable: fields, pipelines, roles, modules, automations and reports. Your data and your configuration are yours, exportable any time, in a workspace in your company's name." Never a promise of source code for a system. Advice to a reader about other vendors' from-scratch builds ("ask for the code in your company's name") is still good advice and stays. Ad accounts, domains, hosting and websites are in the client's name.

**What does not change.** A post's title, H1, question H2s, slug and `date`. A post whose text changes takes `updated` and a changelog line (§6).

---

## 6. Dates, updates and refreshes

- **`date` = the first day the post is publicly visible on marketlube.in.** Not the day it was drafted, not a backdate. Posts are scheduled (§9): a post with `date: "2026-10-14"` can be merged days earlier and stays hidden until 09:00 IST on 14 October, so its date is always the day it really went public. Real dates only (PRACTICES §3). The 24 launch posts are the one exception: they carry 29 Sep 2026, the day the public review link first showed them.
- **`updated` changes only with a described change.** When you set it, add a changelog line at the end of the post under a `## Changelog` heading, dated and specific:

  ```md
  ## Changelog
  - 2027-01-15: Re-checked every price range against three new public rate cards; updated the 2026 figures and the year in the title.
  ```

  Fixing typos, links or formatting does **not** change `updated`. The sitemap `lastmod` and the article's `dateModified` read this field, so an empty edit becomes a false claim of freshness.

  The Xale platform release (12 Oct 2026) kept this rule, so there is no exception to record. It set `updated: "2026-10-12"` only on the posts it changed in substance: 34 posts carried that date when the release was reviewed (one of them had it before the release). The 28 posts that gained only a link sentence or a one-line correction kept the `updated` they had (19 posts) or none (9 posts). Each of the 28 carries a YAML comment on its own line in the front matter, in this form:

  ```md
  # 12 Oct 2026 (Xale platform release): <what changed> (links only: no date change, CONTENT-AUTHORING §6)
  ```

  The words before "no date change" say what kind of small edit it was: "links only", "a link sentence", "a one-line correction". Write the same kind of line the next time a post gets only a link or a one-line fix, and leave `updated` alone.
- **Refresh rules** (SEO-BLOG-PLAN):

| Post type | Refresh | If missed |
|---|---|---|
| Year in the title | Re-verified by **15 January** | The year comes out of the title |
| Cost posts | Every **6 months** | Mark the ranges with their "checked on" date |
| Guides (including buying guides) | **Quarterly**, with a "checked on" date | A buying guide not in the top 10 for its list query within 6 months is merged into the matching how-to-choose post |
| Seasonal (Ramadan, Diwali, Onam, admissions) | 8–10 weeks before the season (SEO-BLOG-PLAN §E) | — |
| Everything | "Top 10" = the top 10 posts by Search Console clicks over the trailing 90 days get looked at first. A post with near-zero impressions after 9–12 months is merged, redirected or refreshed | — |

  A redirect after a merge goes in `next.config.ts`. A live URL is never renamed without one (PRACTICES §2.2).

---

## 7. FAQs and FAQ markup

- FAQs are **real buyer questions**, visible in the page (never hidden), and they stay in the DOM.
- **`FAQPage` markup only for informational answers**: ranges, timelines, regulations, neutral comparisons. Never for pitch ("Why choose Marketlube?", "Do you offer…?").
- **In a blog post:** every question under an H2 containing "FAQ" or "Frequently asked" is marked up once there are at least two (`faqJsonLd(…, { all: true })`). So **the FAQ section of a post holds informational questions only.** A "Can Marketlube help with this?" line belongs in the closing paragraph, not in the FAQ section. Questions are `###` headings or bold-only lines ending in `?`, each followed by its answer.
- **In content files** (services, industries, locations): the `FAQ` type has `informational?: true`. Set it **only** on answers that give a range, a timeline, a regulation or a neutral comparison. Leave it off pitch answers: they still show on the page but get no markup. Markup appears only when at least two tagged items remain.
- Google shows FAQ rich results for very few sites, so the reason for the markup is clean, quotable answers for search and AI engines. That reason disappears the moment an answer turns into a pitch.

---

## 8. Checks before asking for approval

**The post validator** runs anywhere, in seconds:

```bash
node scripts/validate-posts.mjs <slug>   # frontmatter, author key, ≥ 1,200 words, no H1, no HTML, internal links resolve
```

**The Xale checks** run on the source, with no build, in a second or two:

```bash
node scripts/lib/xale-lint.mjs             # the phrase gate (§5a's table) and every xale.in address in src
node scripts/lib/xale-lint.mjs --allowed   # also prints each line an allowance let through
node scripts/check-dashes.mjs              # no em dash and no spaced en dash in copy
```

A failure names the file, the line and the phrase. Fix the sentence. Add a line to the allow-list (`PHRASE_ALLOW`) only for a post's keyword, a question H2 or a phrase that is not about a build, with its reason. Never loosen a pattern.

**The SEO lint** (`scripts/seo-lint.mjs`) reads what a production build produced (the prerendered HTML, sitemaps and `llms.txt`), so it runs **after a build**. `npm run build` runs, in order: the post validator, `next build`, then the lint. **Any failure fails the deploy** (PRACTICES §13); never bypass it. For a post, the checks that matter are:
- title ≤ 60 including the suffix;
- description 140–160;
- exactly one H1;
- no "best" in the title or H1;
- no "studio" for Marketlube;
- no `@gmail`;
- every JSON-LD block parses;
- the slug has a row in `SEO-BLOG-PLAN.md`;
- the sitemap and the robots meta agree;
- every link to xale.in is a page in its sitemap on the www host, with no nofollow, noreferrer or UTM tag, and at most eight in the body (`xale-url`, `xale-rel`, `xale-count`);
- none of §5a's retired phrases (`xale-phrase`).

On the 8 GB Mac, never build in the repo root. Build a snapshot in the background, as described in `SEO-BUILD-STATUS.md` §6, then run `npm run seo-lint -- --dir <snapshot>/.next` again after any fix. On Vercel, the deploy's own build runs it.

Then read the post on the dev server at `http://localhost:3111/blog/<slug>` (a post dated ahead stays hidden there until its day: see "Preview scheduled posts" in §9) and check:
- [ ] One H1 (the title); H2s are buyer questions
- [ ] Quick answer and disclosure at the top; first money-page link within 150 words
- [ ] Byline shows the right author; the provenance line links to `/editorial-policy`
- [ ] Every number has a source or is labelled as our own data or a range
- [ ] No client name or metric without recorded approval
- [ ] The first-party element is there and is actually ours
- [ ] Nothing reads as a "[service] agency [place]" pitch; nothing calls Marketlube a studio
- [ ] If it names Xale or what we build: the two labels are in place, a comparison has three routes, and an education reader is sent to xale.in first (§5a)
- [ ] Any Xale usage figure is on xale.in/xale-facts today, word for word, with that page's date (§5a)
- [ ] Readable at 390 px (tables scroll inside themselves, not the page)

---

## 9. Approval and publishing: the D10 flow

**D10:** Claude session → pull request → founder preview approval (48-hour SLA) → merge. Cadence: **the pace rule** (IT plan §2b.4; D61, revised 9 Oct 2026, push 25), which replaces "2 posts a month, firm" from the week of 19 Oct 2026 because indexing, not drafting, is now the limit (34 of our 118 known URLs indexed on 4 Oct 2026): one weekly budget for every stream (IT, consultant, education, other posts, category pages): below 70% of known URLs indexed, new indexable URLs next week ≤ max(2, half of the URLs Google newly indexed this week); at 70% or more, ≤ max(4, the number newly indexed), read every Monday from Search Console's Pages report. IT goes first (D68); a post that doesn't fit moves a week. New money pages (service, city, market) wait for 80% indexed, the scorecard's line, except push 25's ERP page, app page and `/pricing` (D67, to the 1 Dec review). A freeze (no new URLs for two weeks, posts included) only on a falling trend: the indexed count down two weeks running, or "Crawled, currently not indexed" doubling in a month. Set each `date` inside that week's budget (`scripts/reslot-posts.mjs`). Keep a **buffer of four fact-checked, unpublished posts** so a usage limit never breaks the rhythm.

1. **Branch** per post: `post/<slug>`. One post per pull request.
2. **Preview:** a preview deployment of the branch. Previews run in review mode, so they never index and carry the noindex header.
   - Now (the repository has no remote yet): `scripts/agent-tools/deploy-review.sh` **without `--prod`** prints a preview URL.
   - Later (repository on GitHub, connected to Vercel): every pull request gets its preview URL automatically. On Vercel Hobby the repository must be under a personal GitHub account, not an organisation (CUTOVER-RUNBOOK §8.2).
   - Vercel may ask viewers of a preview to log in (Deployment Protection). The founder is logged in; anyone else needs a share link from the Vercel dashboard.
3. **Ask for approval:** send the author the preview link and the brief. **The author approves in writing** (a WhatsApp or email reply "approved <slug>"). Paste that into the pull request. The SLA is 48 hours. With no reply, the post waits in the buffer: it is **never** published unapproved.
4. **Schedule:** set `date` to the day it should go public, merge, and deploy production whenever convenient (the same deploy can carry many posts, each with its own day). The post goes live by itself at 09:00 IST on its date: see "Scheduled publishing" below. It appears in `sitemap-blog.xml` and `llms.txt` by itself on that day.
5. **After publishing:** IndexNow (Bing) is pinged automatically on the day. Request indexing for the URL in Search Console. The founder posts it on LinkedIn the same week, plus a YouTube companion where it fits (PRACTICES §4: distribution is part of publishing).

### Scheduled publishing

The founder's rule (4 Oct 2026): prepare posts ahead, publish them one by one, daily. A batch of posts is merged and deployed once; each goes live on its own day with **no deploy on the day**.

- **The rule** (`src/lib/publish.ts`, applied by the blog loader `src/lib/blog.ts`): a post is published once the time is past **its `date` at 09:00 IST**. For another time that same day, add `publishAt` with an offset, for example `publishAt: "2026-10-14T18:30:00+05:30"`. It must fall on the post's `date` in India time: `publishAt` sets the hour, `date` sets the day.
- **Before its time a post exists nowhere:** its URL answers 404 (not indexable), and it is left out of `/blog` and its pages, the topic pages, related posts, the hand-picked reading lists, the person pages, the sitemaps, `llms.txt` and every page's markup. A published post that links to it shows the link text as plain text until its day, then as a link; so does page copy (a `link` on a market page's notes or an industry page's challenges, rendered by `LinkedText`, and `CopyLink` in a page's JSX), and so does any link to a planned post that has no file yet. Case-study and brand-study link rows to such a post are left out until its day. A page-copy link to a `/blog/` slug that is neither a post nor a planned one (in `scripts/routes.json`) fails the build, so a typo can't silently drop the link.
- **Reading lists** (`src/content/reading.ts`): each page has its `picks` (the end state, three or four posts) and `fallbacks` (the older posts it listed before). The page shows its public picks in order, then public fallbacks, never more posts than it has picks: a scheduled pick takes its place on its day and the last fallback steps out. A slug that is not a post fails the build.
- **On the day:** the blog pages and every page that lists posts revalidate hourly (ISR), so the post is on the lists within about an hour of 09:00 IST even with nothing else running. A daily Vercel cron (`vercel.json`, `/api/publish-tick`, `0 4 * * *` = 04:00 UTC; on the Hobby plan it fires between 09:30 and 10:29 IST) refreshes those pages at once, plus the pages whose copy can link a post (the market pages, the industry pages and `/ai-videos`, `COPY_PATHS` in the route: add a page there when you give it a `CopyLink` to a post), and submits the new URL to IndexNow. It handles every post that went public in the previous 26 hours, so a missed run is caught the next morning. Set `CRON_SECRET` in the Vercel project (Production) so only Vercel's cron can run it; without it, the route still works and is safe, but anyone can trigger it.
- **Check the schedule:** `node scripts/validate-posts.mjs` validates every post, published or scheduled, marks each scheduled one with its go-live time, prints the upcoming schedule and notes any day with two posts and any link to a post that goes live later. The build's SEO lint fails if a scheduled post's URL shows up in any built page, sitemap or `llms.txt`.
- **Re-slot the whole schedule** (approval comes on a later day, a post is held back, a new post joins): `node scripts/reslot-posts.mjs <first day> --dry-run` prints the schedule from that day (YYYY-MM-DD, India time), one post a day; the same command without `--dry-run` writes it. **Which posts move:** every post that is not public on the live site, whatever its date. A post is public only if it is on the deployed branch (`github/main`, where every deploy is pushed; `--deployed <ref>` names another, and `git fetch github main` first if a deploy went out from another machine) and its time there has passed; those never move. A post that isn't deployed isn't public, even on or after its date, so until a release deploys all its posts move, and a re-slot belongs **before** the deploy: a deploy publishes at once every post dated up to that day. A post dated `2099-01-01` or later is held and never moves (below). **Order:** E1 (`education-marketing-case-studies`) first, then the others by their current date, then any E-wave post after E1 (rows E2 onwards in `SEO-BLOG-PLAN.md`) after the last of them, so a late E post always lands at the end of the posts planned before it; posts whose registry rows sit below the E-wave's rows (waves planned after it, such as release 16's V1 and N3) follow the E-wave, by date. `--first <slug>` puts another post first; `--first none` drops the E1-first rule and moves E1 to the E-wave at the end, where it still goes live by itself, so it is not a hold (the script refuses it when E1 would still go live on or before the first day). **What it writes:** each post's `date` line (any comment on it stays, and a "Day N" in the comment gets the new number; a `publishAt` keeps its time of day in India), the matching rows in `docs/SEO-BLOG-PLAN.md` ("held" on a held post's row; E rows with no post yet get provisional days after the last post) and the wave 2 plan's §8.2 only if that table ever gets a Date column. A first day before today is refused. **By hand afterwards** (it prints the list): dates written in prose, that is the "Goes live" column of `CONSENT-REGISTER.md` §7 and §8, the dates in FOUNDER-CHECKLIST "Release 15: approve to publish", the status note in `SEO-BLOG-PLAN.md` §C, the release note at the end of this bullet and the wave 2 plan's §8.2 release note. Then run the validator and commit. Release 15 was slotted from 5 Oct 2026: E1 on 5 Oct, E5 on 6 Oct, B13 on 7 Oct, then one a day to C27 on 7 Nov and E2 to E4 on 8 to 10 Nov. Release 16 adds V1 `saas-explainer-video-examples` on 11 Nov and N3 `ai-automation-cost-india` on 12 Nov, after E4.
- **Pause or move a post:** change its `date` (and `publishAt`, if it has one) to a later day and deploy. To hold it indefinitely, set `date: "2099-01-01"` (`reslot-posts` leaves a post dated then or later alone and marks its registry row "held") or take the file out of the branch. To bring it back, give it a real date and re-slot. Only move posts that are **not yet public**: a published post's date is its real first day (§6).
- **Preview scheduled posts:** set `BLOG_NOW`, the server's "now" for publishing, to an instant with an offset. Everything due by then shows; `2099-01-01T00:00:00+05:30` shows every post except held ones (a post dated `2099-01-01` goes public at 09:00 that day).
  - Local production build: `BLOG_NOW=2026-10-20T10:00:00+05:30 npm run build`, then `BLOG_NOW=2026-10-20T10:00:00+05:30 npx next start`. The tick can be tried there too: add `INDEXNOW_DRY_RUN=1` and open `/api/publish-tick` (with `BLOG_NOW` set it never submits anything).
  - Dev server: `BLOG_NOW=2099-01-01T00:00:00+05:30` in `.env.development.local` (git-ignored; `next dev` only).
  - Vercel preview for an approval: set `BLOG_NOW` under Settings → Environment Variables for **Preview** only, then redeploy the preview.
  - **Never set `BLOG_NOW` for Production.** The live site ignores it anyway (Vercel production without `NOINDEX=1`), so a stray value can't publish posts early.

---

## 10. Languages

English by default. Malayalam phrasing where buyers search that way. Arabic only with a named native reviewer (still to be named, see PENDING-FROM-FOUNDER). No machine-translated pages.
