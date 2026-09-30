# final-c-content — content group (items 14, 19, 22, 21-data)

Owner files: src/content/**, src/app/llms.txt/**

## Log
- 18:xx started; read final-fix-list, BUILD-GUIDE.
- 20:45 NOTE for pages-b (14-diyes): content plan for the DiYES "Video" chapter and the Clarix "CMS & admin panel" chapter:
  the `pending` frames ("Films coming", "Admin screens coming") become flat colour `tile`s (existing CaseChapter.tile shape) with
  confident copy and no promise lines, so the hard-coded "Coming soon" label in CaseChapters.tsx Visual(pending) is no longer hit
  by any chapter. DiYES "What's next" body loses its "We'll publish them…" promise line (text-only chapter stays text-only; layout is yours).
- 20:55 item 14 DONE (data): REPORTED = "Reported by our team" (no promise); homeProof ×3 promise tails removed ("Also reported by our team: …" for Clarix);
  proofNotes (xale, clarix, reelsbuddy) + reelsbuddy chapter body no longer promise screenshots; DiYES Video chapter `pending` → `tile` {9:16, "Short vertical films, in English and Malayalam"},
  body drops "we'll say which films are ours…"; DiYES What's next drops "We'll publish them…" (numbers stay with DiYES; enquiries tagged by campaign);
  Clarix "Admin screens coming" `pending` → `tile` {CMS, "Colleges, courses, exams, scholarships and guides, edited by Clarix's own team"}. No chapter uses `pending` now.
- 20:57 item 19 DONE: ai-videos.ts client "Zajel" → "ZAJEL"; homeProof Xale line "Jain University" → "JAIN (Deemed-to-be University)" (matches usedBy + company.ts);
  company.ts wordmark "Jain University" → "JAIN" (inert field); ReelsBuddy fact "Reelsbuddy Studios, a Marketlube company" → "ReelsBuddy, a Marketlube company";
  the trading name stays as `org` (credits "made by …" + JSON-LD about) and as a quote of the site footer in the "From the house of Marketlube" chapter.
- 20:58 item 22 DONE: tasheel title → "TasHeel Moral Academy: Instagram growth" (39 + 13 = 52); diyes desc 145; ynad desc 160; tbj desc 154 (dropped "slanted").
- 21:05 PATCH NEEDED (pages-b owns src/components/case-studies/**) — the reported-rankings disclosure still hard-codes the promise:
  src/components/case-studies/CaseProof.tsx:123
    -                  Reported by our team — proof screenshots coming
    +                  Reported by our team
  (renders on /case-studies/xale, /clarix, /reelsbuddy). Optional: CaseChapters.tsx:385 "Coming soon" label in Visual(pending) is now unused by data;
  safe to delete the pending branch or relabel it.
- tsc (full project, background): no errors in src/content/** or src/app/llms.txt/** (only 2 stale .next/types validator errors for removed routes).
- 20:59 item 21-data DONE: pages-b added `CaseStudy.related` (case-studies.ts:176–177) + CaseCredits rendering; set on clarix:
  { href: "/case-studies/branding/clarix-education", label: "Clarix brand identity case study", text: "Where the site's look comes from: the Clarix identity we designed." }
  (pages-b: no need to set it yourselves.)
- 21:08 verified: dev-server screenshots 1440 + 390 (scratchpad/cc-shots: home-proof, diyes-video, diyes-next, clarix-cms, rb-facts, rb-footer, ai-zajel) — no overflow, copy reads finished;
  curl: /case-studies/clarix links /case-studies/branding/clarix-education ("Clarix brand identity case study"); promise copy gone from data (only CaseProof.tsx:123 legend remains → pages-b patch above).
  tsc re-run after the related edit: 0 errors in owned files (2 stale .next/types validator errors only). Items 14, 19, 22, 21-data complete.
