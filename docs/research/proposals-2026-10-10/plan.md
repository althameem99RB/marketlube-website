# Proposals on marketlube.in: the first one, for a Kuwait student transport company (plan, 10 Oct 2026)

**Founder's brief (10 Oct, about 13:45 to 13:55 IST):** a proposal PDF and a page for it, in very easy language and our colour blocks, with references and screenshots of work we have done, priced as he set it; then "make the link on marketlube.in/proposals/projectname ... so we can use that for seo as well. compounded as we generate more proposals"; the name "Student and driver management platform, or transportation management system"; "plan first, only then execute"; "really fast, with parallel agents, and live on vercel". Builds only after his go.

## 1. What we publish

| Item | Detail |
|---|---|
| Page | `marketlube.in/proposals/school-transport-management-system-kuwait`, indexable, in the sitemap |
| Title (at most 60) | "School Transport Management System, Kuwait: Proposal" (51) |
| H1 | "Student and Driver Management Platform" with the line "A transport management system for a student transport company in Kuwait" |
| Product name | **SafarDesk** (default; "safar" means a journey in Arabic, Urdu and Malayalam). Backup: RouteRoll (routes plus roll call). Both checked for clashes before the build freezes |
| PDF | `marketlube.in/proposals/school-transport-management-system-kuwait.pdf`, about 12 A4 pages, made from the same content, so the page and the PDF never disagree |
| Client | never named: "a student transport company in Kuwait (about 60 vehicles, 60 staff and 700 students)" |
| Hub | `/proposals` lists proposals; it stays noindex until it holds 3, so it is never a thin page |

## 2. The page, top to bottom (the PDF follows the same order)

1. **Header:** the H1, SafarDesk, "Prepared 10 October 2026", two buttons: "Download the proposal (PDF)" and "Talk to us".
2. **At a glance:** 60 vehicles, 60 staff, 700 students, one system: a phone app that installs from the browser, and a desktop web app.
3. **What you asked for, what you get:** their 7 needs, each mapped to a module in plain words: students and accounts; monthly fees and what is outstanding; daily trips and attendance; vehicles and drivers; salaries and payroll; fuel, expenses and maintenance; accounts and reports.
4. **Who logs in:** owner or admin, accounts, transport manager, driver, and student or parent (a student ID and a password). What each one sees and does.
5. **Sample screens (interactive):** tap through by role: admin dashboard; student login; a student's record; student search; the driver's day (route, stops, attendance); vehicles, fuel and maintenance; fees and outstanding; payroll; reports. Drawn in HTML inside phone and desktop frames, labelled "Sample screen with made-up data". Students appear only as an ID and an address (for example "STU-24017, Block 4, Street 12, Salmiya"); amounts in Kuwaiti dinars; drivers and staff by role and ID.
6. **A day in SafarDesk:** morning routes and attendance, fee reminders, fuel and maintenance entries, month-end payroll and reports.
7. **How it is built:** phone app (PWA) and desktop web app; hosting on AWS (a Middle East region, near Kuwait) or Supabase; daily automatic backups; HTTPS, hashed passwords, role-based access; your data is yours and can be exported any time.
8. **Work we have done:** screenshots already public on marketlube.in, with their labels: Xale CRM (built by the team behind Marketlube), ReelsBuddy's ERP (a Marketlube company: its sales, projects, HR, and accounts and auditing modules, described, not shown), the branch accounts dashboard on /work (client withheld), ZAJEL in Dubai (customs portal and app design, website), Skymark Education's CRM. Each links its case study.
9. **Timeline:** first draft within 4 to 7 days of starting; testing 1 week; the whole project delivered within 4 weeks. A simple week-by-week chart.
10. **Price** (exactly as set):
    - INR 2,50,000 in total, including 3 months of server charges.
    - 50% advance (INR 1,25,000); 50% on completion and testing approval (INR 1,25,000).
    - From month 4: INR 2,000 to 4,000 a month, or less, depending on usage. This is the annual maintenance (INR 2,000 to 4,000 a month times 12) and includes the server and hosting.
    - Domain: extra, about INR 1,000 to 2,000 a year.
11. **Optional extras, quoted separately:** KNET online fee payments (through a Kuwaiti payment gateway), SMS or WhatsApp alerts to parents, live bus location from the driver's phone, an Arabic interface, App Store and Play Store apps.
12. **Questions buyers ask:** paying online, Arabic, what happens without internet, who owns the data, training, support hours, how we start.
13. **Next steps and contact:** approve, 50% advance, kick-off call, first draft in 4 to 7 days. Marketlube, 1414, 4th Floor, Phase 1, HiLITE Business Park, Kozhikode, Kerala 673014, India; +91 90616 63675; hello@marketlube.in.

## 3. SEO, and how it compounds

- Each proposal is a real, detailed page: the buyer's need, the solution, sample screens, the price and the timeline. It targets the solution and the place in its title and slug (here "school transport management system", "transport management system kuwait", "student transport software", "bus fee management").
- Schema: Service with an Offer (INR 2,50,000), BreadcrumbList; no FAQ markup on our own prices (our rule).
- Links in: the custom software, ERP and app development pages; the /proposals hub once it holds 3.
- Every new proposal must carry its own facts (the unique-facts lint applies), never a template with a new name swapped in, so the library never reads as doorway pages.
- Measure: rank-tracker rows for the page's phrases; a Keyword Planner check of 30 school-transport phrases in the next Cowork run.
- Pace: one new URL now, inside the weekly budget (Google has indexed about 30% of our pages, so proposals go out one or two a week, not in bulk).

## 4. Build: parallel agents, then live

| Step | Agents, in parallel where possible | Time |
|---|---|---|
| A | Facts and assets: Kuwait details (KNET gateways, addresses), hosting costs, our published screenshots, brand tokens, the name check | about 20 min |
| B | At the same time: the route, types, sitemap and metadata; the interactive sample screens; the page sections | about 45 min |
| C | Content: every line of copy, from A's facts, into one data file both the page and the PDF read | about 20 min |
| D | The PDF from the page's print layout (headless Chrome, A4), then a production build and seo-lint | about 20 min |
| E | Two reviewers: words, facts and prices; pages, phones and the PDF | about 25 min |
| F | Fixes, then deploy to Vercel, live checks, IndexNow and a Search Console request | about 30 min |

**ETA: live on marketlube.in about 2 to 2.5 hours after your go.** Push 24a (already building) deploys separately when it passes.

## 5. Decisions (each default runs unless you say otherwise)

| ID | Question | Default |
|---|---|---|
| P1 | Product name | SafarDesk (backup RouteRoll) |
| P2 | URL | `/proposals/school-transport-management-system-kuwait` |
| P3 | Show the price on the public page | Yes, as above |
| P4 | Show Kuwaiti dinars beside rupees | Rupees only, with "we can invoice in KWD at the day's rate" |
| P5 | Who owns the code | Your data is always yours; the source code is handed over on request after the final payment |
| P6 | Optional extras listed | All five, "quoted separately" |
