# Concept c04: Ilanchira College of Arts and Science, Kochi

Write-up slug: `college-website-kochi`. Demo: `public/demos/college-website-kochi/` (live at `/projects/college-website-kochi/live`).
Industry: arts and science college. Market: Kochi, Kerala, India. Languages: English with Malayalam touches.

Concept build by Marketlube. Ilanchira College is a fictional brand: its people, prices and details are made up for this demo.

## 1. Brand

- **Name:** Ilanchira College of Arts and Science (short form: Ilanchira College). Malayalam: ഇലഞ്ചിറ.
- **Meaning:** *ilanji* (the elanji tree, Mimusops elengi, whose small fragrant flowers carpet Kerala courtyards after rain) and *chira* (a pond or temple tank). The story: a college that grew up around an old pond with an ilanji tree on its laterite steps. The pond is the campus's centre, and the brand's quiet symbol.
- **Arabic name:** not applicable (Kerala concept, not Gulf).
- **Tagline:** "Rooted in Kochi. Reading the world."
- **Fictional facts used on the site:** founded 1968; campus at Thrikkakara, Kochi; 12 undergraduate and 6 postgraduate programmes; about 2,400 students; 31 acres; library of 64,000 volumes. All invented for the demo.

### Name search (27 Oct 2026)

| Candidate | Searches | Result |
| --- | --- | --- |
| Thaliyola | "Thaliyola" college | Rejected: near-identical to Thalayolaparambu, the town of a real aided college in Kottayam district (Devaswom Board College). |
| Edavappathy | "Edavappathy" college; "Edavappathy" Kochi institute/academy/school; edavappathy.com / .in | No business or school found, but it is the title of a 2016 Malayalam feature film and sits close to Edappally, a Kochi locality with many institutes. Rejected for confusion. |
| Njattuvela | "Njattuvela" college Kerala; "Njattuvela" | Clear, but hard for parents and students to say and spell. Kept as a fallback only. |
| **Ilanchira** | "Ilanchira"; "Ilanchira" Kochi; "Ilanchira" Kerala; "Ilanchira College" OR Academy OR school; ilanchira.com / .in / .ac.in; "Ilanchira" with UAE, Dubai, Qatar, Saudi, Oman, Kuwait, Bahrain | **Chosen.** No college, school, academy, business or domain found. The only near match is Ilanchirai, a village post office in Kanyakumari district, Tamil Nadu (a place name, not an organisation). Nalanchira (a Thiruvananthapuram suburb) and Illichira (an Alappuzha locality) are different words. No GCC hits. |

## 2. Audience

1. **Plus Two students in Ernakulam and the districts around it** (17 to 18), choosing a degree on a phone, often late at night, often in Malayalam-English mix. They want: which programme, what it leads to, the dates, and whether the campus feels alive.
2. **Parents**, including Gulf-based Malayali parents deciding from Dubai, Doha or Muscat. They want: the full fee with nothing hidden, safety and hostel, scholarships, how the college helps with jobs, and one phone number.
3. **PG applicants** returning after a degree or a few years of work.
4. **Alumni** looking for reunions, mentoring and transcripts.

## 3. Positioning

A serious, unhurried arts and science college in Kochi that publishes everything a family needs to decide: every programme, every date and every rupee. Not a brochure of claims; a prospectus you can read on your phone. Its edge is plain disclosure, small classes and a campus that is genuinely green, in a city where most applicants compare college sites that bury fees in PDFs.

## 4. Voice

Warm, plain and exact, like a good head of department talking to a parent across a desk. Short sentences. Dates and figures written out in full. British spelling. Malayalam appears as small, sincere touches (section kickers, the welcome, the name), never as decoration on every line. No superlatives ("best", "top", "leading", "No. 1", "world-class"), no em dashes, no hype words.

## 5. Palette

| Token | Hex | Role |
| --- | --- | --- |
| `--green-900` | `#0B2620` | Deepest green: footer, CTA band, mobile menu |
| `--green-800` | `#12352B` | Primary brand green: header text, headings on cream, solid section blocks |
| `--green-600` | `#2F5D4C` | Secondary green: rules, hover states, map land |
| `--cream` | `#F4EEDF` | Page background |
| `--paper` | `#FBF8F0` | Raised panels, table rows, cards on cream |
| `--ink` | `#1B1F1C` | Body text |
| `--brass` | `#B08A3E` | Decorative brass: rules, numerals on green, mark details (not for small text on cream) |
| `--brass-ink` | `#7A5C22` | Brass for text on cream (AA at body size) |
| `--brass-lt` | `#C9A257` | Lighter brass for small text on green-800 (5.6:1); plain brass there is only 4.2:1 |
| `--laterite` | `#A4472D` | Laterite red: deadlines, "closing soon" status, notice dates |
| `--water` | `#C9D6CC` | Pale monsoon green-grey: map water, table stripes |

Contrast: ink on cream about 15:1; green-800 on cream about 11:1; cream on green-900 about 14:1; brass-ink on cream about 5:1; laterite on cream about 5:1; brass (#B08A3E) on green-900 about 5:1, so brass numerals and kickers are allowed on dark green.

## 6. Typography

- **Display:** Fraunces (Google Fonts), variable `opsz` 9 to 144, weights 400 and 600, plus italic 400. Used for the wordmark, h1, section heads, the programme index numerals and pull lines. Soft, slightly old-press serif that suits a 1968 college without looking antique.
- **Text:** Hanken Grotesk, weights 400, 500 and 600. Body, nav, tables, forms.
- **Malayalam touches:** Noto Serif Malayalam 500, loaded with a `text=` subset of only the characters used (a few kilobytes).
- Scale: `clamp()` from 16 px body to an h1 of `clamp(2.6rem, 7vw + 1rem, 6.4rem)`, tight leading on display (1.0 to 1.05), 1.6 on body.

## 7. Logo

`public/demos/college-website-kochi/mark.svg`: a green rounded square with a cream Kerala hipped tiled roof over a three-arch verandah, and two short horizontal bars beneath it (the pond reflecting the building). Two colours, no text. Works as the favicon. The wordmark beside it in HTML: "Ilanchira" in Fraunces 600, with "College of Arts and Science, Kochi" in Hanken Grotesk 500 small caps underneath.

## 8. Homepage, section by section

### Header and navigation
- Sticky under the concept bar (`top: var(--mlc-h)`), cream with a thin green rule; becomes solid on scroll.
- Left: inline mark plus wordmark. Nav: Programmes, Admissions, Fees, Campus, Notices, Contact. Right: a solid green button "Apply for 2027".
- Mobile: a "Menu" button (aria-expanded, Esc closes, focus moves into the panel) opens a full-height green panel with large Fraunces links and the phone and email at the bottom.

### Hero
- Kicker: "സ്വാഗതം. Arts and Science, Thrikkakara, Kochi. Since 1968."
- **H1:** "Read slowly. Think clearly. Leave ready."
- Body: "Ilanchira College teaches 12 undergraduate and 6 postgraduate programmes on a 31-acre campus in Thrikkakara, built around an old pond and an ilanji tree. Classes are small, teachers know your name, and every fee is printed on this page."
- Buttons: "Find your programme" (to the index) and "Admissions timeline" (outline).
- Picture: the monsoon verandah photograph, full bleed on mobile, a large right-hand block on desktop with a cream caption strip: "The east verandah, first week of the monsoon."
- Fact strip in solid green underneath: "18 programmes", "1 teacher for every 18 students", "64,000 books and journals", "Applications for 2027 open 12 May". (All fictional.)

### Notices and events (അറിയിപ്പുകൾ)
- **Headline:** "Coming up on campus" (the board runs six weeks ahead, so "this week" was wrong)
- A dated notice board with filter chips (All, Admissions, Exams, Events, Scholarships). Example notices:
  - 28 Oct 2026, Exams: "Internal assessment timetable for odd semesters published. See your department board or the student portal."
  - 1 Nov 2026, Events: "Kerala Piravi: a morning of Malayalam poetry readings by students at the pond steps, 9.30 am."
  - 6 Nov 2026, Scholarships: "Applications for the Ilanchira Merit and Need Fee Waiver close on 20 November."
  - 14 Nov 2026, Events: "Open seminar: Kochi's water, its canals and its future. Department of Economics with the Nature Club."
  - 22 Nov 2026, Admissions: "PG enquiry evening for working graduates, 5.30 pm, Seminar Hall."
  - 4 Dec 2026, Events: "Ilanchira Arts Week opens. Theatre, music and the film society's short film night."
- Each notice: date in laterite, category label, title, one line. "All notices" link.

### Programme index
- **Headline:** "Every programme, on one page"
- Intro: "Twelve undergraduate and six postgraduate programmes across arts, science and commerce. Undergraduate programmes run four years with an honours option, or exit with a degree after three."
- Controls: segmented toggle (All, Undergraduate, Postgraduate), stream chips (Arts, Science, Commerce), a search box. Count updates live ("Showing 18 programmes").
- An editorial table: number (Fraunces numerals), programme, stream, duration, seats, annual fee. Each row expands (button with aria-expanded) to show "What you study", "Where it leads" and a link to fees.
- UG: BA English Language and Literature; BA Malayalam; BA Economics; BA History; BA Psychology; BA Mass Communication and Journalism; BSc Mathematics; BSc Physics; BSc Chemistry; BSc Botany; BCom Finance and Taxation; BCA (Computer Applications).
- PG: MA English; MA Economics; MSc Physics; MSc Chemistry; MSc Computer Science; MCom.

### Admissions 2027 (പ്രവേശനം)
- **Headline:** "Admissions for 2027, date by date"
- Dated timeline, with each step's status computed from today's date (Upcoming, Open now, Closed):
  1. 2 May 2027: Prospectus 2027 published here and at the college office.
  2. 12 May 2027: Online applications open for undergraduate programmes.
  3. 10 June 2027: Undergraduate applications close at 5 pm.
  4. 18 June 2027: First rank list published; second list on 25 June.
  5. 21 to 26 June 2027: Postgraduate entrance test and interviews.
  6. 1 July 2027: Classes begin with a three-day orientation for new students and parents.
- Beside it: "Who can apply" (pass in Plus Two or an equivalent board for UG; a relevant degree for PG; reserved seats as per government norms) and an interactive "Documents to keep ready" checklist (mark sheet, transfer certificate, community certificate where applicable, income certificate for fee waivers, two photographs, Aadhaar or another ID). The checklist ticks are stored only in the browser.
- Note: "Applications are free to submit. We never ask for a donation or capitation fee."

### Fee disclosure
- **Headline:** "What it costs, in full"
- Toggle: "Per year" or "Whole course". Table of tuition plus fixed charges for every programme, in rupees (fictional): BA programmes ₹38,000 a year; BA Psychology and Mass Communication ₹46,000; BSc Mathematics ₹40,000; BSc Physics, Chemistry, Botany ₹46,000; BCom ₹42,000; BCA ₹62,000; MA ₹44,000; MSc Physics and Chemistry ₹58,000; MSc Computer Science ₹68,000; MCom ₹48,000.
- Other charges, listed: admission fee ₹2,500 (once); caution deposit ₹5,000 (refunded when you leave); university and exam fees "charged at the rate the university sets, passed on without a margin"; hostel ₹7,500 a month with meals; college bus from ₹1,400 a month by route.
- Footnote: "No capitation fee. No donation. No charge for applying. If a fee is not on this page, we do not charge it."

### Scholarships and fee help
- **Headline:** "Help with fees, explained plainly"
- Four solid colour blocks: "Merit fee waiver" (up to 50% tuition for the five highest Plus Two scores in each programme's intake), "Need-based fee waiver" (up to full tuition for families with a household income under ₹2.5 lakh a year), "First in the family" (₹10,000 a year for first-generation graduates), "Arts and sports" (for students who represent the college).
- Line: "Students also qualify for government scholarships for their community, income or course. Our scholarship desk in the main office helps you find and file them, free."

### Library and labs (ഗ്രന്ഥശാല)
- **Headline:** "A library that stays open till 8"
- Library photograph, copy: "64,000 books and journals, a Malayalam collection going back to the 1940s, a quiet reading room under tall shuttered windows, and a digital room with 40 terminals. Open 8 am to 8 pm on working days, 9 am to 1 pm on Saturdays."
- Labs list as an editorial index: Physics, Chemistry, Botany with a herbarium and the campus plant survey, Computer labs (120 systems), a Language lab, a Psychology observation room, a Media studio for Mass Communication.
- Lab photograph.

### Campus life
- **Headline:** "Thirty-one acres, and most of them green"
- The pond photograph, large. Copy: "The chira at the centre of campus is where most friendships start. Around it: a 400-metre track, courts for basketball and badminton, two hostels, a canteen that serves kappa on Wednesdays, and a lot of shade."
- Clubs as a list: Film Society, Debate and Quiz, Nature Club, Theatre, Music, Malayalam Literary Society, Coding Club, social service unit.
- "Safe and supported" strip: women's hostel with resident warden, a counsellor on campus every day, a grievance cell, CCTV at gates only, anti-ragging committee.

### Careers support
- **Headline:** "We help you get ready, then help you get in the room"
- Mentoring photograph. Described as support, no figures: a careers cell open every day; CV and LinkedIn clinics from second year; mock interviews with alumni; internships with Kochi employers in finance, media, IT and research, arranged in the fourth semester; a campus recruitment week each February; help with higher study applications in India and abroad.
- No placement percentages, salaries or company names.

### Alumni
- **Headline:** "Once Ilanchira, always welcome back"
- Copy: "Fifty-eight batches have left these verandahs. Many come back: to mentor final-year students, to speak at seminars, to sit by the pond on reunion day." Blocks: Reunion day (second Saturday of January), Mentor a student (register interest), Transcripts and certificates (how to request), Update your details.
- No named alumni, no quotes, no employer logos.

### Affiliation and approvals (design slot)
- A bordered neutral slot titled "Affiliation and approvals" with three empty labelled lines: "University affiliation", "Government approval", "Accreditation", each reading "Listed here on a live site". Small note: "On a real college site this panel links to the official documents."

### CTA band
- Solid green-900 block. **Headline:** "Applications for 2027 open on 12 May." Sub: a live line "That is N days from today." Buttons: "Ask the admissions office" (to contact) and "Download the 2026 prospectus" (blocked by the kit, toast).

### Visit and contact
- **Headline:** "Come and see the campus"
- Stylised SVG map: the backwater and Kochi's coast in pale water green, a few road lines, a brass pin labelled "Ilanchira College, Thrikkakara". No embedded map.
- Details: Thrikkakara, Kochi, Kerala. Phone +91 00000 00000. Email admissions@ilanchira.example and office@ilanchira.example. Office hours 9 am to 4.30 pm, Monday to Saturday (second Saturdays closed).
- Enquiry form: name, phone, "I am a" (student, parent, PG applicant, alumni), programme of interest, message. No action; the kit intercepts.

### Footer
- Green-900. Mark and wordmark, tagline, three link columns (Study, Campus, Office), Malayalam line "ഇലഞ്ചിറ കോളേജ്, കൊച്ചി".
- Honesty line: "Concept build by Marketlube. Ilanchira College is a fictional brand: its people, prices and details are made up for this demo." linking to `/projects/college-website-kochi` (target="_top").

## 9. Features and interactions

- Programme index: filter by level and stream, live search, count, expandable rows (keyboard and screen-reader friendly, `aria-expanded`, `aria-controls`), empty state.
- Fee table toggle per year / whole course (radio group), values recalculated by duration.
- Admissions timeline with live status from today's date, and a days-to-open counter in the CTA band.
- Documents checklist with progress ("3 of 6 ready"), saved in localStorage inside try/catch.
- Notices filter chips (`aria-pressed`).
- Mobile menu with focus handling and Esc.
- Motion (GSAP 3.15 + ScrollTrigger + SplitText, Lenis 1.3.26), only under `prefers-reduced-motion: no-preference`: hero h1 line reveal with masked lines, image block slow scale-in, section heads and rows fade-up once, a slight parallax on the pond picture. Reduced motion: everything visible, Lenis off.

## 10. Trust items and how they are handled honestly

| What a real college site shows | What this concept shows |
| --- | --- |
| University affiliation, government approval | Neutral slot "Affiliation and approvals: listed here on a live site". No real university or body named. |
| NAAC grade, NIRF rank | Not shown. No accreditation grade or ranking anywhere. |
| Placement figures, recruiter logos | Careers support described as a process, no figures, no company names or logos. |
| Toppers and rank holders | Not shown. |
| Student and parent testimonials | Not shown. Campus life uses descriptions and photographs only. |
| Alumni names and employers | Not shown. Alumni section is about the association's activities. |
| Address and phone | Area and city only (Thrikkakara, Kochi). Phone +91 00000 00000, emails at ilanchira.example. Kit blocks tel and mailto. |
| Prospectus download, application form | Buttons and forms exist for the design; the kit blocks them with a toast. |
| Government scholarships | Described generically ("government scholarships for community, income or course"), no scheme names. |

## 11. Images

All generated with Higgsfield (nano_banana_pro, 2k), photographic, 35 or 50 mm full-frame look, no text or logos. Converted with `scripts/agent-tools/demo-images.mjs` into `public/demos/college-website-kochi/img/`.

1. **hero** (16:9, AVIF + WebP): monsoon verandah of a whitewashed, laterite-based, tile-roofed college building, rain on a red laterite path, students with an umbrella walking the verandah. Prompt: "Documentary photograph of an old Kerala college building during the southwest monsoon in Kochi: a two-storey whitewashed building with red laterite stone base, sloping terracotta tiled roof, long open verandah corridor with wooden pillars. Steady rain falls, the red laterite path in front is wet and reflective, a large rain tree and coconut palms frame the left side. Four college students walk along the verandah, two young women in cotton churidar with dupattas and one young man in a plain shirt, one carrying a black umbrella and books. Soft overcast natural light, muted deep greens, cream walls, warm wood. Shot on a full-frame camera with a 35 mm lens at eye level, realistic textures, slight rain haze, true to life colour, no text, no signage, no logos, no glow."
2. **library** (3:2): reading room with teak shelves and shuttered windows open to rain, two students reading and writing. Prompt: "Documentary photograph inside an old college library reading room in Kerala during monsoon: tall teak bookshelves full of worn books with plain spines, tall wooden-shuttered windows open to rain and green trees outside, a long teak reading table. A young Malayali woman in a simple cotton churidar reads a thick book, a young man beside her takes notes in a notebook. Soft grey daylight from the windows, warm wood tones, ceiling fan, quiet mood. Full-frame camera, 50 mm lens, shallow depth of field, real textures, true to life colour, no readable text on spines or pages, no signage, no logos, no glow."
3. **lab** (4:3): Prompt: "Documentary photograph in an undergraduate chemistry laboratory of a Kerala arts and science college: long black-topped lab benches, glass burettes on stands, conical flasks, wooden cabinets, tall windows with green trees and soft monsoon daylight. A Malayali woman lecturer in her forties wearing a plain cotton saree and a white lab coat guides two students in white lab coats over everyday clothes as one carefully performs a titration. Natural window light, true to life colour, real textures, slight grain. Full-frame camera, 35 mm lens, eye level, candid moment. Hands natural and correctly formed. No text, no labels with writing, no signage, no logos, no glow."
4. **pond** (4:5): Prompt: "Documentary photograph of a traditional Kerala temple-style pond on a college campus in Kochi just after monsoon rain: wide red laterite stone steps leading down to dark green still water, a large old elanji tree leaning over the steps, small cream flowers fallen on the wet stone, thick tropical greenery and coconut palms behind. Three college students sit on the steps talking, a young woman in a cotton churidar, a young woman in a plain kurta with a shawl, a young man in a checked shirt, bags and books beside them. Overcast soft light, deep greens, wet stone texture, a faint reflection on the water. Full-frame camera, 35 mm lens, true to life colour, no text, no signage, no logos, no glow."
5. **careers** (3:2): Prompt: "Documentary photograph of a mock job interview practice session in a simple, bright college careers room in Kochi, Kerala: a final-year Malayali woman student in a plain formal kurta sits upright across a wooden table, mid-answer, holding a single printed CV page turned away from the camera. Facing her, a male faculty member in his fifties in a half-sleeve cotton shirt and a woman in her thirties in a simple blouse and trousers listen and take notes. A tall window with green trees, potted plant, plain painted wall, steel almirah. Soft natural daylight, true to life colour, real textures, slight grain. Full-frame camera, 50 mm lens, over-the-shoulder candid angle, natural hands. No readable text, no screens, no signage, no logos, no glow."
6. **seminar** (3:2): Prompt: "Documentary photograph of a small postgraduate seminar class in an old Kerala college classroom: twelve students around a long wooden table, a male Malayali professor in his sixties with grey hair wearing a plain cream kurta, gesturing as he talks, students listening and writing in notebooks, two young women in churidar, a young man in a plain shirt leaning forward. High ceiling with two ceiling fans, tall green wooden windows open to monsoon greenery, whitewashed walls, no blackboard visible. Soft natural light, true to life colour, real textures. Full-frame camera, 35 mm lens, eye level from the end of the table. No readable text, no signage, no logos, no glow."

### Image review log

- First library render rejected: gibberish lettering on a large shelf signboard and several shelf labels. Regenerated once (the only retry) with "plain teak bookshelves with no labels". The second render still had two small sign plates with pseudo-lettering; their lettering was blanked locally (plates left as plain dark plates), no new credits spent.
- Pond render had a thin white frame baked into the edges; trimmed (30 px sides, 24 px top and bottom).
- Hero, lab, careers and seminar kept as generated.
- Credits: 7 nano_banana_pro jobs at 2 credits = 14 credits for this concept. (The shared account read 456.95 before and 298.95 after, because other concept builds ran on the same account at the same time.)

### Converted files (`public/demos/college-website-kochi/img/`)

| Name | Source size | Ratio | Widths | Use |
| --- | --- | --- | --- | --- |
| hero | 2752 x 1536 | 1.79 | 640, 1024, 1600, 2400 (WebP + AVIF) | Hero, fetchpriority high, preloaded |
| library | 2528 x 1696 | 1.49 | 640, 1024, 1600, 2400 | Library and labs |
| lab | 2400 x 1792 | 1.34 | 640, 1024, 1600, 2400 | Library and labs (labs) |
| pond | 1796 x 2256 | 0.80 | 640, 960, 1280 (quality 66, re-encoded in review: the 1600 file was 623 KB) | Campus life |
| careers | 2528 x 1696 | 1.49 | 640, 1024, 1600, 2400 | Careers support |
| seminar | 2528 x 1696 | 1.49 | 640, 1024, 1600, 2400 | Programme index header or alumni |

## 12. Build log (27 Oct 2026)

- Homepage built: `public/demos/college-website-kochi/index.html`, `styles.css`, `main.js` (about 112 KB of our own code). Every section in part 8, in order, with the kit bar, noindex and the footer honesty line.
- Interactions: programme finder (level radio group, stream chips with `aria-pressed`, live search, live count, empty state, expandable rows with `aria-expanded`/`aria-controls`); notices filter chips; fee view per year or whole course (rupees in Indian grouping); admissions timeline status worked out from today's date, with the next step highlighted; days-to-12-May counter; documents checklist saved in localStorage (try/catch); mobile menu with Esc, a focus trap and focus return; the prospectus button shows the kit note.
- Motion (GSAP 3.15, ScrollTrigger, SplitText, Lenis 1.3.26, only with no-preference): masked line reveal on the h1, hero picture settles, fade-up reveals once, curtain (clip-path) reveals on photographs, slow parallax on the pond, a brass timeline line that draws as you scroll. Reduced motion: nothing hidden, Lenis off.
- Mobile programme rows show stream, length and fee; seats move into the expanded panel there.
- QA: b1 (timeline overflow at 360 and 390 from an x tween, cramped mobile programme rows, tall mobile scholarship blocks, map label clipped), b2 plus a temporary bottom-only capture (footer email broke mid-word on mobile), b3 clean: no overflow from 360 to 1440, no console errors, no failed or foreign requests, nothing left hidden, LCP is the hero image.

## 13. Review (c04 creative and QA review, 27 Oct 2026)

Fresh capture c1, fixes, then c2 plus a temporary bottom-only page (c2-bottom, deleted straight after) to check alumni through the footer on mobile, then c3.

- Contrast: brass on green-800 measured 4.17:1, used for the admissions kicker, timeline numerals and dates. Those now use `--brass-lt` (#C9A257, 5.6:1).
- Motion: photo reveals animated clip-path. They are now a water-coloured curtain (a pseudo-element) that scales away with a transform, plus the image settle, so only transform and opacity move.
- Desktop hero: the photograph stopped 12 px short of the viewport edge between 1416 and 1500 px wide. A `--bleed` variable now takes it to the edge at every width from 960 px, and the caption strip follows.
- Mobile hero: the kicker drops "Arts and Science" under 520 px, the h1 breaks one sentence per line, and both buttons run full width.
- Notices: headline corrected to "Coming up on campus". On phones the board is a swipe row of notice cards (scroll snap, focusable, with a hint that hides when one card is left); on wider screens it stays the two-column board.
- Scholarships on phones: number beside the title instead of above it. Section padding, programme rows and list rows tightened on phones. Mobile page height went from 20,126 px to about 18,600 px.
- Careers photo: the 4:5 desktop crop cut off the student being interviewed. It is now square on desktop and positioned on her.
- Footer: the rule above the honesty line spanned only the text width; it now spans the full column.
- Pond image re-encoded (largest file 327 KB, was 623 KB). Map labels enlarged and the sea label moved to open water. Filter chips are 44 px tall. CTA buttons full width on phones.
