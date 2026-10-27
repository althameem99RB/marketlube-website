# Concept c12: Mukhappu Homes (residential builder, Calicut)

Write-up slug: `builders-website-calicut`. Demo folder: `public/demos/builders-website-calicut/`. Live URL: `/projects/builders-website-calicut/live`.

Concept build by Marketlube. Mukhappu Homes is a fictional brand: its people, prices, projects and details are made up for this demo.

## Brand

- **Name:** Mukhappu Homes. Malayalam: മുഖപ്പ് ഹോംസ്.
- **Why it works:** a *mukhappu* is the decorated front gable of a traditional Kerala roof, the first thing you see of a house. It sounds like a family-run Calicut builder, it is easy to say in English and Malayalam, and it points at what the firm actually does: sloped roofs, laterite and teak, built for the rain.
- **Arabic name:** not needed (Kerala concept). Gulf readers are Malayali NRIs and read English and Malayalam.
- **Tagline:** Built for the rain. Built to stay.
- **Malayalam line (hero kicker):** മഴയറിഞ്ഞ് പണിത വീടുകൾ ("homes built knowing the rain").

### Name checks (WebSearch, 27 Oct 2026)

Proposed: **Mukhappu Homes** (chosen), **Chenkal Homes** (chenkal = laterite brick), **Kalthekku Builders** ("stone and teak").

| Query | Finding |
| --- | --- |
| `"Mukhappu" builders` | No business by this name. Fuzzy hits only (a Mukkam contractor in a D&B directory, Muthoot Housing, MK Builders Visakhapatnam). |
| `Mukhappu Homes Kozhikode Calicut` | No builder or project named Mukhappu. Results were Confident Group pages and Airbnb listings. |
| `mukhappu.com OR mukhappuhomes.com OR "mukhappu" construction company` | No domain or company found. Nearest is Muppa Constructions India Pvt Ltd (Hyderabad), a different name. |
| `"Mukhappu" Dubai OR UAE OR Qatar OR Saudi company` | No company in the GCC by this name. |
| `"Mukhappu" architects OR interiors OR developers Kerala` | No firm by this name. Other Kerala architecture firms only. |
| `"Chenkal Homes" OR "Chenkal Builders"` | No company, but Chenkal is a real village in Thiruvananthapuram district, so the name reads as a place. Not chosen. |
| `"Kalthekku" OR "Kallum Thekkum"` | No company found. Not chosen: harder to say for Gulf buyers and less specific. |
| `"Vettukal" builders Kerala` (rejected before shortlist) | Near-identical names exist (Vettukallil, a Wayanad residential construction business; Vettikkal in Ernakulam). Rejected. |

## Audience

1. Calicut families buying their first villa or a 2 or 3 BHK apartment, often moving out of a joint family home.
2. Malayali NRIs in the UAE, Qatar, Saudi Arabia, Oman, Kuwait and Bahrain buying or building a home back in Kozhikode district, who cannot visit the site more than once or twice a year.
3. Plot owners who already have land (often family land) and want one builder to design, get permissions and build.

## Positioning

A Calicut builder that builds for the climate first: sloped tiled roofs, laterite and teak, deep verandahs and courtyards, with a build sheet that lists every material and a payment plan tied to finished stages. Smaller than the big apartment developers, so the same engineer runs your site from footing to handover.

## Voice

Plain, warm and specific. Speaks like a site engineer who is proud of the work: names materials, sizes and stages, never hype. Short sentences. A few Malayalam words where a Calicut family would use them (*veedu*, *nadumuttam*, *kaavu*), always with the meaning clear from context. No em dashes, no "best", "leading" or "top".

## Palette

| Hex | Role |
| --- | --- |
| `#9E3B22` | Laterite red: primary colour blocks, buttons, the mark |
| `#6E2614` | Deep laterite: button hover, dark accent text |
| `#5A3A22` | Teak brown: secondary blocks (NRI band, specification header) |
| `#2A1C12` | Teak ink: body text, footer background |
| `#F6F1E8` | Lime white: page background, text on dark blocks |
| `#E9DFCF` | Sand: alternate section background, cards |
| `#C9B79C` | Line: rules, floor plan strokes on sand |
| `#3F5B3A` | Monsoon green: "Ready to move" status tag and progress fills only |

Contrast: teak ink on lime white about 15:1; lime white on laterite about 6.4:1; lime white on teak brown about 9:1; laterite on lime white about 6.4:1. All AA for body text.

## Fonts (Google Fonts, display=swap)

- **Fraunces** (opsz 9..144, weights 400, 500, 600; italic 400): warm serif display for headlines, numbers and the wordmark.
- **Anek Malayalam** (weights 400, 500, 600, wdth 100): clean sans for body and UI. It carries both Latin and Malayalam glyphs, so the Malayalam touches need no third family.

## Homepage sections (real copy)

### 1. Header and navigation
- Sticky under the kit bar (`top: var(--mlc-h)`), lime white with a hairline rule; turns solid on scroll.
- Left: inline mark plus wordmark "Mukhappu Homes" in Fraunces 600, with "മുഖപ്പ്" in small Anek Malayalam under it.
- Nav: Projects, Floor plans, Specifications, Build on your plot, For NRIs, Contact.
- Right: button "Book a site visit" (laterite block).
- Mobile: "Menu" button with `aria-expanded`, a full-height lime white panel with large Fraunces links, Esc and link click close it, focus returns to the button.

### 2. Hero
- Full-bleed photograph of a finished laterite and tile villa after rain, with a laterite colour block carrying the copy on the left (stacked under the photo on mobile).
- Kicker: "Villas, apartments and homes on your plot · Kozhikode" plus the Malayalam line മഴയറിഞ്ഞ് പണിത വീടുകൾ.
- **H1:** "Homes built for Kerala rain, and the families who live through it."
- Sub: "We design and build villas and apartments across Calicut: sloped tile roofs, laterite walls, teak where it counts, and a build sheet that names every material before you pay a rupee."
- Buttons: "See ongoing projects" (to #projects) and "Build on my plot" (to #plot).
- Facts strip: "Building in Calicut since 2009" · "38 homes handed over" · "4 sites under construction" · "One engineer per site, footing to keys".

### 3. Projects (ongoing and completed)
- **H2:** "On site now, and already lived in."
- Intro: "Every project lists its stage, its build sheet and its registration. Visit any site on a Saturday morning, with or without an appointment."
- Filter tabs (buttons with `aria-pressed`): All, Ongoing, Completed, Villas, Apartments. GSAP Flip animates the reorder.
- Cards (photo or plan thumbnail, name, area, type, size, price from, stage bar, RERA slot):
  1. **Ilanji Villas**, Chevayur. 9 villas, 3 and 4 BHK, 1,950 to 2,640 sq ft on 5 to 7 cent plots. From ₹1.28 Cr. Ongoing: roof slab on 6 of 9 villas, 62%. Handover from June 2027.
  2. **Kaavu Residences**, Malaparamba. 42 apartments over 7 floors, 2 and 3 BHK, 1,060 to 1,520 sq ft. From ₹68 L. Ongoing: structure up to floor 5, 41%. Handover March 2028.
  3. **Thodi Courtyard Homes**, Kunnamangalam. 6 courtyard villas, 4 BHK, 2,780 sq ft each. From ₹1.62 Cr. Ongoing: foundations and plinth, 18%.
  4. **Padippura Court**, West Hill. 32 apartments, 2 and 3 BHK. Completed and handed over, 2024. Two resale-free units left: "Ask about the last two".
  5. **Mandaram Villas**, Feroke. 7 villas, 3 BHK. Completed 2023, all handed over.
  6. **Nilavu Homes**, Eranhipalam. 12 apartments, 3 BHK. Completed 2022, all handed over.
- Every card has a neutral slot: "RERA registration · shown here on a live site" (no number). Completed cards add "Occupancy certificate · shown here on a live site".

### 4. Villas and apartments
- **H2:** "Two ways to live under a Kerala roof."
- Two solid colour blocks side by side (stacked on mobile):
  - **Villas** (laterite block): "Your own plot, your own gate. Our villas sit on 5 to 8 cent plots with a sit-out, a courtyard or an open-to-sky *nadumuttam*, and a sloped roof over a concrete slab for heat and rain. 3 and 4 BHK, 1,900 to 2,800 sq ft." Link: "See villa plans".
  - **Apartments** (teak block): "Close to the city, easy to lock and leave. Cross-ventilated 2 and 3 BHK homes with deep balconies, a rainwater tank for the building, covered parking and a caretaker on site. 1,050 to 1,550 sq ft." Link: "See apartment plans".
- Courtyard photograph between or beside the blocks.

### 5. Floor plans
- **H2:** "Read the plan before you read the brochure."
- Intro: "Every room is drawn to scale with its clear size. Switch between plans and units."
- Tabs (`role="tablist"`, arrow-key navigation): "Ilanji · 3 BHK villa, ground", "Ilanji · 3 BHK villa, first", "Kaavu · 2 BHK apartment".
- Each plan is an inline SVG line drawing (teak ink lines on sand): walls, door swings, windows, room labels and sizes (for example "Living 16'0\" × 13'6\""). Stroke-draw animation on reveal.
- Units toggle: ft / m (sizes switch; a `data-ft` and `data-m` pair on each label).
- Side panel: carpet area, built-up area, bedrooms, bathrooms, facing, "Download plan PDF" button (kit-safe: a button that shows a note it is a concept).

### 6. Specifications
- **H2:** "The build sheet, line by line."
- Intro: "This is what goes into every Mukhappu home unless you choose to upgrade. It is attached to your agreement."
- Accordion (buttons with `aria-expanded`), each opening a two-column list:
  - Structure: RCC frame designed for Seismic Zone III, M25 concrete, Fe 500D steel, soil test before design.
  - Walls: 20 cm laterite or solid concrete block outer walls, 10 cm inner, cement plaster with lime wash option.
  - Roof: RCC slab with a steel truss and clay tile roof above it, 60 cm overhangs, two-coat waterproofing on the slab.
  - Flooring: 80 × 80 cm vitrified tiles in living areas, anti-skid in bathrooms, granite on stairs, red oxide option for sit-outs.
  - Doors and windows: teak main door and frame, solid wood or WPC inner doors, aluminium or UPVC windows with mosquito mesh.
  - Kitchen: granite counter, stainless steel sink, a separate work area with its own exhaust point.
  - Bathrooms: concealed plumbing, CPVC lines, wall-hung closets, 2.1 m dado tiles.
  - Electrical: concealed copper wiring, modular switches, 3-phase supply, inverter point, EV-ready socket in parking.
  - Water: open well or borewell as the plot allows, rainwater harvesting pit, overhead and sump tanks.
  - Finishes: weatherproof exterior emulsion, interior emulsion over putty, one coat of termite treatment below the plinth.

### 7. Build on your plot (construction for your land)
- **H2:** "Have the land? We will build the house."
- Intro: "From a family plot in Kakkodi to a corner site in Nadakkavu: we survey it, design for it, get the permit drawings ready and build, with one fixed rate per square foot."
- Five steps with numbers in Fraunces: 1 Site visit and soil test. 2 Design with our architect, 3 rounds of changes. 3 Permit drawings and approvals filed with the local body. 4 Construction in 8 stages, photographed weekly. 5 Handover with an as-built drawing set and a 5-year structural warranty.
- Packages (three solid cards): Essential ₹2,150 per sq ft; Standard ₹2,450 per sq ft; Laterite and Teak ₹2,950 per sq ft, each with 4 to 5 lines of what changes.
- Estimator (interactive): built-up area slider (800 to 4,000 sq ft) and package radio group; shows "About ₹58.8 L" style figure and an 8-stage payment split. Note: "A guide, not a quote. Your quote follows the soil test and the design."

### 8. For NRIs in the Gulf
- Teak brown block with the site photograph.
- **H2:** "Building from Dubai, Doha or Riyadh? You will see every stage."
- Malayalam kicker: ദൂരെയിരുന്നും വീടു പണിയാം ("you can build a home from far away").
- Copy: "Most of our plot clients work in the Gulf. So we built the process around a phone screen and a Friday."
- Four items: "A video walkthrough at every stage, filmed by your site engineer." "A weekly photo report every Thursday evening, Gulf time." "Payments only when a stage is finished and you have seen it." "A video call on Fridays or after 7 pm Gulf time, in Malayalam or English."
- A mock "weekly update" card: "Week 23 · Ilanji Villa 4 · Roof truss fixed, tiles start Monday. 14 photos, 1 video." (styled as a printed site note, not an app screenshot).
- Small line: "We help with power of attorney paperwork and NRE or NRO account payments through your own bank. We do not hold your money."

### 9. Home loan help
- **H2:** "Help with the home loan, without the runaround."
- Copy described generally: "We prepare the document file banks ask for: approved plan, title and encumbrance papers, cost estimate and stage schedule. We work with the bank you choose, and we time each stage so the next disbursement is ready when the work is."
- Three points: documents ready in one file; stage certificates for disbursement; NRI loans explained in plain words.
- Small EMI guide (interactive): loan amount, interest rate you enter, years; shows monthly EMI. Note: "Rates are set by your bank. This is arithmetic, not an offer."

### 10. How we build (practices instead of credentials)
- **H2:** "What you can hold us to."
- Six practices in a grid: "The build sheet is part of your agreement." "Your site is open every Saturday, 9 am to 1 pm." "One engineer runs your site from footing to keys." "Waterproofing is tested with a 48-hour ponding test before tiles go on." "Nothing is hidden behind plaster without a photo first." "A 5-year structural warranty and a one-year snag visit."
- Neutral credential slot: "Registration, permits and approvals · listed on each project page on a live site".

### 11. CTA band: book a site visit
- Laterite block, full width.
- **H2:** "Come and stand in the house."
- Copy: "Pick a project and a Saturday. Our engineer will walk you through it, slab to roof. Coffee is on us."
- Form (no action; the kit blocks submit): project select, preferred date, name, phone, "I am in the Gulf, call me on video" checkbox, button "Request a visit".

### 12. Contact
- **H2:** "Find us in Calicut."
- Office: "Mavoor Road, Kozhikode, Kerala". Hours: "Mon to Sat, 9.30 am to 6 pm".
- Phone: +91 00000 00000. WhatsApp: same number (kit blocks it). Email: hello@mukhappuhomes.example. NRI desk: nri@mukhappuhomes.example.
- A stylised SVG map of Calicut: coastline, Mavoor Road and the six project areas as laterite dots with labels. No embedded map.

### 13. Footer
- Teak ink background. Mark and wordmark, the tagline, columns: Projects, Services (Villas, Apartments, Build on your plot, For NRIs, Home loan help), Company (How we build, Specifications, Contact).
- Line: "Concept build by Marketlube. Mukhappu Homes is a fictional brand: its people, prices and details are made up for this demo." with a link to `/projects/builders-website-calicut` (`target="_top"`).

## Features and interactions

- Lenis smooth scroll, GSAP ScrollTrigger reveals (`once: true`), SplitText line reveals on the h1 and h2s, all inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`. Reduced motion: no Lenis, nothing hidden.
- Hero: slow scale-down of the photograph on load, the laterite block slides in, facts count up.
- Project filter with GSAP Flip reordering and `aria-pressed` buttons; an `aria-live` count ("Showing 3 ongoing projects").
- Floor plan tabs with keyboard arrows, SVG stroke-draw, ft/m units toggle.
- Specifications accordion.
- Plot estimator and EMI guide: pure arithmetic, output in an `aria-live` region, Indian number format (lakh and crore).
- Mobile menu with `aria-expanded` and Esc.
- Site visit form blocked by the kit.

## Trust items and how they are handled honestly

| What a real builder site would show | What this concept shows |
| --- | --- |
| RERA registration numbers per project | "RERA registration · shown here on a live site", no number |
| Occupancy certificate, building permits | "Occupancy certificate · shown here on a live site" and "Registration, permits and approvals · listed on each project page on a live site" |
| Bank tie-up logos for home loans | General description of loan help, no bank names or logos |
| Customer testimonials and Google ratings | None. Practices the buyer can hold the builder to instead |
| Awards, ISO, CREDAI membership | None |
| Office address | Area and city only (Mavoor Road, Kozhikode) |
| Phone, WhatsApp, email | +91 00000 00000 and `.example` addresses; the kit blocks the links |
| Map | Stylised SVG, no embed |
| Handover counts and prices | The fictional brand's own numbers, labelled fictional in the footer |

## Images (Higgsfield nano_banana_pro, 2k)

| Name | Ratio | Use | Prompt (short form) |
| --- | --- | --- | --- |
| `hero` | 16:9 | Hero, full bleed | Newly completed contemporary Kerala villa in Kozhikode, two storeys, steep Mangalore tile roofs, laterite walls, teak louvered windows, white lime plaster, verandah with slim pillars, coconut palms, wet laterite paving after monsoon rain, late-afternoon light, 35 mm, no people, no text |
| `courtyard` | 4:5 | Villas and apartments section | Open-to-sky nadumuttam in a modern Kerala home, rain falling into a sunken pebble courtyard with a frangipani, turned teak pillars, red oxide floor, tiled roof underside, 35 mm, no people |
| `apartments` | 4:5 | Kaavu Residences card, apartments block | Seven-floor apartment building in green Kozhikode, white plaster with laterite-coloured vertical bands, deep planted balconies, tiled roof canopy, coconut palms, morning haze, 35 mm, straight verticals |
| `site` | 3:2 | Build on your plot section | Malayali mason in cotton shirt and mundu setting a laterite block in mortar, supervisor with a rolled drawing behind, wooden scaffolding, morning sun, 50 mm f/2.8 |
| `nri` | 3:2 | NRI section | Young Malayali site engineer in a plain shirt filming a video walkthrough on a phone inside a half-finished villa, bare plaster walls, window openings with daylight, 35 mm, phone screen away from camera |
| `materials` | 4:5 | Specifications section | Still life of a cut laterite block, a planed teak plank, a clay roof tile and a red oxide floor sample on a lime-washed surface, soft window light, 50 mm |

| `thodi` | 4:3 | Thodi Courtyard Homes card | House site at plinth stage in Kunnamangalam: laterite foundation and plinth walls, steel column bars, stacked laterite blocks, mortar pan, palms and hills, wet red soil, 35 mm, no people |
| `padippura` | 4:3 | Padippura Court card | Completed white apartment building in West Hill, teak window frames, recessed balconies, broad tiled roof canopy, laterite compound wall and wooden gate, palms and a mango tree, 35 mm, no people |
| `mandaram` | 4:3 | Mandaram Villas card | Row of three finished two-storey villas on a wet lane in Feroke, clay tile gables, white plaster, laterite, teak louvres and gates, palms and banana plants, 35 mm, no people |
| `nilavu` | 4:3 | Nilavu Homes card | Cream apartment building in Eranhipalam with a hipped tile roof, teak balcony railings, stilt parking and a rainwater tank, frangipani and palms, evening light, 35 mm, no people |

Credits: 6 images at 2 credits each in the build, plus 4 card photos at 2 credits each in the review (20 in all).

## Build notes (homepage built 27 Oct 2026)

Files: `public/demos/builders-website-calicut/index.html`, `styles.css`, `main.js`. Changes from the brief, made so the fictional numbers add up:

- Facts strip: "38 project homes handed over" now matches the completed projects (Padippura Court 20 apartments with 2 left, Mandaram Villas 7, Nilavu Homes 13). "4 sites under construction" became "6 homes on clients' own plots, on site now", since the projects grid shows 3 ongoing projects.
- Padippura Court is 20 apartments (was 32). Nilavu Homes is 13 apartments (was 12). "Two resale-free units" reads as "Two units left, never lived in".
- The hero photo is captioned as a home built on a client's own plot in Kakkodi (handed over 2024), so it no longer doubles as a project card. The courtyard photo is captioned as a Mandaram villa, because Thodi is still at plinth stage.
- Review pass (c1 to c3): every project card except Ilanji now has its own photo (Kaavu, Thodi at plinth stage, Padippura, Mandaram row of villas, Nilavu with its rainwater tank), so no photo appears twice on the page (the mason photo now sits only in the plot section). Other review fixes: the hero kicker no longer leaves "Kozhikode" alone on a line, the site visit selects show their arrow again, the plans label the passage and hall and keep "Up" clear of the stair arrow, the plan tabs stack with rules on phones, the map labels are readable on phones and its muted labels pass AA, and the hero block wipe no longer waits for the fonts. Scroll reveals play once and never reverse, but use `toggleActions: "play none none none"` with a shown flag instead of `once: true`: several once triggers firing in one refresh (as on a reload part way down the page) made ScrollTrigger throw and left the contact heading and map hidden in a QA run. Ilanji, still under construction, keeps the architect's elevation drawing with a caption that says so.
- Thodi Courtyard Homes handover: "from December 2028" (the brief had none).
- Floor plans are generated in `main.js` from room data in feet (Ilanji ground and first, Kaavu 2 BHK type B), with whole-home figures 2,540 sq ft built-up and 2,080 sq ft carpet for the Ilanji 3 BHK.
- WhatsApp is shown as text ("the same number"), not as a wa.me link.
