# Concept c10: Hasik Engineering and Contracting (Muscat, Oman)

Write-up slug: `construction-company-website-muscat`. Demo folder: `public/demos/construction-company-website-muscat/`. Live URL: `/projects/construction-company-website-muscat/live`.

Hasik is a fictional brand. Its people, prices, projects, fleet and details are made up for this Marketlube concept build.

## 1. Brand

- **Name:** Hasik Engineering and Contracting (short form in the logo and copy: Hasik)
- **Arabic name:** حاسك للهندسة والمقاولات (logo lockup uses حاسك)
- **Name story:** Hasik is a small coastal settlement in Dhofar where the mountains run down to the sea, on the old frankincense coast. The name carries the three things the brand is built on: rock, coast and an old trading road.
- **Tagline:** Built where the mountains meet the sea.
- **Founded (fictional):** 2001, Muscat
- **Footprint (fictional):** head office in Ghala, Muscat; plant and fabrication yards in Sohar, Duqm and Salalah

### Name checks (27 Oct 2026, WebSearch)

| Candidate | Searches | Result |
| --- | --- | --- |
| Hasik | "Hasik" company; "Hasik" Oman construction or contracting or engineering or trading; "Hasik" engineering contracting Muscat; hasik.om or hasik.com; "Hasik Engineering" or "Hasik Contracting" or "Hasik Construction"; "Hasik" plus Dubai, Abu Dhabi, Saudi, Qatar, Kuwait, Bahrain, Kerala | **Chosen.** No business, school, contractor or rental firm of that name in the GCC or Kerala. The only same-name entity is a small Hungarian leisure centre (hasik.hu), unrelated and not a famous brand. No .om or .com use found. |
| Rasiya | "Rasiya" engineering contracting Oman | **Rejected.** Too close to Raissy Trading and Contracting (Saudi EPC contractor) and to the common Omani family name Al Raisi, which appears on a Muscat civil contractor listing. |
| Shisr | "Shisr" engineering contracting Oman | Cleared (no contractor found), but it is the site of the Ubar archaeological remains, so it reads as heritage rather than engineering. Kept as a backup. |
| Sayh | "Sayh Engineering" Oman | Cleared (only the Musandam village), but close to Al Sarh Engineering Consultants (Oman) in sound. Backup only. |

## 2. Audience

1. Procurement and project teams at public works clients, municipalities, ports and industrial estates who shortlist contractors and need to see sector depth, fleet and safety practice fast.
2. Developers and main contractors looking for a civil or marine subcontractor with its own plant.
3. Omani graduates, technicians and experienced site staff looking for a career, plus their families.
4. Suppliers and partners checking who Hasik is before a meeting.

## 3. Positioning

An Omani contractor that owns its plant, designs its own temporary works and grows its own site leaders. The site should feel like a serious engineering company with a sense of place: Hajar rock, Batinah coast, Dhofar hills. Not a glossy developer brochure, not a generic corporate template. It leads with built work and the ground it was built on.

## 4. Voice

Plain, exact and calm, like a good site engineer explaining a method statement. Short sentences, numbers where they help, verbs about doing. Confident without claims of being first or biggest. Local references (wadis, khareef, summer midday break, Batinah, Al Wusta) used naturally. British spelling.

## 5. Palette

| Hex | Role |
| --- | --- |
| `#EFE6D6` | Frankincense beige: page background, text on dark blocks |
| `#E3D6BF` | Limestone: secondary panels, card fills, map land |
| `#0F3D3E` | Deep teal: primary solid blocks (hero band, map, CTA), mark |
| `#0A2B2C` | Teal night: footer, header on scroll |
| `#A4472A` | Rust: accent, buttons, project pins, rules (5.2:1 on beige) |
| `#1C1A17` | Basalt ink: body text and headings |
| `#5E574C` | Wadi grey: secondary text (6.1:1 on beige) |
| `#8FB3AD` | Sea glass: map sea fill and small labels on teal only |

## 6. Fonts (Google Fonts, display=swap, preconnect)

- **Display:** Zilla Slab 600, 700. A sturdy slab with a printed, engineering-drawing feel for headings, numbers and the wordmark.
- **Text:** Archivo 400, 500, 600 (variable width axis not used). Clear grotesk for body, nav, tables and labels.
- **Arabic:** Reem Kufi 600, used only for the Arabic name in the logo and the footer lockup (lang="ar", dir="rtl").

## 7. Homepage sections and copy

### Header and nav
Sticky under the concept bar (top: var(--mlc-h)). Left: inline mark, wordmark "Hasik" in Zilla Slab 700, a thin rule, then حاسك in Reem Kufi. Nav: Sectors, Projects, Map, Capabilities, People, Safety, Careers. Right: rust button "Tender enquiry". Below 960 px a "Menu" button (aria-expanded, Esc closes, focus returns) opens a full-height teal panel with large slab links.

### 1. Hero
- Eyebrow: Engineering and contracting, Muscat, since 2001
- **H1:** Roads, harbours and buildings, built where the mountains meet the sea.
- Lead: Hasik plans and builds civil, building, industrial and marine works across Oman, from the Batinah coast to the Dhofar hills. Our own engineers, our own plant, our own people on site.
- Buttons: See our projects (anchor) and Send a tender enquiry (anchor to contact).
- Full-bleed photo: coastal viaduct under construction with the Hajar mountains behind.
- Fact strip on a teal band: 1,350 people on our payroll · 4 regional yards · 210 plant items we own and maintain · 25 years building in Oman.

### 2. Sectors: "Four kinds of ground. One way of working."
Intro: Most of Oman's work happens on rock, sand, wadi or sea. We organise around that, with a sector lead and a standing crew for each.
- **Buildings:** Schools, clinics, housing and civic buildings in reinforced concrete and steel. Scope: structure, envelope, MEP coordination, fit-out and handover.
- **Roads and infrastructure:** Mountain and coastal roads, wadi crossings, box culverts, utilities corridors and drainage. Scope: earthworks, rock cutting, pavement, structures and traffic management.
- **Industrial and energy support:** Pipe racks, steel structures, equipment foundations, tank bases and shutdown support for plants in Sohar and Duqm. Scope: civil works, fabrication, erection and maintenance crews.
- **Marine works:** Breakwaters, fishing harbours, quay walls, outfalls and shore protection. Scope: rock armour, precast units, dredging coordination and marine plant.
Interaction: four solid colour cards (alternating teal, limestone, rust, beige), each opens a photo and scope list. On desktop the photo swaps on hover or focus of the sector name.

### 3. Featured projects: "Recent work"
Filter buttons: All, Buildings, Roads, Industrial, Marine (GSAP Flip reorders cards; buttons have aria-pressed).
Projects (all fictional, regions named generally):
1. **Coastal link viaduct**, Muscat Governorate. Roads. 1.8 km of viaduct on 46 piers, precast beams erected over a live coast road. 2023 to 2025. Contract value OMR 31.4 million.
2. **Fishing harbour and breakwater**, Al Wusta. Marine. 920 m rock armour breakwater, 240 m quay and a slipway for local boats. 2022 to 2024. OMR 18.9 million.
3. **Mountain road upgrade**, Ad Dakhiliyah. Roads. 14 km widened to dual carriageway, 22 culverts, benched rock cuts up to 38 m. 2021 to 2024. OMR 26.2 million.
4. **Pipe rack and utilities package**, Sohar industrial area. Industrial. 3,400 tonnes of steel fabricated in our yard and erected on a live site. 2024 to 2025. OMR 12.7 million.
5. **Primary health centre and staff housing**, Al Batinah South. Buildings. A 4,200 m² clinic and 36 staff flats delivered in two phases. 2023 to 2025. OMR 9.6 million.
6. **Shore protection and outfall**, Dhofar. Marine. 1.1 km of revetment and a 600 m outfall built between two khareef seasons. 2022 to 2023. OMR 7.8 million.
Client type is described generally ("public works client", "port operator", "industrial tenant"), never a named organisation.

### 4. Project map: "Where we have built"
A stylised SVG map of Oman on a teal block: land in limestone, sea in sea glass, the Hajar range hinted with a few soft ridge lines, rust pins at the six project regions plus the four yards (square markers). Pins are buttons; selecting one (click, tap or keyboard) shows a panel with the project name, sector, year and a link to its card. A legend explains round pins (projects) and squares (yards). No embedded map.

### 5. Capabilities and equipment: "Engineering in house. Plant in our own yards."
Two columns.
- Engineering: Temporary works and formwork design · Survey, setting out and drone mapping · 3D coordination models for structures and services · Site materials lab for concrete, soils and asphalt testing · Planning and cost control with weekly look-ahead programmes.
- Equipment tabs (Earthmoving, Lifting, Paving and concrete, Marine) with a fleet table: Earthmoving: 46 excavators, 18 wheel loaders, 22 dozers and graders, 64 tippers. Lifting: 9 mobile cranes up to 220 t, 4 crawler cranes, 11 telehandlers. Paving and concrete: 3 batching plants, 6 asphalt pavers, 14 rollers, 21 transit mixers. Marine: 5 long-reach excavators, 2 flat-top barges, 1 multicat workboat. Numbers count up once on reveal.
- Note: Every machine is serviced in our Sohar, Duqm or Salalah workshop and tracked by hours, not by guesswork.

### 6. People and training: "We grow our own site leaders."
Copy: Most of our foremen and engineers started with us. The Hasik Site School takes a yearly intake of Omani graduates and technicians into an 18-month rotation across survey, structures, plant and safety, each with a named mentor on site. Experienced staff from across the region work beside them and teach as they build.
Three numbered points: 18-month site rotation · A mentor for every trainee · Paid courses in lifting, survey and supervision.
Photo: trainees learning a total station with a supervisor.
No Omanisation percentages or ministry claims; development is described as practice.

### 7. Safety and HSE: "Everyone goes home the way they came."
Six practices in a grid:
1. Stop work, no questions: anyone on site can stop a task that looks unsafe.
2. Toolbox talks every morning, in the languages the crew speaks.
3. Heat plan: we follow the summer midday break and add water, shade and rest rules of our own.
4. Lifting plans signed off for every crane lift, checked by a second engineer.
5. Marine work starts only after a sea state and weather check, with a rescue boat on standby.
6. Wadi watch: flash flood alerts go to every site supervisor's phone during the rain season.
Neutral credential slot: a bordered box labelled "Certifications and registrations" with the line "Listed here on a live site." No ISO badges, no safety award logos, no incident statistics.

### 8. Careers: "Build Oman with us."
Lead: We hire site engineers, surveyors, operators, foremen and graduates. Most roles are based on site, with a yard or office as home.
Open roles (accordion, keyboard usable): Site Engineer, Structures (Muscat) · Quantity Surveyor (Muscat) · Plant Mechanic (Sohar yard) · Marine Supervisor (Duqm) · Graduate Engineer, Site School intake 2027 (all regions). Each has 3 bullet duties and "Send your CV" (anchor to the careers form). A short form (name, role, email, message) with no action; the kit intercepts submit.

### 9. CTA band: "Have a tender, a site or a problem on the ground?"
On deep teal with the single, subtle topographic contour motif (thin beige lines at low opacity on one side only). Copy: Send us the drawings or the location. Our estimating team replies within two working days with questions, a site visit date or a price. Button: Send a tender enquiry.

### 10. Contact: "Talk to Hasik"
Form: name, company, email, sector (select), project location, expected start, message. No action attribute.
Details: Head office: Ghala, Muscat, Sultanate of Oman · Phone +968 0000 0000 · tenders@hasik.example · careers@hasik.example. Yards: Sohar, Duqm, Salalah (area only). Hours: Sunday to Thursday, 7:30 to 16:30.

### Footer
Teal night block: mark, wordmark and حاسك, short line "Engineering and contracting from Muscat since 2001", nav columns (Company, Work, Join), and the honesty line: "Concept build by Marketlube. Hasik is a fictional brand: its people, prices and details are made up for this demo." linking to /projects/construction-company-website-muscat (target="_top").

## 8. Features and interactions

- Lenis smooth scroll wired to ScrollTrigger; window.lenis exposed; off with reduced motion.
- Hero: SplitText line reveal on the H1 after fonts load; photo slow scale from 1.06 to 1.
- Header gains a solid teal night fill after the hero.
- Section headings: SplitText line reveals, once.
- Sector cards: hover or focus swaps the photo; on mobile they are a stacked list.
- Project filter with GSAP Flip, aria-pressed buttons, live region announcing the count.
- Map pins: buttons with aria-labels, a details panel (aria-live polite), arrow-free and fully keyboard usable.
- Fleet tabs: ARIA tablist with arrow-key navigation; numbers count up once.
- Careers accordion: native details and summary.
- Mobile menu: aria-expanded, Esc closes, focus trap light (focus returns to the button).
- Everything animated with transform and opacity only, inside gsap.matchMedia for prefers-reduced-motion: no-preference. Initial hidden states only behind an html.js-motion class set by an inline head script.

## 9. Trust items and how they are handled honestly

| What a real contractor site shows | What this concept shows |
| --- | --- |
| Client logos and named projects | Fictional project names with regions only, client type described generally |
| ISO 9001, 14001, 45001 certificates | A neutral "Certifications and registrations: listed here on a live site" slot |
| Commercial registration, contractor grade, Tender Board class | Not shown; covered by the same neutral slot |
| Safety awards, LTI-free hours | Described practices only (stop work, heat plan, lifting plans), no figures or awards |
| Testimonials | None |
| Omanisation percentage | Not shown; local talent development described as a practice (Site School) |
| Office address, phone, email | Area and city only, +968 0000 0000, addresses ending in .example |
| Map embed | Stylised SVG map drawn in the page |

## 10. Images (Higgsfield nano_banana_pro, 2k)

Shared suffix on every prompt: documentary photograph, full-frame camera, natural light, real textures, true to life colours, no text, signage, logos, badges, watermarks, readable number plates or brand marks, no glow or neon.

1. **hero** (16:9, hero, AVIF): Wide early-morning photograph of a new coastal road viaduct under construction near Muscat, where the dark brown Hajar mountains drop into a calm turquoise sea. Raw concrete piers and precast beams, one plain yellow mobile crane, scaffolding, three small distant workers in orange coveralls and white hard hats. Low golden light from the left, light haze, 35 mm lens from the shore.
2. **buildings** (4:5, sector card and people): Omani site engineer in his thirties, white hard hat, high visibility vest over a grey work shirt, holding a folded drawing on the third floor slab of a concrete frame in Muscat. Columns, rebar starter bars, timber formwork, warm afternoon light, mountains blurred behind. 50 mm, shallow depth of field.
3. **marine** (3:2, sector and project): Rock armour breakwater for a small fishing harbour on the Oman coast; a plain yellow long-reach excavator places a grey armour rock, deep teal sea, bare brown mountains behind, two workers at a safe distance. 35 mm.
4. **industrial** (3:2, sector and project): Open-sided steel fabrication yard in an Omani industrial area; a welder in leather apron and helmet works on a painted pipe-rack frame, stacked I-beams and pipe spools, gantry crane, warm evening side light, modest sparks. 35 mm.
5. **people** (4:3, people and training): Three young Omani trainees (two men, one woman in a dark hijab under her hard hat) in navy coveralls and vests learning a surveying total station from an older supervisor on a gravel yard in Muscat. Morning light, mountains blurred. 50 mm.
6. **roads** (3:2, sector and project): New mountain road through a benched rock cutting in the Hajar mountains; plain asphalt paver and roller laying fresh asphalt, layered brown and rust rock faces, a concrete box culvert over a dry wadi in the foreground, two workers. Late afternoon light. 35 mm.

### Project card photos (added in review, 27 Oct 2026)

The first build reused the sector photos on the project cards, so the same five pictures showed twice in a row. Each project card now has its own photo (nano_banana_pro, 3:2, 2k, same shared suffix), converted to WebP at 640, 1024 and 1600 wide:

7. **proj-viaduct:** a yellow mobile crane lifts a long precast beam onto a viaduct pier head by the sea, three workers in orange coveralls guiding it with tag lines, brown Hajar mountains behind.
8. **proj-harbour:** drone view of a small fishing harbour on the Al Wusta coast, a long curved rock armour breakwater around a calm teal basin, boats along a concrete quay and a slipway.
9. **proj-road:** a newly finished dual carriageway through tall benched rock cuts in Ad Dakhiliyah, crossing a dry wadi on a low culvert, two distant cars.
10. **proj-piperack:** a white crawler crane lowers a grey steel pipe-rack module onto foundations in Sohar, two ironworkers on a yellow scissor lift, pipe racks and a tank farm behind.
11. **proj-clinic:** a finished white single-storey health centre with a shaded colonnade and timber window screens, young date palms, a two-storey staff housing block behind.

## 11. Review notes (27 Oct 2026)

- CTA motif: the evenly spaced concentric rings read as a sonar or target, and they ran behind the CTA copy. Replaced with ten irregular, offset contour lines of one hill (two index contours drawn heavier), set to the right of the copy on desktop and below the button on phones.
- Map: the pipe rack (Sohar) and health centre (Al Batinah South) pins overlapped on phones; they are now spaced apart along the Batinah coast. Map labels are enlarged on phones so city names read at about 15 px. The Sohar label moved off the coastline.
- Contrast: small rust numbers on the limestone panels use the darker rust (#8C3A21, 5.3:1), the sector number and scope label on the rust card are full strength, and form placeholders are darker (4.7:1).
- Shore protection drawing: labels enlarged so they read at card size.
