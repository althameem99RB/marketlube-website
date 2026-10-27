# Concept c06: Padavu Entrance Academy, Calicut

Concept build by Marketlube. Padavu Entrance Academy is a fictional brand: its people, prices and details are made up for this demo.

- Slug: `coaching-academy-website-calicut`
- Demo folder: `public/demos/coaching-academy-website-calicut/`
- Live URL (when built): `/projects/coaching-academy-website-calicut/live`
- Industry and market: entrance coaching (NEET, JEE Main, KEAM) in Kozhikode (Calicut), Kerala, India
- Languages: English first, with Malayalam section headings, the tagline and small touches in Malayalam

## 1. Brand

**Name:** Padavu Entrance Academy (short form: Padavu)
**Malayalam:** പടവ് എൻട്രൻസ് അക്കാദമി
**Meaning:** a *padavu* (പടവ്) is one of the laterite steps that lead down into a Kerala temple pond or *kulam*. You go down them one at a time, every day, and they are worn smooth by repetition. That is the whole idea of the academy: steady daily steps, not miracle crash courses.
**Arabic name:** not needed (Kerala concept, not Gulf).

### Name search (27 Oct 2026, WebSearch)

| Candidate | Searches run | Finding | Verdict |
|---|---|---|---|
| **Padavu Academy** | `"Padavu Academy"`; `"Padavu"`; `Padavu Kozhikode Calicut`; `Padavu entrance coaching NEET JEE`; `"Padavu" academy UAE OR Dubai OR Qatar OR Kerala`; `padavuacademy.in OR padavu.in OR padavuacademy.com` | No business, school, academy or coaching centre named Padavu in Kerala, India or the GCC. Results were only the dictionary word (Kannada/Malayalam), the village Kuppepadavu in Karnataka, the unrelated 2022 film *Padavettu*, and Padua Academy (Delaware, USA, different name). No live site on the likely domains. | **Chosen** |
| Theli Academy (തെളി, "clear") | `"Theli Academy" Kerala`; `Theli entrance coaching Calicut` | Nothing found under the name; Calicut results were other coaching centres. Clear, but harder to pronounce for English readers and less visual. | Cleared, not chosen |
| Chuvadu Academy (ചുവട്, "a step, footing") | `"Chuvadu Academy"`; `Chuvadu Kozhikode coaching OR institute OR school` | Nothing found under the name. Close in meaning to Padavu but reads as a dance term to many Malayalis. | Cleared, not chosen |
| Nerppadi | `"Nerppadi" academy entrance coaching` | Nothing found; dropped as awkward to say. | Dropped |

Sources: en.wikipedia.org/wiki/Padua_Academy, de.wisdomlib.org/definition/padavu, en.wikipedia.org/wiki/Kuppepadavu, theweek.in Padavettu review, careers360.com Calicut coaching threads.

## 2. Tagline

- English: **One step, every day.**
- Malayalam: **ഓരോ ദിവസവും ഒരു പടവ്** ("every day, one step")

## 3. Audience

1. **Students of 16 and over** in Kozhikode, Malappuram, Wayanad and Kannur who are in Plus One or Plus Two (Kerala state syllabus or CBSE) and want a medical or engineering seat.
2. **Repeaters** who sat NEET or KEAM once, missed the cut-off they needed and want one focused year.
3. **Parents**, many working in the Gulf, who decide on fees and hostel from a phone and want plain facts: timings, fees, refund rules, who teaches, where their child will stay.

## 4. Positioning

The steady academy. Padavu is a mid-sized Calicut academy (batches of at most 40) that sells a routine, not a rank. Every claim on the site is something a parent can check: the timetable, the test calendar, the fee table with its refund rule, the teacher who takes each subject, and a once-a-year results report that counts every enrolled student, not just the toppers. It follows India's 2024 guidelines for coaching centres in spirit and in letter: no rank promises, students 16 and over, at most five hours of class a day, a weekly holiday, and pro-rata refunds.

What it is not: a poster wall of toppers' faces and "AIR 1" claims. The site deliberately has none.

## 5. Voice

Calm, direct and warm, like a good senior teacher talking to a parent at the gate. Short sentences. Numbers instead of adjectives ("Tests every Saturday at 9:00" rather than "rigorous testing"). Malayalam for headings and friendly asides, English for the detail. Never: "best", "top", "leading", "No. 1", "guaranteed", "selection", "ranker", em dashes.

## 6. Palette

| Hex | Role |
|---|---|
| `#F2A71B` | Marigold: primary colour blocks, the mark, highlight bars in the timetable, CTA button fill (ink text on it) |
| `#15171D` | Ink: text, dark sections, header, button text on marigold |
| `#FAF7F0` | Paper white: page background |
| `#EFE8D8` | Paper shade: alternate section background, timetable empty cells |
| `#8E3A1C` | Laterite: secondary accent for small labels, Malayalam kickers on paper, the "refund" highlight (7.4:1 on paper) |
| `#5A5D66` | Graphite: secondary text on paper (6.3:1) |
| `#D9D1BF` | Rule: hairlines, grid lines, table borders |

Contrast rules: marigold is never used for text on paper (too light). On marigold blocks, text is ink. On ink blocks, text is paper or marigold.

## 7. Fonts (Google Fonts, `display=swap`, preconnect)

- **Archivo** (variable, `wdth` 62..125, `wght` 400..800): display at wide 112 to 125 width and 800 weight for the big headlines; condensed 75 width, 600 weight for timetable cells, times and numerals (tabular figures); normal width 400/500/600 for body.
- **Anek Malayalam** (`wght` 400..700): Malayalam headings, the tagline and Malayalam touches.

Two families only. No Arabic face (not a Gulf concept).

## 8. Homepage, section by section

Kit first in `<head>`: `<html lang="en" data-concept="coaching-academy-website-calicut" data-concept-brand="Padavu Entrance Academy">`, `/demos/_kit/concept.css`, `/demos/_kit/concept.js`, `<meta name="robots" content="noindex, nofollow">`. Sticky header sits at `top: var(--mlc-h)`.

### 8.0 Header and nav
- Left: inline mark (stepped marigold shape on ink) + wordmark "Padavu" in Archivo 800 wide, with a small second line "Entrance Academy · Kozhikode" (the middle dot is fine, no dashes).
- Nav (desktop): Courses, Batches, Tests, Faculty, Results, Fees, Hostel, FAQ.
- Right: button "Book a free demo class" (marigold, ink text) that scrolls to the booking form.
- Mobile: a "Menu" button with `aria-expanded`, opens a full-height ink panel with the same links in large type plus the Malayalam label under each (കോഴ്സുകൾ, ബാച്ചുകൾ...). Esc and link clicks close it, focus returns to the button.

### 8.1 Hero
- Layout: split. Left on paper: Malayalam kicker in laterite, h1, sub, two buttons, a small "next batch" strip that looks like a timetable row. Right: the classroom photograph in a tall block with a marigold step shape cut into its lower-left corner (pure CSS blocks, echoing the mark).
- Kicker: **ഓരോ ദിവസവും ഒരു പടവ്** · One step, every day
- h1: **NEET, JEE and KEAM coaching in Calicut, built on a steady daily routine.**
- Sub: "Small batches of 40, a test every Saturday, and teachers who know your child's name. Two-year, one-year and repeater courses for students of 16 and over."
- Buttons: "Book a free demo class" (primary), "See batches and timings" (secondary, text with underline).
- Strip (three cells): "Next batch: 2 June 2027 · Plus One integrated" | "Free demo class: every Saturday, 10:30" | "Mavoor Road area, Kozhikode".

### 8.2 Courses: കോഴ്സുകൾ
- h2: **Choose the exam, then the length of the climb.**
- Copy outline: a keyboard-usable tab list (NEET UG, JEE Main, KEAM). Each tab shows three course cards as solid blocks:
  - NEET UG
    - *Two-year integrated* (Plus One and Plus Two): "Starts with the Class 11 syllabus and builds to NEET pace by the second winter. Classes after school, Monday to Friday 4:30 to 7:30 pm, plus Saturday tests." 
    - *One-year* (Plus Two students): "For students who start in Plus Two. Faster first term, full mocks from November."
    - *Repeaters (long term)*: "A full-day year for students who have written NEET once. Mon to Sat, 9:00 am to 2:30 pm, with an afternoon self-study hall until 5:00."
  - JEE Main: two-year integrated, one-year, repeaters (same structure, maths-heavy, JEE pattern tests including numerical answer questions).
  - KEAM: one-year KEAM focus (engineering paper), KEAM with Plus Two weekend batch, repeaters crash term of 12 weeks (March to May).
- Each card: duration, hours per week, tests included, fee "from" figure, link "See fees".

### 8.3 Batches and timings: ബാച്ചുകളും സമയവും
- h2: **A timetable you can pin to the fridge.**
- Copy outline: an interactive week grid (Mon to Sun columns, time rows). Filter chips: Plus One integrated, Plus Two integrated, Repeaters, Weekend KEAM. Selecting a chip swaps the marigold blocks in the grid (Flip animation when motion is allowed). Sunday is always empty and labelled "Holiday: no classes, no tests". A note under the grid: "No class starts before 8:30 am or runs past 7:30 pm. No student has more than five hours of class in a day."
- Batches:
  - Plus One integrated: Mon to Fri 4:30 to 7:30 pm; Sat 9:00 to 12:00 test + review.
  - Plus Two integrated: Mon, Wed, Fri 4:30 to 7:30 pm; Tue, Thu 4:30 to 6:30 pm; Sat 9:00 to 12:30 test + review.
  - Repeaters: Mon to Fri 9:00 am to 2:30 pm (with lunch 12:30 to 1:15); Sat 9:00 to 12:30 full mock; study hall to 5:00 pm.
  - Weekend KEAM: Sat 1:30 to 5:30 pm, Sun off; weekday online doubt hour Wed 6:30 to 7:30 pm (moved from 7:00 to 8:00 so nothing runs past 7:30 pm).

### 8.4 Study material and tests: പഠനസാമഗ്രിയും പരീക്ഷകളും
- h2: **Printed books, one test every Saturday, and a review every Monday.**
- Copy outline: material flat-lay photograph beside a three-step loop drawn as blocks: *Learn* (Monday to Friday, chapter by chapter), *Test* (Saturday 9:00, 90 minutes, OMR sheet, same pattern as the exam), *Review* (Monday, the first 30 minutes go to the mistakes, and every student gets a one-page error log).
- Counts (programme facts, not results): 6 printed subject books per year, 38 chapter tests, 14 part tests, 12 full mocks in the final term, a printed answer key with worked solutions for each.
- Parent line: "Parents get the Saturday score and the error log on WhatsApp by Sunday evening." (The concept shows the message format; the link itself is blocked by the kit.)

### 8.5 Faculty: അധ്യാപകർ
- h2: **The people who will teach your child.**
- Copy outline: six cards with a large initial monogram on a coloured block (no photographs, so no real faces), name, subject, years teaching, what they are like in class. Fictional names:
  - **Haris Koya**, Physics. 16 years teaching. "Draws every problem before he solves it. Students say they stopped fearing rotational motion in his class."
  - **Anjana Menon**, Chemistry. 11 years. "Runs the Monday error reviews. Keeps a running list of the 40 reactions students forget most."
  - **Shibin Raj**, Zoology. 9 years. "Teaches the textbook line by line, then tests you on the line you skipped."
  - **Sreelakshmi T.**, Botany. 8 years. "Turns plant physiology into diagrams you can redraw in the exam hall in two minutes."
  - **Fathima Nasrin**, Mathematics. 12 years. "Leads the JEE and KEAM maths batches. Gives every student one 15-minute one-to-one each month."
  - **Vishnu Prasad**, Physics (JEE). 7 years. "Handles the numerical-answer drills on Thursday evenings."
- Note: "Every teacher takes a fixed batch for the full year. If a teacher changes, parents hear from us in writing first."

### 8.6 How we report results: ഫലങ്ങൾ ഞങ്ങൾ എങ്ങനെ പറയുന്നു
- h2: **No rank posters. One honest report a year.**
- Copy outline: an ink block with paper text. Lead: "You will not see toppers' photographs or rank claims on this site or on our hoardings. Instead, every July we publish one report about the whole batch, including the students who did not get the result they wanted."
- What the report counts (a list styled like a printed form):
  1. How many students enrolled, and how many sat the exam.
  2. How many cleared the qualifying cut-off, counted against everyone who enrolled, not only the toppers.
  3. The median change between each student's first full mock and last full mock.
  4. How many students left during the year, and how many were refunded.
  5. What we changed in the course because of it.
- A sample report card laid out with the column headings and the note "Figures are published here each July on a live site. This is a concept build, so none are shown." No numbers are invented.
- Line: "We only name a student, or show a score, with that student's written permission, and never to advertise a course."

### 8.7 Fees: ഫീസ്
- h2: **Every fee, on one page, with the refund rule beside it.**
- Copy outline: a table (fictional prices in INR, Indian digit grouping, all including books and tests, GST shown separately):
  - NEET two-year integrated: ₹1,36,000 for two years (four instalments of ₹34,000)
  - NEET one-year: ₹82,000 (three instalments)
  - NEET repeaters: ₹96,000 (three instalments)
  - JEE Main two-year integrated: ₹1,42,000 (four instalments of ₹35,500)
  - JEE Main one-year: ₹86,000
  - JEE Main repeaters: ₹98,000 (three instalments)
  - KEAM one-year: ₹54,000
  - Weekend KEAM: ₹38,000
  - Repeaters crash term (KEAM, 12 weeks): ₹22,000
- Side notes in solid blocks: "No admission fee and no 'seat booking' charge." "Need-based fee concession of 25 to 50 percent for families who ask: we decide in a week, privately." Refund rule in laterite: "Leave at any point and we refund the unused months pro rata within 10 days, plus any hostel deposit we hold for you."

### 8.8 Hostel help: താമസം
- h2: **We do not run a hostel. We help you choose a good one.**
- Copy outline: hostel room photograph. "Students from Wayanad, Malappuram and the Gulf often need a place near the academy. We keep a list of separate girls' and boys' hostels within a 10-minute walk that we visit every term: we check the rooms, the food, the study hours and the warden's phone. Typical rent is ₹8,500 to ₹13,000 a month with meals. You sign with the hostel directly; we stay in touch with the warden about attendance."
- Checklist of what we check: separate hostels for girls and boys, a resident warden, study hours 7:00 to 9:30 pm, home-style Kerala meals, CCTV at the gate only, walking route to class.

### 8.9 Student care and the 2024 guidelines: കുട്ടികളുടെ കാര്യം
- h2: **Rules we keep, written down.**
- Copy outline: six numbered blocks: "Admission from 16, or after the Class 10 exam." "At most five hours of class a day." "Sunday is a holiday, even in exam weeks." "A counsellor on campus three afternoons a week, with no teacher in the room." "No promises of ranks or marks, in any advert." "Pro-rata refund within 10 days if you leave." Plus a neutral credential slot: "Registration with the district authority: listed here on a live site."

### 8.10 Free demo class booking: സൗജന്യ ഡെമോ ക്ലാസ്
- h2: **Sit in a real class first. Then decide.**
- Copy outline: form with no action: Student's name, Class now (select: Plus One, Plus Two, Finished Plus Two), Exam (radio chips: NEET, JEE Main, KEAM), Preferred Saturday (select of the next four Saturdays), Parent's phone (placeholder +91 00000 00000). Submit: "Book my demo seat". The kit blocks the submit and shows its toast. Side copy: "Demo classes are on Saturdays at 10:30 and last 75 minutes: one real lesson and a 20-minute talk with a teacher. Parents are welcome to sit at the back."

### 8.11 FAQ: സംശയങ്ങൾ
- h2: **Questions parents ask at the gate.**
- Accordion (native `<details>`), eight items:
  1. Can my child join if they are 15? "Only after the Class 10 exam, and from 16 for full-day batches. That is the 2024 rule and we keep it."
  2. Do you guarantee a seat or a rank? "No. Nobody honest can. What we promise is the timetable, the tests and the teachers."
  3. Is coaching in English or Malayalam? "Classes are in English, and teachers explain in Malayalam whenever it helps. Study books are in English, the exam's language."
  4. What if my child falls behind? "The Monday review catches it first. After two low Saturdays in a row, the class teacher calls you."
  5. Can we pay in instalments? "Yes. Year-long courses have three or four instalments and the 12-week crash term has two. No interest, no post-dated cheques."
  6. What happens if we leave midway? "We refund the unused months pro rata within 10 days."
  7. Do you have online classes? "Recorded lessons for revision and a weekly online doubt hour. The course itself is in person."
  8. We live in the Gulf. Can we do admission online? "Yes. A video call with the class teacher, documents by email, fees by bank transfer."

### 8.12 CTA band
- Full-width photograph of laterite pond steps with a marigold block over the lower third.
- Heading: **The first step is a Saturday class.** Malayalam line: ആദ്യ പടവ് ഒരു ശനിയാഴ്ച ക്ലാസ്.
- Button: "Book a free demo class". Small line: "Mavoor Road area, Kozhikode · Office open Mon to Sat, 9:00 to 6:00".

### 8.13 Footer
- Ink background. Wordmark + mark, tagline in Malayalam.
- Columns: Courses (NEET, JEE Main, KEAM, Repeaters), Academy (Faculty, Results report, Fees, Hostel help), Contact: "Mavoor Road area, Kozhikode, Kerala" · +91 00000 00000 · hello@padavu.example · Office hours.
- Credential slot: "Registration and approvals: listed here on a live site."
- Required line: "Concept build by Marketlube. Padavu Entrance Academy is a fictional brand: its people, prices and details are made up for this demo." with link to `/projects/coaching-academy-website-calicut` (`target="_top"`).

## 9. Features and interactions

- Lenis smooth scroll (off with reduced motion), GSAP ScrollTrigger reveals (`once: true`), SplitText line reveal on the h1 and section headings after `document.fonts.ready`, all inside `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`.
- Hero: the marigold step blocks climb in one after another (transform only), echoing the mark.
- Courses: accessible tabs (roving tabindex, arrow keys, `aria-selected`).
- Timetable: filter chips with `aria-pressed`; the grid re-lays the session blocks with GSAP Flip; on phones the grid becomes a day-by-day list.
- Tests loop: the three steps highlight in turn as you scroll.
- Fees: a toggle "Show instalments" that expands each row.
- FAQ: native `<details>` for keyboard support.
- Header: hides on scroll down, returns on scroll up (transform only), always under the kit bar.
- Demo form: no action; the kit intercepts submit. tel:, mailto: and WhatsApp links are blocked by the kit.

## 10. Trust items and how each is handled honestly

| What a real coaching site would show | What this concept shows instead |
|---|---|
| Toppers' photos, AIR ranks, "selections" | Section 8.6: a description of an annual whole-batch report with empty column headings; no numbers, no names, no faces |
| Testimonials, star ratings, Google review counts | None. Parents are invited to sit in a demo class instead |
| "Approved by", registration or licence numbers | Neutral slot: "Registration with the district authority: listed here on a live site" |
| Faculty photos, "ex-IIT" style credentials | Monogram blocks, fictional names, years teaching and teaching style only |
| Partner schools, publisher logos | None |
| Phone, WhatsApp, email, address | +91 00000 00000, hello@padavu.example, "Mavoor Road area, Kozhikode" (area and city only), no map embed |
| The 2024 guidelines | Stated as the academy's own rules (age, hours, holiday, refunds, no misleading claims), not as a certificate |

## 11. Images (Higgsfield nano_banana_pro, 2k)

| Name | Ratio | Use | Prompt summary |
|---|---|---|---|
| `hero` | 16:9 | Hero, right block (AVIF + WebP) | Calicut entrance classroom, afternoon window light, Malayali physics teacher mid-explanation, blackboard soft with no writing, students 16 to 17 in plain churidar, headscarves and cotton shirts, 35 mm f/2.8 |
| `doubt` | 3:2 | Faculty section lead image | Chemistry teacher with two students over an unreadable notebook, steel tumbler of tea, pale green wall, 50 mm f/2 |
| `tests` | 3:2 | Tests section | Saturday mock test in a hall: rows of students bent over answer sheets, invigilator at the back, morning light, 35 mm |
| `material` | 4:5 | Study material | Flat-lay of plain-covered printed workbooks in marigold and off-white, pencils, eraser, steel scale, OMR-like bubble sheet with no readable text, on a teak table |
| `hostel` | 3:2 | Hostel help | Tidy shared hostel room with two beds, study tables, window onto coconut palms, late afternoon light, no people |
| `steps` | 21:9 | CTA band | Laterite stone steps descending into a Kerala temple pond, morning light, still green water, no people |

Full prompts are stored next to each raw file as `<name>.png.json` in the scratch folder.

### Image review (27 Oct 2026)

- All six kept; converted into `public/demos/coaching-academy-website-calicut/img/` (hero also as AVIF, 640 to 2400 w; steps 640 to 2400 w; the rest 640 to 1600 w).
- `doubt`: first take rejected (wall posters and a framed notice with fake unreadable text); regenerated once with a bare wall. The kept take is clean.
- `material`: kept with a crop to the top 1380 px (`--crop 0,0,1856,1380`, about 4:3) to drop the steel ruler, whose markings came out as garbled numbers. The open workbook's print is small and unreadable at web size.
- `hero`: the blackboard holds only soft, unreadable chalk smudges; no signage anywhere.
- Credits: 7 jobs at 2 credits = 14 credits for this concept (the shared account balance also moved with other concept agents running in parallel).

### Review pass (27 Oct 2026, round c)

- `doubt`: replaced. The kept take showed a boy who looked about 13, which contradicted the academy's own "16 and over" rule. Regenerated once (`doubt-v3.png`, 2 credits) with two clearly 18-year-old students; the books on the table carry no readable text at web size.
- Copy: "Sat NEET once" became "Wrote NEET once" (the page uses "Sat" for Saturday everywhere); rule 3 now reads "Sunday is a holiday, even in exam weeks."
- Accessibility: the day-by-day timetable list is now kept for screen readers at every width (it was display: none above 640 px while the grid is aria-hidden); timetable hour labels now say am and pm.
- Small polish: ink buttons get a laterite offset shadow instead of a thin paper or gold sliver, the "back to Learn" arrow points up on phones, a tighter gap under the hero strip, and the h1 no longer waits more than 1.2 s for fonts.

