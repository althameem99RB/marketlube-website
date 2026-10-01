# Verifier: design, UX and performance of the new case studies

Read-only on src. Pages: VONA, Bosq, Skymark, Clarix, ZAJEL, Luxart, Yesjay, Hiline, Big Deals, /ai-videos.

- 13:50 Snapshot copy of HEAD 3de9b16 in scratchpad/pb-dux, review-mode production build (VERCEL_ENV=production NOINDEX=1) through heavy. Built in about 2 minutes; seo-lint passed.
- 13:57 Snapshot server on :3347 (another verifier took :3297). Lighthouse mobile and the Playwright checks run against it through heavy.
- 13:56 Lighthouse mobile, 2 rounds each on the snapshot: every LCP element is the hero image, CLS 0, TBT under 160 ms. New studies sit within 0.3 s of DiYES.
- 14:07 Playwright pass (390, 768 and 1440) done for all ten pages plus DiYES: overflow 0, CLS 0, no text under 11 px, no console errors (warnings only), hover transitions all within 250 ms. Reduced-motion pass running, then Save-Data.
- 14:08 Open item being checked: on a phone the ZAJEL hero loop becomes the LCP entry and loads 2.4 MB before the first scroll.
- 14:15 Reduced-motion and Save-Data passes done: every case study loads 0 video bytes and plays nothing until a tap. /ai-videos ignores Save-Data on phones (4.4 MB of previews load while scrolling).
- 14:16 Lighthouse on ZAJEL: LCP stays the poster image under simulated throttling, but the 2.4 MB desktop loop downloads inside the load window. Focused phone checks (LCP entries, Bosq film dialog, hub loop, preload initiators, image bytes) and a fetchpriority test are queued behind other agents' heavy jobs.
- 14:25 Focused checks done. ZAJEL on phones: the desktop loop (2.4 MB) loads right after the load event, and in 2 of 8 phone runs (DPR 1 and 3) Chrome's last LCP entry is the loop video, not the poster. Bosq's full-film dialog pauses the previews, plays with sound, and on close drops the src and returns focus. Images before the first scroll are 72 to 268 KB on every study (budget 400 KB). Setting fetchpriority=high on the hero image (tested through a patching proxy) gave no Lighthouse LCP gain, so the ~4 s simulated LCP is site-wide and not specific to these pages.
- 14:27 Stopped my snapshot server (:3347). Findings went to the orchestrator: FAIL on 2 major items (the ZAJEL phone loop, and Save-Data on /ai-videos) plus minor polish.
