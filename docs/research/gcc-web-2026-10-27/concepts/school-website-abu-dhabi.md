# Concept c11: Lanternfield International School, Abu Dhabi

Concept build by Marketlube, 27 Oct 2026. Lanternfield is a fictional brand: its people, prices and details are made up for this demo.

- Slug: `school-website-abu-dhabi`
- Demo folder: `public/demos/school-website-abu-dhabi/` (live at `/projects/school-website-abu-dhabi/live`)
- Market: Abu Dhabi, UAE. International school, FS1 to Year 13 (ages 3 to 18), British-style curriculum.
- Language: English, with the Arabic school name in the logo.

## 1. Brand name

**Lanternfield International School** (short form: Lanternfield).

Arabic name: **مدرسة لانترنفيلد الدولية** (Madrasat Lanternfield al-Dawliyya). This follows how English-named international schools in the UAE write their names in Arabic: the English name transliterated, then مدرسة (school) and الدولية (international). The Arabic is set in the logo lock-up under the wordmark.

Why it fits: a lantern is a warm, old, familiar object in the Gulf (and in British school imagery), and "a light left on" gives the copy a quiet, parental idea to return to. "-field" gives it the established, slightly British sound parents in Abu Dhabi expect from a British-curriculum school, without borrowing a real place name.

### Names considered and the searches that decided them (27 Oct 2026)

| Candidate | Query | Finding | Decision |
|---|---|---|---|
| Wrenfield International School | "Wrenfield" school | Wrenfield Learning Centre is a real independent special school in Hartlepool, England (Witherslack Group). | Rejected: a real school |
| Marram International School | "Marram" school UAE | No Marram school in the UAE, but Al Marfa International Private School exists in Al Mirfa. | Kept for the next check |
| Marram International School | "Marram International School" | Maram International School (مدرسة مرام العالمية) is a real British-curriculum school in Saudi Arabia. Near-identical name and same Arabic sound. | Rejected: near-identical to a real GCC school |
| Larkhaven School | "Larkhaven" school OR academy OR nursery | No Larkhaven; results were Larkhall Academy (Scotland) and Larkhall Primary (London). | Clear, but close to Larkhall; held as a backup |
| Larkhaven | "Larkhaven" Abu Dhabi OR Dubai OR Qatar OR Kerala; "Larkhaven" | No business, school or place with the name. | Clear (backup) |
| Lanternfield | "Lanternfield" school | No school named Lanternfield. Only Lantern Academy (Telford), Lantern Community Primary (Ely), Lantern Lane Primary (Notts), all UK and differently named. | Clear |
| Lanternfield | "Lanternfield" Abu Dhabi OR UAE OR Dubai | Nothing; only unrelated lantern festivals and products. | Clear |
| Lanternfield | "Lanternfield" (name alone) | No company, brand or place with the name. | Clear |
| Lanternfield | lanternfield.com OR lanternfield.ae OR "lanternfield school" | No site or domain indexed under the name. | Clear |
| Lanternfield | "Lanternfield" Saudi OR Qatar OR Kuwait OR Bahrain OR Oman OR Kerala academy | Nothing in any GCC country or Kerala. | Clear |

Chosen: **Lanternfield**. Contact details in the demo use `.example` email addresses only (admissions@lanternfield.example).

## 2. Tagline

**Light to learn by.**

Secondary line used in the hero: "A school that keeps the light on for every child."

## 3. Audience

- Expatriate and Emirati families in Abu Dhabi (Khalifa City, Mohammed Bin Zayed City, Al Raha, Yas and Saadiyat), most moving between schools or arriving from abroad, with children from ages 3 to 18.
- Parents comparing four or five British-curriculum schools on a phone, often late at night, usually the mother first. They want fees, the admissions calendar, the bus route and the uniform answered without a phone call.
- Relocating families (HR packages, start dates mid-year) who need to know about seat availability and documents.
- Secondary: older students checking sixth form subjects; existing parents looking for the calendar and the portal.

## 4. Positioning

A warm, mid-size British-style school (about 1,100 pupils) that is premium in care rather than in marble. The promise: small classes, a calm campus with shade everywhere, teachers who know your child, and fees published in full so nobody has to ask. Where large chains sell scale, Lanternfield sells being known.

## 5. Voice

Warm, plain and direct, like a good head of year talking to a parent at the gate. Short sentences. Facts first (ages, dates, AED), then the feeling. British spelling (colour, programme, organise). No superlatives, no exam-result boasting, no rankings. Speaks to "you" and "your child". Never cute.

## 6. Palette

| Hex | Role |
|---|---|
| `#FBF4E6` | Cream: page background |
| `#FFFDF8` | Paper: cards and the form surfaces |
| `#14304D` | Ink navy: body text and headings (AA on cream and sky) |
| `#2B78B8` | Lantern blue: the mark, links, primary buttons (white text passes AA) |
| `#8CC4EC` | Sky: big solid colour blocks (curriculum, CTA band), ink text on top |
| `#F4B731` | Sunflower: the flame in the mark, highlight blocks, fee band, ink text on top |
| `#E9DCC3` | Sand: dividers, quiet blocks, map land |
| `#D9643A` | Terracotta: small accents only (date chips, the "you are here" marker), never body text |

Rules: solid blocks only, no gradients, no shadows beyond a 1 px hairline, no glow. Rounded shapes (pill buttons, 28 px card radius, arched image tops that echo the lantern mark) keep it playful but calm.

## 7. Fonts (Google Fonts, display=swap)

- Display: **Fredoka** 500 and 600 (friendly rounded, used large and tight for headings and the wordmark).
- Text: **Figtree** 400, 500 and 600 (open, very readable at small sizes on phones).
- Arabic: **Baloo Bhaijaan 2** 600 (rounded Arabic that sits with Fredoka, used only for the Arabic name in the logo and footer).

## 8. Logo

`public/demos/school-website-abu-dhabi/mark.svg`: a lantern-blue arch (a lantern body, and a school window) with a small cap on top, a sunflower circle inside (the flame, the sun) and a sunflower base bar. Two colours, no text, reads at 16 px as a favicon. Wordmark set in HTML in Fredoka 600: "Lanternfield" with "International School" in Figtree 600 small caps under it, plus "مدرسة لانترنفيلد الدولية" in Baloo Bhaijaan 2.

## 9. Homepage sections, headlines and copy

### 9.0 Header and navigation
Sticky under the concept bar (`top: var(--mlc-h)`), cream background, hairline on scroll.
- Left: inline mark + wordmark + Arabic name.
- Nav: Curriculum, Admissions, Fees, Campus, School life, Calendar.
- Right: "Parent portal" (text link, scrolls to the portal section), "Book a tour" (lantern-blue pill).
- Mobile: "Menu" button with aria-expanded, full-height sky panel with big Fredoka links, Esc and link click close it, focus returns to the button.

### 9.1 Hero
- Eyebrow: "FS1 to Year 13 · Khalifa City, Abu Dhabi"
- H1: "A school that keeps the light on for every child."
- Sub: "A British-style curriculum for ages 3 to 18, classes of no more than 22, and teachers who know your child by name. Applications for August 2027 open on 1 November."
- Buttons: "Book a tour" (primary), "See fees for 2027–28" (secondary).
- Photo: the early years classroom (hero), set in an arched frame on the right on desktop, full width under the text on mobile.
- Fact strip (sunflower block): "Ages 3 to 18" · "22 maximum class size" · "1,140 pupils" · "41 nationalities" · "AED 42,500 a year, FS1 tuition".

### 9.2 From the Principal
- H2: "You should be able to picture your child here before you visit."
- Copy: a short note from the (fictional) Principal, Ms Clare Adeyemi: "Choosing a school in a new city is hard. So we put the things families ask about first on this page: what your child learns at each age, how admissions work and when, what the fees are and what they cover, how the bus works, and what happens if your child needs a little extra help. Then come and see us on a normal school day. That is the visit that tells you most." Signed with name and role. No quotes from parents.

### 9.3 Curriculum phases (tabs)
- H2: "One school, four stages, the same people who know your child."
- Tabs (keyboard arrows move between them): Early Years, Primary, Secondary, Sixth Form. Each panel: ages, year groups, a paragraph, three "what it looks like" points and one photo.
  - **Early Years** (FS1 and FS2, ages 3 to 5): "Learning through play, with a purpose. Children spend much of the day choosing, building, painting, counting and talking, with teachers who plan every corner of the room. Phonics starts in FS2. Arabic is part of every week from the start." Points: two adults in every class; shaded outdoor garden used every day, from October to April; a gentle start for FS1 with half days in the first two weeks.
  - **Primary** (Years 1 to 6, ages 5 to 11): "Reading, writing and mathematics every day, taught well and checked often, around topics that make children curious: rivers, the desert, inventors, the stars. Specialist teachers for Arabic, music, PE, swimming and computing." Points: reading records shared with parents each week; swimming from Year 1; three parent meetings a year plus a written report each term.
  - **Secondary** (Years 7 to 11, ages 11 to 16): "Specialist teachers, proper labs and a broad choice of subjects. In Years 10 and 11 students take two-year courses that end in internationally recognised qualifications at 16. Every student has a tutor who sees them each morning." Points: around nine subjects chosen at the end of Year 9; a weekly tutor check-in; guided independent study from Year 9.
  - **Sixth Form** (Years 12 and 13, ages 16 to 18): "Three or four advanced subjects, small seminar groups and a timetable that feels like the step before university. Our university guidance team helps with applications to the UK, the UAE, Europe, North America and Asia." Points: average teaching group of 9; a dedicated sixth form study centre; an extended project for every student.
- Footnote: "Arabic for all pupils, Islamic Education for Muslim pupils, and UAE social studies and moral education are taught at every stage, as in every school in the emirate. Exam boards are listed here on a live site."

### 9.4 Wellbeing and inclusion
- H2: "Happy children learn. So we start there."
- Copy: "Every pupil has one adult who checks in with them every day: a class teacher in primary, a tutor in secondary. Our wellbeing team, two counsellors and a school nurse, is on site every day and in the timetable, not behind a referral form."
- Inclusion block: "Some children need more time, a different way in, or someone beside them. Our inclusion team works with families from the first visit, plans support with you and reviews it each term. Tell us about your child's needs when you apply: it never counts against an application. We will always be honest about what we can and cannot provide."
- Three solid tiles: "A named adult for every child", "Counsellors in school every day", "Plans written with parents, reviewed each term".

### 9.5 Admissions with a dated timeline
- H2: "Admissions for August 2027, step by step."
- Intro: "Five steps, from a first visit in November to the first day in August. Mid-year places open when seats do: ask and we will tell you straight away which year groups have space."
- Steps (a horizontal timeline on desktop, vertical on mobile, a terracotta "you are here" marker that the script places on today's date):
  1. **Applications open: 1 November 2026.** Apply online. Application fee AED 500, refunded if we cannot offer a place.
  2. **Tours and open mornings: November 2026 to January 2027.** Tuesday and Thursday mornings, 08:30 to 10:00, plus open mornings on 21 November and 16 January.
  3. **Meet and assess: January to February 2027.** FS1 to Year 1: a relaxed play session. Year 2 upwards: a short reading and maths assessment and a chat. Sixth form: a conversation about subject choices.
  4. **Offers from 1 March 2027.** Offers come by email with a seat deposit request (AED 5,000, taken off the first term's fees). Accept within 14 days.
  5. **Welcome days: 9 and 10 June 2027. First day: 24 August 2027.** Meet the class teacher, try the uniform, ride the bus route once.
- Documents list (collapsible): passport and Emirates ID copies for child and parents, birth certificate, the last two school reports, immunisation record, a transfer certificate from the previous school (attested if from outside the UAE).

### 9.6 Fees for 2027–28 (in AED) with a calculator
- H2: "Fees, in full, before you ask."
- Table (annual tuition, paid in three terms):
  - FS1: AED 42,500 · FS2: AED 44,000
  - Years 1 to 2: AED 51,500 · Years 3 to 6: AED 55,800
  - Years 7 to 9: AED 63,900 · Years 10 to 11: AED 69,400
  - Years 12 to 13: AED 77,800
- What the fee includes: teaching and core learning resources; textbooks and a school-managed tablet from Year 3 (laptop from Year 7); day trips in the curriculum; staff-led after-school clubs; swimming; counselling and nursing care; lunch for FS1 and FS2.
- Not included, priced in full: bus (from AED 6,800 a year by zone), uniform (around AED 900 for a full set), optional residential trips, external exam entry fees in Years 11 and 13, paid specialist clubs.
- Calculator: choose year group, number of children (sibling discount: 5% for the second child, 10% for the third and more), bus zone (none, A, B, C) and view (per year or per term). Output shows the annual and per-term total. Note: "Fictional fees for this concept build."

### 9.7 Inspection and licensing (neutral slot)
- H2: "Inspection and licensing"
- Copy: "Every private school in Abu Dhabi is licensed and inspected. On a live site, this panel shows the school's current licence details and its most recent inspection report, linked to the original document, with the date it was published. We show the report itself, not a summary of it."
- Design: a sand block with two empty, labelled slots: "Licence details: listed here on a live site" and "Latest inspection report: linked here on a live site". Plus "Affiliation and approvals: listed here on a live site". No rating, no regulator named as granting anything, no number.

### 9.8 Campus and facilities
- H2: "Built for the climate, and for children."
- Copy: "A low, shaded campus around a courtyard and an old ghaf tree. Covered walkways link every building, so nobody crosses open sun between lessons."
- Grid (image + solid colour tiles): 25 m indoor pool and a learner pool; two sports halls and a shaded all-weather pitch; eight science labs; a library with a separate sixth form study centre; music rooms and a 400-seat theatre; art and design studios; an early years garden with its own entrance; a clinic with a full-time nurse.
- Photos: campus courtyard, indoor pool, art studio (each photo on the page is used once).
- Stylised map (CSS/SVG, no embed): Khalifa City in the middle with simple roads and three bus zone rings.

### 9.9 Transport and uniforms
- H2: "The morning, sorted."
- Transport: "Air-conditioned buses with a trained supervisor on every route, seat belts for every child and live arrival alerts in the parent app. Zone A (Khalifa City, MBZ City): AED 6,800 a year. Zone B (Al Raha, Yas, Al Reef): AED 8,400. Zone C (Saadiyat, the city centre): AED 9,900. Pick-up from 06:40. Register by 15 July for August."
- Uniform: "Sky polo, navy shorts, trousers, skirt or pinafore, and a sunhat for primary. Secondary wears a white shirt and navy. Modest options for every item, including long sleeves and a navy headscarf. Buy from the school uniform shop on campus or online. A full primary set costs around AED 900."
- Photo: morning arrival.

### 9.10 Events calendar
- H2: "Dates for the year ahead." (the list runs from November to March, so "this term" was wrong)
- Filter chips: All, Admissions, Whole school, Early Years, Primary, Secondary.
- Events (2026–27): 4 Nov Year 7 open evening (Admissions, Secondary); 21 Nov Open morning, 09:00 (Admissions); 26 Nov UAE National Day celebrations (Whole school; moved off 2 December, which is the public holiday itself); 11 Dec Winter concert (Whole school); 12 Dec End of term one; 16 Jan Open morning (Admissions); 4 Feb FS family reading breakfast (Early Years); 26 Feb Primary science fair (Primary); 1 Mar Offers sent for August 2027 (Admissions); 18 Mar Sixth form subjects evening (Secondary). Each item: date chip, title, time, audience. An "Add to calendar" button is a demo stub.

### 9.11 Parent portal (demo)
- H2: "Already a Lanternfield parent?"
- Copy: "Sign in for reports, the bus tracker, fee statements, permission slips and the lunch menu."
- A short sign-in form (email, password, "Sign in"). No action attribute; the concept kit blocks submit and shows its toast. Note under it: "Demo only: this form sends nothing."

### 9.12 CTA band: Book a tour
- Sky blue block, big Fredoka H2: "Come on a normal Tuesday."
- Copy: "Tours run on Tuesday and Thursday mornings during term, 08:30 to 10:00, with the Head of Admissions and a student guide. Bring your child if you like."
- Form: parent name, email, phone, child's year group in August 2027 (select), preferred tour date (select with the next six Tuesdays and Thursdays), "Request a tour". Blocked by the kit.

### 9.13 Footer
- Mark, wordmark, Arabic name, tagline.
- Contact: Admissions, admissions@lanternfield.example, +971 4 000 0000. Area: Khalifa City, Abu Dhabi, UAE. School office: Monday to Thursday 07:30 to 15:30, Friday 07:30 to 11:30.
- Link columns: Curriculum, Admissions, Fees, Campus, Calendar, Parent portal.
- Required line: "Concept build by Marketlube. Lanternfield International School is a fictional brand: its people, prices and details are made up for this demo." with a link to `/projects/school-website-abu-dhabi` (target="_top").

## 10. Features and interactions

- Curriculum tabs: real ARIA tabs (roving tabindex, arrow keys, Home and End), photo cross-fade.
- Admissions timeline: "you are here" marker placed from today's date by the script; steps reveal on scroll (once).
- Fee calculator: selects for year group, children, bus zone; per-year or per-term toggle; output in an `aria-live` region; AED formatted with `Intl.NumberFormat("en-AE")`.
- Events filter: chips with `aria-pressed`; list updates instantly.
- Documents list: native `<details>`.
- Hero: SplitText line reveal on the H1, arched photo scales from 1.06 to 1 (transform only).
- Section reveals: once, fade and lift 24 px, inside `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`; Lenis smooth scroll only when motion is allowed.
- Mobile menu: button with aria-expanded, Esc closes, focus trap light (first and last link loop).
- Forms (tour, portal): no action; the kit intercepts submit.

## 11. Trust items and how they are handled honestly

| What a real school site shows | What this concept shows |
|---|---|
| Inspection rating badge | "Inspection and licensing" slot with empty labelled fields: "listed here on a live site". No rating, no regulator named as granting anything. |
| Licence number | Not shown. Slot says the licence details sit here on a live site. |
| Exam board and accreditation logos (e.g. British school associations) | "Affiliation and approvals: listed here on a live site". Footnote says exam boards are listed on a live site. |
| Exam results and university destinations | Not shown. Sixth form copy describes guidance practice, not outcomes. |
| Parent testimonials and reviews | None. The Principal's note is the school's own voice, signed by a fictional person. |
| Awards and rankings | None. |
| Phone, email, address | +971 4 000 0000, admissions@lanternfield.example, "Khalifa City, Abu Dhabi" only. Stylised map, no embed. |
| Tour booking, portal sign-in | Forms with no action, blocked by the concept kit. |
| Fees | Fictional fees in AED, labelled as fictional in the calculator note. |

## 12. Image list and prompts (Higgsfield, nano_banana_pro, 2k)

1. `hero` (16:9): early years classroom, morning light, children seen from behind and side painting and building, teacher kneeling in a modest cardigan, sky blue chairs, sunflower cushions. Prompt: "Documentary photograph of a bright early years classroom in an international school in Abu Dhabi, morning light from tall windows with pale cream walls, low birch wood tables and sky blue chairs, four children aged five seen from behind and from the side absorbed in painting and building with wooden blocks, a female teacher in a modest long-sleeved cardigan kneeling beside them, faces turned away or out of focus, sunflower yellow cushions and potted plants, real textures of paper and paint, full-frame camera with 35mm lens at f/2.8, natural colour, calm and warm, no text, no posters with writing, no logos"
2. `early` (4:5): a child's hands planting a sunflower in the shaded early years garden. Prompt: "Close documentary photograph of a small child's hands pressing a sunflower into damp sand in a shaded outdoor play garden of a school, wooden planters, pale sand, soft afternoon light filtered through a fabric shade sail, a second child's arm with a small watering can at the edge of frame, no faces visible, shallow depth of field, full-frame camera 50mm lens, true to life colours, no text, no logos"
3. `science` (3:2): secondary students in a lab, one in a hijab, side view. Prompt: "Documentary photograph of a secondary school science lab in Abu Dhabi, three teenage students aged fifteen in plain navy school uniforms, one girl wearing a white hijab, working on a simple experiment with glass beakers and a burette, seen from the side and slightly behind, faces in soft profile and not close-up, clean white benches, daylight from large windows, real glass reflections, full-frame camera 35mm lens, natural colour, no text, no labels, no logos, no posters"
4. `campus` (3:2): courtyard with a ghaf tree, colonnades and shade sails. Prompt: "Architectural photograph of a modern school courtyard in Abu Dhabi in late afternoon, warm sand-coloured low buildings with deep shaded colonnades, a large ghaf tree in the centre over a circular bench, white fabric shade sails, a few children in the distance walking with backpacks, long soft shadows, clear pale blue sky, real stone and render textures, full-frame camera 35mm lens, true to life, no text, no signage, no logos"
5. `library` (4:5): two sixth formers reading by a window, from behind. Prompt: "Documentary photograph of two sixth form students aged seventeen studying in a quiet school library with tall oak shelves and a reading window, one young man in a white shirt and one young woman in a navy abaya-style long cardigan and headscarf, both seen from behind and the side reading books and taking notes, faces not visible, warm natural daylight, soft dust in the light, full-frame camera 50mm lens, natural colour, no readable text on book spines, no logos"
6. `arrival` (3:2): morning arrival along a shaded walkway, uniforms, plain minibus out of focus. Prompt: "Documentary photograph of a school morning arrival at an Abu Dhabi international school, a line of young children aged six to nine in plain sky blue polo shirts and navy shorts or pinafores with backpacks walking away from the camera along a shaded walkway toward a cream building, one parent holding a child's hand, a plain white minibus with no lettering parked softly out of focus, early morning golden light, long shadows, full-frame camera 35mm lens, true to life, no text, no number plates visible, no logos"

### Review and processing (27 Oct 2026)

- `hero`, `campus`: kept as generated.
- `science`: kept; 300 px trimmed from the left edge to remove an odd window reflection (`--crop 300,0,2228,1696`).
- `early`: kept; cropped (`--crop 130,254,1640,2050`) to take out slivers of two children's heads at the top corners, so no faces show.
- `library`: kept as generated (faces in soft profile, shelf labels unreadable).
- `arrival`: first version rejected because the backpacks carried a recognisable cartoon character print (a real brand mark). Regenerated once with: "Documentary photograph of a school morning arrival at an Abu Dhabi international school, a line of young children aged six to nine in plain sky blue polo shirts and navy shorts or pinafores walking away from the camera along a shaded paved walkway toward a cream building, every child carrying a plain solid-colour backpack in navy, grey or mustard with no prints, no characters and no patterns, one mother in a modest abaya holding a child's hand, a plain white minibus with no lettering parked far away and softly out of focus with its front plate hidden, early morning golden light, long shadows, trees and shade sails, full-frame camera 35mm lens, true to life, no text, no logos, no cartoon characters". Four tiny backpack labels with garbled letters were softened with a local blur before conversion.
- Credits: 7 nano_banana_pro jobs at 2 credits each, 14 in total.

Uses: hero (hero, AVIF + WebP, preloaded); early (curriculum Early Years panel); science (curriculum Secondary panel, campus grid); campus (campus section lead); library (Sixth Form panel, campus grid); arrival (transport and uniforms).

### Build notes (27 Oct 2026)

- Homepage built in `public/demos/school-website-abu-dhabi/` (index.html, styles.css, main.js).
- Calendar dates adjusted to real weekdays: 12 December 2026 is a Saturday, so "End of term one" moved to Friday 11 December (school closes 11:30) and the winter concert to Thursday 10 December. Open mornings on 21 November and 16 January are Saturdays and are labelled as such.
- The fee calculator takes up to four children, each with their own year group, applies the sibling discount in the order listed, and multiplies the bus zone fee per child.

### Creative review (c11 QA, 27 Oct 2026)

Fixes after a fresh review capture (c1) and two more rounds (c2, c3):

- Copy: the hero said applications were "open now" while the timeline said they open on 1 November; the admissions intro said "about six weeks from tour to offer" against a November to March timeline; "a school nurse on each site day" was garbled; the calendar heading said "this term" over events running to March; the fact strip read "Fees from, for FS1". All rewritten.
- Calendar: UAE National Day celebrations moved from Wednesday 2 December (the public holiday, school closed) to Thursday 26 November.
- Photos: four new nano_banana_pro images (2 credits each, plus one rejected, 10 credits in all). `garden` (early years planter under a shade sail, date palm, bougainvillea) replaces `early`, which looked like a wet European garden with a sunflower head pressed into mud. `study` (sixth form study centre with a carved timber screen) replaces `library`, an English library with a radiator. `classroom` (over-the-shoulder Year 3 pupils with a river map; 30 px film border cropped) gives Primary its own photo instead of reusing the arrival photo. `pool` and `studio` (art studio; cropped at 2220 px to remove a student painting of a real Dubai landmark) replace the repeated science and library photos in the campus grid. A first primary classroom render was rejected because the model blurred the children's faces.
- Layout: desktop hero crop keeps the teacher and the block builders whole (no half child at the arch edge); the principal column gained a "What this page answers" index of jump links (desktop only); the curriculum head has an intro on the right; mobile tabs are a 2 by 2 grid with ages; wellbeing tiles are compact on phones; inspection slot sits in the fees and campus rhythm without its own padding; quieter "Add to calendar" buttons; Al Reef moved to the right side of the stylised map.
- Mobile height trimmed so the full page fits under the capture limit.
