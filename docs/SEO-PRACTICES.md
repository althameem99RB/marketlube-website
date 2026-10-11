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

### 2.4 Geo and industry gates
- 700–1,000+ unique words, local buyers' questions, local price bands labelled as ranges, ≥3 local projects with a verified client location, 5–7 local FAQs, a local contact path. A real address only where we have one.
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

Doorway pages · place-name lists without proof · fake, incentivised or content-coached reviews · on-premises review asks · placeholder content on a live page · self-ratings in schema · fake addresses · invented metrics, quotes, openings or personas · self-ranked "#1" lists · AI-spun filler · paid followed links · hidden text · content mounted on scroll · keyword-stuffed profile names · renaming ranking URLs without a redirect · indexable previews · country subdomains · calling Marketlube a studio.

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
