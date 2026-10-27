# Concept c07: Fasht Institute, professional training academy in Manama, Bahrain

Write-up slug: `training-academy-website-bahrain`. Demo folder: `public/demos/training-academy-website-bahrain/`. Live URL: `/projects/training-academy-website-bahrain/live`.

Concept build by Marketlube. Fasht Institute is a fictional brand: its people, prices and details are made up for this demo.

## 1. Brand

| Item | Value |
| --- | --- |
| Brand | Fasht Institute (short form in the logo: Fasht) |
| Arabic name | معهد فَشت (logo lockup uses فَشت) |
| Meaning | A *fasht* is a shallow reef bank in Bahraini waters. In the pearling days the dhows anchored over the fasht because it was firm ground in open sea, and the divers worked from it. The institute's idea: preparation that gives you firm ground before an exam and after it, at work. |
| Tagline | Solid ground for your next certification. |
| Arabic tagline (footer, optional) | أرضٌ صلبة لشهادتك القادمة |
| Location | Seef District, Manama (classroom), plus live online on Bahrain time |
| Contact (demo-safe) | +973 0000 0000, hello@fasht.example |

### Name checks (27 Oct 2026)

Candidates considered, all drawn from Gulf pearling words:

| Candidate | Result |
| --- | --- |
| Hayrat (pearl oyster beds) | Rejected. One letter from Hayat Institute, a real training provider in Dubai; also the Hayrat Foundation, a real Turkish education and aid body. |
| Tawwash (pearl merchant) | Rejected. Al Tawash Dental Center is a real business in Riffa, Bahrain. |
| Sayb (the diver's rope puller) | Rejected. Too close to Seeb, a large wilayat in Muscat with many businesses named after it. |
| Nahma (the pearling work song) | Rejected. One letter from Nahda Modern Institute, a real training institute in Kuwait. |
| Ghaws (the pearl dive) | Rejected. Reads as Ghous, a common business and academy name. |
| **Fasht (reef bank)** | **Chosen.** No business, school, academy or training centre by that name found in Bahrain, the wider GCC or Kerala, no near-identical name, no global brand, and no site on the likely domains. |

Searches that cleared Fasht:

1. `"Fasht" brand OR company OR restaurant OR school`: no business by that name; nearest hit was Fasdat, a Turkish logistics firm.
2. `"Fasht" academy OR institute OR training OR company Bahrain`: no entity named Fasht; results were BIBF, Level Up, Gulf Aviation Academy and sector reports.
3. `fasht.com OR fasht.bh OR "fasht institute" OR "fasht academy"`: nothing on those domains or names.
4. `"Fasht" Kerala OR Calicut OR Dubai OR Doha OR Riyadh OR Kuwait OR Muscat business`: no business named Fasht; only general Kerala and Gulf trade news.

The word survives as a place name for reefs (for example Fasht Al Adhm), which is the heritage reference and not a business.

## 2. Audience

- Working professionals in Bahrain, 24 to 45, Bahraini and expatriate (Indian, Filipino, Pakistani, Egyptian, British), who need an international certification to move up: IT and cloud engineers, security analysts, project coordinators, accountants, finance officers, team leads.
- HR and learning managers at banks, telecoms, logistics firms, government-linked companies and family groups who buy training for teams of 5 to 40.
- Secondary: people in Saudi Arabia's Eastern Province and in Kuwait who take the live online cohorts on Bahrain time.

What they care about: will the class fit around a Sunday to Thursday job, is the instructor someone who has done the work, what does it cost in dinars with nothing hidden, and what happens on exam day.

## 3. Positioning

Fasht is a preparation institute, not an exam body. It teaches, drills and coaches; the international awarding bodies set and run the exams. The page says this plainly, which is also what keeps it honest. The difference Fasht claims is practical: small classes (at most 14), instructors who still practise, full mock exams under timed conditions, and a schedule built around the Bahraini working week (evening classes Sunday and Tuesday, Saturday intensives, nothing on Friday).

## 4. Voice

Clear, adult, slightly understated. Short sentences, real numbers, no hype. It speaks to a busy professional the way a good senior colleague would: here is what it takes, here is how we help, here is the price. British spelling (the norm in Bahrain's business world). No em dashes, no superlatives and no rank claims.

Sample lines: "Evenings on Sunday and Tuesday. Nothing on Friday." / "We prepare you. The awarding body examines you. Here is how that works." / "Fees in dinars, printed before you enrol."

## 5. Palette

| Token | Hex | Role |
| --- | --- | --- |
| `--pearl` | `#F7F4EF` | Page background, the warm off-white of a pearl |
| `--paper` | `#FFFFFF` | Timetable rows, cards, form fields |
| `--sand` | `#ECE6DC` | Alternate solid blocks (formats, FAQ) |
| `--line` | `#D9D3C8` | Hairlines and table rules |
| `--crimson` | `#9B1B30` | Brand colour: mark, primary buttons, active filters, key numbers (8.9:1 on white) |
| `--crimson-deep` | `#6F1322` | Hover state, the CTA band block |
| `--slate` | `#25313C` | Headings and body text (13:1 on pearl) |
| `--slate-2` | `#56626E` | Secondary text and meta (5.6:1 on pearl) |
| `--ink` | `#141A20` | Footer block and the schedule header band |
| `--pearl-on-dark` | `#EDE8DF` | Text on crimson and ink blocks |

Rules: solid blocks only. Crimson is used for meaning (action, selection, the price), never as decoration. No gradients, no shadows beyond a 1 px rule, no glows.

## 6. Typography

| Use | Family | Weights | Notes |
| --- | --- | --- | --- |
| Display (headings, wordmark, big numbers) | Archivo | 600, 700, with the `wdth` axis at about 88 for a firm, slightly condensed look | Google Fonts, `display=swap` |
| Text, tables, forms | IBM Plex Sans | 400, 500, 600 | `font-variant-numeric: tabular-nums` on every date, time, fee and hour column so the timetable lines up like a printed one |
| Arabic (logo and footer tagline) | IBM Plex Sans Arabic | 600 | Matches Plex's construction; loaded with `text=` subset for the few Arabic glyphs |

Type scale with `clamp()`: h1 `clamp(2.6rem, 6vw + 1rem, 5.6rem)` at line-height 0.98 and tracking -0.02em; h2 `clamp(1.9rem, 3vw + 1rem, 3.3rem)`; body 1.0625rem at 1.6. Section eyebrows in Plex 600 small caps with 0.08em tracking and a short crimson rule before them.

## 7. Logo

`public/demos/training-academy-website-bahrain/mark.svg`: a crimson rounded square holding a pearl circle at the upper right and three left-aligned bars that lengthen downward like steps. The circle is the pearl; the bars are the reef bank under it, and also read as levels of a certification path. (Review 27 Oct: the first version, a centred circle over centred widening bars, read as a generic user or profile icon at 32 px, so the pearl moved off-centre and the bars became a stepped stack.) Two colours (crimson `#9B1B30`, pearl `#F7F4EF`), no text, works at 16 px as the favicon.

Lockup in HTML: inline copy of the mark (32 px), then "Fasht" in Archivo 700, then a thin slate rule and "فَشت" in IBM Plex Sans Arabic 600 at 0.9 em. On small screens the Arabic stays; the word "Institute" appears only in the footer lockup.

## 8. Homepage sections

### 8.1 Header and navigation

Sticky under the Marketlube bar (`top: var(--mlc-h)`), pearl background with a 1 px rule. Logo lockup left. Nav: Courses, Schedule, Teams, Exams, Instructors, FAQ. Right: "Enquire" button in crimson. Mobile: a "Menu" button with `aria-expanded`, opening a full-height pearl panel with the same links in large Archivo type, closed with Esc, the close button or a link tap; focus moves into the panel and back to the button.

### 8.2 Hero

- Eyebrow: Professional certification training, Manama
- H1: **Certifications that hold up at work.**
- Lead: Instructor-led preparation in cloud, cybersecurity, project management, accounting and leadership. Classes of 14 or fewer in Seef, Manama, or live online on Bahrain time.
- Buttons: "See start dates" (crimson, to #schedule) and "Train a team" (outlined slate, to #teams).
- Fact strip (tabular numbers, three cells divided by rules): `14` learners per class at most / `Sun · Tue` evening classes, 6:30 to 9:30 pm / `8 Nov` next cohort starts.
- Image: `hero` (a small class in a bright Manama training room), full-bleed on the right two thirds on desktop with the H1 overlapping a pearl block on the left; on mobile the photo sits under the text at 4:3. `fetchpriority="high"`, preloaded with AVIF and WebP srcsets.

### 8.3 Course catalogue

- Eyebrow: Courses
- H2: **Five tracks. One way of preparing.**
- Rhythm strip (desktop): 01 Teach the concept, 02 Work it on a real case, 03 Test it under exam conditions.
- Intro: Eleven courses across cloud, security, project management, finance and leadership. Pick a track to narrow the list. Every fee is per learner, in Bahraini dinars.
- Filter bar (buttons with `aria-pressed`): All, Cloud, Cybersecurity, Project management, Accounting and finance, Leadership. Cards rearrange with GSAP Flip.
- Course rows (each a card with track label, name, one-line outcome, hours, format chips and the fee in BHD):

| Track | Course | Outcome line | Length | Formats | Fee |
| --- | --- | --- | --- | --- | --- |
| Cloud | Cloud Foundations | Core cloud services, pricing and shared responsibility, ready for an entry-level cloud exam. | 24 hours, 4 weeks | Classroom, Live online | BHD 220 |
| Cloud | Cloud Architecture Track | Design resilient, secure and cost-aware systems, with weekly build labs. | 48 hours, 8 weeks | Classroom, Live online | BHD 420 |
| Cybersecurity | Cybersecurity Essentials | Threats, controls and the vocabulary every security exam expects. | 30 hours, 5 weeks | Classroom, Live online | BHD 260 |
| Cybersecurity | Security Operations Practitioner | Monitor, triage and respond, using a practice lab built for the course. | 48 hours, 8 weeks | Classroom | BHD 460 |
| Project management | Project Management Exam Preparation | The 35 contact hours most international project management exams ask for, plus three full mocks. | 35 hours, 5 Saturdays | Classroom, Live online | BHD 380 |
| Project management | Agile and Scrum Practitioner | Run sprints, write good backlogs and prepare for an agile certification. | 14 hours, 2 days | Classroom | BHD 190 |
| Accounting and finance | Professional Accountancy Exam Preparation | Paper by paper preparation for the international accountancy qualifications. | 40 hours per paper, 10 weeks | Classroom, Live online | BHD 240 per paper |
| Accounting and finance | IFRS Reporting in Practice | Apply the standards that cause the most audit questions, with worked statements. | 21 hours, 3 days | Classroom | BHD 210 |
| Accounting and finance | Financial Modelling for Analysts | Build a three-statement model from a blank sheet, cleanly and fast. | 12 hours, 4 evenings | Live online | BHD 175 |
| Leadership | Managing for the First Time | Feedback, delegation and one-to-ones for people in their first lead role. | 21 hours, 3 days | Classroom | BHD 240 |
| Leadership | Guiding Teams Through Change | Plan, explain and steady a team through a restructure or a new system. | 14 hours, 2 days | Classroom, In-house | BHD 210 |

- Last tile (solid ink, fills the twelfth cell of the grid): Not sure where to start? Send us your role and the certification you have in mind. We suggest the track, the format and a start date. Button: Ask for a suggestion (to the form).
- Note under the list: Exam fees are paid to the awarding body and are not included. We tell you the current figure when you enquire.

### 8.4 Schedule (the premium timetable)

- Eyebrow: Schedule
- H2: **Upcoming start dates**
- Intro: Evenings run 6:30 to 9:30 pm, Saturdays 9 am to 4 pm, Bahrain time. No classes on Fridays or public holidays.
- Controls: format toggle (All, Classroom in Manama, Live online) and month tabs (Nov 2026, Dec 2026, Jan 2027).
- Desktop: a full-width table on paper with an ink header band. Columns: Starts (day and date, large tabular figures), Course (with the track as a crimson line under the name), Format, Pattern, Seats, Fee. Rows separated by hairlines, the date column set big like a departures board, a crimson dot for "few seats". Mobile: each row becomes a stacked block with the date on the left in a solid sand tile.
- Rows:

| Starts | Course | Format | Pattern | Seats | Fee |
| --- | --- | --- | --- | --- | --- |
| Sun 8 Nov 2026 | Cloud Foundations | Classroom, Manama | Sun and Tue evenings, 4 weeks | 6 left | BHD 220 |
| Tue 10 Nov 2026 | Cybersecurity Essentials | Live online | Sun and Tue evenings, 5 weeks | 9 left | BHD 260 |
| Sat 14 Nov 2026 | Project Management Exam Preparation | Classroom, Manama | 5 Saturdays | 3 left | BHD 380 |
| Sun 15 Nov 2026 | Professional Accountancy Exam Preparation | Live online | Sun and Tue evenings, 10 weeks | 11 left | BHD 240 per paper |
| Sun 22 Nov 2026 | IFRS Reporting in Practice | Classroom, Manama | 3 days, Sun to Tue | 7 left | BHD 210 |
| Sun 29 Nov 2026 | Managing for the First Time | Classroom, Manama | 3 days, Sun to Tue | 5 left | BHD 240 |
| Sun 6 Dec 2026 | Cloud Architecture Track | Live online | Sun and Tue evenings, 8 weeks | 10 left | BHD 420 |
| Sun 13 Dec 2026 | Financial Modelling for Analysts | Live online | 4 evenings | 12 left | BHD 175 |
| Sat 19 Dec 2026 | Agile and Scrum Practitioner | Classroom, Manama | 2 Saturdays | 8 left | BHD 190 |
| Sat 9 Jan 2027 | Project Management Exam Preparation | Live online | 5 Saturdays | 12 left | BHD 380 |
| Sun 10 Jan 2027 | Security Operations Practitioner | Classroom, Manama | Sun and Tue evenings, 8 weeks | 4 left | BHD 460 |
| Tue 12 Jan 2027 | Cybersecurity Essentials | Classroom, Manama | Sun and Tue evenings, 5 weeks | 10 left | BHD 260 |
| Sun 17 Jan 2027 | Guiding Teams Through Change | Classroom, Manama | 2 days, Sun and Mon | 9 left | BHD 210 |

- Each row ends with "Hold a seat", which opens the enquiry form with the course and date filled in.

### 8.5 Two ways to attend

- Eyebrow: Formats
- H2: **In the room, or on the call. Same instructor, same hours.**
- Two solid blocks side by side (stacked on mobile):
  - Sand block, photo `cloud-lab`. Heading: Classroom in Seef, Manama. Copy: Six training rooms, a practice lab for the cloud and security tracks, parking under the building and coffee that is actually good. Learners bring their own laptop or borrow one of ours for the term.
  - Ink block, photo `live-online`. Heading: Live online, Bahrain time. Copy: Taught live on a fixed timetable, never pre-recorded. Cameras on, breakout rooms, and the same mock exams as the classroom. Each session is also saved for you to rewatch for 90 days.

### 8.6 Corporate training for teams

- Eyebrow: Teams
- H2: **Train the team, not one person at a time.**
- Copy: We run any course as a private cohort for your company, at our rooms or yours, on dates that suit your quarter. Before we start we sit with your managers to agree what the team should be able to do afterwards, and we report attendance and mock results back to HR.
- Three short points: A skills check before the course, so the level is right. Your own case material, under a confidentiality agreement. A short report at the end: attendance, mock scores, next steps.
- Interactive estimate (a small calculator, keyboard usable): pick a course and the number of learners (range input 1 to 40 plus a number field). Shows per-person fee, group rate and total in BHD with tabular figures. Rules: 5 to 9 learners 10 percent off, 10 or more 15 percent off, 12 or more can be a private cohort at your premises. Label: "Indicative fee before VAT. Your proposal confirms it."
- Photo: `team-workshop`.
- Button: "Ask for a team proposal" (to the form, with "Team training" preselected).

### 8.7 How certification exams work

- Eyebrow: Exams
- H2: **We prepare you. The awarding body examines you.**
- Intro: International certifications are set and marked by independent awarding bodies, not by training centres. Here is the usual path, in general terms. Each body has its own rules, and we walk you through yours.
- Five numbered steps on a horizontal rail (vertical on mobile), each with a big tabular number:
  1. **Check the entry rules.** Some exams ask for work experience or a set number of training hours first. We check your eligibility in the first week.
  2. **Prepare with us.** Classes, labs and weekly quizzes, then at least two full mock exams under timed conditions.
  3. **Register and book.** You create an account with the awarding body, pay its exam fee and book a date, either at an approved test centre or online with a remote proctor.
  4. **Sit the exam.** Usually computer based and timed. Bring the ID the body asks for. Some results appear on screen, others arrive by email within a few weeks.
  5. **Keep it current.** Many certifications need renewal every few years through continuing education. Our short refreshers count toward that where the body allows it.
- Side note block: "If you do not pass on the first sitting, you can rejoin the next cohort's revision weeks and mocks at no charge, within 12 months."

### 8.8 Instructors

- Eyebrow: Instructors
- H2: **People who still do the work.**
- Intro: Every instructor teaches part time and practises the rest. They hold the certifications they teach and they keep them current.
- Feature: photo `instructor` with Maryam Abdulla, plus a sand note "How she teaches": Two full four-hour mock exams before the real one. The content is rarely what catches people out; answering questions for four hours straight is, so her cohorts practise exactly that. (Third person and no quotation marks, so it cannot read as a testimonial.)
- Four entries (fictional people):
  - **Maryam Abdulla**, project management and leadership. Twelve years running delivery programmes for banks and utilities in the Gulf. Teaches the Saturday project management cohorts.
  - **Hassan Al Majed**, cloud. A solutions architect who has moved several Bahraini firms off ageing servers. Runs the build labs.
  - **Rekha Menon**, accounting and finance. Chartered accountant, former audit manager, now a group financial controller in Manama. Teaches IFRS and the accountancy papers.
  - **Daniel Okafor**, cybersecurity. Security operations lead with a background in incident response. Wrote the practice lab scenarios.
- Instructors other than Maryam appear as solid colour tiles with initials in Archivo (crimson, slate, sand), not stock portraits.

### 8.9 Fees and what is included

- Eyebrow: Fees
- H2: **Fees in dinars, printed before you enrol.**
- Three columns: Included (all class hours, course notes, two or more full mock exams, lab access for the term, 90 days of recordings for online learners), Not included (the awarding body's exam fee, VAT at the current rate), Ways to pay (pay in full, or in three monthly instalments at no extra cost for courses over BHD 300; company invoices on 30 day terms).
- Design slot for credentials (see section 10): a bordered panel titled "Licence and approvals" with the line "A live site lists the institute's training licence and any approvals here, with links to the documents."
- Design slot for funding: "Training support schemes: on a live site, any government or employer support that a learner may be eligible for is explained here."

### 8.10 FAQ

- Eyebrow: Questions
- H2: **Before you enquire**
- Accordion built on `<details>` and `<summary>`:
  1. *Do I need experience before the project management course?* Most international project management exams ask for project experience as well as training hours. Send us a short summary of your roles and we will tell you honestly whether to start now or later.
  2. *Is the exam fee part of the course fee?* No. You pay the exam fee to the awarding body when you book. We give you the current figure and help you register.
  3. *What if I miss a class?* Classroom sessions are recorded too. Watch it within the week and bring questions to the next class or to office hours on Thursday evening.
  4. *Can my company pay?* Yes. We invoice the company on 30 day terms and send attendance reports to HR if you want them.
  5. *Are online classes live?* Always. Online sessions are taught live on Bahrain time. Recordings are there for revision, not instead of the class.
  6. *Which language are classes taught in?* English, with Arabic support from instructors who speak it. Exam vocabulary is taught in English because the exams are.
  7. *Can I switch from online to classroom halfway?* Yes, if there is a seat in the classroom cohort running the same course.
  8. *What happens if I do not pass?* Rejoin the next cohort's revision weeks and mocks at no charge within 12 months.

### 8.11 CTA band and enquiry form

- Solid crimson-deep block. H2: **Tell us where you want to be in six months.** Copy: We will suggest the course, the format and a start date, and tell you the full cost. A reply within one working day.
- Form (no action; the kit blocks submit and shows its note): Full name, Work email, Mobile (placeholder +973 0000 0000), I am enquiring for (radio: Myself, My team), Track (select), Preferred format (select: Classroom in Manama, Live online, Either), Number of learners (shown when "My team" is chosen), Message. Button: "Send enquiry". Small print: "Concept build: this form does not send anything."
- Beside the form: Visit us: Seef District, Manama. Call +973 0000 0000. Email hello@fasht.example. Office hours Sunday to Thursday, 9 am to 9 pm; Saturday 9 am to 4 pm. A stylised SVG map of Bahrain's north coast (slate sea, sand land, Muharraq to the north-east, the coast road) with a crimson marker in Seef (no embedded map).

### 8.12 Footer

- Ink block. Footer lockup: mark, "Fasht Institute", "معهد فَشت", tagline in English and Arabic.
- Columns: Tracks (five links to the filtered catalogue), Institute (Schedule, Teams, Exams, Instructors, FAQ), Visit (Seef District, Manama; +973 0000 0000; hello@fasht.example).
- Bottom line: "Concept build by Marketlube. Fasht Institute is a fictional brand: its people, prices and details are made up for this demo." with a link "About this concept" to `/projects/training-academy-website-bahrain` (`target="_top"`).

## 9. Features and interactions

- Lenis smooth scroll wired to ScrollTrigger and the GSAP ticker; `window.lenis` exposed; off for reduced motion.
- Team estimate scale: the 1, 5, 10, 20, 30, 40 labels sit at their true positions on the linear 1 to 40 slider; a polite screen reader line reads the total once the value settles.
- Hero H1 split into lines with SplitText (`mask: "lines"`, `autoSplit: true`), rising in after `document.fonts.ready`; the fact strip counts in place (opacity and y only, numbers are real text).
- Course filter: buttons with `aria-pressed`, GSAP Flip for the reflow, a live region announcing "6 courses shown".
- Timetable: format toggle and month tabs (proper tablist with arrow keys), rows fade in once; "Hold a seat" prefills the form's course and date and scrolls to it.
- Team estimate: range plus number input kept in sync, instant total with `Intl.NumberFormat('en-BH', { style: 'currency', currency: 'BHD' })` (3 decimals, as dinars use).
- Exam steps: a crimson progress line that draws along the rail once when it comes into view (scaleX on desktop, scaleY on mobile, a timed tween rather than a scrub so a fast scroll never leaves it half drawn).
- FAQ accordion on native `<details>`.
- Mobile menu: `aria-expanded`, Esc closes, focus returns.
- Reduced motion: no Lenis, nothing hidden, no Flip, all content visible on first paint. Hidden initial states come only from a `.js-motion` class added by an inline head script when motion is allowed.
- Performance: the hero photo is visible on first paint (only a gentle scale settle, no clip reveal) so it is the LCP element; hero AVIF/WebP preloaded, everything else lazy; fonts preconnected; own HTML, CSS and JS under 140 KB; mobile page weight under 2.5 MB.

## 10. Trust items and how each is handled honestly

| What a real training site would show | How this concept handles it |
| --- | --- |
| Training licence number from the regulator | Neutral slot "Licence and approvals: a live site lists the institute's training licence and any approvals here." No number, no regulator named. |
| "Authorised training partner" badges of exam bodies | Not shown. The exam section explains that awarding bodies set and run exams and that Fasht prepares learners. No exam body logos or claims of authorisation. Course names describe the subject, not a trademarked exam title. |
| Government training support or funding logos | Neutral slot "Training support schemes: explained here on a live site." No scheme named. |
| Pass rates, results, "graduates hired by" | Not shown. Replaced by practices: class size cap, number of mock exams, instructor practice, free revision rejoin. |
| Testimonials, ratings, reviews | None. |
| Corporate client logos | None. The teams section describes the process instead. |
| Instructor credentials | Fictional people, described by experience, with no real employer, university or awarding body named. |
| ISO or quality marks | None. |
| Address and map | Area and city only (Seef District, Manama), stylised SVG map, no embed. |
| Phone and email | +973 0000 0000 and hello@fasht.example; the kit blocks tel: and mailto: links. |
| Prices | Fasht's own fictional fees in BHD, labelled as excluding exam fees and VAT. |

## 11. Images

All generated with Higgsfield `nano_banana_pro` at 2k, reviewed for artefacts and logos. Laptop lid marks on two images and a small printed mark on the workbook were retouched out before conversion. Converted with `scripts/agent-tools/demo-images.mjs` into `public/demos/training-academy-website-bahrain/img/`.

| Name | Ratio | Use | Alt | Prompt |
| --- | --- | --- | --- | --- |
| `hero` (WebP + AVIF) | 16:9 (2752 x 1536) | Hero | A Bahraini woman in a navy abaya and cream hijab listens at a pale oak table while an instructor in a white thobe talks by tall windows to a small class. | Documentary photograph of a small professional certification class in a bright, minimal training room in Manama, Bahrain. In the foreground, a Bahraini woman in her early thirties wearing a dark navy abaya and a cream hijab sits at a pale oak table with a closed laptop and a paper notebook, listening attentively. Behind her, soft focus, four other adult learners of Gulf and South Asian background in modest office clothes, and a male instructor in a white thobe standing by tall windows, gesturing as he speaks. Large windows with soft morning daylight, pearl white walls, one deep crimson upholstered chair. Shot on a full-frame camera, 35mm lens, f/2.8, natural light, real skin texture, calm and editorial. No text, no signage, no logos, no screens with writing, no whiteboard writing. |
| `cloud-lab` | 4:5 (1856 x 2304) | Formats: classroom block; cloud track card | A young bearded man in a grey shirt works on a laptop at a desk beside a window, a notebook and a small cup of Arabic coffee next to him. | Documentary photograph of a young Bahraini man in his late twenties, short beard, wearing a light grey shirt, working through a cloud computing lab exercise at a desk in a quiet training room. He leans toward a laptop, one hand on the trackpad, the laptop screen seen from the side so nothing on it is readable. Soft window light from the left, slate grey wall, a paper notebook and a ceramic cup of Arabic coffee on the desk. Full-frame camera, 50mm lens, f/2, shallow depth of field, real skin and fabric texture, natural colour, calm and focused mood. No text, no logos, no readable screens, no glow. |
| `finance-study` | 3:2 (2528 x 1696) | Catalogue: accounting and finance feature | Three professionals study accounts at a round table: a woman in a black abaya points at a workbook, a man works a calculator and an older man in a thobe and ghutra listens. | Documentary photograph of three adult professionals studying for an accounting and finance qualification around a pale wooden table in a calm study room in Manama, Bahrain: a Bahraini woman in a black abaya and charcoal hijab pointing at a printed balance sheet page seen at an angle so no figures are readable, a South Asian man in a pale blue shirt with a desk calculator, and an older Gulf man in a white thobe and ghutra listening. Hands natural and correctly formed. Soft daylight through sheer curtains, pearl white walls, slate grey tones, one deep red folder on the table. Full-frame camera, 35mm lens, f/2.8, real paper and fabric texture, natural colour. No readable text, no logos, no glow. |
| `team-workshop` | 3:2 (2528 x 1696) | Corporate training | A facilitator in a grey blazer and patterned hijab speaks to a company team seated around a long table with sticky notes, city towers behind the windows. | Documentary photograph of an in-house corporate leadership workshop in a modern office meeting room in Bahrain. Eight employees of a company, Gulf Arab and South Asian men and women in modest business clothes, some women in hijab, sit around a long table in an open U shape, turned toward a woman facilitator in a dark grey blazer and hijab who stands mid-sentence with open hands. Paper cards and sticky notes on the table, nothing readable. Floor to ceiling windows with soft overcast daylight and distant blurred city towers. Full-frame camera, 35mm lens, f/4, candid moment, real textures, natural skin, calm colour with slate and pearl tones. No text, no logos, no screens, no glow. |
| `live-online` | 4:3 (2400 x 1792) | Formats: live online block | A woman in a rose kurta and cream scarf takes notes at a dining table during an evening online class, earphones in, a lamp lit and blue dusk outside. | Documentary photograph of a South Asian woman in her thirties, working professional, wearing a simple dusty rose kurta and a light scarf, attending a live online evening class from a dining table at home in a Bahrain apartment. She wears wired earphones and writes notes in a paper notebook while a laptop in front of her faces away from the camera so its screen is not visible. Warm table lamp and the last blue daylight from a balcony window behind, distant soft out of focus apartment lights. Full-frame camera, 50mm lens, f/1.8, real textures, natural skin, quiet focused mood. No text, no logos on the laptop or anywhere, no glow, no neon. |
| `instructor` | 4:5 (1856 x 2304) | Instructors feature (Maryam Abdulla) | A woman in a charcoal abaya and grey hijab stands in an empty training room with rows of oak tables, smiling calmly at the camera. | Environmental portrait of a Bahraini woman instructor in her early forties, project management and leadership trainer, wearing a charcoal grey abaya over a white blouse and a soft grey hijab, standing relaxed with arms loosely folded in an empty training room after class, looking at the camera with a warm, composed expression. Rows of pale oak tables and grey chairs softly out of focus behind her, tall windows with soft daylight, pearl white walls. Full-frame camera, 85mm look at 50mm distance, f/2, real skin texture, natural colour, editorial and calm. No text, no logos, no badges, no lanyard, no glow. |

Credits: 6 images at 2 credits each, 12 credits, no regenerations.
