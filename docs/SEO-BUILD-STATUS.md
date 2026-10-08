# SEO build status: Phase B

**What this is:** the live status of every Phase B item (`SEO-BUILD-BRIEF.md` A1–A14 and B1–B8, plus the extra "X" items the task matrix added), the log of decisions taken while the founder was asleep, the environment variables the site reads, the JavaScript budget, and how to build and check the site in live mode.

**Single writer:** the docs group maintains this file. Other groups report in `docs/progress/phase-b-<group>.md`, and their results are copied here. The last section, "Final gates", is written by the gates run.

**Last refreshed:** 30 Sep 2026, 22:40 IST, by the H22 Phase B catch-up (FOUNDER-CHECKLIST H22), after push 3. §1, §2, §3 and §7 are current; §8 keeps the 02:20 gates run as the record it was, and §8.5 has the push-3 and H22 state. (Previous refresh: 01:35, from the group progress files, the verifier reports, the working tree and the dev server.)

Status words: **done** (in the working tree and checked by its group) · **in progress** · **not started** · **blocked** (waiting on a founder fact, named in the row) · **patch sent** (the fix is written but sits outside the owning group's files, so the lead applies it).

---

## 1. Cutover go/no-go (audit launch-blockers L1–L10)

The DNS cutover (`CUTOVER-RUNBOOK.md` §5) starts only when every row is **go**.

| # | Blocker | Code side | Founder side | Go? |
|---|---|---|---|---|
| L1 | Placeholder purge | Testimonials, openings, concept projects and concept stores hidden when live (A1a–c). The SEO lint fails a live build that contains any of them (A1d, in B2). The showcase guard patch was applied 30 Sep 02:40 | Consented quotes and real openings are optional: without them the site ships with none | **go** (gates 02:40; push-3 LIVE lint 21:05) |
| L2 | Real authors | Registry, Person schema, byline, provenance → `/editorial-policy`. All 24 posts re-bylined (21 Althameem, 3 Fidal); the `team` persona is deleted | Byline mapping approved by the founder, 7 Oct 2026 (PENDING #26); photos and LinkedIn optional | go |
| L3 | Entity graph | `@graph` with fixed `@id`s, logo, `hasMap`, `legalName`, `foundingDate`, `sameAs` (A4a–c). NAP (A5a–c) | Confirm the registered legal name (PENDING #19) | code go, fact open |
| L4 | Indexing controls | robots, noindex header, host rule, `/dev` 404 (A6) | — | **go** (G3–G5 passed) |
| L5 | Measurement | GA4, Clarity, consent, attribution and lead register wired to env vars (A7a–b) | **GA4 ID, Clarity ID, Resend key + verified sender, lead-register URL, Search Console + Bing access, one real test lead** | **no-go until the founder's items arrive** |
| L6 | Hosting | — | Decided: Hobby, accepted risk. Uptime monitor + 24-hour Pro runbook in `CUTOVER-RUNBOOK.md` §8 | go once the monitor exists |
| L7 | Google Business Profile | — | Claim and verify the existing listing | runs in parallel; does not block DNS |
| L8 | Keyword owners and the software rename | Rename done (A10a–c); pillar titles verbatim (A9); industry titles (X-6). The combined `/ai-videos` title patch was applied 30 Sep 02:40 (X-5), and since H22 every proof page has its own SEO-KEYWORDS row (DiYES, TasHeel, Willmount, the brand studies) | — | **go** |
| L9 | Proof gates in code | Gates, registry, noindex on four industries and on Kochi, Qatar and Riyadh (A8a–c) | Client cities (unlocks A13; not needed for DNS) | go |
| L10 | Cutover runbook | `CUTOVER-RUNBOOK.md` written (A14c) | Fill in the access inventory (§2), name the on-call person, lower the TTL at T-24 h | go once the inventory is filled in |

Also required before DNS (runbook §4.1): the gates run passes on a clean live-mode build of the commit being shipped. The other two conditions are closed: deploys go through GitHub, so Vercel builds with `docs/` present (§7 patch 6 superseded, H21), and `/api/contact` answers `HEAD` with 204 (§7 patch 5, G15).

---

## 2. Item status

### A. Blocks the DNS cutover

| Item | Sub-item and owner | Status | Evidence / what's left |
|---|---|---|---|
| **A1** Placeholder purge | A1a content: testimonials, openings, concepts and concept stores switch on `IS_LIVE` | done | `testimonials.ts`, `company.ts`, `projects.ts`, `ecommerce.ts` |
| | A1b pages-catalog: home proof slot without quotes ("See the work" → `/case-studies`); the ZAJEL concept screen swapped for the accounts dashboard when live | done (showcase guard applied 30 Sep 02:40) | |
| | A1c pages-people: `/careers` with no openings, general application only | done | |
| | A1d seo-infra: live builds fail if a concept project, placeholder quote, placeholder opening or concept store appears in any HTML | done | `scripts/seo-lint.mjs` (live-only check) |
| **A2** Real authors | A2a content: registry, 24 posts re-bylined (`fidal-p`: branding-cost-india, packaging-design-kerala-gulf, rebrand-vs-refresh; `althameem-ali`: the other 21), `team` deleted, validator enum = the two keys | done | `node scripts/validate-posts.mjs` → all 24 pass (checked 30 Sep, docs group) |
| | A2b seo-infra: `BlogPosting.author` → `Person` by `@id`; `blog.ts` reads `AUTHOR_KEYS` | done | |
| | A2c pages-people: byline, author box, provenance line → `/editorial-policy` | done | |
| **A3** Person page | A3a pages-people: `/people/althameem-ali`, Person (layout graph) + ProfilePage, founder-profile title while `rankingProof: false`, Clarix/Xale/ReelsBuddy as company work (checked vs reported) | done | Title "Althameem Ali, Co-founder of Marketlube, Calicut" (dev server, 30 Sep) |
| | A3b pages-catalog: link from `/services/seo`; `/about` founders block links to it (pages-people) | done | |
| **A4** Entity graph | A4a seo-infra: `siteGraph()`, fixed `@id`s, logo ImageObject, `legalName`, `foundingDate`, `sameAs` (Clutch, Maps), `hasMap` | done | Rich Results Test at cutover (runbook §6.2) |
| | A4b pages-catalog, A4c pages-people: page nodes reference the `@id`s; duplicate Organization and ProfessionalService nodes removed | done | |
| **A5** NAP | A5a content: locality "Kozhikode", 673014, geo 11.2478273, 75.8341349, `site.nap` · A5b footer · A5c privacy, terms, contact | done | Street wording to match the claimed Maps listing (PENDING #21) |
| **A6** Indexing controls | seo-infra: robots disallows `/api/` and `/admin` only; noindex header when not live; **host rule** keeps `*.vercel.app` noindex when live; `/dev/*` 404 (Phase A) | done | `next.config.ts` (`missing` host `marketlube.in`) |
| **A7** Measurement and leads | A7a seo-infra: GA4 + Clarity after consent, consent banner, "Cookie settings", verification metas · A7b pages-people: first-touch attribution, lead id, lead register via `LEAD_WEBHOOK_URL`, privacy policy (consent under DPDP 2023 and UAE PDPL), Clarity masking on the form. Register row since the contact redesign (30 Sep 2026, form "pick-v1"): id, time, market (guessed from the phone code, then the email ending, or `not-given`), services (grow / brand / build / not-sure; old slugs from stale tabs pass through), budget (`not-given`), attribution, name, email (or `not-given`), phone (or `not-given`), emailed, then the new market_from, reply_on and form. Every column is always present | done (inert until the IDs are set) | `src/components/analytics/*`, `src/app/api/contact/route.ts` |
| | Founder: IDs, keys, sender, a real test lead | **blocked (founder)** | PENDING-FROM-FOUNDER #1, #2, #30 |
| **A8** Proof gates | A8a seo-infra: `gates.ts`, `indexable.ts`; sitemaps and `llms.txt` read the registry · A8b content: `gate: "local-proof"` on Kochi, Qatar, Riyadh; `locationVerified` unset everywhere · A8c pages-catalog: pages use the gates | done | 8 industries indexed; healthcare, jewellery, beauty-wellness and fashion-textiles noindex |
| **A9** Retitles and H1 kickers | A9a content: six pillar titles verbatim from KEYWORDS §1.2, video keyword "video production company kerala", all 14 kickers = keyword + the title's place, 7 new descriptions (149–160) · A9b pages-catalog: rendering | done | Titles 54–60 with suffix, one H1 each (content group, dev server) |
| **A10** Software rename | A10a content (slug + type) · A10b pages-catalog (slug-keyed maps, nav) · A10c seo-infra (308 backstop) | done | `/services/custom-software-development` 200; `/services/portal-development` 308 → it |
| **A11** App development gated | A11a `indexable: false` + gate note · A11b nav filter · A11c noindex + footer | done | robots "noindex, follow"; out of nav and sitemap |
| **A12** Dubai hub | A12a content: title "Digital Marketing Agency in Dubai for Indian Brands" (absolute, 51), "We have no Dubai office", engagement-model H2s, no area lists on any market without an office; the Kerala page keeps "Calicut · Kochi · Wayanad" (each has a named project; client locations unverified, PENDING #23) · A12b pages-catalog: H2 rendering | done | |
| **A13** Two Calicut pages | — | **blocked (founder): client cities** | Not built by decision (§3 D-9) |
| **A14** Cutover checks | A14a pages-people: `/blog/page/1` not generated · A14b seo-infra: `www` → apex and `/blog/page/1` → `/blog` in code · A14c docs: runbook, old-URL map | done (prep) | The live `curl` run happens on cutover day (runbook §6.1) |

### B. First 30 days (built now where possible)

| Item | Owner | Status | Notes |
|---|---|---|---|
| **B1** `updated?`, `lastmod` only when real, one `urlset()`, one indexable registry | content + seo-infra | done | `src/lib/sitemap.ts`, `src/lib/indexable.ts` |
| **B2** SEO lint in the build | seo-infra | done, passing | `npm run build` = validator → dash check → `next build` → lint. The `/ai-videos` failure closed with the X-5 patch (02:40). Push-3 LIVE build (30 Sep 21:05): 123 pages, 113 sitemap URLs, "all checks passed". Since H22 the lint also recounts "Brands partnered" from the build (D-20) |
| **B3** OG images for services, industries and markets | og (+ seo-infra) | done | 32 cards built and prerendered; the `buildMetadata` patch was applied, so services, industries, markets and posts show their own cards. H22 added 1200 × 630 JPEG share cards where the page image was WebP (LinkedIn shows no WebP og:image): the 14 case studies already had them; now also the branding hub, the 6 brand studies and `/ai-videos` (D-22) |
| **B4** Project dates (year only, no invented `datePublished`) | seo-infra + pages-catalog | done | CreativeWork `dateCreated` = year |
| **B5** VideoObject only for full films | content + seo-infra | done in code | No VideoObject from YouTube `film` data yet; /ai-videos marks up its 15 AI films through their Drive players. YouTube IDs of public films: PENDING #24 |
| **B6** JavaScript budget per route type | seo-infra (measured) + docs (§5) | done | Phase B adds ≈ 2 KB gz per route (analytics runtime, live only) |
| **B7** `seo` project category | content + pages-catalog | done | Clarix and Xale on `/work` link to their case studies. ReelsBuddy is left out: no industry fits, and `industry` is required |
| **B8** `docs/CONTENT-AUTHORING.md` | docs | done | |

### X. Extra items from the task matrix

| Item | Owner | Status | Notes |
|---|---|---|---|
| X-1 `IS_LIVE` helper | seo-infra | done | `src/lib/env.ts` (`computeIsLive`, `IS_LIVE`, `CANONICAL_HOST`) |
| X-2 `llms.txt` from the registry | seo-infra | done | Master NAP, founders, countable stats, editorial policy |
| X-3 Company stats relabelled | content (a), pages-catalog (b), pages-people (c) | done | `site.stats`: 26 portfolio projects · 30 brands partnered (recounted in H22, D-20) · since 2022 · 14 services. Since 1 Oct 2026 (evening) one projects number site-wide, derived in `src/content/stats.ts`; no project is held back (founder, 20:04), so `HELD_PROJECTS` is gone. The lint checks "Portfolio projects" against the count from the project data, the `/work` grid and every page that prints it, and "Brands partnered" = the client brands the build shows. Old values in `legacyStats` behind `SHOW_LEGACY_STATS = false`. **Since 8 Oct 2026 (D-26, work plan 2.3):** "Portfolio projects" counts every card in `/work`'s Real work grid, each a page of real work (projects with a page of their own, case studies, brand books, the AI films page; never a concept or the Welt proposal): 39, from `src/lib/portfolio.ts` `countedEntries()`. It is never typed: `site.ts` keeps only the label, and a new case study or brand book raises it by itself (the lint recounts it from the data and the build) |
| X-4 Home capsule names web, video, branding, software, performance (D2) | pages-catalog | done | Kicker keeps the title's place: "Calicut (Kozhikode)" |
| X-5 `/case-studies` and `/ai-videos` titles (KEYWORDS §1.1) | pages-catalog | done (the `/ai-videos` patch was applied 30 Sep 02:40; the notes below are the history) | Apply `scratchpad/tv/ai-videos.catalog-plus-idfix.patch` (no group owns `src/app/ai-videos`), **not** `catalog-patches/ai-videos.patch` on its own: that one leaves `CollectionPage.about` as a bare `@id` the page never declares, and the lint fails on it. The combined patch adds a named reference (type, `@id`, name, URL). Checked: build exit 0, "seo-lint: all checks passed". The lint fails until it is applied |
| X-6 Industry titles, keywords and kickers (KEYWORDS §1.4) | content | done | Descriptions 148–160 |
| X-7 `/editorial-policy` | pages-people | done | Title 59 with suffix, description 156 |
| X-8 FAQPage only for informational answers | content (a: tags) + seo-infra (b: markup) | done | `informational: true` on 35 service, 12 location, 33 industry and 2 home FAQs; post FAQs are all marked up |
| X-9 Real post dates | content | done | All 24 posts `date: "2026-09-29"`: the files were created 28 Sep, and the first public deploy (the review link) was 29 Sep. No `updated` |
| X-10 Public email `hello@marketlube.in` | docs (+ B2 lint rule) | code done; off-site profiles open | Checklist in `CUTOVER-RUNBOOK.md` §12 |
| X-11 Hobby as an accepted violation | docs | done | `CUTOVER-RUNBOOK.md` §8. Proposed wording for PRACTICES §13 and D12 in §7 |
| X-12 This file, the FOUNDER-CHECKLIST PHASE B table, PENDING-FROM-FOUNDER | docs | done (refreshed as groups report) | |
| X-13 `/about` | pages-people | done | Title "About Marketlube: Our Story, Team and Office" (absolute, 44); one Organization; founders block links to the person page |

---

## 3. Decisions log (defaults applied while the founder was asleep)

Each default is reversible. The "restore" column says how.

| # | Decision | Rule behind it | Restore / unlock |
|---|---|---|---|
| D-1 | **Hosting stays on Vercel Hobby.** Recorded as an accepted terms violation, with uptime alerts on the founder's phone and a 24-hour Pro-upgrade runbook | Founder, 29 Sep; PRACTICES §13 condition | `CUTOVER-RUNBOOK.md` §8.4 |
| D-2 | **Pepper Awards skipped for 2026**; plan 2027 entries | Founder, 29 Sep; AUDIT §4 (the new site is not eligible) | — |
| D-3 | **Authors:** `althameem-ali` (Althameem Ali, "Thameem") and `fidal-p` (Fidal P), both "Co-founder, Marketlube". Name and title ship; photos and LinkedIn later | Founder, 29 Sep; D5; PRACTICES §4 | Add `image` / `sameAs` in `site.ts` |
| D-4 | **Only Althameem has a person page** (`/people/althameem-ali`). Fidal's author link goes to `/about#fidal-p` | PRACTICES §2.6 and KEYWORDS §0.3 ("one person page") | Add `page: true` for Fidal only if a distinct intent appears |
| D-5 | **Person page ships as a founder profile**, title "Althameem Ali, Co-founder of Marketlube, Calicut". No "SEO Expert" while `rankingProof: false` | PRACTICES §2.6; KEYWORDS §1.1 | Set `rankingProof: true` once the Clarix, Xale and ReelsBuddy screenshots are linked → title "SEO Expert in Kerala: Althameem Ali, Calicut" |
| D-6 | **No consented testimonials → the quote block is hidden on the live site.** The home slot shows a "See the work" block linking to `/case-studies` | PRACTICES §1.3 and §12; brief A1 | Add consented quotes (`placeholder: false` + consent) to `testimonials.ts` |
| D-7 | **No real openings → `/careers` lists none** and offers the general application path only | KEYWORDS §1.1; PRACTICES §1.3 | Add roles to `realOpenings` in `company.ts` |
| D-8 | **₹12Cr+ and 96% are unevidenced → the live site shows countable labels:** 24 published projects · 23 brands · since 2022 · 14 services (since 30 Sep 2026: 23 published projects, after the Kursii films page was retired, and 30 brands, D-20; on 1 Oct 2026, 22 published projects and 29 brands while Furnixr was on hold; since 1 Oct 2026 evening: **26 portfolio projects and 30 brands**, one projects number site-wide from `src/content/stats.ts`, with no project held back, founder 20:04; since 8 Oct 2026: **39 portfolio projects**, every card of the `/work` Real work grid, D-26). The old values are kept in `legacyStats` behind `SHOW_LEGACY_STATS = false`. (The brief's example said 22 projects; the content group counts 24 because Clarix and Xale are now SEO projects on `/work`. The gates run checks the number against the live `/work` count) | AUDIT §6.3; PRACTICES §1.3 ("a changed label is a new claim") | Evidence the numbers, then flip the flag |
| D-9 | **Client cities unknown → the two Calicut pages (A13) are not built.** No project has `locationVerified: true`; city gates stay closed | PRACTICES §2.4; KEYWORDS §1.3 | The founder confirms cities in `real.ts` → build A13 |
| D-10 | **GA4 and Clarity IDs missing → tags wired to `NEXT_PUBLIC_GA4_ID` / `NEXT_PUBLIC_CLARITY_ID`** and inert until set. First-touch attribution (sessionStorage, no cookie) still runs on live so leads carry their source | Brief A7; PRACTICES §9 | Set the env vars and rebuild |
| D-11 | **Resend missing → the Phase-A fallback stays:** without `RESEND_API_KEY` the form answers 503 and offers the brief pre-filled on WhatsApp or email (never a fake "sent"). Sender and recipient come from `CONTACT_FROM_EMAIL` / `CONTACT_TO_EMAIL`. Since 30 Sep the form asks for a WhatsApp number or an email (one is enough): a WhatsApp-only lead has no replyTo, and its email carries "WhatsApp only" in the subject and a "Reply on WhatsApp" link. The register row keeps every column (see A7) | Brief A7 | Set the env vars |
| D-12 | **Public email = `hello@marketlube.in` everywhere**, never a Gmail. The code is clean; off-site profiles are a founder checklist | EXECUTION-PLAN §0 and §4.3 | Runbook §12 |
| D-13 | **One live/review switch:** `IS_LIVE = VERCEL_ENV === "production" && NOINDEX !== "1"`. Concepts and placeholders are hidden when live and visible on the review copy and previews; the noindex header, robots meta and analytics follow the same switch | PRACTICES §5.2 ("concept projects do not ship to production") | `src/lib/env.ts` |
| D-14 | **`marketlube.in` joins the review project** (`marketlube-redesign`). At cutover `NOINDEX` is deleted from Production; the review alias stays noindex through the host rule. Afterwards concepts are reviewed on preview deployments | PRACTICES §5.2; runbook §3 | — |
| D-15 | **On call for the cutover:** Althameem Ali (he holds the only Vercel Hobby login); backup Fidal P | PRACTICES §10 | The founder can rename |
| D-16 | **Gated and noindex at launch:** `/services/app-development` · `/industries/{healthcare, jewellery, beauty-wellness, fashion-textiles}` · `/digital-marketing-agency-{kochi, qatar, riyadh}` · the Welt brand proposal. (`/case-studies/zajel` was on this list until the founder approved its publication on 30 Sep 2026, H9: it is indexable and linked since push 3) | KEYWORDS §1.2, §1.4, §1.5; PRACTICES §2.4 | Supply the proof each gate names |
| D-17 | **Software pillar slug renamed before launch** (`portal-development` → `custom-software-development`), with a 308 in code as a backstop although the old URL was never public | D3; KEYWORDS §1.2 | — |
| D-18 | **Blog bylines:** Fidal P on the three branding and packaging posts, Althameem Ali on the other 21; approved by the founder on 7 Oct 2026 (Fidal P also on the five wave-3 packaging posts). **Blog dates:** all 24 posts are dated **29 Sep 2026**. The files were created on 28 Sep, and the review link that went public on 29 Sep is their first public day; the earlier Aug–Sep dates were invented. If the founder counts only marketlube.in as "public", the cutover commit can move them to the cutover day | PRACTICES §3 (real dates only); §4 (the byline is whoever supplied and approved); CONTENT-AUTHORING §6 | PENDING-FROM-FOUNDER #26; runbook §5 step 1 |
| D-19 | **GA4 data retention must be set to 14 months** in the GA4 admin, to match the privacy policy | Privacy policy (A7b) | Founder, when the property is created |
| D-20 | **"Brands partnered" = 30 since 1 Oct 2026 evening** (30 from H22 on 30 Sep 2026, 29 for a few hours on 1 Oct while Furnixr was on hold, 23 before H22, the old site's figure; the founder lifted every project hold at 20:04, so Furnixr counts again). It counts the client brands the live build shows as ours: the client of every `/work` page, case study and brand study in the sitemaps plus the "For <brand>" film credits on `/ai-videos`; 29 are named and the Branch Accounts CRM's client is withheld but has its own page. Xale and ReelsBuddy (ours), the mixed Brand Reels and the Welt proposal don't count. The lint recounts it from every build and fails when `site.ts` differs, in both stat sets | PRACTICES §1.3 (a label must stay true); standing rule "no invented facts" | If the founder states a larger all-time client count with evidence, change the lint rule to a floor (the stat may not be lower than the named count) |
| D-21 | **Evergreen's main project is "Video Production", at `/work/evergreen-video-ads-print`** (H22). Its primary category was `branding`, so the title read "Evergreen: Brand Identity for Construction & Interiors", but no identity work is claimed (the founder's scope: videos, marketing, social, ads, Google Workspace, alongside the print). Primary category → `video`; the secondary categories and services are unchanged; the old slug 308s to the new one in `next.config.ts` (a pre-launch rename is free, PRACTICES §2.2). The home wall's "Social campaign" tile now opens `/work/evergreen-social` | Standing rule "only claim what we did"; PRACTICES §1.3 | Revert the category and remove the redirect |
| D-22 | **Share cards are 1200 × 630 JPEGs wherever the page image is WebP** (H22): the branding hub (four covers, 2 × 2), each brand study (its cover) and `/ai-videos` (the first film's poster), made with `scripts/agent-tools/share-cards.mjs`. LinkedIn does not render a WebP `og:image` and WhatsApp documents only JPEG and PNG. **VONA's card and its Article image** now show three of our Meta ad frames on VONA's red (the `share` field in `case-studies.ts`), because its hero is vonasod.com, VONA's own site | PRACTICES §3; standing rule "only claim what we did" | Point the pages back at the WebP covers |
| D-23 | **IndexNow key file in `public/`** (`07ad96a8e4dfed8de119c2c6bdb31895.txt`, H22). The key is public by design (it proves host ownership); nothing is submitted until the cutover, and `scripts/agent-tools/indexnow-submit.mjs` refuses a live run while marketlube.in is not the new site | `docs/launch/indexnow.md`; runbook §6.4 | Delete the file |
| D-24 | **Blog posts link the case studies only after the author approves** (H22, N12): the sentences and links for 8 posts are a patch in `docs/proposals/blog-proof-links.patch` (validator and dash check pass on the patched copies); the live posts are unchanged | EXECUTION-PLAN D10; PRACTICES §4 (the byline approves) | Apply the patch after approval (`docs/proposals/blog-proof-links.md`) |
| D-26 | **"Portfolio projects" counts pages of work, not project entries (8 Oct 2026, work plan 2.3, branch `fix/work-21`)**: `/work` now shows every piece of work the site publishes, one card per page (19 projects with a page of their own, 14 case studies, 5 brand books, the AI films page), so the number every page prints is the length of that grid, 39 (27 before). It is a re-count of work already on the site, not new work: Bosq's films, the Clarix and Xale SEO results and the five chapter pages (Skymark website and reels, Hiline website, Big Deals and Willmount social) show through their case study's card, and the Welt proposal sits in its own row, never counted. The number is derived from `src/lib/portfolio.ts` and never typed (founder, 8 Oct 2026: it rises by itself, to 40 and 41 when the Drillshore and Zealous case studies merge); the SEO lint recounts it from the data and the build, checks the `/work` CollectionPage lists the grid's cards in order, and fails if a number is typed back into `site.ts`. If the Business Profile or LinkedIn copy quotes "27 projects", it changes there by hand | PRACTICES §1.3 ("a changed count is a claim"); founder's defaults for the /work plan (8 Oct 2026) | `FOLD_STORY = false` in `src/lib/portfolio.ts` brings the five chapter pages back as cards (44); counting project entries only means `countedEntries()` filtered to `kind === "project"` |
| D-25 | **No AI-referrer tag in the lead attribution (N23, optional, not built).** The lead register already records the referrer host (chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai) and the `utm_source` ChatGPT adds to its links, and GA4's "AI assistants" channel group covers analytics (`docs/launch/measurement-setup.md`). A tag would change the lead route and the register script's source rule together, a week before launch, for no new information | EXECUTION-PLAN §7; PRACTICES §8 | Add a medium "ai assistant" in `sourceOf()` (`src/app/api/contact/route.ts`) and the same rule in `docs/launch/lead-register.gs` |

---

## 4. Environment variables

`NEXT_PUBLIC_*` values are inlined **at build time**, and `IS_LIVE` is read at build time for static pages. **Any change needs a fresh production build**, not only a restart.

| Variable | What it does | Read in | If unset | Where to set it |
|---|---|---|---|---|
| `VERCEL_ENV` | Set by Vercel: `production` / `preview` / `development` | `src/lib/env.ts`, `next.config.ts` | Local builds count as not live (review mode) | Automatic. Set `VERCEL_ENV=production` by hand only for local live-mode builds (§6) |
| `NOINDEX` | `1` = review copy: not live, noindex, concepts visible | `src/lib/env.ts`, `next.config.ts` | Live (when `VERCEL_ENV=production`) | `marketlube-redesign` Production = `1` **until cutover**, then delete (runbook §5 step 2) |
| `NEXT_PUBLIC_GA4_ID` | GA4 measurement ID (`G-…`); tag + consent banner | `src/components/analytics/Analytics.tsx`, Footer ("Cookie settings") | No GA4, no banner (unless Clarity is set) | Production |
| `NEXT_PUBLIC_CLARITY_ID` | Microsoft Clarity project ID | same | No Clarity | Production |
| `NEXT_PUBLIC_GSC_VERIFICATION` | `google-site-verification` meta content | `src/app/layout.tsx` | No meta. The **domain property** verifies by DNS TXT, so this is only needed for a URL-prefix property | Production (optional) |
| `NEXT_PUBLIC_BING_VERIFICATION` | `msvalidate.01` meta content | `src/app/layout.tsx` | No meta (Bing can import from Search Console instead) | Production (optional) |
| `RESEND_API_KEY` | Sends lead emails | `src/app/api/contact/route.ts` | Form answers 503 → WhatsApp/email fallback; nothing is lost | Production |
| `CONTACT_FROM_EMAIL` | Sender on the Resend-verified domain, e.g. `Marketlube Website <leads@marketlube.in>` | same | Resend's test sender (delivers only to the Resend account owner) + a one-time warning in the logs | Production |
| `CONTACT_TO_EMAIL` | Inbox for leads | same | `hello@marketlube.in` (`site.email`) | Production |
| `LEAD_WEBHOOK_URL` | Lead register endpoint (e.g. a Google Sheet Apps Script URL); one row per lead with source, UTM, referrer, market (guessed), reply channel and form version (row shape in A7 and the route's header comment) | same | Email only, no register row. On Hobby the logs last 1 hour, so set this | Production |
| `CONTACT_DEV_ECHO` | `1` = log leads without sending (local only; ignored in production builds) | same | — | Never on Vercel |

---

## 5. JavaScript budget per route type (B6)

**Method** (seo-infra, 30 Sep 2026): a live-mode production build (`VERCEL_ENV=production`, no `NOINDEX`). For each route, sum the `<script src>` files in the prerendered HTML, each gzipped with `-9`. The same method on the Phase-A final build gave 289–310 KB, so Phase B adds about 2 KB gz per route: the analytics runtime, rendered on the live site only.

**The ceiling** is the Phase B number. A release may exceed it by at most 3 KB gz (noise) without a written reason. When a release comes in lower, the lower number becomes the new ceiling (PRACTICES §5.1: "measured per route type and ratcheted down"). Compare like with like: the table in `docs/progress/final-perf-after.md` (≈ 250 KB) used a different method.

| Route type | First-load JS, KB gz (ceiling) |
|---|---|
| Home `/` | 311.5 |
| Portfolio index `/work` | 308.0 |
| Market page (`/digital-marketing-agency-*`) | 300.2 |
| Service pillar | 295.8 |
| Brand study | 295.8 |
| Project (`/work/<slug>`) | 295.0 |
| Case study | 294.7 |
| Blog post | 294.6 |
| Industry | 294.1 |
| Person page | 293.1 |
| Blog index | 292.9 |
| Contact (the form chunk loads after hydration) | 292.1 |
| Legal pages | 291.0 |

CSS note (contact redesign, 30 Sep 2026): `/contact` also loads the need blocks' CSS module as a third render-blocking stylesheet (3.6 KB raw, 1.0 KB gz). Accepted: folding it into globals.css would add about 1 KB gz to every route to save one request on this one. Revisit if Lighthouse mobile LCP on `/contact` regresses.

**CSS split (1 Oct 2026, r3-D-1; deferred from r2-D-20).** Every route but `/contact` and the legal pages loaded one merged CSS file, 94 KB raw (14.5 KB gz), render-blocking, holding every page section's CSS module (the home showcase on a blog post). Cause, from LIVE §6 snapshot builds (`scratchpad/fix/r3d/css-*.txt`): Turbopack 16.2 merges the module CSS of routes that share a module, transitively, up to about 100 KB. The closing card alone was not it (a build with the card stubbed out still made one 92.5 KB file); the slider, living-capture and card modules, which run on almost every route, were. Fix: `work-slider.css`, `site-scroll.css` and `cta.css` are now global CSS that `src/app/layout.tsx` loads after globals.css (class names prefixed `ws-`, `ss-`, `cta-`; the `*.classes.ts` maps keep the module keys, so call sites are unchanged). Render-blocking CSS per route, KB gz, before → after: `/work`, market pages, person page, `/careers` 51.9 → 39.6; `/about` 51.9 → 39.9; case studies, brand studies, `/work/<slug>`, `/case-studies` 51.9 → 44.3; home, blog, industries, `/ai-videos` 51.9 → 48.1; service pillars 51.9 → 52.8 (they use home and case-study sections); legal pages 37.3 → 39.6 and `/contact` 38.3 → 40.6 (the new 2.3 KB gz global file). **Follow-up (C's files):** the blog cover and Rise modules still tie blog and industry pages to the home chunk; the same move for them (`scratchpad/fix/r3d/patch-for-C-blog-cover-rise-global.diff`, built and measured) takes blog posts to 40.3 and `/blog` and industries to 39.9. Neither `cssChunking` nor `inlineCss` helps (P16).

Where to cut next (B6's rule that smooth-scroll and scroll-animation libraries load only where they are needed): every route carries ≈ 290 KB before its own code, so the shared layout bundle is where the next ratchet comes from. The gates run re-measures in §8.

**Re-measured 30 Sep 2026, 22:05 (H22, gap item N20; push 3 plus the H22 changes, LIVE snapshot build, same method, `scratchpad/h22/js-budget.mjs`):**

| Route type (page measured) | Ceiling above | Now, KB gz | Change | Verdict |
|---|---|---|---|---|
| Home `/` | 311.5 | 318.9 | +7.4 | over the 3 KB band: written reason below |
| Portfolio index `/work` | 308.0 | 308.8 | +0.8 | inside the band |
| Market page (`/digital-marketing-agency-dubai`) | 300.2 | 305.8 | +5.6 | over: reason below |
| Service pillar (`/services/web-development`) | 295.8 | 300.4 | +4.6 | over: reason below |
| Brand study (`/case-studies/branding/damascas`) | 295.8 | 291.4 | −4.4 | lower: new ceiling 291.4 |
| Project (`/work/kursii-seating-brand-identity`) | 295.0 | 299.5 | +4.5 | over: reason below |
| Case study (`/case-studies/xale`; VONA the same) | 294.7 | 301.2 | +6.5 | over: reason below |
| Blog post (`/blog/zoho-crm-vs-custom-crm`) | 294.6 | 290.1 | −4.5 | lower: new ceiling 290.1 |
| Industry (`/industries/education`) | 294.1 | 294.7 | +0.6 | inside the band |
| Person page | 293.1 | 293.7 | +0.6 | inside the band |
| Blog index | 292.9 | 288.1 | −4.8 | lower: new ceiling 288.1 |
| Contact | 292.1 | 293.3 | +1.2 | inside the band |
| Legal pages (`/privacy-policy`) | 291.0 | 292.1 | +1.1 | inside the band |
| `/ai-videos` · `/case-studies` hub (not in the table above) | — | 289.5 · 300.5 | — | first measurement |

**Written reason for the five over the band:** they are the route types that carry push 3's founder-requested motion: the work sliders and home rotation (H14), the closing asking card on about 18 route types (H16) and the living website captures (H19). H22 added no client JavaScript (metadata, content and a footer link only). **New ceilings from this build:** the numbers in the "Now" column for those five, and the three lower ones above; the rest keep theirs. The first ratchet target is the shared slider and capture code: it should load only on routes that show a slider in the first screens, which H23's performance pass and push 4 can decide with before/after traces. Lighthouse for these templates is H23's run (the design verifier saw about 4 s simulated LCP on the case-study template; the `/ai-videos` Save-Data and ZAJEL phone-loop items are in H23's list).

## 6. How to build and check the site in live mode

The dev server on `:3111` always runs in review mode (not live). To see what `marketlube.in` will serve, build a snapshot. **Never run `next build` in the repo root**; long jobs go in the background (8 GB Mac).

```bash
SP=/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad
# LIVE mode (emulates marketlube.in): VERCEL_ENV=production, NOINDEX unset
# docs/ is excluded EXCEPT the two files the SEO lint reads (without them `npm run build` fails with ENOENT)
rsync -a --delete --exclude node_modules --exclude .next --exclude .git \
  --include 'docs/' --include 'docs/SEO-KEYWORDS.md' --include 'docs/SEO-BLOG-PLAN.md' --exclude 'docs/**' \
  --exclude '*.pdf' "/Users/althameem/Marketlube website/" "$SP/pb-live/"
cp -Rc "/Users/althameem/Marketlube website/node_modules" "$SP/pb-live/node_modules"
cd "$SP/pb-live" && VERCEL_ENV=production nohup npm run build > build.log 2>&1 &
tail -3 "$SP/pb-live/build.log"                      # poll until "Compiled" / the route table
cd "$SP/pb-live" && VERCEL_ENV=production nohup npx next start -p 3290 > start.log 2>&1 &
# REVIEW mode: same, in $SP/pb-review with VERCEL_ENV=production NOINDEX=1, port 3291
```

Quick checks against the live-mode server:

```bash
B=http://localhost:3290
for p in / /services/web-development /services/custom-software-development /people/althameem-ali \
         /digital-marketing-agency-dubai /case-studies /careers /editorial-policy; do
  h=$(curl -s "$B$p")
  printf '%s\n  title: %s\n  h1s: %s  robots: %s\n' "$p" \
    "$(printf '%s' "$h" | grep -o '<title>[^<]*</title>' | sed 's/<[^>]*>//g')" \
    "$(printf '%s' "$h" | grep -o '<h1' | wc -l | tr -d ' ')" \
    "$(printf '%s' "$h" | grep -o '<meta name="robots"[^>]*>' | head -1)"
done
curl -sI $B/ | grep -i x-robots                                                    # live: nothing
curl -sI -H 'Host: marketlube-redesign.vercel.app' $B/ | grep -i x-robots          # live: noindex (host rule)
curl -s $B/sitemap-industries.xml | grep -c '<loc>'                                # 8 indexable industries
curl -s $B/work | grep -ciE 'threadloom|northstar'                                # live 0, review > 0 (concepts from concepts-b.ts)
curl -s $B/work/threadloom-ethnic-ecommerce -o /dev/null -w '%{http_code}\n'      # 404 when live
```

What live mode must show, and review mode must not: no placeholder testimonials, openings or concept projects; stats are the countable labels; no `X-Robots-Tag` on `marketlube.in`; gated pages noindex **and** absent from the sitemaps and `llms.txt`. Review mode: `X-Robots-Tag: noindex, nofollow` on every URL, with concepts visible. The full lens lists are in the Phase B workflow (technical, honesty, E-E-A-T, measurement), and runbook §6.1 has the cutover-day `curl` list.

Kill the snapshot servers when done (`lsof -ti :3290 :3291 | xargs kill`).

---

## 7. Patches proposed to the lead (files the docs group does not own)

**Update 30 Sep 2026, 16:50 (H21, H22):** deploys now go through GitHub (`scripts/agent-tools/deploy-git.sh`), which pushes the whole committed tree, `docs/` included. **Patch 6** (the two docs missing from the CLI upload) and **patch 7** (a `--prod` guard on `deploy-review.sh`) are superseded: Vercel builds from the repository, `deploy-git.sh` already refuses `main` without `CONFIRM_LIVE=1`, and `deploy-review.sh` is retired. The §6 snapshot recipe for local live-mode builds is unchanged. CUTOVER-RUNBOOK §1, §4.1, §5, §6 and §8.2 now describe the GitHub flow; §6.1 is `scripts/agent-tools/cutover-check.sh`. Launch-day packs: `docs/launch/` (index in `docs/progress/phaseb-launch-packs.md`).

1. **SEO-PRACTICES.md §13, row "Host"**, replace the Choice and Conditions cells with:
   `Vercel Hobby in production — **accepted terms violation (founder, 29 Sep 2026)**. Review link on the same project, noindexed by host.` | `Hobby is non-commercial and pauses instead of billing (503 DEPLOYMENT_PAUSED, never lifts by itself). Mitigations: uptime alerts on the founder's phone and a 24-hour Pro upgrade runbook (CUTOVER-RUNBOOK.md §8). Upgrade to Pro (≈$20/month) on the first pause, fair-use email, or 80% of any Hobby allotment.`
2. **SEO-EXECUTION-PLAN.md §1, D12** → Outcome: `**Decided 29 Sep 2026: stay on Vercel Hobby** (accepted terms violation; the audit recommended Pro). Safeguards: uptime alerts + 24-hour Pro upgrade runbook (CUTOVER-RUNBOOK.md §8). Budget line "Vercel Pro" becomes contingent.`
3. **SEO-EXECUTION-PLAN.md §12 changelog**, new row: `| 30 Sep 2026 | D12 decided (Hobby, accepted risk, safeguards); Pepper 2026 skipped; authors named; Phase B defaults recorded in SEO-BUILD-STATUS.md §3 | Founder decisions 29 Sep; Phase B |`
4. **seo-infra, `src/components/analytics`**: load GA4 and Clarity only when `window.location.hostname === "marketlube.in"` as well as `IS_LIVE`. After cutover the review alias serves the live build, and the founder's own review visits would otherwise count as traffic.
5. **pages-people, `src/app/api/contact/route.ts`**: add a HEAD handler so the uptime monitor gets a 2xx:
   ```ts
   /** Uptime monitors (CUTOVER-RUNBOOK §8.3): proves the function runs; sends nothing */
   export function HEAD() {
     return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
   }
   ```
6. **Lead + seo-infra: the lint needs two docs files in every build.** `scripts/seo-lint.mjs` reads `docs/SEO-KEYWORDS.md` and `docs/SEO-BLOG-PLAN.md`, and `npm run build` now ends with the lint. But `deploy-review.sh` and the standard snapshot command both rsync with `--exclude docs`, so **every Vercel deploy and every snapshot build would fail with ENOENT.** Fix in `scripts/agent-tools/deploy-review.sh` (and in any workflow snapshot command): replace `--exclude docs` with
   `--include 'docs/' --include 'docs/SEO-KEYWORDS.md' --include 'docs/SEO-BLOG-PLAN.md' --exclude 'docs/**'`
   (tested 30 Sep: the snapshot then holds only those two docs, 44 MB in total, under Hobby's 100 MB CLI upload limit). Optionally, seo-infra makes the lint fail with a clear message ("docs/SEO-KEYWORDS.md missing from the build: see SEO-BUILD-STATUS §7") instead of a bare ENOENT.
7. **Lead, `scripts/agent-tools/deploy-review.sh`**: from cutover day, `--prod` deploys to marketlube.in. Add a guard such as `[[ " $* " == *" --prod "* && "$CONFIRM_LIVE" != 1 ]] && { echo "--prod now deploys marketlube.in; set CONFIRM_LIVE=1 after the gates pass"; exit 1; }`.

**Patches from other groups** (all three applied by the lead on 30 Sep 2026, 02:40, with the rest of §8's list; kept here as the record):

| Patch | From → to | Why it matters |
|---|---|---|
| `scratchpad/tv/ai-videos.catalog-plus-idfix.patch` (apply this **instead of** `scratchpad/catalog-patches/ai-videos.patch`) | pages-catalog + technical verifier → lead (`src/app/ai-videos`) | Title "AI Videos: Ad Films, Walkthroughs and Reels" (KEYWORDS §1.1), a kicker that does not compete with the pillar, CollectionPage. The catalog patch alone makes the lint fail on a dangling `@id` (`…/services/ai-video-production#service` is not declared on the page); the combined patch names the reference. Checked in a live-mode scratch build: exit 0, "seo-lint: all checks passed"; `git apply --check` clean on the tree at 01:32. **The lint fails the build until it is applied** |
| `scratchpad/catalog-patches/showcase.patch` | pages-catalog → lead | Keeps concept stores out of the live showcase (A1) |
| `scratchpad/og/seo-ts.patch` | og → seo-infra (`src/lib/seo.ts`) | Without it, `buildMetadata()` hides every segment OG card, including the blog posts' own (B3) |

**Waiting for approval (H22, 30 Sep 2026):** `docs/proposals/blog-proof-links.patch`, contextual links from 8 posts to the case studies that prove them (N12), with the sentences and their sources in `docs/proposals/blog-proof-links.md`. The author approves (D10) before the lead applies it; see D-24.

---

## 8. Final gates

**Run:** 30 Sep 2026, 01:55–02:20 IST, by the gates group (read-only on `src`). Log: `docs/progress/phase-b-gates.md`. Evidence: `scratchpad/gates/` (build logs, crawls, Lighthouse JSON, screenshots).

**What was built.** The snapshot command used the §6 include rule for docs. The task's plain `--exclude docs` command makes `npm run build` fail at the lint, which now prints the fix.

| Build | What it contains | `npm run build` |
|---|---|---|
| TREE-LIVE / TREE-REVIEW | The repository as it is (checkpoint `7878720` + the `company.ts` timeline edit, since committed in `773165c`) | **exit 1, both modes.** tsc is clean, the validator passes 24/24 and `next build` passes. The lint has 1 failure: the `/ai-videos` title. The first TREE-LIVE attempt also failed inside `next build` on a transient Turbopack `next/font/google` (Lora) error; the rerun passed |
| PAT-LIVE / PAT-REVIEW | The tree + the 8 pending patches in the order below | **exit 0, both modes.** "seo-lint: all checks passed": LIVE has 117 pages and 106 sitemap URLs; REVIEW has 150 pages |
| PAT3-LIVE | PAT + the optional VideoObject patch + `scratchpad/gates/hero-lift-lcp.patch` | **exit 0**, lint passed (117 / 106) |

**Patches for the lead, in this order** (all pass `git apply --check` on the tree at 02:15):
1. `tv/ai-videos.catalog-plus-idfix.patch`
2. `fpc-ai-videos-videoobject.patch` (fixes G8)
3. `gates/hero-lift-lcp.patch` (fixes G13)
4. `fpc-showcase-links.patch`
5. `fpc-content.patch`
6. `fpp/site-fidal.patch`, then `fpp/keywords-fidal.patch`, then `fpp/indexable-people.patch`
7. `fsi/deploy-review.patch`
8. `python3 fixc/consumers.py <repo>` (28 replacements, 0 mismatches)

All paths are under `scratchpad/`.

### 8.1 Checks

**TREE** is the repository as it is. **PATCHED** is the tree with the patches above. The live checks ran with `Host: marketlube.in`.

| # | Check | TREE | PATCHED | Evidence |
|---|---|---|---|---|
| G1 | `npm run build` passes (validator → `next build` → SEO lint), no `ignoreBuildErrors` | **FAIL** | PASS | TREE: lint `keyword-title /ai-videos`. PATCHED: exit 0 in both modes |
| G2 | Sitemaps (live) | PASS | PASS | 7 child sitemaps and 106 URLs. Every URL: 200, no `X-Robots-Tag`, robots "index, follow", self-canonical, og:image, no hreflang. `lastmod` only on 39 URLs, all 2026-09-29 (real) |
| G3 | robots.txt | PASS | PASS | Allows all, including 13 named AI crawlers. Disallows only `/api/` and `/admin`. `Sitemap: https://marketlube.in/sitemap.xml` |
| G4 | Noindex controls | PASS | PASS | Live, `marketlube.in`: no header. Any other host: `noindex, nofollow` (host rule). `www` → 308 to `https://marketlube.in/…`, path and query kept. Review: the header is on every URL, including robots, llms, `/api`, 404 and static CSS, for both hosts. Concept pages are 200 + noindex |
| G5 | Gates | PASS | PASS | 10 gated URLs answer 200 + "noindex, follow" and are absent from the sitemaps and `llms.txt`: app development, 4 industries, Kochi, Qatar, Riyadh, `/case-studies/zajel`. `/dev` and `/dev/wall` 404. The 2 Calicut pages 404 (not built). Concept `/work/*` 404. `/blog/page/1` → 308 `/blog`. `portal-development` → 308. Geo pages 3/12 |
| G6 | Titles, descriptions, H1 | PASS | PASS | 106/106: titles ≤ 60 (max 60), descriptions 140–160, one server-rendered H1. Every H1 names the title's place. Keyword tokens are present on every pillar, industry and market page. Advisory: the `/work` H1 lacks the word "Marketlube" (brand-navigational keyword) |
| G7 | One `@graph` per page | PASS | PASS | Nodes: `/#organization` (`legalName`, `foundingDate` 2022, 600×600 logo, `sameAs` including Clutch and Maps), `/#website`, `/#localbusiness` (Kozhikode 673014, geo, `hasMap`), and the founder(s). One ProfessionalService per page, no ratings or reviews, every `@id` resolves. The repeated Organization nodes on posts and case studies are named references with the same `@id` |
| G8 | VideoObject only for full films watchable on the page | **FAIL** | **FAIL** → PASS with patch 2 | `/ai-videos` marks up 15 films (PT8S–PT39S, Drive `embedUrl`). The page plays only muted previews capped at 15 s; the full film opens on Drive in a new tab. 6 films are longer than their preview (up to 39 s vs 15 s). PAT3: 0 VideoObject, lint clean |
| G9 | FAQPage only for informational answers | PASS | PASS | 53 pages. The 78 non-blog questions are all costs, timelines, rules or comparisons |
| G10 | No placeholder or concept content on live | **FAIL** | PASS | PATCHED live: 0 of 8 placeholder quotes, 4 openings, 6 concept stores, 33 concept names, legacy stats (₹12Cr, 96%, 59+), "sample data", "Strategy Team", Gmail. TREE live: `/services/ecommerce-development` shows an empty "See concept stores / Concept stores" fold, and `/work` shows unverified years (3× 2023, 19× 2024; `dateCreated` "2024") |
| G11 | Concepts present on review | PASS | PASS | `/work` shows 18 concept mentions, concept pages answer 200 (noindex), `/` has the 8 quotes, `/careers` the 4 openings, and the e-commerce page the 6 concept stores |
| G12 | Authors, people, provenance | PASS | PASS | 24/24 `BlogPosting.author` = Person by `@id` (21 `/#founder`, 3 Fidal P). The provenance line is on all 24 and links to `/editorial-policy`. No "Strategy Team". `/people/althameem-ali` is a founder profile (title 48, no "SEO Expert") with ProfilePage + Person. `/people/fidal-p` exists only with patch 6 (title 42, description 152, indexable) |
| G13 | Lighthouse mobile vs `final-perf-after.md` | **FAIL** (service page) | **FAIL** → PASS with patch 3 | Home: 85/85/85, LCP 4.1 s, TBT 20 ms, CLS 0, the same as the Phase A 85. Service pillars on PAT, compared with the Phase A commit `561d035` built and run on the same machine today (see the Lighthouse table below). Cause: the A9 keyword kicker wraps to 2 lines on a 412 px phone (375×53 px). It is now larger than the hero word (241×70) and becomes the LCP element, but it fades in from opacity 0 after 0.3 s. The long capsule fades the same way. Observed LCP stays at 0.1–1.3 s. Patch 3 makes the kicker and capsule a transform-only rise that never starts at opacity 0 (it looks the same at rest; checked at 390 and 1440) |
| G14 | Consent and analytics inert without IDs | PASS | PASS | 20 real Chrome loads as `marketlube.in` (10 pages × 390/1440): 0 GA/GTM/Clarity requests, no banner, no "Cookie settings", no cookies, `gtag` and `clarity` undefined |
| G15 | Contact route | PASS | PASS | `HEAD /api/contact` → 204 `no-store`. Empty POST → 400. Neither phone nor email → 400. A valid lead without `RESEND_API_KEY` → 503 "unavailable" with the WhatsApp/email fallback; nothing is sent. Fixture body since 30 Sep: `{"services":["grow"],"message":"Test lead from the gate run.","name":"Gate Test","phone":"+91 90000 00000","email":""}` |
| G16 | No overflow, no console errors | PASS | PASS | At 390 and 1440, no horizontal overflow, 0 console errors, 0 failed requests and 1 H1 on: `/`, `/people/althameem-ali`, `/services/custom-software-development`, `/digital-marketing-agency-dubai`, `/blog/zoho-crm-vs-custom-crm`, `/careers`, `/editorial-policy`, and also `/people/fidal-p`, `/services/ecommerce-development` and `/ai-videos`. The Dubai clock card that runs past the edge at 390 sits in an intentional scroll rail |
| G17 | JS budget (§5 method) | PASS | PASS | +0.5 to +0.6 KB gz over every §5 ceiling, inside the 3 KB band. Home 312.1, `/work` 308.5, market 300.7, service 296.4, brand study 296.4, project 295.5, case study 295.2, post 295.1, industry 294.6, person 293.6, blog index 293.4, contact 292.7, legal 291.5 |
| G18 | Public email, "studio", stats | PASS | PASS | The only address on 115 live pages is `hello@marketlube.in`; no Gmail in `src`, `scripts` or config. "Studio" appears only for film and photo sets and ReelsBuddy's own studio. "Published 24 projects" = 24 `/work` URLs in the sitemap |
| G19 | Deploy script carries the lint's docs | **FAIL** | PASS | `deploy-review.sh` still has `--exclude docs`, so every Vercel build fails the lint. Patch 7 fixes it. Note: with the patch, `--prod` needs `CONFIRM_LIVE=1`, including review pushes before cutover |

**Lighthouse, service pillars (G13):**

| Page | Phase A (`561d035`, today) | PAT (without patch 3) | PAT3 (with patch 3) |
|---|---|---|---|
| `/services/seo` | 93/90/90/90/81, median 90 | 82/90/82, median 82; simulated LCP 4.9 s in the 82 runs | 90 ×5, simulated LCP 3.5 s |
| `/services/branding` | 94/91/91 | 82/82/90/93/83, median 83; simulated LCP 4.7–4.8 s in the 82–83 runs | 90/93/90/90/90, median 90 |

`final-perf-after.md` recorded 99 for `/services/seo` and 90 for `/services/branding`, one run each.

### 8.2 Item status (A1–A14, B1–B8)

| Item | Status | Exact founder fact still needed |
|---|---|---|
| A1 Placeholder purge | **done once patches 4 and 8 are in** (G10) | none. Optional: consented quotes (#8), real openings (#10) |
| A2 Real authors | done (G12) | none (#26 bylines approved by the founder, 7 Oct 2026). Photos and LinkedIn URLs (#7, #20) are optional |
| A3 Person page | done as a founder profile. Fidal's page needs patch 6 | ranking screenshots for Clarix, Xale and ReelsBuddy (#6) unlock the "SEO Expert in Kerala" title (`rankingProof: true`) |
| A4 Entity graph | done in code (G7). Rich Results Test on cutover day | the registered legal name (#19) |
| A5 NAP | done (Kozhikode, 673014, 11.2478273, 75.8341349) | how the claimed Maps listing writes the street (#21) |
| A6 Indexing controls | done (G3–G5) | — |
| A7 Measurement and leads | code done, inert (G14, G15). **blocked (founder)** | GA4 ID, Clarity ID, Resend API key + verified `@marketlube.in` sender, `CONTACT_TO_EMAIL`, `LEAD_WEBHOOK_URL`, then one real test lead received and logged (#1, #2, #30). Search Console and Bing access (#4, #32) |
| A8 Proof gates | done (G5) | work for healthcare, jewellery, beauty-wellness and fashion (#12) lifts those pages out of noindex |
| A9 Retitles and H1 kickers | done (G6). Patch 3 removes its Lighthouse side effect | — |
| A10 Software rename | done (308 backstop) | — |
| A11 App development gated | done | 2 shipped apps with store links (to lift the gate) |
| A12 Dubai hub | done | — |
| A13 Two Calicut pages | **blocked (founder)** | the client city of every Kerala project in `real.ts` (#5, #23). Each page needs ≥ 3 real projects with a verified Calicut/Malabar client |
| A14 Cutover checks | prep done (the `www` → apex, `/blog/page/1` and old-URL rules are checked on the live build). The `curl` run happens on cutover day | move both domains to `marketlube-redesign` (#3), access inventory (#27) |
| B1 `lastmod` and registry | done (G2) | — |
| B2 SEO lint in the build | done. TREE fails until patch 1 (G1) | — |
| B3 OG images | done: 13 services, 8 industries, 3 markets and 24 posts show their own card | — |
| B4 Project dates | **done once patch 8 is in** (TREE live still emits estimated years) | confirm each project year (#23) |
| B5 VideoObject | **done once patch 2 is in** (G8) | YouTube IDs of the films that may be public (#24), or a decision to play the full films on `/ai-videos` |
| B6 JS budget | done, measured (G17). The scroll libraries are still site-wide | — |
| B7 `seo` category | done | — |
| B8 `CONTENT-AUTHORING.md` | done | — |

### 8.3 Cutover go/no-go

**Code: NO-GO today, GO once the lead applies the 8 patches above and then:**
1. Runs the gates again on a clean live build (`npm run build` exit 0).
2. Deploys only with patch 7 in place, so the upload carries `docs/SEO-KEYWORDS.md` and `docs/SEO-BLOG-PLAN.md` (G19).
3. Updates PRACTICES §13 and D12 with the §7 patches 1–3 (the Hobby wording).

**Founder: NO-GO until:**
- L5 is done: the env vars (GA4, Clarity, Resend, sender, recipient, lead webhook) are set, and one real test lead has been received and logged.
- L6 is done: the uptime monitor is on the founder's phone (#29).
- L10 is done: the access inventory is filled in (#27), the on-call person is confirmed (#28), and the TTL is lowered at T-24 h.
- `hello@marketlube.in` is confirmed to receive mail (#31).

A13 (Calicut pages) and A3's "SEO Expert" title do not block DNS.

### 8.4 What the founder does next (in order)

1. Send the GA4 and Clarity IDs, the Resend key, the sender and inbox, and the lead-register URL. Then submit one test lead through the review link.
2. Install the uptime monitor (runbook §8.3) and fill in the access inventory (runbook §2).
3. Answer the facts in 15-minute blocks:
   - client cities (#5, #23);
   - ranking screenshots (#6);
   - legal name (#19) and Maps street format (#21);
   - ~~byline approval (#26)~~ done, approved by the founder on 7 Oct 2026;
   - project years (#23);
   - public film IDs (#24).
4. Pick the cutover morning, then follow `CUTOVER-RUNBOOK.md` §4–§6.

### 8.5 Push 3 and the H22 catch-up (30 Sep 2026, evening)

- **Push 3** (the lead's final check, LIVE snapshot, 21:05): `npm run build` exit 0, "seo-lint: all checks passed", 123 pages, 113 sitemap URLs (ZAJEL published, so it is indexable and in the sitemaps). Live on the review link about 21:15.
- **H22** (LIVE snapshot `scratchpad/h22-live`, 22:05: checkpoint `8cd0bc5` plus the H22 edits): `npm run build` exit 0, meaning the post validator (24/24), the dash check, `next build` and the lint: "seo-lint: 123 pages, 113 sitemap URLs, mode LIVE · geo pages indexed: 3/12 · client brands shown: 30 · all checks passed". `tsc --noEmit`: 0 errors in `src`. The repo run also reports errors inside `.next/dev/types/`, files the dev server regenerates (stale entries for removed dev pages, and a half-written `routes.d.ts` after its 22:06 restart); they are not source, and the build's own TypeScript step passed.
- **Checked in that build's output:** `/work/evergreen-video-ads-print` is prerendered with the title "Evergreen: Video Production for Construction & Interiors" (55) and a 154-character description, and `/work/evergreen-brand-print` 308s to it (routes manifest); JPEG `og:image` on VONA (also its Article image), the branding hub, all six brand studies and `/ai-videos`, every file present in `public/`; the footer's "Editorial policy" link on 124 of 127 prerendered pages (the other three are the not-found and error shells); the `/work` H1 reads "Work. Marketlube's portfolio of websites, CRMs, brands & campaigns"; "Brands partnered: 30" in `llms.txt`, on the home page and on `/about`; no page mentions `evergreen-brand-print`. JavaScript per route type: §5.
- **Cutover:** code GO once push 4 (H23 and H25 fixes plus these changes) passes the same live-mode build; founder items as in §8.3 and SEO-V2 §4A.
