# Concept c05: Corvale College Dubai (private higher education, Dubai, UAE)

Write-up slug: `college-website-dubai`. Demo: `public/demos/college-website-dubai/` (live at `/projects/college-website-dubai/live`).
Concept build by Marketlube. Corvale College is a fictional brand: its people, prices and details are made up for this demo.

## Brand

- **Name:** Corvale College Dubai (short form: Corvale). Pronounced KOR-vale.
- **Arabic name:** كلية كورفيل دبي (short form: كورفيل). Set in IBM Plex Sans Arabic, `dir="rtl" lang="ar"`.
- **Tagline:** Degrees for the city you will work in.
- **Secondary line:** Business, computing and design. Undergraduate and postgraduate. September and January intakes.

### Name checks (27 Oct 2026, WebSearch)

| Query | Finding |
|---|---|
| "Corvale College" | No institution of that name. Results were Corvallis College (historic, Oregon), Kenvale College (former, Sydney) and Cardiff and Vale College (Wales). None near-identical. |
| Corvale Dubai | Nothing named Corvale in Dubai; only unrelated "Coral" property and hotel listings. |
| Corvale university OR college OR academy OR institute UAE | No Corvale institution in the UAE. |
| corvale.ac.ae OR corvalecollege.com OR corvale.com | No site on those domains indexed. |
| "Corvale" company OR academy OR training Saudi OR Qatar OR Kuwait OR Kerala | No business, school or trainer named Corvale in the GCC or Kerala. |
| "Corvale" higher education business school | No match; results were Corvinus (Budapest), a different name. |

Rejected candidates:
- **Aldane College:** too close to Alder College, a real college in Kohima, India (aldercollege.com).
- **Merrow College:** searches ("Merrow College", "Merrow College Dubai", "Merrow" academy OR institute UAE OR Gulf OR Kerala) found no college, but Merrow is an established sewing-machine brand and a University of Rhode Island residence hall, so it reads less clean than Corvale.

## Audience

1. **School leavers in the UAE, 17 to 19**, from British, American, IB, CBSE and Pakistani curricula, and the parents who pay the fees. Parents read the fees, the visa section and the accreditation panel; students read the programmes and campus life.
2. **Working professionals in Dubai, 25 to 40**, looking at an evening MBA or a master's while they keep their job.
3. **International applicants** from India, Pakistan, Egypt, Jordan, Nigeria, Kenya and the Philippines who need a student residence visa and plain answers.

## Positioning

A small, serious college in Dubai with three schools and nine programmes. It does not compete on size, rankings or glossy promises. It competes on clarity: every fee is on the page, every intake date is on the page, the visa process is explained step by step, and teaching is tied to how Dubai's businesses, tech teams and design studios actually work. The site shows a confident institution that does not need superlatives.

## Voice

Calm, precise, adult. Short declarative sentences. Talks to the student directly ("you"), and to parents with facts. No hype, no superlatives, no "best", "leading" or "world-class", no em dashes. British spelling (programme, centre, organise) because that is the norm in UAE higher education. Numbers written plainly: "AED 49,500 a year", "four years", "September and January".

## Palette

| Hex | Role |
|---|---|
| `#FFFFFF` | Page background, cards |
| `#F3F2EE` | Stone block: alternate section background (warm limestone white) |
| `#1C1D1F` | Charcoal: body text, dark blocks (footer, CTA band, fees table header) |
| `#5F5E5A` | Muted text: captions, labels (6.3:1 on white, AA) |
| `#1E3FD8` | Cobalt: the one accent. Buttons, active tabs, links, the mark, one full cobalt block (open days). White on cobalt is 7.4:1 |
| `#DAD8D2` | Rules and hairlines: grid lines, table borders |

Rules: cobalt appears as solid fills and thin rules only, never as a gradient, tint wash or glow. Big solid blocks: one charcoal, one cobalt, one stone, the rest white. Strict 12-column grid with visible hairline rules at section tops.

## Fonts (Google Fonts, `display=swap`, preconnect)

- **Display and UI:** Schibsted Grotesk, weights 400, 500, 600, 700. Headlines 600 with tight tracking (-0.02em), labels 500 uppercase at 0.08em.
- **Quotes and editorial accents:** Newsreader, 400 italic and 500 italic (opsz axis), only for the dean's note, pull quotes and the hero's italic second line.
- **Arabic:** IBM Plex Sans Arabic 500, only for the Arabic name in the header lockup and the footer.
- Type scale: `clamp()` from 15 px body on mobile to 18 px on desktop; h1 `clamp(2.6rem, 1.6rem + 5vw, 6.2rem)`.

## Logo

`public/demos/college-website-dubai/mark.svg`: a cobalt square with a white arched portal cut by three slots into a colonnade, echoing the campus's concrete fins. Two colours, no text, works at 16 px as the favicon. The wordmark "Corvale" is set in Schibsted Grotesk 700 next to an inline copy of the mark, with "College Dubai" in 500 at a smaller size and the Arabic name beneath on desktop.

## Homepage sections (real copy)

### 0. Kit and header

- Kit bar first (fixed, `--mlc-h`). Header sticky at `top: var(--mlc-h)`, white with a hairline bottom rule.
- Left: mark + wordmark. Centre nav: Programmes, Fees, Admissions, International students, Campus life, Careers. Right: "Open days" (text link) and "Apply now" (cobalt button).
- Mobile: a "Menu" button with `aria-expanded`, opens a full-height white panel with the nav in large type, Esc closes, focus returns to the button.

### 1. Hero

- Eyebrow: "Private college in Dubai. Undergraduate and postgraduate."
- H1: "Degrees for the city you will work in." Second line set in Newsreader italic: "Business, computing and design."
- Body: "Corvale is a small college in Al Barsha South with three schools, nine programmes and two intakes a year. Classes stay under thirty. Every fee is on this page."
- CTAs: "Find your programme" (cobalt, scrolls to programmes), "Book an open day" (outline).
- Facts strip under the image (four cells divided by hairlines): "3 schools", "9 programmes", "Intakes in September and January", "Fees from AED 49,500 a year".
- Image: `hero` full-bleed under the text on mobile, right 7 columns on desktop, campus colonnade with the cobalt door.

### 2. Programmes by school (interactive tabs)

- Label: "Programmes". H2: "Three schools. Nine programmes. One timetable that respects your week."
- Tabs (ARIA tablist, arrow keys): School of Business, School of Computing, School of Design. Each panel has the school photo, a two-line school intro and a programme list (name, level, length, intakes, study mode).
- **School of Business** (image `business`): "Finance, markets and operations, taught with case work from Gulf companies and a live client brief every term."
  - BBA in Business Administration (pathways: Finance, Marketing, Supply Chain). Undergraduate, four years, September and January, full time.
  - BSc in Accounting and Finance. Undergraduate, four years, September, full time.
  - MBA (evening). Postgraduate, twenty months, September and January, part time, classes Monday and Wednesday evenings and alternate Saturdays.
- **School of Computing** (image `computing`): "Software, security and data, taught in labs where you build, break and fix real systems."
  - BSc in Computer Science. Undergraduate, four years, September and January, full time.
  - BSc in Cyber Security. Undergraduate, four years, September, full time.
  - MSc in Data Science and AI. Postgraduate, eighteen months, September, full or part time.
- **School of Design** (image `design`): "Interiors, visual communication and design leadership, taught in studios that stay open late."
  - BA in Interior Design. Undergraduate, four years, September, full time, portfolio required.
  - BA in Visual Communication. Undergraduate, four years, September and January, full time, portfolio required.
  - MA in Design Management. Postgraduate, eighteen months, January, part time.
- Footnote: "Programme approval status is shown on each programme page of a live site."

### 3. Intakes and dates (toggle)

- Label: "Intakes". H2: "Start in September or January."
- Segmented toggle (two buttons, `aria-pressed`): September 2027 / January 2027. The panel swaps four dated rows:
  - January 2027: Applications close 15 November 2026. Offers within ten working days. Deposit due 6 December 2026. Orientation week 10 January 2027. Classes begin 17 January 2027.
  - September 2027: Applications open 1 February 2027. Applications close 15 July 2027. Orientation week 5 September 2027. Classes begin 12 September 2027.
- Note: "January starts are open for six of our nine programmes. The programme list above shows which."

### 4. Entry requirements (two columns)

- Label: "Admissions". H2: "What you need to apply."
- Undergraduate column:
  - "A completed secondary school certificate: UAE, British (A levels or BTEC), American high school diploma, IB, CBSE, ISC, Pakistani FSc or equivalent."
  - "English: IELTS Academic 6.0 overall, or an equivalent test, or our own English placement test on campus."
  - "Computing programmes: a pass in mathematics at the final year of school."
  - "Design programmes: a portfolio of ten to fifteen pieces. Sketchbooks count."
- Postgraduate column:
  - "A recognised bachelor's degree in any subject for the MBA and MA, or in a related subject for the MSc."
  - "English: IELTS Academic 6.5 overall, or equivalent."
  - "MBA: at least two years of full-time work experience."
  - "A short statement of purpose and one academic or professional reference."
- Callout (stone block): "If you studied outside the UAE, your certificates may need to be attested and, for some programmes, given an equivalency. Our admissions team tells you exactly which documents apply to you before you pay anything."
- Apply steps (numbered 1 to 4): Apply online (AED 500 application fee, waived at open days). Upload documents. Placement test or portfolio review, if needed. Receive your offer and pay the deposit.

### 5. Fees in AED (table plus estimator)

- Label: "Fees". H2: "Fees, in full, before you ask."
- Table (charcoal header row, hairline rows): Programme / Annual tuition / Typical total.
  - BBA in Business Administration: AED 49,500 a year, AED 198,000 over four years.
  - BSc in Accounting and Finance: AED 51,000 a year, AED 204,000.
  - BSc in Computer Science: AED 54,000 a year, AED 216,000.
  - BSc in Cyber Security: AED 55,500 a year, AED 222,000.
  - BA in Interior Design: AED 56,500 a year, AED 226,000.
  - BA in Visual Communication: AED 53,000 a year, AED 212,000.
  - MBA (evening): AED 79,000 total, paid over four terms.
  - MSc in Data Science and AI: AED 72,000 total.
  - MA in Design Management: AED 66,000 total.
- Fee estimator (small widget): select programme, choose "Pay per year" or "Pay per term" (three terms a year for undergraduates), tick "Sibling at Corvale (10 per cent off tuition)". Output: per-instalment amount and yearly total, live, `aria-live="polite"`.
- Small print: "Application fee AED 500. Enrolment deposit AED 5,000, deducted from your first instalment. Fees include lab and studio access and course software. Fees exclude VAT where it applies, books, visa costs, health insurance and accommodation. Merit scholarships reduce tuition by 10 to 25 per cent for the first year, reviewed each year on your grades."

### 6. Accreditation and permits (honest design slot)

- Label: "Accreditation and permits". H2: "Check us before you trust us."
- Body: "In the UAE, a college needs a permit to operate and its programmes need academic approval. A real college lists both here, with reference numbers and a link to the authority that issued them, so you can check them yourself."
- Two empty bordered slots with dashed hairlines:
  - "Institutional licence: listed here on a live site, with the issuing authority and reference number."
  - "Programme accreditation: listed here on a live site, programme by programme, with approval dates."
- Note under: "Corvale College is a fictional brand made for a Marketlube concept build, so these slots are left empty on purpose."

### 7. International students and visas (stepper)

- Label: "International students". H2: "Moving to Dubai to study, step by step."
- Intro: "Full-time students from outside the UAE usually study on a student residence visa sponsored by their college. Rules are set by the UAE authorities and change from time to time, so we confirm the current requirements with every student. In general terms, this is how it works."
- Vertical stepper (each step is a button that opens detail; keyboard-usable disclosure):
  1. "Accept your offer and pay the deposit." Detail: "Your visa application starts once you are enrolled full time."
  2. "Send your documents." Detail: "Usually a passport with at least six months' validity, a passport photo on a white background, your offer letter and attested certificates."
  3. "Entry permit." Detail: "We apply for your entry permit. When it is issued you can travel to Dubai."
  4. "Medical test and Emirates ID." Detail: "After you arrive, you complete a medical fitness test and give biometrics for your Emirates ID. Our student services team books the appointments with you."
  5. "Residence visa." Detail: "Your student residence visa is issued for the length of your studies, renewed as needed. You need health insurance for the whole time."
- Side panel (stone): "Visa and residence costs are paid separately from tuition. We give you the current figure in writing with your offer." "Already living in the UAE on a family visa? You can usually study on that visa. Ask us first."
- Small block: "Housing: we keep a list of student residences and shared flats near the campus and the metro, from about AED 2,800 a month for a shared room."

### 8. Campus and student life

- Label: "Campus life". H2: "A campus built for the heat, the hours and the people in it."
- Large image `campus-life` (full width, 21:9 crop on desktop, 4:5 on mobile).
- Four columns:
  - "Shaded all the way": "Colonnades link every building, so you can cross campus in August without leaving the shade."
  - "Open late": "Design studios and the computing lab stay open until 11 pm on weekdays. The library opens at 7 am."
  - "Twenty-two student societies": "From robotics and Model UN to calligraphy, futsal and a film club that books the lecture theatre on Thursdays."
  - "Room for everyone": "Prayer rooms for men and women, a women's lounge, a quiet room, and a Ramadan timetable with earlier classes and later studio hours."
- Getting here line: "Al Barsha South, Dubai. A free shuttle runs every 20 minutes to the nearest metro station from 7 am to 10 pm."

### 9. Careers support

- Label: "Careers". H2: "Careers support starts in your first term, not your last."
- Image `careers` (left, 4:3), list right:
  - "One adviser for your whole degree: you see the same person each term to plan internships, modules and your CV."
  - "A credit-bearing internship in your third year: eight to twelve weeks with a company in the UAE, assessed by your tutor."
  - "Live briefs every term: companies set real problems, students pitch the answers."
  - "CV clinics, mock interviews and LinkedIn reviews, every week, booked online."
  - "Alumni mentoring for final-year students."
- Small print: "We do not publish placement rates on this concept site. A live site would show audited graduate outcomes, with the year and the method."

### 10. Dean's note (serif pull quote)

- Newsreader italic, large, on white with a cobalt hairline: "We keep classes small so that nobody hides at the back, and we keep our fees public so that nobody is surprised at the front."
- Attribution: "Dr. Leena Haddad, Dean of Academic Affairs (fictional)."

### 11. Open days (full cobalt block)

- H2 (white on cobalt): "Come and see it in daylight."
- Body: "Meet the teaching staff, sit in on a short class, see the studios and labs, and get your documents checked on the spot. The application fee is waived for anyone who applies on the day."
- Three date cards (white): "Saturday 14 November 2026, 10 am to 2 pm", "Saturday 23 January 2027, 10 am to 2 pm", "Saturday 6 March 2027, 10 am to 2 pm".
- Registration form (no action; kit intercepts): Full name, Email, Phone, Programme of interest (select), Which date (radio), "I am a parent or guardian" (checkbox). Button: "Register for an open day". Helper: "This is a concept build. Nothing you type is sent or stored."

### 12. FAQ (accordion)

- H2: "Questions parents and students ask."
- "Can I switch programme after I start?" Yes, within your school in the first year, if you meet the entry requirements.
- "Are classes in English?" Yes, all teaching and assessment is in English. Arabic language electives are open to everyone.
- "Do you teach men and women together?" Classes are mixed. Prayer rooms and a lounge are separate.
- "Can I pay by instalments?" Yes, per term for undergraduates and per term for postgraduates, with no extra charge.
- "What happens if my visa is delayed?" You can start online for up to three weeks while we follow it up with you.
- "Is there a dress code?" Modest, comfortable clothing, in line with UAE norms.

### 13. CTA band (charcoal)

- H2: "Applications for January close on 15 November."
- Body: "It takes about twenty minutes. You can save it and come back."
- Buttons: "Apply now" (cobalt), "Ask admissions a question" (outline white, opens a mailto: hello@corvale.example, blocked by the kit).

### 14. Footer (charcoal continues)

- Mark + wordmark + Arabic name "كلية كورفيل دبي".
- Columns: Study (Programmes, Fees, Intakes, Entry requirements), Students (International students, Campus life, Careers, Open days), Contact: "Admissions: +971 4 000 0000", "hello@corvale.example", "Al Barsha South, Dubai". Hours: "Sunday to Thursday, 8 am to 6 pm. Saturdays on open days."
- Small stylised SVG map (charcoal and cobalt lines, no tiles, no embed) showing a "Campus" dot and a "Metro" dot.
- Honesty line: "Concept build by Marketlube. Corvale College is a fictional brand: its people, prices and details are made up for this demo." with a link "About this concept" to `/projects/college-website-dubai` (`target="_top"`).
- Legal row: "© 2026 Corvale College (fictional)."

## Features and interactions

- **Programme tabs:** ARIA tabs with Left and Right arrow keys, Home and End. Panel cross-fades with GSAP (opacity and y only). Without JS, all three schools are visible stacked.
- **Intake toggle:** two `aria-pressed` buttons swap the date list; the CTA band headline updates to the selected intake's closing date.
- **Fee estimator:** a select, a radio pair and a checkbox, computing per-instalment and annual figures from a small JSON table in the page; result in an `aria-live` region; amounts formatted `AED 49,500`.
- **Visa stepper:** disclosure buttons (`aria-expanded`), one open at a time, a cobalt progress rule grows to the open step (transform scaleY).
- **FAQ:** native `<details>` styled, smooth height via GSAP only when motion is allowed.
- **Motion:** Lenis smooth scroll; SplitText line reveals on h1 and h2 (mask lines, `autoSplit`); hero image scales from 1.06 to 1 on load; colonnade-like vertical hairlines draw in on the facts strip (scaleY); scroll reveals `once: true`. All inside `gsap.matchMedia()` for `(prefers-reduced-motion: no-preference)`; a head script adds `.js-motion` to `<html>` only then, and hidden starting states are scoped to that class.
- **Mobile menu:** full-height panel, `aria-expanded`, Esc closes, focus trap inside, body scroll locked through `lenis.stop()`.
- **Sticky apply:** on mobile, a slim bottom bar "Apply for January 2027" appears after the hero and hides over the footer.

## Trust items and how each is handled honestly

| Item a real college site shows | How this concept handles it |
|---|---|
| Operating licence and programme accreditation | Empty bordered design slots in section 6 with "listed here on a live site". No authority is named as granting anything. |
| Rankings, awards, "top" claims | None. Positioning rests on published fees, small classes and clear process. |
| Graduate employment or placement rates | Not shown. Careers section describes support practices; a note says a live site would show audited outcomes. |
| Student testimonials, reviews, star ratings | None. The only quote is the fictional dean's statement of policy, labelled fictional. |
| Partner universities, employer logos | None. Internships are described as "with a company in the UAE". |
| Faculty profiles | One fictional dean named in the quote, labelled fictional. No credentials or real institutions attached. |
| Visa sponsorship | Explained in general terms, with a clear note that UAE authorities set the rules and they change. No fees quoted for government services. |
| Contact details | +971 4 000 0000, hello@corvale.example, area and city only ("Al Barsha South, Dubai"). Stylised SVG map, no embed. |
| Forms | No `action`; the kit intercepts submit and shows its note. Helper text says nothing is sent. |
| Fees and scholarships | The fictional brand's own figures in AED, with what is included and excluded. |

## Images (Higgsfield nano_banana_pro, 2k; all kept, none regenerated)

Converted with `scripts/agent-tools/demo-images.mjs` into `public/demos/college-website-dubai/img/`. Retouches done locally on our own generated files (logo removal), noted below.

1. **hero** (16:9, 2752 x 1536, WebP + AVIF 640 to 2400). Campus colonnade, two date palms, cobalt door, four students walking. Prompt: "A modern private college campus building in Dubai in clear late-morning winter light: a long white board-marked concrete facade with deep vertical fins and a shaded double-height colonnade, crisp geometric shadows on pale limestone paving, two date palms in a gravel court, a cobalt-blue painted steel door set in the facade. Four students walk through the colonnade at a distance: a young Emirati woman in a black abaya and shayla carrying a folder, a South Asian young man in a plain shirt with a backpack, two others in modest everyday clothes. Wide view, strict symmetry, lots of calm sky and wall. Documentary architectural photograph, full-frame camera, 35mm lens, natural light, true-to-life colour, real textures, subtle film grain, no text, no signage, no logos, no watermarks, no glow, not CGI."
2. **business** (3:2, 2528 x 1696). Lecturer in hijab leading a seminar at an oval oak table. A laptop's fruit logo was retouched out. Prompt: "A small business seminar in a bright college classroom in Dubai: eight postgraduate students around a pale oak oval table with laptops closed and printed papers with unreadable small print, a female lecturer in her forties in a navy blazer and hijab standing and gesturing toward the group, one Emirati man in a white kandura, an Indian woman in a kurta, an Arab man in a shirt. Tall window with vertical concrete fins casting soft daylight stripes, white walls, one cobalt-blue chair. Candid, people mid-conversation, natural expressions, realistic hands. Documentary photograph, full-frame camera, 35mm lens, natural light, true-to-life colour, real skin texture, no text, no signage, no logos, no watermarks, no glow, not CGI."
3. **computing** (4:5, 1856 x 2304). Two students at one laptop in a concrete lab, screen facing away. A small chest mark on the t-shirt was retouched out. Prompt: "Computing students working in a quiet college lab in Dubai: a young Emirati woman in a black abaya and shayla and a young Filipino man in a grey t-shirt sit side by side at a long white desk, looking at one laptop together, the laptop screen faces away from the camera, a small single-board computer and a coiled cable on the desk, a whiteboard behind them wiped clean, concrete ceiling, daylight from a tall side window. Candid moment of concentration, realistic hands on keyboard. Documentary photograph, full-frame camera, 50mm lens, shallow depth of field, natural light, true-to-life colour, real skin texture, no readable text, no screens facing camera, no signage, no logos, no brand marks on devices, no watermarks, no glow, not CGI."
4. **design** (cropped to 2160 x 1696, about 5:4). Student trimming a white card model, classmate watching, material swatches. Cropped on the right to remove a stray arm. Prompt: "A design studio at a college in Dubai: three design students around a large plywood work table covered with white card architectural models, folded paper prototypes, fabric and tile material swatches, a steel ruler and a cutting mat. A young Arab woman in a sand-coloured hijab and long cardigan trims a card model with a craft knife, a young Pakistani man in a plain overshirt leans in to look. Big north-light window, white walls, a cobalt-blue stool. Candid, focused, realistic hands. Documentary photograph, full-frame camera, 35mm lens, natural light, true-to-life colour, real textures, no text, no signage, no logos, no watermarks, no glow, not CGI."
5. **campus-life** (3:2, 2528 x 1696). Students eating and talking on limestone steps under a ghaf tree in late light. A polo-shirt logo was retouched out and the paperback's cover title softened. Prompt: "Campus life at a college in Dubai in late-afternoon golden light: a shaded inner courtyard of white concrete and pale limestone with a long row of wide steps, a single ghaf tree and low desert planting. Students sit on the steps in small groups, talking and eating from paper cups and lunch boxes: a young Emirati man in a white kandura laughing, two young women in modest everyday clothes and hijabs, an African young man in a plain polo shirt, a South Asian young woman reading a paperback. Long soft shadows, warm stone, calm and unposed. Documentary photograph, full-frame camera, 35mm lens, natural light, true-to-life colour, real textures, no readable text, no signage, no logos, no brand marks on cups or clothes, no watermarks, no glow, not CGI."
6. **careers** (4:3, 2400 x 1792). Careers adviser and student at a round table, cobalt notebook, olive tree. Prompt: "A one-to-one careers advice meeting at a college in Dubai: a careers adviser, an Indian man in his fifties with grey hair in a light blue shirt, sits across a small round white table from a young Arab woman student in a dark green abaya and black hijab who holds a printed CV with unreadable small print and a pen. Both lean in, mid-conversation, warm and serious. Quiet room with white walls, a tall window with a vertical concrete fin casting soft light, a small potted olive tree, a cobalt-blue notebook on the table. Realistic hands, natural expressions. Documentary photograph, full-frame camera, 50mm lens, shallow depth of field, natural light, true-to-life colour, real skin texture, no readable text, no signage, no logos, no watermarks, no glow, not CGI."

Image weight: all 24 files total about 2.2 MB on disk; a mobile visit loads only the 640 and 1024 widths (hero AVIF about 60 to 130 KB), well inside the 2.5 MB budget.

## Build notes (homepage, 27 Oct 2026)

- Files: `public/demos/college-website-dubai/index.html`, `styles.css`, `main.js` (hand-built, GSAP 3.15 + ScrollTrigger + SplitText, Lenis 1.3.26, all self-hosted).
- Signature interaction: a programme finder (school tabs with arrow keys, plus Level and Start filters, live counts per school and an `aria-live` status) and an intake toggle with a live countdown to the closing date (Dubai time) that also rewrites the CTA band headline and the mobile apply bar.
- Copy fix: the brief said January starts are open for "six of our nine programmes", but the programme list gives five (BBA, MBA, BSc Computer Science, BA Visual Communication, MA Design Management). The page says five.
- Postgraduate fees in the estimator: MBA paid over four terms (from the brief); MSc and MA assumed paid over three terms, shown as such in the table.
- "Apply now" in the CTA band shows the kit's concept note (there is no application portal); header "Apply now" scrolls to the CTA band.
- Desktop hero adds a "Next intake: January 2027" block above the lede.

## Review c05 (creative director and QA pass, 27 Oct 2026)

Fresh capture (c1) and fixes, confirmed in captures c2 and c3:

- Mobile header: the Menu button sat next to the wordmark instead of at the right edge, because `.nav + .head-cta { margin-left: 0 }` still matched while the nav was hidden. The rule now applies only from 1200 px, where the nav shows.
- Mobile apply bar: its hidden state was only `translateY(110%)`, so it still rendered just below the first screen and showed over the hero in full-page and reduced-motion captures. It now also goes `visibility: hidden` (after the slide-out), which takes it out of the tab order too.
- Mobile hero: the photo sat below the buttons and the open-day note, about 770 px down, so the first screen was all text. Below 960 px the picture now comes straight after the headline.
- Campus life on phones: the 1:1 crop plus the 1.1 drift scale cut the student in the kandura and the student reading at the edges. Phones and tablets now show the picture's own 3:2 frame at full size. The drift (and its extra scale) runs only from 1000 px, where the 21:9 crop leaves room.
- Apply steps: grid rows stretched to the tallest step, so headings sat at different heights (step 3 on desktop, step 1 on mobile). Steps now align to the top.
- Fees table: only the BBA row said "over four years". Every row now gives its length ("over four years", "over twenty months", "over eighteen months"), under a "Programme total" header ("Total" as the label on phones so nothing wraps).
- Nav and menu now follow the page order (Programmes, Admissions, Fees, International students, Campus life, Careers), so the current-section underline moves in one direction.
- FAQ copy: the instalments answer read "per term for undergraduates and per term for postgraduates"; it now explains each. The mixed-classes answer now says the prayer rooms are separate and there is a women's lounge, which matches the campus life copy.
- Tap targets: estimator radios and checkboxes and the open-day checkbox are now at least 44 px tall. Footer links have 7 px of padding top and bottom.
- CTA band on phones: the two buttons stacked at different widths. They are now full width and equal.
- Brand rule (cobalt only as solid fills and rules): the picked fees row and the selected open-day card used pale cobalt tints. They now use stone, or white with the cobalt border.
- Estimator output cells align their figures when one label wraps to two lines.
