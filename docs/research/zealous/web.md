# Zealous Learning: website, Instagram and search check (inspector 2)

Read on 7 Oct 2026, 20:07 to 20:40 IST, from the founder's Mac in Kerala. Nothing was logged into, no form was submitted, and no WhatsApp, phone, mail or Gmail link was opened (all app hosts were blocked in the test browser). One muted headless Chrome at a time, each run through `bin/heavy`.

**Rechecked 8 Oct 2026, 12:00 to 12:27 IST (resume run; nothing from 7 Oct was lost or redone).** The site is byte-for-byte the same apart from Cloudflare's per-visit email code (`Last-Modified` still 23 Jul 2025). Instagram shows the same 12 newest posts, now 556 followers. New on 8 Oct: tiles 10 to 12 of the grid were read (tile 11 shows three schoolgirls' faces); two small background faces on tile 6 are softened in the mockup copies as a precaution (the 7 Oct copies are kept in `instagram/archive-v1-2026-10-07/`); the domain's age, the archive record and the delivery headers (§1.1, §1.8); a YouTube channel and a LinkedIn page (§3.4); and Keyword Planner ranges, rival case studies and internal links for our own page (§4.6). PageSpeed Insights still refused (quota). Details in each section, marked "8 Oct".

**Status:** publishing Zealous Learning's name and numbers is NOT approved yet. Everything here is research for the plan. Zealous's own claims are quoted as theirs and are never ours to repeat.

## In one minute

- **zealouslearning.com is one page** (Home, About, Why Us, Courses, Contact), hand-written HTML on GitHub Pages behind Cloudflare, unchanged since 23 Jul 2025. No other pages, no sitemap, no blog, no fees, no results, no teachers, no centre photos. Two footer links ("Courses", "Achievers") point to sections that don't exist.
- **It is out of date.** The site names one centre (Karikkamkulam, Karaparamba) and one phone ([phone number removed]). Instagram and Google Maps show three centres (Karikkamkulam, Mavoor, and Ramanattukara, opened 27 Jun 2026) and the newest posts push another number ([phone number removed]).
- **It never uses the words parents type**: no Kerala, Calicut, CBSE, state syllabus, SSLC, Plus One, Plus Two, Gulf, UAE or NRI anywhere in its 552 words. Title "Zealous - Smart Learning For Smarter Future"; no meta description, no schema, no Open Graph, no favicon.
- **The contact form doesn't reach Zealous.** It opens WhatsApp with the typed details and the parent still has to press Send; nothing is stored. No Meta Pixel, no GA4, no tag manager, no Google Ads tag: only Cloudflare's own analytics beacon. The Meta ads (instant forms and messaging, per the campaign report) don't touch the site, so today it plays no part in the lead path.
- **It is heavy and slow:** 8.4 MB per visit (four background and hero images are 7.9 MB of it), a 3-second splash logo on every visit, 4 to 5 script errors on load, layout shift 0.17 on a phone. On a throttled phone the page took 45 seconds to finish loading.
- **Its claims contradict each other:** "98% Success Rate" and "100% Success Rate"; "150k Active Students" next to "Our first group of students and parents". Instagram adds "every student above 60 percent marks" and a "60% Improvement Target". None is sourced: never restate any of them.
- **Instagram @zealous_learning:** 554 followers on 7 Oct and 556 on 8 Oct, 2 following, 179 posts. Malayalam-first presenter reels aimed at parents, 1-to-1 tuition for classes 5 to 12, online for "GCC & India", offline in three centres. The three reels the founder sent are on the grid (posted 15, 22 and 24 Aug 2026 IST; 13, 19 and 9 likes). Clean logged-out phone screenshots are saved, light and dark, plus mockup copies with the two child tiles, two small background faces and the phone number blurred. **Children appear on tiles 2, 3 and 11** of the 12 newest posts.
- **Other profiles (8 Oct):** a YouTube channel, @ZealousLearning (17 subscribers, 11 Shorts from Feb to Dec 2025, quiet for 10 months), and a one-person LinkedIn company page. Facebook can't be read by script.
- **Google Maps:** Karikkamkulam and Mavoor are listed (5.0 stars each, review counts hidden logged out), plus a "corporate office" with no reviews. **Ramanattukara has no listing**: searching "Zealous Learning Ramanattukara" shows an unrelated accounts institute (ZED Academy) instead. Mavoor's listing has no website, hours or photos.
- **Search:** parents type "online tuition kerala syllabus", "individual tuition centre calicut", "one to one online tuition kerala", "online tuition for nri students", "online tuition in uae for indian", "online tuition classes in dubai for indian students", "tuition centre in calicut", "cbse tuition centre ramanattukara", "karaparamba tuition centre", "mavoor tuition centre". **"GCC" is not a search word** ("online tuition for gcc" returns nothing); "gulf", "uae", "dubai", "nri", "abroad" and "from kerala" are. Job seekers crowd the generic lists ("online tuition jobs" is the first suggestion for "online tuition" in India), so ads need job negatives.

---

## 1. zealouslearning.com, end to end

### 1.1 What is there

| Check | Result (7 Oct 2026, 20:07 IST) |
|---|---|
| Pages | One. `/` and `/index.html` are the whole site. The 31 other paths tried (pages such as about, courses, contact, results, achievers, fees, blog, gallery, admissions, online-tuition, privacy and terms, plus sitemaps, icons and manifests) all return GitHub Pages' default "Page not found" (404). |
| Anchor sections | `#hero`, `#about`, an un-ided "Why Us?" carousel, `#courses` (holding `#school`, `#competitive`, `#tuition`), `#contact`, footer. |
| Sitemap | None: `/sitemap.xml` and `/sitemap_index.xml` are 404. |
| robots.txt | Cloudflare's managed "content signals" file: comment lines only, no `User-agent`, `Disallow` or `Sitemap` lines. Nothing is blocked. |
| Hosting | GitHub Pages (`x-github-request-id`, Fastly and Varnish headers) behind Cloudflare (nameservers hans and robin.ns.cloudflare.com). |
| Last change | `Last-Modified: Wed, 23 Jul 2025 14:32:34 GMT`: about 14 months ago. Footer "© 2025 Zealous". |
| Domain (8 Oct) | registered 26 Apr 2024 through Registrar.eu (Hosting Concepts), renewed to 26 Apr 2027 (Verisign's public record). That is seven weeks before the campaign report's first day (13 Jun 2024). |
| Archive (8 Oct) | the Wayback Machine has never saved the current site; its only capture of the address is from Aug 2018, under an earlier registration of the name. So there is no public record of earlier versions. |
| Repo | `/README.md` is public and reads `# zealous`. No public GitHub repo was found for the domain (code search on the address and on "Karikkamkulam"), so it is private or unindexed. |
| http, https, www | `http://zealouslearning.com/` answers 200 without moving to https (both versions live, no canonical tag). `www` redirects (301) to `https://zealouslearning.com/`. |
| Email and DNS | `contact@zealouslearning.com` on Google Workspace (MX `aspmx.l.google.com`). A `google-site-verification` TXT record exists, so the domain was verified with Google (Search Console or Workspace; can't tell which from outside). |
| Who built it | **Not stated** anywhere: no credit, no generator tag. Hand-written HTML, CSS and JavaScript with debug `console.log` lines left in ("Carousel Elements Found", "All events bound successfully"). No sign it is our work, so the case study must not present it as ours. |

### 1.2 Section by section, in their words

- **Title:** "Zealous - Smart Learning For Smarter Future".
- **Hero (H1):** "Zealous / Your Trusted Learning Partner". Text: "Get expert, one-on-one tutoring tailored to every stage of learning, from LKG to 12th grade and even B.Tech. We specialize in Science and Commerce and offer advanced academic support for college students, both **online and offline** [in red]. With personalized study plans, clear explanations, and focused entrance exam preparation, we help students build strong foundations, boost performance, and grow in confidence." (Their dash after "learning" is replaced by a comma in this quote.) Three tabs: "LKG-12TH std", "INDIVIDUAL TUITION", "COMPETETITIVE & BTECH" (typo theirs). Buttons: Contact Us, Know More. Two cards on the hero photo: "98% Success Rate", "150k Active Students".
- **About Us:** "We are here to elevate your child's learning with customized tuition for all subjects, boards, classes and compettetive exams. We ensure they grasp the fundamentals and retain core concepts with clarity and confidence" (typo theirs).
- **Why Us?** (six cards): Well-Trained and Passionate Tutors; Engaging and Interactive Sessions; Personalized Learning Plans; "100% Success Rate" ("All our current students have shown improvement and achieved their learning goals."); Focused Guidance ("Small batch sizes ensure each student gets the attention and support they deserve"); Encouraging Early Feedback ("Our first group of students and parents have shared positive feedback and noticeable results.").
- **Courses We Provide** ("TRANSFORM YOUR FUTURE"):
  1. High School Program (Foundation): "students from 5th to 10th standard"; Mathematics, Science, English, Social Studies.
  2. Higher Secondary Excellence (Advanced): "11th and 12th standard students with focused streams in Science and Commerce"; Physics, Chemistry, Biology, Commerce; "ace your board examinations".
  3. Neet (Competitive): Physics, Chemistry, Biology.
  4. JEE MAIN/ADVANCED (Competitive): the text says Physics, Chemistry and Mathematics, but the tags say Physics, Chemistry, **Biology** (copy error).
  5. Individual tuition (Advanced): one-on-one, "from the very first steps in learning (LKG) all the way through to 12th grade and even B.Tech-level subjects".
  Every "Join Now" button scrolls to the contact form.
- **Get in touch:** "We'd love to hear from you." Email contact@zealouslearning.com (hidden from scrapers by Cloudflare), phone [phone number removed], location "Karikkamkulam,Karaparamba / Kozhikode" (no PIN code, no map). Form: full name, email, phone, class (all required), message.
- **Floating buttons:** WhatsApp (`wa.me/[phone number removed]`), Instagram (`@zealous_learning`), a Gmail compose link.
- **Footer:** "We're here to guide students every step of the way to build strong foundations and empower their academic journey." Quick links: Home, About, Courses (`#services`, **broken**), Achievers (`#results`, **broken**: there is no achievers section), Contact.

### 1.3 What Zealous offers, from every public source

| Item | Website | Instagram (posts read 7 Oct 2026) | Google Maps |
|---|---|---|---|
| Classes | LKG to 12, plus B.Tech | "5th-12th grades", "5th to Plus Two", "Class5to12" | |
| Boards | "all subjects, boards, classes"; no board named | none named; hashtags #KeralaTuition, #BoardExams | |
| Subjects | Maths, Science, English, Social Studies (5 to 10); Physics, Chemistry, Biology, Commerce (11 and 12) | Onam exam push: Physics, Chemistry, Mathematics, Hindi online | |
| Entrance | NEET, JEE Main and Advanced | bio: B-TECH, KEAM, JEE, NEET, CUET | |
| Online | "online and offline" | "Zealous Learning Online Tuition" for students "from class 5 to Plus Two in GCC & India": interactive online classes, dedicated personal mentors, daily practice papers (DPPs) and previous-year questions, chapter-wise tests and regular revisions, "60% Improvement Target" | |
| Offline | one address | "Zealous Learning Centers": one-on-one personal mentorship, "pure focus classroom training (5th–12th Std)", regular chapter tests, live doubt clearing with DPPs | |
| Format | one-on-one, and also "small batch sizes" | "Group tuition wastes time ... 1-to-1 Personal Guidance"; "Limited seats only!"; "Book a FREE Demo Class" | |
| Centres | Karikkamkulam, Karaparamba, Kozhikode | "Karikkamkulam \| Mavoor \| Ramanattukara"; Mavoor added "this 2026–27 year"; Ramanattukara is "Z3", "our 3rd institute", grand opening 27 Jun 2026, 9 am | Karikkamkulam ("Saha, Karikkamkulam"), Mavoor ("Juma Masjid, opposite Mavoor, 673661"), a corporate office (plus code 7QFP+8WC); none at Ramanattukara |
| GCC | nothing | "GCC & India", #GCCStudents | |
| Fees | not public | not public | |
| Teachers | "Well-Trained and Passionate Tutors" (no names, no photos) | a Faculty Training Programme led by "CEO Shanil Moidheen P K" (their post; the only person named) | |
| Results claims (theirs, unsourced) | 98% success rate; 150k active students; 100% success rate | every student brought "above 60 percent marks" in two years; "60% Improvement Target" | 5.0 stars (both centres) |
| Age | | "in the last 2 years" (2026 post) | |

### 1.4 How it describes itself

- Website: "Zealous", "Your Trusted Learning Partner", "Smart Learning For Smarter Future"; the hero leads with breadth (LKG to B.Tech) rather than its real difference, one-to-one teaching.
- Instagram name "Zealous Learning"; bio "Empowering students to excel in B-TECH,KEAM, JEE, NEET, CUET and 5th-12th grades🎓Join us on the path to greatness!"; hashtags "#ZealousAcademy #SmartLearning #PersonalizedTuition".
- The newest reels speak Malayalam with English key words and talk to **parents** ("Are you the parent of a student in class 5 to Plus Two?"), sell 1-to-1 over group tuition, and close on a phone number and "limited seats".

### 1.5 Contact details

| Where | Phone | Note |
|---|---|---|
| Website | [phone number removed] | the tap-to-call link is `tel:[phone number removed]` with no +91, so a parent in the Gulf who taps it dials a local number that isn't Zealous. The WhatsApp link has the 91 and works. |
| Instagram, newest posts (Aug 2026) | [phone number removed] ("Call/WhatsApp") | on the reels and captions |
| Instagram, Mavoor post | [phone number removed] and [phone number removed] | |
| Google Maps | Karikkamkulam [phone number removed]; Mavoor [phone number removed] | |
| Email | contact@zealouslearning.com | |

These are business numbers in public posts, but on our pages they get blurred (the Clarix rule), and no lead's name or number is ever shown.

### 1.6 Leads and tracking

- **Form:** on Send, a script builds a WhatsApp message ("New Contact Form Submission: Name, Email, Phone, Class, Message") and opens `wa.me/[phone number removed]` in a new tab, then clears the form. Nothing is saved or emailed. If the parent doesn't press Send in WhatsApp, the enquiry is lost, and there is no thank-you page to count.
- A second form script looks for a field called `name` that doesn't exist (the field is `fullName`), so it crashes on submit: its 10-digit phone check and "Thank you" message never run. (That is also why Gulf numbers aren't rejected.)
- **Tracking:** no Meta Pixel or Conversions API, no GA4 or gtag, no Google Tag Manager, no Google Ads tag, no Microsoft Clarity. Only Cloudflare Web Analytics (`static.cloudflareinsights.com/beacon.min.js`, injected by Cloudflare).
- So any traffic we send to this site today can't be measured, and its enquiries can't be told apart from WhatsApp chats.

### 1.7 Technical SEO basics

| Check | Finding |
|---|---|
| Title | "Zealous - Smart Learning For Smarter Future" (43 characters): no service, no place, no "tuition". |
| Meta description | none |
| Canonical | none; http and https both serve the page |
| Robots | no robots meta; robots.txt blocks nothing; no sitemap |
| Headings | one H1 ("Zealous Your Trusted Learning Partner"); H2s About Us, Why Us?, COURSES WE PROVIDE, Get in touch; the stat numbers "98%" and "150k" are H3s; footer labels are H3 and H4 |
| Words that match searches | 552 words in all. Zero mentions of Kerala, Calicut, CBSE, state syllabus, SSLC, Plus One, Plus Two, Gulf, GCC, UAE, NRI, Mavoor, Ramanattukara, KEAM, CUET, fees or demo class. "Kozhikode" appears only in the address (twice: contact section and footer); "online" once. |
| Images | 9 `img` tags; alt text generic ("Student", "neet", "eng", "individual-tuition-section", "Logo Animation"); no width or height attributes, no lazy loading |
| Structured data | none (no EducationalOrganization or LocalBusiness, no FAQ) |
| Open Graph and Twitter cards | none, so a link shared on WhatsApp shows no picture or description |
| Favicon | none (`/favicon.ico` is 404, no icon link) |
| Language and viewport | `lang="en"`; viewport set; no sideways scroll on a 390 px phone |
| Internal links | footer `#services` and `#results` broken |
| Presence | Google autocomplete knows "zealous learning" (first for "zealous l" in India, fifth in the UAE) and offers "zealous learning photos", the pattern Google shows for a place on Maps (rechecked 8 Oct: the same; "zealous tuition" doesn't lead to it, it completes to "zeal tuition classes"). The US-based web search our tools use returned nothing for "zealouslearning.com" or "zealous learning kozhikode tuition". Google's own results can't be read by script; Search Console would tell us what is indexed. |

### 1.8 Speed (our lab runs, one sample each)

PageSpeed Insights could not be used: Google's API refused with "Quota exceeded" for keyless calls today. These numbers are our own Chrome runs. It refused again on 8 Oct at 12:04 IST; the keyless daily quota resets at 12:30 IST. The retry wasn't waited for, because the Plan step was waiting on this file and the site isn't ours to show. Whoever retries can save the answers as `web-raw/recheck-2026-10-08/psi-mobile.ok.json` and `psi-desktop.ok.json` and run `psi_parse.py` for scores, field data, failed audits and the biggest savings.

| Measure | Desktop (1440 px, no throttling) | Phone (390 px; 150 ms latency, 1.6 Mbps down, 750 kbps up, CPU 4 times slower) |
|---|---|---|
| Server response | 0.66 s | 1.45 s |
| First paint | 2.17 s (the splash logo) | 3.22 s (the splash logo) |
| Largest paint (LCP) | 3.47 s (the hero photo) | 3.95 s (the hero text) |
| Layout shift (CLS) | 0.06 | 0.17 (hero buttons and stat cards jump; above Google's 0.1 "good" line) |
| Load finished | 7.8 s | 44.8 s |
| Downloaded | 8.4 MB | 8.4 MB (the same images on a phone) |

What makes it heavy:

| File | Size | Used as |
|---|---|---|
| background.jpg | 3.3 MB | page background (CSS) |
| contactusback.png | 2.3 MB | contact section background |
| heroimg.png | 1.25 MB | the hero photo, 2000 × 1333 px shown at 450 × 450 |
| aboutimage.png | 1.2 MB | about section image |
| Font Awesome | 11 KB CSS + 77 KB font | three small icons in the footer |
| Fonts | Poppins (CSS `@import`, render-blocking) and Merienda; DM Serif Text is requested but never used | three families requested |

Also: a splash screen covers the page for 3 seconds plus a half-second fade on every visit; 4 script errors on desktop and 5 on the phone ("Cannot read properties of null (reading 'getBoundingClientRect')" and similar); 14 debug messages in the console. On a phone the floating WhatsApp, Instagram and Gmail buttons sit over the hero's "98%" card (screenshot `web-raw/shots/mobile-hero.png`).

8 Oct, headers: the transport is already fine. Cloudflare serves HTTP/2 and HTTP/3, the page is Brotli-compressed and the CSS and JavaScript gzipped; the page may be cached for 10 minutes and other files for 4 hours. The weight is the images (a 3.4 MB JPEG background and a 1.3 MB PNG hero among them, sent at full size), not the delivery, so resizing and converting them to WebP or AVIF, and dropping the splash, would fix most of the speed.

### 1.9 What a parent would notice

- Typos ("COMPETETITIVE", "compettetive"), lowercase "courses" in the menu, the JEE card's Biology tag.
- Claims that can't both be true (98% and 100% success; 150k students and "our first group of students").
- Stock photos only: a Western classroom, Western doctors, an engineer in a hard hat, a stock model as "Student". No Zealous teacher, student, centre or result appears anywhere.
- Maps shows 5.0 stars, but the site shows no reviews. No fees, batch times, Gulf time slots, demo class offer, or Malayalam.

### 1.10 Images and children on the site

All site photos are stock. `highschool.jpg` shows children seen from behind (no faces). `higher.avif` (Higher Secondary) shows teenagers' faces (stock models). If a site screenshot is ever used on our page, blur or crop that photo. No Zealous student appears on the site. The hero model is an adult.

---

## 2. Google Maps (logged out, 7 Oct 2026, about 20:27 IST)

| Listing | Rating | Category and address | Phone | Website, hours, photos |
|---|---|---|---|---|
| Zealous Learning | 5.0 (count hidden in Maps' logged-out view) | Education center · "Saha, Karikkamkulam" | [phone number removed] | website zealouslearning.com (the www address); opens 9 am |
| Zealous Learning | 5.0 (count hidden) | Educational institution · "Juma Masjid, opposite Mavoor, Mavoor, Keralam 673661" | [phone number removed] | **no website, no hours, no photos** (Maps offers "Add website", "Add hours", "Add photos & videos") |
| Zealous Learning corporate office | no reviews | Corporate office · plus code 7QFP+8WC | none shown | opens 9 am |
| Ramanattukara ("Z3") | **no listing** | searching "Zealous Learning Ramanattukara" shows ZED ACADEMY Ramanattukara instead (Maps: "Bus stand, 2nd Floor, Ramanattukara"; zedacademy.co.in: an accounts and taxation training institute, unrelated) | | |

Screenshots: `web-raw/maps-1.png` to `maps-3.png`; text in `web-raw/maps.json` and `maps2.json`. Review counts and review text need a signed-in look or the owner's Business Profile access.

---

## 3. Instagram: @zealous_learning

### 3.1 Profile (logged out, 7 Oct 2026, 20:18 and 20:20 IST)

- Name "Zealous Learning"; 554 followers, 2 following (the rendered page). Instagram's page description, which can lag, said "541 Followers, 2 Following, 179 Posts".
- 8 Oct, 12:04 IST: 556 followers on the rendered page; the description said "552 Followers, 2 Following, 179 Posts". Same 12 newest posts in the same order, so nothing was posted between the two checks. Instagram's profile data endpoint refused a logged-out request ("Please wait a few minutes", login required), so post codes and dates for the tiles other than the founder's three reels aren't known; the page itself still loaded.
- Bio: "Empowering students to excel in B-TECH,KEAM, JEE, NEET, CUET and 5th-12th grades🎓Join us on the path to greatness!" No link in bio.
- Profile picture: the navy "Z" mark on white. The logged-out view shows the 12 newest posts.

### 3.2 The 12 newest posts (the grid, newest first after the pinned one)

| # | Type | What the tile shows | Caption, in English | Child on the tile? |
|---|---|---|---|---|
| 1 | pinned post (vertical) | young man at a laptop | "With the Onam exams right ahead, worried about your children without a clear plan? Go over Physics, Chemistry, Mathematics and Hindi again, online." [phone number removed]. "...we are ready to prepare you to your First term examination" | no (adult) |
| 2 | reel | teenage boys with balloons, Onam | "തകർത്തോണം" (a smashing Onam) | **YES: school boys' faces** |
| 3 | poster | a teacher with a schoolboy in uniform; "BOOK A FREE DEMO CLASS NOW" | "Hard work with no results? Time to switch to Individual Focus. Give your child 1-on-1 mentorship, daily practice, and regular tracking with Zealous. Book a FREE Demo Class Today." | **YES: a schoolboy's face** (looks like a stock or generated image, still a child) |
| 4 | reel = **founder's video 03** (DcazhcaCYkV) | woman presenter; "5th to Plus Two students-ന്റെ Parent ആണോ?" (Are you the parent of a class 5 to Plus Two student?) | "Children study well but marks don't change? Time to rethink how they study. Zealous Learning Online Tuition for class 5 to Plus Two students in GCC & India", then the five ticks in §1.3 and [phone number removed]. #GCCStudents #KeralaTuition #Class5toPlusTwo #Kozhikode | no (adult) |
| 5 | reel | young man with a headset mic at a whiteboard | "Our Faculty Training Programme featured valuable insights from CEO Shanil Moidheen P K on effective classroom management and the role of AI for teachers." | no (back of one head, no face) |
| 6 | reel = **founder's video 02** (DcVKdRekxv_) | woman presenter; "zealous Learning Offline Learning Centers" | "Marks are usually lost not for want of hard work but for want of the right guidance. ... At Zealous Learning Centers: one-on-one personal mentorship, pure focus classroom training (5th–12th Std), regular chapter tests and live doubt clearing with DPPs. Karikkamkulam \| Mavoor \| Ramanattukara. Call/WhatsApp [phone number removed]" | no (adult presenter). 8 Oct: two people at desks behind her (right edge, by "Centers") show small, soft faces, plus the back of a third head. Inspector 1 (`media.md` §2.2) finds them adult office workers, out of focus, on what looks like the set of VONA's ads (possibly our office, so never caption it as a Zealous centre). Softened in the mockup copies anyway, as a precaution |
| 7 | reel = **founder's video 01** (DcDupBNCCrl) | woman presenter; "Contact us today [phone number removed]" | "Don't waste time in group tuition! Make studying easier with 1-to-1 personal guidance. Children in classes 5 to 12 improve marks through live classes, weekly revisions and chapter-wise tests. Limited seats only!" | no (adult) |
| 8 | reel | a man speaking at a podium at an outdoor event | "New to the place. Not to the field. Zealous Learning is now officially open for Ramanattukara" ("Z3") | no (adults) |
| 9 | post | "Grand Opening" poster: 27 June 2026, Sat 09 AM, Ramanattukara, Calicut, "inauguration of our 3rd Institute", two local civic leaders as chief guests | "Z3 All are Invited" | no |
| 10 | reel | 8 Oct: a town road junction under a cloudy sky (the caption names Ramanattukara), a scooter rider and a pedestrian far off | "Our Next Stop 'Ramanattukara'. Stay Tuned" | no (adults, distant) |
| 11 | reel | 8 Oct: **three schoolgirls in headscarves** in front of a whiteboard with fairy lights ("We taught you lessons ... you taught us ... will miss ..."), "zealous Learning" logo | "What we earned in the last two years is our children's love and trust ... we could bring every student to above 60 percent marks. ... this 2026–27 year we have also come to Mavoor." [phone number removed], [phone number removed]. "Mavoor \| Karaparamba" | **YES: three girls' faces, clearly visible** |
| 12 | reel | 8 Oct: trees on a hillside over a tin rooftop, "zealous Learning" logo | "So, shall we begin?" #sslc2026 #plusone | no (no people on the cover) |

Tiles 10 to 12 are clipped by Instagram's logged-out view (only their top 80 px show), so on 8 Oct their cover images were read from the same logged-out page (`web-raw/recheck-2026-10-08/tiles/`, research only). Only the covers were checked, not the reels inside them.

**The founder's three videos** (from their file names, which carry the post codes; read logged out through Instagram's preview tags, `instagram/reels-og.json`):

| File | Post | Posted | Likes, comments (7 Oct 2026) |
|---|---|---|---|
| zealous_learning_01_DcDupBNCCrl.mp4 | instagram.com/zealous_learning/reel/DcDupBNCCrl/ (tile 7, 1-to-1 vs group tuition) | 15 Aug 2026, 16:29 IST | 13, 0 |
| zealous_learning_02_DcVKdRekxv_.mp4 | .../reel/DcVKdRekxv_/ (tile 6, offline centres) | 22 Aug 2026, 10:59 IST (Instagram labels it "August 21", US time) | 19, 0 |
| zealous_learning_03_DcazhcaCYkV.mp4 | .../reel/DcazhcaCYkV/ (tile 4, online tuition for GCC and India) | 24 Aug 2026, 15:34 IST | 9, 0 |

Posting times are decoded from the post IDs and match Instagram's own date labels. The organic likes are small; these reels did their work as ads (the campaign names "ITP 14 | OFFLINE | LEAD| HOOK 1 VIDEO | VE | 05/09/2026" and "ITP 15 ... HOOK 2 VIDEO ... 05/09/2026" date those campaigns after the posts; inspector 1 matches videos to campaigns). Never quote the like counts as results.

### 3.3 Screenshots for the phone mockup (`instagram/`)

| File | What it is | Use? |
|---|---|---|
| `ig-clean-light-a1-mockup.png` | light mode, 1170 × 2532 (iPhone size at 3x), Instagram's login sheet and dimmer removed, **tiles 2 and 3 blurred (children), the phone pill on tile 7 blurred**, and (8 Oct) the two small background faces on tile 6 softened with a feathered blur as a precaution (inspector 1 finds them adults). Tiles 10 to 12 show only their top 80 px (wall, sky, trees; tile 11's girls are below the cut) | **yes: the one to use** |
| `ig-clean-dark-a2-mockup.png` | the same in dark mode | yes |
| `ig-clean-nobar-light-a1-mockup.png`, `ig-clean-nobar-dark-a2-mockup.png` | the same without Instagram's top bar (logo, "Log in", "Open app"); a blank band stays at the top for the phone's status bar | yes, for a bare frame |
| `ig-clean-light-a1.png`, `ig-clean-dark-a2.png`, `ig-clean-nobar-*.png`, `ig-clean-full-*.png` | unblurred originals | **no: they show children's faces**; research only |
| `ig-raw-light-a1.png`, `ig-raw-dark-a2.png` | as Instagram served it, with the "See full profile in the app" sheet | no |
| `ig-info-*.json` | profile text, captions (image alt text), overlays found | data |
| `archive-v1-2026-10-07/` | the four 7 Oct mockups, before the tile 6 softening | kept so nothing is lost; use the current ones |

Nothing was clicked, no account was used, and the founder's cookies were never touched (a fresh browser context each run). Instagram did not block any of the three page loads (7 Oct light and dark, 8 Oct recheck); only its data endpoint refused a direct request on 8 Oct.

### 3.4 Other profiles (8 Oct, logged out; `web-raw/recheck-2026-10-08/other-profiles/profiles.json`)

Neither profile is linked from the website or the Instagram bio.

- **YouTube @ZealousLearning** (theirs: Malayalam SSLC, Plus One and Plus Two tuition content under the Zealous name): 17 subscribers, 11 Shorts, no description, no links. Posted 22 Feb to 23 Mar 2025 (the founding story: "The story of Zealous: Part 1 / The Tale of a 19 year old Btech student", "The feel of owning a Start up", "The Zealous Story: Part 2: The team") and 23 Nov to 8 Dec 2025 (admissions: "SSLC, Plus One, Plus Two tuition", "Admission Open", "JEE 2026 is here! / Join Our Mini Crash Batch", "90 Days Challenge"). 109 to 1,267 views each; the most watched (1,267) promises full A+ in SSLC, Plus One and Plus Two "in the next 98 days" (their claim: never restate). **Nothing posted for 10 months.** The Shorts were not watched, so they are not checked for children: don't use them without a frame check.
- **LinkedIn "Zealous Learning"** (company page, probably theirs: LinkedIn's "similar pages" are all Kozhikode firms, but no website or address is shown logged out): Education, "1 employee", "Self-Employed", tagline "Igniting curiosity with personalized tutoring and engaging educational resources."
- **Facebook:** facebook.com answered "400" to a logged-out script for every address tried, so the Page wasn't read. The Meta ad screenshots (inspector 1) show which Page runs the ads.
- Instagram names a CEO (Shanil Moidheen P K); the YouTube story is about a 19-year-old B.Tech student. Nothing read says they are the same person, so don't connect them on our page without asking.

---

## 4. What parents search (Google autocomplete)

### 4.1 Method and limits

- `suggestqueries.google.com`, `hl=en`, once with `gl=in` (India) and once with `gl=ae` (UAE); client `chrome` (up to 15 suggestions, with Google's ranking) and client `firefox` (lists the typed phrase first when Google knows it as a search). 130 stems on both countries and both clients, 52 alphabet expansions, then a typed-letter check on 49 target phrases. 7 Oct 2026, 20:14 to 20:34 IST; no request failed. Raw data: `keywords/cache.json`, `keywords/mct.json`.
- **No search volumes.** Autocomplete shows what people search, in order, but not how many. Keyword Planner should fetch volumes for the phrases in §4.5.
- **Location:** this connection is in Kerala, and Google also uses the IP's location, so `gl=ae` approximates a Gulf parent but isn't one. It did change the generic lists (for "online tuition" the UAE list opens with "online tuition in uae", "online tuition jobs in uae", "online tuition kerala", "online tuition in india"; for "home tuition" with Dubai and Sharjah), while Kerala-specific phrases came back the same. A check from a Gulf connection, or the Gulf view in Keyword Planner, is still needed.
- **Grades** (the scale used in `edu-segments`): **A** = Google suggests the whole phrase within the first 60% of its letters and in the top 3; **B** = suggested before it is typed in full, but later or lower; **C** = never suggested before it is typed in full, but Google knows it (lists it when typed, or under another seed); **none** = never.

### 4.2 Positions: how soon Google suggests each phrase

"16 of 30, #2" means: after 16 of the phrase's 30 letters, Google suggests the whole phrase, second in its list.

| Phrase | India (gl=in) | UAE (gl=ae) | Also listed while typing (India) |
|---|---|---|---|
| online tuition for class 10 kerala syllabus | C · not before typed in full | none · not before typed in full | 5th under "online tuition for kerala syllabu"; 8th under "online tuition for class 10 kerala" |
| online tuition for kerala syllabus | B · 20 of 34, #5 | B · 20 of 34, #6 | 9th under "online tuition for class 10 kerala" |
| online tuition kerala syllabus | B · 16 of 30, #12 | A · 16 of 30, #2 | 1st under "online tuition kerala" |
| kerala syllabus online tuition | B · 19 of 30, #2 | B · 19 of 30, #2 | under "kerala syllabus tuition" #6 |
| online tuition kerala | B · 16 of 21, #1 | B · 9 of 21, #6 | 3rd in the UAE list for "online tuition" |
| best online tuition in kerala | B · 7 of 29, #11 | A · 13 of 29, #3 | 1st under "best online tuition" |
| one to one online tuition kerala | B · 13 of 32, #12 | B · 14 of 32, #8 | 2nd under "one to one online tuition" |
| one to one tuition in kerala | B · 14 of 28, #8 | B · 14 of 28, #8 | |
| online individual tuition in kerala | B · 11 of 35, #5 | B · 12 of 35, #5 | 12th under "individual tuition" |
| best online individual tuition in kerala | B · 15 of 40, #7 | A · 17 of 40, #1 | 6th under "best online tuition in kerala" |
| individual tuition centre calicut | B · 12 of 33, #9 | B · 13 of 33, #15 | 4th under "individual tuition" |
| individual tuition kozhikode | B · 20 of 28, #2 | B · 20 of 28, #2 | 7th under "tuition kozhikode" |
| online tuition for nri students | B · 20 of 31, #1 | B · 20 of 31, #1 | 1st under "online tuition for nri" |
| online tutor for nri students | B · 18 of 29, #1 | B · 18 of 29, #2 | 2nd under "online tuition for nri" |
| online tuition for gulf students | B · 20 of 32, #1 | B · 20 of 32, #2 | 1st under "online tuition for gulf" |
| online tuition for gulf countries | C · not before typed in full | C · not before typed in full | 4th under "online tuition for gulf students" |
| online tuition in gulf countries | B · 16 of 32, #14 | A · 19 of 32, #1 | 13th under "online tuition in" |
| online tuition for abroad students | B · 16 of 34, #11 | A · 20 of 34, #1 | 10th under "online tuition for" |
| online tuition in uae for indian | B · 16 of 32, #8 | B · 10 of 32, #8 | 1st under "online tuition in uae" |
| online tuition classes in dubai for indian students | B · 24 of 51, #7 | B · 24 of 51, #7 | under "online tuition dubai" #7 |
| online cbse tuition in uae | B · 13 of 26, #11 | B · 13 of 26, #11 | 8th under "online tuition in uae" |
| online tuition from kerala | B · 17 of 26, #8 | B · 16 of 26, #1 | in 38 UAE lists against 7 Indian ones |
| tuition centre in calicut | B · 16 of 25, #1 | B · 19 of 25, #6 | **1st under "tuition centre in"** (India) |
| tuition centre in kozhikode | B · 19 of 27, #13 | B · 20 of 27, #10 | |
| tuition centre calicut | B · 9 of 22, #9 | B · 16 of 22, #1 | |
| best tuition centre in calicut | B · 21 of 30, #10 | B · 24 of 30, #3 | 3rd under "tuition centre in calicut" |
| online tuition calicut | B · 17 of 22, #4 | B · 17 of 22, #4 | |
| online tuition kozhikode | B · 17 of 24, #3 | B · 17 of 24, #3 | 1st under "online tuition calicut" |
| home tuition calicut | B · 8 of 20, #10 | B · 14 of 20, #10 | |
| cbse tuition centre calicut | B · 21 of 27, #5 | B · 21 of 27, #5 | 1st under "cbse tuition calicut" |
| cbse tuition centre ramanattukara | B · 21 of 33, #1 | B · 21 of 33, #1 | 6th under "cbse tuition calicut" |
| karaparamba tuition centre | B · 13 of 26, #15 | A · 14 of 26, #3 | 1st under "tuition karaparamba" |
| tuition centre ramanattukara | A · 16 of 28, #1 | B · 16 of 28, #8 | "ramanattukara tuition centre" 1st under "ramanattukara tuition" |
| tuition centre mavoor | B · 18 of 21, #2 | B · 18 of 21, #2 | "mavoor tuition centre" 1st under "mavoor tuition" |
| plus two tuition centres in calicut | B · 11 of 35, #8 | B · 11 of 35, #8 | 7th under "plus two tuition" |
| plus one tuition centres in calicut | B · 12 of 35, #7 | B · 12 of 35, #7 | 6th under "plus one tuition" |
| sslc online tuition | B · 8 of 19, #15 | B · 8 of 19, #15 | |
| neet coaching in calicut | B · 19 of 24, #1 | B · 19 of 24, #1 | |
| neet coaching calicut | B · 16 of 21, #1 | B · 16 of 21, #1 | |
| jee coaching in calicut | B · 18 of 23, #1 | B · 18 of 23, #1 | |
| entrance coaching in calicut | B · 23 of 28, #1 | B · 23 of 28, #1 | |
| keam coaching calicut | none | none | the searched form is "keam coaching centre calicut" and "keam coaching centres in kozhikode" |
| cuet coaching centre calicut | B · 8 of 28, #6 | B · 15 of 28, #4 | 5th under "cuet coaching" |
| btech tuition calicut | B · 7 of 21, #15 | B · 9 of 21, #15 | 5th under "tuition calicut" |
| ktu tuition online | B · 6 of 18, #12 | B · 6 of 18, #12 | |
| online tuition for class 10 | B · 26 of 27, #15 | none | searched with a board: "... cbse", "... icse", "... state board" |
| online tuition for plus one students | B · 20 of 36, #4 | B · 20 of 36, #5 | |
| tuition centre near me | A · 3 of 22, #2 | B · 3 of 22, #7 | |
| maths tuition calicut | B · 16 of 21, #3 | B · 16 of 21, #3 | |

### 4.3 What the lists say

1. **Kerala syllabus is how parents say "state board".** "online tuition kerala" completes first to "online tuition kerala syllabus", then "for class 1 to 5", then "cbse". The founder's phrase "online tuition for class 10 kerala syllabus" exists (grade C), and its neighbours are "best online tuition for class 10 in kerala", "best online tuition for class 10 state syllabus" and "cbse online tuition kerala for class 10/9".
2. **One-to-one is a real search, and local.** "individual tuition centre calicut" (4th under "individual tuition"), "individual tuition kozhikode", "one to one online tuition kerala", "one on one tuition kerala", "online individual tuition in kerala", "best online individual tuition in kerala". This is Zealous's actual difference and the site never says it in these words.
3. **The Gulf searches in its own words.** "online tuition in uae for indian" (1st under "online tuition in uae"), "online tuition classes in dubai for indian students", "online cbse tuition in uae", "online tuition for nri students", "online tutor for nri students", "online tuition for gulf students", "online tuition for gulf countries", "online tuition in gulf countries", "online tuition for abroad students", "online tuition from kerala", "cbse tuition centres in dubai/sharjah", "home tuition dubai/sharjah", "kerala syllabus in uae". **"online tuition for gcc" and "kerala syllabus tuition in uae" return no suggestions at all.** Saudi, Qatar, Oman, Kuwait and Bahrain forms are thin ("online tuition in oman for cbse students", "cbse online tuition in qatar").
4. **Calicut beats Kozhikode in suggestions.** "tuition centre in" completes to "calicut" first in India; both spellings are searched ("tuition centre in kozhikode", "online tuition kozhikode"). Pages need both.
5. **The centres' own towns are searched.** "karaparamba tuition centre", "mavoor tuition centre", "tuition centre mavoor", "ramanattukara tuition centre", "tuition centre near ramanattukara", "cbse tuition centre ramanattukara". "karikkamkulam" alone completes to local shops, not tuition.
6. **Kerala class names:** "plus one", "plus two" (with "commerce"), "sslc" (with "#sslc2026" on their own reel), "class 1 to 5". Zealous's site says "11th and 12th standard" and "Higher Secondary".
7. **Entrance:** "neet coaching calicut/kozhikode", "jee coaching in calicut", "entrance coaching in calicut", "keam coaching centre calicut", "cuet coaching centre calicut/kozhikode". All are crowded by named institutes (below).
8. **B.Tech:** "btech tuition calicut", "btech tuition centres in kozhikode", "ktu tuition online", "btech online tuition kerala", "online tuition for btech students in kerala".
9. **Money and trial:** "online tuition fees in kerala", "online tuition fees for 10th class", "online tuition fees per hour", "home tuition fees in kerala per month", "online tuition demo class". Nobody publishes this well; a fee range page could win it.
10. **Exam seasons:** "onam exam time table 2026", "onam exam date 2026", "onam exam question paper", "onam exam plus two 2026" (UAE list). Zealous already ran an Onam exam push.
11. **Noise to keep out of ads:** "online tuition jobs" (1st for "online tuition" in India), "online tuition teacher vacancy", "online tuition jobs in uae from home", "tuition centre calicut vacancy for teachers", "online tuition license in uae", "poster", "template", "meaning", Calicut University fee searches ("online tuition fee calicut university"), plus Pakistan, Malaysia and Singapore forms in the UAE lists.

### 4.4 Institutes Google names next to these searches

Xylem (SSLC, Plus One, Plus Two, NEET, KEAM; "xylem tuition centre calicut/kozhikode"), Eduport (SSLC, NEET), Brilliant ("brilliant online tuition kozhikode", "ramanattukara brilliant tuition centre"), Exam Winner (Plus One, Plus Two), Angle ("angle tuition calicut", "angle individual tuition kozhikode"), Interval ("interval online tuition kerala", "interval individual tuition", "interval online tuition fees kerala"), Proton, Synapse, Geethanjali, Brains, Iris, Rays (NEET), Bright, Integral, RK, Tuition Plus (Calicut), DOPA, Aakash and Race (NEET), Unique Educare and Smart (individual tuition), "ramanattukara brilliance tuition centre". Interval and Angle are the closest to Zealous's one-to-one offer.

### 4.5 Keyword plan for Zealous (their site, profiles and ads)

Words to swap in (theirs → what parents type):

| Zealous says | Parents type |
|---|---|
| "LKG-12TH std", "5th-12th grades", "Higher Secondary" | class 5 to 10, 10th, SSLC, plus one, plus two (science, commerce), class 1 to 5 |
| "Individual tuition", "1-to-1" | individual tuition, one to one tuition, one on one tuition, personal tuition |
| "GCC" | gulf, UAE, Dubai, Sharjah, NRI, abroad, "for Indian students", "from Kerala" |
| "all boards" | Kerala syllabus, state syllabus, state board, CBSE, ICSE |
| "Kozhikode" | Calicut and Kozhikode, plus Karaparamba, Mavoor, Ramanattukara |
| "Competitive" | entrance coaching, NEET coaching, KEAM coaching centre, CUET coaching centre |

If we rebuild or extend their site, one page per real offer (each only if Zealous truly runs it):

| Page | Main phrases | Supporting phrases |
|---|---|---|
| Home: one-to-one tuition in Calicut, online and offline | tuition centre in calicut, individual tuition centre calicut | one to one tuition in kerala, best tuition centre in calicut, online tuition calicut, online tuition kozhikode |
| Online tuition for Gulf families | online tuition in uae for indian, online tuition for nri students | online tuition classes in dubai for indian students, online tuition for gulf students, online tuition in gulf countries, online cbse tuition in uae, online tuition from kerala, online tuition for abroad students; Saudi, Qatar, Oman, Kuwait, Bahrain named in the copy |
| Kerala syllabus online tuition, classes 5 to 10 | online tuition kerala syllabus, kerala syllabus online tuition | online tuition for class 10 kerala syllabus, best online tuition in kerala for class 10, sslc online tuition, online tuition for class 9 state syllabus |
| CBSE tuition | cbse tuition centre calicut, online tuition cbse kerala | cbse online tuition kerala for class 10, cbse tuition centre ramanattukara |
| Plus One and Plus Two | plus two tuition centres in calicut, plus one tuition centres in calicut | online tuition for plus one students, plus two commerce online tuition |
| Entrance (NEET, JEE, KEAM, CUET) | neet coaching calicut, entrance coaching in calicut | jee coaching in calicut, keam coaching centre calicut, cuet coaching centre calicut |
| B.Tech and KTU | btech tuition calicut | ktu tuition online, btech online tuition kerala |
| Centre pages, one per centre, each with its own Google Business Profile | karaparamba tuition centre; mavoor tuition centre; ramanattukara tuition centre | tuition centre mavoor, tuition centre near ramanattukara, cbse tuition centre ramanattukara |
| Fees (ranges) and free demo class | online tuition fees in kerala | online tuition fees for 10th class, home tuition fees in kerala per month, online tuition demo class |

Quick wins that need no new site: a title such as "One-to-One Tuition in Calicut, Online & Offline | Zealous" (57 characters); a meta description naming classes 5 to 12, Kerala syllabus and CBSE, Gulf students and the three centres; `+91` in the tel link; the current number everywhere; a Ramanattukara Business Profile; website, hours and photos on Mavoor's.

Ad negatives (Search and Performance Max, if Google Ads start): jobs, job, vacancy, vacancies, teacher, tutor job, salary, work from home, part time, freshers, license, poster, template, meaning, PNG, logo, university, Pakistan, Malaysia, Singapore.

### 4.6 Our side: keywords for the case study page

The case study is read by tuition-centre and academy owners, not parents. Their phrases are graded in `edu-segments/demand-raw/graded.tsv` (7 Oct 2026): "how to promote tuition centre" A, "how to promote tuition classes" A, "tuition centre marketing strategy" B, "marketing for tuition centre" B, "digital marketing for tuition classes" B, "how to get students for tuition" B, "how to market tuition centre" B; "lead generation for tuition centres" and "tuition centre advertising agency" none. Also listed by Google (ungraded): "how to get students for online tuition", "how to get international students for online tuition", "how to promote tuition classes on instagram", "tuition centre advertisement malayalam", "tuition centre poster malayalam". The E6 post `coaching-centre-marketing-strategy` already owns the head term; the case study should link to it and the education page rather than chase the same phrase. Its natural angle is the one only Zealous shows: Malayalam presenter reels and Meta lead ads for a one-to-one tuition centre, run separately for Kerala parents and for Gulf (GCC) parents.

8 Oct additions:
- **Volumes are tiny but real** (Google Keyword Planner, 1 Sep 2025 to 31 Aug 2026, ranges only; `docs/research/keyword-planner/2026-10-07/`): "tuition centre marketing" India 10 to 100 a month, Kerala 0 to 10; "how to promote coaching centre" India 10 to 100, Kerala no data; "digital marketing for coaching classes" 10 to 100 in both. "coaching centre marketing", "digital marketing for coaching centre", "how to get students for coaching centre" and "how to increase admissions in coaching centre" have no data. A case study is a proof page, so it should be judged by enquiries from owners, not by traffic on these phrases.
- **Little competition from Kerala agencies:** in `edu-segments/serps.md` (read 8 Oct, still being written), no Kerala agency page ranks for the coaching phrases read; a Kerala IT consultant's blog posts (rajeshrnair.com) take "digital marketing for coaching centres kerala" #1 and #2. The agency proof found is Lead Lord's (Palakkad) portfolio page for a tuition centre and Quadcubes' (Calicut) SEO case study for an entrance coaching academy ("... Turned Search Visibility into Enquiries in 90 Days"). So ours would not be the first coaching case study from Calicut, but it would be the only one found about reels and Meta lead ads for a tuition centre, with Gulf parents as a second market, if Zealous says yes.
- **Parent-side volumes are still missing.** No Keyword Planner run has covered the phrases in §4.2 and §4.5; a Cowork run in the founder's Google Ads account (India, Kerala and the UAE) would add them.
- **Internal links that fit** (pages in the release-20 worktree, read 8 Oct): `/industries/education`; `/blog/coaching-centre-marketing-strategy` (dated 8 Oct, the head term); `/blog/education-marketing-case-studies` (the hub that lists our education results; add Zealous there once approved); `/blog/convert-enquiries-into-admissions` (follow-up, which the WhatsApp-only form makes hard); `/blog/cost-per-lead-benchmarks-india-uae` (Kerala and Gulf lead costs side by side); `/blog/education-marketing-calendar-kerala` (exam seasons such as Onam); `/blog/meta-ads-vs-google-ads-kerala`. Sister case studies in the same industry: VONA School of Design, Skymark Education, TasHeel Moral Academy, Clarix Education, DiYES International School and Xale CRM.

---

## 5. For the case study page

- **Ours vs theirs.** The founder says we do their marketing, videos, creatives and ads. The website shows no sign of our work (hand-built, unchanged since July 2025), so it is not shown as ours; at most it is "their existing one-page site" in a before-state line, if at all.
- **Visuals that are safe:** `instagram/ig-clean-light-a1-mockup.png` (or the dark one) in a phone frame; the three reels after inspector 1's frame check. Not the website (stock photos, contradictory claims, and nothing of ours). One judgement call for the founder: tile 9 (the Grand Opening poster) shows two local civic leaders' photos and names; that breaks no rule, but he may not want local politicians on our page (cropping the screenshot above row 3 avoids it but drops tile 7, the first of the founder's three reels; tiles 4 and 6 stay).
- **Child flags (every frame seen):** Instagram tile 2 (Onam reel, school boys' faces) and tile 3 (poster, a schoolboy's face) are blurred in the mockup copies. Tile 11 (the Mavoor "two years" reel) shows three schoolgirls' faces; only its top edge is in the mockup, with no faces, but never use that reel or a fuller grid without blurring them. Tile 6 (founder's video 02) has two small, soft background faces at desks; inspector 1 finds them adult office workers in the full-size video, and they are softened in the mockups anyway (8 Oct). Inside the founder's reels, inspector 1 flags stock cutaways with teen-looking girls in 02 and 03 (`media.md` §3). Tiles 1, 4, 5, 7, 8, 9, 10 and 12 show adults only or no people. On the website, the stock Higher Secondary photo shows teenagers' faces.
- **Public, dated facts we could state once the name is approved:** 3 centres in Kozhikode district (Karikkamkulam, Mavoor, Ramanattukara, opened 27 Jun 2026, their posts); online tuition for classes 5 to 12 in India and the Gulf (their posts); 554 Instagram followers on 7 Oct 2026 and 556 on 8 Oct (public counts; quote one with its date); the three reels' post dates. Ad figures stay in the optional block until Zealous says yes, as planned.
- **Never restate:** 98% or 100% success, 150k active students, "every student above 60 percent", "60% Improvement Target", full A+ "in the next 98 days" (YouTube), 5.0 stars without a count and date, the reels' like counts. Never show a lead's name or number, an ad account ID, or the business phone numbers unblurred.
- **Questions for the founder** (default in brackets):
  1. Which period of the ad account is ours, and did we run the 2024 to 2025 boosts? [only from our first campaign date; the report starts 13 Jun 2024]
  2. Which reels and posters are ours: all three videos sent, and the Onam and demo-class posters? [only the three videos sent]
  3. Did we build or touch zealouslearning.com? [no]
  4. Which number should a parent call: [phone number removed] or [phone number removed]? [[phone number removed], the one on the newest posts]
  5. Should we set up the Ramanattukara Google Business Profile and fill in Mavoor's? [yes, offer it as a follow-up]
  6. Is entrance coaching (NEET, JEE, KEAM, CUET) a real batch or a mention? [treat as a mention; don't build pages for it until confirmed]

---

## 6. Files (all under `scratchpad/zealous/`)

- `web.md`: this file.
- `site-audit.cjs`, `ig-shot.cjs`, `maps-probe.cjs`, `maps-probe2.cjs`: the browser scripts (muted, app links blocked, no clicks).
- `web-raw/home.html`, `home.headers`, `robots.txt`, `script.js`, `style.css`: the site as served at 20:07 IST.
- `web-raw/audit-desktop.json`, `audit-mobile.json`: the full audit (headings, links, images, errors, timings, file sizes, page text).
- `web-raw/shots/`: `desktop-hero.png`, `desktop-full.png`, `mobile-hero.png`, `mobile-full.png`, the splash frames, and smaller copies.
- `web-raw/assets/`: the site's images; `web-raw/course-images-sheet.jpg`: the five stock course photos side by side.
- `web-raw/maps-*.png`, `maps.json`, `maps2.json`: Google Maps listings; `zedacademy.html`: the unrelated Ramanattukara institute.
- `web-raw/psi-*.json`: PageSpeed Insights' quota refusals.
- `instagram/`: the screenshots in §3.3, `ig-info-*.json`, `reels-og.json` (the three reels' dates, likes and captions), `archive-v1-2026-10-07/` (the 7 Oct mockups, kept).
- `keywords/`: `ac.py`, `stems.txt`, `stems2.txt`, `targets.txt`, `cache.json` (every autocomplete answer, India and UAE), `mct.json` (typed-letter positions).
- 8 Oct recheck: `ig-tiles.cjs` (muted, logged out, no clicks) and `web-raw/recheck-2026-10-08/`: `home.html` and `home.headers` (today's copy, same page), `ig-profile.html` (Instagram's logged-out page source), `ig-web-profile-info.json` (the endpoint's refusal), `ig-tiles.json` (the 12 tiles with their captions), `tiles/tile-01.jpg` to `tile-12.jpg` (cover images, **research only: tiles 02, 03 and 11 show children**), `psi-*.json` (PageSpeed Insights answers), `other-profiles/` (YouTube, LinkedIn and Facebook pages as served, and `profiles.json`), `rdap.json` (domain record), `wayback-cdx.txt` (archive captures), `brand-ac.txt` (brand-name suggestions), `view/` (crops used for the checks). `psi_parse.py` summarises the PageSpeed answers.
