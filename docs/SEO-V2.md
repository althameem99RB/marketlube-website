# SEO v2: where we are and what's next

**As of:** 1 Oct 2026, 23:32 IST (push 4 live on the review link since 16:49; the evening follow-ups passed their gate and wait for the next push) · **Owner:** the founder (decisions, facts, access) with Claude build sessions (code, content, checks)
**What this is:** the one place to see how far the SEO work has come, everything still pending, and the course of action from here to marketlube.in and the first year after it. The detail lives in the specialist docs listed at the end; this file points to them and is updated at every milestone.

---

## 1. Where we are, in one table

| Stage | Status | Evidence |
|---|---|---|
| Strategy and keyword plan (7 SEO docs, audited v2) | ✅ done 28–29 Sep | `SEO-EXECUTION-PLAN.md`, `SEO-KEYWORDS.md`, `SEO-PRACTICES.md`, `SEO-AUDIT-REPORT.md`, `SEO-BLOG-PLAN.md`, `SEO-BUILD-BRIEF.md`, `SEO-STRATEGY.md` |
| Phase A: the redesigned site | ✅ done, live on the review link 29–30 Sep | https://marketlube-redesign.vercel.app (noindex) |
| Phase B: the SEO build (brief A1–A14, B1–B8) | ✅ code done 30 Sep 02:45; gates pass in live and review mode | `SEO-BUILD-STATUS.md` §2 and §8 |
| Copy clean-up: no em dashes, units written out | ✅ live 30 Sep 09:05; the build now fails on a new em dash | `scripts/check-dashes.mjs`, rendered check in `scripts/seo-lint.mjs` |
| New proof pages (VONA, Bosq, Evergreen, Skymark, Clarix 360, ZAJEL, Luxart, Yesjay, Hiline, Big Deals) | ✅ live on the review link 30 Sep 21:15 (push 3); ZAJEL published with the founder's approval | `FOUNDER-CHECKLIST.md` H4–H13 |
| Contact page redesign (keeps the SEO rules) | ✅ live on the review link 30 Sep ~10:48 | `FOUNDER-CHECKLIST.md` H6 |
| Work sliders, home rotation, navbar preview slider, closing CTA card, living website captures | ✅ live 30 Sep 21:15 (push 3); open speed items go to the final audit | `FOUNDER-CHECKLIST.md` H14–H16, H19 |
| Phase B catch-up (H22): launch packs, share cards, stats recount, keyword rows, runbook and status docs | ✅ done 30 Sep evening; its site changes are live in push 4 (1 Oct 16:49) | `FOUNDER-CHECKLIST.md` H22; `docs/launch/`; `SEO-BUILD-STATUS.md` §3 (D-20 to D-25) |
| Full re-audit on every device and resolution (H23) and the content audit (H25) | ✅ done 1 Oct; every fix is live in push 4 (1 Oct 16:49, GitHub `main` `a81cff4`) | `docs/progress/final-audit-30sep.md`; `FOUNDER-CHECKLIST.md` H23, H25 |
| Follow-ups after push 4: no project held back (founder, 1 Oct 20:04), one projects number, the DiYES capture with every face blurred, Retina captures, menu edge colours, a shorter home page on phones, faster `/work` and case studies | ✅ gate passed 1 Oct 23:32; not deployed yet: it ships with the next push, after the founder's OK | `docs/progress/followups-1oct.md`; `FOUNDER-CHECKLIST.md` H26 |
| **Cutover: marketlube.in points at the new site** | ⏳ **blocked on founder items** (section 4A). Both domains are already added to the Vercel project; the switch itself is one `_vercel` TXT record, added only when 4A is done | `CUTOVER-RUNBOOK.md` (top note, §4–§6) |
| Post-launch programme (reviews, GBP, content waves, links, UAE track) | ⏳ starts on cutover day; its packs are ready in `docs/launch/` | section 5 |

Nothing ranks yet: the review link is deliberately hidden from Google. Rankings start after the cutover. The "before" numbers are saved: the old site's speed, page weight, rendered text and search results as of 30 Sep (`docs/research/serp-baseline-2026-10.md`, `docs/research/baseline/`), and the ten AI prompts with a monthly log (`docs/research/ai-prompts.md`).

---

## 2. What is done

**Indexing and safety**
- One live/review switch (`IS_LIVE` in `src/lib/env.ts`): concepts, placeholder quotes, placeholder job openings and concept stores never reach marketlube.in; the review copy still shows them.
- Noindex header on every non-live host, including the `*.vercel.app` alias after cutover; `/dev` is a 404 in production; robots blocks only `/api/` and `/admin`.
- Proof gates in code: an industry needs 2 real projects or 1 case study, a city needs 3 verified local projects, app development needs 2 shipped apps. Gated pages are noindex and left out of sitemaps and `llms.txt`.
- `www` → apex and old-URL redirects are in code (applied on cutover day).
- IndexNow: the key file is in `public/`, and `scripts/agent-tools/indexnow-submit.mjs` refuses a live run until marketlube.in serves the new site without a noindex header (`docs/launch/indexnow.md`).

**Entity and trust**
- One site-wide `@graph`: Organization, LocalBusiness (Calicut office), WebSite, founders as Person, fixed `@id`s, logo, map, founding date.
- Master NAP: Marketlube, HiLITE Business Park, Kozhikode 673014, with geo coordinates, used everywhere.
- Real authors: Althameem Ali (21 posts) and Fidal P (3 posts), both "Co-founder, Marketlube", each with a person page; the "team" persona is gone; an editorial policy page explains how posts are made, and the footer links it on every page (H22).
- Public email is `hello@marketlube.in` everywhere on the site (confirmed by the founder, #31).
- Company stats show countable facts: 26 portfolio projects (every real project in the /work portfolio, one number site-wide since 1 Oct, derived in `src/content/stats.ts`), 30 brands partnered, since 2022, 14 services. "Brands partnered" was 23 (the old site's figure) until H22 recounted the client brands the site names; no project is held back (founder, 1 Oct 2026, 20:04), so Furnixr counts in both numbers. The counts come from the site's own data, and the build fails if either drifts from the pages. ₹12Cr+ and 96% stay hidden until evidenced.
- A consent register lists every client name, number and likeness on the site with its label and approval status (`CONSENT-REGISTER.md`). All are founder-approved; written client approval is the next step (section 4B).

**Pages and keywords**
- Every pillar and industry title is verbatim from `SEO-KEYWORDS.md`; each page has one H1 carrying its keyword and place; descriptions are 140–160 characters. Since H22, every proof page has its own keyword row too (DiYES, TasHeel, Willmount, the brand studies hub and all six brand studies), so the lint checks their titles.
- The software pillar is `/services/custom-software-development` (the old slug 308-redirects).
- Dubai hub reframed for Indian brands going to Dubai (no fake Dubai office).
- Case studies with checked or clearly reported claims: Xale, Clarix (rebuilt as the 360 story), ReelsBuddy, DiYES, TasHeel, Willmount, and since 30 Sep VONA School of Design, Skymark Education, Bosq, Luxart Builders, Yesjay, Hiline Developers, Big Deals Realtors and ZAJEL (14 in all), plus six brand studies.
- Share cards: every page has one. Case studies, brand studies, the branding hub and `/ai-videos` use 1200 × 630 JPEGs, which LinkedIn and WhatsApp show (they drop WebP). VONA's share card, Article image and its card on the hub and home page show our Meta ads, not VONA's own website; Hiline's and Big Deals' cards show our own work too.
- Evergreen's project is titled for the work we did ("Video Production") at `/work/evergreen-video-ads-print`; the old `evergreen-brand-print` URL 308s to it (H22).
- `/work` H1 names Marketlube ("Marketlube's portfolio of websites, CRMs, brands & campaigns"), closing the gates' advisory.

**Measurement (wired, switched off until the IDs arrive)**
- GA4 and Clarity after consent, consent banner, lead attribution (UTM, click IDs, landing page), a lead id on every enquiry, a lead register webhook, and a contact form that never fakes "sent" (it offers WhatsApp and email when mail can't go).
- Ready to paste: the lead register as a Google Apps Script (`docs/launch/lead-register.gs` + `.md`, 5 steps) and the GA4, Clarity, Search Console and Bing set-up with key events, 14-month retention, an internal-traffic filter and an "AI assistants" channel group (`docs/launch/measurement-setup.md`).

**Quality gates in every build**
- `npm run build` runs: post validator → dash check → Next build → SEO lint (titles, descriptions, H1s, canonicals, sitemaps, noindex rules, one `@graph`, no dangling `@id`, no placeholders on live pages, no em dashes in the rendered HTML, "Portfolio projects" and "Brands partnered" counted from the build).
- JavaScript budget per route type measured; since 1 Oct GSAP loads after the first paint, so every route ships about 41 KB gz less up front (first-load JavaScript 246.5 to 277.9 KB gz per route type on the 1 Oct evening build, 30 to 45 KB under the `SEO-BUILD-STATUS.md` §5 ceilings). Lighthouse mobile medians on the LIVE build with the evening follow-ups (1 Oct): service pillar 90 (LCP 3546 ms, inside its 3598 ms budget), `/work` 92 (3317 ms, back at its Phase A number), case studies 89 (Xale, 3772 ms) and 88 (VONA, 3845 ms), home 85 (4005 ms; its wall tiles load from Cloudinary, so a slow network moves it), blog post 90 (3551 ms, 1 Oct afternoon); CLS 0 everywhere (`docs/progress/final-audit-30sep.md` §6, `docs/progress/followups-1oct.md` §3).

**Content**
- 24 blog posts live on the review copy, real dates (29 Sep 2026), real bylines, first-party angle rules in `SEO-BLOG-PLAN.md`.
- `llms.txt`, AI crawlers allowed, answer capsules and informational FAQ markup.
- Waiting for the author's approval, none of it live: the Wave 1 drafts (B1 Next.js vs WordPress, B2 relaunch log skeleton, B3 freelancer vs agency, the B4 and B5 pilot guides) and the October refreshes (A21 Diwali, A13 Gulf season) in `docs/drafts/`, and contextual links from 8 posts to the new case studies (`docs/proposals/blog-proof-links.md`).

**Launch packs (`docs/launch/`)**
- Google Business Profile copy pack, NAP master and citations sheet (nothing is pushed until the Maps street format, #21), review kit and ask log, rank tracker (57 queries, Kozhikode, a 7×7 grid on six local queries, competitor URLs, the client brands), monthly scorecard, links and paid-placement ledgers, launch announcements, IndexNow steps. UAE adviser questions are in `docs/research/uae-questions.md`.

---

## 3. In progress (1 Oct, evening)

| Work | What it carries |
|---|---|
| **Push 4: live on the review link since 1 Oct 16:49** (GitHub `main` `a81cff4`, the same site code as the gated `785dde7`) | The H23 and H25 fixes from fix rounds 1 to 4 (GSAP after the first paint, the CSS split, prefetch on intent, the lounge-chair film and Furnixr held on the live build, the Arabic and travel wording, VONA's cards from our ads) plus H22's site changes: JPEG share cards, the stats recount and its lint rule, Evergreen's rename, the footer's editorial-policy link, the `/work` H1, the IndexNow key file, the updated cutover check. The founder lifted both holds at 20:04; the lift ships with the next push |
| **Follow-ups after push 4: gate passed 1 Oct 23:32, waiting for the next push** (HEAD `affa0c4`) | No project held back: Furnixr and the lounge-chair film show on marketlube.in exactly as on the review copy. One projects number, 26 "Portfolio projects", and 30 brands partnered, both linted on every build. The DiYES capture is back with every face blurred, and all 10 living captures have a sharp 1920 px file for Retina screens. Mega-menu edges take each picture's own colours, the home page is 14.1 phone screens at 390 px (15.1 before), `/work` lab LCP is 3317 ms and the blog cover CSS patch is in. Gate: LIVE "seo-lint: 123 pages, 113 sitemap URLs, client brands shown: 30, all checks passed", REVIEW 156 pages; all 157 routes 200 at 360 and 1440 px. Report: `docs/progress/followups-1oct.md` |
| **Author approvals** (D10, 48 hours) | The drafts and refreshes in `docs/drafts/`, and the blog proof-links patch |
| **Follow-ups that need no founder input** | Service pages from 5 to 3 render-blocking CSS files; the case-study template's lab LCP (shared JavaScript and the hero's phone image); optional: the transform-only hero lift on the `/work` intro line. Done on 1 Oct: Retina captures, the blurred DiYES capture, the blog cover and Rise CSS patch, the dev server's health check on a dynamic route |

---

## 4. What is pending

### 4A. Blocks the cutover (founder)
Numbers match `PENDING-FROM-FOUNDER.md`. Each item now has a guide ready, so most are 5 to 15 minute tasks.

| # | Item | Why it blocks | Ready for it |
|---|---|---|---|
| 1 | Resend API key, the lead inbox (`CONTACT_TO_EMAIL`), a sender on marketlube.in (`CONTACT_FROM_EMAIL`) | Leads must arrive by email from day one | Runbook §4.2 |
| 30 | Lead register URL (`LEAD_WEBHOOK_URL`) | Hobby keeps server logs for 1 hour; the register is the durable record | `docs/launch/lead-register.md`: paste, deploy, send the URL |
| 2, 33 | GA4 measurement ID and Clarity project ID; GA4 retention set to 14 months | No launch without measurement | `docs/launch/measurement-setup.md` |
| new | One real test lead received and logged | Proves the pipeline end to end | Runbook §6.3 |
| 32 | Search Console and Bing Webmaster access | Sitemaps and indexing requests on launch day | Default: verify the domain property from the founder's own Google account with a second TXT record, so nobody has to find who owns the old one; Bing imports from Search Console (`measurement-setup.md`) |
| 3 | Domain move | Only the founder's account can do it | Done 30 Sep 19:19: both domains are added to `marketlube-redesign` (pending verification). The switch is one `_vercel` TXT record in GoDaddy, added only after push 4, the IDs and email, and `NOINDEX` removed (runbook top note) |
| 29 | Uptime monitor on the founder's phone | The condition for staying on Vercel Hobby | Runbook §8.3 |
| 27, 28 | Access inventory and the on-call person (default: Althameem, backup Fidal) | Runbook §2 | Runbook §2 |
| runbook | Lower the `www` TTL 24 hours before | Runbook §4.3 | |

`hello@marketlube.in` was confirmed on 30 Sep (#31), so it no longer blocks.

### 4B. Unlocks more pages and stronger proof (founder, does not block DNS)

| # | Item | Unlocks |
|---|---|---|
| 5, 23 | Client city for every Kerala project; project years | The two Calicut pages (`/web-design-company-calicut`, `/branding-agency-calicut`); real years on project pages |
| 6 | Dated ranking screenshots (Clarix, Xale, ReelsBuddy) | "SEO Expert in Kerala" title on Althameem's page; "reported" claims become "checked" |
| 4 | Claim and verify the Google Business Profile | Map pack and the review programme; the copy pack is ready (`docs/launch/gbp-pack.md`), and review asks start 7–10 days after its edit session |
| 21, 19 | The Maps listing's street format; the registered legal name | NAP matches GBP character for character, and citations start (`docs/launch/nap.md`, `citations.csv`); exact `legalName` |
| none | Written client approval for the numbers on the case studies (`CONSENT-REGISTER.md` §1 asks, VONA first) | The Honesty lens goes green; VONA's approved cost per admission moves the performance pillar from P2 to P1 (SEO-KEYWORDS §1.2) |
| 26 | Approve the blog byline split; it also covers signing off the drafts, the October refreshes and the proof-links patch | Keeps authorship honest; the D10 buffer of four approved posts |
| 7, 20 | Author photos; confirm LinkedIn URLs | Stronger author entities |
| 8 | Consented testimonials | The quote block on the live home page |
| 9 | Evidence for ₹12Cr+ and 96% | The original headline stats |
| 10, 36 | Real job openings; real careers benefits | Openings on `/careers` |
| 11 | Price bands | Cost posts B6–B9 and "from" prices on GBP |
| 12 | Work for healthcare, jewellery, beauty & wellness, fashion & textiles | Those industry pages go indexable |
| 24 | Public YouTube IDs of films | VideoObject markup on the video pillar |
| 34 | Keep, noindex or delete the old client subdomains on marketlube.in | Clean domain before launch |
| 22 | A native Arabic reviewer | Any Arabic content |
| 18 | The "SIMLY ICONIC" lounge-chair film: whose it is | Its credit on `/ai-videos` |
| none | Plan purchases: a geo-located rank tracker in launch week, `marketlube.ae` (holding page, noindex), a one-month backlink tool | Rank tracking from Kozhikode (EXECUTION-PLAN D9), the UAE track (D1, §2.5), the link gap pull (§10 budget) |
| none | Client list with WhatsApp contacts | Review asks at every project close (`docs/launch/reviews-kit.md`) |

ZAJEL's permission (#25) was resolved on 30 Sep: the founder approved publishing it, and the page is live and indexable. ZAJEL's own written approval is still worth asking for (consent register).

### 4C. Defaults already applied (reversible, no action needed unless the founder wants a change)
Hosting stays on Vercel Hobby (accepted risk, uptime alerts, 24-hour Pro runbook) · Pepper Awards skipped for 2026 · testimonials hidden · no openings listed · countable stats, with "Portfolio projects" (26) and "Brands partnered" (30) recounted and linted (no project held back since 1 Oct) · Calicut pages not built · analytics inert until IDs · contact form fallback to WhatsApp/email · Evergreen titled for its video work · JPEG share cards, VONA's from our own ads · no AI-referrer tag in the lead attribution (the register keeps the referrer host) · blog proof links held for the author's approval · Search Console verified from the founder's own account (#32). Full log: `SEO-BUILD-STATUS.md` §3 (D-1 to D-25).

### 4D. Code-side follow-ups
- Push 4: the H23 and H25 fixes plus H22's site changes. The final gate built `785dde7` in both modes on 1 Oct: LIVE "seo-lint: 122 pages, 112 sitemap URLs, client brands shown: 29, all checks passed", REVIEW 156 pages, all checks passed (`docs/progress/final-audit-30sep.md`).
- Next push: the 1 Oct evening follow-ups (H26). Their gate built HEAD `affa0c4` in both modes: LIVE "seo-lint: 123 pages, 113 sitemap URLs, projects: 26, client brands shown: 30, all checks passed", REVIEW 156 pages, all checks passed; Furnixr's page is indexable and in the sitemap and `llms.txt` (`docs/progress/followups-1oct.md`).
- H25's VONA item is closed: the hub and home cards show our ad frames (1 Oct).
- On cutover day: delete `NOINDEX` from Production, run `scripts/agent-tools/cutover-check.sh` (it now expects ZAJEL published, JPEG share cards, the Evergreen redirect, Furnixr's page indexable and the lounge-chair film on `/ai-videos`), submit the sitemaps, request the 15 URLs and the T+1 batch, then IndexNow (`--all`, then `--all --live`). From then on every push to `main` is a marketlube.in release: `deploy-git.sh` refuses `main` without `CONFIRM_LIVE=1`, and concepts are reviewed on preview branches.
- After the author approves: apply `docs/proposals/blog-proof-links.patch`, and publish the approved drafts through the D10 flow.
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
- **Case studies:** 14 live on the review link since push 3 (seven new on 30 Sep, Clarix rebuilt, ZAJEL published), plus six brand studies. Target: six with client-approved numbers (the consent register's asks, VONA first).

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
