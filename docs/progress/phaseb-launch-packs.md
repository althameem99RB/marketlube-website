# Phase B launch packs and Wave 1 drafts (H22, the doable-now items outside `src/`)

**Run:** final audit `wf_dda5cdec-bae`, launch-packs step. **Two passes on 30 Sep 2026:** 16:25 to 16:49 IST (the packs in `docs/launch/`, the runbook update, the consent register and the SERP baseline; cut short by the 17:20 crash before its drafts and this file) and 21:20 to 22:05 IST (this pass: checked every pack against the evening's changes, finished the missing items, wrote the drafts and this record). **Scope:** docs and launch prep only. Nothing in `src/` or `public/` was touched; no build, no deploy; one browser job (Lighthouse on the old site, through `heavy` with the memory guard).

---

## 0. Bottom line

1. **Every doable-now gap item outside `src/` is done or deliberately handed on.** Launch packs: N1 lead register, N2 measurement, N3 runbook, N4 IndexNow, N6 rank tracker, N7 baseline, N8 GBP pack, N9 NAP and citations, N10 review kit, N11 consent register, N19 announcements, N21 ops templates, N22 UAE questions, N24 study method. Drafts: N14 (both seasonal patches) and N15 (B1 to B5), all in `docs/drafts/`, none published.
2. **The evening's founder answers are now in the packs.** ZAJEL was published at about 19:10 (H9), so the consent register, rank tracker, runbook T+1 batch, announcements (14 case studies, a ZAJEL post), GBP pack (a ZAJEL post) and review kit all treat it as a live study; TasHeel, Willmount and TBJ rows reflect H24.
3. **One thing I could not change: `scripts/agent-tools/cutover-check.sh` still treats `/case-studies/zajel` as gated,** so on a correct live build it will report FAIL for ZAJEL (robots meta, sitemap and `llms.txt`). My edit to the script was refused by the permission system as a safety-check removal, so it is flagged for the lead in runbook §6.1 and in §4 below.
4. **Time-sensitive baseline captured:** the old www.marketlube.in measured with Lighthouse at 21:33 to 21:35 (mobile performance 61, desktop 86, **47.96 MB** per home-page load, SEO 83 with `meta-description` and `robots-txt` failing). PageSpeed's keyless API still answers 429, so a person should still save the PageSpeed report by hand before DNS moves.

## 1. Item status

| ID | Item | Status | Files |
|---|---|---|---|
| N1 | Lead-register kit for #30 | ✅ (16:39); re-checked against `route.ts` (unchanged since 10:35) | `docs/launch/lead-register.gs`, `lead-register.md` |
| N2 | GA4, Clarity, Search Console, Bing guide (#2, #33, #32 default) | ✅ (16:41) | `docs/launch/measurement-setup.md` |
| N3 | Runbook and status for the GitHub flow | ✅ (16:50); tonight: ZAJEL added to the T+1 batch (13 URLs), tracker count 57, open note on `cutover-check.sh` | `docs/CUTOVER-RUNBOOK.md`, `scripts/agent-tools/cutover-check.sh` (16:42) |
| N4 | IndexNow | ✅ script and guide (16:37). The key file went into `public/` at 21:28 (not by this session; checkpoint 8cd0bc5), ships with push 4. Dry run at 21:55: 113 URLs from the review sitemaps, guards refusing on the old host as designed; nothing submitted | `scripts/agent-tools/indexnow-submit.mjs`, `docs/launch/indexnow.md` |
| N5 | Share images | not in scope (`src`); another session is working on it (OG JPGs appearing in `public/case-studies/og/`) | |
| N6 | Rank-tracker CSV | ✅ 56 rows (16:28) + tonight **B11 "zajel case study"** from Dubai = **57**; note added to SEO-KEYWORDS §4 | `docs/launch/rank-tracker.csv`, `docs/SEO-KEYWORDS.md` §4 |
| N7 | Dated baseline | ✅ (a) brand and P1 SERPs (16:19) + a second check at 21:40 (§2.1); (b) ten prompts and the log sheet, plus a **proxy check** of all ten tonight (§6.1, not logged as month 0); (c) old-site Lighthouse tonight. Still by hand: PageSpeed report, Search Console export (#32), AI month 0 on a phone | `docs/research/serp-baseline-2026-10.md`, `ai-prompts.md`, `ai-prompts-log.csv`, `baseline/old-site-lighthouse-2026-09-30.json` |
| N8 | GBP copy pack | ✅ (16:32); tonight: spare post 7 (ZAJEL) | `docs/launch/gbp-pack.md` |
| N9 | NAP and citations, with the scan | ✅ (16:33), on HOLD until #21 and #19 | `docs/launch/nap.md`, `citations.csv` |
| N10 | Review kit | ✅ (16:35); tonight: ZAJEL joins the ask order (a week after its consent message); 19 clients | `docs/launch/reviews-kit.md`, `reviews-log.csv` |
| N11 | Consent register | ✅ (16:46); tonight: ZAJEL (founder, published; ask 12 for the `.ae` gate), TasHeel scope (#14), Willmount (#15), TBJ (#16) | `docs/CONSENT-REGISTER.md` |
| N12, N13, N16, N18, N23 | src content and code | not in scope (`src`) | |
| N14 | October seasonal patches | ✅ drafts, validated on scratch copies | `docs/drafts/a21-diwali.md`, `a13-gulf-season.md` |
| N15 | Wave 1 drafts B1 to B5 | ✅ drafts, validated (B2 is the month-0 skeleton; B4 and B5 carry "TO CHECK" review counts for the publish day) | `docs/drafts/*.md`, index in `docs/drafts/README.md` |
| N17 | SEO-V2, SEO-BUILD-STATUS, SEO-KEYWORDS refresh | handed on: another session was editing SEO-KEYWORDS rows (21:54) and SEO-BUILD-STATUS (uncommitted at 22:00) while this pass ran, so I added only the §4 tracker note. **Still stale in SEO-V2** (21:17): §3 says ZAJEL "stays noindex and unlinked"; §4B lists #25; §4C lists "ZAJEL noindex" as a default; §2 says "24 published projects" | |
| N19 | Launch and distribution copy | ✅ (16:47); tonight: 14 case studies, ZAJEL in the company post, week-5 ZAJEL post | `docs/launch/announcements.md` |
| N20 | Performance re-measure | not in scope (H23's run) | |
| N21 | Ops templates | ✅ (16:48) | `docs/launch/scorecard.md`, `links.csv`, `paid-placements.csv` |
| N22 | UAE questions and the `.ae` holding page | ✅ tonight | `docs/research/uae-questions.md` |
| N24 | Kerala website index | ✅ method and sampling frame tonight (no measurement yet; due month 4) | `docs/research/kerala-website-index.md` |

## 2. The drafts (none published; D10 approval by Althameem Ali)

| Draft | Validator on a scratch copy (30 Sep) | Before publishing |
|---|---|---|
| A21 patch: Dhanteras 6 Nov and Diwali 8 Nov 2026, a five-week plan | ✓ 2,805 words after the patch | approval by 25 Oct, else drop |
| A13 patch: UAE dates Oct 2026 to Jan 2027 (Dubai retail calendar, school breaks, White Friday, National Day 2 to 3 Dec, DSF not yet announced) | ✓ 2,931 words | approval by mid-Nov; re-check DSF and White Friday |
| B1 Next.js vs WordPress | ✓ 1,899 words, money link at word 70 | swap in the T+7 live Lighthouse numbers |
| B2 relaunch log (month 0) | ✓ 1,294 words | fill the Search Console and AI month-0 lines before DNS moves; publish with month 1 |
| B3 freelancer vs agency vs in-house | ✓ 1,752 words, money link at word 121 | re-read the Indeed pages on the day |
| B4 web design companies in Kerala (pilot 1) | ✓ 1,445 words (with B1's route simulated) | 29 TO CHECK cells; competitor-mention check; days 61 to 90 |
| B5 digital marketing agencies in Calicut (pilot 2) | ✓ 1,503 words | 24 TO CHECK cells; same |

**Public numbers used, all read on 30 Sep 2026:** HTTP Archive CWV Technology Report through its API (`cdn.httparchive.org/v1/cwv`, August 2026: WordPress 48.7% of mobile origins pass, Next.js 35.1%, all 53.0%; Lighthouse and page-weight medians too); Patchstack 2026 report; Vercel's AI crawler study; CVE-2025-29927; Indeed Calicut salary pages (2024 averages); the EPF wage ceiling of ₹25,000 from 17 Sep 2026; ESIC rates; Upwork's cost guide; Drik Panchang; the Kerala 2026 holiday notification; Dubai's 2026 retail calendar; the UAE school calendar; Khaleej Times and Wow-Emirates on the 2025 November sales; What's On on the National Day holiday. Sources and dates are in each draft.

## 3. Checks run

- `node scripts/validate-posts.mjs` on every draft and patched post, in `scratchpad/draftcheck/` (a copy of `routes.json` with the five Wave 1 routes added so drafts that link each other resolve). All ✓.
- Em dash and spaced en dash scan on every file created or edited: clean, except two verbatim validator output lines quoted in backticks in the A21 and A13 patch notes.
- Title lengths (42 to 50) and descriptions (152 to 160) measured; titles are the registry's.
- Lighthouse 13.5 on www.marketlube.in: mobile ×3, desktop ×2, through `heavy` after the memory guard (free 31 to 52%, load under 10). Summary JSON in `docs/research/baseline/`.
- IndexNow dry run (sends nothing): 113 URLs parsed, guards refuse on the old host.
- Facts in the ZAJEL posts checked against `src/content/case-studies.ts` (summary, facts, status); Luxart, Bosq, Yesjay, Clarix and VONA claims in the packs checked against the same file.

## 4. Open for the lead

1. **`cutover-check.sh` and ZAJEL.** The script still lists `/case-studies/zajel` in its gated-page loop and its `llms.txt` leak pattern. After H9 those checks fail on a correct build. My edit was refused by the permission system, so the change is yours to make or to ask the founder about.
2. **SEO-V2 stale lines** (N17): ZAJEL in §3, §4B (#25) and §4C; "24 published projects" in §2; §3 "in progress today" is now done. SEO-BUILD-STATUS and SEO-KEYWORDS are being refreshed by another session.
3. **Draft approvals** (D10): send A21 first (deadline 25 Oct), then A13, then B1 and B3; B2 waits for month 1; B4 and B5 for days 61 to 90.
4. **`scripts/routes.json`** has no `/case-studies/zajel` entry, so a post can't link the ZAJEL study until it is added (none of the drafts does).
5. The review link still serves the IndexNow key as 404 until push 4 (expected).

## 5. For the founder (existing PENDING numbers only; no new questions)

#30 (paste the lead register, 5 minutes) · #2, #33, #32 (measurement guide; default: verify Search Console from his own account with a second TXT record) · #4 then the GBP pack · #21 and #19 before any citation · #26 also covers the drafts' bylines · before DNS moves: save the PageSpeed report of the old site and record AI month 0 on a phone (both 2 to 40 minutes, no decision needed).

## 6. Defaults recorded tonight (reversible)

- **B4 and B5 leave Marketlube out of their own tables** and say so in the disclosure (PRACTICES §12, no self-ranked lists). If reversed: alphabetical, same columns, nothing more.
- **The website index publishes results by segment with anonymous site IDs**, since the businesses measured are potential clients.
- **The ZAJEL rank-tracker row runs from Dubai** as a brand watch; it isn't one of the Dubai service queries that wait for `.ae` v0.
- **ZAJEL's written approval is still worth asking for** (consent register ask 12) because the `.ae` day-60 gate counts permissioned GCC projects, though the page is already live on the founder's approval.
