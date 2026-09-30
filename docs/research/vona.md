# VONA School of Design: research note (case study input)

- **Topic:** VONA School of Design (https://vonasod.com), Kozhikode (Calicut). Input for the case study page and its brand-search plan.
- **Researcher:** vona-site agent. **Run date:** 30 Sep 2026 (all "checked" facts are as of this date).
- **Companion doc:** `docs/research/vona-videos.md` (vona-videos agent) covers the Drive folder, the two ad reels and the six muted previews. This doc covers the website, the brand, the search results and the page plan.
- **Founder's brief (verbatim, 30 Sep 2026):** "vona is a new brand, we did marketing for them, 45 days sprint, 50+ admissions, 1.5L in ads spent. real story. Worked with a tight deadline. We did meta ads, with highly converting creatives, that was our go to strategy, alongside, helping vona team with guidance on making their product better, by offering GCC placements for students who enrolled for the course, making students feel confident to join a brand, even though they were new to calicut. [...] Vona school of design, Vona sod. Their founder names includes nisamudeen who was our point of contact, and other 3, all four having their own firms, helping students gain practical knowledge https://vonasod.com/. [...] even if people search for their website our page should be coming there in the first page of google."

Legend: **[verified]** seen by the researcher on vonasod.com, its brochures, its public ads or search results on 30 Sep 2026 · **[founder-reported]** from the brief, not independently checked · **[inferred]** a reasonable reading that nothing states outright · **[ad copy]** VONA's own advertising claim, never our result.

**Copy warning.** Strings quoted from vonasod.com in this doc are verbatim and some contain VONA's own em dashes. Never paste a quoted string into our page; rewrite it without dashes.

---

## 0. TL;DR

- **What VONA is [verified]:** a new design school, "Vona School of Design Private Limited", at the **World Trade Centre Learning Park, HiLITE City, NH 66 Bypass, Thondayad, Kozhikode 673014**. It teaches architecture, interior design and "the built environment" through five programmes: Interior Design (flagship), Architecture Design, BIM Architecture, AI & Future Design (AI+FD) and short Finishing Courses.
- **Who founded it [verified]:** "four architectural firms: NDS, AVO, OZORA and DVA". The firm names, read from their logos on vonasod.com, are **Navex Design Studio (NDS), Alayam Vector Onset (AVO), Ozora Design Hub (OZORA) and Design Vihara Atelier (DVA)**. **No person is named anywhere on vonasod.com**, in its brochures or its JSON-LD. Nisamudeen is named only in the founder's brief.
- **The placement promise, in VONA's words [verified]:** "100% Placement Assistance: Direct pathways to top architectural firms across India and the Middle East" (Interior Design page), plus "a guaranteed 3-month industry internship". The site never says "GCC" or "Gulf". The ads do: "GCC" is on screen within the first 7 seconds of both reels, next to "₹1 Lakh Salary" / "1 Lakh Monthly salary" **[ad copy, see vona-videos.md]**.
- **Not published anywhere on the site:** fees, programme durations, eligibility, intake dates, faculty names. The ads add "12 Months", "3 Months Internship" and "10th Plustwo Degree" **[ad copy]**.
- **Age of the brand [verified + inferred]:** the company number (CIN U85499KL2025PTC099350) points to a 2025 incorporation in Kerala; brochure PDFs were made 30 Jun to 27 Jul 2026 (file metadata); every sitemap `lastmod` and all ten blog posts are dated **31 Jul 2026**, so the site most likely launched around then **[inferred]**.
- **Brand search today [verified, tool-limited]:** vonasod.com did **not** appear for any of the seven brand queries in the two indexes we could read (the research tool's US web index and Brave Search, India). The only VONA result anywhere was **its own Facebook hiring post** (#6 on Brave for "vona school of design"). "Vona" collides with a medicine brand, a US writers' workshop and a restaurant. Google India could not be checked (automated checks get a CAPTCHA). **Conclusion:** the brand SERP is nearly empty, so a well-built Marketlube page with the exact name in its URL, title, H1 and schema can realistically reach page 1 for "vona school of design" and its Calicut/Kozhikode variants, and probably for "vona sod" and "vona school of design reviews". Details in §11.
- **Proposed page:** `/case-studies/vona-school-of-design`, title *VONA School of Design, Calicut: Meta ads sprint* (47 characters, 60 with the suffix). Full plan in §12.
- **Assets made:** 10 `site-*.webp` captures + 2 logo files in `public/case-studies/vona/`, 0.90 MB in total (§10). The six ad previews in the same folder belong to the vona-videos agent.

---

## 1. The brief against what is public

| Brief says | What is public (30 Sep 2026) | What the page should do |
|---|---|---|
| "Vona school of design, Vona sod" | Running text and `<title>`s say **"Vona School of Design"**; the logo, brochures, ads and Facebook posts say **"VONA"** ("VONA School of Design", "VONA AI+FD"); the logo carries a ® mark. **"SoD" / "SOD" never appears**; it exists only inside the domain **vonasod.com**. The Meta advertiser name is "Vona school of design". | Lead with **"VONA School of Design"** (the logo and ads styling), use "VONA" after the first mention, show "vonasod.com" as visible text, and put "Vona School of Design", "VONA SoD" and "vonasod" in JSON-LD `alternateName` (confirm "VONA SoD" with the founder: VONA itself never writes it). |
| Founders: "nisamudeen [...] and other 3, all four having their own firms" | vonasod.com names **firms, not people**: NDS, AVO, OZORA, DVA. No founder, director or faculty name is published on the site, the brochures, the JSON-LD or the three visible ads. | Name **only Nisamudeen**, and only after the founder confirms spelling, title, firm and that he is happy to be named. Refer to the others as "the principals of the other three firms". Name the four **firms** freely (VONA publishes them). |
| "all four having their own firms" in Calicut (implied by "new to calicut") | Ozora Design Hub's own site gives **Kottakkal, Malappuram** as its address. Navex Design Studio presents as Calicut (its Facebook page). AVO and DVA locations were not confirmed. | Never say "four Calicut firms". Say "four working architecture and design firms". |
| "offering GCC placements for students who enrolled" | Site: "100% placement assistance", "Direct pathways to top architectural firms across India and the Middle East" (Interior Design page only). Ads: "GCC", "₹1 Lakh Salary", "High salary", "3 Months Guaranteed Live Internship" **[ad copy]**. | Describe our part as **advice on the offer** [founder-reported]. Quote VONA's wording as VONA's. Never restate salary figures, "guaranteed" or "100%" as facts in our own voice. |
| "helping students gain practical knowledge" | Consistent: live projects, site visits, studio critiques, mentorship "from active studios", a 3-month internship on the Interior programme. | Use freely, attributed to VONA's programme pages. |
| "new brand [...] new to calicut" | Consistent: 2025 incorporation, site live around 31 Jul 2026, Facebook page with a new-style ID, hiring faculty and admissions staff since Aug/Sep 2026. | Use. |
| "We did meta ads, with highly converting creatives" | The site has **no Meta Pixel and no analytics** in its HTML, and its Apply and Contact forms are `mailto:` forms ("This opens your email app"). So the sprint cannot have optimised for website conversions **[inferred]**; leads most likely came through Meta lead forms, WhatsApp or calls. | Ask the founder how leads were captured (§14) before writing the "lead handling" part. |
| "45 days sprint", "50+ admissions", "1.5L in ads spent" | Nothing public confirms or contradicts. The Ad Library shows ~42 ads matching "vona school of design" in India, but logged-out it rendered only three, all recruitment ads (§9). | Publish as **"Reported by our team"** with the source line the other case studies use. Derived figures labelled as derived (§13). |

---

## 2. The brand

### 2a. Names and entity [verified]
- **Brand:** VONA School of Design (logo: "VONA®" wordmark, a thin slash, "School of Design" set in two lines). Running text: "Vona School of Design". Blog: "The Vona Blog". AI programme: "Vona AI+FD".
- **Legal entity:** Vona School of Design Private Limited · CIN **U85499KL2025PTC099350** (the CIN format encodes Kerala and 2025 as the year of incorporation **[inferred from the format]**).
- **Tagline:** "Design. Technology. Future." (the home H1). Philosophy line: "Learn by creating. Learn by doing. Learn for the future." Positioning: "We are the next gen design school"; "A future-focused design institution dedicated to shaping creative professionals for the architecture, interior design and built environment industries."
- **About line:** "Vona School of Design was founded from the collaboration of four active architectural firms. We saw a gap between academic knowledge and real-world practice, and Vona was born to bridge that gap."
- **Vision:** "To become a leading design institution that inspires creativity, embraces innovation, and prepares future-ready professionals who shape the spaces and experiences of tomorrow."
- **Mission:** "To provide industry-relevant design education through practical learning, professional mentorship, technological integration, and creative exploration, empowering students to become confident design leaders."

### 2b. Visual identity [verified from style.css, the logo SVG and the pages]
- **Logo:** `https://vonasod.com/assets/vona%20logo.svg`, a single-colour vector (fill `#010101`), 1113.57 × 315.79 viewBox. We rendered white and black versions (§10).
- **Colours (CSS tokens):** dark `#111111`, light `#F5F5F5`, text grey `#666666` / `#A0A0A0`, brand accent **`#EF150C`** (a bright red). Each programme page overrides the accent: Interior `#A62B33`, Architecture `#EF150C`, BIM `#165C91`, AI+FD `#2A93B8`, Finishing `#DB0001`. WhatsApp green `#25D366` for the chat button.
- **Type:** headings **Inter**, body **DM Sans** (Google Fonts).
- **Look:** black-and-white architectural photography with red accents, rounded cards, a floating pill navigation, bento grids, a marquee strip. The home hero photo (a spiral atrium) looks like stock photography and the campus "Reception" image looks like a 3D render **[inferred]**; neither is labelled either way on the site.

### 2c. Location and contact [verified]
- **Campus:** World Trade Centre Learning Park, HiLITE City, National Highway 66, Bypass, Thondayad, Kozhikode, Kerala 673014. The site's own words: "The campus sits on National Highway 66 at Thondayad Bypass, inside HiLITE City, reachable from anywhere in Kozhikode and served by the city's main transport routes." Geo meta: 11.2588, 75.7804 (central Kozhikode, not the HiLITE City site **[inferred from the coordinates]**).
- **Contact:** an admissions phone/WhatsApp number and admin@vonasod.com are published (not reproduced here; the page does not need them).
- **Nearby:** HiLITE City is the same complex as HiLITE Business Park, where Marketlube and ReelsBuddy work **[inferred from docs/research/reelsbuddy.md; confirm before using as a detail]**.

### 2d. Social profiles
| Profile | Where it is referenced | Status on 30 Sep 2026 |
|---|---|---|
| Instagram `@vonaschoolofdesign` | JSON-LD `sameAs` | **Not confirmed:** a logged-out request returns Instagram's generic login shell, which it also serves for handles that don't exist |
| LinkedIn `/company/vona-school-of-design` | JSON-LD `sameAs` | **Returned HTTP 404 "Page not found"** to a logged-out request |
| Facebook page "Vona school of design" | Not linked from the site | `facebook.com/61588938817501`, the Meta advertiser; hiring posts and ads |
| YouTube | Footer label only | **No URL**: the footer's Instagram, LinkedIn and YouTube links all point to `#` |

### 2e. Who built the site
No credit on any page, in the HTML comments or in the code. Static HTML + GSAP 3.12 + Lenis, hosted on Hostinger (`server: LiteSpeed`, `platform: hostinger`). **Nothing suggests Marketlube built it, so the page must not claim the website.**

---

## 3. The founders and the four firms

| Mark | Full name (from the logo image on vonasod.com) | What we found | Location |
|---|---|---|---|
| NDS | **Navex Design Studio** | Facebook page "Navex Design Studio" (`/navexdesigners`), architecture and interiors, a Kozhikode residence among its posts | Calicut |
| AVO | **Alayam Vector Onset** | A firm "AVO Architects", described in search results as formerly "Alayam", 250+ projects, avoarchitects.com (its site failed TLS for us) **[inferred to be the same firm]** | Not confirmed |
| OZORA | **Ozora Design Hub** | ozoradesignhub.com: architecture, interiors and construction management; "climate-responsive design" | Kottakkal, Malappuram |
| DVA | **Design Vihara Atelier** | Instagram `@design_vihara_atelier` (search snippet: architecture, interior, landscape and product design, about 51K followers **[unverified snippet]**) | Not confirmed |

- **People:** none of the four firms' public pages we could read names a founder. Web searches for "Nisamudeen" with these firms found nothing. Which firm Nisamudeen leads, and the exact spelling (Nisamudeen, Nisamudheen), are open questions (§14).
- **Safe wording for our page:** "VONA was set up by four working architecture and design firms (Navex Design Studio, Alayam Vector Onset, Ozora Design Hub and Design Vihara Atelier), whose principals bring live projects and site exposure to the classroom. Our point of contact was Nisamudeen, one of the four founders." (second sentence only after the founder confirms.)

---

## 4. Programmes [verified]

Programme pages say "Academic Programs 2026". None publishes fees, duration, eligibility or intake dates; each has a "View Brochure" PDF (text-only checked: no fees, durations or names either).

| Programme (label on the site) | What it covers, in VONA's words | Software named | Extra |
|---|---|---|---|
| **Interior Design Program** (Flagship Programme) | Space planning, materials, lighting and 3D visualization, "closing with a 3-month industry internship". Curriculum: design fundamentals, space planning, residential, commercial interiors, furniture, materials & finishes, lighting, styling, design communication, client interaction, portfolio | AutoCAD, 3ds Max, SketchUp, V-Ray, Corona, Enscape, D5 Render, Coohom | "100% placement assistance", "guaranteed 3-month industry internship", "India and the Middle East", FAQ + Course schema. Calls itself a "diploma". Targets "best interior design courses in kerala" |
| **Architecture Design Program** (Core Programme) | Architectural planning, design development, construction fundamentals, visualization, professional communication; studio, site planning, working drawings, sustainable design | AutoCAD, 3ds Max, SketchUp, V-Ray, Corona, D5 Render, Coohom, Photoshop | Not a B.Arch; nothing on the site claims accreditation |
| **BIM Architecture Program** (Advanced Technology) | Revit, intelligent modelling, construction documentation, project coordination | Revit, AutoCAD, Autodesk BIM 360, SketchUp, Enscape, D5 Render, STAAD.Pro, Primavera P6 | "International Career Opportunities: Standards and workflows used by firms worldwide" |
| **Artificial Intelligence & Future Design (AI+FD)** (Emerging Technology) | "A collaborative atelier for artificial intelligence and human imagination": prompt engineering, generative design, AI visualization, digital storytelling | Tool categories only; the meta description names Midjourney | "The designers of tomorrow will not compete with AI" |
| **Finishing Courses** (Specialisation) | Short-term software and portfolio courses for students, graduates, working professionals, career changers | AutoCAD, 3ds Max, SketchUp, Revit, V-Ray, Enscape, D5 Render, Lumion, Corona, Coohom, Photoshop, Rhinoceros, Grasshopper, Twinmotion | "Flexible Learning Paths" |

From the ads only **[ad copy]**: "12 Months", "3 Months Internship", "10th Plustwo Degree" (who can join), "Interior", "Architecture Designing", "Admissions open". The ads promote the Interior and Architecture programmes only.

Admissions steps on /admissions.html: "01 We review your enquiry and get in touch · 02 A conversation about your background and goals · 03 Campus visit and portfolio discussion · 04 Programme confirmation and enrolment".

---

## 5. The placement promise, word for word

| Where | Exact wording |
|---|---|
| Interior page, "Why Vona" cards | "01 100% Placement Assistance: Direct pathways to top architectural firms across India and the Middle East." |
| Interior page, body | "With 100% placement assistance and a guaranteed 3-month industry internship, you graduate not just with a certificate, but with a professional portfolio ready for top-tier firms." |
| Interior page, FAQ + JSON-LD | "[...] providing 100% placement assistance and a mandatory 3-month industry internship." |
| Interior page, meta description | "[...] practical, industry-led training, 3D visualization, and 100% placement assistance." |
| Home and About | "Live Projects & Internships: Real client-based assignments and structured industry placement." · "Career Guidance: Mentorship and support from foundation learning through to placement." |
| BIM page | "International Career Opportunities: Standards and workflows used by firms worldwide." |
| Ads (both reels) **[ad copy]** | "GCC" · "₹1 Lakh Salary" / "1 Lakh Monthly salary" · "High salary" · "3 Months Guaranteed Live Internship" |

**How our page should say it:** "We pushed for one change to the offer before a rupee went on ads: placement support in the Gulf (GCC), where [...]" (our advice, founder-reported), then "VONA's site now promises 'placement assistance' with 'direct pathways to top architectural firms across India and the Middle East', and 'GCC' is on screen in the first seven seconds of both ads." No salary figure, no "guaranteed", no "100%" in our own sentences. Whether the Middle East line was added because of our advice is **not provable from public data**: ask the founder, or phrase it as sequence, not cause.

---

## 6. Campus [verified]

- /campus.html: "Experience Vona. Our campus at the World Trade Centre Learning Park is built as a working studio: open floors, critique space, computer labs and rooms designed for collaboration rather than lecturing." (their dash replaced here).
- 19-image tour with labels: Reception, Reception & Lounge, Reception Desk, Open Studio, Studio Floor, Studio Workstations, Studio Floor & Meeting Room, Design Studio, Computer Lab, Collaboration Table, Collaborative Seating, Discussion Pods, Breakout Lounge, City-View Study Bar, Study Counter, Seminar Room, Conference Room, Meeting Room, Amphitheatre Seating.
- Amenities: Library, Multipurpose Halls, Food Court, "Futuristic Lecture Halls", AI-integrated courses, design studios, computer labs, collaborative spaces. The library, lecture hall and food court tiles are captioned "HiLITE City Campus", which reads as the shared WTC Learning Park facilities **[inferred]**.
- Do not caption any VONA image as "VONA's campus" on our page unless it is a screenshot of their site captioned as such.

---

## 7. Page inventory (vonasod.com, 22 URLs from sitemap.xml + nav)

`robots.txt`: `User-agent: * / Allow: /` + sitemap. `sitemap.xml`: 22 URLs, every `lastmod` 2026-07-31, `changefreq` weekly. No `/sitemap_index.xml`. Brochures: `/assets/brochures/vona-{interior,architecture,bim,aifd,finishing}.pdf` (30 MB, 20 MB, 10.8 MB, 1.2 MB, 14.6 MB; Adobe Illustrator exports, 30 Jun to 27 Jul 2026).

| URL | Title (verbatim) | Meta description (verbatim) | H1 | Words | What it says |
|---|---|---|---|---|---|
| / | Vona School of Design — Design. Technology. Future. \| Kozhikode, Kerala | Vona School of Design, Kozhikode: a future-focused design institution for architecture, interior design and the built environment. Founded by four architectural firms — NDS, AVO, OZORA and DVA. | Design. Technology. Future. | ~470 | Hero logo + tagline; "We are the next gen design school"; four firm logos; amenity tiles; five programme cards; "Why choose Vona School of Design" (5 reasons); live projects marquee; apply CTA. JSON-LD EducationalOrganization + WebSite |
| /about.html | About — Vona School of Design \| Kozhikode, Kerala | Vona School of Design is a collaboration of four architectural firms — NDS, AVO, OZORA and DVA — bringing live projects, professional workflows and studio mentorship into design education. | Learn from where the world learns | ~785 | The four-firm story; vision and mission; "Why design as a career"; 9-stage career road map (foundation to "Consultant / Entrepreneur"); career roles |
| /courses.html | Programmes — Vona School of Design \| Kozhikode, Kerala | Five ways to build a design career at Vona School of Design. Interior Design, Architecture Design, BIM Architecture, AI & Future Design, and Finishing Courses. | Programmes | ~320 | "Academic Programs 2026"; the five cards; career pathways |
| /course-interior.html | The Best Interior Design Courses in Kerala \| Vona School of Design | Looking for the best interior design courses in Kerala? Vona School of Design in Kozhikode offers practical, industry-led training, 3D visualization, and 100% placement assistance. | Interior Design Program | ~800 | The flagship: curriculum, tools, 3-month internship, careers, "The #1 Interior Design Courses in Kerala", "consistently ranked #1", placement card, 2-question FAQ |
| /course-architecture.html | Architecture Design Program — Vona School of Design \| Kozhikode | Architecture Design Program at Vona School of Design, Kozhikode. Master architectural planning, design development, construction fundamentals and 3D visualization. | Architecture Design Program | ~430 | Curriculum (11 modules), tools, careers |
| /course-bim.html | BIM Architecture Program — Vona School of Design \| Kozhikode | Master BIM workflows and Revit at Vona School of Design, Kozhikode. Intelligent 3D modelling, construction documentation and project coordination. | BIM Architecture Program | ~430 | Curriculum (7 modules), tools, BIM careers |
| /course-aifd.html | Artificial Intelligence & Future Design (AI+FD) — Vona School of Design \| Kozhikode | AI & Future Design at Vona School of Design, Kozhikode. Generative design, prompt engineering, Midjourney and cutting-edge visualization workflows. | Artificial Intelligence & Future Design | ~670 | Curriculum (13 modules), AI tool categories, project types, AI careers |
| /course-finishing.html | Finishing Courses — Vona School of Design \| Kozhikode | Short-term, focused finishing courses at Vona School of Design, Kozhikode. Build software mastery and a professional portfolio to improve your employability. | Finishing Courses | ~430 | 14 tools, who it is for, careers |
| /campus.html | Campus & Amenities — Vona School of Design \| Kozhikode, Kerala | Explore the Vona School of Design campus at HiLITE City, Kozhikode. Featuring a futuristic lecture hall, extensive library, design labs, and food court. | Experience Vona | ~215 | 19-image tour, amenities, directions |
| /admissions.html | Apply — Vona School of Design \| Kozhikode, Kerala | Apply for architecture, interior design, BIM, AI, and finishing courses at Vona School of Design in Kozhikode, Kerala. Start your design career today. | Begin your design journey | ~215 | `mailto:` application form (name, email, phone, programme, message), 4 admissions steps |
| /contact.html | Contact — Vona School of Design \| Kozhikode, Kerala | (names the phone number and email) | Get in touch | ~165 | Phone, WhatsApp, email, address, registered entity + CIN, `mailto:` form, "we usually reply the same working day" |
| /blog.html | The Vona Blog \| Vona School of Design | Insights on architecture, interior design, BIM, and the future of creative technology. | The Vona Blog | ~300 | Index of 10 posts |
| 10 posts (/blog-*.html) | "{Post title} \| Vona School of Design" | One line each | Post title | 255 to 310 each | All "Published on July 31, 2026 • By Vona School of Design", identical `datePublished` timestamps. Topics: future of interior design in Kerala, how to become an architect in India, what is BIM, AI in architectural visualization, interior design careers in 2026, the design portfolio, skills for modern architects, sustainable interior trends, Revit vs AutoCAD, Kerala as a creative education hub |

---

## 8. Technical notes on vonasod.com (internal: never publish as criticism)

These are useful as "what's next" ideas we could offer VONA (they also help our brand-search plan, because Google trusts a brand SERP more when the brand's own site is indexed and consistent).

1. **Not visible in the indexes we could read** (US web index, Brave India) for its own name, two months after launch (§11).
2. **Interior page JSON-LD is invalid:** the `BreadcrumbList` `itemListElement` array is never closed, so the whole block (Course, Breadcrumb, FAQPage) fails to parse.
3. **`sameAs` points to a LinkedIn URL that returns 404**; the footer's Instagram, LinkedIn and YouTube links are `#` placeholders.
4. **No analytics or Meta Pixel**, and both forms are `mailto:` forms, so website enquiries are neither captured nor measured.
5. **Geo meta** gives central Kozhikode coordinates, not the HiLITE City campus.
6. **Mobile navigation** runs off the right edge at 390 px (the pill nav shows "Home About Programmes C...").
7. Blog posts are short (about 300 words) and all carry the same timestamp.
8. No Google Business Profile surfaced in any result we saw **[not checked directly: Google Maps needs a browser session]**.

---

## 9. Meta Ad Library snapshot (30 Sep 2026, logged out, India)

- Search "vona school of design" (exact phrase, India, all ads): **~42 results**. Logged out, only **three** rendered, all from the advertiser **"Vona school of design"** (`facebook.com/61588938817501`):
  - Active since **23 Aug 2026**: "We're Hiring: Academic Faculty! VONA School of Design is looking for passionate and experienced Academic Faculty to join our team." (Apply now, WhatsApp).
  - Two variants since **29 Sep 2026**: "We're Hiring | Admission Sales Executive": one for a full-time campus job ("HiLITE WTC Learning Park, Calicut"), one work-from-home (the latter already inactive). Both carry the admissions phone number.
- The page-ID view (`view_all_page_id=61588938817501`) returned "This advertiser isn't running ads in the selected country", so the Ad Library page ID differs from the profile ID **[inferred]**.
- **No admissions ads were visible.** In India, Meta's library shows logged-out users active ads only, so a sprint that has ended would not show **[inferred]**. The ~42 count suggests more ads exist than rendered.
- Reading: VONA is **hiring faculty and admissions staff** in Aug and Sep 2026, which fits a school that has taken in its first batch and is planning the next **[inferred]**. Usable in "What's next" only as "VONA's own job ads, September 2026", without the phone number.
- Evidence (scratchpad only, contains a phone number): `scratchpad/vona/adlib/kw-exact-full-top.png`, `kw-exact-full.txt`.

---

## 10. Screenshots and web-ready files

Raw captures (PNG, 1440 and 390 wide, fold and full page, for home, interior, about, campus and programmes) stay in `scratchpad/vona/shots/`. They are not in the repo: they are several MB each and the full-page ones show VONA's phone number in the footer. `docs/research/vona-shots/` was not created (it would not be gitignored).

Web-ready files in **`public/case-studies/vona/`** (sharp, WebP q80). Desktop captures are a 1440 × 900 viewport at 1.389× (so 2000 × 1250, the same size as the DiYES and ReelsBuddy heroes); phone captures are 390 × 844 at 3× (1170 × 2532, same as DiYES). Captured 30 Sep 2026.

| File | Pixels | Size | What it shows | Watch out | Suggested use |
|---|---|---|---|---|---|
| `site-home-desktop.webp` | 2000 × 1250 | 128 KB | Home hero: VONA logo, "Design. Technology. Future.", nav | Hero photo looks like stock; caption as a site capture only | `hero` |
| `site-home-mobile.webp` | 1170 × 2532 | 107 KB | Same on a phone | Nav runs off the right edge (their bug) | `heroSide` |
| `site-founding-firms-desktop.webp` | 1722 × 732 | 31 KB | About page "Founded by: Four Active Firms" with the four firm logos | None: no dashes, no claims | Chapter "The school" |
| `site-founding-firms-mobile.webp` | 1050 × 2094 | 54 KB | Same block on a phone | | `second` for that chapter |
| `site-placement-desktop.webp` | 1722 × 249 | 19 KB | Three cards: "100% Placement Assistance: Direct pathways to top architectural firms across India and the Middle East" · Studio-Based Learning · Industry-Standard Technology | A very wide strip; "100%" is VONA's claim, so the caption must attribute it | Chapter "The offer" (inline figure) |
| `site-placement-mobile.webp` | 1050 × 1596 | 45 KB | Same cards stacked on a phone | | Chapter "The offer" (main image on phones) |
| `site-programmes-desktop.webp` | 2000 × 1864 | 136 KB | Home "Five ways to build a design career" grid | **Contains em dashes** in VONA's copy (intro line, Interior and BIM cards) | Optional; prefer a text list of the five programmes |
| `site-interior-desktop.webp` | 2000 × 1250 | 67 KB | Interior Design Program hero | Shows VONA's pill "The best interior design course in Kerala" | Optional; never as our hero |
| `site-interior-mobile.webp` | 1170 × 2532 | 117 KB | Same on a phone | Same pill | Optional |
| `site-campus-desktop.webp` | 2000 × 1250 | 153 KB | Campus page top: "Experience Vona" and the reception image | **Contains an em dash** in VONA's intro sentence; reception image may be a render | Optional |
| `vona-logo-white.webp` | 800 × 227 | 10 KB | VONA logo, white on transparent | Rendered from their SVG | Hero or credits on the dark theme |
| `vona-logo-black.webp` | 800 × 227 | 12 KB | VONA logo, near-black (#111111) on transparent | | Light blocks |

Total for these 12 files: **0.90 MB**.

Draft captions and alt text (no dashes):

- Hero: caption "vonasod.com, September 2026" · alt "VONA School of Design website: Design. Technology. Future."
- heroSide: caption "The site on a phone" · alt "VONA School of Design homepage on a phone"
- Firms: caption "VONA's founders are four working firms" · alt "VONA School of Design about page: founded by four active firms, Navex Design Studio, Alayam Vector Onset, Ozora Design Hub and Design Vihara Atelier"
- Placement: caption "VONA's own wording on its Interior Design page" · alt "VONA's Interior Design page: placement assistance with direct pathways to architectural firms across India and the Middle East"

---

## 11. Brand search research (30 Sep 2026)

**Tools and limits.** (1) The WebSearch tool, a US-based web index. (2) Brave Search via curl with `country=in` and an Indian Accept-Language. (3) Google India could not be checked: earlier runs in this project hit a CAPTCHA and we did not retry. Bing returned bot-degraded junk (for `site:vonasod.com` it listed timeanddate.com pages), DuckDuckGo showed a CAPTCHA, and Brave rate-limited us (HTTP 429) after seven queries, so `vonasod.com` and `site:vonasod.com` on Brave are unread. **Treat this as indicative, not a Google ranking report.**

| Query | US index (WebSearch), page 1 | Brave (India), top results | VONA present? |
|---|---|---|---|
| vona school of design | VONA/Voices of Our Nations Arts Foundation (writers' workshop), a New England "Kenneth Vona Construction" feature, Syracuse School of Design, Wikipedia pages for other design schools, Virginia Tech, PolyU | Generic "school of design" pages (World University of Design, AUD Delhi, Acharya, UPES, Galgotias, IIT Jodhpur, DPU Pune); **#6: VONA's own Facebook hiring post** | Only the Facebook post (Brave #6). With a social-sites filter the US index also returned that post first |
| vona sod | A medical paper ("Vona et al." on SOD enzymes), Wikipedia "Sod" pages, x.com/vonapaws, a restaurant | V-SOD supplements, **"Vona" tablets and syrups on PharmEasy and MediBuddy** (a medicine brand), music by artists called Vona | No |
| vonasod | Hungarian word "vonásod", VONAS (a Manila film company), Vona's Restaurant (Oswego, NY), a Magic card | Reddit, Tripadvisor (Vona's Restaurant), LinkedIn "VONAS", Wiktionary, Indeed | No |
| vona school of design calicut | Cindrebay (Calicut page), Sulekha lists, Novatr "8 best interior design courses in Calicut", Dline, Vismayam VFX, Careers360 | Careers360 lists, University of Calicut admissions, Dline, Cindrebay, Collegedunia, Avani, KMCT, Vismayam, TargetStudy | No |
| vona school of design kozhikode | Wikipedia list of Kozhikode institutions, Avani (Facebook), Careers360, Cindrebay, Collegedunia, KMCT, Dline, Shiksha | KMCT, Collegedunia, Avani (site + Facebook), Dline (site + Facebook), a KMCT Hindu BrandHub article, IndiaMART, Shiksha, Telegraph Edugraph | No |
| vona design school kerala | KMCT blog, Cindrebay, Careers360, Collegedunia, IAD, IFTK, Shiksha, Vismayam | KSID, Shiksha, KASE, Collegedunia, Cindrebay, Jagran Josh, Vismayam, KMCT, Careers360 | No |
| vona school of design reviews | New England Home, Glassdoor "VONA", Niche and GradReports pages for US schools | Bangalore School of Design reviews (AmbitionBox, Shiksha), Vogue Institute reviews, Glassdoor, Vanas | No |
| "vonasod.com" | Indeed and Glassdoor "Vonas", Vona's Restaurant, Wikipedia disambiguations | Not read (HTTP 429) | No |
| Extra: vona school of design hilite city | VONA writers' foundation, other schools | Not run | No |

**What this means.**
1. The exact phrase "VONA School of Design" has almost no documents competing for it. Today even VONA's own site is absent from these two indexes; Google may well have it, since Google is usually faster, but we could not see.
2. "Vona" alone is crowded (a medicine brand in India, a US writers' programme, restaurants), so every signal on our page must carry the full name plus place: "VONA School of Design", "Kozhikode", "Calicut", "Kerala", "vonasod.com".
3. Local competitors that own the generic Calicut design-school SERP (Avani, KMCT, Cindrebay, Dline, the directories) do not target VONA's name, so they are no threat on brand queries.

**Which queries a Marketlube case study can realistically reach page 1 for (Google India, weeks after marketlube.in is live and the page is indexed):**

| Query | Realistic? | Why |
|---|---|---|
| vona school of design | **Yes, high** | Exact-match brand with a near-empty SERP. Expect vonasod.com #1 once Google indexes it, then its socials; a deep, well-linked page about the school fits in the top 10 |
| vona school of design calicut · vona school of design kozhikode | **Yes, high** | Same, and our title, H1 and copy carry both city names |
| vona design school kerala | **Yes, medium-high** | Needs "Kerala" in the description and body |
| vona sod | **Medium** | Ambiguous with "Vona" medicine and "SOD"; helped by visible "vonasod.com" text and `alternateName` "VONA SoD" |
| vonasod | **Medium** | Navigational to the domain; page 1 as a secondary result is plausible because few pages contain the string |
| vona school of design reviews | **Medium** | Low competition, but Google prefers review platforms once they exist. We must not add Review or AggregateRating markup; the page earns this honestly by answering "is it real, where is it, who runs it" |
| vona school of design fees / admission / courses | **Low, don't target** | Fees are not public; VONA's own pages should own admission intent |

**What the page needs to get there.**
- **URL** with the brand: `/case-studies/vona-school-of-design`.
- **Title and H1** both starting with "VONA School of Design" and both naming Calicut (house rule: title and H1 carry the same place).
- **Answer capsule** (server-rendered, under the H1) naming the school, HiLITE City, Kozhikode, the four founding firms and vonasod.com.
- **A factual "About VONA" block** in HTML text: the five programmes, the campus address in words, the four firms, the internship and placement wording (attributed), a link to vonasod.com. This is what a searcher for the brand needs, and what makes the page more than a sales story.
- **Schema:** the page's `Article` with `about` as an **`EducationalOrganization`** node: `name` "VONA School of Design", `alternateName` ["Vona School of Design", "VONA SoD", "vonasod"], `legalName` "Vona School of Design Private Limited", `url` https://vonasod.com/, `sameAs` [vonasod.com, instagram.com/vonaschoolofdesign, facebook.com/61588938817501], `address` (Kozhikode, Kerala, IN), `founder` as the four firms as `Organization` nodes. Today `articleJsonLd` only emits `about: { "@type": "Organization", name }` (src/lib/seo.ts line 330), so this needs a small extension. Plus `BreadcrumbList`. **No** Review, AggregateRating or VideoObject (the previews are muted cuts; D12).
- **Depth:** 1,600 to 2,000 unique words (§12), one H1, H2s phrased as questions.
- **Internal links:** from the /case-studies hub, the home case-study rail, `/industries/education`, `/services/performance-marketing` (Meta ads), `/services/social-media-marketing` and `/services/video-production` (the creatives), the founder's person page, `/work` if a VONA project card is added, and `llms.txt`. Anchor text: "VONA School of Design" (brand anchors are fine; they don't count against the 30% exact-match cap for service terms).
- **External mentions (the lever that matters most for a brand SERP):**
  1. Ask VONA to link to the case study from vonasod.com (a footer "Marketing partner: Marketlube" or a short news post on its blog).
  2. A LinkedIn post from our founder tagging VONA's page and Nisamudeen (with consent), and an Instagram/Facebook post from VONA sharing it.
  3. Help VONA fix its own brand SERP (Search Console and Bing Webmaster verification, the broken JSON-LD, the dead LinkedIn `sameAs`, the `#` social links, a Google Business Profile at the WTC Learning Park). A healthy brand SERP is one where Google shows several connected results, and our page is one of them.
- **Indexing:** the review copy is noindex. The page can only rank after the marketlube.in cutover; then submit it in Search Console and via IndexNow/Bing on day one.

---

## 12. Proposed page

### 12a. Identity
- **URL:** `/case-studies/vona-school-of-design` (slug carries the brand; images stay in `/case-studies/vona/`). Note: `docs/research/vona-videos.md` assumed `/case-studies/vona`; the lead should pick one. The long slug is the better search choice.
- **Title (seo.title):** `VONA School of Design, Calicut: Meta ads sprint` (47; 60 with " | Marketlube"). Alternative without the place: `VONA School of Design: admissions case study` (44; 57), but then the H1 must not name a place either.
- **Description (157):** `How Marketlube ran a 45-day Meta ads sprint for VONA School of Design, a new design school in Calicut, and helped shape its GCC placement offer for students.` Option with the result, labelled (150): `VONA School of Design, Calicut: 50+ admissions in 45 days from ₹1.5 lakh of Meta ads, as reported by our team. See the offer, the ads and what worked.`
- **H1:** name "VONA School of Design" + tagline `A 45-day Meta ads sprint for a new design school in Calicut` (59). Keep the reported number out of the H1 and title (the TasHeel precedent keeps founder-reported figures out of `tagline`, `oneLiner`, `seo` and `facts` unless labelled); it goes in the word tile, the capsule and the stats with its label.
- **Answer capsule (draft, 71 words):** "VONA School of Design is a new design school at the World Trade Centre Learning Park in HiLITE City, Kozhikode, set up by four working architecture and interior design firms. In a 45-day sprint in 2026 we ran its Meta ads on presenter-led video creatives and helped the VONA team shape its offer around placement support in the Gulf (GCC). Our team reports 50+ admissions from ₹1.5 lakh in ad spend." (Check "presenter-led video creatives" were ours: the brief says so; vona-videos.md says the Drive folder is our presenter-reel library.)
- **Facts strip:** Client: VONA School of Design, HiLITE City, Kozhikode · Founded by: four architecture and design firms (NDS, AVO, OZORA, DVA) · Programmes: Interior Design, Architecture Design, BIM, AI & Future Design, Finishing Courses · Our work: Meta ads, ad creatives, offer strategy · Sprint: 45 days, 2026.
- **Word tile:** big "50+", small "admissions in 45 days, reported by our team". Or, if the lead keeps reported figures out of the tile: big "45", small "days from first ad to a full sprint".
- **Colour:** VONA's Interior red **`#A62B33`** with white ink (contrast about 7:1). The brand red `#EF150C` gives only about 4.4:1 with white or near-black, so use it for large type only. Flat block, no gradient (Art direction v3).

### 12b. Outline (target 1,600 to 2,000 words of our own copy)

| # | Section (existing component) | H2 (question form) | Words | Visuals | Content |
|---|---|---|---|---|---|
| 0 | Hero | H1 as above | 70 capsule | `site-home-desktop.webp` + `site-home-mobile.webp`, logo white | Capsule, facts strip, word tile, link to vonasod.com |
| 1 | Chapter "The school" | What is VONA School of Design? | 250 | `site-founding-firms-desktop/mobile.webp` | Four working firms, why they started a school ("a gap between academic knowledge and real-world practice"), the WTC Learning Park campus, the five programmes as an HTML list |
| 2 | Chapter "The brief" | How do you fill a first batch in 45 days? | 200 | Flat tile: big "45", small "days, one budget of ₹1.5 lakh" | New brand, new to Calicut, a hard deadline, a fixed ad budget; the question every student and parent asks a new school: will this lead to a job? |
| 3 | Chapter "The offer" | Why did GCC placement support matter? | 250 | `site-placement-desktop.webp` (inline) / `site-placement-mobile.webp` | Our advice to the VONA team (founder-reported); the founders' firms as the practical backbone (site visits, live projects, the 3-month internship); VONA's own wording quoted and attributed |
| 4 | Chapter "The ads" (video tiles) | What did the Meta ads say? | 250 | vona-videos.md previews: #1 `gcc-placements` + #2 `site-visits-internship` as two big 9:16 tiles; #3 to #6 as a 2 × 2 strip | Presenter-led 9:16 video, keyword captions, the offer in the first seven seconds, one call to act. Attribute "₹1 Lakh salary" and similar lines to the ads, never restate them |
| 5 | Chapter "Trust" | How did a school nobody knew earn trust? | 200 | Optional `site-campus-desktop.webp` (em dash in image) or a tile "HiLITE · WTC Learning Park" | Practising architects as founders, a campus in a landmark Calicut address, practical training shown on screen, quick replies on WhatsApp (confirm lead handling first) |
| 6 | Stats + proof block | (proofTitle) "₹1.5 lakh, 45 days, 50+ admissions." | 100 | Stats row | Four stats (§13) with "Reported by our team" and the derived label; proofNote |
| 7 | Features "What we did" | (features.title) What we did for VONA | 120 | 3 groups | Strategy & offer · Ads & creatives · Leads & follow-up (after the founder confirms) |
| 8 | Chapter "What's next" | What comes after the first batch? | 150 | none | Conditional only: VONA's own job ads show it hiring faculty and admissions staff (Sep 2026); next intake; the search groundwork VONA could add (§8), offered, not claimed |
| 9 | CTA band | Launching a new institute or course? | 50 | | "We plan the offer, make the ads and run them, as one team in Calicut." |

Word budget: about 1,640 in the table plus captions and facts; add depth in chapters 1, 3 and 4 to reach 1,800 to 2,000.

### 12c. Records the lead will need
- **SEO-KEYWORDS.md row (the lint needs it):** `| /case-studies/vona-school-of-design | NEW | vona school of design | vona school of design calicut / kozhikode · vona design school kerala · vona sod · vonasod · vona school of design reviews · "vona case study" | VONA School of Design, Calicut: Meta ads sprint (47) | P1 (brand) | Client brand page. No Review/AggregateRating. Figures are "reported by our team"; derived cost per admission labelled. Links: hub, /industries/education, /services/performance-marketing, /services/video-production |`
- **case-studies.ts header note:** "VONA: sprint length, admissions and ad spend are founder-reported ('Reported by our team'); cost per admission is derived and labelled. Ads' salary and 'guaranteed' lines are VONA's ad copy, never restated. Only Nisamudeen is named (founder-given); the other founders are not named because VONA does not publish them. We did not build vonasod.com."
- **llms.txt line:** "VONA School of Design (Kozhikode): 45-day Meta ads sprint and offer strategy for a new design school; 50+ admissions on ₹1.5 lakh in ad spend, as reported by our team."
- **`industry`:** Education (`education`). **`services`:** performance-marketing, social-media-marketing (if the lead counts creatives there), video-production. **`markets`:** kerala, india.
- **Dates:** `published`/`modified` = the real publish date. Do not invent sprint start and end dates (§14).

---

## 13. Numbers and labels

| Figure | Value | Label on the page | Source line |
|---|---|---|---|
| Sprint length | 45 days | Reported by our team | Marketlube, Sep 2026 |
| Admissions | 50+ | Reported by our team | Marketlube, Sep 2026 |
| Meta ad spend | ₹1.5 lakh | Reported by our team | Marketlube, Sep 2026 |
| Ad spend per admission | ₹3,000 or less | **Derived:** ₹1.5 lakh ÷ 50+ admissions. Ad spend only: excludes creative production and our fees | Derived from our team's figures |
| Programmes | 5 | Checked | vonasod.com, 30 Sep 2026 |
| Founding firms | 4 | Checked | vonasod.com, 30 Sep 2026 |
| Internship | 3 months (Interior programme) | VONA's wording | vonasod.com, 30 Sep 2026 |

Never publish: salary figures from the ads, "100% placement", "guaranteed", "#1", "best interior design course in Kerala" in our own voice; any lead count, cost per lead or ROAS we don't have; sprint dates the founder hasn't confirmed.

---

## 14. Open questions for the founder

1. Nisamudeen: exact spelling, his title at VONA, which firm he runs, and is he happy to be named (and tagged on LinkedIn)?
2. May we name the four firms and show their logos (they are on vonasod.com), and does VONA approve the page overall?
3. Sprint dates: when did the 45 days start and end? (The ad reels were exported 31 Jul and 17 Aug 2026; the site went live around 31 Jul.)
4. The 50+ admissions: which programmes, and is it confirmed enrolments (fees paid) or applications?
5. Was the ₹1.5 lakh all Meta (Facebook + Instagram)? Any boosting, Google or WhatsApp spend?
6. How were leads captured: Meta instant forms, click-to-WhatsApp, calls? The site has no pixel and `mailto:` forms. Who followed up, VONA's team or ours?
7. Who shot the two reels (ReelsBuddy?), and were there scripts 2 and 3 or other creatives (static, carousel)?
8. The GCC advice: did VONA add "India and the Middle East" to its site because of it? Can we say "we advised"? Are real GCC placement tie-ups in place (firm names we could cite)?
9. Did Marketlube do anything on the website, social pages or brochures? (Nothing on the site credits anyone.)
10. Would VONA link to the case study from vonasod.com and share it on its socials?
11. Is "VONA SoD" a name VONA is happy to have in our schema?
12. Any Ads Manager screenshot we may show (spend, results, dates), redacted? It would turn the reported figures into checked ones.

---

## Sources (checked 30 Sep 2026)

- vonasod.com: `/`, `/about.html`, `/courses.html`, the five `/course-*.html` pages, `/campus.html`, `/admissions.html`, `/contact.html`, `/blog.html` and 10 posts, `/robots.txt`, `/sitemap.xml`, `/style.css`, `/main.js`, `/assets/vona%20logo.svg`, `/assets/firms/{nds,avo,ozora,dva}.png`, five brochure PDFs.
- Meta Ad Library, keyword "vona school of design", India, all ads (logged out).
- Facebook: facebook.com/61588938817501 (advertiser), Navex Design Studio facebook.com/navexdesigners (via search).
- ozoradesignhub.com (Kottakkal address); search results for AVO Architects and Design Vihara Atelier.
- LinkedIn company URL from VONA's JSON-LD (404); Instagram @vonaschoolofdesign (login wall).
- WebSearch (US index) and Brave Search (India) for the seven brand queries; Bing, DuckDuckGo and Google not usable (see §11).
- `docs/research/vona-videos.md` for the reels' on-screen text.
- Working files: `scratchpad/vona/` (pages/, pdf/, shots/, serp/, adlib/).

## Founder answers (30 Sep 2026) and the decisions taken from them

- **Name:** Nisamudheen (this spelling), our point of contact.
- **Ad spend:** all ₹1.5 lakh went to Meta (Facebook + Instagram). It was media spend only.
- **Our services** (strategy development, video production, creatives and more) were billed separately. Decision: the page says the ₹1.5 lakh was media only and that our services were separate, but does **not** publish our fee (client-commercial detail).
- **Leads were managed in Xale**, Marketlube's own CRM. The page says so and links to /case-studies/xale (and Xale's page can link back).
- **Production credit:** Marketlube. Never mention ReelsBuddy anywhere on the VONA page.
- **Social:** yes, we made VONA's Instagram video creatives. **Website:** no, we did not build or run vonasod.com; never claim it.
- **Unanswered, defaults applied (don't ask again):** the admissions are called "admissions" (the founder's word), not "paid enrolments"; the sprint ran **from mid-July to the end of August 2026** (founder, 30 Sep; this replaces the earlier "no dates" default), so the page can say "mid-July to the end of August 2026" alongside "45 days"; only the two ads in the Drive folder (scripts 1 and 4) are shown and no winner is named; the founding firms are named as vonasod.com publishes them; "VONA SoD" is used as an alternate name.
