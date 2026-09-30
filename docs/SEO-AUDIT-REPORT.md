# SEO audit report — the auditing body's verdict (29 Sep 2026)

**Audited:** `SEO-EXECUTION-PLAN.md`, `SEO-PRACTICES.md`, `SEO-KEYWORDS.md`, `SEO-BLOG-PLAN.md`, the keyword CSV, and the code on `redesign/midnight`.
**By:** nine independent auditors (Google policy · technical/code · local & GBP · content & E-E-A-T · keyword architecture · UAE/international · off-page & PR · operating realism · competitor red-team), then adversarial refuters, then a chair.
**Raw findings:** `docs/research/seo-audit-2026-09-28.json` (130 findings: 14 critical, 85 major, 31 minor).

## 1. Verdict

| Question | Answer |
|---|---|
| Is the strategy right? | **Yes — all nine lenses returned "sound with changes".** Calicut-first, one intent per URL, honest entity, gated geo pages, `.ae` as the UAE door, subdomains rejected: none of this was overturned. |
| What was wrong? | The *rules were written but not enforced* (by the checklists or the code), the docs had drifted from the repo (24 posts, 14 services, a case-studies hub), several facts were stale or wrong, and the 90-day plan asked too much of one founder. |
| Go / no-go | **GO to start execution now.** **NO-GO for DNS cutover** until the ten launch-blockers in §2 are closed. |

**How much of this was cross-examined:** 14 findings were challenged by three skeptics each (8 survived, usually with a smaller fix than the auditor proposed; 6 were rejected or downgraded). The remaining refuters were lost to two session-limit cut-offs, so the chair verified every code-checkable finding directly against the repository (marked ✔ below) and treated the rest conservatively: promoted to "must" only when backed by a primary source or a concrete code path.

## 2. Launch-blockers (must close before marketlube.in points at the new site)

| # | Blocker | Evidence | Owner |
|---|---|---|---|
| L1 | **Placeholder purge.** All 8 testimonials are `placeholder: true` and render on the homepage; `/careers` renders 4 openings marked PLACEHOLDER in source; 35 concept projects render on industry, market and work pages | ✔ `src/content/testimonials.ts`, `IndustriesProof.tsx`, `company.ts`, `careers/page.tsx`, `industry-meta.ts` | Build session: hide the quote block until consented quotes exist; remove or replace openings; exclude `real:false` projects from production (keep on previews); CI lint that fails when placeholder content reaches an indexable route |
| L2 | **Real authors.** The code can only emit "Marketlube Strategy Team" (an invented persona); the enum is locked in two files | ✔ `site.ts`, `lib/blog.ts`, `scripts/validate-posts.mjs`, `lib/seo.ts` | Build session: `authors` registry (althameem-ali, fidal-p), widen both enums, `BlogPosting.author` → `Person`, build `/people/althameem-ali`. Ship name + title even if photos are late |
| L3 | **Entity graph.** `logo.png` referenced in JSON-LD does not exist; `ProfessionalService`/`WebSite` have no `@id`; geo is ~60 m off the real Maps pin; locality differs from Maps | ✔ `public/` has no logo.png; Maps place resolves to "Marketlube", pin 11.2478273, 75.8341349, `/g/11vzs1jlmz` | Build session: real ≥112 px logo; one `@graph` with fixed `@id`s; NAP from the claimed listing (locality expected "Kozhikode"; "Calicut" stays in prose) |
| L4 | **Indexing controls.** `/dev/` is robots-disallowed *and* relies on noindex (unreachable); `/dev/wall` has no production guard | ✔ `robots.ts`, `src/app/dev/wall/page.tsx` | Build session: `dev/layout.tsx` → `notFound()` in production; drop `/dev/` from robots; `X-Robots-Tag: noindex` on every non-production deployment |
| L5 | **Measurement live at launch.** No GA4, Clarity, consent or lead log in the code; the rank tracker was deferred to day 60 | ✔ `layout.tsx` | Build session + founder: GSC domain property (keep the `www` URL-prefix property 90 days), Bing, GA4 events, Clarity, consent banner, Resend verified with one real test lead, lead log with source/UTM. Rank tracker in launch week |
| L6 | **Hosting.** Vercel Hobby is non-commercial; enforcement is a paused deployment that does not resume by itself | Vercel fair-use policy; FOUNDER-CHECKLIST G6 already says "upgrades to Pro" | Founder: Pro (≈$20/month) **at DNS cutover**; Hobby is fine for the noindexed review link. *Re-opened decision — see §6* |
| L7 | **Google Business Profile.** A place named plain "Marketlube" already exists; the keyword-stuffed name was magicpin's, not necessarily Google's | ✔ Maps redirect | Founder: claim that listing, door plate + documents, video-verify, *then* edit in one staged session. Start this week — it runs in parallel with the build |
| L8 | **Keyword owners for everything that ships.** Four services, the case-studies hub and `/ai-videos` had no owner in the map; the software pillar existed twice | ✔ `services.ts` (14 slugs) | Done in `SEO-KEYWORDS.md` v3; build session renames `portal-development` → `custom-software-development` before launch (never public, so no redirect) |
| L9 | **Proof gates in code, not prose.** Industry pages index with 0 real projects; only 1 of 22 real projects carries a Calicut location | ✔ `isIndexable()`, `real.ts` locations | Founder: confirm client cities (15 minutes). Build session: gate = real projects only; pages below the gate stay `noindex` |
| L10 | **Cutover runbook.** Five logins nobody has inventoried, no rollback, canonical host flips from `www` to apex | FOUNDER-CHECKLIST G6 | Founder + build session: access inventory, TTL lowered 24 h before, old project kept deployable 14 days, `curl` checks for `www`→apex 308 |

## 3. Should (first 30 days) and could

**Should:** sitemap `lastmod` from a real `updated` field (omit when unknown) · OG images for services, industries and market pages · reviews re-based (§4) · off-page facts corrected (§4) · buying guides piloted, not rolled out (two only) · blog plan rebuilt on the 24 live posts · first-party data track · Dubai hub as the single owner of the "for Indian brands" intent · `.ae` gated on proof rather than a date · second-domain build design (`SITE` env) before any `.ae` copy is written · owners, hours and a budget table · monthly competitor watch.

**Could:** IndexNow submitter · `VideoObject` only for real films · grid-based map-pack tracking · expert-quote channel (Featured, Qwoted) · Malayalam press list · awards calendar · trademark filing · Arabic roadmap.

## 4. Facts corrected by the audit

| Was | Is |
|---|---|
| Reviews: 10 in 30 days, 30 in 6 months, 50 in 12 | **8 by day 90, 18–20 by day 180, 30 by month 12**; KPI "≥2 new reviews every month". The all-time client base is 23 brands — 50 reviews would look solicited |
| "Ask for specifics (service, city)"; QR at reception | **Neutral ask only, sent to the client's own device.** Google's policy prohibits influencing review content and on-premises solicitation |
| GBP: seed Q&A; one Services entry linking each page; 6 secondary categories | **Q&A no longer exists** (removed Dec 2025); **Services have no URL field**; **4 secondaries**: Website designer, Advertising agency, Video production service, Branding agency |
| Dubai GBP on a "staffed desk", AED 21–30k | A flexi or dedicated desk cannot carry door signage → **private office with signage**; flexi bundle ≈ AED 18–23k, realistic GBP-eligible set-up ≈ **AED 35–55k + a person** |
| Clutch reviews from Gulf clients = "Dubai proxy" | Clutch's UAE lists are populated by **declared office locations**; Gulf reviews help conversion, not list placement |
| Semrush Agency Partners "free"; Godly gallery; Awwwards ~$45 | Semrush is **paid**; Godly **no longer exists**; Awwwards **$65**, CSSDA **$50** |
| Pepper / Foxglove "enter them" | **Pepper 2026 closes 30 Sep 2026, 5 pm** (work released Apr 2025–Mar 2026 only; the new site is not eligible). Foxglove 2026 is closed. Plan 2027 entries |
| Referring domains 15 / 30 / 60 / 100+ | Split: **profiles & citations** 15 / 25 / 30 / 35 and **editorial followed domains** 3 / 8 / 15 / 25–30 |
| Footer credits "no nofollow games", ranked #1 | Brand anchor only, never contractual, client chooses `rel`; low weight |
| Off-page anchors "≤30% exact-match" | That rule is for **internal** links. Externally we never request exact-match anchors |
| "Zero `.in` on Dubai page 1", "Haris&Co absent" | **Unverifiable** with our tooling (US index). Re-check from a Dubai-located tracker before spending on `.ae` |
| "Calicut SERPs are open" | **Unverified from Kozhikode.** SpiderWorks has 21 Kozhikode service pages, Do Studio and Mentegoz have city pages. A Kozhikode-located check is a gate before the Calicut pages are prioritised |
| 18 posts, 11 services | **24 posts, 14 services**, plus `/case-studies` and `/ai-videos` |
| "Studio" wording in the SEO docs | Removed: Marketlube is a growth partner; the HiLITE location is the **office** |

## 5. Findings rejected or downgraded (and why)

- **"Remove the buying guides"** (3 skeptics: 2 refuted). Kept as a **two-guide pilot** (web design Kerala; digital marketing Calicut) with a method box and verifiable facts only; the rest wait for the pilot's 90-day data.
- **"The singular/plural rule manufactures cannibalisation"** (2 refuted). Rule kept as an on-page split; ownership of singular queries stays with money pages.
- **"A Calicut listicle cannibalises the homepage"** (3 refuted). The list intent has its own SERP shape.
- **"Strip Calicut from pillar titles"** — overturned by the skeptics: two-place titles stay for pillars without a city page; the fix is wording in the rulebook and place-bearing H1 kickers.
- **"Narrow the person page / change its title"** (2 refuted). Kept; it becomes a Phase-0 build item and carries Clarix, Xale and ReelsBuddy as proof.
- **"Expand hreflang to every GCC country"** — rejected as inert-to-harmful.
- **Author entity and plan-drift findings** were real but downgraded from critical to "fix inside Phase 0".

## 6. Decisions re-opened for the founder (facts and money only)

1. **Vercel Pro at DNS cutover (~$20/month).** Four lenses flagged Hobby as a terms violation with an outage as the penalty, and your own go-live checklist (G6) already assumes Pro. Recommendation: Pro on cutover day; Hobby for the review link.
2. **Pricing transparency (new D11).** Publishing prices is a business decision. Default if unanswered by launch +14 days: "projects typically land in band X" without a rate card.
3. **Company stats.** "₹12Cr+ client revenue driven" and "96% client retention" are relabelled versions of the old site's numbers. Either evidence them or revert to countable labels ("22 published projects", "since 2022").
4. **Ranking proof.** Screenshots for the Clarix, Xale and ReelsBuddy rankings — these are the SEO proof behind the person page and the SEO pillar.
5. **Pepper Awards 2026.** Only if a client-approved piece released Apr 2025–Mar 2026 can be entered before 30 Sep, 5 pm. Otherwise skip to 2027.

## 7. Leaner 90-day critical path

| When | SEO-critical work only |
|---|---|
| **Before cutover** | L1–L10. Two Calicut pages (web design, branding) once client cities are confirmed. Retitles. Person page. Case studies indexable (Zajel stays noindex until finalised) |
| **Launch week** | Pro, DNS, sitemaps to GSC + Bing, 15 key URLs requested, rank tracker on 44 Kerala queries, Kozhikode-located SERP check, GBP verified and edited |
| **Days 1–30** | Review drip at 2–3 asks per week · 6 directories that rank or fix wrong data (TechBehemoths, Clutch, GoodFirms, Justdial, Bing Places, Apple) · LinkedIn/Facebook corrections · 2 posts + upgrades to zero-dependency posts |
| **Days 31–60** | 2–3 posts · first case-study numbers · `/seo-company-calicut` and `/software-development-company-calicut` if their gates pass · first-party data study started · **day-60 re-base of every KPI from real tracker data** · `.ae` go/no-go |
| **Days 61–90** | `.ae` v0 (3–5 honest pages) only if the proof gate passed · two buying-guide pilots · galleries once ≥8 real project pages are indexable and field CWV is green |

Cut from the first 90 days: Pinterest/Vimeo/Dribbble, guest posts, podcasts, wave-2 pages, Qatar/Riyadh work, a `.qa` domain, Lighthouse CI as a blocking gate (run it manually and record the numbers).

## 8. The ongoing audit protocol

**Monthly scorecard** (first Monday, 45 minutes, owner: whoever holds SEO):

| Lens | Inputs | Green | Red — triggers a plan change |
|---|---|---|---|
| Indexing | GSC pages report | ≥95% of indexable URLs indexed; 0 unexpected noindex | <80% or any placeholder/concept URL indexed |
| Rankings | Geo tracker (Calicut grid, Kerala, Dubai) | P1 queries improving month on month | 2 consecutive months flat or down on P1 |
| Local | GBP performance, reviews | ≥2 new reviews; calls/clicks rising | 0 reviews in a month; profile edits rejected or suspended |
| Leads | GA4 + lead log by source and market | organic leads rising | 2 months flat while clicks rise (conversion problem) |
| Content | posts shipped, first-party element in each | ≥2 posts with a first-party element | posts shipped without it, or none shipped |
| Authority | links sheet (editorial vs profiles) | ≥1 editorial followed domain | 0 in a quarter |
| Technical | CWV (GSC), crawl | CWV green; 0 broken links; titles unique | any CWV red on a money page |
| Competitors | sitemap diffs, their new reviews and awards | — | a competitor ships a matching Calicut page → respond within 30 days |
| Honesty | consent register, placeholder lint | clean | any unconsented name, number or quote live |

**Quarterly full audit:** re-run the nine-lens workflow (script saved with this session; raw output to `docs/research/seo-audit-<date>.json`) against the docs *and* the live site, adversarial verification on every critical/major finding, chair change list applied within 14 days, this report re-issued.

**Immediate audit triggers:** a manual action · organic clicks down >30% for two weeks · GBP suspension · a confirmed Google core or spam update · launching `.ae` · adding a new page type · any client complaint about a published claim.

**Change control:** every plan change is logged with date, reason and the finding that caused it (changelog at the end of `SEO-EXECUTION-PLAN.md`).
