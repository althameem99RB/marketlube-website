# c08: Matanah, construction and contracting, Jeddah

Concept build by Marketlube. Matanah is a fictional brand: its people, projects, prices and details are made up for this demo.

- Demo folder: `public/demos/construction-company-website-jeddah/` (index.html in English, ar.html in Arabic, RTL)
- Live URL: `/projects/construction-company-website-jeddah/live`
- Mark: `public/demos/construction-company-website-jeddah/mark.svg`

## Brand

| | |
|---|---|
| Brand | Matanah (English legal-style name on the site: Matanah Contracting) |
| Arabic name | متانة للمقاولات (short form: متانة) |
| Meaning | متانة means solidity, firmness, structural strength: the quality you want in a slab, a frame and a contractor |
| Tagline (EN) | Built to hold. |
| Tagline (AR) | نبني ليدوم. |
| City | Jeddah, Saudi Arabia (head office in Al Rawdah district) |
| Fictional founding | 2009 |

### Name search (WebSearch, 27 Oct 2026)

Candidates and why they were kept or dropped:

| Candidate | Result |
|---|---|
| Thabat (ثبات) | Rejected. Thabat Construction Company is a large real Saudi contractor (formerly Al Muhaidib Contracting). |
| Watad (وتد) | Rejected. Watad is a Riyadh construction-materials marketplace, Rukn Watad General Contracting is registered with the Saudi Contractors Authority, and WATAD Engineering Consultants operates in Oman. |
| Rasiya (راسية) | Rejected. Al Rasiyat Real Estate Development is in Jeddah and Raissy Trading and Contracting is in Riyadh: too close. |
| Jalmud (جلمود) | Clear of businesses, but search engines read it as "Talmud". Rejected for this market. |
| Qawam (قوام) | Clear of businesses, but the near-identical Qur'anic term "qawwam" is a debated word. Held back. |
| **Matanah (متانة)** | **Chosen.** No business of this name in Saudi Arabia, the wider GCC or Kerala. The only English hits are "Mattanah", a biblical place name, which has no business use. |

Searches that cleared Matanah:

1. `"Matanah"`: only biblical place-name references (Mattanah), no company.
2. `"Matanah" Jeddah OR Riyadh OR Dubai OR Doha OR Kerala`: no company, school or firm.
3. `"Matanah" construction OR contracting Saudi`: no match on muqawil.org (Saudi Contractors Authority directory) or job boards; only unrelated names (Matar, Al Assaf).
4. `"متانة" شركة مقاولات جدة`: no Jeddah contractor named متانة.
5. `"Matana" OR "Matanah" construction company UAE Qatar Kuwait Oman Bahrain`: no match (closest: Amana, Rasana, unrelated spellings).
6. `matanah.com OR matanah.sa OR "متانة للمقاولات"`: no site or company found for those domains or that Arabic name.

## Audience

1. Developers, property owners and project managers commissioning commercial, residential and industrial buildings in Jeddah and the Makkah region.
2. Procurement and tender teams at public bodies, master developers and consultants who need a prequalification pack before they invite a bid.
3. Engineers, foremen and graduates (Saudi graduates especially) looking for site careers.
4. Specialist subcontractors and suppliers looking to work with a main contractor.

## Positioning

A Jeddah main contractor of the middle tier: big enough to self-perform concrete and steel on a 30-storey frame or a road interchange, close enough that the project director answers the phone. Matanah sells reliability, not glamour: honest programmes, documented safety practice, and a frame that is where the drawings say it is.

## Voice

Plain, measured, engineering-literate. Short declarative sentences. Numbers where a contractor would give numbers (floor areas, units, programme months), never boasts. Speaks to people who read drawings. Arabic copy is written for Saudi readers in clear Modern Standard Arabic, not translated word for word.

## Palette

| Hex | Role |
|---|---|
| `#1E2124` | Concrete black: text, dark blocks, the mark's ground |
| `#E4E1DB` | Poured concrete: page background |
| `#F3F1ED` | Cured concrete: raised surfaces, cards, form fields |
| `#9A9C98` | Aggregate grey: rules, borders, map land (not for text) |
| `#575B5E` | Formwork grey: secondary text (AA on both light greys) |
| `#0E5459` | Red Sea teal: primary colour blocks, links, sector bands (white text passes AA) |
| `#0A3D41` | Deep teal: footer, pressed states |
| `#F2C230` | Safety yellow: accent only, the CTA band, the mark, focus rings, active filter (always with concrete-black text) |

## Fonts (Google Fonts, display=swap)

- Display and body: **Archivo** (variable, wght 400 to 800, wdth 100 to 125). Headings use wdth 125 at weight 800 for the monumental, wide-set look; body at wdth 100, weight 400.
- Data labels, project numbers, spec sheets: **IBM Plex Mono** 400 and 500.
- Arabic: **Noto Kufi Arabic** 400 to 800, a geometric Kufi that matches the wide, heavy Archivo headings.

## Homepage sections (index.html; ar.html mirrors it in RTL)

### 0. Kit bar and header
Kit bar fixed on top ("Concept build by Marketlube. Matanah is not a real company."). Sticky header under it (`top: var(--mlc-h)`): inline mark plus the wordmark "MATANAH" in Archivo 125 width; nav: Sectors, Projects, Capabilities, Safety, Careers, Contact; language link "العربية"; button "Prequalification pack" (yellow). Mobile: menu button with aria-expanded, full-height concrete-black panel, Esc closes, focus returns to the button.

### 1. Hero
- Eyebrow (mono): `JEDDAH · SINCE 2009 · MAIN CONTRACTOR`
- H1 (very large, wide): **Built to hold.**
- Lede: "Matanah is a Jeddah contractor for commercial, residential, infrastructure and industrial work. We pour our own concrete, erect our own steel and keep a programme we can defend."
- CTAs: "See the projects" (teal), "Request a prequalification pack" (outline).
- Full-bleed photograph of a concrete frame on the coast at morning. A spec strip pinned to the bottom of the photo: `Projects handed over: 112` · `People on our payroll: 1,650` · `Concrete placed last year: 186,000 m³` · `Lost-time incident rate: listed here on a live site`.

### 2. Sectors: "Four kinds of ground."
Four solid colour blocks in a grid (teal, concrete black, cured concrete, teal), each with a number, a title and a scope list:
- 01 Commercial: offices, retail podiums, hotels, mixed use. "Frames up to 32 storeys, podium car parks, curtain wall coordination."
- 02 Residential: villa compounds, mid-rise apartment blocks, staff housing. "Repeatable details, honest finishes, handover by building, not by promise."
- 03 Infrastructure: roads, bridges, utility corridors, stormwater. "Interchanges and culverts for a city that floods once a year and builds all year."
- 04 Industrial: warehouses, logistics halls, light-industrial plants. "Steel portal frames, post-tensioned floors, slabs flat enough for high racking."

### 3. Projects index: "Work you can walk on."
Filter chips (All, Commercial, Residential, Infrastructure, Industrial) reorder the list with GSAP Flip. Large photography, one project per row on desktop with a sticky image; cards on mobile. Fictional, descriptive names, no clients:
- **Corniche Office Block**, Al Shati, Jeddah. Commercial. 24,600 m² gross, 6 floors plus 3 basements. 2024. Scope: structure, envelope, MEP coordination, fit-out shell.
- **North Jeddah Family Compound**, Obhur. Residential. 64 villas, community centre, landscape. 2023. Scope: design and build.
- **Coastal Road Interchange**, South Jeddah. Infrastructure. Two flyovers, 1.8 km of carriageway, stormwater box culverts. 2025. Scope: civil and structures.
- **Al Khumrah Logistics Hall**, Al Khumrah industrial area. Industrial. 38,000 m² steel portal hall, 14 m clear height. 2022. Scope: design and build.
- **Waterfront Tower Frame**, Obhur. Commercial. 32-storey core and frame, in progress, level 19 of 32. Scope: structure.
Each row: sector tag, area, size, year, scope, "Project sheet" link (opens an in-page detail panel; no downloads).

### 4. Capabilities: "What we do with our own hands."
A numbered spec list beside a dark block:
1. Pre-construction and estimating: value engineering, buildability reviews, a priced programme before the contract.
2. Concrete and structure: in-house formwork crews, post-tensioning, high-rise core jumpforms.
3. Structural steel: fabrication coordination, erection crews, crane planning.
4. MEP coordination: one coordinated model, one weekly clash meeting, one accountable engineer.
5. Infrastructure and civil: earthworks, utilities, bridges and culverts.
6. Handover: snagging by floor, as-built drawings, a 12-month defects period with a named engineer.
Plant strip (mono): "Tower cranes: 9 · Concrete pumps: 6 · Survey crews: 4".

### 5. How we deliver: "From survey peg to handover."
Five steps, horizontal on desktop (pinned scroll), stacked on mobile: Survey and site set-up, Substructure, Frame, Envelope and services, Handover and defects. Each with a duration range a client can expect on a mid-rise building ("3 to 5 weeks", written out).

### 6. Safety (HSE): "Everyone goes home."
Practices, not certificates:
- Toolbox talks every morning in Arabic, English, Urdu, Hindi, Bengali and Malayalam.
- Permit to work for hot work, lifting, excavation, work at height and confined spaces.
- A lift plan for every crane lift above routine, signed by the appointed person.
- Heat stress: water, shade and rest stations on every site; outdoor work stops in the summer midday hours, as the Kingdom's rules require, and heavy pours move to night shifts.
- Stop-work authority for every worker, with no penalty for using it.
- Near-miss reporting on paper and phone, reviewed every week by the project director.
Neutral slot: "Safety statistics and certifications: listed here on a live site."

### 7. Vision 2030 context: "Building for a decade of change."
"Saudi Vision 2030 has put housing, tourism, logistics and quality of life at the centre of national planning, and Jeddah is changing fast: new districts to the north, a renewed historic core, and a waterfront that keeps growing. For a contractor, that means more work, tighter programmes and higher expectations. We are investing in what that asks of us: Saudi engineers in site leadership, a local supply chain, and training that keeps pace." Small print: "Matanah is a private company and is not affiliated with any government programme or authority."
Three short facts (described generally, no figures attributed to the government): Saudi graduate programme, local suppliers first, night-shift pours.

### 8. People and careers: "Site people, not just staff."
Photograph of two engineers on site. Copy: "Our project teams are led from the site cabin, not the head office." Values: clear drawings, early warnings, clean sites. Open roles list (fictional): Site Engineer, Civil (Jeddah); Graduate Engineer Programme (for Saudi graduates); HSE Officer (Obhur); Quantity Surveyor; MEP Coordinator; Formwork Foreman. "Apply" opens a short form (blocked by the kit). careers@matanah.example.

### 9. Prequalification request: "Need our documents for a tender?"
Document picker (checkboxes with a live count, "4 documents selected"): Company profile, Organisation chart, Project reference list, HSE plan, Quality plan, Plant and equipment list, Audited financial statements (under NDA). Fields: company, your name, role, work email, project type, expected tender (a select: within a month, 1 to 3 months, 3 to 6 months, later). Submit "Request the pack" (no action; the kit shows its demo notice). Neutral slot beside it: "Affiliation and approvals: contractor classification and registration numbers are listed here on a live site."

### 10. CTA band (safety yellow)
"Have a site, a tender or a drawing set? Talk to our pre-construction team this week." Button: "Book a site visit" (scrolls to contact).

### 11. Contact
Head office: Al Rawdah district, Jeddah. Phone +966 11 000 0000. tenders@matanah.example, careers@matanah.example, hello@matanah.example. Hours: Sunday to Thursday, 7:30 to 16:30. A stylised SVG map of the Jeddah coastline with dots for the five project areas (no embed). Short contact form (blocked).

### 12. Footer (deep teal)
Mark and wordmark, tagline, column links, language switch, and the line: "Concept build by Marketlube. Matanah is a fictional brand: its people, prices and details are made up for this demo." linking to /projects/construction-company-website-jeddah (target="_top").

## Features and interactions

- SplitText line reveal on the hero h1 and section headings (mask: "lines", once).
- Hero photo: slow scale from 1.08 to 1 on load; spec strip counts up once.
- Projects index: filter chips with aria-pressed, GSAP Flip reorder; desktop rows swap a sticky photograph on hover and focus; mobile shows cards. "Project sheet" opens an accessible details panel (dialog with Esc and focus return).
- Delivery steps: pinned horizontal scroll on wide screens only (matchMedia), stacked list on mobile and with reduced motion.
- Prequalification picker: live selected count, keyboard usable checkboxes.
- Lenis smooth scroll only when motion is allowed; reduced motion shows everything with no transforms.
- Arabic page: full RTL, Noto Kufi Arabic, mirrored layout, Western digits kept for specs (common on Saudi corporate sites).

## Trust items and honest handling

| A real site would show | What the concept shows |
|---|---|
| Contractor classification, CR and VAT numbers | Neutral slot: "Affiliation and approvals: listed here on a live site." |
| ISO and HSE certificates, safety statistics | Practices described in words; slot "Safety statistics and certifications: listed here on a live site." |
| Client logos and client names | None. Projects are named by type and area only. |
| Testimonials, awards, rankings | None. |
| Government programme links | Vision 2030 described as general context with a non-affiliation line. |
| Phone, email, address | +966 11 000 0000, @matanah.example addresses, district and city only. |
| Map embed | Stylised SVG coastline. |

## Images (Higgsfield nano_banana_pro, 2k)

Shared style suffix: "Documentary architectural photograph, shot on a full-frame camera with a 35mm lens, natural light, true-to-life colour, real concrete and steel textures, subtle film grain. No text, no signage, no logos, no badges, no watermarks, no readable plates, no glow, no neon, not CGI."

1. `hero` (16:9, hero, AVIF): wide low-angle concrete frame under construction on the Jeddah coast, early morning, one tower crane, three small workers in yellow vests and white helmets, teal sea in the distance.
2. `commercial` (4:5, Corniche Office Block): completed mid-rise office building with pale precast fins, shaded colonnade, palms, late afternoon sun, a few people in modest clothes.
3. `residential` (3:2, North Jeddah Family Compound): low-rise villa compound street in light stone and white render, shade trees, late afternoon, no cars with plates.
4. `infrastructure` (3:2, Coastal Road Interchange): concrete flyover piers and precast girders under construction on a flat coastal plain, mobile crane, morning haze.
5. `industrial` (3:2, Al Khumrah Logistics Hall): steel portal frame warehouse under erection, workers on a boom lift in harnesses, clear sky.
6. `people` (4:5, careers and safety): a Saudi site engineer and a South Asian foreman reviewing printed drawings at a site table, hard hats and hi-vis vests, natural light.

Review notes (27 Oct): seven jobs, 14 credits. `infrastructure` first take rejected (girders hung below a pier cap, fake lettering on a vest and the pickup's tailgate); the kept take is a clean viaduct with no vehicles or people. `industrial` is cropped to the left 1560 x 1316 px of the frame to drop odd diagonal members and a vest with fake lettering (no workers in the kept crop). `people`: a small made-up emblem on the foreman's chest was painted out with plain fabric from the same coverall. Converted files: `public/demos/construction-company-website-jeddah/img/` (hero also as AVIF).

## Build (27 Oct 2026)

- Files: `index.html` (EN), `ar.html` (AR, RTL, Noto Kufi Arabic, Western digits), `styles.css` (shared, logical properties), `main.js` (shared; reads `lang`/`dir`).
- Signature interaction: projects index with sector chips (aria-pressed, GSAP Flip), a sticky photograph on desktop that follows hover, focus and scroll position, a swipe carousel under 1100 px, and an accessible project-sheet dialog (Esc, backdrop click, focus return). Sector blocks link straight into a pre-filtered index.
- Motion: SplitText line reveals (masks padded so Arabic dots below the line are not clipped), hero clip-path reveal with a slow scale, spec-strip count-up, staggered reveals with `once: true`, pinned horizontal delivery run at 1100 px and up only. Lenis and all motion are off with reduced motion; hidden states come only from the `.motion` class set in `<head>`.
- Honest handling as in the table above: three neutral slots (lost-time incident rate, safety statistics and certifications, affiliation and approvals), the Vision 2030 non-affiliation line, all-zero phone, `.example` emails, district-level addresses, SVG map.
- QA: EN b1 to b3, AR b1-ar to b3-ar. Final runs show no console errors, failed requests, other hosts, hidden content or overflow at 360 to 1440 px. The mobile full-page capture of the Arabic page is about 16,500 px tall, just over Chrome's capture limit, so the last few rows of the image repeat the top of the page; the page itself is complete.

## Creative review (27 Oct 2026, round c)

A second pass as creative director and QA lead, on fresh captures c1 (EN) and c1-ar (AR). Fixed:

- P-05 Waterfront Tower Frame reused the hero photograph. New image `tower` (4:5, nano_banana_pro): a coastal concrete tower frame with the core in a yellow jumpform, safety screens on the top floor and a tower crane. Now used for the P-05 card, the sticky stage and the project sheet.
- P-04 Al Khumrah Logistics Hall showed a small single-bay shed with odd purlins, which did not match "38,000 m², 14 m clear height". New image `industrial-hall` (3:2): a long, tall portal frame hall with half the roof sheeting on, a mobile crane and a scissor lift. The old `industrial-*` files are deleted.
- The Corniche Office Block photograph shows about six storeys, so its spec now reads 6 floors plus 3 basements (EN, AR and this brief).
- Mobile header: the menu button sat in the middle of the bar because a sibling rule cancelled its auto margin. It now sits at the far end (right in EN, left in AR).
- Mobile hero: the two buttons had unequal widths; both are full width under 560 px.
- Mobile sector blocks: the parallax pushed the big number into the sector title. The drift now runs only at 760 px and up, where the blocks have room.
- Forms: two-column fields were about 150 px wide on phones; fields now stack below 200 px per column. The month input (dashes placeholder in Chrome) is replaced by a select of tender windows.
- Arabic select arrows rendered as two broken triangles; the gradient order is fixed for RTL.
- Map: labels were 8 to 10 px on a phone; names, codes and the scale are larger, and the inland road no longer runs through the scale label.
- Mobile menu now keeps Tab focus inside the open panel (Esc still closes and returns focus).
- Arabic terminology: retail podiums are "منصّات تجزئة (بوديوم)", post-tensioned is "لاحقة الشد" (not "مسبقة الإجهاد", which reads as pre-tensioned), and jumpforms are "القوالب القافزة".
