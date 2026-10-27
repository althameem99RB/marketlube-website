# Marketlube SEO practices — the rules we follow

**Version 2 — 29 Sep 2026, audited.** Every SEO-relevant decision on marketlube.in and marketlube.ae follows this document. Where it conflicts with older notes (`SEO-STRATEGY.md`, `research/seo-architecture.md`), **this file wins**. Sequence: `SEO-EXECUTION-PLAN.md`. Owners of queries: `SEO-KEYWORDS.md`. Content queue: `SEO-BLOG-PLAN.md`. Audit findings: `SEO-AUDIT-REPORT.md`.

Each rule comes from Google's documentation, from what our research showed in these markets, or from a competitor mistake. **A rule that is not enforced by a checklist or by code is not a rule** — the audit found most of our failures were written rules nobody enforced.

---

## 1. Principles

1. **One search intent → one URL**, across both domains. Singular modifier → money page; plural or list form → buying guide.
2. **Earn every geo page.** A city or country page exists only with real local proof. The rule covers *sections* as well as URLs: no place-name lists, neighbourhood chips or city sub-sections without a named local project.
3. **Nothing invented — and nothing placeholder on a live page.** No fake metrics, testimonials, reviews, ratings, addresses, team sizes, job openings or client logos. Legacy numbers are re-verified before reuse; a changed label is a new claim.
4. **Server-rendered, fast, text-first.** Everything a crawler or an AI engine needs is in the initial HTML.
5. **Proof beats adjectives.** "Best" is what reviews and third-party lists say about us.
6. **Entity consistency.** One master NAP string; identical facts across both sites, JSON-LD, the Business Profile and every directory.
7. **Compounding assets first.** Reviews, case studies, first-party data and evergreen guides.
8. **Kerala is home, the Gulf is earned.** We say where we are.
9. **Measure what pays.** Organic leads, not rankings, are the metric. Measurement is live at launch.
10. **Don't break what ranks.**
11. **Voice.** Marketlube is a **growth partner**, never a "studio". The HiLITE Business Park location is the office or head office. "Studio" is acceptable only for photography and film sets.

---

## 2. Keyword and page architecture

### 2.1 Page types
| Page type | Targets | Never targets |
|---|---|---|
| Homepage | "digital marketing agency calicut/kozhikode" + brand | a single service term; national head terms |
| Service pillar | "[service] company/agency kerala" and its "best" variants; **city intent only when that service has no city page** | informational questions; another pillar's intent |
| City-service page | "[service] company calicut" | Kerala-wide intent |
| Industry page | "[industry] marketing agency kerala" | generic service terms |
| Market page on `.in` | the market's honest angle (Dubai = "for Indian brands") | Dubai *service* intents (those belong to `.ae`) |
| Person page | expert, consultant and founder queries, one person per page | company terms |
| Consultation page | firm-intent 'business consultant / consultation [place]' and the booking of paid consultations | person-intent expert or consultant terms; '[service] company/agency' terms |
| Case study | "[client] case study" and the proof behind a pillar | service head terms |
| Blog post | one informational or comparison intent | any "[service] agency/company [place]" head term |

### 2.2 URL rules
Lowercase, hyphenated, keyword first, no dates. City pages: `/{service}-{company|agency}-{city}` at the root. **At most 12 indexed commercial city/market pages on `.in`** (gated noindex pages do not count); `SEO-KEYWORDS.md` §1.5 keeps the ledger. Never rename a live URL without a redirect. Pre-launch renames are free — do them before cutover. Buyer pages under an industry live at `/industries/{industry}/{buyer}` (for example `/industries/education/study-abroad-consultancies`): never at the root, never as new sibling industries, never one per city. They don't count toward the 12-page cap.

### 2.3 When a new page is justified
All four: (1) a distinct intent, (2) dedicated pages rank for it, (3) **≥3 real proof points recorded in the content files**, (4) ≥700 words that do not repeat the parent. Otherwise an H2 or a post. Our own builds (Xale, ReelsBuddy, our accounting software) count as proof points for service pages, labelled as ours, each subject once; never for city or market gates (D53d, D54; the founder, 8 Oct 2026). In code: `serviceProof()` in `src/lib/gates.ts` counts a `proofGate` page's distinct subjects (push 25).

The platform story has no page of its own (the Xale platform release, 12 Oct 2026; plan §4.1). "Built on Xale" has no measured demand, so a standalone page fails test (1) and test (2). Its home is a chapter of a page that already ranks: `/case-studies/xale#built-on-xale`. A standalone page comes only once Search Console shows the phrase, or the founder records an exception.

### 2.3a Xale is the platform: how every page speaks about it
The Xale platform release, 12 Oct 2026 (`docs/research/xale-platform-2026-10-12/plan.md` §2.2, `narrative.md`, `links.md`; the founder's decisions win where those files differ, his four answers of 13 Oct 2026 above all: the price, the Skymark origin line, hosting and security, the track record; they are quoted in `evidence.md`). The short rules are KEYWORDS §0 rule 8. The words to write with are CONTENT-AUTHORING §5a.

**The narrative, in three sentences.** Every system we build runs on Xale, the CRM platform by Xale Private Limited: every CRM, ERP, AI agent, portal and product is configured and extended on it, and we never start from a blank repository. Custom means built around your process, and on Xale it also means fast, because the backend, automations, roles, reports and AI already exist and are tested. Xale CRM is made by Xale Private Limited, built by the team behind Marketlube, and sold on xale.in to study abroad consultancies, academies and colleges, with ready templates for manpower, travel and video production teams too.

Write "every system", never "everything": the websites, stores, brands and videos we make are not on Xale.

**Comparisons: three routes, never two.** A comparison of ours never reads "custom vs packaged", and never puts Xale on the losing side. It sets out three routes, as a table or a paragraph, with the post's own numbers:

| Route | What it is | When it fits |
|---|---|---|
| A packaged subscription | Zoho, HubSpot, Odoo and the like, at their own dated prices | A standard process and a small team. Often the cheaper answer, and we say so |
| A system on Xale (our route) | Configured and extended on a platform that already exists. One fee at our published prices, or a subscription on one of Xale's own plans (per workspace, every feature included, no per-user licence, as xale.in's pricing page lists them); enterprise custom deployment and enterprise pricing on request | A distinctive process, many users, or heavy WhatsApp and portal work |
| A from-scratch build | What other builders sell. We do not | Only when no platform fits, which is rare |

"Custom" in our mouth always means "on Xale". Where a page names the from-scratch route, the same paragraph or table says whose route it is ("other builders", "we don't build from scratch").

A comparison argues from how each route is priced, never from a sum of ours for each user (13 Oct 2026): Zoho, HubSpot and Odoo charge for each user, at their own dated list prices; Xale's plans are priced per workspace with no per-user licence, in xale.in's words; a one-fee build has our published prices. No table multiplies a per-user price of ours by a headcount, and no row puts a rupee or dirham figure on the subscription route.

**The CTA, by reader.**

| Reader | First call | Second |
|---|---|---|
| A study abroad consultancy, academy, college or school | xale.in: its pricing, its trial or the matching solution page | "Need it configured further? Talk to Marketlube." |
| Any other business | Marketlube's contact page: "Have Xale configured for your process" | the chapter, `/case-studies/xale#built-on-xale` |
| A clinic, pet business, contractor or transport company | "Start this project" on the product's page | the chapter |
| An AI enquiry | Marketlube's contact page: "An AI agent on Xale" | xale.in/ai-crm for education teams |

**Who says it: two labels.**
- **"reported by our team"** (or "as our team reports") goes on every claim that only our founder makes: that every system we build runs on Xale, that portals and apps use it as the backend, that the four products are made on it, that Xale's CRM, ERP and HR modules were built by our team. It sits on the claim's first use on a page. xale.in does not publish these yet. The label comes off, page by page, when xale.in publishes the matching line.
- **"as xale.in describes it"**, with a link, goes on Xale's own features: workspaces kept to themselves, roles, automations that retry and log, call, WhatsApp and Meta lead ads capture, reports, Xale AI, the telecaller, backups and exports.
- **Xale's usage figures: only as `https://www.xale.in/xale-facts` states them on the day.** Copy the figure word for word and give the page's own date beside it. Today (read 12 Oct 2026): "10,000+ new leads captured every month" and "150+ user seats in our largest single workspace" (Platform figures, September 2026). The old pair, "1,000+ users and 5 lakh+ leads", is retired, because xale.in no longer publishes it. Never round, add up or reword a figure, and take out one that has left that page.
- The attribution line stays: "Xale CRM, made by Xale Private Limited and built by the team behind Marketlube".
- **The origin line** (the founder, 13 Oct 2026). Long form, once on a page: "Our team built a CRM for Skymark Education (reported by our team). Building it for a large consultancy gave us the research, the product thinking and the automation know-how that later helped us build a bigger product, Xale. Skymark moved onto Xale in March 2026, as xale.in's story of the move tells it." Short form, after it or where space is tight: "Skymark's first CRM was built by our team (reported by our team), and it runs on Xale today." Retired, never again: "Skymark Education was the first team on what became the Xale platform", "that build became Xale", "became Xale", "grew into Xale", "evolved into Xale". Never contradict `https://www.xale.in/customers/skymark-education` ("On Xale since March 2026", "Moved from their previous CRM"). Skymark is "a large consultancy" or "a consultancy with six offices across Kerala", never "a large enterprise" with a number.
- The four products are each "a ready product on the Xale platform (reported by our team)", and each page says no customer runs it yet. They are ours, never "Xale for dentists".

**Links to xale.in.**
- Write every address on the www host: `https://www.xale.in/...`. The bare host redirects, so the lint fails it.
- Link only a page in xale.in's sitemap. The list is `scripts/data/xale-urls.txt` (184 URLs, read 12 Oct 2026), plus `/llms.txt`, `/llms-full.txt` and `/rss.xml`. No query string and no UTM tag.
- At most eight links to xale.in in a page's body. The Xale case study, the story's home, may carry 20. The footer's pair is not counted.
- One link for each target on a page. Link the xale.in page that answers the sentence (the AI page links `/ai-crm`, a WhatsApp line links `/whatsapp-crm`). Anchors are the brand or a plain description, never Xale's money keywords in bulk.
- `rel="noopener"` only, in a new tab: always followed, and it keeps the referrer, so xale.in sees marketlube.in as the source. Never nofollow, sponsored, ugc or noreferrer. In code, take the rel from `src/lib/xale-links.ts` (`outsideLinkProps`, `xaleRel`), never type it.
- The footer credit sits on every page with exactly two links: xale.in's home and `/platform`.
- Refresh `scripts/data/xale-urls.txt` every month from `https://www.xale.in/sitemap.xml`, and re-point any link whose page has left.

**Prices** (the founder, 13 Oct 2026: "Pricing keep to what xale says, also for enterprise custom deployement and enterprise pricing on request is also available.").
- One fee: the rows of `src/content/prices.ts`, unchanged, printed through `src/lib/price.ts`.
- A subscription has no row, no figure and no Offer. It is one of Xale's own plans, said in two approved sentences from `src/content/prices.ts`: `SUBSCRIPTION_LINE` ("As a subscription, it runs on one of Xale's own plans: priced per workspace, with every feature included and no per-user licence, as Xale's pricing page lists them.") and `ENTERPRISE_LINE` ("Enterprise custom deployment and enterprise pricing are available on request."). The page links "Xale's pricing page" to `https://www.xale.in/pricing`, once.
- Our per-user price of 12 Oct 2026 ("from ₹1,000 a user a month", 50 in AED, QAR or SAR) is withdrawn everywhere, with every sum and worked example built on it. No page prints a per-user price of ours.
- Xale's own plan figures are never printed here, nor a plan's seat or lead limits as numbers: they change, and xale.in/pricing is the one source.
- "Per workspace", "every feature included" and "no per-user licence" are xale.in's words for its plans (read 13 Oct 2026), so they are allowed and wanted.
- The four product pages keep "One fee as priced here, or as a subscription, quoted on request."
- No number of weeks for "a first working version" or "live" on Xale until the founder confirms one. "Live in weeks" is fine. A price row's own timeline in `prices.ts` stays as it is.

**Hosting, security and the track record** (the founder, 13 Oct 2026; the full wording, the long form and the table of measures are in CONTENT-AUTHORING §5a).
- **What may be printed, and its source.** Reported by our team (label it on its first use on a page): Xale is hosted on Amazon Web Services (AWS), our team runs it with the practices AWS recommends, and the aim is zero downtime. A fact about AWS itself: it looks after the data centres, the power, the network and the hardware, and builds each region from several separate data centres. In xale.in/platform's words, with "as xale.in describes it": the cluster of API processes, the separate worker server with retries, hourly off-site backups that are verified, the workspace kept to itself, more than 90 automated test suites, access by stage, branch and field enforced on the server, bcrypt password hashes, AES-256-GCM for app secrets, the admin log, downloadable snapshots.
- **The short form:** "It runs on the Xale platform, hosted on Amazon Web Services (AWS) (reported by our team). Your workspace is kept apart from every other, the database is backed up every hour to off-site storage, and Xale's team helps inside your workspace when you ask for onboarding or support, as xale.in describes it." Each page words it a little differently (the overlap lint), in the answer that already says who owns the data. No new FAQ question.
- **Never a guarantee:** "the aim is zero downtime" or "built to stay up", never "zero downtime" as a fact, "100% uptime", "never goes down" or any uptime percentage.
- **Never a region:** no city, region or zone for the Xale platform. "If your contract needs the hosting location in writing, ask and we get it from Xale."
- **Who at Xale can see data,** in xale.in's own words only: "Xale's own team operates the platform and its backups, and helps inside your workspace when you ask for onboarding or support." Never "nobody at Xale can read your data".
- **The track record,** once on a page that tells this story, with its label and date: "To date, no customer has reported an outage, and there has been no known breach of any workspace's data, as our team reports (October 2026)." Never "never been attacked", "no attacks", "unhackable", "100% secure", "bank-grade", "military-grade".
- **Switching,** in place of "enterprises loved switching": Skymark "Moved from their previous CRM", and "A live bridge kept the old system and Xale in step until the previous CRM was retired" (`https://www.xale.in/customers/skymark-education`, quoted exactly), with xale.in's "150+ user seats in our largest single workspace". Never "loved", never an unnamed "enterprises".
- **A measure, then what it stops.** Each security sentence names a measure xale.in documents and the attack or failure it stops (the table in CONTENT-AUTHORING §5a). No superlative without a mechanism.
- **Never claim for Xale,** because xale.in documents none of them: a web application firewall, encryption of the database at rest, a private network or VPC, multi-factor authentication, several zones or regions, automatic failover, a penetration test, a certification, an uptime percentage, a recovery time.

**Ownership.** No source-code promise for a system. Write: "Everything in it is customisable: fields, pipelines, roles, modules, automations and reports. Your data and your configuration are yours, exportable any time, in a workspace in your company's name." Ad accounts, domains, hosting, design files and websites stay in the client's name.

**The gate.** `scripts/lib/xale-lint.mjs` holds the checks, and `scripts/seo-lint.mjs` runs them on every build. Run the source half alone, with no build:

```bash
node scripts/lib/xale-lint.mjs             # the phrase gate, and every xale.in address in src
node scripts/lib/xale-lint.mjs --allowed   # also prints each line an allowance let through
```

The phrase gate reads the copy in `src/content`, `src/app`, `src/components` and `src/lib` and fails on: "from scratch" (allowed only as the third route, in a block that says whose route it is) · "off-the-shelf" · "own the source code", "the source code is yours", "the source code is handed over" · "custom CRM beats" · "evolved into Xale", "grew into Xale" · "two years on Xale" · and since 13 Oct 2026 "our price for a system we set up on Xale" · "became Xale" ("that build became Xale", "the first team on what became the Xale platform"). "Per workspace, never per user", "no per-user licence" and "charges per workspace" left the list that day: they are xale.in's words for its plans. More lines fail only where they are said of Xale ("Xale" within 120 characters, in the same sentence or in the same table): the retired figures "5 lakh+ leads" and "1,000+ users" · "the platform our team made" · "from the house of Marketlube" · "practise the SEO" · "practise the search work" · and, beside Xale or AWS, "zero downtime" (unless "aim" or "aims" stands within 40 characters before it) · an uptime percentage ("100% uptime") · "never goes down" · "nobody at Xale can" · "not even Xale's team" · "cannot open or decode" · "never been attacked" · "no attacks" · "unhackable" · "100% secure" · "bank-grade" · "military-grade" · "loved switching". Three price rules fail a price said of Xale or of a subscription: our withdrawn per-user price ("₹1,000 a user a month", "1,000 a user", "AED 50 a user") · "a user a month" in a sentence about Xale or a subscription · one of Xale's own plan prices beside its name. Another seller's per-user price passes (Zoho's, Odoo's), in the same sentence as Xale too. What to write instead is in CONTENT-AUTHORING §5a. A hyphen for a space, a plural or a few words in between do not get past it. A line that must stay (a post's keyword, a question H2, a phrase that is not about a build) is allowed by name in `PHRASE_ALLOW`, one line of one file, with its reason. Never loosen a pattern to pass a line. The link checks on built pages (`xale-url`, `xale-rel`, `xale-count`, `xale-footer`) need the build.

### 2.4 Geo and industry gates
- 700–1,000+ unique words, local buyers' questions, local price bands labelled as ranges, ≥3 local projects with a verified client location, 5–7 local FAQs, a local contact path. A real address only where we have one.
- Exception, by the founder's decision of 27 Oct 2026: the six Gulf country web pages (`/website-development-company-{dubai,saudi-arabia,qatar,kuwait,bahrain,oman}`, `src/content/gcc-web/`) are indexable without three local projects. Their gate is substance instead (`gccWebPageIndexable`: five dated official sources, a note per place, real work or a concept build to show), one page per country and never per city, honest that the team is in Calicut. Reversal: noindex a page, or 301 the UAE page to marketlube.ae once it is live.
- Industry pages: indexable at ≥2 real projects or one published case study at launch, ≥3 by day 90.
- **Concept projects never count toward any gate**, and the gate lives in code: a page below its gate is `noindex` and absent from every sitemap and from `llms.txt`.
- **Buyer pages** are indexable only with ≥2 published client case studies tagged with that buyer, ≥3 proof points in all (concepts, proposals and Xale's customers never count), a recorded intent check (Google's own first page showing that buyer's agency or guide pages, dated, in KEYWORDS §1.4a) and ≥700 words not on the hub or a sibling. Below the gate the entry stays out of production; the code gate (`src/lib/gates.ts`) is the safety net. Day 90: a third client case study for that buyer, or a 301 back to the hub; one logged 90-day extension if Search Console shows the page earning clicks for its own queries.
- Calicut = Kozhikode; Kochi = Cochin = Ernakulam.

### 2.5 "Best" queries and buying guides
- "Best" does not go in our own titles or H1s.
- Buying guides are a **pilot of two**. Every statement about a named agency is a public, sourced, dated fact; no subjective verdicts; a method box; disclosure in the first paragraph; alphabetical order; quarterly re-check. A competitor-mention check (accuracy and legal) happens before publishing.
- No confirmed Google action against such guides exists; the rule rests on Google's helpful-content guidance and on the reported drops for sites mass-publishing self-ranked lists.

### 2.6 Person pages
One page per named person (both co-founders), with `Person` and `ProfilePage` schema, a real photo when available, linkable credentials, talks and authored posts. The two pages never share an expertise phrase in their titles (both may say "Consultant" and "Kerala"; only one says "SEO Expert", only one "Digital Marketing"). A title carries an expertise only with linked proof, checked by the lint per title word: **"SEO Expert"** needs a linked case study with a verified "Seen on Google" row (`rankingProof`); **"AI Consultant"** needs links to xale.in/ai-crm, `/services/ai-automation` and at least two of the person's AI posts (`aiProof`), and never a claim that he built Xale or Xale AI; **"Marketing Consultant"**, with or without "Digital", needs at least three linked campaign case studies shown as Marketlube's work with their labels (`campaignProof`) and the bio approved (`bioApproved`). Until the proof holds, the page is a founder profile. Bio facts come from public first-party pages or the founder's recorded word; no years, campaigns or clients are named as a person's own without one.

---

## 3. On-page rules

| Element | Rule |
|---|---|
| Title | ≤60 characters including the suffix (keyword part ≤47, else absolute). This is a house proxy for display width, not a Google rule. Titles are measured by lint on the real strings, never by hand |
| H1 | One, server-rendered, containing the keyword **and the same place as the title** |
| Meta description | 140–160 characters: keyword, one proof point, a soft call to action |
| Answer capsule | 2–3 server-rendered sentences under the H1: who, what, where, since when |
| Headings | In order; H2s phrased as buyers' questions |
| Word count | Service 900–1,400 · city/market 700–1,000+ · industry 600+ · showcase 300+ (else noindex) · post 1,500–2,500 |
| FAQs | Real buyer questions, in the DOM. **`FAQPage` markup only for informational answers** (ranges, timelines, regulations), never for pitch |
| Internal links | First link to a money page within 150 words; service ↔ project both ways; ≤30% exact-match **internal** anchors |
| Images | `next/image` + Cloudinary; `alt` names client and deliverable. Stock photos are never captioned as client work |
| Video | Poster first, muted, no autoplay sound. **`VideoObject` only for full films a user can watch**, never for texture loops |
| OG image | Generated per page type — services, industries and market pages too, not only the home and posts |
| Dates | Real dates only. `updated` changes only with a described change. No invented precision (a year is valid) |
| Text, not images | Awards, stats, client lists and addresses are HTML text |
| Wording (education) | The institution goes after "for" ("marketing for training institutes"); no course-seeker words (course, certification, training on its own, placement, near me, fees, syllabus) in titles, H1s, meta descriptions or anchors; "consultancy" stays beside "study abroad"; where course seekers are likely, the first lines say who the page is for |
| H2s across education pages and posts | No two education pages or posts share more than two H2s once buyer nouns are stripped (seo-lint `h2-family`). A post that needs ground another owns gives one line and a link |

---

## 4. Content rules

- **Authors are real people.** Name and title at minimum; photo and LinkedIn follow. The byline belongs to the person who supplied the data and approved the post. Every post carries a provenance line: "Drafted with AI tools; researched, edited and approved by <author>". An editorial-policy page explains it.
- **Every post carries one first-party element** that needs no client consent. If it would not be cited, it is not published.
- **Numbers:** our own anonymised data or a cited public source; ranges labelled as ranges; client metrics only with written approval recorded in the consent register.
- **Cadence: the pace rule** (IT plan §2b.4; D61, revised 9 Oct 2026, push 25; Critic, SEO 1 and proof 4). It replaces "2 posts a month, firm" from the week of 19 Oct 2026, because indexing, not drafting, is now the limit (34 of 118 known URLs indexed on 4 Oct 2026): one weekly budget for every stream (IT, consultant, education, other posts, category pages): below 70% of known URLs indexed, new indexable URLs next week ≤ max(2, half of the URLs Google newly indexed this week); at 70% or more, ≤ max(4, the number newly indexed), read every Monday from Search Console's Pages report. IT goes first (D68); a post that doesn't fit moves a week. New money pages (service, city, market) wait for 80% indexed, the scorecard's line, except push 25's ERP page, app page and `/pricing` (D67, to the 1 Dec review). A freeze (no new URLs for two weeks, posts included) only on a falling trend: the indexed count down two weeks running, or "Crawled, currently not indexed" doubling in a month. Every stop rule is read outside a confirmed Google update. Keep a buffer of four fact-checked posts.
- **Refresh:** posts with a year in the title by 15 January · cost posts every 6 months · guides quarterly · "top 10" means by Search Console clicks in the trailing 90 days.
- **Consolidation:** a post with near-zero impressions after 9–12 months is merged, redirected or refreshed.
- **Languages:** English default; Malayalam phrasing where buyers search that way; Arabic only with a named native reviewer. No machine-translated pages.
- **Distribution is part of publishing:** a founder LinkedIn post and, where it fits, a YouTube companion.

---

## 5. Technical rules

### 5.1 Rendering and performance
Server Components by default; all copy in the initial HTML; the LCP is server-rendered hero text with a CSS-only entrance. Core Web Vitals "good" on key templates, read from Search Console field data. JavaScript budgets are measured per route type and ratcheted down. Smooth-scroll and scroll-animation libraries load only on routes that need them. Lighthouse is run manually on four URLs at launch; Lighthouse CI from month 2.

### 5.2 Indexing controls
- `robots.txt`: allow all including named AI crawlers; disallow `/api/` and `/admin` only.
- **Internal previews return 404 in production and carry noindex; they are never robots-disallowed** (a disallowed URL is never fetched, so its noindex is never seen).
- Every non-production deployment sends `X-Robots-Tag: noindex, nofollow`.
- `noindex` for pages below their gate, showcase pages under 300 words, tag pages and thank-you pages.
- **Concept projects do not ship to production.**
- **Concept builds** (founder, 27 Oct 2026; `src/content/concept-builds.ts`) are a different, labelled class: complete websites we built for fictional brands, published at `/projects/<slug>` with their live demos at `/projects/<slug>/live`. The write-ups are indexable and say "concept build" in the title, hero, alt text, share card and schema (CreativeWork, never a client, Review or rating); the demos are noindex on every host and carry the label bar on every page. They are never client work, never proof, never counted toward a gate, and carry no metrics, testimonials or results.
- One registry of indexable URLs feeds the sitemaps, `llms.txt` and the lint. The lint checks resolved robots metadata, not path prefixes.
- Sitemap `lastmod` comes from a real `updated` field or is omitted.
- **Site-wide lists show only pages that pass their gate** (footer, header menus, hubs and their ItemLists, home grids, market lists, post footers, credits), decided by the same gate functions (`src/lib/gates.ts`); a list that states the markets we serve keeps a held-out market as plain text, and a page returns to every list by itself the day it passes (SpiderWorks plan 24b-2, D53k).

### 5.3 Redirects and domains
Canonical host is the apex; `www` → apex, verified with `curl` at cutover. The homepage URL is written `https://marketlube.in/`, with the trailing slash, everywhere the site states it (canonical, og:url, sitemap, JSON-LD `url`, breadcrumbs, `llms.txt`), and every other path has none; one helper (`src/lib/page-url.ts`) spells it and the lint checks it. Reason (7 Oct 2026): Google chose the slash form as the homepage's canonical, and Search Console's URL Inspection of it said "No referring sitemaps detected" while the sitemap listed the bare origin. The fixed `@id`s (`https://marketlube.in/#organization`) are unchanged. Retired URLs redirect to their nearest equivalent. A `.in` domain carries an India signal with no override; geotargeting is a signal, not a wall. No country subdomains. hreflang only between the pairs listed in `SEO-KEYWORDS.md` §2, generated from one map, reciprocal and self-referencing.

### 5.4 Structured data
One `@graph` per page with fixed `@id`s: `/#organization` (name, legal name, real logo, founding date, founder, `sameAs`), `/#website`, `/#localbusiness` (`ProfessionalService`, Calicut only, with `hasMap`), `/#founder`. Page nodes reference them. **Forbidden:** ratings or reviews about ourselves, a `LocalBusiness` for a place we are not, invented dates, an invented author persona.

### 5.5 Two domains
One Organization node, identical on both sites (same `@id`, Calicut address). Each domain has its own `WebSite` node. On `.ae`: no `LocalBusiness` and no UAE address until a licensed private office exists; `Service.areaServed` AE; own contact route; own Search Console and Bing properties; one GA4 property with both hosts configured and a `site` dimension. Built from the same repository through a `SITE` config; `.ae`-only paths 404 on `.in`.

---

## 6. Local SEO and entity

### 6.1 Google Business Profile
Claim the existing listing; never create a second. Verify before editing; edit in one staged session; keep an evidence pack. Name exactly "Marketlube". One primary and at most four secondary categories. The owner is the founder's own Google account with two-factor authentication. Services have no link field. There is no Q&A feature. Every change is logged.

### 6.2 Reviews
Neutral asks only, to the client's own device. **Never request specific content, never solicit on the premises, never set staff quotas, never gate, never incentivise.** Replies are conversational. Targets are in the plan.

### 6.3 Citations
NAP citations and B2B directories are different lists. Most directory links are nofollow: they are citations and corroboration.

### 6.4 Multi-market policy
A real address only where we physically are. Dubai service pages live on `.ae`. On `.in` the Dubai hub owns the "for Indian brands" intent and states plainly that there is no Dubai office. Head terms are post-presence goals: a licence, a private office with door signage, a +971 4 line, a video-verified profile.

---

## 7. Off-page rules

**Allowed:** reviews · directory profiles · first-party data studies · expert quotes · editorial list inclusions · design galleries (Awwwards, CSSDA, SiteInspire, Lapa Ninja, Land-book, Behance) · awards with real juries · talks · regional press · YouTube · LinkedIn.

**Rules:** we never request exact-match anchors · footer credits use the brand anchor, are never contractual and accept nofollow · **if money changes hands for inclusion, the link is `rel="sponsored"` or we do not pay** · every paid placement goes in a ledger · forum answers disclose the affiliation · guest posts need a real author and an editorial host · memberships are paid only after confirming the institution publishes a linking page.

**Forbidden:** link networks, private blog networks, guest-post farms, link exchanges at scale, paid followed links.

---

## 8. AI search

Crawlable HTML; generated `llms.txt`; facts in the first 100 words; first-party data others must cite; third-party corroboration; Bing health and IndexNow (Bing, Copilot and ChatGPT only); monthly check of ten prompts; AI referrals tracked.

---

## 9. Measurement and rituals

- **Live at launch:** Search Console domain property (plus the old `www` property for 90 days), Bing, GA4 with lead events, Clarity, a verified sender, a lead register with source and market, a geo-located rank tracker.
- **A lead** is a submitted form, a WhatsApp conversation or a call — not a click.
- **Weekly:** Search Console, reviews, 404s from Search Console.
- **Monthly:** the audit scorecard, a crawl, the links sheet, the competitor watch.
- **Quarterly:** the nine-lens audit; re-check the sources behind every external fact.

---

## 10. Change management

Before changing a live page: check its clicks and links, keep the URL or redirect, keep the primary keyword, re-validate schema, log the change. **Cutover:** access inventory, TTL lowered a day before, both hosts attached, old project kept deployable for 14 days, a named person on call. Every plan change is logged with its reason.

---

## 11. Competitor watchlist

| Competitor | Adopt | Avoid |
|---|---|---|
| Quadcubes | few strong Kerala pages; case-study posts; award entries | page bloat; title/H1 mismatch; indexed test pages; cannibalisation |
| Haris&Co | a real UAE address; numbered proof | zero schema; brand-only H1; image-only awards; inflated claims |
| SpiderWorks | per-city coverage backed by 20 years | generic sprawl |
| WebCastle | separate `.ae` with a Dubai office | — |
| Mentegoz | exact-match slugs | unverifiable claims |
| Do Studio | design polish; Calicut service pages | blog cannibalising services |
| Influocial | — | doorway sub-services; dead blog; self-rating |
| Bluepin · Dinero | Dinero's numbered case studies | geo doorway matrices; hundreds of thin posts |

Counter-move rule: when an incumbent ships a page matching one of ours, respond within 30 days with a named case study and local links — not more copy.

---

## 12. Things we will never do

Doorway pages · place-name lists without proof · fake, incentivised or content-coached reviews · on-premises review asks · placeholder content on a live page · self-ratings in schema · fake addresses · invented metrics, quotes, openings or personas · self-ranked "#1" lists · AI-spun filler · paid followed links · hidden text · content mounted on scroll · keyword-stuffed profile names · renaming ranking URLs without a redirect · indexable previews · country subdomains · calling Marketlube a studio · a comparison that puts Xale on the losing side · a source-code promise for a system we build on Xale · Xale's own plan prices on our pages · a platform claim of ours without "reported by our team" (§2.3a).

---

## 13. Infrastructure and content model

| Decision | Choice | Conditions |
|---|---|---|
| Host | Vercel Hobby in production — **accepted terms violation (founder, 29 Sep 2026)**. Review link on the same project, noindexed by host | Hobby is non-commercial and pauses instead of billing (503 DEPLOYMENT_PAUSED, never lifts by itself). Mitigations: uptime alerts on the founder's phone and a 24-hour Pro upgrade runbook (CUTOVER-RUNBOOK.md §8). Upgrade to Pro (≈$20/month) on the first pause, fair-use email, or 80% of any Hobby allotment |
| Architecture | Frontend-only Next.js; one serverless contact route | Leads are logged with source and market |
| CMS | None; content as code | A git-based CMS only if a non-developer must publish unaided |
| Media | Cloudinary | Usage alerts at 50% and 80%; a pre-approved fallback before traffic grows |
| Second domain | Second Vercel project from the same repository | `SITE` config |
| Enforcement | The build command runs the post validator and the SEO lint | A bad build fails to deploy |

---

## 14. The audit

The strategy is scored monthly and audited quarterly by nine lenses with adversarial verification. Protocol, thresholds and triggers: `SEO-AUDIT-REPORT.md` §8. Any hard-check failure blocks new page launches until fixed.
