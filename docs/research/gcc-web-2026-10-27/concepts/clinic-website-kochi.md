# Concept w08: Thelima Polyclinic, Kochi

Write-up slug: `clinic-website-kochi`. Demo: `public/demos/clinic-website-kochi/` (live at `/projects/clinic-website-kochi/live`).
Industry: multi-specialty outpatient clinic (polyclinic). Market: Kochi, Kerala, India. Languages: English, with Malayalam beside it for timings, headings and short patient notes.

Concept build by Marketlube. Thelima Polyclinic is a fictional brand: its people, prices and details are made up for this demo.

## 1. Brand

- **Name:** Thelima Polyclinic (short form: Thelima). Malayalam: തെളിമ പോളിക്ലിനിക്.
- **Meaning:** *thelima* (തെളിമ) is the clearness of water that has settled, or of a sky after rain. For a clinic it says what patients want most and rarely get: a clear answer, a clear time, a clear next step.
- **Arabic name:** not applicable (Kerala concept, not Gulf).
- **Tagline:** "Clear care, close to home." Malayalam: "തെളിമയുള്ള പരിചരണം, വീടിനരികെ."
- **Fictional facts used on the site:** opened in 2012 in Kadavanthra, Kochi; three floors; 10 outpatient departments; ten doctors and a physiotherapist; in-house lab, pharmacy, X-ray, ultrasound and ECG. OP 8 am to 8 pm, Monday to Saturday; Sunday mornings for General Medicine and Paediatrics. All invented for the demo.

### Name search (28 Oct 2026)

| Candidate | Searches | Result |
| --- | --- | --- |
| Nila Polyclinic | "Nila Polyclinic" OR "Nila clinic" Kochi Ernakulam | Rejected: Nila Ayurveda is a real provider at Thykkavu, Edappally, Kochi (nilaayurveda.odoo.com). Nila is also a very common Kerala name. |
| Thanal Care | Not searched further | Rejected on the brief's own warning: Thanal is a common name for palliative care groups and clinics in Kerala. |
| Thanuppu | "Thanuppu" clinic OR hospital OR polyclinic; "Thanuppu" Kerala | Rejected: *Thanuppu* is a Malayalam feature film with its own Wikipedia page. |
| Kulirma (കുളിർമ, coolness) | "Kulirma"; "Kulirma" clinic OR hospital Kochi; "Kulirma" Kerala OR Kochi OR Malayalam | No business, clinic or school found. Only near match: "Kulirumma", a 2024 Malayalam song. Kept as the fallback. |
| **Thelima** | "Thelima"; "Thelima" Kochi OR Ernakulam OR Kerala; "Thelima" clinic OR hospital OR polyclinic Kerala; "Thelima" practo OR justdial OR clinic OR medical OR care; Thelima on practo.com, justdial.com and clinicalestablishments.kerala.gov.in; "Thelima" with Dubai, Qatar, Saudi, Oman, Kuwait, Bahrain, UAE; "തെളിമ" with ക്ലിനിക്, ആശുപത്രി, സ്ഥാപനം; thelima.com, thelima.in and "thelima polyclinic"; "Thelima project", "scheme" and "campaign" | **Chosen.** No clinic, hospital, school, academy, contractor or business named Thelima found in Kerala, India or the GCC, and nothing on Practo, Justdial or the Kerala clinical establishments register in search. thelima.com and thelima.in do not resolve (DNS lookup fails). Results for the bare word are only "Thelma" films and unrelated pages. No famous global brand. Not close to the other concept brands (Leyl, Rawahil, Sanbouk, Ilanchira, Corvale, Padavu, Fasht, Matanah, Qirmiz, Hasik, Lanternfield, Mukhappu). Caveat: Google Maps and the Practo app could not be searched directly from this environment; a person should do one Maps look for "Thelima" around Ernakulam before any public use. |

### Doctor names (fictional)

Ten invented doctors and one physiotherapist, shown by first name and house-name initial only (the same form the law firm demo uses), so no full name on the page can match a practising Kochi doctor. The full house names were dropped in the 28 Oct review because the per-name check against Practo and the Kerala Medical Council register was never finished.

| Department | Name |
| --- | --- |
| A General Medicine | Dr Tessa M. (mornings); Dr Ajmal P. (evenings) |
| B Paediatrics | Dr Arjun P. |
| C Obstetrics and Gynaecology | Dr Rehana K. |
| D Orthopaedics | Dr Vivek E. |
| E ENT | Dr Liya C. |
| F Dermatology | Dr Fathima N. |
| G Diabetes and Thyroid | Dr Joel K. |
| H Cardiology | Dr Hari M. |
| I Dental | Dr Anjali V. |
| J Physiotherapy | Nimmy K., physiotherapist |

## 2. Audience

1. **Families in Kadavanthra, Panampilly Nagar, Elamkulam, Vyttila and Giri Nagar** choosing where to take a child with a fever, a parent with a sugar check, or themselves with a back that will not settle. They want: who is in today, from what time, and whether to come now or ask for a slot.
2. **Older patients and their adult children**, often one child living in Dubai, Doha or Muscat and booking for a parent in Kochi on the phone. They want: Malayalam beside English, a phone number that a person answers, parking at the door and a ramp.
3. **Gulf-returned patients** with reports from hospitals in the GCC, in English or Arabic, who need a doctor to read them and continue care.
4. **Migrant workers living and working in Kochi** (from West Bengal, Odisha, Assam, Tamil Nadu and beyond) who need a desk that speaks Hindi, Bengali or Tamil and a clear fee before they sit down.

## 3. Positioning

A neighbourhood polyclinic that puts every doctor's OP hours, every service's opening time and every consultation fee on one clear board, in English and Malayalam. Not a hospital and not pretending to be one. Its edge is plainness: you know before you leave home who is in, when, what to bring, what the consultation costs and where to park. The site treats this the way a good front desk does: a notice board turned into an ordered grid.

## 4. Voice

Calm, kind and exact, like an experienced senior nurse at the front desk. Short sentences. Times written as "8 am to 1 pm". Fees in rupees with Indian grouping. British spelling. Malayalam sits beside the English for headings, timings and short notes (not every sentence). No superlatives ("best", "top", "leading", "No. 1", "world-class", "most trusted"), no promises about results, no "guaranteed", no em dashes, no medical advice. Where a sentence could sound like advice, it points to the doctor instead.

## 5. Palette

| Token | Hex | Role |
| --- | --- | --- |
| `--limewash` | `#EEF0E6` | Page background: the colour of a lime-washed clinic wall |
| `--paper` | `#F8F9F3` | Raised panels, timetable cells, form fields |
| `--indigo` | `#23285A` | Main brand block: header text, hero block, timetable board header, CTA band, mark |
| `--indigo-900` | `#171B40` | Footer, mobile menu, deepest block |
| `--indigo-200` | `#C9CCF0` | Small text and rules on indigo (8.8:1) |
| `--clay` | `#D9B8A3` | Soft clay blocks: department letters, "today" column highlight, image mats; ink text on clay 9.1:1 |
| `--clay-ink` | `#8A5A3F` | Clay for text on lime-wash (5.0:1): kickers, Malayalam sub-labels |
| `--leaf` | `#6C8F5E` | Open status dot, confirmations, ticks (graphics only on light grounds, 3.2:1) |
| `--leaf-ink` | `#4A6B3E` | Leaf for text on lime-wash (5.3:1): "Open now", "Request received" |
| `--leaf-lt` | `#A9C59A` | "Open now" text on indigo (7.3:1) |
| `--ink` | `#1B1D21` | Body text (14.7:1 on lime-wash) |
| `--ink-soft` | `#5A5E66` | Secondary text (5.7:1 on lime-wash) |
| `--rule` | `#C9CCBC` | Hairlines, board grid lines |

Contrast checked with the WCAG formula: indigo on lime-wash 12.0:1; lime-wash on indigo 12.0:1; clay on indigo 7.4:1; lime-wash on indigo-900 14.4:1. Plain leaf (#6C8F5E) is never used for text on light grounds.

## 6. Typography

- **Headings and body:** Albert Sans (Google Fonts), weights 400, 500, 600 and 700. A clean, slightly geometric grotesk that reads clinical without going cold. The department index letters use Albert Sans 700 at a very large size with tight tracking (-0.04em).
- **Malayalam:** Manjari (Google Fonts), weights 400 and 700. Rounded and friendly, very legible at timetable sizes. Set with `lang="ml"` on every Malayalam span, line-height 1.5 or more.
- No third family. Numerals use `font-variant-numeric: tabular-nums` in the timetable and hours.
- Scale: body 16 to 18 px fluid; h1 `clamp(2.6rem, 6vw + 1rem, 5.8rem)` with leading 1.0; h2 `clamp(1.9rem, 3vw + 1rem, 3.4rem)`; small labels 0.8125rem uppercase with 0.08em tracking.
- Google Fonts URL loads `Albert+Sans:wght@400;500;600;700` and `Manjari:wght@400;700` with `display=swap`, after `preconnect` to fonts.googleapis.com and fonts.gstatic.com.

## 7. Logo

`public/demos/clinic-website-kochi/mark.svg`: an indigo rounded square holding four lime-wash tiles in a two-by-two grid. Three tiles are small rounded squares; the top-right tile is a quarter circle, a sun rising over the grid (the "clearness" of thelima). The gaps between the tiles form a quiet plus sign without drawing a medical cross. Two colours, no text, reads at 16 px as a favicon.

Wordmark in HTML beside an inline copy of the mark: "Thelima" in Albert Sans 700, tracking -0.02em, with "Polyclinic, Kochi" in Albert Sans 500 small uppercase beneath, and "തെളിമ" in Manjari 700 set small to the right on wide screens.

## 8. Homepage, section by section

### Header and navigation
- Sticky under the concept bar (`top: var(--mlc-h)`), lime-wash with a 1 px rule; turns solid paper on scroll.
- Left: inline mark plus wordmark. Nav: Departments, OP timings, Doctors, Lab and pharmacy, Your visit, Contact. Right: a live status pill ("Open now till 8 pm" with a leaf dot, or "Closed. Opens 8 am") and a solid indigo button "Request an appointment".
- A small language toggle "English / മലയാളം" that swaps which language leads in the timetable and notes (both always visible; the toggle only changes order and size).
- Mobile: a "Menu" button (aria-expanded, aria-controls, Esc closes, focus moves into the panel and returns to the button) opens a full-height indigo-900 panel with large links, the status line and the desk number.

### Hero
- Kicker: "Kadavanthra, Kochi · തെളിമ പോളിക്ലിനിക്"
- **H1:** "Clear care, close to home."
- Malayalam line under it, in Manjari: "തെളിമയുള്ള പരിചരണം, വീടിനരികെ."
- Body: "Ten outpatient departments, a lab, a pharmacy and X-ray under one roof in Kadavanthra. Every doctor's OP hours are on this page, in English and Malayalam, so you know who is in before you leave home."
- Buttons: "See today's OP board" (scrolls to the timetable with today selected) and "Request an appointment" (outline).
- Picture: the building front after rain (hero image), a large right-hand block on desktop, full bleed on mobile, with a lime-wash caption strip: "The front porch on a June morning, just after rain. Drop-off is at the steps." (Review c1: the old caption promised a ramp the picture does not show.)
- **Today strip** in solid indigo under the picture, four cells, each with a live status computed from the time in Kochi (Asia/Kolkata):
  - "OP · ഒ.പി." 8 am to 8 pm
  - "Lab · ലാബ്" 7 am to 8 pm
  - "Pharmacy · ഫാർമസി" 7.30 am to 10 pm
  - "X-ray and ECG · എക്സ്-റേ, ഇ.സി.ജി." 8 am to 8 pm
  Each cell shows "Open now" (leaf-lt) or "Closed. Opens 7 am" and the Sunday hours on Sundays.

### Departments (വിഭാഗങ്ങൾ)
- **Headline:** "Ten departments, A to J"
- Intro: "Each department lists what it usually sees, so you can choose where to start. If you are not sure, start with General Medicine. The doctor will refer you within the clinic if needed."
- Layout: the notice board turned into a grid. A large lettered index, letters A to J in clay blocks at display size, each with the department name in English, the Malayalam name beneath, and an expandable "What we see" list (button with aria-expanded). On wide screens two columns of five; on phones one list with the letter beside the name.
  - **A General Medicine (ജനറൽ മെഡിസിൻ):** fever and infections, blood pressure, cholesterol, breathing complaints, tiredness, general check-ups, fitness certificates and medical forms for work or study. (Review c1: "visa medical forms" removed, because Gulf visa medicals are done only at approved centres and the line could read as an approval claim.)
  - **B Paediatrics (കുട്ടികളുടെ വിഭാഗം):** newborn and child check-ups, growth and feeding questions, fevers, coughs and rashes, the national immunisation schedule.
  - **C Obstetrics and Gynaecology (പ്രസവ, സ്ത്രീരോഗ വിഭാഗം):** antenatal OP visits, period problems, menopause, family planning advice, routine screening.
  - **D Orthopaedics (അസ്ഥിരോഗ വിഭാഗം):** joint and back pain, sprains and minor fractures with X-ray on site, sports injuries, follow-up after surgery done elsewhere.
  - **E ENT (ഇ.എൻ.ടി.):** ear pain and wax, hearing concerns, sinus trouble, throat and voice complaints, dizziness.
  - **F Dermatology (ത്വക്രോഗ വിഭാഗം):** rashes and allergies, acne, fungal infections common in the monsoon, hair and nail concerns.
  - **G Diabetes and Thyroid (പ്രമേഹം, തൈറോയ്ഡ്):** diabetes reviews with same-morning fasting tests, thyroid checks, diet guidance with our dietitian on Saturdays.
  - **H Cardiology (ഹൃദ്രോഗ വിഭാഗം):** OP review for chest discomfort and palpitations, blood pressure that will not settle, ECG and echo on site, follow-up after a hospital stay.
  - **I Dental (ദന്തരോഗ വിഭാഗം):** check-ups and cleaning, fillings, children's dental visits, tooth pain.
  - **J Physiotherapy (ഫിസിയോതെറാപ്പി):** back and neck pain, recovery after injury or surgery, exercises for older patients, all by doctor's referral or a first assessment.
- No promises, no outcome claims, no procedure prices.

### OP timetable (ഒ.പി. സമയം)
- **Headline:** "Who is in, day by day"
- Sub: "The regular OP timings, with the next seven days below. Timings can change when a doctor is on leave, so the desk confirms your time when you request a slot." (Review c1: "November 2026" clashed with the live day picker, which starts today.)
- The board: a grid with day columns (Mon to Sun, with Malayalam day names under each: തിങ്കൾ, ചൊവ്വ, ബുധൻ, വ്യാഴം, വെള്ളി, ശനി, ഞായർ) and one row per department. Today's column is highlighted in clay, and the header row is solid indigo. Cells show hours in tabular numerals; an empty cell reads "No OP" in ink-soft. Filter chips by department (aria-pressed); on phones the board switches to a day picker (radio group of seven days, today selected) showing that day's list.
- Fictional timetable:
  - **A General Medicine:** Mon to Sat 8 am to 1 pm (Dr Tessa M.) and 4 pm to 8 pm (Dr Ajmal P.). Sun 8 am to 1 pm (duty doctor).
  - **B Paediatrics:** Mon to Sat 9 am to 1 pm; Mon, Wed, Fri 5 pm to 7 pm. Sun 9 am to 12 noon.
  - **C Obstetrics and Gynaecology:** Mon, Tue, Thu, Fri 10 am to 1 pm; Sat 4 pm to 7 pm.
  - **D Orthopaedics:** Mon, Wed, Sat 9 am to 12 noon; Tue, Thu 5 pm to 8 pm.
  - **E ENT:** Tue, Thu, Sat 10 am to 1 pm.
  - **F Dermatology:** Mon, Wed, Fri 4 pm to 7 pm.
  - **G Diabetes and Thyroid:** Mon to Sat 8 am to 11 am. (Review c1: the 7.30 am start fell before the stated 8 am OP opening; fasting samples still start at 7 am in the lab.)
  - **H Cardiology:** Tue and Fri 10 am to 1 pm.
  - **I Dental:** Mon to Sat 9 am to 1 pm and 3 pm to 7 pm.
  - **J Physiotherapy:** Mon to Sat 8 am to 12 noon and 3 pm to 7 pm.
- Note under the board, English and Malayalam: "Sunday: General Medicine and Paediatrics only, mornings." / "ഞായറാഴ്ച രാവിലെ ജനറൽ മെഡിസിനും കുട്ടികളുടെ വിഭാഗവും മാത്രം."
- Consultation fees, as a plain line (NMC guidance permits a factual declaration of consultation fees): "Consultation: General Medicine ₹350. Specialist departments ₹500. Dental and physiotherapy first assessment ₹400. A review for the same concern within 7 days has no consultation fee. Tests, scans and medicines are billed separately at the counter, with a printed bill." No procedure or treatment prices anywhere.

### Doctors (ഡോക്ടർമാർ)
- **Headline:** "The doctors, and when to find them"
- Intro: "A directory, not an advertisement: names, departments and OP days. Qualifications and registration details are shown in full on a live site."
- Profile layout, one card per doctor, in a three-column grid (one column on phones). **No photographs of doctors** (in line with NMC guidance on photographs used for promotion); each card instead has a clay block with the department letter.
  - Name (fictional), department, OP days and hours (pulled from the timetable data so they always match), languages spoken (for example "Malayalam, English, Tamil").
  - Labelled gaps, styled as a neat form row with a dashed rule: one row, "Qualifications and registration number: listed here on a live site" (merged into one row in review c1).
  - Button: "Request with this doctor" (pre-fills the form).
- Physiotherapist card says "Physiotherapist" in place of "Dr" and has the same labelled gaps.

### Lab, pharmacy and imaging (ലാബ്, ഫാർമസി, സ്കാനിംഗ്)
- **Headline:** "Tests and medicines, on the ground floor"
- Three solid blocks side by side (stacked on phones), each with a photograph above:
  - **Lab (lab photograph):** "Mon to Sat 7 am to 8 pm. Sun 7 am to 12 noon. Fasting samples from 7 am. Most routine reports the same evening, on paper and by WhatsApp if you ask for it." Malayalam note: "ഉപവാസം ആവശ്യമുള്ള പരിശോധനകൾക്ക് ലാബ് മുൻകൂട്ടി അറിയിക്കും." (The lab tells you in advance when a test needs fasting.)
  - **Pharmacy (pharmacy photograph):** "Every day 7.30 am to 10 pm, Sundays included. Bring your prescription from any doctor. We give a printed bill with every purchase." Malayalam: "ഫാർമസി എല്ലാ ദിവസവും രാവിലെ 7.30 മുതൽ രാത്രി 10 വരെ."
  - **Imaging and heart tests:** "X-ray and ECG: Mon to Sat 8 am to 8 pm. Ultrasound and echo: by appointment, Mon to Sat 9 am to 5 pm. A doctor's request is needed for any scan." Malayalam: "അൾട്രാസൗണ്ട്, എക്കോ: മുൻകൂട്ടി സമയം എടുക്കണം."
- Each block shows a live "Open now" or "Closed" line.

### Request an appointment (അപ്പോയിന്റ്മെന്റ് അപേക്ഷ)
- **Headline:** "Ask for a slot. We call you back to confirm."
- Lead, English and Malayalam, in a leaf-ink bordered note at the top of the form: "This is a request, not a confirmed booking. The desk calls or WhatsApps you within OP hours, usually within two hours, to give you a time." / "ഇതൊരു അപേക്ഷ മാത്രമാണ്. സമയം ഉറപ്പിക്കാൻ ഞങ്ങൾ ഫോണിലോ വാട്സ്ആപ്പിലോ ബന്ധപ്പെടും."
- Form (no action attribute; the kit intercepts submit): patient's name; mobile number; "Reach me on" (phone call, WhatsApp); department (select A to J); doctor (optional, filtered by department); preferred day (next 7 days, with "No OP" days disabled for the chosen department); morning or evening; "First visit to Thelima?" (yes or no); "Booking for someone else?" (yes reveals "Your name and relationship"); short reason (optional, with the hint "A few words is enough. Please do not share detailed medical history here.").
- Consent line beside a required checkbox, linking to the privacy note: "I agree that Thelima may use these details only to arrange this appointment and contact me about it."
- The kit shows its own note on submit; the design also shows the intended confirmation state ("Request received. We will call or WhatsApp you to confirm.") in leaf-ink.
- Beside the form, a desk card: "Prefer to call? +91 00000 00000, 8 am to 8 pm. WhatsApp the same number." (kit blocks the links).

### Your first visit (ആദ്യ സന്ദർശനം)
- **Headline:** "What to bring on your first visit"
- Interactive checklist (ticks saved in localStorage, wrapped in try/catch, with "3 of 7 ready" progress):
  1. A photo ID: Aadhaar, passport, driving licence or any government ID.
  2. Earlier prescriptions and reports, including those from hospitals abroad, in any language.
  3. The medicines you take now, in their strips or bottles.
  4. Your insurance card or policy details, if you plan to claim.
  5. For children: the immunisation card.
  6. For antenatal visits: earlier scan reports and the antenatal card.
  7. Arrive 15 minutes early to register at the desk.
- Each item has a short Malayalam line beneath (for example "ഇപ്പോൾ കഴിക്കുന്ന മരുന്നുകൾ, സ്ട്രിപ്പോടെ").
- Reception photograph beside it. Caption: "The front desk. Registration takes about five minutes."

### Languages at the desk (ഭാഷകൾ)
- **Headline:** "Talk to us in your language"
- Copy: "Our front desk team speaks Malayalam, English, Hindi, Tamil and Bengali. One of us reads Arabic, which helps when you bring reports from a hospital in the Gulf. If you need someone for another language, tell us when you request a slot and we will try to arrange it."
- Displayed as a row of large type tiles, each greeting in its own script: നമസ്കാരം, Hello, नमस्ते, வணக்கம், নমস্কার, مرحبا. (Arabic tile labelled "reads reports" rather than "speaks", to stay accurate.)
- A short line for Gulf-returned patients: "Back from the Gulf? Bring your reports and the last prescription. The doctor will continue from there."

### Insurance and TPA (ഇൻഷുറൻസ്)
- **Headline:** "Insurance and TPA"
- A bordered neutral slot titled "Insurers and TPAs we work with" with three empty labelled lines: "Insurance companies", "Third-party administrators (TPA)", "Government health schemes", each reading "Listed here on a live site". Small note: "On a real clinic site this list comes from the clinic's current agreements and is kept up to date."
- Plain help copy beside the slot: "Most outpatient visits are paid at the counter and claimed afterwards. Our billing desk gives you an itemised bill and fills in the clinic's part of your claim form on the same day. Ask at the desk before your visit if you are not sure your policy covers outpatient care."
- No insurer or TPA names anywhere.

### Emergency and after hours (അടിയന്തര സാഹചര്യം)
- **Headline:** "In an emergency, do not wait for us"
- A solid clay block with ink text, the clearest note on the page, in English and Malayalam:
  - "Thelima is an outpatient clinic, not an emergency hospital. For chest pain, breathing difficulty, a serious injury, sudden weakness or loss of consciousness, call 112 or go straight to the nearest hospital casualty." (112 is India's national emergency response number, shown as plain text, not a link.)
  - "തെളിമ ഒരു ഒ.പി. ക്ലിനിക്കാണ്, അത്യാഹിത വിഭാഗമുള്ള ആശുപത്രിയല്ല. അടിയന്തര സാഹചര്യത്തിൽ 112-ൽ വിളിക്കുക, അല്ലെങ്കിൽ അടുത്തുള്ള ആശുപത്രിയുടെ കാഷ്വാലിറ്റിയിൽ എത്തുക."
- After-hours line in a smaller indigo panel: "For our own patients with a question about a report or a prescription after 8 pm, the duty nurse answers +91 00000 00000 until 10 pm. After 10 pm, please call again from 8 am, or use 112 in an emergency."

### Directions and parking (എങ്ങനെ എത്താം)
- **Headline:** "Finding us in Kadavanthra"
- Stylised SVG map in the site colours: the backwater to the west in pale lime, the main road lines, a metro line drawn as a dotted indigo line with a station dot labelled "Kadavanthra metro", the Vyttila hub to the south-east, and a clay pin labelled "Thelima". Review c1 redrew it so the metro runs along Sahodaran Ayyappan Road (Kadavanthra, Elamkulam, Vyttila), as it does in Kochi, with a dashed "6 min walk" from the station to the pin and no label crossing a line. No embedded map, no third-party tiles.
- Directions list:
  - "By metro: Kadavanthra station, then about 6 minutes on foot."
  - "From Vyttila Mobility Hub: about 10 minutes by auto or taxi."
  - "From Ernakulam South railway station: about 10 minutes by road."
  - "From Cochin International Airport: allow 75 minutes, more at peak hours."
- Parking: "Basement parking for 16 cars, free for patients. Two-wheeler parking along the side. A drop-off bay at the porch, a ramp at the side entrance and a wheelchair at the door: ask the security desk." Malayalam: "രോഗികൾക്ക് പാർക്കിംഗ് സൗജന്യം. റാമ്പും വീൽചെയറും ലഭ്യമാണ്."
- Address line: "Kadavanthra, Kochi, Kerala." (area and city only).

### Your details, and how we handle them (സ്വകാര്യത)
- **Headline:** "Your booking details stay with us"
- A short, plain privacy note in English with a Malayalam summary, set as a two-column note:
  - "When you request an appointment, we collect your name, mobile number, the department and day you chose, and any short reason you type. We use them only to arrange and confirm this appointment and to contact you about it."
  - "India's Digital Personal Data Protection Act, 2023 (No. 22 of 2023) says consent must be 'free, specific, informed, unconditional and unambiguous with a clear affirmative action' (section 6(1)), so the consent box is never ticked for you."
  - "You can withdraw your consent at any time, as easily as you gave it (section 6(4)). Tell the desk or reply to our message, and we stop using your request details."
  - "We protect what we hold with 'reasonable security safeguards to prevent personal data breach' (section 8(5)): booking details sit in a staff-only system, not in personal phones or group chats."
  - "We erase request details once they are no longer needed for the appointment, unless a law requires us to keep them (section 8(7)). Medical records made during your visit are kept as medical record rules require."
  - "You can ask for a summary of the personal data we hold about you (section 11) and ask us to correct or erase it (section 12). Our grievance contact: privacy@thelima.example." (section 13 gives you the right to a grievance channel.)
  - "This notice is available in English and Malayalam, as section 5(3) allows."
  - Link: "Read the Act (official text, Ministry of Electronics and Information Technology)" to `https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf`.
  - Malayalam summary: "നിങ്ങൾ നൽകുന്ന വിവരങ്ങൾ ഈ അപ്പോയിന്റ്മെന്റിന് മാത്രമേ ഉപയോഗിക്കൂ. എപ്പോൾ വേണമെങ്കിലും സമ്മതം പിൻവലിക്കാം."
- Source read for this brief: the Gazette of India Extraordinary copy of the Act hosted by MeitY (Act No. 22 of 2023, assent 11 August 2023), sections 5, 6, 8, 11, 12 and 13 read directly. The Act and the Digital Personal Data Protection Rules, 2025 come into force in phases (rules notified 13 November 2025, as reported); the page does not claim which phases apply.

### How we talk about care (a short note, not a section block)
- Placed above the footer as a single lime-wash band with small text: "This website gives practical information about the clinic: departments, timings, fees and how to visit. Nothing on it is medical advice. Please speak to a doctor about your own health. We do not publish success rates, patient testimonials or before-and-after pictures."

### CTA band
- Solid indigo block. **Headline:** "Need to see a doctor this week?" Sub with live text: "Today is Wednesday. General Medicine is in until 8 pm." (computed from the timetable and Kochi time). Buttons: "Request an appointment" and "See the OP board" (outline, lime-wash).
- Malayalam line: "ഈ ആഴ്ച ഡോക്ടറെ കാണണോ? അപേക്ഷ അയയ്ക്കൂ, ഞങ്ങൾ വിളിക്കാം."

### Footer
- Indigo-900. Mark and wordmark, tagline in English and Malayalam, three link columns (Clinic: Departments, OP timings, Doctors; Visit: First visit, Directions, Insurance; Help: Emergency, Privacy, Contact).
- Contact block: "Kadavanthra, Kochi, Kerala · +91 00000 00000 · desk@thelima.example". Hours summary.
- Small line: "Thelima Polyclinic is an outpatient clinic. In an emergency call 112."
- Honesty line: "Concept build by Marketlube. Thelima Polyclinic is a fictional brand: its people, prices and details are made up for this demo." linking to `/projects/clinic-website-kochi` (target="_top").

## 9. Features and interactions

- **Live open status** everywhere (header pill, today strip, lab, pharmacy, imaging, CTA), computed in the Asia/Kolkata time zone from one hours table in JS, so the page is right for a son in Dubai looking at 11 pm Gulf time.
- **OP board:** department filter chips (aria-pressed), today's column highlighted, desktop grid, phone day picker (radio group with arrow-key support), "No OP" empty cells, a "Next in" line per department ("Next OP: tomorrow 9 am").
- **Morning and evening toggle (review c1):** with "All departments" chosen, the session list shows one half of the day at a time (Morning or Evening, each with its count, aria-pressed), opening on the half that is still to come in Kochi time. The list only re-renders when a status changes, so the minute refresh never steals keyboard focus or repeats a screen reader announcement (the live region now covers only the list heading). On phones the cards drop the languages line and the department cards carry an icon "What we see" button (label kept for screen readers), which brought the phone page from 17,743 to about 15,900 px.
- **Department index:** expandable "What we see" lists (button, aria-expanded, aria-controls), keyboard friendly; selecting "Request here" pre-fills the form.
- **Doctor cards:** OP hours read from the same timetable data; "Request with this doctor" pre-fills department and doctor.
- **Appointment request form:** dependent selects (doctor filtered by department, days with no OP disabled), "booking for someone else" reveal, required consent, clear error messages tied with aria-describedby, a visible confirmation state. No action attribute, nothing sent.
- **First-visit checklist** with progress, saved in localStorage inside try/catch; works without storage.
- **Language order toggle** (English first or Malayalam first) with aria-pressed, remembered in localStorage (try/catch).
- **Mobile menu** with Esc, focus trap and focus return.
- **Motion** (GSAP 3.15 + ScrollTrigger + SplitText, Lenis 1.3.26), only under `prefers-reduced-motion: no-preference`: masked line reveal on the h1; the hero picture settles from a slight scale; the department letters rise in sequence like cards pinned to a board; timetable rows fade up once; the today column's clay highlight slides into place with a transform; photographs reveal behind a lime-wash curtain that scales away. Reduced motion: everything visible, Lenis off. Transform and opacity only.

## 10. Trust items and how they are handled honestly

| What a real clinic site shows | What this concept shows |
| --- | --- |
| NABH, NABL or JCI accreditation | Not shown. No accreditation of any kind is claimed. |
| Clinical establishment registration, licence numbers | Not shown. A real site would show these in the footer; here there is no number. |
| Doctors' qualifications and Travancore-Cochin or state council registration numbers | Labelled gaps on each doctor card: "Qualifications: listed here on a live site", "Registration council and number: listed here on a live site". |
| Doctor photographs | Not shown; clay letter blocks instead. This also follows the NMC guidance on doctors' photographs in promotion. |
| Patient testimonials, star ratings, review counts | Not shown anywhere. |
| Success rates, "number of patients treated", before-and-after pictures | Not shown. The "How we talk about care" band says so plainly. |
| "Best", "No. 1", "leading", "most trusted" | Not used. |
| Insurer and TPA logos, "empanelled with" lists | A neutral labelled slot, "Insurers and TPAs we work with: listed here on a live site". No insurer, TPA or scheme named. |
| Procedure or package prices | Not shown. Only consultation fees, which the guidance treats as a factual declaration. |
| Emergency services | The page states the clinic is not an emergency hospital and points to 112 and the nearest casualty. |
| Phone, WhatsApp, email | +91 00000 00000; desk@thelima.example and privacy@thelima.example. The kit blocks tel, mailto and WhatsApp links. |
| Address and map | Area and city only (Kadavanthra, Kochi). A stylised SVG map, no embedded map. |
| Booking | Clearly a request, confirmed by phone or WhatsApp; the form collects nothing. |
| Privacy | Plain note quoting the DPDP Act, 2023 official text with section numbers and the official MeitY link. |

**Regulatory note (NMC).** Reported text of the National Medical Commission's public notice of 6 October 2026, "Guidelines on Ethical Advertising and Public Communication" (Ethics and Medical Registration Board; reported by Medical Dialogues on 7 October 2026, to be read with the IMC (Professional Conduct, Etiquette and Ethics) Regulations, 2002, which the NMC re-adopted in August 2023 when it put its 2023 conduct regulations in abeyance), says doctors and institutions must not make comparative claims such as "best", "No.1", "leading", "most trusted", "top"; must not "display 'before and after' photographs"; must not "advertise either personal achievements or professional success rates"; must not carry "guarantees of cure or treatment outcome"; and must not use discounts, offers or "free procedures" to draw patients. It treats a hospital website directory listing "the names, recognised qualifications, specialties, registration details and availability" as patient information, and allows a "public declaration of consultation fees". Use of a doctor's photograph for promotion is not permitted. The official PDF on nmc.org.in could not be opened from this environment; the quotations above come from the reported text, and the site itself quotes none of it. The site follows the strictest reading: no doctor photographs, no claims, consultation fees only.

## 11. Images

All generated with Higgsfield (nano_banana_pro, 2k), photographic, 35 or 50 mm full-frame look, no text or logos, no patients' faces. Converted with `scripts/agent-tools/demo-images.mjs` into `public/demos/clinic-website-kochi/img/`.

1. **hero** (16:9, AVIF + WebP, 2752 x 1536): building front after rain, older man in a white mundu walking to the porch, seen from behind. Prompt: "Architectural documentary photograph of a calm modern three-storey neighbourhood polyclinic building in Kochi, Kerala, in clear early morning light just after rain. Lime-washed off-white walls with a soft green-grey tint, a deep shaded entrance porch, vertical teak wooden louvres on the upper floors, a low red laterite stone base and planter with ferns, a ramp with a plain steel handrail beside three wide steps, two coconut palms and a large rain tree at the edge of frame, wet dark asphalt road in the foreground reflecting the sky, an older man in a white mundu and shirt walking towards the entrance seen from behind with a cloth bag. No signboard on the building, blank facade above the porch. Soft humid tropical light, true to life colour, realistic concrete and plaster texture with faint monsoon staining. Shot on a full-frame camera with a 35 mm lens at eye level from across the road, straight verticals. No text, no signage, no letters, no logos, no number plates, no glow, no neon."
2. **reception** (3:2, cropped to 2440 x 1696): receptionist in a sage kurta writing in a register at an ash and indigo counter, patients on wooden benches seen from behind. Prompt: "Documentary interior photograph of the reception and waiting area of a small, clean neighbourhood polyclinic in Kochi, Kerala, mid-morning. A long low reception counter in pale ash wood with a solid deep indigo front panel, a Malayali woman receptionist in her thirties in a plain sage green uniform kurta with her hair tied back, seen in three-quarter view from behind as she writes in an appointment register, a desk telephone and a small potted plant on the counter. In the background wooden benches with a few seated people seen only from behind and out of focus, a tall window with louvres letting in soft daylight, terrazzo floor, lime-washed walls, a ceiling fan. Calm, orderly, warm. Full-frame camera, 35 mm lens, natural light, true to life colour, real textures, slight grain. No faces turned to camera, no readable text, no signage, no screens with text, no logos, no glow."
3. **consult** (4:5, 1856 x 2304, saturation eased to 0.8): empty consultation room with desk, stethoscope, wall BP monitor, couch with paper roll, clay curtain, basin, louvred window. Prompt: "Documentary interior photograph of an empty general medicine consultation room in a small polyclinic in Kochi, Kerala, morning. A plain wooden desk with a closed paper file, a simple stethoscope and a wall-mounted blood pressure monitor, two chairs facing the desk, an examination couch with a fresh white paper roll and a pale clay-coloured privacy curtain half drawn on a ceiling track, a hand-wash basin with a steel tap, a tall window with wooden louvres and a glimpse of green leaves outside, lime-washed walls, terrazzo floor. Soft directional daylight, clean and calm, lived-in not showroom. Full-frame camera, 35 mm lens at standing eye level, true to life colour, real textures, slight grain. No people, no readable text, no posters, no charts, no logos, no screens, no glow."
4. **lab** (3:2, 2528 x 1696): gloved hands placing a sample tube in a rack, centrifuge and microscope. Prompt: "Close documentary photograph of a clinical laboratory bench in a small polyclinic in Kochi, Kerala: a lab technician's hands in blue nitrile gloves placing a capped blood sample tube into a plain white tube rack, more tubes with plain coloured caps in the rack, a small benchtop centrifuge with its lid open, a microscope slightly out of focus, a white laminate bench top, a window with soft daylight to the side. The technician wears a plain white lab coat over a pale blue shirt, cropped at the chest so no face is visible. Clean, precise, calm. Full-frame camera, 50 mm lens, shallow depth of field, natural light, true to life colour, real textures. Hands natural and correctly formed with five fingers. No labels with writing, no readable text, no logos, no brand names on equipment, no screens, no glow."
5. **pharmacy** (4:3, cropped to 2400 x 1512): a pharmacist in a white coat over a sage kurta hands a paper packet across a worn counter to an older man; both faces cropped out. Prompt (second attempt): "Close documentary photograph across the counter of a small in-house pharmacy in a neighbourhood polyclinic in Kochi, Kerala, India, late afternoon. Framed tightly at counter level: only the hands and forearms of a Malayali woman pharmacist with brown skin, wearing a white coat over a plain sage green kurta sleeve and a thin black thread bracelet, sliding a small folded brown paper medicine packet across a pale ash wood counter towards the wrinkled brown hands of an older Malayali man in a white half-sleeve shirt, whose hand is visible at the frame edge. Behind, softly out of focus: simple white steel shelves with neat rows of plain white boxes with no printing, a teak-framed window with wooden louvres, a slow ceiling fan, lime-washed wall. Warm natural window light, Indian everyday interior, not a western pharmacy. Full-frame camera, 50 mm lens, shallow depth of field, true to life colour, real skin texture, slight grain. Hands natural and correctly formed with five fingers each. No faces, no readable text, no labels, no brand names, no logos, no signage, no screens, no glow."

### Image review log

- Hero: kept. Realistic monsoon staining on the plaster, louvres and laterite base read as Kochi; the man is seen from behind. One tiny blank plate by the door, unreadable.
- Reception: kept. Receptionist in profile (staff, not a patient), waiting patients only from behind. A desk calendar at the right edge carried tiny printing; cropped out (width 2528 to 2440).
- Consult: kept. The wall colour came out a strong lime green with slight tonal banding on the plain wall; saturation eased to 0.8 locally so it sits with the lime-wash palette. BP gauge dial numbers are tiny and not legible at web sizes.
- Lab: kept. Hands correct; tube labels and a sticker on the centrifuge carry faint pseudo-print, too small to read at any served size.
- Pharmacy, first render: **rejected**. The pharmacist was a European-looking man in a western pharmacy with a dropped office ceiling, and one shelf label had pseudo-lettering. Regenerated once with a Kerala setting and hands-only framing.
- Pharmacy, second render: kept. Both people's lower faces showed at the top edge; cropped 280 px off the top so no face is visible. Box labels on the out-of-focus shelves are blurred and unreadable.
- Credits: 6 nano_banana_pro jobs at 2 credits = 12 credits for this concept (5 kept, 1 rejected). The shared account read 184.37 before and 41.37 after, because other concept builds were running on the same account at the same time.

### Converted files (`public/demos/clinic-website-kochi/img/`)

| Name | Source size | Ratio | Widths | Use |
| --- | --- | --- | --- | --- |
| hero | 2752 x 1536 | 1.79 | 640, 1024, 1600, 2400 (WebP + AVIF) | Hero, fetchpriority high, preloaded |
| reception | 2440 x 1696 | 1.44 | 640, 1024, 1600, 2400 | Your first visit |
| consult | 1856 x 2304 | 0.81 | 640, 960, 1280, 1600 | Departments section (tall image beside the index) |
| lab | 2528 x 1696 | 1.49 | 640, 1024, 1600, 2400 | Lab block |
| pharmacy | 2400 x 1512 | 1.59 | 640, 1024, 1600, 2400 | Pharmacy block |
