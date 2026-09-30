# DIYES International — admission landing page research

Research date: 2026-09-29. URL: https://admission.diyesinternational.edu.in/
Scope (founder-stated): Marketlube designed + built this admission landing page, and runs marketing, ads and video production for DIYES International.
Rules: facts below are what the live page shows, attributed to DIYES. Anything inferred is marked **[inferred]**. No phone numbers / emails / tracking IDs recorded.

## Progress log
- 08:5x started research

## 0. Headline facts (quick read)
- **Brand on page:** "DiYES International School" (stylised DiYES, capital Y-E-S). Admission microsite for the **2026–27** intake. A school, not a university: Toddler (1.5 yrs) through Grade 6 (11–12 yrs).
- **Location (from page):** Parassala, Thiruvananthapuram (Trivandrum) district, Kerala; bus routes also reach across the Tamil Nadu border (Kaliyakkavilai, Kollamcodu, Thoothoor areas). Meta keywords target "international school Trivandrum", "Cambridge curriculum school Kerala", "best preschool Parassala".
- **Curriculum (page's words):** "Cambridge Early Years / Cambridge Primary / Cambridge Secondary + DiYES Curriculum"; Playgroup is "Oxford + DiYES Curriculum"; Toddlers is "DiYES Curriculum".
- **Build:** Next.js 16.2.12 (App Router, Turbopack build) on **Vercel** (x-vercel-cache HIT, sin1 edge) behind **Cloudflare** proxy. Tailwind CSS + styled-jsx scoped styles. Leaflet 1.9.4 + OpenStreetMap tiles for the bus-route map. libphonenumber-js metadata for the 245-country dial-code picker.
- **Lead capture:** 4 form placements (auto-popup after 8 s, "Book a Campus Visit" modal, CTA-banner modal, final "Check Seat Availability" section) all POST JSON to a first-party route `/api/telecrm` (server-side hand-off to **TeleCRM**, an Indian sales CRM) with fields parentName, email, phone, countryCode, grade, formName, campaign. Inline success state: "Application Received" / "Enquiry Received" — "Our admissions counselor will reach out to you within 24 hours." No thank-you page redirect.
- **Campaign-aware landing page (message match for ads):** reads `?campaign=` or `?utm_campaign=`; values early-years/toddler/playgroup/pre-kg/kg/ukg → "early-years" variant, primary/grade1-5/grade-1-5/primary-school → "primary" variant, else "direct". Each variant swaps hero eyebrow + headline + subheadline, the pre-selected grade in the form, the mid-page banner CTA and final-form copy. Campaign value is saved to sessionStorage (`diyes_campaign`) and sent to the CRM with every lead.
  - direct: eyebrow "Admissions Open 2026–27" / H1 "The curriculum took 5 years to build. Your child gets it from day one." / sub "Research-Backed. Experience-Led. Beyond Textbooks."
  - early-years: eyebrow "Early Years Admissions Open" / H1 "The first 5 years shape the next 50. Give them the best start." / sub "Play-based, sensory-rich learning for Toddler, Playgroup, Pre-KG & UKG — built on the Cambridge Early Years + DiYES framework." / default grade Pre-KG - UKG / banner CTA "RESERVE A SEAT"
  - primary: eyebrow "Grade 1–5 Admissions Open" / H1 "Future-ready by design. Confident, curious, and ahead of the curve." / sub "Cambridge Primary + DiYES curriculum blending academic rigor with real-world skills for Grades 1 through 5." / default grade Grade 1-5
- **Tracking (present/absent only):** GA4 via gtag.js — PRESENT. Meta Pixel (fbevents.js, PageView on load) — PRESENT. Cloudflare Web Analytics beacon — PRESENT. Google Tag Manager container (GTM-) — ABSENT. Google Ads conversion tag (AW-) — ABSENT. Microsoft Clarity / Hotjar — ABSENT. Search Console verification meta — present but still the placeholder value (not verified via meta tag) **[internal note, do not publish]**.
- **Custom event layer (every event goes to BOTH GA4 and Meta):** `cta_click` / CTAClick (labels: Enquire Now@Hero, Our Story@Hero, Book a Campus Visit@VideoSection, Speak to Admissions@VideoSection, Enquire Now@CTABanner, Schedule a Call@CTABanner); `contact_click` / ContactClick (call/WhatsApp by location); `generate_lead` (GA4) + standard Meta **Lead** event on successful form submit, carrying form name, grade and campaign; `popup_interaction` / PopupInteraction (open/close/submit for AutoPopup, VideoSectionModal, CTABannerModal); `scroll_depth` / ScrollDepth helper defined.
- **Urgency badge logic:** counts down to 15 Aug 2026 ("Only N days left to apply — 2026–27 seats filling fast"); after that date it falls back automatically to "Final seats open for 2026–27 — apply now" (what shows today).

## 1. Page walk-through, top to bottom (desktop 1440 px; page height ≈ 14,800 px desktop / ≈ 19,000 px mobile)
Quotes are verbatim from the page and are DiYES's own claims.

1. **Sticky header** (transparent over hero, solid on scroll): logo left; centre nav buttons "Programs", "Beyond Academics", "A Look Inside" (smooth-scroll); right: green pill "DOWNLOAD BROCHURE" (links to /brochure.pdf, a real downloadable PDF). Mobile: hamburger menu with the same 3 links.
2. **Hero** (full-viewport, dark photo of a classroom with students + dark gradient): urgency badge "FINAL SEATS OPEN FOR 2026–27 — APPLY NOW" (pulsing dot); H1 "The curriculum took 5 years to build. Your child gets it from day one."; sub "Research-Backed. Experience-Led. Beyond Textbooks."; CTAs "ENQUIRE NOW" (→ #visit) + "Our Story" (→ #story, video); social-proof chip with 3 round avatars "+12K Happy learners — and growing every day!". Separate hero images for desktop (hero-bg-desktop) and mobile (hero-mobile). Floating right-edge rail on desktop: Call, WhatsApp (pre-filled message "Hi! I'd like to know more about admissions."), Enquire.
3. **Accreditation band** — card on dark background: eyebrow "OFFICIAL RECOGNITION", H3 "Accredited Excellence & Standards", body "Proudly recognised and certified by leading international educational boards for maintaining world-class academic rigor, student safety, and curriculum innovation." Two logos: Cambridge (CAMBRIDGE-LOGO-BLACK-TRANSPARENT) + a second board logo (file "our-logo1") — see §4 for what it is.
4. **"Why parents choose us"** — H2 "Designed to shape the thinkers and innovators of tomorrow." 4 photo cards: "Research Based Curriculum" (tag PROVEN METHODOLOGIES); "Teacher-Student Ratio of 1:8" (MAX FOCUS PER STUDENT, big "1 : 8"); "Early Tech Exposure" (FROM KINDERGARTEN); "Future Ready Graduates" (GLOBAL LEADERSHIP & IMPACT).
5. **Our Story / video** (#story, dark #111210): eyebrow "OUR STORY", H2 "Most Parents Who Visit Us / Choose to Enrol Their Child", sub "Spend three hours with us and discover why."; CTAs "Book a Campus Visit" (opens form modal) + "Speak to Admissions" (tel). Autoplaying, muted, looping campus film (`/compressed.mp4`, ≈1.4 MB) in a large circular/rounded frame with a blurred copy behind it. **[inferred]** this is the kind of short brand film Marketlube's video-production scope would supply — not confirmed.
6. **Programs** (#programs) — eyebrow "OUR ACADEMIC PROGRAMS", H2 "Pathways tailored for every stage of your child's growth." 5 alternating colour cards, each with age chip, curriculum line, description, 4–5 features and "ENQUIRE NOW":
   - Toddlers — 1.5–2 yrs — DiYES Curriculum — Sensory Play & Exploration · Social & Emotional Development · Fine & Gross Motor Skills · Language & Communication Development
   - Playgroup — 2–3 yrs — Oxford + DiYES Curriculum — Language & Communication Skills · Creative expression through art, music, and play · Early Cognitive Development · Self-Help Skills & Independence · Fine & Gross Motor Skills
   - Pre KG to UKG — 3–6 yrs — Cambridge Early Years + DiYES Curriculum — Develops Curiosity · Independent Thinking · Pre-literacy & Numeracy · Character Development
   - Grade 1–5 (Cambridge Primary) — 6–11 yrs — Cambridge Primary + DiYES Curriculum — Inquiry-Based Learning · Integrated STEM Learning · Project and product-based Learning · Leadership Development
   - Grade 6 (Cambridge Lower Secondary) — 11–12 yrs — Cambridge Secondary + DiYES Curriculum — Applied Learning & Innovation · Interdisciplinary Projects · Explore diverse perspectives · Leadership & Personal Development
7. **A Look Inside** (#look-inside, dark) — H2 "Discover our vibrant learning spaces where every corner is designed to inspire, create, and innovate." Two tabs + horizontal photo carousel with arrows:
   - "Curricular and Co-curricular Activities": Team Teaching, Field Visits, Product Development, Workshops, Case Studies, Symposiums, Colloquiums
   - "Student Activities & Performances": Public Speaking, Robotics Expo, Tech Talk, Project Exhibition, Performing Arts, Performing Sports
   Real campus photography (DSLR file names), not stock.
8. **Mid-page CTA banner** — eyebrow "ADMISSIONS OPEN 2026–27", H2 "Understand why parents trust us with their children.", sub "One campus visit answers all your concerns.", buttons "BOOK A CAMPUS VISIT" (form modal) + "SPEAK TO A COUNSELLOR" (tel); illustrated character on the right ("Enquiry Character").
9. **Beyond the Classroom** (#activities) — eyebrow "BEYOND THE CLASSROOM", H2 "Where natural talent meets high-end execution." Bento grid of 6 coloured tiles with photo + doodle pattern:
   - Competitions & Achievements — "Pushing boundaries and bringing home the gold through stellar performances." — CEFR Certification · Excelling in arts, sports, and competitive platforms · National & International Olympiad Success · Innovation & Product Development
   - Voice & Leadership — "Inspiring peers, leading initiatives, and speaking up with unshakeable poise." — Public Speaking · Tech Talk · Product Pitching · Model United Nations (MUN)
   - Performance & Arts — ECA / Regular / Professional / Curricular Performing Stages
   - Wellness & Mindfulness — holistic development, mindfulness, resilience
   - Extra-Curricular Activities — Classical & Western Dance, Carnatic Music; Musical instruments; Drawing, Painting & Pottery; Clay modelling; Athletics, Archery & Roller Skating; Rubik's Cube and Chess; Zumba, Kalaripayattu & Yoga; Public Speaking & Story Telling
   - Entrance Coaching — Entrance Preparatory · Baseline · Pre Foundation · Foundation
10. **Parent video testimonials** (dark, full-screen) — carousel of 2 parent testimonials, each a quote + YouTube video (privacy-enhanced youtube-nocookie embed, loads only on click; thumbnail first). Parent names/faces are identifiable individuals → **blurred in our screenshots, names not recorded here**. Quote 1 (a Play Group–UKG parent): "DiYES transformed our child's confidence and curiosity. The personalised attention and innovative learning make all the difference." Quote 2 (a UKG parent): "From robotics to arts, my daughter thrives in every activity. The teachers are dedicated and highly trained." **[inferred]** these parent videos are likely part of the video-production work — not confirmed.
11. **Transportation** — eyebrow "TRANSPORTATION SERVICES", H2 "We provide safe school transport". List of 11 routes (BUS 2 – BUS 11 + a BOLERO route) with stops, beside an interactive Leaflet/OpenStreetMap map: school pin + route-zone polygons; selecting a route zooms to it ("SELECT A ROUTE TO ZOOM IN"). Covers Parassala, Neyyattinkara, Balaramapuram, Poovar, Kaliyakkavilai, Thoothoor, etc.
12. **FAQ** — eyebrow "HAVE QUESTIONS?", H2 "Frequently Asked Questions", two tabs: "Curriculum" (30 Qs) and "Admission Process" (3 Qs: age group, age per class, school timings). Accordion, first item open. Notable answers (DiYES's claims): slogan "Laugh and Learn"; languages "Malayalam/Tamil, Hindi, and English" + "One foreign language (German) starting at age 5"; syllabus "Play Group - Oxford Advantage", "Pre-KG, LKG, UKG - Cambridge Early Years", "Grade 1 … Grade 5 - Cambridge Primary"; "DiYES offers 30+ well-curated ECAs"; named events Talent Hunt, Sankalpa (Sports Meet), D-Fest, D-Contest, D-Sports, D-Steps, D-Concert, D-Pitch, D-STEAM; timings "Monday to Saturday … 8:30 am to 3:30 pm", ECAs "3:30 pm to 5:00 pm"; transport "air-conditioned buses equipped with seatbelts"; methodology "6E Methodology". Age per class: Toddlers 1.5–2, Playschool 2–3, Pre-KG 3–4, Junior KG 4–5, Senior KG 5–6, Grade 1 6–7 … Grade 5 10–11.
13. **Final enquiry section** (#visit) — urgency badge, H2 "Ready to give your child the best start?", sub "Every great achievement begins with the right guidance. Let's build that journey together.", 1:8 / 98% stat chips, image panel (Popup.png, students in classroom) + dark form card H3 "Check Seat Availability" — same form as the popup. Below: "FOLLOW OUR JOURNEY" with 5 social icons: Instagram (@diyes.international), Facebook, LinkedIn, Pinterest, Medium.
14. **No conventional footer** (no address block, no copyright line, no privacy policy link) — the page ends at the social row. Mobile adds a fixed bottom bar: "Call Now" · "WhatsApp" · "Enquire".

### Proof points as the page states them (attribute to DiYES; do not restate as Marketlube results)
- "1 : 8 Teacher-Student Ratio"
- "98% Parent Satisfaction"
- "+12K Happy learners and growing every day!"
- "The curriculum took 5 years to build" / meta: "a 5-year-in-the-making curriculum"
- "Most Parents Who Visit Us Choose to Enrol Their Child" / OG: "see why most parents who visit us choose to enrol"
- Accreditation: Cambridge logo + one more board logo; FAQ names Cambridge Early Years, Cambridge Primary, Oxford Advantage (Playgroup)
- "DiYES offers 30+ well-curated ECAs"; "CEFR Certification"; "National & International Olympiad Success"
- No rankings, board results, or placement numbers are stated. The FAQ's "future pathways" (e.g. "placement in leading industries like Apple, Tesla, Google") are aspirations, not claims of outcomes — do not quote as proof.

### Intakes / deadlines
- "Admissions Open 2026–27". Urgency copy now reads "Final seats open for 2026–27 — apply now". A countdown to 15 Aug 2026 existed ("Only N days left to apply") and expired gracefully. No fee information on the page. Grades offered in the form: Toddlers, Playgroup, Pre-KG - UKG, Grade 1-5, Grade 6.
- Note: meta description says "Toddler through Grade 5" while the page also offers Grade 6 (Cambridge Lower Secondary) **[internal note]**.

## 2. Lead capture and conversion paths (tested 29 Sep 2026; nothing was submitted)
Tested in Playwright with `/api/telecrm` intercepted and answered in-browser, and GA4, Meta, GTM and Cloudflare beacons blocked. No lead reached DiYES's CRM and no analytics events were sent.
- **Form fields (identical in all 4 placements):** "GRADE APPLYING FOR *" as pill buttons (Toddlers / Playgroup / Pre-KG - UKG / Grade 1-5 / Grade 6); "PARENT / GUARDIAN FULL NAME *"; "EMAIL ADDRESS *"; "PHONE NUMBER *" with a flag + dial-code select (default 🇮🇳 +91, 245 countries, so NRI/Gulf parents are covered). Hidden `campaign` input. Submit button "Request a Callback →".
- **Placements:** (1) auto-popup ("PopupForm") opens 8 s after load. It is a split modal with a photo panel, the headline and 1:8 / 98% chips, and the form. On mobile it is a full-screen sheet. (2) "Book a Campus Visit" in the story section opens a modal. (3) The CTA banner "BOOK A CAMPUS VISIT" opens a modal. (4) The inline final section "Check Seat Availability" (#visit, formName "MainForm"). The "ENQUIRE NOW" buttons in the hero and programme cards scroll to #visit.
- **Grade is pre-selected** from the campaign variant (direct/early-years → Pre-KG - UKG, primary → Grade 1-5), so a parent types only 3 fields.
- **Validation:** native HTML5 required checks ("Please fill in this field."). Email uses type=email ("Please include an '@'…"). If no grade is chosen the form shows "Please select a grade." The phone field has **no length or format check on the client**: a 2-digit number passed client-side (server-side checks unknown) **[internal fix item]**.
- **Payload** → POST `/api/telecrm` JSON `{parentName, email, phone, countryCode, grade, formName, campaign}`. `campaign` is the raw utm_campaign value or "direct".
- **Success state** (inline, replaces the form): green tick, "Enquiry Received" (MainForm) or "Application Received" (modals), then "Our admissions counselor will reach out to you within 24 hours." There is no redirect or thank-you URL. Conversions are counted by the JS `generate_lead` / Meta `Lead` events, not by a page view.
- **Error state:** "Something went wrong. Please try again."
- **Other conversion paths:** Call (tel: link; the desktop floating rail and "Speak to Admissions" / "Speak to a Counsellor" buttons both track `contact_click`); WhatsApp (wa.me link with a pre-filled message); "DOWNLOAD BROCHURE" (/brochure.pdf, 24-page Illustrator-made PDF, **8.8 MB**); mobile sticky bottom bar Call Now · WhatsApp · Enquire; a thin urgency ribbon ("Final seats open for 2026–27 — apply now") pinned just above the mobile bar and at the bottom of the desktop viewport.

## 3. Brand and design system
- **Name/meaning:** the brochure cover spells out **DiYES = "Do-it-Yourself Experiential School"**. Brochure taglines: "THE UNIQUE Experiential SCHOOL" and "Where Dreams Take Flight". FAQ slogan: "Laugh and Learn". The main site also uses "DiYESians" for students.
- **Logo:** a green rounded "d"-shaped mark with a dot (reads as d/i) over the wordmark "DiYES" (lowercase i) with "INTERNATIONAL SCHOOL" letter-spaced below, and a ® mark. The logo PNG has a white wordmark on transparency, so it only works on dark backgrounds. Logo green is **#5FB26D**. The logo existed before this page **[inferred: the ® mark and use across the main site and brochure]**.
- **Landing-page palette (from the CSS/JS):**
  - Greens: **#3EA969** (primary CTA and brochure button; hover #2F8A54), **#52B788** (most-used accent: active grade pill, FAQ active, success tick), #38A169 / #2F855A (story buttons), #40916C, #245741, and **#122A1C** (deep-green H2 on light sections).
  - Darks: **#111210** (dark section bands), **#1A1C19** (form cards), #242623 (inputs/pills), #121311.
  - Lights: **#FAF9F6** (warm off-white page), text #1C1C1A, warm brown #2C241D (FAQ headings), stone greys.
  - Accents: programme cards alternate green and **#1E5FA8** blue. The "Beyond the classroom" bento uses #5FA377 green, blue, yellow and coral tiles. The urgency badge's solid variant is **#FFC933**.
  - The brochure uses a different palette: deep teal-navy ≈ **#105070** with aqua tints. The landing page moved to the logo green plus charcoal.
- **Typography:** **DM Sans** everywhere (weights 300–800). Display headings are set light/regular (400) and large (H1 64 px desktop / 36 px mobile, H2 44–48 px / 24–30 px) with tight tracking (−0.025em). Card titles are 700–800. Eyebrows are tiny uppercase, letter-spaced and green. Body copy is light (300) in stone grey.
- **Layout rhythm:** full-bleed bands alternate between warm off-white (#FAF9F6) and near-black (#111210): hero dark → proof light → story dark → programmes light → gallery dark → banner light → activities light → testimonials dark → transport light → FAQ light → enquiry light with a dark card. Content sits in a max-w-7xl container. Cards and form panels have large radii (~2–2.5rem) and soft shadows, with pill buttons throughout. Programme cards are cut-out student photos on colour with a sunburst/doodle pattern. The activities section is a bento grid with photos and doodle patterns.
- **Motion:** CSS/Tailwind only, with no animation library (no GSAP, Lenis or Framer Motion). There are hover lifts (−translate-y), image zoom on hover (scale-105), 200–700 ms colour transitions, a pulsing "ping" dot on the urgency badge, a fade-in modal, 300 ms slide transitions on the testimonial carousel, and smooth-scroll carousel arrows. The campus film autoplays muted in a loop. There is no `prefers-reduced-motion` handling (low impact, since motion is light).
- **Imagery:** real campus DSLR photography in the gallery and activities sections, student cut-outs on programme and "why" cards, and a student-at-podium hero (separate desktop and mobile crops). The small round "Happy learner" avatars, the doodle patterns and the CTA-banner character are AI-generated images **[inferred from filenames; internal only]**.

## 4. Build and tech
- **Stack:** Next.js **16.2.12** (App Router, Turbopack chunks), React, Tailwind CSS v4 (oklab/lab colours, `@layer properties`), styled-jsx per-section scopes, next/image (AVIF/WebP resizing via /_next/image), next/font. Leaflet 1.9.4 (CSS from cdnjs) with OpenStreetMap tiles. libphonenumber-js metadata. Hosted on **Vercel** (`x-vercel-cache: HIT`, `x-nextjs-prerender: 1`, Singapore sin1 edge) behind **Cloudflare** (proxy + Web Analytics beacon). HSTS max-age 2 years, HTTP/2 + HTTP/3.
- **Rendering caveat:** the route is statically prerendered, but the SSR HTML (28 KB) holds only the nav and mobile bar. The main content renders on the client, because the campaign hook uses `useSearchParams` without a Suspense boundary, so Next bails out to client rendering. The LCP element is the H1 text, and it waits for JS **[internal fix item]**.
- **Page weight:** Lighthouse transfer total is **≈1.7 MB** on mobile (62 requests: images 823 KB, JS 644 KB, fonts 217 KB, CSS 18 KB) and ≈1.66 MB on desktop (70 requests). On top of that, the 1.4 MB campus film loads as you scroll (fetched twice because two `<video>` tags share the source, one as a blurred backdrop). The rendered DOM is ≈305 KB. Page height is ≈14,800 px desktop and ≈19,000 px mobile. There is **no horizontal overflow** at 390 px.
- **Lighthouse 13.5** (headless Chrome, 29 Sep 2026; machine load avg ≈6–8, so mobile TBT is likely pessimistic):

| | Performance | LCP | CLS | TBT | FCP | Speed Index | Accessibility | Best Practices | SEO |
|---|---|---|---|---|---|---|---|---|---|
| Mobile | **67** | 4.4 s | 0.009 | 550 ms | 1.8 s | 4.4 s | **92** | 73 | **100** |
| Desktop | **96** | 1.3 s | 0 | 0 ms | 0.6 s | 1.1 s | **92** | 73 | **100** |

  - Accessibility fails: colour contrast (65 nodes, e.g. green eyebrows and small grey text on light backgrounds, white text on the #3EA969 buttons), heading order (H3 "Accredited Excellence & Standards" follows the H1), and small map bus-stop tap targets.
  - Best Practices fails: console errors from the missing `/story-video-poster.jpg` (404, and a 400 from /_next/image), plus the Meta Pixel third-party cookie.
  - Lighthouse opportunities: unused JS ≈216 KB, image delivery ≈187–329 KB, cache lifetimes ≈224 KB, legacy JS 36 KB.
- **Fonts:** next/font preloads 5 woff2 files for Plus Jakarta Sans, Geist and Geist Mono (all unused) plus DM Sans. DM Sans is also loaded a second time via a Google Fonts CSS link **[internal fix item]**.
- **Meta/SEO:**
  - Title: "DiYES International School | Admissions Open 2026–27".
  - Meta description: "DiYES International School blends Cambridge curriculum with experiential, hands-on learning for Toddler through Grade 5. A 1:8 teacher-student ratio, STEM labs, and a 5-year-in-the-making curriculum. Book your campus visit today."
  - Keywords meta: yes. `robots: index, follow`.
  - OG/Twitter tags are complete (og:locale en_IN, summary_large_image), but **`/og-share-image.jpg` returns 404**, so WhatsApp/Facebook link previews have no image **[internal fix item: high priority for an ad/WhatsApp-driven page]**.
  - Favicons are the full set.
  - Missing: canonical tag, JSON-LD schema, robots.txt and sitemap.xml (all 404). Search Console verification meta still holds the placeholder text.
  - The site is linked from the main site's "Admission" nav (diyesinternational.edu.in is a separate, larger site not built on Next; we did not audit it).
- **Analytics and ads tracking (present/absent; IDs deliberately not recorded):**
  - GA4 (gtag.js, afterInteractive): PRESENT.
  - Meta Pixel: PRESENT (PageView confirmed firing in Lighthouse; standard `Lead` on submit).
  - Cloudflare Web Analytics: PRESENT.
  - GTM container: ABSENT.
  - Google Ads conversion tag (AW-) / gtag conversion linker: ABSENT (if Google Ads run, conversions would need GA4 import) **[open question]**.
  - LinkedIn Insight, TikTok, Clarity and Hotjar: ABSENT.
  - Cookie/consent banner: ABSENT. No privacy-policy link anywhere on the page, although GA4 and the Pixel collect data and the form collects PII **[internal note: worth adding for India's DPDP Act; not legal advice]**.
- **Event taxonomy** (GA4 name / Meta name, params): `cta_click` / CTAClick {cta_label, cta_location}; `contact_click` / ContactClick {channel: call|whatsapp, location}; `generate_lead` / **Lead** {form_name, grade, campaign, location}; `popup_interaction` / PopupInteraction {action open|close|submit, popup name}; `scroll_depth` / ScrollDepth {percent} (helper exists).
- **Form → CRM:** first-party Next.js API route `/api/telecrm`. The server hands off to **TeleCRM** (inferred from the route name; the endpoint behind it is not visible client-side). No third-party form widget is used.
- **Testimonial video embed:** it shows a YouTube thumbnail first and only loads a `youtube-nocookie.com/embed/…?autoplay=1` iframe on click (a lite-embed pattern, which is good for performance and privacy). There are preconnects to img.youtube.com and youtube-nocookie.
- **Asset hygiene [internal]:** public filenames include "logo (2) (2).png", "image copy 22.png", "WhatsApp Image 2026-03-06 …jpeg" and "ChatGPT Image …png". The Cambridge logo source is 6708×2772 px, and the hero source PNGs are 1.6–1.8 MB (next/image compresses them on delivery).
- **Timeline hints [inferred]:** asset filenames are dated Mar–Sep 2026. The urgency countdown targeted 15 Aug 2026. The Vercel edge cache age (≈1.70 M s) suggests the current build has been live since about 9 Sep 2026.

## 5. Screenshots saved (public/case-studies/diyes/, WebP, ≤2000 px wide, all ≤250 KB)
Redaction was done with sharp (pixelate + gaussian blur): parent-testimonial video thumbnails, avatars and names, and the phone-input placeholder on every form. No phone numbers, emails or WhatsApp numbers appear as visible text on the page. The call/WhatsApp controls are icon or label only.
- Desktop (1440 px @2x, downscaled):
  - `diyes-hero-desktop.webp`: hero before the popup
  - `diyes-popup-form-desktop.webp`: 8-second auto-popup
  - `diyes-hero-variant-early-years-desktop.webp` and `diyes-hero-variant-primary-desktop.webp`: campaign message-match variants
  - `diyes-proof-why-parents-desktop.webp`: accreditation band and "why parents choose us" cards
  - `diyes-story-video-desktop.webp`
  - `diyes-programs-desktop.webp`: all 5 programme cards
  - `diyes-look-inside-desktop.webp` and `diyes-look-inside-performances-desktop.webp`: both gallery tabs
  - `diyes-cta-banner-desktop.webp`
  - `diyes-beyond-classroom-desktop.webp`: bento grid
  - `diyes-parent-testimonials-desktop.webp`: REDACTED
  - `diyes-transport-map-desktop.webp`
  - `diyes-faq-desktop.webp`: top of the FAQ
  - `diyes-enquiry-form-desktop.webp`
  - `diyes-form-success-desktop.webp`: "Enquiry Received" state, from the mocked submit
  - `diyes-fullpage-overview-desktop.webp`: whole page at 634 px wide, testimonial redacted
- Mobile (390 px @3x = 1170 px; real viewport with sticky header, urgency ribbon and Call/WhatsApp/Enquire bar):
  - `diyes-hero-mobile.webp`
  - `diyes-popup-form-mobile.webp`
  - `diyes-menu-mobile.webp`
  - `diyes-programs-mobile.webp`
  - `diyes-story-mobile.webp`
  - `diyes-beyond-classroom-mobile.webp`
  - `diyes-transport-map-mobile.webp`
  - `diyes-enquiry-form-mobile.webp`
- Brand assets:
  - `diyes-logo-white.webp`: transparent, white wordmark, for dark backgrounds
  - `diyes-logo-on-dark.webp`
  - `diyes-brochure-cover.webp`: page 1 of DiYES's brochure PDF (designer not confirmed)
- Not saved publicly: form test captures with dummy data, and third-party accreditation logos (Cambridge, STEM.org). The accreditation band screenshot shows them in context.

## 6. Case-study angles supported by what is on the page (for the writer)
- **Message match for paid campaigns:** one URL serves 3 variants keyed by `utm_campaign` (early years vs Grade 1–5 vs direct). The hero promise and the pre-selected grade change per ad set. The campaign name travels with the lead into the CRM. Safe to state as a build feature.
- **Built for the counsellor call:** 4 form placements, an 8-second popup, a grade-first 4-field form with international dial codes, 1-tap Call/WhatsApp everywhere, a brochure download, and a stated 24-hour callback promise (DiYES's copy).
- **Measurement built in:** every CTA, contact tap, popup action and lead is mirrored to GA4 and the Meta Pixel with grade and campaign parameters. That gives the ads team per-segment lead events to optimise against. The optimisation purpose is **[inferred]**; say "tracked", not "optimised to X".
- **Answers parents' objections on one page:** 5 age-banded programmes with the curriculum named, a 2-tab FAQ (33 answers: languages, timings, ECAs, coaching), and an interactive map of 11 bus routes across Parassala/Neyyattinkara up to the TN border.
- **Video-led:** an autoplaying campus film and parent video testimonials (click-to-load, privacy-enhanced YouTube). Tie this to Marketlube's video production **only if** the founder confirms these specific films are ours.
- **Fast on desktop, clean on mobile:** Lighthouse desktop 96 performance, SEO 100 on both, CLS ≈ 0, no horizontal scroll at 390 px. Do not headline the mobile 67.
- **Brand extension:** the landing page takes the logo green (#5FB26D) into a two-tone green system with warm off-white and charcoal bands, moving away from the brochure's teal-navy. That makes it read calmer and more premium **[our design reading]**.
- **Do NOT claim:** lead counts, CPL, enrolments, "seats filled", ROAS, video views, or that DiYES's 98% / +12K / 1:8 figures are Marketlube outcomes. Use these only as "DiYES's proof points we surfaced".

## 7. Internal fix list (our build; fix before the case study links to it)
1. `/og-share-image.jpg` 404: WhatsApp/Meta link previews have no image.
2. `/story-video-poster.jpg` 404: console errors (Best Practices 73) and a blank frame until the film loads.
3. Main content is client-rendered (useSearchParams bailout): wrap the campaign-dependent parts in `<Suspense>` so SSR ships the default hero. Should lift mobile LCP.
4. Drop the unused next/font families (Plus Jakarta, Geist, Geist Mono) and the duplicate Google Fonts DM Sans link.
5. Add a phone length check (e.g. libphonenumber `isValidPhoneNumber`, already bundled).
6. Fix contrast on green eyebrows and small grey text and on white-on-#3EA969 buttons. Change the accreditation H3 to H2.
7. Add canonical, School/EducationalOrganization JSON-LD, robots.txt and a sitemap. Replace the Search Console placeholder.
8. Add a privacy policy link and consent note (GA4, Meta Pixel and PII form).
9. Meta description says "Toddler through Grade 5", but Grade 6 is offered.
10. The campus film is fetched twice (two `<video>` tags). Consider one video plus a CSS blur, or a poster image for the backdrop.
11. The brochure is 8.8 MB. Consider a compressed version.

## 8. Open questions for the founder
1. Which videos are Marketlube productions? The candidates are the campus film on the page, the 2 parent testimonial films on YouTube, and any Reels or ads. Can we embed or link them?
2. Did Marketlube shoot the campus photos, the student cut-outs and the hero photography? Did we design the brochure? (It was made in Illustrator; the palette differs from the page.)
3. Which ad channels are running (Meta only, or Google too)? No Google Ads conversion tag is on the page.
4. Is DiYES happy to be named, and to share any results (enquiries, campus visits, admissions)? Without them the case study stays qualitative.
5. Launch date of the landing page and length of the engagement? (Assets suggest roughly Jul–Sep 2026 **[inferred]**.)
6. May we show the parent testimonials un-blurred? (Default: keep them blurred.)

## Progress log (cont.)
- Desktop and mobile render probes, HTML/JS/CSS analysis, FAQ and campaign copy extracted from the bundle.
- Form tested with a mocked endpoint and tracking blocked: nothing submitted.
- Lighthouse mobile and desktop run. Brand assets and brochure cover checked.
- 28 WebP images saved; redaction verified visually (4 contact-sheet views).
- Name redaction strengthened (60x pixelation + blur) after visual check; 6 image views used in total. Scratch files scrubbed of parent names.
