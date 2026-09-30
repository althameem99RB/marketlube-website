# Case-study SiteScroll retrofit (run wf_ddf0b7d8-3dd, 30 Sep 2026)

Founder (H19): "make these creatives move animated, like website scrolling animation or something instead of just stagnant, across all pages if possible." His screenshot is the Xale hero (two frozen xale.in screenshots).

## Plan (15:05)

- Rule: a still gets the living capture (SiteScroll) when it shows the opening screen of a page the capture run recorded (the manifest in src/lib/site-captures.ts), desktop or phone. Crops of a section further down and other pages keep their stills (their captions describe that section or page, which the capture may not reach). Sites that aren't ours (VONA, Big Deals, Bosq, Hiline's current site) are never touched; Hiline's first site has no capture, so it keeps its stills.
- Data: `CaseImage.live?: CaseStudySlug` names whose site the still shows; pages resolve it with `captureFor({ caseStudy })` (ZAJEL gate applied there). No capture (ZAJEL on the live site before permission) = the still, as today.
- Heroes (founder's example): the still stays the poster and the LCP (preload, unchanged). The living layer (`LiveLayer`) mounts over it only after window load plus an idle moment, never under reduced motion, lite or Save-Data, fills the same box (so it can't be a larger paint, no layout shift) and fades in only after its capture has decoded. Desktop and phone frames are one `SiteScrollGroup mode="sync"`; the caption line gets the quiet Pause.
- Chapters: the still becomes a `SiteScroll` (browser frame for desktop, phone frame for a phone inset) inside the same mat; a desktop and phone pair of the same site is one sync group; the bar carries the Pause, or the caption line when only a phone frame moves.

## Built (15:20)

- `src/components/case-studies/LiveLayer.tsx` (new, client): `LiveLayer` (the living capture over its still, after load + idle, never under reduced motion, lite or Save-Data, same box, fades in after decode, aria-hidden) and `LiveControl` (the caption line's Pause, only where a layer can run).
- `Frame.tsx`: optional `live` node inside the box; it takes the place of a recorded `loop`.
- `CaseHero.tsx`: hero and side stills with `live` get a LiveLayer each (desktop capture for the landscape still, phone capture for the portrait one), one `MotionGroup` + `SiteScrollGroup mode="sync"` around the wall and caption, `LiveControl` at the end of the caption line (its row is reserved: `min-h`, no shift). Posters/LCP unchanged (`preload` still on the hero still).
- `CaseChapters.tsx` `Visual`: a `live` still becomes a `SiteScroll` (browser frame with the Pause in its bar for desktop; phone frame at the inset's old 9:17 shape so the mat never grows); a desktop + phone pair of the same site is one sync group; a phone frame alone puts the Pause on the caption line.
- `CaseList.tsx` (hub): covers with `live` get a LiveLayer, one relay group per list (one card scrolls at a time), the list's Pause under its lead (reserved row), no hover zoom on a living cover.
- `case-studies.ts`: `CaseImage.live` + 28 stills marked: Xale hero/side/cover; Clarix hero, "Homepage on a phone" (Website design), the Xale pair in Sales; DiYES hero/side/cover (side caption now "The same page on a phone": the capture hides the call bar); VONA's Xale pair (The leads); Skymark hero side, the Xale pair (Leads), "the live home page" inset (The website); Luxart and Yesjay hero/side/cover; ReelsBuddy hero/side; ZAJEL hero/side/cover ("captured 30 Sep 2026") and "the home page on a phone" (Website).
- Kept as stills on purpose: section crops and other pages (Xale feature grid, WhatsApp section, solution/location pages, llms.txt; Clarix compare section, BCA guide, college profile, enquiry form; DiYES programmes, map, forms, hero variants; Luxart vision slider, footer credit, project pages; Yesjay service/contact/FAQ/careers; ReelsBuddy pricing, offers, footer, ERP tools; ZAJEL customs page and the six phone pages), Skymark's design mockup (our Jan 2025 design on a laptop), every VONA/Big Deals/Bosq/Hiline image (not our sites; Hiline's first site has no capture).
- /work: the slider run already shows `LivingSite` on /work/<slug> for projects with a capture (Skymark website, Healthy Sugar, Furnixr on review); nothing else to convert (Moto Craze and Hiline's first site have no capture).

## Fix (15:45): a re-render froze the scroll

The first hero check showed the living layers in place but still. Cause: `LiveLayer` flipped a React state to fade in, the re-render handed `SiteScroll` a new `dangerouslySetInnerHTML` object, and React 19 re-set the frame's innerHTML, so the engine kept animating the detached track while the new one sat at the top. `LiveLayer` now renders its `SiteScroll` once (memoised element) and fades in through the DOM (style.opacity), never state. After the fix: Xale 1440 and Luxart 390, desktop and phone frames scroll in step (Playwright, 1 s samples).

Note for the slider run: any client parent that re-renders a `SiteScroll` after its engine has booted will freeze it the same way. Memoising `{ __html: html }` in `SiteScroll.tsx` (useMemo) would make the component immune.

## Checks (16:05)

- Chapter Pause moved to the caption line for every chapter figure: the phone inset covered the browser bar's control on the Xale pairs.
- Hero caption row reserves its height (`min-h-5`), so the Pause appearing after load shifts nothing.
- tsc: clean apart from two stale `.next/types/validator.ts` entries for routes that no longer exist (blog/cover-lab, dev/industry-art), not from this change. `node scripts/check-dashes.mjs`: clean.
- Dev 200: /case-studies, xale, clarix, diyes, vona-school-of-design, skymark-education, luxart-builders, yesjay, reelsbuddy, zajel (plus bosq, big-deals-realtors, hiline-developers untouched: no capture of their sites), /work/skymark-education-website, /work/healthy-sugar-company-ecommerce, /work/furnixr-ecommerce.
- Playwright at 390 and 1440 (screens in the scratchpad `retrofit/shots/`): every hero, the chapter figures of Clarix, VONA, Skymark and ZAJEL, and the hub. LCP never a capture (1440: the H1 or the lede; 390: the hero still, same as before); layout shifts none on every run; frames scroll (desktop and phone in step), relay on the hub, reduced motion mounts nothing (the stills show). 6 s videos: `video-xale-hero.webm` (the founder's example, both frames scrolling) and `video-vona-xale-chapter.webm`, plus 1 s filmstrips, looked at.
- Not converted, on purpose: the small "Next story" tile in the credits (a link tile with no room for a Pause, and a sixth mover per page for little gain). Worth a look: the Yesjay captions say "the site we designed and built" while the capture manifest's evidence says to say "designed" only once the founder confirms design (content question, not changed here).
