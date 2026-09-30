# Pending from the founder (consolidated, 29 Sep 2026, 23:10)

Everything the build is still waiting on, from the redesign (Phase A) and the SEO plan (Phase B). Items the SEO session's "What I need from you" list already covered, and that you've since answered, are marked ✅.

## Decided tonight ✅
- Hosting: stay on **Vercel Hobby**.
- Pepper Awards: **skip 2026**, plan 2027.
- Author titles: **Althameem ("Thameem") Ali** and **Fidal P**, both *Co-founder, Marketlube*.

## Needed to launch (blocks the marketlube.in cutover)
1. **Contact form email:** Resend API key, the inbox that should receive leads (`CONTACT_TO_EMAIL`), and a sender on a verified domain, e.g. `leads@marketlube.in` (`CONTACT_FROM_EMAIL`). Until then the form shows a WhatsApp/email fallback.
2. **Analytics IDs:** a GA4 measurement ID and a Microsoft Clarity project ID. Events and consent are wired and switch on once the IDs are set.
3. **Domain cutover:** move `marketlube.in` and `www` to the `marketlube-redesign` Vercel project (only your account can do this). I'll then do the production config: remove NOINDEX, www → apex 308, old-URL redirects, and launch checks.
4. **Google Business Profile:** claim or verify the existing "Marketlube" Maps listing (`/g/11vzs1jlmz`), and share Search Console + Business Profile access.

## Unlocks more pages and proof
5. **Client cities for every Kerala project** (about 15 minutes). This unlocks the two Calicut pages (`/web-design-company-calicut`, `/branding-agency-calicut`).
6. **Ranking screenshots**, dated from a phone in Kerala or from Search Console: Clarix ("best bca colleges in kerala/hyderabad"), Xale (Google + ChatGPT), ReelsBuddy ("best reel creation agency in kerala"). Optional: Instagram Insights follower graphs for TasHeel and Willmount. These turn "reported by our team" into "verified".
7. **Author photos + LinkedIn URLs** for you and Fidal (titles done).
8. **Testimonials:** real, consented quotes (name, role, company, permission), or confirm "none". The section stays hidden until then.
9. **Stats evidence** for "₹12Cr+" and "96%", or I relabel or remove them.
10. **Job openings:** real roles, or "none" (the placeholder openings are removed).
11. **Price bands** (optional; default after launch +14 days: "projects typically land in band X").
12. **Work for the four noindexed industries** (healthcare, jewellery, beauty & wellness, and the fourth from SEO-KEYWORDS §1.4). Industry pages go live at ≥2 real projects or 1 case study.

## Small confirmations
13. ✅ **ZAJEL:** it's ZAJEL Courier Services (your 30 Sep brief, portal screenshot and the new website). `/case-studies/zajel` now tells the real engagement with real screens (30 Sep 2026): the Dubai Customs portal, the app, the new website, the AI film, creatives, SEO, branding and IT support, plus the Google reviews check (60,965 reviews at 4.3: the most-reviewed courier listing we found in Dubai, not the highest rated). **The page is ready; it waits only on ZAJEL's permission (#25).** Still open, all optional: Arabic screens (the new site's AR switch fails on the preview, so nothing Arabic is shown), which app version carries our UI (the page shows the green one on Google Play), whether the new green identity is ours (the page doesn't claim it), which creatives we may show, and IT support's scope in one line.
14. **TasHeel:** did we make the AI story reels, including the viral one, or only the presenter reels ReelsBuddy shot?
15. **Willmount:** are we still running their Instagram?
16. **TBJ:** permission to show the artist's photos and likeness.
17. **Clarix:** is the typeface Raleway? The book says "Railway".
18. **AI videos:** the lounge-chair film's on-screen text reads "SIMLY ICONIC" (a typo in the export). Also, which AI tools should we credit, if any?

## Added by Phase B (30 Sep 2026, 00:55)
Each item says what the site does until you answer. Defaults are logged in `docs/SEO-BUILD-STATUS.md` §3.

### Facts for the site
19. **Legal name:** is the company registered as an LLP? What is the exact registered name? It goes into the Organization `legalName` in the site's structured data and has to match the Business Profile verification documents (EXECUTION-PLAN §4.1 mentions an LLP certificate). *Until then:* `legalName` is "Marketlube" (`src/content/site.ts`).
20. **LinkedIn URLs:** confirm these candidates found in public search: Althameem `https://in.linkedin.com/in/althameem`, Fidal `https://www.linkedin.com/in/fidal-p-915761175/`. *Until then:* no LinkedIn links on the bylines or the person page.
21. **Business Profile street format:** how does the claimed Maps listing write the street? (e.g. "4th Floor, Phase 1, HiLITE Business Park"). The site's NAP must match it character for character. *Until then:* the master NAP is "Marketlube, P1, 4th Floor, HiLITE Business Park, Kozhikode, Kerala 673014, India" (`site.nap`).
22. **Native Arabic reviewer:** who reviews Arabic copy? *Until then:* no Arabic content (PRACTICES §4), and no page claims a native-speaker review. The lines that did (Dubai, GCC and Riyadh pages, the branding FAQ, the packaging and AI-video pages, ZAJEL's "Arabic lockups proofread by native speakers") were removed on 30 Sep; they return once you name the reviewer.
23. **Project years, cities, stacks and industries:** in `src/content/projects/real.ts`, 22 project years are marked `year: verify`, 3 industries are closest-fit guesses (the accounts CRM and Brand Reels under retail, Shine On Cleaning under construction), and 5 tech stacks are unconfirmed ("Built with Figma, Next.js, Tailwind CSS" for Skymark, Hiline and Moto Craze; "Figma, React, Node.js, PostgreSQL" for the accounts CRM; "Figma, Shopify" for Proteinuts). No project has a confirmed client city yet (`locationVerified`); one answer from you unlocks the two Calicut pages (#5). *Until then (30 Sep default):* the live site shows no year for those 22 projects (no year chip, no `dateCreated` in the structured data; the review copy still shows the estimates), the 5 stacks stay off the page (`stackUnverified`), the 3 guessed industries don't count as industry proof and /work doesn't name them (`industryUnconfirmed`), and no project counts as local proof. Confirm each year (it becomes `yearVerified: true`), stack and industry. If you'd rather show the estimated years as written, say so and `projectYear()` in `src/content/projects.ts` goes back to the written year.
24. **Public films:** the YouTube IDs (or links) of the films that may be public, including one UAE film if possible. *Until then:* no VideoObject markup at all: /ai-videos plays 15-second muted previews and "Watch the full film" opens Drive, so the marked-up film wouldn't be watchable on the page (PRACTICES §3, B5). Flip `FULL_FILMS_ON_PAGE` in `src/app/ai-videos/page.tsx` once each film plays in full there.
25. **ZAJEL written permission:** that ZAJEL is happy for us to publish the engagement: its name, the scope on the page (portal, app, website, AI film, creatives, SEO, branding, IT support) and the screens (the portal's sign-in screen, the app's Google Play screens with names blurred, and the new website, shown before its launch without its preview address). *Until then:* `/case-studies/zajel` is built and ready but stays noindex and off every link on marketlube.in (hub, home proof, service and Dubai pages, "next story"); the review copy shows it. The UAE pages mention ZAJEL only as a deliverable, and the custom software page shows the Branch Accounts CRM on marketlube.in (the review copy shows ZAJEL's portal). Flip `zajelPermission: true` in `src/content/case-studies.ts` once ZAJEL says yes.
26. **Blog bylines and dates:** approve the byline mapping: **Fidal P** on branding-cost-india, packaging-design-kerala-gulf and rebrand-vs-refresh; **Althameem Ali** on the other 21. The byline belongs to the person who supplied and approved the post (PRACTICES §4); swap any that are wrong. **Dates:** all 24 are now dated **29 Sep 2026**, the day the review link first made them public (their earlier Aug–Sep dates were never real). If you count only marketlube.in as "public", say so, and the cutover commit moves them to the cutover day.

### For cutover day (`docs/CUTOVER-RUNBOOK.md`)
27. **Access inventory** (runbook §2): who holds GoDaddy, the old Vercel account, the new Vercel team, Google Workspace admin, Resend, GA4, Clarity, Search Console, Bing, the Business Profile and Cloudinary. 2FA on for each.
28. **On-call person** for cutover day to T+48 h. *Default:* you (you hold the only Vercel Hobby login), with Fidal as backup.
29. **Uptime monitor** (UptimeRobot or Better Stack, free) on your phone: this is the condition for staying on Hobby (runbook §8.3).
30. **Lead register:** a Google Sheet (or similar) endpoint for `LEAD_WEBHOOK_URL`. On Hobby the server logs last only 1 hour, so the register is the durable record of every lead.
31. **`hello@marketlube.in`:** confirm the mailbox exists and is read. It is on every page. After launch, replace the old Gmail address on the Business Profile, Clutch, Justdial, Facebook, Instagram, LinkedIn and WhatsApp Business (checklist in runbook §12).
32. **Search Console:** a `google-site-verification` record already sits on marketlube.in's DNS. Which Google account owns it?
33. **GA4 data retention:** set it to 14 months when you create the property. The privacy policy says so.
34. **Client subdomains on marketlube.in** (runbook §10): `lalsons.marketlube.in` is live and indexable under our domain. `dsleep`, `hawksee`, `millstore`, `mill-store` and `skymark` point at nothing working. Keep, noindex or delete each? None of them is touched on cutover day.

### Added by the content fixes (30 Sep 2026, 02:00)
35. **Company history years:** when did Marketlube move into HiLITE Business Park, when did the first GCC client start, and when did the CRM and software practice begin? The /about "Short history" drafted them as 2022, 2023 and 2024, but nothing confirms them, and "2023: first GCC clients" contradicts /work, where Tea Today, Blaze and Tailor on Wheels are shown as 2024. *Until then:* marketlube.in shows only "2022 · Marketlube starts in Calicut" and "2026 · New brand & new site"; the review copy keeps the full draft. Each row returns as you confirm its year (`src/content/company.ts`).
36. **Careers benefits:** do we offer a learning budget (courses, certifications, tools) and regular one-to-ones with a path into lead roles? Both were written without a source. *Until then:* /careers on marketlube.in lists only the three perks that describe the work itself (real client work from week one, every craft under one roof, Gulf-market experience); "Learning budget" and "Room to grow" stay on the review copy only.

### Added 30 Sep 2026, 12:15 (hosting)
37. **Deploy upload size (optional, no action needed now):** Vercel Hobby caps a command-line upload at 100 MB, and the site's own videos and screenshots are near that. *Until then:* previews are re-encoded to stay under about 72 MB, which works. *Later, either:* (a) connect a GitHub repository to the Vercel project (Vercel then builds from Git and the 100 MB upload cap no longer applies; the local history is squashed first because early checkpoints hold unblurred DiYES images), or (b) share a Cloudinary upload key so heavy videos live on the existing Cloudinary account (dihhxzfq3) like the older media.

