# SEO v2: where we are and what's next

**As of:** 30 Sep 2026, 10:50 IST · **Owner:** the founder (decisions, facts, access) with Claude build sessions (code, content, checks)
**What this is:** the one place to see how far the SEO work has come, everything still pending, and the course of action from here to marketlube.in and the first year after it. The detail lives in the specialist docs listed at the end; this file points to them and is updated at every milestone.

---

## 1. Where we are, in one table

| Stage | Status | Evidence |
|---|---|---|
| Strategy and keyword plan (7 SEO docs, audited v2) | ✅ done 28–29 Sep | `SEO-EXECUTION-PLAN.md`, `SEO-KEYWORDS.md`, `SEO-PRACTICES.md`, `SEO-AUDIT-REPORT.md`, `SEO-BLOG-PLAN.md`, `SEO-BUILD-BRIEF.md`, `SEO-STRATEGY.md` |
| Phase A: the redesigned site | ✅ done, live on the review link 29–30 Sep | https://marketlube-redesign.vercel.app (noindex) |
| Phase B: the SEO build (brief A1–A14, B1–B8) | ✅ code done 30 Sep 02:45; gates pass in live and review mode | `SEO-BUILD-STATUS.md` §2 and §8 |
| Copy clean-up: no em dashes, units written out | ✅ live 30 Sep 09:05; the build now fails on a new em dash | `scripts/check-dashes.mjs`, rendered check in `scripts/seo-lint.mjs` |
| New proof pages (VONA, Bosq, Evergreen, Skymark, Clarix 360, ZAJEL, Luxart, Yesjay, Hiline, Big Deals) | 🔄 building; preview link ~14:45, fully checked push ~20:00 | `FOUNDER-CHECKLIST.md` H4–H13, H18 |
| Contact page redesign (keeps the SEO rules) | ✅ live on the review link 30 Sep ~10:48 | `FOUNDER-CHECKLIST.md` H6 |
| Work sliders, home rotation, navbar preview slider, closing CTA card | 🔄 building, ~15:00 | `FOUNDER-CHECKLIST.md` H14–H16 |
| **Cutover: marketlube.in points at the new site** | ⏳ **blocked on founder items** (section 4A) | `CUTOVER-RUNBOOK.md` |
| Post-launch programme (reviews, GBP, content waves, links, UAE track) | ⏳ starts on cutover day | section 5 |

Nothing ranks yet: the review link is deliberately hidden from Google. Rankings start after the cutover.

---

## 2. What is done

**Indexing and safety**
- One live/review switch (`IS_LIVE` in `src/lib/env.ts`): concepts, placeholder quotes, placeholder job openings and concept stores never reach marketlube.in; the review copy still shows them.
- Noindex header on every non-live host, including the `*.vercel.app` alias after cutover; `/dev` is a 404 in production; robots blocks only `/api/` and `/admin`.
- Proof gates in code: an industry needs 2 real projects or 1 case study, a city needs 3 verified local projects, app development needs 2 shipped apps. Gated pages are noindex and left out of sitemaps and `llms.txt`.
- `www` → apex and old-URL redirects are in code (applied on cutover day).

**Entity and trust**
- One site-wide `@graph`: Organization, LocalBusiness (Calicut office), WebSite, founders as Person, fixed `@id`s, logo, map, founding date.
- Master NAP: Marketlube, HiLITE Business Park, Kozhikode 673014, with geo coordinates, used everywhere.
- Real authors: Althameem Ali (21 posts) and Fidal P (3 posts), both "Co-founder, Marketlube", each with a person page; the "team" persona is gone; an editorial policy page explains how posts are made.
- Public email is `hello@marketlube.in` everywhere on the site.
- Company stats show countable facts (24 published projects, 23 brands, since 2022, 14 services); ₹12Cr+ and 96% are hidden until evidenced.

**Pages and keywords**
- Every pillar and industry title is verbatim from `SEO-KEYWORDS.md`; each page has one H1 carrying its keyword and place; descriptions are 140–160 characters.
- The software pillar is `/services/custom-software-development` (the old slug 308-redirects).
- Dubai hub reframed for Indian brands going to Dubai (no fake Dubai office).
- Case studies with checked or clearly reported ranking claims: Xale, Clarix, ReelsBuddy, DiYES, TasHeel, Willmount, plus six brand studies.

**Measurement (wired, switched off until the IDs arrive)**
- GA4 and Clarity after consent, consent banner, lead attribution (UTM, click IDs, landing page), a lead id on every enquiry, a lead register webhook, and a contact form that never fakes "sent" (it offers WhatsApp and email when mail can't go).

**Quality gates in every build**
- `npm run build` runs: post validator → dash check → Next build → SEO lint (titles, descriptions, H1s, canonicals, sitemaps, noindex rules, one `@graph`, no dangling `@id`, no placeholders on live pages, no em dashes in the rendered HTML).
- JavaScript budget per route type measured; Lighthouse mobile median 90+ on key templates.

**Content**
- 24 blog posts live on the review copy, real dates (29 Sep 2026), real bylines, first-party angle rules in `SEO-BLOG-PLAN.md`.
- `llms.txt`, AI crawlers allowed, answer capsules and informational FAQ markup.

---

## 3. In progress today (30 Sep)

| Work | SEO requirements it carries |
|---|---|
| **VONA School of Design** case study (45-day Meta sprint, 50+ admissions, leads in Xale) | Brand slug `/case-studies/vona-school-of-design`, title and H1 carry "VONA School of Design", "VONA SoD" as an alternate name, EducationalOrganization node, SEO-KEYWORDS row. Goal: page 1 for VONA's brand searches once live (their own site and socials will hold the top spots) |
| **Skymark Education** case study (60+ creatives a month, ₹15 lakh+ on Meta, custom CRM then 2 years on Xale) | Brand slug, SEO-KEYWORDS row, links with Xale and the Skymark website project |
| **Bosq** case study (3D chair render films) + re-credit of every Bosq film | Brand slug; 3D renders never labelled as AI video |
| **Evergreen** project update (videos, marketing, social, ads, Google Workspace) | Becomes proof on the IT support, video, social and ads pages |
| **Clarix** rebuilt as the 360-degree story | Keeps its checked ranking claims and dates |
| **ZAJEL** real scope (Dubai customs portal, app, new website, AI videos) | Stays **noindex and unlinked** on marketlube.in until ZAJEL's permission (pending #25) |
| **Luxart Builders** (website, marketing, videos, ads, Instagram) and **Yesjay** (website only) | Brand slugs; Luxart is the first case study for Construction & Interiors |
| **Hiline Developers** (first website, marketing, 2M+ organic Instagram views, villa sales) | Real-estate proof; the current Hiline site is never claimed |
| **Big Deals Realtors** (location-shoot videos, ads, performance marketing) | Real-estate proof; developers named honestly, never as our clients |
| **Work sliders, home rotation, navbar preview slider, closing CTA asking tile** | No LCP or layout-shift change; only real work on the live site; the navbar keeps its measured speed |
| **/contact** redesign | Keeps title "Contact Marketlube: Calicut & the Gulf", one H1 with the same place, ContactPage schema, the lead pipeline |

Each lands with a SEO-KEYWORDS row, sitemap entry, `llms.txt` line, OG card and a live-mode lint pass.

---

## 4. What is pending

### 4A. Blocks the cutover (founder)
Numbers match `PENDING-FROM-FOUNDER.md`.

| # | Item | Why it blocks |
|---|---|---|
| 1 | Resend API key, the lead inbox (`CONTACT_TO_EMAIL`), a sender on marketlube.in (`CONTACT_FROM_EMAIL`) | Leads must arrive by email from day one |
| 30 | Lead register URL (`LEAD_WEBHOOK_URL`, e.g. a Google Sheet) | Hobby keeps server logs for 1 hour; the register is the durable record |
| 2 | GA4 measurement ID and Clarity project ID (set GA4 retention to 14 months, #33) | No launch without measurement |
| new | One real test lead received and logged | Proves the pipeline end to end |
| 32 | Search Console (which Google account owns the existing verification record) and Bing Webmaster access | Sitemaps and indexing requests on launch day |
| 3 | Move `marketlube.in` and `www` to the `marketlube-redesign` Vercel project | Only the founder's account can do it |
| 29 | Uptime monitor on the founder's phone | The condition for staying on Vercel Hobby |
| 27, 28 | Access inventory and the on-call person (default: Althameem, backup Fidal) | Runbook §2 |
| 31 | Confirm `hello@marketlube.in` receives and is read | It is on every page |
| runbook | Lower the DNS TTL 24 hours before | Runbook §4 |

### 4B. Unlocks more pages and stronger proof (founder, does not block DNS)

| # | Item | Unlocks |
|---|---|---|
| 5, 23 | Client city for every Kerala project; project years | The two Calicut pages (`/web-design-company-calicut`, `/branding-agency-calicut`); real years on project pages |
| 6 | Dated ranking screenshots (Clarix, Xale, ReelsBuddy) | "SEO Expert in Kerala" title on Althameem's page; "reported" claims become "checked" |
| 4 | Claim and verify the Google Business Profile | Map pack, reviews programme |
| 7, 20 | Author photos; confirm LinkedIn URLs | Stronger author entities |
| 8 | Consented testimonials | The quote block on the live home page |
| 9 | Evidence for ₹12Cr+ and 96% | The original headline stats |
| 10, 36 | Real job openings; real careers benefits | Openings on `/careers` |
| 11 | Price bands | Cost posts B6–B9 and "from" prices on GBP |
| 12 | Work for healthcare, jewellery, beauty & wellness, fashion & textiles | Those industry pages go indexable |
| 25 | ZAJEL's written permission | The ZAJEL case study goes live and indexable (UAE proof) |
| 19, 21 | Registered legal name; the Maps listing's street format | Exact `legalName`; NAP matches GBP character for character |
| 24 | Public YouTube IDs of films | VideoObject markup and video rich results |
| 26 | Approve the blog byline split | Keeps authorship honest |
| 34 | Keep, noindex or delete the old client subdomains on marketlube.in | Clean domain before launch |
| 22 | A native Arabic reviewer | Any Arabic content |

### 4C. Defaults already applied (reversible, no action needed unless the founder wants a change)
Hosting stays on Vercel Hobby (accepted risk, uptime alerts, 24-hour Pro runbook) · Pepper Awards skipped for 2026 · testimonials hidden · no openings listed · countable stats · Calicut pages not built · analytics inert until IDs · contact form fallback to WhatsApp/email · ZAJEL noindex. Full log: `SEO-BUILD-STATUS.md` §3.

### 4D. Code-side follow-ups
- After today's case studies land: re-run the live-mode build and lint, and add their brand queries to the rank tracker at launch.
- On cutover day: remove `NOINDEX` from Production, run the checks in `CUTOVER-RUNBOOK.md` §6, and switch `deploy-review.sh --prod` to need `CONFIRM_LIVE=1` for every live deploy (already in place).
- Month 2: Lighthouse CI; ratchet the JavaScript budgets down.

---

## 5. Course of action

### Step 1. Before the cutover (founder, about 2 hours in total)
1. Send the Resend key, lead inbox and sender, the GA4 and Clarity IDs, and a lead-register URL; submit one test lead on the review link.
2. Install the uptime monitor; fill in the access inventory (runbook §2); confirm the on-call person.
3. Move the domain to the Vercel project (keep DNS where it is until the chosen morning); lower the TTL 24 hours before.
4. Start claiming the Google Business Profile in parallel (it does not block DNS).
5. In 15-minute blocks, whenever there is time: client cities, ranking screenshots, legal name and Maps street format, byline approval, project years, public film IDs.

### Step 2. Cutover day (about 45 minutes, `CUTOVER-RUNBOOK.md` §4–§6)
Final gates on a clean live build → point DNS → remove `NOINDEX` → `www` → apex and redirect checks → sitemaps to Search Console and Bing → request indexing for 15 key URLs → rank tracker live → announce on LinkedIn and Instagram. Rollback plan in runbook §11.

### Step 3. Launch week to day 30
- Google Business Profile: claim, video-verify, one staged edit session, then 7–10 days to settle; primary category "Marketing agency".
- Reviews: start asking at every project close (WhatsApp to the client, Google + Justdial + Clutch links, never suggested wording). Target 8 by day 90.
- Citations: one master NAP everywhere (Bing Places, Apple Business Connect, Justdial, magicpin, Facebook, Instagram, LinkedIn, WhatsApp Business); replace the old Gmail on every profile (runbook §12).
- Content: 2 posts (B1 Next.js vs WordPress, B2 our own relaunch SEO log) and upgrades to the zero-dependency posts.
- Register `marketlube.ae` (holding page, noindex); send the UAE tax and media-law questions.
- Bing Webmaster Tools + IndexNow; one-month backlink gap pull.

### Step 4. Days 31–60
2–3 posts (B3 freelancer vs agency, the two pilot buying guides B4/B5 when ready) · first client-approved case-study numbers · Calicut pages if the city proof exists · start the first first-party data study · **day-60 re-base of every KPI** from tracker data · `.ae` go/no-go on proof (≥3 permissioned GCC projects with verified years, ≥1 hostable UAE film).

### Step 5. Days 61–90
`.ae` v0 (3–5 pages) if it passed · design gallery submissions (Awwwards, CSSDA) once ≥8 real project pages are indexable · first quarterly nine-lens audit (`SEO-AUDIT-REPORT.md` §8).

### Step 6. Months 4–6
First data study live and pitched (Dhanam, Mathrubhumi and Manorama business desks, KSUM, TiE Kerala) · wave-2 posts · industries lifted out of noindex as work arrives · regional press · day-180 UAE gate.

### Step 7. Months 7–12
UAE presence only if the day-180 gate passes (licence, office with signage, +971 line, verified GBP) · Malappuram and Kochi pages only with proof · Pepper and Foxglove 2027 entries · second data study.

---

## 6. Content plan (summary of `SEO-BLOG-PLAN.md`)

- **Live:** 24 posts. Cadence after launch: 2 firm posts a month, each with a first-party element.
- **Wave 1 (launch → day 90):** B1 Next.js vs WordPress · B2 our relaunch SEO log · B3 freelancer vs agency vs in-house · B4 web design companies in Kerala (pilot guide) · B5 digital marketing agencies in Calicut (pilot guide) · B6–B9 cost posts for video, SEO, social and logo design (need price bands) · B10 Google Ads cost (needs anonymised account data) · B11 custom software cost (needs build budgets) · B12 marketing Kerala property to Gulf NRIs (needs builder detail).
- **Wave 2 (months 4–6):** boost vs Ads Manager, a month of Instagram, corporate video ideas, ad film process, CRM cost, website redesign cost, packaging design cost and more.
- **Cluster rule:** every P1 pillar gets ≥4 supporting posts by month 6.
- **Link-earning assets:** first-party data studies (Kerala business website index, Calicut Business Profile audit, price survey, our own relaunch log).
- **Case studies:** target six with client-approved numbers; VONA, Skymark, Bosq and the Clarix rebuild land today.

---

## 7. KPIs (from `SEO-EXECUTION-PLAN.md` §10; ranking targets re-based at day 60)

| Metric | 30 d | 90 d | 180 d | 365 d |
|---|---|---|---|---|
| Indexed share of submitted URLs | ≥80% | ≥95% | ≥95% | ≥95% |
| Placeholder or concept URLs indexed | 0 | 0 | 0 | 0 |
| Google reviews | asks started | 8 | 18–20 | 30 |
| Brand query "marketlube" | #1 | sitelinks | knowledge panel | |
| Calicut P1 queries in top 10 | | 1–3 | 3–6 | 6+ |
| Kerala queries in top 10 | | 0–1 | 2–4 | 6–10 |
| Profiles and citations live | 15 | 25 | 30 | 35 |
| Editorial followed referring domains | 3 | 8 | 15 | 25–30 |
| Organic leads a month | baseline | 3–8 | 10–20 | 25–40 |

**Rituals:** weekly 30 minutes (Search Console, reviews, 404s) · weekly founder input hour · monthly audit scorecard and competitor watch · quarterly nine-lens audit · monthly check of ten core AI prompts.

---

## 8. Rules we don't break

No doorway pages or place lists without local proof · no fake, incentivised or coached reviews · no placeholder content on a live page · no fake Dubai address · no invented metrics, testimonials or logos · no self-ranked "#1" lists · no paid followed links · the hero text is never hidden behind animation · no em dashes in copy · "growth partner", never "studio" · one intent, one URL.

---

## 9. Where things live

| Doc | Use it for |
|---|---|
| `SEO-EXECUTION-PLAN.md` | Decisions D1–D12, roadmap, KPIs, budget, UAE track (§2.5) |
| `SEO-KEYWORDS.md` | Owner of record for every URL's keyword, exact titles, gates |
| `SEO-PRACTICES.md` | The rulebook (wins over older notes) |
| `SEO-AUDIT-REPORT.md` | Launch blockers L1–L10, audit protocol |
| `SEO-BLOG-PLAN.md` | Post slugs, waves, author and provenance rules |
| `SEO-BUILD-BRIEF.md` / `SEO-BUILD-STATUS.md` | Phase B tasks and their status, decisions log, env vars, live-mode build recipe |
| `CUTOVER-RUNBOOK.md` | Access inventory, cutover steps, checks, hosting, rollback, profile fixes |
| `PENDING-FROM-FOUNDER.md` | Every open founder item with its default |
| `FOUNDER-CHECKLIST.md` | Everything asked for, with status |
| `CONTENT-AUTHORING.md` | How to add a post, project or case study without breaking the lint |

**Updating this file:** refresh sections 1, 3 and 4 at every push and after every founder answer; move items from 4 to 2 as they close; keep the date at the top current.
