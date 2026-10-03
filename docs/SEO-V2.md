# SEO v2: where we are and what's next

**As of 2 Oct 2026, after launch** (16:54 IST). marketlube.in has served the new site since **11:32 IST**, open to search engines, with 113 URLs in its sitemaps. Search Console, Bing, GA4, Clarity and the Business Profile were set up the same day. The WhatsApp form and push 6 are in their final checks. · **Owner:** the founder (decisions, facts, access) with Claude build sessions (code, content, checks) and the founder's Chrome agent (accounts and profiles in his browser)
**What this is:** the one place to see how far the SEO work has come, everything still pending, and the plan for the first year after launch. The detail lives in the specialist docs listed at the end; this file points to them and is updated at every milestone.

**In one minute**
- **Launched clean.** A Googlebot crawl of all 113 URLs on 2 Oct found nothing that blocks indexing. Every page answers 200, allows indexing and points its canonical at itself.
- **The biggest open SEO risk is the Business Profile.** Its name and phone differ from the site, and it writes the address differently. Three short answers from the founder fix it (§4A, items 1 to 3).
- **The biggest new wins** (§5): get onto the directory lists that rank for our Calicut searches (TechBehemoths held #1 for two, US index), have our own products (Xale and ReelsBuddy) name us, use YouTube, and build the two Calicut pages if the client cities (#5) show enough Calicut work.
- **Honest timeline:** Calicut page 1 in 3 to 6 months, Kerala head terms in 6 to 12+ months. Nobody can promise rankings.

---

## 1. Where we are, in one table

| Stage | Status | Evidence |
|---|---|---|
| Strategy and keyword plan (7 SEO docs, audited v2) | ✅ done 28–29 Sep | `SEO-EXECUTION-PLAN.md`, `SEO-KEYWORDS.md`, `SEO-PRACTICES.md`, `SEO-AUDIT-REPORT.md`, `SEO-BLOG-PLAN.md`, `SEO-BUILD-BRIEF.md`, `SEO-STRATEGY.md` |
| Phase A: the redesigned site | ✅ done 29–30 Sep; on marketlube.in since 2 Oct | review copy https://marketlube-redesign.vercel.app (still noindex) |
| Phase B: the SEO build (brief A1–A14, B1–B8) | ✅ code done 30 Sep 02:45; gates pass in live and review mode | `SEO-BUILD-STATUS.md` §2 and §8 |
| Copy clean-up: no em dashes, units written out | ✅ live 30 Sep 09:05; the build now fails on a new em dash | `scripts/check-dashes.mjs`, rendered check in `scripts/seo-lint.mjs` |
| New proof pages (VONA, Bosq, Evergreen, Skymark, Clarix 360, ZAJEL, Luxart, Yesjay, Hiline, Big Deals) | ✅ live since push 3 (30 Sep 21:15); ZAJEL published with the founder's approval | `FOUNDER-CHECKLIST.md` H4–H13 |
| Contact page redesign (keeps the SEO rules) | ✅ live since 30 Sep ~10:48 | `FOUNDER-CHECKLIST.md` H6 |
| Work sliders, home rotation, navbar preview slider, closing CTA card, living website captures | ✅ live since push 3 (30 Sep 21:15) | `FOUNDER-CHECKLIST.md` H14–H16, H19 |
| Phase B catch-up (H22): launch packs, share cards, stats recount, keyword rows, runbook and status docs | ✅ done 30 Sep evening; its site changes went live in push 4 (1 Oct 16:49) | `FOUNDER-CHECKLIST.md` H22; `docs/launch/`; `SEO-BUILD-STATUS.md` §3 (D-20 to D-25) |
| Full re-audit on every device and resolution (H23) and the content audit (H25) | ✅ done 1 Oct; every fix live in push 4 (1 Oct 16:49, GitHub `main` `a81cff4`) | `docs/progress/final-audit-30sep.md`; `FOUNDER-CHECKLIST.md` H23, H25 |
| Follow-ups after push 4 (H26): no project held back, one projects number, the DiYES capture with every face blurred, Retina captures, menu edge colours, a shorter home page on phones, faster `/work` and case studies | ✅ live in push 5 (2 Oct 10:09; `ac21ae7` deployed as `78f11f0`) | `docs/progress/followups-1oct.md`; `FOUNDER-CHECKLIST.md` H26 |
| **Cutover: marketlube.in serves the new site** | ✅ **live 2 Oct 2026, 11:32 IST**, on the founder's word. NOINDEX removed and push 5 rebuilt (`07d085b`); Clarity added at 11:36 (`a34af85`); `cutover-check.sh` 24 of 24 PASS; IndexNow accepted all 113 URLs (202) | `OVERNIGHT-RUNBOOK.md` (2 Oct); `PENDING-FROM-FOUNDER.md` #3 |
| Search engines, analytics and the Business Profile | ✅ set up 2 Oct by the founder's Chrome agent: Search Console and Bing (sitemaps, 20 URLs requested in each), GA4 and Clarity (after consent), the profile claimed and edited | §2; `PENDING-FROM-FOUNDER.md`, "Tomorrow, 3 Oct 2026" |
| Googlebot crawl of all 113 URLs | ✅ 2 Oct 14:05: nothing blocks indexing; the fixes it found are ranked in §5 | §2, §5 |
| Today's releases: the WhatsApp hand-off form, then push 6: six verified ranking rows, the Xale hero refresh, a home wall of 59 pieces (up from 18), slider gaps and the menu | ⏳ final checks on 2 Oct; each part ships once audited | `OVERNIGHT-RUNBOOK.md` (2 Oct) |
| Post-launch programme (profile, reviews, citations, content, links, AI search, UAE track) | ⏳ started 2 Oct; the plan is §5 | §5; `docs/launch/` |

**Day 1 in search.** Rankings start now, and little shows yet:
- Search Console had read the sitemap index, but not yet its 7 child sitemaps (0 URLs discovered), when the Chrome agent looked.
- The home page still showed "Page with redirect" from a crawl before the switch. That can take up to 2 weeks to clear.
- A US-index check within 3 hours of launch found marketlube.in for none of 15 priority searches, the brand included. That is normal on day 1, and Google India will differ.

The "before" numbers are saved: the old site's speed, page weight, rendered text and search results as of 30 Sep (`docs/research/serp-baseline-2026-10.md`, `docs/research/baseline/`). The ten AI prompts have a monthly log (`docs/research/ai-prompts.md`), but month 0 was not recorded before the switch (§5.1).

---

## 2. What is done

**Launch day, 2 Oct 2026**
- **Live at 11:32 IST.** The founder moved the domain; NOINDEX was removed and push 5 rebuilt. `cutover-check.sh` passed 24 of 24: `http` and `www` 308 to `https://marketlube.in` with the path kept, no `X-Robots-Tag` on the apex (the `www` 308 carries `noindex, nofollow` by design), self canonicals, robots.txt, 7 sitemaps with 113 URLs, `llms.txt`, gated pages noindex, the contact route up, the review alias still noindex, the IndexNow key live.
- **IndexNow:** all 113 URLs submitted at launch (202 accepted). From now on each release sends only its changed URLs.
- **Search Console:** the Domain property `marketlube.in` is verified from the founder's own Google account (sole verified owner, #32). The `https://www.marketlube.in/` URL-prefix property stays for 90 days to watch the old URLs drop out. Sitemap index submitted (Success); indexing requested for 20 URLs; linked to GA4.
- **Bing Webmaster Tools:** the site imported from Search Console, the sitemap submitted (processing), 20 URLs submitted.
- **GA4** (`G-JERLB36VT0`) **and Clarity** (`yra65ahd0u`) (#2): live since 11:36 and loading only after consent (probe: nothing loads before "Accept"; after it, both fire). GA4 keeps data 14 months (#33) and has the key events (`generate_lead`, `whatsapp_click`, `call_click`, `email_click`), an office internal-traffic rule (in Testing) and an "AI assistants" channel group.
- **Business Profile** (#4): claimed and verified. Primary category Marketing agency; additional Branding agency, Web Designer and Video production service ("Advertising agency" isn't offered). The new description, WhatsApp chat, website and booking links with UTM tags, service area Kozhikode, Malappuram, Kannur and Wayanad, hours Mon to Sat 09:30 to 18:30, and 13 services. The edits went in for review, so **no more profile edits until 9 to 12 Oct**; posts and review replies are fine meanwhile. For the access inventory (#27, §4A item 11): the profile sits on a different Google account from Search Console.
- **#21 answered:** the profile writes the street as `1414, 4th floor, HiLITE Business Park, HiLITE City, Bypass, Thondayad, Kozhikode, Kerala 673014`. That differs from the site's "P1, 4th Floor" (P1 may mean Phase 1; §4A item 3).
- **Ranking proof (#6, mostly resolved):** six founder screenshots from Kerala are now verified rows on the case studies, labelled "Seen on Google from Kerala · 2 Oct 2026". ReelsBuddy is #1 for "best reel creation agency in kerala" and named first in the AI Overview; Clarix is #2 for "best bca colleges in kerala" and on page 1 for two more; Xale is on page 1 for "best study abroad industry crm" and "best edtech industry crm". They ship in push 6.
- **Googlebot crawl of all 113 URLs (14:05):** all 200 with "index, follow" and a self canonical on the apex. Titles (25 to 60 characters) and descriptions (141 to 160) are unique; one H1 per page. Structured data has 0 errors: the site graph on every page, BlogPosting on 24 posts, Article on 14 case studies, FAQPage on 46 pages with every answer visible, and no Review or AggregateRating markup. No orphan pages and no internal link to a redirect or a 404. No image lacks an alt attribute. Template overlap is 6 to 18%, so no doorway pattern. The old-URL redirect map is complete.

**Indexing and safety**
- One live/review switch (`IS_LIVE` in `src/lib/env.ts`): concepts, placeholder quotes, placeholder job openings and concept stores never reach marketlube.in; the review copy still shows them.
- Noindex header on every non-live host; the `*.vercel.app` alias still answers noindex after launch. `/dev` is a 404 in production. robots.txt blocks only `/api/` and `/admin` and allows the AI crawlers.
- Proof gates in code: an industry needs 2 real projects or 1 case study, a city needs 3 verified local projects, app development needs 2 shipped apps. Gated pages are noindex and left out of sitemaps and `llms.txt`. Gated today, so expected under "Excluded by noindex" in Search Console: 9 URLs (the Kochi, Qatar and Riyadh pages, four industries, the Welt brand study and app development).
- Redirects are live (crawl, 2 Oct): `www` → apex 308 with the path kept; `http` upgraded with 308; `/portfolio`, `/works`, `/projects` and `/results` → `/work`; `/blogs` → `/blog`; the old Calicut slug → `/`; trailing slashes → the slashless URL. Old hashed asset files answer 404 by design (runbook §9).
- IndexNow: the key file is in `public/`, and `scripts/agent-tools/indexnow-submit.mjs` sends the changed URLs after each release (`docs/launch/indexnow.md`).

**Entity and trust**
- One site-wide `@graph`: Organization, LocalBusiness (Calicut office), WebSite, founders as Person, fixed `@id`s, logo, map, founding date.
- Master NAP: Marketlube, HiLITE Business Park, Kozhikode 673014, with geo coordinates, used everywhere. The exact address line ("P1, 4th Floor" on the site, "1414, 4th floor" on the profile; P1 may mean Phase 1) and the profile's phone are open (§4A).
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

**Measurement (live since 2 Oct)**
- GA4 and Clarity after consent, the consent banner, and a contact form that never fakes "sent".
- From the WhatsApp release, Send hands the brief to WhatsApp (founder, 2 Oct): no server call, and a `whatsapp_click` (`contact-form`) instead of `generate_lead`. Resend only matters for email mode. Only the page path rides in the brief; lead attribution (UTM, click IDs, landing page), the lead id and the automatic register row come back with email mode (`docs/launch/measurement-setup.md`, "WhatsApp mode (now)").
- Still to set up: the lead register (#30). In WhatsApp mode each brief and call is logged in it by hand (§4A item 7).
- The GA4 set-up in `docs/launch/measurement-setup.md` is done (retention, key events, custom dimensions, internal traffic, the "AI assistants" channel group, the Search Console link). The lead register is ready to paste as a Google Apps Script (`docs/launch/lead-register.gs` + `.md`, 5 steps).

**Quality gates in every build**
- `npm run build` runs: post validator → dash check → Next build → SEO lint (titles, descriptions, H1s, canonicals, sitemaps, noindex rules, one `@graph`, no dangling `@id`, no placeholders on live pages, no em dashes in the rendered HTML, "Portfolio projects" and "Brands partnered" counted from the build).
- JavaScript budget per route type measured; since 1 Oct GSAP loads after the first paint, so every route ships about 41 KB gz less up front (first-load JavaScript 246.5 to 277.9 KB gz per route type on the 1 Oct evening build, 30 to 45 KB under the `SEO-BUILD-STATUS.md` §5 ceilings). Lighthouse mobile medians on the LIVE build with the evening follow-ups (1 Oct): service pillar 90 (LCP 3546 ms, inside its 3598 ms budget), `/work` 92 (3317 ms, back at its Phase A number), case studies 89 (Xale, 3772 ms) and 88 (VONA, 3845 ms), home 85 (4005 ms; its wall tiles load from Cloudinary, so a slow network moves it), blog post 90 (3551 ms, 1 Oct afternoon); CLS 0 everywhere (`docs/progress/final-audit-30sep.md` §6, `docs/progress/followups-1oct.md` §3).

**Content**
- 24 blog posts live on marketlube.in, all dated 29 Sep 2026, real bylines, first-party angle rules in `SEO-BLOG-PLAN.md`.
- `llms.txt` (generated on every build), AI crawlers allowed, answer capsules and informational FAQ markup (175 questions on 46 pages, every answer visible on the page).
- Waiting for the author's approval, none of it live: the Wave 1 drafts (B1 Next.js vs WordPress, B2 relaunch log skeleton, B3 freelancer vs agency, the B4 and B5 pilot guides) and the October refreshes (A21 Diwali, A13 Gulf season) in `docs/drafts/`, and contextual links from 8 posts to the case studies (`docs/proposals/blog-proof-links.md`).

**Launch packs (`docs/launch/`)**
- Google Business Profile copy pack, NAP master and citations sheet (#21 answered on 2 Oct; citations wait on the address and phone, §4A), review kit and ask log, rank tracker (57 queries, Kozhikode, a 7×7 grid on six local queries, competitor URLs, the client brands), monthly scorecard, links and paid-placement ledgers, launch announcements, IndexNow steps. UAE adviser questions are in `docs/research/uae-questions.md`.

---

## 3. In progress (2 Oct, afternoon)

| Work | What it carries |
|---|---|
| **Today's releases** (each ships once audited) | The WhatsApp hand-off form first. Then push 6: the six verified ranking rows, the Xale hero refresh, the home wall at 59 pieces (its load timing compared before and after), slider gaps and the menu. Before it ships: measure the home page's uncompressed HTML on the built page (curl); hold the release if it passes 1.5 MB (the live home page is 857 KB today, and Googlebot reads only the first 2 MB). At push 6 the lead also switches `rankingProof` in `src/content/site.ts`, so `/people/althameem-ali` takes its title "SEO Expert in Kerala: Althameem Ali, Calicut" (SEO-KEYWORDS §1.1). After it ships: IndexNow for the changed URLs, and the Chrome agent requests indexing for Clarix, Xale, ReelsBuddy and the home page |
| **Author approvals** (D10, 48 hours) | The drafts and October refreshes in `docs/drafts/` (A21 Diwali must be approved by 25 Oct or it is dropped), and the blog proof-links patch |
| **Follow-ups that need no founder input** | Service pages from 5 to 3 render-blocking CSS files; the case-study template's lab LCP (shared JavaScript and the hero's phone image); optional: the transform-only hero lift on the `/work` intro line. Then the crawl fixes in §5.1 |

---

## 4. What is pending

### 4A. Founder: the 3 Oct agenda
The full agenda, with what the Chrome agent found, is in `PENDING-FROM-FOUNDER.md` → "Tomorrow, 3 Oct 2026". None of it blocks the site. Items 1 to 3 are the biggest local SEO fixes we have: Google, the directories and AI answers all compare the name, address and phone across the web, and today ours disagree.

| # | Item | Why it matters for SEO | Who, time | Recommended |
|---|---|---|---|---|
| 1 | **Profile name** is "Marketlube \| Digital Solutions" | Google's name rules ban taglines and service words, and breaking them risks suspension. It also competes with the site's "Marketlube" for the name Google and AI answers show; magicpin already copies it | Founder 1 min to decide; Chrome agent 5 min after the pause | Exactly `Marketlube`, after the pause (about 10 Oct; it may trigger a re-review) |
| 2 | **Phone:** the profile has 085903 45332; the site, WhatsApp and every citation use +91 90616 63675 | One business, one primary number. A second number splits what Google and AI answers learn about us | Founder 1 min; Chrome agent 5 min after the pause | +91 90616 63675 as the profile's primary number, 085903 45332 as an additional one |
| 3 | **Address (#21):** the site says "P1, 4th Floor"; the profile and magicpin say "1414, 4th floor" | The address must match character for character before citations start. The site's structured data, footer, contact page and `llms.txt` all say "P1" | Founder 1 min to confirm; build 20 min (one change in `src/content/site.ts`, lint, IndexNow) | Ask for the address exactly as on the lease or GST certificate (P1 may mean Phase 1). Then use the profile's string, character for character, on the site, in the markup and in every citation |
| 4 | Opening month for the profile (2022 + the month) | A complete profile | Founder 1 min | Set after the pause |
| 5 | Resend (#1): email from the contact form | Optional. Only needed to switch the form from WhatsApp hand-off (the founder's 2 Oct choice) back to email; the two modes don't run together (`site.contact.mode`) | Founder 15 min, or the Chrome agent adds the DNS records | Leave it until the founder wants email mode |
| 6 | Search Console exports for the `www` property: Performance (16 months) and Pages → Indexed, as CSV, into `docs/research/baseline/` | The "before" for the B2 relaunch log, and the list of old URLs to check for redirects (runbook §9) | Chrome agent 15 min | Search Console said "check in a day" |
| 7 | Lead register (#30) and uptime monitor (#29) | Register: from the WhatsApp release today, the form sends nothing to our server, so each WhatsApp brief and call is logged by hand in the register, with how the person found us (the brief carries only the page path). The register is where organic leads a month are counted (`measurement-setup.md`). In email mode, rows arrive by themselves. Uptime: if Vercel pauses the free plan, every URL answers 503 until someone acts, and days of 503 lose indexed pages | Register: founder 10 min to create it. In WhatsApp mode a plain Google Sheet named "Marketlube lead register" with the guide's column headers is enough; the Apps Script and `LEAD_WEBHOOK_URL` steps in `docs/launch/lead-register.md` apply only once the form sends email (PENDING item 7 calls these Prompt A parts 2 and 4); whoever answers WhatsApp, about 1 minute a lead. Uptime: founder 10 min (runbook §8.3) | Both this week |
| 8 | Photos and posts on the profile | They help people who find us on Maps; posts barely move rankings (§5.6) | Founder or Chrome agent 20 min | Post 1 ("the new site is live") now; photos from the shot list after the pause (`gbp-pack.md` §7) |
| 9 | Office IP for GA4 and Clarity; the GA4 internal-traffic filter from Testing to Active | Clean visit numbers | Chrome agent 5 min | Once DebugView shows office visits tagged |
| 10 | Old client subdomains (#34): `lalsons.marketlube.in` is indexable under our domain; `dsleep`, `hawksee`, `millstore`, `mill-store` and `skymark` serve nothing | A client's page indexed under our name. Four dead records point at Vercel and one (`skymark`) at an old IP; both kinds are takeover risks | Founder 5 min to decide; Chrome agent 15 min in Vercel and GoDaddy | Noindex lalsons or move it off our domain; delete the five dead records |
| 11 | Access inventory and 2FA (#27), including a second owner on the Business Profile (now on a separate Gmail) | The profile, Search Console, the domain and Vercel are what the whole SEO effort runs on. One lost or locked account locks us out of the profile: its reviews stay on the listing, but nobody can edit it or reply until Google's ownership request gives it back. PENDING (30 Sep): the founder holds GoDaddy, Vercel and Google; the rest is still to fill in | Founder 20 min | This week, with 2FA on each account (runbook §2) |

Small items for 3 Oct (PENDING, "For the build"): change the GA4 stream URL to `https://marketlube.in`; remove the old, unused verification TXT record once the founder agrees; re-check Search Console (child sitemaps read, the home page indexed as 200). Also on 3 Oct, the Chrome agent reads the profile's review count and rating and reports them, and the build session writes them into the blank in `gbp-pack.md` §8 (1 minute; §5.2 #3).

### 4B. Unlocks more pages and stronger proof (founder)

| # | Item | Unlocks |
|---|---|---|
| 5, 23 | Client city for every Kerala project; project years | The two Calicut pages (`/web-design-company-calicut`, `/branding-agency-calicut`), the Kochi page (it goes live by itself at 3 verified Kochi projects), real years on project pages |
| 6 | Still open: Clarix "best bca colleges in hyderabad"; Xale on ChatGPT and its two other Google queries; whether ReelsBuddy's "1000+ projects" is true | More "Seen on Google" rows; the blur on ReelsBuddy's snippet goes |
| 19 | The registered legal name (is it an LLP?) | The exact `legalName` in the structured data |
| none | Written client approval for the numbers on the case studies (`CONSENT-REGISTER.md` §1 asks, VONA first) | Client-approved wording; VONA's approved cost per admission moves the performance pillar from P2 to P1 (SEO-KEYWORDS §1.2) |
| 26 | Approve the blog byline split; it also covers signing off the drafts, the October refreshes and the proof-links patch | Keeps authorship honest; the D10 buffer of four approved posts |
| 7, 20 | Author photos; confirm LinkedIn URLs | Stronger author entities (`image` and `sameAs` on the Person markup) |
| 8 | Consented testimonials | The quote block on the live home page |
| 9 | Evidence for ₹12Cr+ and 96% | The original headline stats |
| 10, 36 | Real job openings; real careers benefits | Openings on `/careers` |
| 11 | Price bands for video, logo, social, SEO and website | Cost posts B6–B9, "from" prices on the profile's services, the pricing FAQs. D11's default date is 16 Oct (launch + 14 days) |
| 12 | Work for healthcare, jewellery, beauty & wellness, fashion & textiles | Those industry pages go indexable |
| none | Do ZAJEL's app and Xale's Android app count as two shipped apps (with store links)? | `/services/app-development` goes indexable |
| 24 | Public YouTube IDs of films | VideoObject markup on the video pillar; the YouTube channel (§5.2) |
| 22 | A native Arabic reviewer | Any Arabic content |
| 18 | The "SIMLY ICONIC" lounge-chair film: a re-export without the typo; AI tools to credit, if any | A clean film and credit on `/ai-videos` |
| none | Purchases: a geo-located rank tracker (D9 said launch week), `marketlube.ae` (holding page, noindex), a one-month backlink tool | Rank tracking from Kozhikode (EXECUTION-PLAN D9), the UAE track (D1, §2.5), the link gap pull (§10 budget) |
| none | Client list with WhatsApp contacts | Review asks at every project close (`docs/launch/reviews-kit.md`) |

ZAJEL's permission (#25) was resolved on 30 Sep: the founder approved publishing it, and the page is live and indexable. ZAJEL's own written approval is still worth asking for (consent register).

### 4C. Defaults already applied (reversible, no action needed unless the founder wants a change)
Hosting stays on Vercel Hobby (accepted risk, uptime alerts, 24-hour Pro runbook) · Pepper Awards skipped for 2026 · testimonials hidden · no openings listed · countable stats, with "Portfolio projects" (26) and "Brands partnered" (30) recounted and linted (no project held back since 1 Oct) · Calicut pages not built until #5 · contact form hands the brief to WhatsApp (founder, 2 Oct); email mode only after Resend · Evergreen titled for its video work · JPEG share cards, VONA's from our own ads · no AI-referrer tag in the lead attribution (the register keeps the referrer host) · blog proof links held for the author's approval · Search Console verified from the founder's own account (#32, done 2 Oct). Full log: `SEO-BUILD-STATUS.md` §3 (D-1 to D-25).

### 4D. Code-side follow-ups
- Done: push 4 (1 Oct 16:49), push 5 (2 Oct 10:09) and the cutover-day steps (runbook §5 and §6; 24 of 24 checks). Push 5's gate (1 Oct 23:32): LIVE "seo-lint: 123 pages, 113 sitemap URLs, projects: 26, client brands shown: 30, all checks passed".
- Push 6 (§3). Before it ships: confirm the Xale chapter line "checked September and October 2026" survived the ranking-proof edits to `case-studies.ts` (`OVERNIGHT-RUNBOOK.md`, 2 Oct), and measure the home page HTML (hold above 1.5 MB, §3). With it: the `rankingProof` switch.
- Next push: the crawl fixes in §5.1, then batch 2 in §5.2.
- Every push to `main` is a marketlube.in release: `deploy-git.sh` refuses `main` without `CONFIRM_LIVE=1`, and concepts are reviewed on preview branches. After each release, IndexNow sends only the changed URLs.
- After the author approves: update and apply `docs/proposals/blog-proof-links.patch` (§5.1), and publish the approved drafts through the D10 flow.
- Month 2: Lighthouse CI; ratchet the JavaScript budgets down.

---

## 5. What more we can do (post-launch plan)

This replaces the old course of action. Steps 1 and 2 (before the cutover, cutover day) are done, except the uptime monitor and the lead register (§4A item 7, §5.1 #5), the test brief (§5.1 #11), the rank tracker (§5.1 #10), the launch posts (§5.1 #13) and the access inventory (§4A item 11). Old step 1 also left some founder answers open, each a 15-minute block: #5, #23, #26, #19, #24 and #6's open rows (§4B, §5.1 #7 and #12). The rest now sits in the tiers below: step 3 (launch week to day 30) in §5.1 and §5.2, steps 4 and 5 (days 31 to 90) in §5.3, step 6 (months 4 to 6) in §5.4 and step 7 (months 7 to 12) in §5.5.

**How to read it**
- **Who:** Founder · Build (a Claude build session) · Chrome (the founder's Chrome agent) · Team (the performance executive or the video editor, named by the founder).
- **KPI:** the §7 row a move feeds: Indexed, Reviews, Brand, Calicut, Kerala, Citations, Links, Leads, plus the rows tracked under §7 (Map pack, AI) and the UAE gate. Where no KPI fits, the scorecard lens (Technical, Content).
- **Evidence:** the Googlebot crawl of all 113 URLs (2 Oct, 14:05), the content audit of the same day, and dated public sources (§5.7). Studies marked "US" may not hold in Kerala. Our 2 Oct search checks used a US web index, not Google India, so no map pack or AI Overview was visible.

**The five biggest levers**
1. Settle the profile name, phone and address (§4A, items 1 to 3). Everything local builds on them.
2. Get onto the lists that rank for our city searches: TechBehemoths (#1 for two Calicut searches, US index) and Sortlist. Our existing Clutch profile (0 reviews today) gets its reviews from the kit's one ask, which carries the Clutch link. AI answers draw on the same lists.
3. Send client cities (#5). Each Calicut page ships once 3 verified local projects back it, and 6 of the 10 tracked searches with no page wait on that one answer.
4. Make Xale and ReelsBuddy, our own products, name and link Marketlube. Client footer credits stay a polite request (D7: low weight).
5. Keep reviews coming: aim for at least 2 new a month from November, never 3 weeks without one (a business goal, never a per-person quota).

### 5.1 This week (3 to 9 Oct)

Time this week: the founder about 2.5 hours (three decisions, approvals, client cities, the uptime monitor, lead register and access inventory, the launch posts, the tracker purchase), the Chrome agent about 3 hours, the build about 3.5 hours on top of push 6.

| # | What | Why (evidence) | Who, effort | KPI |
|---|---|---|---|---|
| 1 | Settle the profile name, phone and address (§4A, 1 to 3). If the address changes, the build updates `site.nap` and `site.address` (and the phone only if the founder makes 085903 45332 primary) in `src/content/site.ts` in one change, so every page, the markup and `llms.txt` change together, then sends the changed URLs through IndexNow | The site and the profile write the address differently and list different phones, and the profile's name breaks Google's name rules | Founder 5 min; Build 20 min; Chrome applies the profile side after the pause (about 10 Oct) | Map pack, Brand, AI |
| 2 | Search Console: check that Settings → Search generative AI says "Include" (the default). Open the Generative AI performance report and the branded-queries filter, and add both to the weekly 30 minutes | Excluded sites don't appear in AI Overviews or AI Mode at all. The report counts our impressions in those features (no clicks), with data from 18 May 2026 (Google, 3 Jun 2026; all sites since 31 Aug 2026) | Chrome 10 min | AI, Brand |
| 3 | Bing Webmaster Tools → AI Performance: note Copilot citations and the queries behind them | It shows where Copilot and Bing's AI answers cite us (Bing, 10 Feb 2026). Empty in week 1 is normal | Chrome 5 min a week | AI |
| 4 | Fix what AI answers quote: the Facebook page email (to `hello@marketlube.in`) and the jobsbrij posts that carry +91 62821 94930 and the old Gmail (ask them to close the expired posts, C21; Creative Hut, C22). Then claim magicpin and fix its locality ("Hilite Mall") and category ("Other"), for NAP consistency. magicpin's name changes with the profile's | In a 30 Sep proxy check (a search-grounded answer over a US index), P7 ("What is Marketlube in Calicut?") gave `marketlubein@gmail.com` and +91 62821 94930, the old Gmail and the job-post number, drawing on our Facebook page and Creative Hut's "Market Lube" page (`ai-prompts.md` §6.1). On 2 Oct a search-grounded answer for "marketlube" still gave the old Gmail, taken from Facebook (runbook §12; `citations.csv` C04, C06, C21, C22) | Chrome 25 min | Citations, AI |
| 5 | Uptime monitor (#29) | A paused Hobby deployment answers 503 on every URL until someone acts; a few hours are harmless, days lose indexed pages | Founder 10 min (runbook §8.3) | Indexed |
| 6 | Profile Post 1 ("the new site is live") and replies to any existing reviews | Both are allowed during the edit pause; the copy is ready (`gbp-pack.md` §6) | Founder or Chrome 15 min | Map pack |
| 7 | Approve the time-limited updates and the proof links: A21 Diwali (by 25 Oct, or it is dropped), A13 Gulf season, and the proof-links patch (8 posts, 13 links). The build first updates the patch with the verified Clarix result (#2 for "best bca colleges in kerala") and Xale's page-1 results | No blog post links to a case study today (0 of 24), so the 14 studies get links only from templates. A21's plan starts "now to 18 October"; Dhanteras is 6 Nov, Diwali 8 Nov | Founder 45 min (with the #26 byline list); Build 1 h | Calicut, Kerala |
| 8 | Crawl fixes, one push: (a) the robots meta gains `max-image-preview:large`, `max-snippet:-1` and `max-video-preview:-1` (`src/app/layout.tsx:66`; gated pages keep their noindex); (b) a space between the two parts of 33 H1s that read as joined words in the raw HTML ("the GulfWe make brands"), in 8 files, plus a lint rule; (c) hand-picked related posts, 3 or 4 in a fixed order on each service, industry and home page; (d) a body link from the Dubai page and from `/industries/real-estate` to `/blog/real-estate-lead-generation-dubai` | (a) Without it Google may show only small image previews; large previews and Discover need it (Google's robots meta docs). (b) Google renders the CSS, but Bing and AI crawlers that read the raw HTML get "GulfWe". (c) All 24 posts share one date, so `src/lib/blog.ts` falls back to A to Z by title: the CRM page shows none of its three CRM posts, the SEO page neither the map-pack nor the GEO guide. (d) That post is the weakest page, with 3 linking pages | Build about 2 h | Technical, Calicut, Kerala |
| 9 | AI prompt check, month 0: the 10 prompts in 5 assistants. Note in the log that it was recorded after the switch | The "before" was never recorded. Same device, account and settings every month after (`ai-prompts.md`) | Chrome or the founder's phone, 40 min | AI |
| 10 | Rank tracker live with `rank-tracker.csv`. Use an organic tracker set to Kozhikode, mobile and desktop, for the 57 queries, "near me" versions of the local ones and the competitor URLs (EXECUTION-PLAN §10 budget ₹4–11k a month; confirm in a live cart). Local Falcon (from USD 24.99 a month) is the map-grid and AI-answer add-on for the six grid queries. Buy it now only if the founder wants the grid before D9's day 60 | D9: an organic tracker in launch week, a map grid from day 60. Local Falcon scans Maps grids and AI answers, not organic positions. A US study found 28.5% of map-pack businesses missing from AI Mode, so the grid and AI answers are worth tracking side by side (Local SEO Data, Jun 2026) | Founder 15 min to buy; Chrome 30 min set-up | every ranking row |
| 11 | Week-1 watch, Mon 5 Oct and Fri 9 Oct. Search Console: the 7 child sitemaps read (113 discovered); URL Inspection on the home page (re-request only if "Page with redirect" is still there on 9 Oct); "Excluded by noindex" lists exactly the 9 gated URLs (old `www` URLs listed there come from the redirect's header, not a new problem); act on any sitemap URL marked noindex, "Google chose different canonical", soft 404, 5xx or blocked by robots. Bing: the sitemap reaches Success; delete the stale `www` entry; run one Site Scan. Fri 9 Oct: PageSpeed on 4 URLs (on Google's servers, not this Mac) for B1 and runbook §7. Also one real brief through `/contact` on a phone after the WhatsApp form ships, logged in the register (`measurement-setup.md` §6 step 3). With the WhatsApp release, update `scorecard.md` weekly check 6 and the "Weekly" section of `lead-register.md` for WhatsApp mode (count register rows against WhatsApp chats that start with a site brief, not lead emails) and point that heading at `scorecard.md` §1 (it says §5), and drop `lead-register.md`'s stale "Blocks the cutover: yes" | The groups the crawl predicts. `/work` pages under "Crawled, currently not indexed" are normal in week 1; review them on day 30. The test brief proves the hand-off and the register before real leads arrive | Chrome 30 min, twice; the founder 5 min on his phone for the test brief; Build 10 min, with the WhatsApp release | Indexed, Leads |
| 12 | Send #5 client cities and #23 project years in one message | It unlocks the two Calicut pages and the Kochi page (§5.2) | Founder 15 to 20 min | Calicut |
| 13 | Launch posts from `announcements.md` §1 to §3 (company page, founder post, Instagram), after push 6 so they can point at the ranking proof | Runbook §5 step 9 planned them for cutover day, once the checks passed; they are not logged as done anywhere. The copy is ready | Founder 15 min | Brand |
| 14 | Ahrefs Webmaster Tools: verify marketlube.in through the Search Console import | D9 puts it in the launch free stack; its backlink list feeds `links.csv` and the "editorial followed referring domains" KPI (`scorecard.md` §3) | Chrome 10 min | Links |

### 5.2 Weeks 2 to 4 (10 Oct to 1 Nov)

| # | What | Why (evidence) | Who, effort | KPI |
|---|---|---|---|---|
| 1 | After the pause (about 10 Oct): the profile name, phone and opening month; then photos from the shot list (24, real only) and one post every two weeks (VONA, Skymark, Luxart, Bosq) | `gbp-pack.md` §6 to §8. Posts are for visitors: Whitespark's 2026 survey ranks them 148th of 187 local factors | Chrome 30 min; Team 1 h for photos; posts 10 min each | Map pack |
| 2 | Categories check: from a Kozhikode phone, read the primary and extra categories of the top 3 map results for "digital marketing agency calicut", "web design company calicut" and "social media marketing agency calicut". Add an extra category only if it truly describes us (for example, check whether "Digital marketing agency" or "Social media agency" exists in India's list) | The primary category is the top map-pack factor and extra categories rank 8th (Whitespark 2026). Google allows up to 9 extras but asks for as few as describe the core business. The neighbours table in `gbp-pack.md` §2 is still blank | Chrome 20 min; Founder decides | Map pack |
| 3 | Reviews start 7 to 10 days after the name and phone edits (about 17 to 20 Oct; gbp-pack §8, reviews-kit). First confirm the profile's real review count (magicpin shows 4.9 from 59; its source is unknown). The Chrome agent reads the count and rating on 3 Oct (1 minute; the profile is claimed) and reports them; the build session writes them into the blank in `gbp-pack.md` §8. Then 2 to 3 asks a week from the client list, with the kit's neutral wording and three links | Rankings rose going from 9 to 10 reviews and can "fall off a cliff" after about 3 weeks with none (Sterling Sky, 2025); review recency ranks 11th for the map pack (Whitespark 2026). Ask Maps (Gemini in Google Maps, in India since 12 Mar 2026) answers from reviews. The kit already meets Google's April 2026 review rules | Founder 20 min a week; Chrome 1 min on 3 Oct; the client list is the one input the kit waits on | Reviews, Map pack |
| 4 | Citations wave 1 with the settled name, address and phone: Bing Places (import from the profile once the new name and phone show on Maps), Apple Business (renamed from Apple Business Connect on 14 Apr 2026; rename row C03), Justdial, Clutch, LinkedIn, Instagram, WhatsApp Business. Replace the old Gmail on each one (runbook §12); also Tracxn (C18: claim it and fix the name "Market Lube") and Pinterest (C25: "Marketlube Softwares", owner unknown; find the owner, then fix or remove it if it is ours) | One identical record everywhere (`docs/launch/nap.md`); Bing Places feeds Bing and Copilot | Team or Chrome 3 h | Citations |
| 5 | The directory lists that rank: create TechBehemoths (a complete profile and 3 recent projects) and Sortlist (its Kozhikode lists) with the settled name, address and phone, alongside wave 1 (#4). Clutch reviews come from the kit's one ask with three links (D6); count them monthly, no separate target. Never a second ask for the same project. A client's contact goes into Clutch or TechBehemoths only with that client's OK. In `citations.csv`, move C13 from "months 2-3" to "weeks 2-4" (C10 already is) | On 2 Oct (US index) TechBehemoths' Calicut and Kozhikode lists were #1 for "digital marketing agency calicut" and "digital marketing agency kozhikode". Expert-chosen lists and industry directories rank among the top AI-visibility factors (Whitespark 2026); in one US test, Clutch appeared in 14 of 50 AI answers (SCALZ, Jul 2026). TechBehemoths' 2025 awards checked eligibility from 9 Oct; if 2026 runs the same way, a complete profile with 3 recent projects and 5 or more client reviews by late October qualifies. Asks only start about 17 to 20 Oct (#3), so 4 to 6 go out before November and each client picks one link: 5 TechBehemoths reviews in time is unlikely. Treat the award as a bonus, and note that a fourth link means fewer Google reviews (§7) | Team or Chrome 3 h | Citations, AI, Kerala |
| 6 | Make our own products name us: "A Marketlube product" in the footer and About of xale.in and reelsbuddy.co.in, linking to marketlube.in, with Organization markup that points to `https://marketlube.in/#organization`; our own markup names them back. On reelsbuddy.co.in, put the credit line, the link and the markup in the server HTML (`index.html`), not only in the React footer | Both are ours, yet their home pages mention Marketlube 0 times (2 Oct). reelsbuddy.co.in serves a 5.7 KB shell that JavaScript fills in, and AI crawlers that don't run JavaScript see only that shell. Xale already ranks on Google and ChatGPT. Brand mentions track AI visibility closely (Ahrefs, 75,000 brands, May 2026: 0.66 to 0.71, a correlation, not proof) | Founder OK on the words, 5 min, this week; Build 1 to 2 h in each product's code | Brand, AI |
| 7 | The two Calicut pages (brief A13), once #5 is in: `/web-design-company-calicut` and `/branding-agency-calicut`. Fix the gate first: it counts only projects in `src/content/projects/real.ts` (so Luxart's site, VONA and Damascas don't count today) and only Calicut or Kozhikode clients (`src/lib/gates.ts:48`), while SEO-KEYWORDS §1.3 also allows Malabar. The founder picks one rule; the gate, SEO-KEYWORDS and this row follow it. Each page: 3+ verified local projects for that service under that rule, the HiLITE office and map, 5 to 7 questions Calicut buyers ask, price ranges, 700 to 1,000 words not copied from the Kerala page, no lists of neighbourhoods | 10 of the 38 tracked Kerala and Calicut searches have no page; 6 of them wait on #5. A dedicated page per service is the top local organic factor (Whitespark 2026). On 2 Oct (US index) page 1 for "web design company calicut" was small sites and freelancers. Google's AI guide says pages made for every search variation, mainly to manipulate rankings, break its spam policy, so only these two this quarter | Founder 15 min (#5) + 20 min review; Build about 1 day | Calicut |
| 8 | Decide whether `/seo-company-calicut` comes forward now that the Clarix, Xale and ReelsBuddy rankings are verified | Default: decide on day 60 from tracker data, because Xale and ReelsBuddy are our own brands and no Calicut client SEO result is on file yet | Founder 2 min | Calicut |
| 9 | Price bands (#11) for video, logo, social, SEO and website | They unlock the cost posts B6 to B9, "from" prices on the profile's services and the pricing FAQs. AI Overviews appear on 68% of local searches and on over 80% of price and cost searches (Whitespark data via SEJ, Jul 2026, US) | Founder 20 to 30 min | Kerala, AI, Leads |
| 10 | Posts: B1 Next.js vs WordPress (Thu 15 Oct, with the 9 Oct PageSpeed numbers: desktop, or the median of 5 mobile runs, see scorecard.md "Reading PageSpeed numbers") and B3 Freelancer vs Agency (Thu 29 Oct; re-open its Indeed, Upwork and EPFO sources that morning). After each: request indexing, IndexNow, a LinkedIn post by the founder | 2 firm posts a month (D10) | Founder 10 min each to approve; Build | Content, Kerala |
| 11 | Refreshes that need no input: A11 GEO guide (Xale's verified results; cite Google's AI guide; fix its "rolling out" line on the AI report), A22 and A23 (link the Kuruva and Tea Today work pages) | Real updates only; the `updated` date moves only when something real changed | Build 1 h; Founder 10 min | Content |
| 12 | Pillar and hub depth: on the video page, a fuller section each for corporate video (Calicut) and ad films (Kerala), today only short cards; on the social page, a Calicut section naming real Calicut work. The Kerala page links 4 to 6 Kerala case studies and 2 posts (it links none); the Dubai page links A13, A15 and A14 | Three tracked searches only partly fit a page. The Kerala page links no case study and no post; the Dubai page links one case study (ZAJEL) and no post | Build 4 h | Calicut, Kerala |
| 13 | Crawl fixes, batch 2: `BlogPosting.image` and `primaryImageOfPage` point at the real cover photo (17 of 24 posts have one) instead of the text card, which stays the share image; dates with a timezone (`T00:00:00+05:30`); the two WebP share cards (Healthy Sugar, Furnixr) to JPEG; the Maps link in the markup to the full `cid` URL; `description` and `knowsAbout` on both Person entries; a blog feed at `/blog/feed.xml`, submitted as a sitemap; a lint ceiling on each page's HTML (warn at 1 MB, fail at 1.5 MB; the home page is measured before push 6, §3) | Google's March 2026 preferred-image guidance says to avoid images with text. The guidance covers og:image too: either accept that Google may still use the text card, or use the cover photo as og:image on the 17 posts that have one. LinkedIn and WhatsApp drop WebP; Googlebot reads only the first 2 MB of an HTML file (Google's crawler docs, Feb 2026) | Build about 3 h; Chrome 5 min | Technical |
| 14 | Client credits, after handover: ask clients whose sites we built to add "Website by Marketlube", linking to our home page (D7; the reviews-kit template). Start with yesjay.in, whose "Powered By Marketlube" links to our Instagram. Clients whose marketing we ran (VONA first) can be asked for a mention or link once they approve their case study's numbers (consent ask 1) | 2 of the 10 sites in our /work data credit us: luxartbuilders.com ("Powered by Marketlube", linking to marketlube.in, in a footer that JavaScript renders) and yesjay.in (linking to our Instagram). Google's spam policy lists footer links spread across many sites, and links a contract requires without letting the site owner choose `nofollow`, as link spam. So it stays a request: the client chooses `nofollow` or not, and can say no (D7, which rates these links low weight) | Founder 10 min a client | Brand, Links |
| 15 | Design galleries (Awwwards, CSS Design Awards, SiteInspire, Lapa Ninja, Land-book, Behance), once 8+ real project pages are indexed | EXECUTION-PLAN §6 item 5; about ₹10k. Before paying, check an existing listing's page source: pay only if its link to us is `rel="sponsored"` (the project rule), and log the payment in `paid-placements.csv` first (`scorecard.md` §4; §8) | Team 2 h | Links |
| 16 | One month of a backlink tool for the competitor link-gap pull, then cancel | D9; about ₹10k once | Founder buys; Build 2 h | Links |
| 17 | YouTube: @marketlube exists (1 video, 2 subscribers, no description, not in our markup). Add a description and a link; upload the full films clients allow (this also unlocks VideoObject, #24); a 60 to 90 second "how we made it" per case study, linking back; then add the channel to `sameAs` | YouTube mentions had the strongest link to AI visibility of any signal Ahrefs measured (0.737, May 2026); YouTube is the domain AI Overviews cite most (Otterly, Feb 2026) | Team 1 day set-up, then 2 h a video, 2 a month | AI, Brand |
| 18 | `marketlube.ae`: register it (holding page, noindex) and send the UAE tax and media-law questions. Start the written-permission asks for Gulf work (ZAJEL, Tailor on Wheels, Tea Today, Blaze) | EXECUTION-PLAN D1 and §2.5; `docs/research/uae-questions.md`. The day-60 `.ae` check needs 3 permissioned GCC projects, and none is on file | Founder 15 min + the adviser; about AED 125 a year; 5 min a permission ask | UAE gate |
| 19 | Measurement upkeep: decide on the old Vercel project on 16 Oct (runbook §11.3); add Search Console's AI report, the branded filter and Bing AI Performance to `scorecard.md`; watch Crawl stats, and act only if the average response stays above 1 s for a week; day 30 (1 Nov): if `/work` pages sit under "Crawled, currently not indexed", add a "what we did and why" paragraph to the thinnest (about 370 words) | Runbook §7. The first fetch of most pages after a release is uncached (0.5 to 2.8 s, then 0.2 to 0.3 s) | Founder 5 min; Build 20 min; Chrome 20 min | Indexed, AI |

### 5.3 Months 2 to 3 (Nov and Dec; days 31 to 90)

| # | What | Why (evidence) | Who, effort | KPI |
|---|---|---|---|---|
| 1 | Posts and studies: B2 our relaunch log with month 1 (Thu 12 Nov); B6 video cost if price bands arrived, otherwise `ad-film-production-process` (week of 16 Nov); A14 Ramadan update (by 1 Dec); B4 and B5 pilot guides (Thu 10 and 17 Dec), with Marketlube left out of both. Two new case studies: Proteinuts (packaging and store), or first a clinic, jeweller, salon or fashion client if one exists; then Moto Craze | Google's AI guide puts first-hand, original content first (May 2026). Packaging, FMCG and automotive have no case study yet | Build; Founder 30 min interview per study, plus approvals | Content, Kerala |
| 2 | Day 60 (Tue 1 Dec): re-base every ranking target from tracker data; decide the SEO and software Calicut pages, Kochi (fix its wording first; it goes live by itself at 3 verified Kochi projects) and `.ae` go or no-go on proof (3+ permissioned GCC projects with verified years, 1+ hostable UAE film) | EXECUTION-PLAN §9; honest targets need real data | Founder 30 min; Build the day-60 summary | every row |
| 3 | Reviews: 8 new Google reviews by day 90 (31 Dec), from the kit's asks; report the Clutch and Justdial counts beside them | §7 | Founder | Reviews |
| 4 | Citations wave 2: GoodFirms, DesignRush, TopDevelopers, Crunchbase; correct the old details on the other job boards (Indeed, Glassdoor, ccglobalcareers; jobsbrij and Creative Hut are in §5.1 #4) | 25 profiles by day 90 (§7) | Team 3 h | Citations |
| 5 | List owners: send a one-page evidence pack (verified rankings, case studies, review count) to owners of lists that rank or that AI answers use: IIDE's Kerala top 10, Noir and Blanco, Webhopers (SEO Calicut), Brewmyidea (branding Calicut), Traffictail. Never pay for a followed link; a paid listing is `rel="sponsored"` and goes in `paid-placements.csv` | Expert-chosen lists are the top AI-visibility factor (Whitespark 2026). Many lists belong to competitors, so expect 1 to 2 inclusions by day 90 | Founder or Team 3 h a month | Links, AI |
| 6 | Expert quotes and trade press: answer 2 to 4 journalist requests a week (Featured, Qwoted); send notes to Adgully, exchange4media and Social Samosa only for real news (a new mandate with client consent, a launch, an award shortlist) | Presence on industry sites and unlinked mentions rank high for AI visibility (Whitespark 2026) | Founder 1 h a week | Links, Brand |
| 7 | Kerala business website index (the first data study): pick the sample in November, measure in December. Add an AI-readiness section: does a site block AI crawlers, is its text in the first HTML, does it carry Organization markup and a profile link. Measured with plain requests, so it can be repeated | EXECUTION-PLAN §5 and §6. AI Mode works in Malayalam since Oct 2025 (Google India), a local news hook | Build 2 to 3 days; Founder 1 h | Links |
| 8 | Industries: lift healthcare, jewellery, beauty and wellness, fashion out of noindex as work arrives (#12). Until then, point the 6 posts' links to those pages at live pages | A gated page needs 2 real projects or 1 case study | Founder 10 min to list the work; Build 30 min | Kerala |
| 9 | A short "Visiting us" block on `/contact`: parking, appointment or walk-in, languages spoken, overlap with Gulf hours, GST invoices (facts the founder confirms) | Ask Maps and AI Mode answer from the profile and the site it links | Founder 15 min; Build 1 h | Map pack, Leads |
| 10 | Rituals: weekly 30 minutes; the monthly scorecard (Mon 2 Nov, Mon 7 Dec) with the AI prompt check and both AI reports; the first quarterly nine-lens audit by day 90; Lighthouse CI and the JavaScript budget ratchet in month 2; on 31 Dec, remove the `www` Search Console property if it shows no indexed pages | `scorecard.md`; `SEO-AUDIT-REPORT.md` §8; runbook §7 | Chrome 30 min a week, 1.5 h a month; Build | every row |
| 11 | `.ae` v0 (3 to 5 pages) by day 90, only if day 60 passed | EXECUTION-PLAN §2.5 | Build 12 to 20 h | UAE gate |
| 12 | Crawl polish: every sitemap URL gets a real `lastmod` or none (48 of 113 have one); `areaServed` uses place names, not country codes; drop the keyword `alternateName` on the web development Service; fix two `/work` titles that repeat their label and the 32-character title of `/work/accounts-crm-dashboard`; alt text on the 21 posters on `/ai-videos`; one or two home H2s that name the service and the place; a 150 to 250 word intro on `/case-studies/branding` (about 290 words today); `priceRange` once price bands are set | The P4 list from the 2 Oct crawl | Build 2 to 3 h | Technical |

### 5.4 Months 4 to 6 (Jan to Mar 2027; days 91 to 180)

| # | What | Why (evidence) | Who, effort | KPI |
|---|---|---|---|---|
| 1 | The data study live by month 4, pitched to Dhanam, the Mathrubhumi and Manorama business desks, KSUM, TiE Kerala and the trade press | The plan's link-earning asset | Build; Founder 2 h of pitching | Links |
| 2 | Wave 2 posts: boost vs Ads Manager, a month of Instagram, corporate video ideas, CRM cost, website redesign cost, packaging design cost; plus a new idea, "AI video or a shoot?", for the AI video page (add it to the post list first) | Every P1 pillar gets 4+ supporting posts by month 6; AI video has no post and 4 linking pages | Build; Founder approvals | Content, Kerala |
| 3 | January refreshes: A18 intake dates; the 6 posts with "2026" in the title (A1, A2, A3, A5, A7, A9) re-checked, or the year removed, by 15 Jan; B2 month 3 | Dated titles go stale | Build 2 h; Founder 20 min | Content |
| 4 | Case studies with client-approved numbers: six by month 6 (consent register asks, VONA first) | Approved numbers turn "reported by our team" into client-approved proof | Founder | Kerala, Leads |
| 5 | Local talks: offer a session to KTX Global 2027 (the 2026 edition ran 28 to 30 May 2026 at the Calicut Trade Centre, so expect late May; check for the call for speakers in January) and to the Malabar Chamber's MSME sessions; one regional press piece by month 6 | Local mentions count for AI visibility; the plan asks for 2 talks a half-year | Founder 2 to 3 h a talk | Links, Brand |
| 6 | Wikidata only when earned: once 3 independent sources write about us. Ideally someone independent creates the item; we never create our own | Wikidata's Self-promotion essay calls self-made items "strongly discouraged" | Founder 10 min a quarter to check the sources | Brand |
| 7 | Watch pages for films: once public film links arrive (#24), each film gets its own page with the film as the main content, VideoObject markup and a description. Until then Search Console may say "Video isn't on a watch page" for Bosq's three films; that is not an error | Google only considers a video for indexing when it is the main content of an indexed watch page (Google's video best practices) | Build 1 h a film | AI, Brand |
| 8 | An Indian trademark filing for "Marketlube" (classes 35 and 42) | Protects the name in India. Trademarks are territorial: the UAE needs its own filing (decide it with the day-180 gate), and the filing gives no claim on marketlube.com, which someone else holds (EXECUTION-PLAN §4.4) | Founder, with an agent | Brand |
| 9 | Day-180 UAE gate (31 Mar 2027): 2+ UAE retainers or 8+ qualified UAE leads a month for two months, 3+ permissioned UAE case studies, a named Dubai-resident person | EXECUTION-PLAN D8 | Founder | UAE gate |
| 10 | Evaluate Semrush Agency Partners (paid). Buy only if its link to us is `rel="sponsored"` (the project rule; check the page source first) and log it in `paid-placements.csv` | Its Dubai lists ranked #1 and #2 for "digital marketing agency in dubai for indian brands" (US index, 2 Oct) | Founder 30 min | Citations |

### 5.5 Months 7 to 12 (Apr to Sep 2027; days 181 to 365)

| # | What | Why (evidence) | Who, effort | KPI |
|---|---|---|---|---|
| 1 | UAE presence only if the day-180 gate passed: licence, a private office with signage, a +971 line, a video-verified profile, LocalBusiness markup on `.ae`, a Dubai location on Clutch. Qatar as a section of `.ae` once a second Doha proof exists | Ranking Dubai results carry a real Dubai address and number; no virtual addresses, ever | Founder; about AED 35 to 55k a year plus a person | UAE gate |
| 2 | Malappuram and Kochi pages only with proof (3 verified local projects each) | No doorway pages | Build 1 day a page | Kerala |
| 3 | Pepper and Foxglove 2027 entries: the new site plus 1 to 2 identity pieces | The awards Kerala buyers know; Quadcubes cites a Pepper 2025 Bronze. Entry fees go in `paid-placements.csv` (`scorecard.md` §4) | Founder; ₹15 to 45k | Links, Brand |
| 4 | The second data study | One per half-year | Build; Founder | Links |
| 5 | Pilot guides decision: merge B4 and B5 into the how-to-choose post if neither reaches the top 10 for its list search within 6 months | `SEO-BLOG-PLAN.md` §F | Build | Content |
| 6 | Knowledge panel groundwork: identical facts everywhere; `sameAs` to every profile (YouTube, and LinkedIn once confirmed) | EXECUTION-PLAN §4.4 | Build 15 min each | Brand |

### 5.6 Not doing, and why
- **More work on `llms.txt`:** it is generated from the site's data on every build and lists no gated URL (checked 2 Oct), so it stays current by itself. Google Search doesn't use it (Google's AI guide, May 2026); other assistants may.
- **Expecting FAQ results:** Google stopped showing FAQ rich results on 7 May 2026. The FAQ markup stays (harmless, and other engines read it), but there is no FAQ report to watch.
- **hreflang:** not needed with one language and one URL per search intent. Only if `.ae` serves English copies of `.in` pages, or Arabic pages ship.
- **Keywords in the profile name:** Whitespark still ranks them a top-3 map-pack factor, but Google bans them and can suspend the profile. Never.
- **A Wikidata item we create ourselves** (§5.4).
- **Yelp and Foursquare:** ChatGPT's US local cards now come mostly from Yelp (since a deal on 23 Jul 2026). Not an India play; watch what ChatGPT cites for P1 each month.
- **Pushing on Reddit or Quora:** only honest answers that say who we are.
- **Building the AI plan on LinkedIn:** its share of AI answers' sources fell from 13.8% to 4.8% between Feb and Jul 2026 on a fixed set of prompts (cloro.dev). The founder's posts stay, for buyers.
- **Google Partner badge:** it needs USD 10,000 of Ads spend across managed accounts in 90 days, a 70% optimisation score and at least half of the account strategists certified (Google Ads Help, "Google Partners program requirements", read 2 Oct 2026). Only if our spend qualifies.
- **UAE directories** (Yellow Pages UAE, Connect.ae): only with a UAE address, after D8.
- **More than 2 profile posts a month:** they barely move rankings.
- **The Change of Address tool:** it doesn't apply to `www` → apex. Keep that redirect for good (Google's site-move guide: at least a year).
- **Country subdomains, a page per district or emirate, Dubai service pages on `.in`:** doorway patterns (§8).

### 5.7 Sources for §5
- Google: [AI features guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) (15 May 2026) · [Generative AI performance reports](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) (3 Jun 2026) · [Search generative AI control](https://support.google.com/webmasters/answer/16908024) · [branded queries filter](https://developers.google.com/search/blog/2025/11/search-console-branded-filter) · [robots meta tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag) · [Googlebot file limits](https://developers.google.com/search/docs/crawling-indexing/googlebot) · [FAQ structured data](https://developers.google.com/search/docs/appearance/structured-data/faqpage) · [site moves](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) · [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) (updated 28 Aug 2026) · [Business Profile guidelines](https://support.google.com/business/answer/3038177) · [preferred image, via SEJ](https://www.searchenginejournal.com/google-clarifies-how-it-picks-thumbnails-for-search-discover/568628/) · [AI Mode in Indian languages](https://blog.google/intl/en-in/products/supercharging-search-for-india-new-languages-in-ai-mode-search-live-debuts/) (8 Oct 2025) · [video best practices](https://developers.google.com/search/docs/appearance/video)
- Bing: [AI Performance report](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) (10 Feb 2026)
- Local: [Whitespark Local Search Ranking Factors 2026](https://whitespark.ca/local-search-ranking-factors/) · [AI Overviews on local searches, SEJ](https://www.searchenginejournal.com/ai-overviews-now-answer-most-local-searches-how-to-get-your-business-cited/580757/) (22 Jul 2026, US) · [Sterling Sky on review counts](https://www.sterlingsky.ca/number-of-reviews-impact-ranking/) (30 Apr 2025) · [AI Mode vs the local pack](https://www.prweb.com/releases/local-seo-data-study-finds-28-5-of-local-pack-businesses-are-invisible-in-google-ai-mode-302796340.html) (10 Jun 2026, US) · [Ask Maps launch](https://www.macrumors.com/2026/03/12/google-maps-gemini-integration/) (12 Mar 2026) · [review policy, April 2026](https://ppc.land/google-tightens-maps-review-policy-staff-names-and-quotas-now-banned/) · [Apple Business](https://www.macrumors.com/2026/04/14/apple-business-platform-launches/) (14 Apr 2026)
- AI visibility: [Ahrefs, 75,000 brands, via The Next Web](https://thenextweb.com/news/ahrefs-youtube-mentions-ai-visibility-brand-search) (27 May 2026) · [Otterly AI citations report](https://otterly.ai/blog/the-ai-citations-report-2026/) (1 Feb 2026) · [SCALZ, directories in AI answers](https://scalz.ai/blog/agency-directories-ai-citations/) (8 Jul 2026, US) · [Steady Demand, ChatGPT local sources](https://www.steadydemand.com/chatgpts-local-results-arent-coming-from-foursquare-and-probably-never-really-were/) (21 Aug 2026, US) · [cloro.dev, LinkedIn in AI answers over time](https://cloro.dev/blog/linkedin-articles-vs-posts/) (8 Aug 2026)
- Directories and others: [TechBehemoths Awards, how it works](https://techbehemoths.com/blog/announcing-techbehemoths-awards-2025-how-it-works-faq) · [Sortlist Kozhikode](https://www.sortlist.com/digital-marketing/kozhikode-in) · [IIDE Kerala list](https://iide.co/blog/digital-marketing-companies-in-kerala/) · [Wikidata Self-promotion](https://www.wikidata.org/wiki/Wikidata:Self-promotion) · [Local Falcon pricing](https://www.getapp.com/all-software/a/local-falcon/) · [Google Partners program requirements](https://support.google.com/google-ads/answer/9702452) (Google Ads Help, read 2 Oct 2026) · [KTX Global](https://www.ktxglobal.com/) · [KTX Global 2026 dates](https://www.newsexperts.in/kozhikode-to-host-global-technology-summit-ktx-global-2026-from-may-28/) (newsexperts.in, 17 Feb 2026)

---

## 6. Content plan (summary of `SEO-BLOG-PLAN.md`)

- **Live:** 24 posts on marketlube.in, all dated 29 Sep 2026. Cadence: 2 firm posts a month, each with a first-party element.
- **Next 12 weeks (§5):** the A21 and A13 updates in week 1; B1 (15 Oct) and B3 (29 Oct); B2 with month 1 (12 Nov); B6, or `ad-film-production-process` without price bands (week of 16 Nov); A14 by 1 Dec; B4 and B5 (10 and 17 Dec). If a week slips, drop B4 and B5 first.
- **Wave 1 (launch → day 90):** B1 Next.js vs WordPress · B2 our relaunch SEO log · B3 freelancer vs agency vs in-house · B4 web design companies in Kerala (pilot guide) · B5 digital marketing agencies in Calicut (pilot guide) · B6–B9 cost posts for video, SEO, social and logo design (need price bands) · B10 Google Ads cost (needs anonymised account data) · B11 custom software cost (needs build budgets) · B12 marketing Kerala property to Gulf NRIs (needs builder detail).
- **Wave 2 (months 4–6):** boost vs Ads Manager, a month of Instagram, corporate video ideas, ad film process, CRM cost, website redesign cost, packaging design cost and more; new idea: "AI video or a shoot?".
- **Cluster rule:** every P1 pillar gets ≥4 supporting posts by month 6.
- **Internal links:** every new page gets at least 3 links from other pages within a week of going live; exact-keyword link text stays at 30% or less of internal links.
- **Link-earning assets:** first-party data studies (Kerala business website index, Calicut Business Profile audit, price survey, our own relaunch log).
- **Case studies:** 14 live on marketlube.in, plus six brand studies. Next: two new studies in 12 weeks (§5.3). Target: six with client-approved numbers (the consent register's asks, VONA first).

---

## 7. KPIs (from `SEO-EXECUTION-PLAN.md` §10; ranking targets re-based at day 60)

| Metric | 30 d (1 Nov) | 90 d (31 Dec) | 180 d (31 Mar 2027) | 365 d (2 Oct 2027) |
|---|---|---|---|---|
| Indexed share of submitted URLs (113 today) | ≥80% | ≥95% | ≥95% | ≥95% |
| Placeholder or concept URLs indexed | 0 | 0 | 0 | 0 |
| Google reviews (new since the first ask) | asks started | 8 | 18–20 | 30 |
| Brand query "marketlube" | #1 | sitelinks | knowledge panel | |
| Calicut P1 queries in top 10 | | 1–3 | 3–6 | 6+ |
| Kerala queries in top 10 | | 0–1 | 2–4 | 6–10 |
| Profiles and citations live | 15 | 25 | 30 | 35 |
| Editorial followed referring domains | 3 | 8 | 15 | 25–30 |
| Organic leads a month (form, WhatsApp conversation, call; logged in the register) | baseline | 3–8 | 10–20 | 25–40 |

- **Review pace:** from November, the first full month of asks, at least 2 new reviews every month, and never 3 weeks without one. A business goal, never a per-person quota (Google's April 2026 review rule; `reviews-kit.md`). If the profile already holds Google reviews (magicpin shows 4.9 from 59; its source is unknown), the targets still count new ones.
- **Tracked from now, targets set on day 60:** the map pack (the organic tracker's local-pack position from Kozhikode now; the 7×7 grid on the six local queries from day 60 per D9, or earlier if Local Falcon is bought); impressions in Search Console's generative AI report; Copilot citations in Bing's AI Performance report; the ten AI prompts, with the targets already in `ai-prompts.md` §5 (P7 answered correctly in 3 of 5 assistants by month 3; Marketlube named for P1 or P5, or the website cost post cited for P10, by month 6).
- These are estimates, not promises. `docs/launch/scorecard.md` mirrors this table.

**Rituals:** weekly 30 minutes (Search Console, its AI report, reviews, 404s, uptime, Vercel usage) · weekly founder input hour · monthly audit scorecard (first Monday: the ten AI prompts, Bing AI Performance, the competitor watch) · quarterly nine-lens audit.

---

## 8. Rules we don't break

No doorway pages or place lists without local proof · no fake, incentivised or coached reviews · no placeholder content on a live page · no fake Dubai address · no invented metrics, testimonials or logos · no self-ranked "#1" lists · no paid followed links · no keywords in the Business Profile name · client credits are a request, never a condition · no Wikidata item we create ourselves · the hero text is never hidden behind animation · no em dashes in copy · "growth partner", never "studio" · one intent, one URL.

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
| `CUTOVER-RUNBOOK.md` | Access inventory, launch checks, hosting, rollback, profile fixes, the launch log |
| `PENDING-FROM-FOUNDER.md` | Every open founder item with its default; the 3 Oct agenda at the top |
| `FOUNDER-CHECKLIST.md` | Everything asked for, with status |
| `CONTENT-AUTHORING.md` | How to add a post, project or case study without breaking the lint |
| `docs/launch/` | The working packs: profile copy (`gbp-pack.md`), NAP and citations (`nap.md`, `citations.csv`), reviews (`reviews-kit.md`, `reviews-log.csv`), rank tracker, scorecard, links and paid-placement ledgers, IndexNow |
| `docs/research/ai-prompts.md` | The ten AI prompts and the monthly log |
| `docs/drafts/`, `docs/proposals/blog-proof-links.md` | Posts, updates and links waiting for the author's approval |

**Updating this file:** refresh sections 1, 3 and 4 at every push and after every founder answer; move items from 4 to 2 as they close; tick §5 rows as they ship and add new findings to the right tier; keep the date at the top current.
