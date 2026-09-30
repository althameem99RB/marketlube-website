# Overnight runbook: how to resume after a usage limit or crash

**Audience:** the lead agent, or any fresh session picking up the work. The founder's requests live in `docs/FOUNDER-CHECKLIST.md`; this file covers *how* the work is orchestrated and how to resume it without losing anything.

## Safety nets already in place
1. **Local git checkpoints** on branch `redesign/midnight`: a detached loop (`scripts/agent-tools/checkpoint.sh`, log `/tmp/ml-checkpoint.log`) commits `wip: overnight checkpoint <time>` every 20 minutes when files changed. Nothing is pushed. If `pgrep -f agent-tools/checkpoint.sh` shows nothing, restart it with `nohup scripts/agent-tools/checkpoint.sh > /tmp/ml-checkpoint.log 2>&1 &`.
   - Restore a file with `git checkout <sha> -- <path>`.
   - List checkpoints with `git log --oneline`.
2. **Everything agents do lands on disk** (source files), so a dead agent loses only its unfinished thought, not its edits.
3. **Workflows are resumable.** Re-invoke the saved script with `resumeFromRunId`. Completed agents replay from cache; only unfinished ones re-run. Every brief tells re-run agents to read their predecessor's transcript first:
   - `scripts/agent-tools/lastwords <transcript.jsonl> 10` prints the files it edited and its last messages.
4. **Progress notes.** Agents append what they finished to `docs/progress/<group>.md` (new waves), so reports survive even if the final message is lost.
5. **Watchdog.** A session cron wakes the lead every ~30 minutes to check agents, resume failures and start the next queued wave.

## Machine limits (8 cores / 8 GB RAM)
- Swap filled up at ~12 concurrent agents, and the dev server died with a heap OOM. Keep **≤ ~8 agents** alive.
- Run every Playwright, Lighthouse or tsc command through the semaphore (**2 slots**):
  - in this session: `…/scratchpad/bin/heavy <cmd>`
  - in a new session: `scripts/agent-tools/heavy <cmd>`
- Dev server (port 3111; 3000 belongs to another project) runs under a supervisor that restarts it if it crashes: `scripts/agent-tools/devserver.sh` (3 GB JS heap; Turbopack capped at 1.5 GB in `next.config.ts`; log `/tmp/ml-devserver.log`). If `pgrep -f agent-tools/devserver.sh` shows nothing, start it with `nohup scripts/agent-tools/devserver.sh > /tmp/ml-devserver.log 2>&1 &`. (A 2 GB heap OOM-crashed on big pages; with no cap, Turbopack grew past 4 GB and swap hit 14 GB.)
- Kill idle `next start` snapshot servers (ports 3222–3225) when they're not needed.

## Waves
| Wave | What | How to resume |
|---|---|---|
| 1 · v3 restart (running) | 11 groups: intro-brands, industries-process, perf-infra, hero-perf, chrome, blog, home-rest, services, work, places, copy → then an integration check | Workflow run `wf_520e2f3f-dd0`, script `~/.claude/projects/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/workflows/scripts/marketlube-v3-restart-wf_520e2f3f-dd0.js`. Resume: `Workflow({scriptPath, resumeFromRunId: "wf_520e2f3f-dd0"})` |
| 1b · services bento (running) | Home services bento on v3 | Standalone agent `a4ba62a4637bd99f4`: SendMessage to resume |
| 1c · case studies (running) | Xale + Clarix research → `src/content/case-studies.ts` → `/case-studies` hub + `[slug]` pages + `src/components/home/ProofStory.tsx` | Workflow run `wf_a985e774-52b`, script `…/workflows/scripts/marketlube-case-studies-wf_a985e774-52b.js` |
| 2a · research (done, first entry) | ReelsBuddy (public site + internal tools + rankings), Zajel (UAE, in progress), e-commerce (The Healthy Sugar Company, Furnixr, concepts). Notes land in docs/research/{reelsbuddy,zajel,ecommerce}.md as they go | Workflow run `wf_8585a1d9-91b`, script `…/workflows/scripts/marketlube-wave2-research-wf_8585a1d9-91b.js` |
| 2a · research (done) | notes in docs/research/{reelsbuddy,zajel,ecommerce}.md; images in public/case-studies/reelsbuddy/ and public/work/ecommerce/ | — |
| 2B · showcases (running) | AI videos page `/ai-videos` + home teaser; e-commerce "stores we built" showcase + home strip. New files only; integration patches in reports | Workflow run `wf_eb2f764e-538`, script `…/workflows/scripts/marketlube-wave2b-showcases-wf_eb2f764e-538.js` |
| 2A · products + proof (after case studies) | ReelsBuddy + Zajel + full Clarix page on the case-study system; ProofStory extended | Launch when run `wf_a985e774-52b` finishes |
| 2C · wiring (after wave 1) | Home sections, new service pages (AI video production, IT support, portals/custom software), nav, sitemap, real.ts entries, redirects (/case-studies), llms.txt, cross-links | Launch when run `wf_520e2f3f-dd0` finishes |
| 2 · products + proof (superseded by 2A/2B/2C) | ReelsBuddy page + section (founder's redacted screenshots), Clarix full page (design, dev, CMS, admin panel, Google + AI rankings), Zajel UAE section + page (mock content), AI videos showcase, e-commerce showcase (real: thehealthysugarcompany.com, Furnixr + mocks), new service pages (AI video production, IT support, portals/custom software), wiring (home sections, sitemap, nav, redirects, cross-links) | Launch after wave 1's build phase frees capacity |
| 3 · polish (queued) | Snappy-hover sweep (150–250 ms) across all files; integration fixes | After wave 2 |
| 4 · performance (queued) | Fresh production snapshot → Lighthouse, scroll FPS per section, bundles, code patterns → fixes → before/after numbers | After wave 3 |
| 5 · mobile (queued) | Research + per-page mobile audit → `docs/MOBILE-DESIGN-PLAN.md` → critics → implementation by page group | After wave 4 (or its audits in parallel) |
| 6 · go-live (queued) | Full design audit, quality gates (checklist §F), go-live prep (checklist §G), redeploy the review URL | Last |

## Resume protocol (after a limit resets or a crash)
1. `git log --oneline -5`: confirm the latest checkpoint. `git status`: see edits since then.
2. For each running wave, read its `journal.jsonl` (the transcript dir shown when it launched, under `~/.claude/projects/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/subagents/workflows/<run>/`). Its `"type":"result"` lines are finished agents.
3. Resume workflows with `resumeFromRunId` (the cache covers finished agents). Resume standalone agents with SendMessage. Relaunched agents read their predecessor's transcript with `lastwords`.
4. Restart the dev server if `curl -s localhost:3111/robots.txt` fails.
5. Update `docs/FOUNDER-CHECKLIST.md` statuses, then continue with the next queued wave.

## Rules every agent follows
- `docs/BUILD-GUIDE.md`, especially "Art direction v3: natural, not AI" and "Hover = snappy".
- Brand voice: growth partner, never "studio".
- Honesty rules: no invented metrics; stock photos never captioned as client work; ranking claims verified or marked "reported".
- Strict file ownership per group. Never run `next build` in the repo, and never start or stop the dev server (the lead does).
- Personal data: never publish phone numbers or client, applicant or staff names from internal screenshots. Only redacted crops go into `public/`, and raw `Screenshot*.png` files are gitignored.

## Log
- 2026-09-28 ~23:40: usage limit hit (reset 03:10). All waves died mid-work; edits were safe on disk (last checkpoint 789051f).
- 2026-09-29 03:30: resumed. Lead fixed SplitHeading type error and removed the /case-studies redirect. Cached Xale/Clarix research saved to docs/research/{xale,clarix}.json. Relaunched as **R1** (run `wf_ffcf1079-481`, script `…/workflows/scripts/marketlube-resume-r1-wf_ffcf1079-481.js`), in priority order: case studies ×4 + ProofStory → home-rest → copy sweep → finishers (intro-brands, industries-process, chrome, blog, perf-infra, hero-perf) → places → services → work. Services-bento agent resumed via SendMessage.
- 03:45 services bento finished (v3). Wiring note: its heading says "Eleven disciplines" and it has 11 tiles, so update the count and add tiles when the 3 new services land (2C).
- 06:40 R1 done except r1:work (finishing a half-done MockArt rewrite that broke dev compile; resumed agent a83764446895c656b with instructions). Launched **R2** (run `wf_8250aff1-0be`, script `…/workflows/scripts/marketlube-r2-wf_8250aff1-0be.js`): ai-videos, ecommerce showcase, new-services (3), mobile-plan → then wiring (home ProofStory/EcommerceStrip/AiVideosTeaser, sitemaps, llms, cross-links, real.ts entries).
- 07:40 account logout: only r2:wiring was running. It had already applied most wiring (page.tsx sections, services/industries proof links, sitemaps incl. sitemap-case-studies, llms, real.ts entries). Verified at 07:55: tsc clean, key routes 200. Noted in docs/progress/integration-patches.md.
- 07:50 launched **final wave A** (run `wf_568a588e-a27`, script `…/workflows/scripts/marketlube-final-a-wf_568a588e-a27.js`): M1-A foundation → [M1-B chrome, M2 home, M3 services/industries/locations, M4 work+case studies, M5 about/contact/blog, wiring-misc] → M6 mobile QA gate → fixes. Next: final wave B (design audit + perf audit + prod build + deploy).
- ~09:00 founder added DIYES International (admission landing page + marketing/ads/video). Launched run `wf_a18deaf2-bbb` (script `…/workflows/scripts/marketlube-diyes-case-wf_a18deaf2-bbb.js`): research ×2 → write the entry → honesty + render verify → fix.
- ~09:10 founder added 6 brand-book PDFs (repo root, gitignored; rendered to scratchpad/brandbooks/<dir>/p-NNN.png via scratchpad/brandbooks/render (Swift PDFKit)) and a public Drive folder of 15 AI videos (downloading to scratchpad/aivideos/<driveId>.mp4). Google Drive connector session expired (account switch), so the public link is used. Launched run `wf_56ebd0ca-81b` (script `…/workflows/scripts/marketlube-brand-studies-ai-videos-wf_56ebd0ca-81b.js`).
- ~09:20 Xale "Used by" run `wf_6e718b0d-8ea` + client-strip run `wf_899389c0-d18` (waits for the verified names).
- ~09:30 Instagram growth cases run `wf_8c7fc790-699` (writes after the DIYES + Xale edits land).
- Still queued after R1: 2B showcases (AI videos + e-commerce; relaunch `wf_eb2f764e-538` script), 2C wiring (home sections incl. ProofStory/EcommerceStrip/AiVideosTeaser, new service pages: AI video production, IT support, portals/custom software; nav, sitemap, real.ts entries, llms.txt, cross-links), hover sweep verification, performance audit, mobile plan, design audit, quality gates, redeploy.

## After a Mac restart (learned 2026-09-29 09:32)
`/private/tmp` (the scratchpad) is wiped on reboot, and background processes and session crons die with it. The repo and the workflow journals survive. To recover:
1. `git add -A && git commit` (checkpoint), then `nohup scripts/agent-tools/checkpoint.sh …` and `nohup scripts/agent-tools/devserver.sh …`.
2. Rebuild the scratchpad: `bin/heavy` (from scripts/agent-tools/heavy, with LOCKDIR pointed at the scratchpad), `bin/lastwords`, and `pw/` (`npm i playwright@1.63 lighthouse@13 chrome-launcher`, plus `cp scripts/agent-tools/shot.js pw/`).
3. Re-create the inputs: brand-book renders (`swiftc -O scripts/agent-tools/render-pdf.swift -o render`, run it on each PDF in the repo root) and the AI videos (re-download from the public Drive folder 1P75aHV97_MeIsfliHWVjvuEQetehRX0Z).
4. Re-create the watchdog cron, then resume every workflow with `Workflow({scriptPath, resumeFromRunId})`.
- 10:35 scroll-glitch run `wf_8e1988a1-3f8` (script `…/workflows/scripts/marketlube-hero-scroll-glitch-wf_8e1988a1-3f8.js`): prod profile + code review → fix (waits for M6 fixes + marquee run) → verify on a fresh prod build.
- 11:00 Campusways + Clarix added to Xale used-by/strip: run `wf_7b58f3ee-ba6`.
- 11:50 deployed the working tree to https://marketlube-redesign.vercel.app (production of the review project). All key pages 200, noindex header on. Redeploy at each milestone with `scripts/agent-tools/deploy-review.sh --prod` (snapshot → vercel deploy; NOINDEX=1 env on the project; vercel.json pins nextjs + bom1).
- 14:15 final stage launched early: run `wf_b97094ad-771` (script `…/workflows/scripts/marketlube-final-b-wf_b97094ad-771.js`). It waits for the mobile fixes, then runs the design/perf/sweep audits → owner-group fixes (home/motion waits for the glitch run) → clean prod build + gates + Lighthouse before/after. Then final deploy with deploy-review.sh --prod.
- 17:55 final-b stopped (audits kept stalling on long silent commands; the Mac was on battery at 6–10 %). The audits' findings were compiled to docs/progress/final-fix-list.md.
- 20:38 on charger → launched **final-c** run `wf_3b261680-2c1` (script `…/workflows/scripts/marketlube-final-c-wf_3b261680-2c1.js`): 6 fix groups (platform, chrome-ui, home, pages-a, pages-b, content) → gates (clean prod build, Lighthouse after, glitch re-measure). Stall-proof rules: long jobs in the background with polling. After gates: deploy-review.sh --prod.
- 20:50 navbar makeover run `wf_da9d02f9-792` (waits for fixc:chrome-ui before editing layout/**). After it lands: re-run a short gate (prod build + nav checks) before the final deploy.
- 23:10 **PHASE B queued** (founder asleep; "assume the best and start"). Launch it right after the Phase A final push: mini-gate result in run `wf_97358319-bc8`, then `deploy-review.sh --prod`. Scope: docs/SEO-BUILD-BRIEF.md A1–A12 + A14 (A13 is blocked on client cities), then B1–B8. Decisions: Hobby, Pepper skip 2027, authors Althameem ("Thameem") Ali + Fidal P, both Co-founder. Pending list: docs/PENDING-FROM-FOUNDER.md. Tracker: the "PHASE B" table in FOUNDER-CHECKLIST.md.
- 23:10 **PHASE B launched**: run `wf_d18c0eb4-5af` (script `…/workflows/scripts/marketlube-phase-b-seo-wf_d18c0eb4-5af.js`). Its first agent WAITS for the marker file `/tmp/marketlube-phaseA-deployed`. **Lead:** after the Phase A mini-gate (run `wf_97358319-bc8`) passes → `scripts/agent-tools/deploy-review.sh --prod` → verify live → `echo "phase A deployed $(date)" > /tmp/marketlube-phaseA-deployed`. If the Mac restarts, /tmp is wiped: recreate the marker once Phase A is confirmed deployed, then resume Phase B with resumeFromRunId.
- 2026-09-30 00:12: **Phase A final.** Polish mini-gate (`wf_97358319-bc8`) passed; last leftover fixed (Construction tile now uses the Evergreen spreads image with a caption-anchored scrim). Push #6 live on marketlube-redesign.vercel.app (new navbar + mega menu, 23 routes 200, noindex on). Marker `/tmp/marketlube-phaseA-deployed` written; Phase B run `wf_d18c0eb4-5af` woke at 00:12 (Matrix → Build → Verify → Fix → Gates). If it dies: `Workflow({scriptPath: …/workflows/scripts/marketlube-phase-b-seo-wf_d18c0eb4-5af.js, resumeFromRunId: 'wf_d18c0eb4-5af'})` — recreate the marker first after a reboot (/tmp is wiped).
- 2026-09-30 02:15: Phase B run `wf_d18c0eb4-5af` finished (18 agents, 0 errors). 02:40 lead applied the 10 pending patches (SEO-BUILD-STATUS §8 order) + recorded D12 in PRACTICES §13 / EXECUTION-PLAN; tsc clean; live-mode build + seo-lint pass. 02:45 push #7 (Phase B) live on the review link. `deploy-review.sh --prod` now needs `CONFIRM_LIVE=1`.
- 2026-09-30 08:35: **Mac restart.** Checkpoint 42fc7ec kept everything on disk. State: dash sweep 14/15 agents done (0 dashes left in source, guard scripts/check-dashes.mjs in the build; its gate was mid-way); VONA/Bosq research done (assets in public/case-studies/vona, /bosq), its wait step had returned early (fixed: both waiting runs now loop on a schema-checked `ready` until the marker exists); contact redesign had only just started. Restored scratchpad (bin/heavy, lastwords, pw/, dash/scan.cjs, now also kept as scripts/agent-tools/dash-scan.cjs), checkpoint loop, dev server; resumed all three runs; watchdog cron recreated.
- 10:10: all of this was done. Resumed 7 runs: final-a (M6 gate), diyes, brand-studies+ai-videos, xale-usedby, marquee, ig-cases, reelsbuddy.
- 2026-09-30 09:05: **Dash sweep gate passed.** Founder ask (30 Sep): no em dashes ("they give ai vibes") and units written out ("4–6 weeks", not "4–6 wks"). 7 groups rewrote and reviewed by hand. Source copy: 621 em/spaced en dashes in 495 strings across 80 files at 00315e9, now 0 (`node scripts/check-dashes.mjs`, 355 files). About 35 unit shorthands written out (stat values such as "4–6 weeks", "< 10 minutes", "6–9 months", "3 seconds"; mocks; the blog "Reading time" stat); "N min read" kept. Rendered crawl of the dev server (all 106 sitemap URLs plus review-only concepts, case and brand studies, gated industries/locations, /people/*, followed links: 152 pages at 200, plus /llms.txt and /manifest.webmanifest): 0 dashes, 0 unit shorthand. **Guard:** `scripts/check-dashes.mjs` (`npm run check:dashes`, runs in `npm run build` right after validate-posts; strings, template and JSX text, markdown prose, CSS `content:`; skips comments, `console.*`, src/app/dev/) and the `dashes` rule in `scripts/seo-lint.mjs` (built HTML minus <style> and non-JSON-LD <script>, so meta, alt/aria and JSON-LD count; plus llms.txt and the manifest; now also decodes &mdash;/&ndash;). Rule text: BUILD-GUIDE, Art direction v3, item 8. Snapshot builds (LIVE and REVIEW) exit 0 with "seo-lint: all checks passed"; tsc only the 2 stale validator errors; Playwright at 390/1440 on 9 pages: overflow 0, no console errors.
