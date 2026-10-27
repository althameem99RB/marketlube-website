# c09: Qirmiz, interior fit-out and contracting, Doha

Concept build by Marketlube. Qirmiz is a fictional brand: its people, projects, prices and details are made up for this demo.

- Demo folder: `public/demos/contracting-company-website-doha/` (index.html, English only; the Arabic brand name sits in the logo)
- Live URL: `/projects/contracting-company-website-doha/live`
- Mark: `public/demos/contracting-company-website-doha/mark.svg`
- Images: `public/demos/contracting-company-website-doha/img/` (raw files in the session scratchpad, `concepts/contracting-company-website-doha/raw/`)

## Brand

| | |
|---|---|
| Brand | Qirmiz (on the site: Qirmiz Interiors and Contracting) |
| Arabic name | قرمز (long form: قرمز للتصميم الداخلي والمقاولات) |
| Meaning | قرمز (qirmiz) is the classical Arabic word for kermes, the insect dye behind the deep red of old Gulf and Levant textiles. English took "crimson" and "carmine" from it. A fit-out firm whose house colour is that red, and whose trade is the finish on a surface, fits the name. |
| Tagline | Finished as carefully as it was drawn. |
| City | Doha, Qatar (studio in West Bay, joinery workshop in Birkat Al Awamer) |
| Fictional founding | 2012 |

### Name search (WebSearch, 27 Oct 2026)

| Candidate | Result |
|---|---|
| Zukhruf (زخرف, ornament) | Rejected. Zukhrof is a real Doha real estate group (Muntazah HQ), and مؤسسة زخرف للتجارة trades in Makkah. Zakhraf is an Omani woodcraft project. |
| Dahliz (دهليز, vestibule) | Rejected. No firm found, but "Dahleez" is a well-known Pakistani TV drama title, so the name reads as entertainment, not interiors. |
| **Qirmiz (قرمز, crimson)** | **Chosen.** No business, school, contractor or rental firm of this name in Qatar, the GCC or Kerala; results are only dictionary and etymology entries. The Turkish "kırmızı" (red) is a separate common word, not a brand. |

Searches that cleared Qirmiz:

1. `"Qirmiz"`: dictionary entries only (Rekhta, Wikipedia "Kermes (dye)", Etymonline "crimson"). No company.
2. `"Qirmiz" Doha Qatar`: only general Doha pages. No business.
3. `"Qirmiz" interiors`: generic red-interior articles (Dezeen lookbook). No firm.
4. `"Qirmiz" fit-out OR contracting OR joinery OR design`: unrelated UK and Australian joinery firms. No match.
5. `qirmiz.com OR qirmiz.qa OR "qirmiz interiors"`: no site or business found.
6. `"قرمز" ديكور OR مقاولات قطر`: Qatari contracting and decor news only. No firm named قرمز.
7. `"Qirmizi" OR "Kirmizi" interiors OR fit-out Qatar OR UAE OR Saudi`: no near-identical firm in the Gulf.
8. `"Qirmiz" Kerala OR Calicut OR Kuwait OR Oman OR Bahrain`: no business.

## Audience

1. Facilities and real estate heads at companies moving into or refreshing office floors in West Bay, Lusail and Msheireb.
2. Hotel owners, operators and F&B groups fitting out lounges, restaurants and guest floors.
3. Retail brands and mall tenants with a hard opening date.
4. Qatari families building or renovating a private villa who want one contractor for interiors, joinery and the MEP coordination behind them.
5. Interior designers and architects who need a contractor that builds their drawings without value-engineering the life out of them.
6. Site engineers, joiners, foremen and QS staff looking for work.

## Positioning

A boutique fit-out and joinery contractor for clients who care how a room is finished. Qirmiz is not the biggest contractor in Doha and does not try to be: it runs a limited number of projects at once, each with one project lead from survey to handover, and makes its own joinery in its own workshop. The promise is quality you can touch and a date you can plan around.

## Voice

Quiet, assured, precise. Short sentences, concrete nouns: veneer, reveal, shadow gap, hold point. Talks like a senior project lead walking a client round a site: no hype, numbers where a contractor gives numbers (square metres, weeks, millimetres), and a little warmth. British spelling. No em dashes, no superlatives.

## Palette

| Hex | Role |
|---|---|
| `#5B1621` | Qirmiz maroon: the brand colour, large solid blocks (services band, CTA band), the mark |
| `#120E0D` | Lacquer black: header on dark, footer, process section, body text on light |
| `#D8C3A0` | Champagne: accents on dark and maroon, rules, button fills on dark, the arch in the mark |
| `#F4EEE4` | Limestone: main light background |
| `#E6DACA` | Travertine: alternate light surface, cards, the timeline table |
| `#6B4A33` | Walnut: small accents, swatch labels, hover rules |
| `#6E625A` | Muted text on limestone (AA at body size, about 5.4:1) |

Champagne on maroon is about 7:1, limestone on black about 17:1. No gradients; colour is always a flat block.

## Fonts (Google Fonts, display=swap, preconnect)

- **Bodoni Moda** (opsz 6..96, weights 400, 500; italic 400): high-contrast display serif for headlines, the wordmark and large numbers. Set large and light, with tight leading.
- **Jost** (weights 300, 400, 500): light geometric sans for body, nav, labels and buttons. Body at 300 to 400, labels at 500 in small caps-style uppercase with wide tracking.
- **Amiri** (weight 400, Arabic subset): classical Naskh for the Arabic brand name قرمز in the logo and the footer.

## Logo

`mark.svg`: a maroon square holding a champagne arched double door (an arch frame split by a centre joint) standing on a threshold line: the finished doorway, the moment of handover. Two colours, no text, reads at 16 px as a favicon. The wordmark is "Qirmiz" in Bodoni Moda 500 with "قرمز" in Amiri beside it, separated by a thin champagne rule.

## Homepage sections (index.html)

### 1. Header and navigation
Sticky under the concept bar (`top: var(--mlc-h)`), transparent over the hero, turning limestone with black text after 80 px of scroll. Left: inline mark plus wordmark "Qirmiz | قرمز". Nav: Services, Work, Process, Materials, Careers, Contact. Right: button "Book a site visit". Mobile: a "Menu" button (aria-expanded) opens a full-screen maroon panel with the links in Bodoni at 2.4rem; Esc and link clicks close it; focus is trapped while open.

### 2. Hero
- Image: the finished hotel lounge (hero), full-bleed, slow scale from 1.06 to 1 on load.
- Eyebrow: "Interior fit-out and joinery, Doha"
- H1: "Finished as carefully as it was drawn."
- Lead: "Qirmiz takes offices, hotels, shops and private villas from bare shell to handover. One project lead, our own joinery workshop, and a programme you can plan your opening around."
- Buttons: "Start a project" (to contact), "See the work" (to portfolio).
- Foot strip (three practice facts, not claims): "One project lead from first survey to handover" / "Joinery made in our Birkat Al Awamer workshop" / "A written site report every Thursday".

### 3. Services (maroon block)
- Headline: "Six trades under one roof, one person answerable for all of them."
- Six items in a two- or three-column grid, each with a number, title, two lines and a "Typical programme" line:
  1. Office fit-out: "Reception, workspace, meeting rooms and the ceilings, partitions and services behind them. We work around landlord rules and building management in the towers of West Bay and Lusail." Typical programme: 10 to 16 weeks.
  2. Hospitality fit-out: "Lounges, restaurants, guest floors and majlis suites built to operator standards, with back-of-house that survives a full service." Typical programme: 12 to 20 weeks.
  3. Retail fit-out: "Shopfronts and interiors for mall units and street retail, planned backwards from your opening date and the mall's handover window." Typical programme: 6 to 10 weeks.
  4. Villa fit-out: "Majlis, family living, kitchens and suites for private homes. Discreet teams, protected floors, and one point of contact for the family." Typical programme: 16 to 28 weeks.
  5. Joinery: "Wall panelling, doors, wardrobes, reception desks and screens, made and finished in our own workshop and installed by the same joiners." Typical programme: 6 to 12 weeks.
  6. MEP coordination: "Lighting, power, air conditioning and fire services coordinated into one set of drawings before anything is cut, so the ceiling closes once."

### 4. Portfolio with before and after (limestone)
- Headline: "Same room. Fourteen weeks apart."
- Lead: "Drag the handle to see a West Bay office floor as we received it and as we handed it over."
- Before and after slider (before = shell-and-core floor, after = finished reception). Caption: "Office floor, West Bay. 1,150 m², shell to handover in 14 weeks. Reception desk in walnut and travertine, lacquered maroon wall panels with brass joints, oak slatted ceiling."
- Two further project cards: "Hotel lounge, Corniche. 640 m², 18 weeks. Fluted walnut wall, travertine floor, upholstered banquettes." (`lounge` image, a closer view of the same room, so the hero photo is not repeated) and "Private villa majlis, Al Waab. 210 m², 22 weeks. Limewash walls, walnut niche, carved timber screen." (villa image).
- Small note: "Projects shown are fictional, made for this concept."

### 5. Process (black block)
- Headline: "From first survey to the keys in your hand."
- Six steps in a horizontal scroller on desktop (vertical list on mobile), each with a week marker:
  1. Survey and brief (week 0 to 1): "We measure the space, photograph every service, and write your brief back to you in one page."
  2. Design and drawings (weeks 1 to 4): "Our designers, or yours. Either way we produce coordinated shop drawings and a fixed scope."
  3. Samples and approvals (weeks 3 to 5): "Physical samples on your table, landlord and authority submissions handled by us."
  4. Workshop and procurement (weeks 4 to 10): "Joinery goes into production in our workshop while long-lead items are ordered and tracked."
  5. Site works (weeks 5 to 13): "Partitions, MEP first fix, ceilings, finishes and joinery install, reported every Thursday."
  6. Snagging and handover (week 14): "We walk every room with you, close the snag list, hand over drawings and manuals, and stay on call for twelve months."

### 6. Materials and finishes (travertine)
- Headline: "Chosen by hand, in daylight."
- Lead: "Every project starts with a sample board. These are the finishes we come back to, and how we look after them in a Doha climate."
- Materials image on one side, interactive swatch row on the other: Travertine, American walnut, Brushed brass, Wool velvet, Bouclé, White oak, Verde marble. Selecting a swatch (button, aria-pressed) shows: where we use it, why, and care notes. Example, walnut: "Reception desks, wall panelling and doors. Stable once conditioned, and it darkens beautifully. We condition every veneer in the workshop for 72 hours before pressing."

### 7. Timelines and pricing guide (limestone)
- Headline: "How long it takes, and roughly what it costs."
- Interactive estimator: choose project type (office, hospitality, retail, villa) and drag area in m²; shows programme in weeks and an indicative fit-out band in QAR per m² and in total. Fictional bands: office QAR 1,450 to 2,600 per m²; hospitality QAR 2,800 to 4,800; retail QAR 1,900 to 3,400; villa QAR 2,200 to 4,200. Text: "A guide, not a quote. We give a fixed price after the survey."
- Static table under it for screen readers and no-JS: type, typical size, programme.

### 8. Safety and quality, as practices (black and travertine split)
- Headline: "Quality is a habit, not a certificate on the wall."
- Site image (villa site review).
- Practices list: "Toolbox talk on site every morning, in the crew's own language." / "Permits for hot works and work at height, signed before the work starts." / "Finished floors covered with protection board until the final clean." / "A full-size mock-up of every repeated detail before production." / "Hold points: no ceiling closes until MEP is tested and photographed." / "Thursday site report with photographs and the next week's plan." / "Snag list closed, with you, before we ask for the final payment."
- Neutral credential slot: label "Licences and classification", text "Listed here on a live site."

### 9. Workshop (maroon split with joinery image)
- Headline: "The workshop is half an hour from your site." (Birkat Al Awamer to West Bay is about 30 km by road, so "twenty minutes" was changed in review.)
- Copy: "Our joiners make the panelling, doors and desks they later install. When a wall needs a 3 mm shadow gap, the person who cut it is the person who fixes it." Three small facts: "Veneer conditioned 72 hours before pressing", "Every panel numbered to its drawing", "Finishing booth with controlled humidity".

### 10. Careers (limestone)
- Headline: "Build things you will want to visit later."
- Copy: "We hire site engineers, joiners and coordinators who take pride in the last millimetre. Fair rotas, decent accommodation, and a workshop that buys the right tools before you have to ask."
- Open roles list (fictional): Fit-out site engineer (Doha, full time); Joinery foreman (Birkat Al Awamer workshop); MEP coordinator (West Bay studio); Quantity surveyor (West Bay studio). Each row: "Apply" button that opens a small form (name, role, CV link) blocked by the kit. Email: careers@qirmiz.example.

### 11. CTA band (maroon)
- Headline: "Have a shell, a drawing or just a date?"
- Copy: "Tell us what you have. A project lead will call within one working day to arrange a site visit."
- Button: "Book a site visit".

### 12. Contact
- Headline: "Visit the studio, or we come to you."
- Form (no action): name, company, email, phone, area (m²), project type, location, handover month, message. On phones the short fields (phone and area, location and month) sit in pairs. Button "Send enquiry". The kit blocks submission.
- Details: phone +974 0000 0000, email hello@qirmiz.example, studio West Bay, Doha; workshop Birkat Al Awamer, Doha. Hours: Sunday to Thursday, 7:30 to 17:30.
- Stylised SVG map of Doha Bay: the crescent coast, three ring-road arcs, the Corniche along the bay, a dot for the West Bay studio on the north side and one for the Birkat Al Awamer workshop inland to the south, joined by a dashed route on land. No embed.

### 13. Footer (black)
Mark, "Qirmiz | قرمز", tagline, nav repeat, contact repeat, and the line: "Concept build by Marketlube. Qirmiz is a fictional brand: its people, prices and details are made up for this demo." linking to `/projects/contracting-company-website-doha` (target="_top").

## Features and interactions

- Before and after slider: a native `<input type="range">` overlaid on the two stacked images (clip-path on the after layer), keyboard arrows move 5 percent, visible handle, labels "Before" and "After".
- Material swatches: buttons with aria-pressed, a live region announces the material shown.
- Fit-out estimator: select plus range input with output element; numbers formatted as QAR with thousands separators.
- Process: horizontal pinned scroller on desktop via ScrollTrigger; a plain stacked list on mobile and with reduced motion.
- Motion is slow and refined: SplitText line reveals on headlines (1.1 s, power3.out), images unmask with a clip from the bottom, the hero scales gently. Lenis smooth scroll. Everything inside gsap.matchMedia for prefers-reduced-motion: no-preference; reduced motion shows everything at once and Lenis stays off.
- Mobile menu with aria-expanded, Esc to close, focus return to the button.

## Trust items and how they are handled honestly

| What a real fit-out site shows | What this concept shows |
|---|---|
| Client logos and testimonials | None. The portfolio describes fictional projects, labelled as fictional. |
| Awards and rankings | None. |
| Trade licence, CR number, contractor classification | A neutral slot: "Licences and classification: listed here on a live site." |
| ISO and safety certificates | Safety and quality described as daily practices instead. |
| Years and project counts | Only the fictional founding year in the footer copy; no project counts. |
| Phone, email, address | +974 0000 0000, hello@qirmiz.example and careers@qirmiz.example, areas only (West Bay, Birkat Al Awamer). |
| Map | A stylised SVG, no embed. |

## Images (Higgsfield nano_banana_pro, 2k, 8 images, 16 credits)

Shared look: full-frame camera, 35 or 50 mm lens, natural daylight, true-to-life colour, real textures, subtle grain, no text, logos, signage or glow.

1. `hero` (16:9, AVIF + WebP): "Editorial architectural interior photograph of a newly completed private hotel lounge in Doha, Qatar. Low wide sofas upholstered in deep maroon wool velvet, a long wall of fluted American walnut joinery with slim brushed champagne-brass reveals, honed beige travertine floor, a low travertine coffee table with a ceramic bowl, linen curtains half drawn, late afternoon desert sunlight falling in long soft shafts across the floor, calm and empty, no people."
2. `after` (3:2): "Finished corporate office reception on a high floor of a tower in West Bay, Doha. Long reception desk in dark walnut veneer with a honed travertine top, a feature wall of deep maroon lacquered panels with thin champagne-brass joints, a pale oak slatted ceiling, light grey stone floor, two oatmeal boucle armchairs, floor-to-ceiling windows with a hazy city view."
3. `before` (3:2, made from `after` as the reference image so the view matches): "The exact same room from the same camera position before the fit-out: bare shell-and-core floor, dusty slab with chalk setting-out lines, exposed ductwork, cable trays and sprinkler pipes, bare blockwork, a stack of plasterboard and a step ladder, temporary work lights."
4. `joinery` (4:5, cropped to remove a thin white border): "A South Asian joiner in his forties in a navy work shirt, canvas apron and clear safety glasses runs his palm along a walnut veneered panel on a workbench in a clean joinery workshop outside Doha; clamps and veneer stacks behind; daylight from clerestory windows; 50 mm, shallow depth of field."
5. `materials` (4:5): "Interior finish samples on a charcoal linen table: honed travertine, walnut veneer, a bar of brushed champagne brass, a folded maroon wool velvet, oatmeal boucle, pale oak and a dark green Verde marble tile, soft daylight from the left."
6. `site` (3:2, cropped to 2528 x 1340 to keep the focus on the drawing): "Villa fit-out site in Doha: a Qatari site manager in a white thobe and white hard hat and a South Asian site engineer in a dark blue coverall, plain hi-vis vest and hard hat review a printed floor plan on a trestle table in a double-height room with protection board on the floor and a scaffold tower behind."
7. `villa` (3:2): "Finished private villa majlis in Doha: low built-in seating in champagne linen with deep maroon bolsters, limewash walls, a tall arched niche lined in fluted walnut, a carved geometric timber screen filtering daylight, a cream wool rug on limestone, a walnut tray with a brass dallah and small cups."
8. `lounge` (4:3, added in review, made with `hero` as the reference image): "Same hotel lounge as the reference image, photographed from a different position: a closer three-quarter view of a long maroon wool velvet banquette against the fluted walnut wall with brass reveals, a small round travertine side table with a ceramic cup, late afternoon sun across the walnut."

All eight passed review: no warped hands or faces, no readable text or brand marks, no CGI sheen.

## Review round c (27 Oct 2026)

- The Corniche project card no longer repeats the hero photo; it uses a new closer view of the same lounge.
- Copy: the Thursday report was mentioned four times; the process lead and step 5 now say something new. The workshop distance is "half an hour", which matches the real drive. The careers line no longer says "accommodation that meets the rules".
- Accessibility: muted text on travertine was 4.3:1; it is now #5E534C (5.4:1). Placeholders darkened to 4.8:1.
- Phones: the page was over 18,000 px tall at 390 px. Process steps put the number beside the text, services, the guide cards and section padding are tighter, swatches sit in a two-column grid, the workshop and materials photos are square, short form fields pair up, and the hero buttons sit side by side.
- The before and after frame is taller on phones and both photos share one focal point, so the desk and windows stay in view. The caption rule now runs the full width.
- The map was redrawn as Doha Bay with the coast, the Corniche and ring roads in the right places.
- Motion: a re-split on resize no longer replays headline reveals, and the slider hint stops as soon as a visitor touches the handle.
