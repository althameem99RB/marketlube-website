# ⚠️ READ FIRST — status as of 07:55 (lead)
The r2:wiring agent applied most of these patches before a logout interrupted it (checkpoint 3f79b71). ALREADY APPLIED — verify, don't redo:
- src/app/page.tsx: ProofStory (after the work rail), EcommerceStrip, `{aiVideosLive && <AiVideosTeaser />}`.
- src/app/services/[slug]/page.tsx: `<EcommerceShowcase id="stores" />` on ecommerce-development; ServiceWork + service-meta now carry case-study proof links (/case-studies/<slug>) and showcase links.
- src/app/industries/[slug]/page.tsx + new _components/IndustryCases.tsx: case-study links on industry pages.
- Sitemaps: new src/app/sitemap-case-studies.xml, sitemap index updated, pages/services/work sitemaps updated.
- src/app/llms.txt/route.ts updated; src/content/real.ts (+ The Healthy Sugar Company, Furnixr entries) and media.ts (local screenshot support) updated.
tsc is clean and /, /case-studies, /services/ecommerce-development, /sitemap.xml, /sitemap-case-studies.xml and /llms.txt all return 200.
Still to check: the "studio" comment in page.tsx, the footer links for "AI videos" and "Case studies" (M1-B), and a full curl of every sitemap URL (wiring-misc).

# Integration patches pending (from R1/R2 builder reports)
Each section is a builder's full report; apply the "patches needed elsewhere" parts. Written 2026-09-29 07:50 by the lead.


## r2:ecommerce

The e-commerce showcase is built and checked at 1440, 1024 and 390, but it isn't on any live page yet. Both mounts are in files I don't own, so the wiring step needs to apply the two patches below. Chrome's console showed no errors or failed requests, no page scrolls sideways, and TypeScript reports nothing in my files. The only TypeScript errors are three in other agents' work (`markets.ts` is missing the three new services).

**What I built**
- **"Stores we've built" section** (`EcommerceShowcase`, anchor `#stores`). The Healthy Sugar Company and Furnixr each sit on a flat panel in their own colour (red, gold). The tall home-page screenshot is in a plain browser window, with the phone screenshot overlapping it.
  - **Hover:** the page scrolls from the hero down to the best sellers, starting on the first frame, and the window zooms slightly. Keyboard focus does the same. On touch screens, or with reduced motion, the top of the page is shown without movement.
  - **Links:** each live store shows "Visit store ↗", which opens a new tab with `rel="noopener"`. Proteinuts has no live link, so it uses its real photo and links to its existing project page.
  - **Captions:** Live store (or Client store) · Design + build, then the name, one factual line, platform · market, and the link. No numbers, reviews or results.
- **Concept stores row:** Mistline Coffee, Kayavi Store, Drapewell, Ohmline, Barhi House and Lumira Store, each tagged "Concept".
  - Four use Unsplash photos. Each URL returned 200 and has a photographer comment in the code.
  - Kayavi and Barhi House are flat colour blocks.
  - A note says they aren't client work and the photos are placeholders. On phones and tablets the row swipes.
- **Home teaser** (`EcommerceStrip`): the three real stores only, every tile linking to `/services/ecommerce-development#stores`. On desktop it opens with a cream "stores" colour block; on phones it's a swipe row. It is 0.56 of the screen height at 1440, 0.62 at 390 and 0.53 at 768.
- **Over the height guideline:** the full showcase section is about 1.8 screens tall at 1440, against the guide's roughly 1.2. The concept row adds about 0.6 of that.

**Files** (all new)
- /Users/althameem/Marketlube website/src/content/showcase/ecommerce.ts
- /Users/althameem/Marketlube website/src/components/showcase/EcommerceShowcase.tsx
- /Users/althameem/Marketlube website/src/components/showcase/ConceptRow.tsx
- /Users/althameem/Marketlube website/src/components/showcase/Frames.tsx
- /Users/althameem/Marketlube website/src/components/showcase/showcase.module.css
- /Users/althameem/Marketlube website/src/components/home/EcommerceStrip.tsx
- Progress notes: /Users/althameem/Marketlube website/docs/progress/ecommerce.md

To preview the components I briefly added a page at `src/app/dev/ecommerce/page.tsx`, outside my folders, and deleted it afterwards.

**Screenshots** (in /private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/r2/ecommerce/)
- `d1440.png`: desktop, full page
- `hover1440.png`: desktop, hover state
- `t1024-crop.png`: tablet
- `m390-2col.png`: phone

**Patches needed elsewhere**
1. `src/app/services/[slug]/page.tsx`. Add:
```tsx
import { EcommerceShowcase } from "@/components/showcase/EcommerceShowcase";
```
   Then replace `<ServiceWork service={service} />` (section 5) with:
```tsx
{service.slug === "ecommerce-development" ? <EcommerceShowcase id="stores" /> : <ServiceWork service={service} />}
```
   This keeps the page at 8 sections and avoids showing Proteinuts twice. The alternative is to keep `ServiceWork` and put the showcase right after `<ServiceOverview>`; that makes 9 sections.
2. `src/app/page.tsx`. Add:
```tsx
import { EcommerceStrip } from "@/components/home/EcommerceStrip";
```
   Then put `<EcommerceStrip />` right after `<WorkRail />`. That makes 12 sections plus the closing call to action, over the home budget of 11.
3. The showcase data doesn't depend on adding The Healthy Sugar Company or Furnixr to `real.ts`. The research note (§5c) has those entries ready to paste.

**Questions for the founder**
1. Is "Design + build" the right scope for all three stores? Neither live site credits Marketlube.
2. Can we show the screenshots and link to both live stores, and should they be fixed first? Visitors who click through will see:
   - **Furnixr:** hard-coded "Verified Buyer" reviews, "4.7/5 (69 reviews)", and "Only 1 left" on every product.
   - **The Healthy Sugar Company:** leftover template demo text and a "Home Basic" page title.
3. Which city is Furnixr in? It currently says "India".
4. Is the Proteinuts store live, at what address, and is it really Shopify? The project page already says Shopify, but that's still unconfirmed.
5. Are you OK with the six concept names, and with turning the fictional Kayavi and Lumira brands into stores? The names haven't been trademark-checked.


## r2:new-services

All three services are live at /services/ai-video-production, /services/portal-development and /services/it-support. But `tsc` fails until one patch is applied to a file I don't own (Patch 1), and the pages don't link to their proof pages yet (Patches 2 and 3).

## Verification
- **New pages:** each returns 200 with one H1, the right title (43/46/45 characters plus " | Marketlube"), a meta description of 159/159/153 characters, a canonical URL, and Service, OfferCatalog, FAQPage and BreadcrumbList JSON-LD.
- **Every list picks them up:**
  - The /services hub reads "with 14 services" and its ItemList has 14 entries.
  - sitemap-services.xml has 14 URLs, and llms.txt lists all three.
  - The footer columns, header mega menu, mobile menu and contact form all read from services.ts, so they include the new services without any code change.
- **Home:** the heading now reads "Fourteen disciplines. One team.", and the three new tiles link to their pages.
- **Layout at 390 and 1440** (on the 3 new pages, /services and the home bento): no horizontal overflow, no console errors, no 4xx responses. "Imagined." fits at 390 with 2px to spare.
- **Hardcoded counts:** grep found no "Eleven" or "11 services" left in `src`.
- **tsc (run once):** the only error from this change is in `src/components/sections/places/markets.ts` (Patch 1). `project-meta.ts` had already been updated by another agent. Two other errors in `.next/types/validator.ts` point at deleted routes (cover-lab, dev/industry-art) and have nothing to do with this change.

## What I built
- **The three services** (same shape and depth as the existing 11; FAQs have no prices; outcomes are targets and policies, not results):
  - **AI Video Production** — Brand pillar, tagline "Imagined.", keyword "AI video production company Kerala". Labels all AI footage and never recreates a face or voice without written consent.
  - **Portals & Custom Software** — Build pillar, tagline "Portals.", keyword "custom software development company Kerala" (the keyword research's proposed 12th page). Uses the ZAJEL customs portal (described as being designed) and the ReelsBuddy platform as proof.
  - **IT Support & Managed Services** — Build pillar, tagline "Sorted.", keyword "IT support services Kerala". Covers devices, Google Workspace and Microsoft 365, email and domains, backups, security basics and a helpdesk, on UAE hours for Gulf clients. No SLAs or prices.
- **Home bento:**
  - The count word goes past twelve now, via a small helper in the bento.
  - AI video is a flat yellow "ai video" block. On phones it becomes a wide banner so the Brand row has no gap.
  - Portals shows the real ReelsBuddy projects-board screenshot, captioned "Our own product: ReelsBuddy" rather than "Client:".
  - IT support is a flat green "it support" block.
  - The "brand" block now sits at the start of its row, so "ai video" and "brand" never sit side by side and read as one phrase.
- **Header mega menu:** preview entries for the new services link to /ai-videos (which is live), /case-studies/reelsbuddy and /case-studies/zajel.
- **Build pillar blurb:** changed from "Products that do the work" to "Systems that do the work", because Build now includes IT support.

## Screenshots (3 of 6)
In `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/r2/new-services/`: `bento-1440.png`, `bento-390.png` (the new tiles on desktop and phone) and `ai-1440.png` (the full AI video page).

## Patches needed elsewhere
1. **REQUIRED — `tsc` and `next build` fail without it.** In `src/components/sections/places/markets.ts`, add three entries to `serviceArt`:
   - after `"video-production"`: `"ai-video-production": { color: C.sun, word: "AI video." },`
   - after `"crm-development"`: `"portal-development": { color: C.cyan, word: "Portals." },`
   - after `"app-development"`: `"it-support": { color: C.green, word: "IT support." },`
2. **Proof links on the new pages.** Right now all three fall back to "More work from the team." In `src/content/case-studies.ts`:
   - ZAJEL `services` → `["web-development", "seo", "branding", "ai-video-production", "it-support", "portal-development", "ui-ux-design"]`
   - ReelsBuddy `services` → `["video-production", "crm-development", "portal-development", "web-development", "seo"]`
   - Result: the Portals page features ReelsBuddy with ZAJEL under "More case studies"; the AI video and IT support pages feature ZAJEL; the case-study pages link back to the new service pages.
3. **/ai-videos link from the AI video page.**
   - In `service-meta.ts`: `export const SHOWCASE: Partial<Record<Slug, { href: string; label: string }>> = { "ai-video-production": { href: "/ai-videos", label: "See the AI video showcase" } };`
   - In `ServiceWork.tsx`, the header link: `href={showcase?.href ?? (work.tagged ? workHref(service) : "/work")}`, label `{showcase?.label ?? "See all work"}`, where `showcase = SHOWCASE[service.slug]`.
4. **Recommended: dedicated looks in `looks.ts`.** Without them, the AI video hero shows Kursii, Tea Today and Proteinuts brand work, and IT support shows Xale CRM screens. Captions are honest, but the work shown is for other services.
   - `"ai-video-production": { tone: "sun", word: "ai video", wall: [PHOTO_WALL, WORD, PHOTO_NOTES, PHOTO_TEAM], gallery: [PHOTO_NOTES, PHOTO_TEAM, PHOTO_WALL], cover: WORD }`. Use no landscape stock here, so no photo can be mistaken for AI output.
   - `"portal-development": { tone: "cyan", word: "software", wall: [file(".../reelsbuddy/projects-board.webp", …, "0% 0%"), WORD, file(".../reelsbuddy/leads.webp", …), PHOTO_WALL], gallery: [reports.webp, hiring.webp, XALE_HOME], caseStudy: "reelsbuddy" }`
   - `"it-support": { tone: "green", word: "helpdesk", wall: [PHOTO_TEAM, WORD, PHOTO_RACK, PHOTO_NOTES], gallery: [PHOTO_RACK, PHOTO_NOTES, PHOTO_TEAM], cover: WORD, caseStudy: "zajel" }`, where `PHOTO_RACK` is Unsplash `photo-1785682117346-4b114502e9b8` (Valentin Lacoste; returns 200; alt "A technician's hands testing a server rack").
5. **Copy that still lists only the old services:**
   - `src/app/services/page.tsx` DESCRIPTION → "Ads, social, SEO, branding, video, AI video, websites, CRMs, portals, apps and IT support for India & Gulf brands, from one Calicut team. 59+ projects shipped." (159 characters)
   - `service-meta.ts` PILLAR_COPY: brand line → "Branding, packaging, video & AI video production"; build line → "Websites, e-commerce, UI/UX, CRMs, portals, apps & IT support"; update both bodies to match.
   - `service-meta.ts` CATEGORY: `"ai-video-production": "video"`, `"portal-development": "crm-software"`.
   - `service-meta.ts` RELATED: AI video → video, social, performance; portal → CRM, UI/UX, app; IT support → web, portal, CRM.
   - `src/content/company.ts`, FAQ "What services does Marketlube offer?": add "AI video production", "portals" and "IT support".
   - Optional: the Engineering entry in `about/_components/disciplines.ts`.
6. **SEO clash.** /ai-videos is titled "AI video production agency in Kerala & UAE" and carries a Service JSON-LD, which is the same target as the new service page. It's noindex today, so there's no clash yet. When it goes live:
   - Move it to showcase intent, e.g. title "AI Video Showcase: Films for Kerala & UAE Brands".
   - Drop its Service JSON-LD and keep the VideoObjects.
   - Link its intro to /services/ai-video-production.
7. **Optional:**
   - Extend `WORDS` in `home/format.ts` to "Twenty"; the bento's own teens helper can then go.
   - Give the three new URLs a lastmod of 2026-09-29 in `sitemap-services.xml`.

## Questions for the founder
1. Which AI video tools does the team actually use? The chips on the AI video page currently name categories (text-to-video, image-to-video, AI voice, upscaling) plus the editing software.
2. Are you happy to commit publicly to these?
   - "100% of AI footage labelled"
   - "0 faces or voices recreated without written consent"
   - "tools whose terms allow commercial use"
3. For IT support:
   - Where do on-site visits happen?
   - Do you call it an "IT AMC"?
   - Can you commit to "100% of admin accounts on 2FA" and "daily backups with tested restores"?
4. The Portals page is indexable and names ZAJEL while that work is still in progress. The home page already names them too. Is ZAJEL OK with that?
5. The three new pages have no prices. Do you want planning ranges like the other services have?
6. The tagline words "Imagined.", "Portals." and "Sorted." and the "Systems that do the work" blurb are easy to swap if you'd prefer others.

## Files changed
- `src/content/services.ts`
- `src/content/types.ts`
- `src/content/site.ts`
- `src/components/home/ServicesBento.tsx`
- `src/components/home/ServiceVisual.tsx`
- `src/components/layout/Header.tsx`
- `docs/progress/new-services.md` (progress notes)


## r2:ai-videos

The AI videos section is built: a `/ai-videos` page and a home teaser, with 12 clearly labelled sample slots until real films exist. The home teaser isn't on the home page yet, because `src/app/page.tsx` isn't mine (patch below). I checked both at 1440 and 390: no horizontal overflow, no clipped text, no console errors, and tsc is clean for these files.

**Files (all new)**
- `src/content/ai-videos.ts`: the typed entries, category colours and helpers. `aiVideosLive` is true only when at least one entry is a real film with a `src`.
- `src/app/ai-videos/page.tsx`
- `src/components/ai-videos/`: `AiVideoTile.tsx`, `AiVideoGallery.tsx`, `AiVideoFilter.tsx`, `AiVideoPlayer.tsx`, `HowWeMake.tsx`, `media.ts`, `ai-videos.module.css`
- `src/components/home/AiVideosTeaser.tsx`
- `docs/progress/ai-videos.md`

**What I built**
- **Adding a film:** it's one entry. Paste a Cloudinary or `/public` MP4 URL as `src` and set `placeholder: false`. Cloudinary links get a 15-second muted preview and a first-frame poster automatically. I tested this with two real reels on a temporary route, which I've deleted.
- **Sample slots:** 12 of them, two per category, with no client names and no tool names. Each is a flat colour block with one big word ("launch", "tour", "eid", "onam", "ugc", "film"), shaped to its real format. Each has a small "Sample — AI film coming soon" label.
- **Playback:** on desktop a film plays muted on hover; on phones the one in the middle of the screen plays. Only one plays at a time, and nothing loads until it plays. Tapping pauses it, and with reduced motion nothing plays on its own.
- **Page layout:**
  - H1: "AI video production agency in Kerala & UAE".
  - A short intro that says where a real shoot still wins.
  - A category filter.
  - The grid: equal-height rows on desktop, a thumbnail-and-caption list on phones.
  - A four-column "How we make them" strip, then the closing CTA and breadcrumbs.
  - The page is noindex while every entry is a sample.
- **Home teaser:** a heading and one row of tiles on desktop (about 0.55 of the screen), a swipe row on phones (0.80). It shows nothing if the content file is empty.

**Screenshots** (in `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/r2/ai-videos/`): `d-page.png` and `m-page.png` were taken before a fix, so their tiles are wrong. Use `d-grid.png` and `d-grid-end.png` (current desktop grid) and `m-teaser.png` (current phone teaser). `d-teaser.png` is the desktop teaser before its heading was resized.

**Questions for the founder**
1. **This page overlaps an existing one.** `/services/ai-video-production` already targets "AI video production company Kerala" with a near-identical title. I kept the H1 from the brief, but gave this page a different browser title ("AI videos: ad films, walkthroughs and reels") and linked it to the service page. Once it's indexed, the two could still compete, so should the H1 move to a showcase angle?
2. **Show samples on home?** Should the home teaser appear now with sample slots, or only after the first real films are in?
3. **Watch with sound:** do you want a way to watch a full film with sound (a pop-up player or a YouTube link)? Right now it's muted previews only.

**Patches needed in files I don't own**
- `src/app/page.tsx`: add `import { AiVideosTeaser } from "@/components/home/AiVideosTeaser";` and put `<AiVideosTeaser />` right after `<ReelsStrip />`. The home page already has 12 sections against a budget of 11, so you may want to merge or drop one. To show it only once real films exist, use `{aiVideosLive && <AiVideosTeaser />}`.
- `src/components/layout/Footer.tsx`, "Company" column: add `{ href: "/ai-videos", label: "AI videos" }` after "Case studies".
- `src/app/sitemap-pages.xml/route.ts`: import `aiVideosLive` from `@/content/ai-videos`, then add `...(aiVideosLive ? ["/ai-videos"] : [])` to `PAGES`.
- `/services/ai-video-production`: add a link back to `/ai-videos` ("See our AI videos").
- `llms.txt`: add `/ai-videos` once films are live.


## r1:copy

**Copy sweep: final report**

In the files I own, Marketlube no longer calls itself a studio anywhere. The growth-partner line and "every rupee has to earn its keep" are now in the brand-defining places. But the About, Careers, service and location pages still show "studio" in the browser. That text lives in files I don't own, so the lead has to apply `non-owned-studio.patch` before launch. The checks passed: posts validate (24/24) and the typecheck shows nothing in my paths.

Most of this was done in an earlier run that was cut off; that work is in commit 0b53ccd. This run checked it, finished one blog line, rebuilt the patches and ran the checks.

**Files changed (owned only)**
- `src/content/company.ts`
  - "Studio" became office, team or room throughout.
  - The about story's opening paragraph now says "a business shouldn't need five agencies to grow; it needs one growth partner".
  - The last story paragraph says "how we keep score: every rupee you spend with us has to earn its keep", as a principle, not a promised return.
  - The first home FAQ answer now reads "We're a growth partner to…".
  - The 2026 timeline entry now reads "a growth partner for brands across India and the Gulf".
  - Removed the self-label "We call it the new-age agency."
- `src/content/site.ts`
  - Tagline: "A growth partner for brands across India & the Gulf".
  - Description: keeps "digital marketing agency in Calicut (Kozhikode)" and adds the growth partner and rupee lines.
- `src/content/locations.ts`: 21 studio mentions changed to office, team or HiLITE Business Park.
- `src/content/blog/branding-cost-india.md`: two lines. "Lets a studio propose" became "a designer or agency". This run also changed "studios outside the metros" to "agencies outside the metros, Kerala included", because it sat right before "the identities we scope" and read as Marketlube describing itself.
- `src/app/llms.txt/route.ts`: the office line now notes it is the HQ, and there is a new "How we work" line (growth partner; "Forecasts are planning estimates, not guaranteed returns").
- `src/lib/seo.ts`: the Organization and ProfessionalService structured data now carry `description: site.description`.
- `docs/progress/copy.md`: progress notes.

**"Studio" kept on purpose** (none of these describe Marketlube)
- **Photo and film sets:** the video service copy, image alt text, project shoot lists, and "crews and studios" in blog posts.
- **Product name:** Looker Studio.
- **Client types:** bridal and fitness studios, and the Coastline interiors studio.
- **Job-market terms:** the careers line "Several years in a studio or agency", and the freelancer / studio / agency price tiers in the branding post.

**Checks**
- `node scripts/validate-posts.mjs` passed (exit 0, 24/24).
- tsc (run once) shows nothing in my paths; the only error is the `.next/types/validator.ts` noise.
- Checked with curl: `/llms.txt` has no "studio" and its summary is the new description. `/blog/branding-cost-india` shows the new line. `/about` structured data has the new slogan and the "one growth partner" text.
- Screenshot: `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/r1/copy/about-390.png`. The script reported no sideways overflow at 390px and no console errors. I didn't open the image; the page is 15,267px tall at phone width.
- Performance: text changes only. No new JavaScript, assets or animation.

**Patches for files I don't own**
All three are in `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/r1/copy/`. Each passes `git apply --check` on its own, and all three apply cleanly one after another. To apply, run `cd "/Users/althameem/Marketlube website" && git apply <that folder>/<name>.patch`.

1. **`non-owned-studio.patch` — must apply before launch** (24 hunks, 13 files):
   - **`about/page.tsx`:**
     - Meta description becomes "Marketlube is a digital marketing agency and growth partner in Calicut, Kerala: 59+ projects for 23 brands across India and the GCC. Meet the team." (147 characters).
     - "Marketlube is a studio of strategists…" becomes "Marketlube is a growth partner: one team of strategists…".
     - One code comment.
   - **`about/_components/Studio.tsx`:** "The studio" → "The office"; "Our studio sits in" → "Our office is in"; "Studio hours" → "Office hours".
   - **`about/_components/Story.tsx`:** "One studio, every craft, one number." → "One team, every craft, one number."
   - **Careers:**
     - `page.tsx`: "Careers · Calicut studio" → "Calicut office".
     - `Openings.tsx`: "our Calicut studio" → "our Calicut office".
     - `HiringCard.tsx`: "Five crafts. One studio." → "One team."
   - **`services/_components/service-meta.ts`:** "one studio in Calicut" → "one team in Calicut".
   - **`ServiceProof.tsx` and `ServiceWork.tsx`:** "From the studio" → "From our portfolio"; "More from the studio." → "More of our work."
   - **`places/markets.ts`:** "Six capitals · one studio" → "one team"; "The studio — HiLITE Business Park" → "Our office — HiLITE Business Park".
   - **`LocationPage.tsx`:**
     - "Studio in Calicut" → "Office in Calicut".
     - "Same studio. Other shores." → "Same team. Other shores."
     - "Studio hours" → "Office hours".
     - "Our studio day, in X time" → "Our working day, in X time".
     - "Studio open" → "Office open".
   - **`places/LiveClock.tsx`:** "Studio hours / open now / closed" → "Office …".
   - **`src/app/page.tsx`:** one code comment.
   - Left alone because visitors never see them: code names (`Studio`, `studioHours`, `StudioStats`, `StudioStatus`), the `#studio` anchor, the `kursiiReelStudio` media key, and the generic "Studio" labels in the fake browser mockups (`art/mock/util.ts`).
2. **`about-hero.patch` — optional:** changes the About page headline from "The new-age marketing agency." to "Your growth partner."
3. **`rupee-dedupe.patch` — optional, recommended.** "Every rupee you spend with us has to earn its keep" now appears word for word in both the CTA band and the footer on every page. That makes four times on the home page (with HomeIntro and ServicesBento) and three on blog posts. Repeating a slogan like that reads as AI-written. The patch:
   - Changes the CTA band line (`CTABand.tsx` line 114) to "You get a written plan and quote before anything starts."
   - Changes the ServicesBento line (lines 91–92) to "…from one growth partner in Calicut — one plan, one report, nothing lost between agencies."
   - Drops the rupee clause from the blog `ArticleFooter.tsx` (line 43).
   - Keeps it in HomeIntro and the footer.

**Questions for the founder**
1. Should the About headline stay "The new-age marketing agency." or become "Your growth partner."? And should the careers headline "Build the new age with us." stay?
2. Which one place should carry the rupee line on every page: the CTA band or the footer?
3. Are the timeline years right (2022 opened at HiLITE, 2023 first GCC clients, 2024 CRM work)?
4. Are "₹12Cr+ client revenue driven" and "96% client retention" still accurate? Those figures come from the old site and now show in llms.txt and on the site.


## r1:finish:chrome

finish:chrome is done. All the must-haves are in place and checked in source, in server HTML and in screenshots. This run found and fixed one real bug: the CTA band could show as an empty cream block. Two things outside my files still need action before launch: the `/case-studies` page doesn't exist yet, and the About page still imports the old "Studio" component name.

**Files changed this run**
- `/Users/althameem/Marketlube website/src/components/sections/CTABand.tsx`: the band's entrance hid its content even after the page had loaded late and the visitor had already scrolled past it. At 1440 it rendered as an empty cream block and never came back. It now only hides the content while the band is still below the fold. Otherwise it is left visible. Re-shot at 1440 and 390 after the fix: the heading is fully visible.
- `/Users/althameem/Marketlube website/src/components/layout/Footer.tsx`: sitemap links are now 44px tall on phones (32px from tablet up). Two-line links like "Performance Marketing" and "Social Media Marketing" no longer run together.
- `/Users/althameem/Marketlube website/docs/progress/finish-chrome.md`: progress notes.

The earlier runs' work (Header, header.module.css, Footer, WhatsAppPill, CTABand, PageHero, FAQ, Breadcrumbs, /contact and its components, not-found, privacy and terms, og/fonts.ts, opengraph-image) was already committed in 0b53ccd. I checked it rather than redoing it.

**Must-haves**
- **PageHero:** there is a space before the kicker inside the H1. The gap under the title is sized to clear the letter descenders plus real breathing room, including at poster size. The H1s read correctly on /services, /contact, /privacy-policy and /terms.
- **OG image:** one-line logo (white "marketlube" plus the gradient dot), Poppins fonts bundled in the repo so there is no network call, and the font family is always "Poppins", never undefined. It renders 1200×630 and returns 200.
- **No "studio":** none in the visible text of /, /contact or the 404. What's left:
  - Two photo-set alt texts, which are allowed.
  - The media key `kursiiReelStudio`.
  - The `StudioStatus.tsx` shim, kept only because `about/_components/Studio.tsx` still imports it.
- **Promise line:** "Every rupee you spend with us has to earn its keep." appears in both the CTA band and the footer.
- **Header:**
  - Blur is 8px and only while scrolled; low-end devices get none.
  - It hides on scroll down and returns on scroll up, driven by the existing smooth-scroll event with no layout reads. The Playwright run showed hidden on the way down and visible on the way up.
  - The mega panels only mount while open.
  - The "Start a project" button and the WhatsApp pill animate only transform, opacity and colour.
- **Nav:** Work · Services · Industries · Case studies · About · Blog on desktop, the same plus Contact in the mobile menu. "Case studies" is also in the footer's Company column.
- **Hovers:** every hover in my files settles in 150–250 ms.
- **AI tells:** none left in these files. No glass cards, glows, gradient text, numbering or circular arrow buttons on every card. The chrome uses flat solid colour, real work, hairlines and plain type.
- **Checks:** the typecheck showed no errors in my files. It ran once, before the last two edits. Those edits are small, and both pages compiled and ran cleanly in Playwright afterwards. No horizontal overflow at 1440 or 390, and no console errors apart from the 404 page's own expected 404.

**Screenshots** (in `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/r1/finish-chrome/`)
- Open mobile menu at 390: `sheet-_contact-390.png` (plus `-services` and `-end`)
- /services poster hero at 1440: `top-_services-1440.png`
- OG image: `og.png`
- CTA band and footer after the fix: `bottom-_about-1440.png`, `bottom-_about-390.png`
- 404 at 390: `top-_this_does_not_exist-390.png`
- Mega menus at 1440: `mega-_-1440-services.png`, `mega-_-1440-industries.png` (from an earlier run)
- /contact at 390: `top-_contact-390.png` (from an earlier run)

**Perf notes**
- Header and WhatsApp pill: no scroll listeners of their own, no per-frame work, no React re-renders while scrolling.
- Mega menu: pictures mount the first time they're pointed at, and only the reel on show plays (others show a still frame).
- CTA band: one short entrance triggered once; its reel plays only while on screen.
- Office clock: updates once a minute and skips when the tab is hidden.
- FAQ: native open/close with an opacity/transform fade only.

**Patches for files I don't own**
1. `/case-studies` doesn't exist yet (`src/app/case-studies/` is missing; the case-studies agent is still building it), so the nav and footer links 404 right now. It must land before launch. If it won't, remove the entry in `Header.tsx` lines 60–67 (the splice in the `NAV` builder) and `{ href: "/case-studies", label: "Case studies" },` in `Footer.tsx`. I can make that change.
2. `src/app/about/_components/Studio.tsx`:
```diff
-import { StudioStatus } from "@/app/contact/_components/StudioStatus";
+import { OfficeStatus } from "@/app/contact/_components/OfficeStatus";
@@
-                <StudioStatus className="mt-2" />
+                <OfficeStatus className="mt-2" />
```
   Then delete `src/app/contact/_components/StudioStatus.tsx` once `grep -rn StudioStatus src` comes back empty. `studioHours` in `components/sections/LocationPage` is another code-only "studio" name for that file's owner.
3. The owner of `src/app/services/page.tsx` should know its hero side panel still has AI tells: a glass bordered card, 01/02/03 numbering, circular arrow buttons, and ringed thumbnail stacks. It shows in `top-_services-1440.png`.
4. Optional: `src/app/blog/[slug]/opengraph-image.tsx` ships its own copy of the Poppins files and draws the logo as "marketlube." with a plain full stop. It could import `ogFonts` from `@/components/layout/og/fonts` and draw the gradient dot to match.

**Questions for the founder**
- The footer year is hard-coded as © 2026. Should it update each year or be left?
- Are the office hours right: Mon–Sat, 9:30 am – 6:30 pm IST?
- WhatsApp and Call use the same number. Is that right?


## r1:home-rest

The home-page sections I own are ready at 1440 and 390. A pass earlier tonight did the v3 rewrites; this pass verified them in screenshots and fixed four bugs it found. There are no console errors at either width, no horizontal overflow at 390, and tsc is clean for my files.

**Files changed this pass** (all in `/Users/althameem/Marketlube website/src/components/home/`)
- `StatsPresence.tsx`: the SSR text read "Since 2022we've been" because JSX dropped the space next to `&apos;`. It now reads "Since 2022, we've been…" (checked in the served HTML). Stat and photo tiles are square on phones instead of 4:5, which takes the section from 1250 to 1120 px at 390.
- `LatestInsights.tsx`: the post details line was wrapping as "10 / min read", and my first fix made the page 484 px wide at 390. It is now two pieces, the topic in its colour and then "date · N min read", so it only wraps between them. The two smaller posts show topic and date only.
- `HomeFaq.tsx`: "9:30 am – 6:30 pm IST" now stays on one line, so "IST" no longer ends up alone on a line at 390.
- `ShowreelScene.tsx`: the caption row sits higher on desktop (`lg:pb-16` → `lg:pb-24`), so the film tabs no longer crowd the WhatsApp button.

**What the sections look like now (v3)**
- **Stats:** flat lime, cream, tangerine and cyan tiles with huge ink numbers from `site.stats`, alternating with a Calicut photo and a Dubai photo that show local time. Markets below are a plain list of text links. The old glowing map, comets and chips are gone.
- **Insights:** heading is now "Field notes. No fluff." with no "studio". Layout is one big post with two smaller ones in a list, and each picture is a flat colour word tile beside a photo. No ↗ buttons or glow.
- **FAQ:** a solid green WhatsApp block with the real number and hours, and no mock chat window.
- **Reels:** plain 9:16 videos with captions and two flat word tiles ("reels" in coral, "shorts" in yellow). The fake Instagram frame and heart animations are gone.
- **Showreel:** no gradient text, glow, "01/03" counters or overlay graphics. It has a lime "Video production" button and plain text film tabs.
- **Work rail:** real client work only, large images with small corners and plain captions, ending on a lime "all work" tile. No ↗ buttons, numbering, chips or glass.
- **Studio sweep:** no "studio" in my files or the rendered home page. The only hits are the photo-set alt texts "dark studio" and "curved studio set".
- **Hovers:** all settle in 150–250 ms.

**Section heights**
- **1440:** reels 0.99 viewports, stats 1.11, insights 1.04, FAQ 0.78. The showreel and work rail are pinned on desktop only.
- **390:** stats 1.33, insights 1.42, FAQ 1.32. These are over the ~1.2 target because content stacks on phones; I left them.

**Performance**
- **Videos:** each section plays one video at a time. The showreel plays only when at least half on screen and the tab is visible; the reels strip plays one reel when at least 60% visible. All videos use `preload="none"` with posters and pause offscreen or when the tab is hidden. The showreel and reels strip are never playing at the same moment.
- **Pins and scroll:** both pins are desktop-only. The work rail moves one transform and its pin is capped at 250vh.
- **Animated properties:** no animated filters or shadows. The one exception to transform/opacity-only is the showreel frame's `clip-path: inset()` reveal, which build-guide rule 4 allows.

**Screenshots** (in `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/r1/home-rest/`)
- `1440-A.png`: showreel end state, reels, work rail start and end.
- `1440-B.png`: stats, insights, FAQ. Taken before the fixes above.
- `390-A.png`: showreel, reels, work rail.
- `r2/390-A.png`: stats, insights, FAQ after the fixes.
- The single-section PNGs are in the same folder.

**Questions for the founder**
1. The Calicut and Dubai tiles use Unsplash placeholders (Faras VV's aerial of Kozhikode beach road, Emma Harrisova's Dubai Marina). Can we swap in a real HiLITE office or team photo? The Dubai tile is deliberately not called an office, since the FAQ says there's no Gulf office.
2. Can we show the reels captioned "Fashion", "Travel", "Brand film" and "Story", and the festival and corporate event films in the showreel, publicly as Marketlube work?
3. The WhatsApp block says "Replies Mon–Sat, 9:30 am – 6:30 pm IST", taken from `site.hours`. Is that right?

**Exact patch for a file I don't own**

`src/app/page.tsx` (lead): only the section comments change; they are out of date and one mentions "studio".
```diff
-      {/* 4 · Pinned statement + showreel (void, three-film viewfinder) */}
+      {/* 4 · Pinned statement + showreel (desktop pin; three films, one plays at a time) */}
       <ShowreelScene />
-      {/* 5 · Reels strip — the short-form side of the same studio */}
+      {/* 5 · Reels strip — short-form video, one reel plays at a time */}
       <ReelsStrip />
-      {/* 6 · Pinned selected-work rail (ambient light follows the project) */}
+      {/* 6 · Pinned selected-work rail (real client work, lime "all work" end tile) */}
       <WorkRail />
-      {/* 7 · Stats + Calicut ↔ Gulf route map (blue-hour) */}
+      {/* 7 · Stats as flat colour tiles + Calicut/Dubai photos + markets index */}
       <StatsPresence />
```

**For other owners:** in the 1440 FAQ shot, the "Dubai and the GCC" row showed "|" instead of "+". It didn't show at 390 and may have been caught mid-animation; worth a look in `src/components/ui/FAQ.tsx`. The global WhatsApp button covers the work rail's next arrow and the FAQ "+" icons at 390.

Progress notes are in `/Users/althameem/Marketlube website/docs/progress/home-rest.md`.


## r1:case-studies

The case studies system is done: the `/case-studies` hub, four story pages and the home section `ProofStory`. All five routes return 200 and have no console errors or sideways scroll at 1440 or 390. The typecheck is clean for my files, and ZAJEL's page is `noindex`. `ProofStory` isn't on the home page yet; I didn't touch `src/app/page.tsx` (patch 2 below does it).

## Files changed
- `src/content/case-studies.ts` (from an earlier run). This run I added `statsTitle`, switched to curly quotes, re-anchored the Xale cover crop, and changed the Xale tagline to "Study abroad and academy CRM software, from the house of Marketlube". The home label for Xale is now "Product · Live" and for ReelsBuddy "A Marketlube company · Live", so nothing reads as Marketlube owning Xale.
- `src/components/case-studies/`:
  - New this run: `CaseTools.tsx`, `CaseProof.tsx`, `CaseCredits.tsx`, `CasePresence.tsx`, `CaseList.tsx`.
  - Edited: `case.module.css` (rules for the tool tiles).
  - Unchanged from earlier runs: `CaseHero`, `CaseChapters`, `CustomsConcept`, `Frame`, `InView`.
- `src/app/case-studies/page.tsx` (hub) and `src/app/case-studies/[slug]/page.tsx` (stories).
- `src/components/home/ProofStory.tsx` and `ProofStory.module.css`.
- `docs/progress/case-studies.md`.
- An overnight checkpoint commit (cd124b8) captured a temporary preview page I used for screenshots, `src/app/case-studies/preview-proof/page.tsx`. I've deleted it; the deletion is uncommitted in the working tree and the route now returns 404.

## What the pages do
- **Hub:** the H1 is "Case studies" plus "CRMs, websites and SEO we built and grew, in Kerala and the UAE". Stories sit in two groups: "From the house of Marketlube" (Xale, ReelsBuddy) and "Client work" (Clarix, ZAJEL). Each entry is a real screenshot beside a flat colour word tile, then status, name, one-liner and services. CollectionPage JSON-LD lists only the indexable stories.
- **Story pages:** at most 7 sections:
  1. Hero: breadcrumbs, H1 with name and keyword tagline, a short summary, a fact list, and a small wall of screenshot + colour tile + phone view.
  2. Chapters that alternate text with screenshots on flat colour mats, with captions.
  3. ReelsBuddy only, "Internal tools": the four redacted screens (Leads CRM, Production board, HR & hiring, Sales reports). Each sits on a sun, cyan, coral or cream tile with the screen running off the corner, in an uneven 7/5 then 5/7 grid, and links to the full screenshot.
  4. Proof: checked rankings as a big-type list (position on a colour square · query · the page that ranked · engine · "checked 28 Sep 2026"). Reported rankings are grouped under "Reported by our team — proof screenshots coming". Counts show their source and date, and a method note says the tool used a US index, not Google India, and that rankings move.
  5. ZAJEL only, "Our UAE presence": a "+1:30" time-zone tile, the Tea Today and Tailor on Wheels projects, a link to the Dubai page, and an "In progress" status line.
  6. What we delivered, then credits: service links, industry link, market links, the live site, and the next story with an image.
  7. The CTA band.
- **Clarix** covers everything you listed. The admin panel has a labelled "Admin screens coming" slot, not a mock-up.
- **ZAJEL** has a customs portal screen labelled "Concept screen · sample data". Its Unsplash photos are captioned by place and photographer, never as client work.
- **JSON-LD:** every story has Article markup (about the client or product company, mentioning the services). Xale also has SoftwareApplication markup with no offers or ratings. ReelsBuddy doesn't, because its platform is internal.
- **AI tells:** no glass cards, glows, gradient text, numbering, circle arrow buttons, count badges or fake dashboards. Each section uses a different layout.

## Screenshots
In `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/r1/case-studies/`:
- 1440 page montages: `v1-reelsbuddy.png`, `v2-clarix.png`, `v3-zajel.png`, `v6-xale.png`
- `v4-hub-proofstory.png` (hub and home section at 1440)
- `v5-mobile.png` (390)
- Raw full-page shots: `case-studies*-1440.png` and `case-studies*-390.png`

## Performance
- Server components throughout. The only JavaScript is `InView`: one position check when it mounts, then an IntersectionObserver that disconnects after it fires. No per-frame work, no GSAP, no pinned sections.
- Entrance animations use opacity and transform only (0.6 s) and never hide content without JavaScript or with reduced motion. Hovers take 150–220 ms (zoom to 1.03, underline, arrow nudge); nothing animates shadows or filters.
- Images are lazy except the hero screenshot. The local screenshots are 24–185 KB each; the image loader serves `/public` files at full size, which is fine at these weights.
- The CTA's reel is the only video on these pages.
- `ProofStory` is about 1.3–1.4 viewports tall at 1440.

## Questions for the founder
1. Dated Google India or ChatGPT screenshots, or Search Console exports, to replace the "Reported" labels: "best bca colleges in kerala/hyderabad", "best reel creation agency in kerala", and the Xale Google and ChatGPT claims.
2. Clarix CMS and admin screenshots, once Clarix approves them.
3. ZAJEL: confirm it's ZAJEL Courier Services, the scope of the AI videos and IT support, and real screens. Then remove `noindex: true` when it's finalised.
4. Is it OK to say publicly that Xale was "co-founded by Marketlube's founder"? Is it OK to publish the ReelsBuddy dashboard counts (as of 28 Sep 2026)?
5. I left "best" out of Xale's H1 as an unprovable claim. Say if you want it back.

## Patches for files I don't own
1. `src/app/sitemap-pages.xml/route.ts`:
```diff
 import { getAllPosts } from "@/lib/blog";
+import { caseStudies } from "@/content/case-studies";
 import { SITE_URL } from "@/lib/seo";
@@
   "/work",
+  "/case-studies",
   "/services",
@@
-  const xml = urlset(
-    PAGES.map((path) => ({
-      path,
-      lastmod: path === "/blog" && newestPost && newestPost > LAUNCH ? newestPost : LAUNCH,
-    })),
-  );
+  const xml = urlset([
+    ...PAGES.map((path) => ({
+      path,
+      lastmod: path === "/blog" && newestPost && newestPost > LAUNCH ? newestPost : LAUNCH,
+    })),
+    // ZAJEL stays out while noindex
+    ...caseStudies.filter((c) => !c.noindex).map((c) => ({ path: `/case-studies/${c.slug}`, lastmod: c.modified })),
+  ]);
```
2. `src/app/page.tsx` (lead). This makes 13 sections against the 11-section home budget, so you may want to merge or drop one.
```diff
+import { ProofStory } from "@/components/home/ProofStory";
@@
       <WorkRail />
+      {/* 6b · Case studies — from the house of Marketlube + client proof */}
+      <ProofStory />
       {/* 7 · Stats + Calicut ↔ Gulf route map (blue-hour) */}
```
3. `src/app/llms.txt/route.ts` (optional): add `import { caseStudies } from "@/content/case-studies";` and put this after the `## Work` block:
```ts
## Case studies
${link("Case studies", "/case-studies", "Xale CRM and ReelsBuddy from the house of Marketlube, plus client work for Clarix Education and ZAJEL.")}
${caseStudies.filter((c) => !c.noindex).map((c) => link(c.name, `/case-studies/${c.slug}`, c.oneLiner)).join("\n")}
```
4. Also in `src/app/page.tsx`, a comment still calls Marketlube a "studio" ("the short-form side of the same studio"). It isn't rendered, but it breaks the brand voice.


## r1:services

I rebuilt the /services hub and all 11 service pages in the v3 style: real client work, flat colour blocks and editorial layouts in place of the fake UI widgets and glass cards. All 12 pages return 200. At 1440 and 390 they show no console errors, no horizontal overflow and no broken images, and no word is cut off in its colour block. tsc reports no errors in my files; the 36 it found are in other agents' files (`places/local-visuals.tsx`, `OwnNumbers.tsx`, `WorkExplorer.tsx`, `.next/types`).

**Files changed**
- `src/app/services/page.tsx` — hub. Each pillar opens with a lime "grow", tangerine "brand" or cyan "build" block, followed by one row per service: real picture, name with an arrow, one-liner, and what's included as plain text.
- `src/app/services/[slug]/page.tsx` — service page, 8 sections:
  1. Hero with a strip of four tiles: real work plus one colour block with a short word for the discipline.
  2. Overview, with the targets on a cream block and still labelled as targets, not client results.
  3. "What's included" as a list with dividers, next to a real-work gallery.
  4. The process on a full-width band in the service's colour.
  5. Work: case study, real tagged projects, other case studies, industries.
  6. Related reading.
  7. FAQ with plain "Pairs well with" rows.
  8. CTA.
- Rewritten in `src/app/services/_components/`: `looks.ts`, `service-meta.ts`, `PillarSection.tsx`, `PillarIndex.tsx`, `EngageStrip.tsx` (the three ways to work, now three solid colour blocks), `ServiceOverview.tsx`, `ServiceWork.tsx`, `ServiceFaq.tsx`.
- New in the same folder: `pic.tsx`, `HeroWall.tsx`, `Included.tsx`, `ProcessBand.tsx`.
- `src/components/cards/ServiceCard.tsx` — now a plain image-led link with a row or tile layout; no border, glass, number, chips or circular button.
- Deleted 17 old files (about 5,700 lines): the fake dashboards, glass/glow styles, the numbered process track, the circular-arrow cards and their CSS.

**Real work by page**
- Branding: Kursii, Moto Craze, Tea Today.
- Packaging: Proteinuts, Tea Today.
- Social: Evergreen, Tailor on Wheels, Big Deals, Shine, and one reel.
- Video: the Proteinuts film plays; the other reels show as still frames.
- Web: Hiline, Skymark, Moto Craze, Kursii, Clarix.
- E-commerce: The Healthy Sugar Company, Furnixr, Proteinuts.
- UI/UX and CRM: the Accoundings dashboard plus Xale and ReelsBuddy screenshots.
- Case study links: SEO and web → /case-studies/clarix; CRM, UI/UX and apps → /case-studies/xale; video → /case-studies/reelsbuddy.
- Unsplash placeholders (URLs checked, commented in `looks.ts`) have no caption and are never labelled as client work.

**Other points**
- **Wording:** "studio" is gone from service-meta and the work section ("More work from the team."). The only remaining uses are "Looker Studio" and "Kursii — studio shoot". The hub now says "growth partner" and "every rupee you spend has to earn its keep". FAQs, prices and promises are untouched.
- **New services:** any service added to `services.ts` will render. Missing entries fall back to their pillar's pictures and colour, related services and work links. They show only real projects; concept projects never appear on service pages.
- **Hovers and motion:** all hovers finish in 150–220 ms using the site's hover timing tokens. Only transform and opacity animate; there are no loops, glows or blur effects, and I removed the Magnetic wrapper.
- **Performance:** the new components are all server components. Pages have at most one reel in the hero strip (poster, preload none, plays only in view). Images lazy-load with sizes; the duplicate desktop/mobile gallery never downloads its hidden copy.
- **Page length:** detail pages are about 8–9k px at 1440 and 11–14k px at 390; the hub is about 8k at 1440 and 13k at 390.

**Screenshots** are in `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/r1/services/`: `hub-1440.png`, `hub-top.png`, `hub-390-m.png`, `seo-a.png`, `seo-b.png`, `branding-390-m.png`. I checked web-development and CRM at both widths with an automated check script (`audit.js`) rather than viewing them.

**Questions for the founder**
1. Are The Healthy Sugar Company and Furnixr our builds, and can we name them? They're captioned as client stores.
2. Is it OK to show the old site's campaign dashboard image, captioned "Campaign reporting" with no client named?
3. Branding has no featured case study; ZAJEL (in progress, with a stock cover) only appears as a link. Keep it that way?
4. There are no real app screenshots. Can we get the Xale counsellor app, plus real photos to replace the Unsplash placeholders on performance, SEO, UI/UX, CRM and app?

**For the lead (files I don't own):** once new slugs are added to `ServiceSlug`, these four lookups need an entry or a fallback, or tsc fails and the home page can crash:
- `src/components/home/ServiceVisual.tsx` line 24, `SERVICE_LOOK`
- `src/components/home/ServicesBento.tsx` line 39, `SPAN`
- `src/app/work/_components/project-meta.ts` line 38, `SERVICE_FALLBACK`
- `src/components/sections/places/markets.ts` line 248, `serviceArt`

Minimal patch for the home bento:
```ts
// ServicesBento.tsx
const SPAN: Partial<Record<ServiceSlug, { cls: string; md: number; xl: number }>> = { /* unchanged */ };
const spanOf = (slug: ServiceSlug) => SPAN[slug] ?? { cls: "md:col-span-3 xl:col-span-3", md: 3, xl: 3 };
// line 56:  const { md, xl } = spanOf(slug);
// line 132: className={cn(s.cell, spanOf(sv.slug).cls)}
// ServiceVisual.tsx
export const SERVICE_LOOK: Partial<Record<ServiceSlug, ServiceLook>> = { /* unchanged */ };
// lines 45 and 73: const look = SERVICE_LOOK[slug] ?? SERVICE_LOOK["web-development"]!;
```

Progress notes are in `/Users/althameem/Marketlube website/docs/progress/services.md`.


## r1:places

/about, /careers and all six market pages are finished in the v3 style and carry the growth-partner positioning. None of them uses "studio" to describe Marketlube any more. All eight pages return 200. Screenshots at 1440 and 390 show no console errors and no horizontal overflow. tsc passes on my files.

My first run was cut off mid-task. It had already rewritten the about sections, LocationPage and the places helpers; I reviewed that work and fixed a tsc error in `OwnNumbers.tsx`. This run finished the about film strip, rebuilt careers, deleted the dead files and did the checks. A checkpoint commit landed partway through, so part of this is already committed.

**/about**
- Opens with "Your growth partner." and a flat lime block: "Every rupee you spend with us has to earn its keep." It's written as a principle, with no numbers attached. The meta description now ends "Meet the team."
- "One studio, every craft" and "Marketlube is a studio of strategists…" are gone.
- The Studio section is now "Head office", with "Office hours", the real address, a live open/closed line and a Kozhikode placeholder photo. The file keeps its name and still exports `Studio` as an alias.
- The film strip at the top: frosted-glass labels, shadows, dark gradients and the slow 0.7 s hover are gone. Captions now sit under each tile and the hover responds in 220 ms.

**/careers** (fully rebuilt)
- "Careers · Calicut studio" is now "Careers · HiLITE Business Park, Calicut". "Five crafts. One studio." and "our Calicut studio" are replaced with "one team" and "our head office" wording.
- Hero: a flat yellow block listing the 4 open roles (each jumps to its row below), plus a wall of a designer photo, a lime "Real briefs, not mock-ups." block, a real Kursii product reel labelled "Our work", and a film-set photo.
- The perks section is one photo beside plain rows, with no cards, icons or spotlight effect.
- Open roles are plain rows with a small team-colour square and a plus toggle. The "Open roles · 04" numbering and circle buttons are gone. A cream "Don't see your role?" block follows.
- The closing band is flat coral. The animated WebGL glow, the numbered circles and the magnetic button are removed. Hiring steps are now one plain line.
- New meta description, 160 characters.

**The 6 market pages** share one template (`LocationPage.tsx`).
- Hero: a real photo of the place, the local time on a colour block, the languages we write in, and one real project. No skylines, route maps or glass cards.
- Dubai and GCC both show the ZAJEL engagement as in progress with no results claimed, linking to /case-studies/zajel. They also show real UAE work: Tea Today (identity and packaging) and Tailor on Wheels.
- No page claims a Gulf office. The copy says outright "Do you have an office in Dubai? No." and "no Riyadh/Doha office".
- The shared helper keeps its old export name `studioHours` for existing imports, and now also exports it as `officeHours`.

**Deleted** (nothing imported them): `places/skylines.tsx`, `local-visuals.tsx`, `StudioStats.tsx`, `Armed.tsx`, `places.module.css`, `about/_components/about.module.css`. This removes the glowing line-art skylines and mock dashboards for good. `local-visuals.tsx` was also a hidden type error.

**Performance**
- Careers no longer runs WebGL or blinking dots. No new animation loops, and hovers settle in 150–220 ms.
- The one reel added on careers loads with `preload="none"` behind a poster; the existing video component plays only one video at a time.
- The about timeline animates only position and opacity as you scroll, with no pinning.
- I removed image preloading (`priority`) from the careers and market hero-wall photos. They sit at or below the 900 px fold and were competing with the H1, which is the main content to load first.
- The live clocks update text every 20 s. Nothing animates.

**Photos:** every Unsplash URL returns 200 and carries a `// Unsplash: <photographer> — placeholder` comment. Captions describe the subject or place ("On a film set", "Dubai Creek"), never a client or "our team".

**No patches needed for files I don't own.** Two notes for the lead:
1. Don't apply the copy agent's patch hunks in `scratchpad/r1/copy/non-owned-studio.patch` that touch `about/*`, `careers/*`, `places/*` or `LocationPage.tsx`. Those files have been rewritten and the hunks would conflict. Its other hunks are fine.
2. Optional: `src/content/company.ts:197` has a job requirement, "Several years in a studio or agency". That's the ordinary industry meaning, not self-description, so I left it.

**Questions for the founder**
1. Can we swap the placeholders for real photos: the team and office at HiLITE, and each market?
2. The 4 job openings are placeholders. Which are real? Job-listing search markup gets added per confirmed role.
3. Are the timeline years and milestones in `company.ts` accurate?
4. The Kerala hero shows `reelHills` labelled "Marketlube reel · Travel reel". Which client is it for, and is it OK to show?

Files are in `/Users/althameem/Marketlube website/`:
- `src/app/careers/`
  - `page.tsx`
  - `_components/HiringCard.tsx`
  - `_components/LifeWall.tsx` (new)
  - `_components/Culture.tsx`
  - `_components/Openings.tsx`
  - `_components/ApplyBand.tsx`
- `src/app/about/`
  - `page.tsx`
  - `_components/Story.tsx`, `Values.tsx`, `Timeline.tsx`, `Crew.tsx`, `HowWeWork.tsx`, `Studio.tsx`, `WorkStrip.tsx`
- `src/components/sections/`
  - `LocationPage.tsx`
  - `places/markets.ts`, `LiveClock.tsx`, `OwnNumbers.tsx`, `PhotoTile.tsx`
- Progress notes: `docs/progress/places.md`

Screenshots are in `/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad/r1/places/`:
- `careers-1440.png`, `careers-390.png`
- `about-1440.png`, `about-390.png`
- `digital-marketing-agency-kerala-1440.png`, `digital-marketing-agency-kerala-390.png`
- `digital-marketing-agency-dubai-1440.png`, `digital-marketing-agency-dubai-390.png`
- Composites I reviewed: `v-careers-1440.png`, `v-careers-390.png`, `v-about-1440.png`, `v-markets-1440.png`, `v-m390.png`

The careers shots were taken before the last tweaks: the work tile swap to the Kursii reel, the smaller gap above the coral band, and the preload removal.
