/**
 * The SafarDesk proposal (10 October 2026): a school transport management
 * system for a student transport company in Kuwait, never named. Plan:
 * docs/research/proposals-2026-10-10/plan.md (the founder's go, P1 to P6
 * defaults). The page and its PDF both read this file, so they never
 * disagree. Copy: very easy English, for an owner reading on a phone.
 *
 * Calls made in this copy, from the step A facts and the proof plan
 * (scratchpad proposals-26/facts.md and proof-brand.md, read 10 Oct 2026):
 * - Hosting: Supabase or AWS in Mumbai (ap-south-1), Frankfurt second. Never
 *   "AWS (a Middle East region)": on 15 Sep 2026 AWS said it cannot restore
 *   data held only in Bahrain (me-south-1), one UAE zone (me-central-1) is
 *   lost, and Supabase has no Middle East region. "The nearest region both
 *   services offer" is true of Mumbai without naming anyone's outage.
 * - "Safar" means a journey in Arabic and Urdu (verified); Malayalam is not
 *   verified, so it is left out. SafarDesk is a working name: never print
 *   safardesk.com or safardesk.in (someone else registered them).
 * - KNET and the four gateways (Tap Payments, MyFatoorah, UPayments, Hesabe):
 *   each licensed or approved by the Central Bank of Kuwait, per the facts.
 * - Support hours: site.ts "Mo-Sa 09:30-18:30" IST; Kuwait is UTC+3, 2 hours
 *   30 minutes behind, so 7:00 am to 4:00 pm in Kuwait.
 * - The domain line fits a .com; a .com.kw costs far more (about INR 12,000
 *   to 16,000 a year), so it is quoted separately.
 * - Live bus location from a web app works only while the driver's app is
 *   open on screen; screen-off tracking needs the store apps (both extras).
 * - Backups: "daily automatic cloud backups" of your data. Supabase's backups
 *   leave out uploaded files, so nothing here promises file backups.
 * - Proof: only what marketlube.in publishes, with its labels. ZAJEL: we
 *   designed the portal and the app and supported their development, and
 *   designed and built the website. ReelsBuddy's private app is described,
 *   never shown. Payroll has no published proof: never claimed as past work.
 *   Our own accounting software is never named or shown. The Branch Accounts
 *   CRM is left out (no card, no line in `summary`, no link to
 *   /work/accounts-crm-dashboard, no copy of its screenshot) until G27c says
 *   whether it is our accounting software and whether its picture may stay
 *   (CONSENT-REGISTER §2; review round 1, 10 Oct). No figure from inside any
 *   screenshot.
 * - Sample data (the screens and the tour): students by ID and a fictional
 *   area, block and street only; staff by role and ID; KWD with three
 *   decimals; Sunday to Thursday.
 */
import { safardeskTour } from "@/content/films";
import { whatsappHref } from "@/lib/whatsapp";
import type { Proposal } from "./types";

const SLUG = "school-transport-management-system-kuwait";

export const proposal: Proposal = {
  slug: SLUG,
  productName: "SafarDesk",
  title: "School Transport Management System, Kuwait: Proposal",
  metaDescription:
    "A school transport management system for Kuwait: students, fees, trips, drivers, payroll and accounts in one app, by the team behind Xale CRM. See the price.",
  // SEO release 1 (12 Oct 2026; docs/research/product-seo-pages-2026-10-11/plan.md 4.1.2, PP4): the H1 carries the
  // product's name and its phrase in one line. The old H1, "Student and Driver Management Platform", moved to the small
  // line above it, and the old second line is now part of the H1, so there is none. Nothing else on this page changed
  h1: "SafarDesk: a school transport management system for a student transport company in Kuwait",
  subtitle: "",
  kicker: "Proposal · Student and Driver Management Platform",
  preparedFor: "A student transport company in Kuwait (about 60 vehicles, 60 staff and 700 students)",
  preparedBy: "Althameem Ali, co-founder, Marketlube",
  date: "10 October 2026",
  validUntil: "9 November 2026",

  cta: {
    start: { label: "Start this project", href: whatsappHref("starting the SafarDesk project (the school transport proposal for Kuwait)") },
    contact: { label: "Contact us", href: "/contact?need=build" },
  },

  // The narrated film (src/content/films.ts safardeskTour, played on the page with FilmPlayer): its files and length
  tour: {
    title: `Take the ${safardeskTour.seconds}-second tour`,
    name: safardeskTour.title,
    caption:
      "A short narrated tour of SafarDesk's sample screens: the dashboard, students, the driver's app, fees, vehicles and fuel, payroll and reports, all with made-up data. The voice-over is AI-made.",
    src: safardeskTour.wide.src,
    poster: safardeskTour.wide.poster,
    duration: `PT${safardeskTour.seconds}S`, // the recorded film (TransportTour: TOUR_DURATION 58000 ms; both MP4s read 58.0 s)
  },

  atAGlance: [
    { label: "Vehicles", value: "60" },
    { label: "Staff", value: "60" },
    { label: "Students", value: "700" },
    { label: "Total price", value: "INR 2,50,000" },
    { label: "Delivery", value: "Within 4 weeks" },
    { label: "Maintenance and hosting", value: "From month 4: INR 2,000 to 4,000 a month, or less, depending on usage" },
  ],

  // Their four questions first: total cost, time, annual maintenance, hosting fees; then what they get and similar software
  summary: [
    "Total cost: INR 2,50,000, including the first 3 months of server charges. Time: the whole system within 4 weeks, and a first draft within 4 to 7 days of starting.",
    "Annual maintenance: from month 4, INR 2,000 to 4,000 a month, or less, depending on usage. That is INR 24,000 to 48,000 a year. Hosting fees: included in the maintenance, with no separate hosting bill. Only the domain is extra, about INR 1,000 to 2,000 a year.",
    "What you get: SafarDesk, one cloud system for all seven of your needs, from student registration to accounts. It works on a phone, as an app that installs from the browser, and on a desktop computer, from anywhere. “Safar” means a journey in Arabic and Urdu. SafarDesk is a working name, and we can put your company's name on it.",
    "Similar software we have built: the ERP that runs ReelsBuddy, our own video production company. The team behind Marketlube also built Xale CRM. For ZAJEL, a courier in Dubai, we designed its app and customs portal and supported their development. You can read about each one below.",
  ],

  // The client's 7 needs in their own words, in their order
  needs: [
    {
      need: "Student registration and account management",
      module: "Students and accounts",
      youGet: [
        "Each student registered with a unique student ID, like STU-24017",
        "The home address in Kuwait's format: area, block and street",
        "School, class timings, route, bus and pickup point for every student",
        "A fee account for each student: billed, paid and still due",
        "A login for each student, with the student ID and a password",
      ],
    },
    {
      need: "Monthly fee collection and outstanding payment tracking",
      module: "Fees and dues",
      youGet: [
        "Monthly fees for every student, set by your own fee rules",
        "Payments by cash, cheque or bank transfer, each with a receipt",
        "Who has paid this month, and who still owes",
        "Unpaid fees by student, and by how many months late",
        "Fee reminders, ready to print",
      ],
    },
    {
      need: "Daily class and attendance management",
      module: "Daily trips and attendance",
      youGet: [
        "Morning and afternoon trips on every route, Sunday to Thursday",
        "Pickup and drop times that follow each school's class timings",
        "Each student marked picked up or absent, on the driver's phone",
        "Today's attendance on the office dashboard, as the buses run",
        "Daily and monthly attendance reports",
      ],
    },
    {
      need: "Vehicle and driver management",
      module: "Vehicles and drivers",
      youGet: [
        "Every vehicle with its seats, route and service dates",
        "Drivers and bus attendants by staff ID, with licence details",
        "The driver and attendant on every trip, on record",
        "Alerts before a service is due, or a driving licence or insurance runs out",
      ],
    },
    {
      need: "Employee salary and payroll management",
      module: "Salaries and payroll",
      youGet: [
        "Every staff member by role and staff ID: drivers, attendants and office",
        "Basic pay, allowances and deductions, such as advances and unpaid leave",
        "Monthly payroll to check and approve",
        "A payslip for every staff member",
      ],
    },
    {
      need: "Vehicle expenses, fuel and maintenance records",
      module: "Fuel, expenses and maintenance",
      youGet: [
        "Fuel for each bus: litres, cost and the odometer reading",
        "Service and repair records, with the next service date",
        "Other costs, such as tyres, cleaning, insurance and permits",
        "What each vehicle costs to run, every month",
      ],
    },
    {
      need: "Complete accounting and financial reports",
      module: "Accounts and reports",
      youGet: [
        "Every income and expense in one place, with cash and bank balances",
        "Profit and loss for every month, and for the year",
        "Profit by route, so you can see which routes earn more",
        "Every report ready to download as Excel or PDF",
      ],
    },
  ],

  // Role names match `screens[].role` below
  roles: [
    {
      role: "Owner or admin",
      login: "Staff ID and a password, on desktop or phone",
      sees: ["Everything", "The live dashboard", "All reports", "Alerts and renewals", "Who sees what"],
    },
    {
      role: "Accounts",
      login: "Staff ID and a password, on desktop",
      sees: ["Fees and payments", "Receipts", "Payroll and payslips", "Expenses", "Accounts and reports"],
    },
    {
      role: "Transport manager",
      login: "Staff ID and a password, on desktop or phone",
      sees: ["Routes and trips", "Attendance", "Vehicles and service dates", "Fuel and repairs", "Drivers and attendants"],
    },
    {
      role: "Driver",
      login: "Staff ID, like DRV-012, and a password, on the phone app",
      sees: ["Today's route, stop by stop", "Picked up or absent, per student", "Odometer and fuel"],
    },
    {
      role: "Student or parent",
      login: "Student ID, like STU-24017, and a password, on the phone app",
      sees: ["Bus, route and pickup time", "Driver and attendant", "Attendance", "Fees: paid or due"],
    },
  ],

  // In the order the sample screens show them (src/components/proposals/transport); captions match what each screen draws
  screens: [
    {
      id: "admin-dashboard",
      role: "Owner or admin",
      title: "The owner's dashboard",
      caption: "The whole company on one screen: buses on the road, today's attendance, fees collected and still due, fuel spend, and alerts for services and renewals.",
    },
    {
      id: "student-login",
      role: "Student or parent",
      title: "Student login",
      caption: "Students and parents log in with the student ID and a password. The app installs from the browser, with no app store needed.",
    },
    {
      id: "student-record",
      role: "Student or parent",
      title: "A student's record",
      caption: "The bus and route, the driver and attendant, the pickup time, attendance this month and fees by month, in one place.",
    },
    {
      id: "student-search",
      role: "Transport manager",
      title: "Student search",
      caption: "Search by area, route or student ID. Each result shows the bus, pickup time and fee status, and opens the full record.",
    },
    {
      id: "driver-day",
      role: "Driver",
      title: "The driver's day",
      caption: "Today's route, stop by stop. The driver marks each student picked up or absent, and notes the odometer and the fuel added.",
    },
    {
      id: "vehicles",
      role: "Transport manager",
      title: "Vehicles, fuel and maintenance",
      caption: "Every bus with its driver, route and service dates, the fuel each bus used, and this month's running costs.",
    },
    {
      id: "fees",
      role: "Accounts",
      title: "Fees and dues",
      caption: "This month's fee roll: who has paid, when and how, and who still owes, with the months unpaid and reminders to print.",
    },
    {
      id: "payroll",
      role: "Accounts",
      title: "Payroll",
      caption: "All 60 staff by role and staff ID: basic pay, allowances and deductions, then net pay to check and approve, with payslips.",
    },
    {
      id: "reports",
      role: "Owner or admin",
      title: "Reports",
      caption: "The month's income, costs and profit, profit by route, and unpaid fees by how late they are, ready as Excel or PDF.",
    },
  ],

  // A school day in Kuwait (Sunday to Thursday; classes start from 7:15 am in 2026/27)
  day: [
    { time: "6:00 am", what: "Drivers open SafarDesk on their phones and see today's route, stop by stop." },
    { time: "6:20 am", what: "At each stop, the driver or bus attendant marks every student picked up or absent." },
    { time: "7:15 am", what: "Buses reach school. The owner's dashboard shows every trip, who travelled and who was absent." },
    { time: "9:00 am", what: "Accounts records fee payments by cash, cheque or bank transfer, and prints the receipts." },
    { time: "11:00 am", what: "The transport manager checks fuel and repair costs, and sees which buses are due a service." },
    { time: "1:30 pm", what: "Afternoon trips start, and attendance is marked again at every stop." },
    { time: "4:00 pm", what: "The office checks the day: trips, attendance, fees collected and fees still due." },
    { time: "Month end", what: "Payroll is checked and approved, payslips are ready, and the month's profit and loss is one click away." },
  ],

  tech: [
    {
      title: "A fast phone app, no app store needed",
      body: "SafarDesk installs from the browser. On Android, open the link in Chrome, tap the menu, then Install. On iPhone, open it in Safari, tap Share, then Add to Home Screen. It opens like any other app and is built to be quick on an everyday phone.",
    },
    {
      title: "A desktop web app for the office",
      body: "The office works in any browser, on any computer, at work or at home. It is one system with one set of data, so the phones and the office always match.",
    },
    {
      title: "Cloud hosting",
      body: "SafarDesk runs in the cloud on Supabase or Amazon Web Services (AWS), in Mumbai, India: the nearest region both services offer. Frankfurt, Germany, is the second choice.",
    },
    {
      title: "Daily automatic backups",
      body: "Your data is backed up to the cloud automatically every day, so it can be restored if something goes wrong.",
    },
    {
      title: "Safe logins",
      body: "Every connection is encrypted (HTTPS), as in online banking. Passwords are scrambled before they are stored, so no one can read them. Each person sees only what their role allows.",
    },
    {
      title: "Your data is always yours",
      body: "Export your data to Excel at any time. The source code is handed over on request after the final payment.",
    },
  ],

  customise: {
    title: "Anything and everything can be customised",
    body: "Every part of SafarDesk can be changed to fit the way your company works. Tell us how you work today, and we build SafarDesk around it.",
    points: [
      "Screens and fields: add, remove or rename any of them",
      "Fee rules: by area, route or school, with your own discounts",
      "Routes, stops, trips and school timings",
      "Reports with the numbers you need, laid out your way",
      "Roles: who sees what, and who can change it",
      "Your company's name, logo and colours, with Arabic screens as an extra",
    ],
  },

  otherSoftware: {
    title: "We can build other software too",
    body: "Based on your needs, we can build other software for your business: accounting, ERP, CRM, HR and payroll, booking or tracking apps, and websites.",
    links: [
      { label: "Custom software", href: "/services/custom-software-development" },
      { label: "ERP development", href: "/services/erp-development" },
      { label: "CRM development", href: "/services/crm-development" },
      { label: "App development", href: "/services/app-development" },
    ],
  },

  // Labels as marketlube.in words them; the pictures are already public there (proof-brand plan, 10 Oct 2026)
  work: [
    {
      name: "ZAJEL",
      label: "A customs portal, an app and a new website for a Dubai courier",
      what: "ZAJEL is a courier in Dubai. We designed the portal its clients use for customs documents with Dubai Customs, and supported its development. We designed the ZAJEL app, where people book a delivery, track it and follow the rider live on a map, and supported its build. We also designed and built its new website.",
      // The portal's sign-in (16:9) shows whole in the card's 16:10 frame; the app's tall tracking screen would show only its headline
      image: {
        src: "/case-studies/zajel/zajel-customs-portal-login.webp",
        alt: "Sign-in screen of ZAJEL's Dubai Customs Portal: the ZAJEL logo in collaboration with Dubai Customs, username and password fields, a Login button and a Register now link, beside an illustration of a ZAJEL counter and the line One Portal for All Customs Documents",
        width: 1600,
        height: 900,
      },
      href: "/case-studies/zajel",
    },
    {
      name: "ReelsBuddy's ERP",
      label: "ReelsBuddy, a Marketlube company",
      what: "ReelsBuddy is our own video production company. We built its whole ERP: leads and sales, a production board, accounts, HR and hiring, and reports. It is one web app made for phones, and it installs like an app. Staff roles and daily attendance are in it too. Its team also uses a private mobile app we built on the same system, as our team reports. It has sales, projects, HR, and accounts and auditing. That app is private, so we describe it here and do not show it.",
      href: "/case-studies/reelsbuddy",
    },
    {
      name: "Xale CRM",
      label: "Built by the team behind Marketlube",
      what: "Xale is a CRM for study abroad consultancies and academies, made by Xale Private Limited in Kozhikode. It runs as a web app and an Android app. Each staff role has its own follow-ups. Access is set by stage, branch and field. Students follow their applications in a portal, and every number in a report opens the leads behind it.",
      image: {
        src: "/case-studies/xale/xale-home-hero-desktop.webp",
        alt: "Xale CRM homepage: 'Turn Meta & WhatsApp enquiries into enrolled students' on a mint panel, beside two phones showing the Xale app's follow-ups and call analytics",
        width: 1440,
        height: 900,
      },
      href: "/case-studies/xale",
    },
    {
      name: "Skymark Education's CRM",
      label: "Skymark Education, study abroad consultancy",
      what: "Skymark Education is a study abroad consultancy with six offices across Kerala. Our team built Skymark a CRM to manage its enquiries. That CRM then grew into Xale, and Skymark runs on Xale today, as our team reports.",
      href: "/case-studies/skymark-education",
    },
  ],

  timeline: [
    { when: "Within 4 to 7 days", what: "The first draft of SafarDesk: the main screens, working, for you to try and comment on." },
    { when: "Weeks 2 and 3", what: "The full system: all seven parts, the phone app, the desktop web app and every role." },
    { when: "Week 4", what: "One week of testing with your team. We fix anything you find." },
    { when: "Within 4 weeks", what: "Delivery, and a walkthrough for your team." },
  ],

  // The founder's price block, word for word (10 Oct 2026)
  price: {
    total: "INR 2,50,000",
    includes: "In total, including 3 months of server charges.",
    payments: [
      { label: "50% advance", amount: "INR 1,25,000" },
      { label: "50% on completion and testing approval", amount: "INR 1,25,000" },
    ],
    after: "From month 4: INR 2,000 to 4,000 a month, or less, depending on usage.",
    maintenance:
      "This is the annual maintenance (INR 2,000 to 4,000 a month times 12, so INR 24,000 to 48,000 a year), and it includes the server and hosting.",
    domain: "Domain: extra, about INR 1,000 to 2,000 a year.",
    currencyNote: "All prices are in Indian rupees (INR). We can invoice in KWD at the day's rate.",
  },

  extras: [
    {
      name: "KNET online fee payments",
      note: "Parents pay the monthly fee online with their Kuwaiti bank card, through a payment gateway licensed by the Central Bank of Kuwait. Quoted separately.",
    },
    {
      name: "SMS or WhatsApp alerts to parents",
      note: "A message when a fee is due, or when a student is marked absent. Quoted separately.",
    },
    {
      name: "Live bus location",
      note: "The office and parents see the bus on a map, from the driver's phone, while the driver's app stays open during the trip. Quoted separately.",
    },
    {
      name: "An Arabic interface",
      note: "Every screen in Arabic, read from right to left. Quoted separately.",
    },
    {
      name: "App Store and Play Store apps",
      note: "SafarDesk in Apple's App Store and Google Play. A store app can also share the bus location with the phone's screen off. Quoted separately.",
    },
  ],

  included: [
    "The phone app, which installs from the browser, and the desktop web app",
    "All seven parts, one for each of your needs",
    "Logins for every role, with student ID logins for students and parents",
    "Cloud hosting and server charges for the first 3 months",
    "Daily automatic cloud backups",
    "1 week of testing with your team",
    "A walkthrough for your team at delivery",
  ],
  notIncluded: [
    "The domain: about INR 1,000 to 2,000 a year for a .com address (a Kuwaiti .com.kw costs more, so we quote it separately)",
    "Maintenance from month 4: INR 2,000 to 4,000 a month, or less, depending on usage",
    "The five optional extras, each quoted separately",
    "Fees charged by payment gateways and SMS or WhatsApp providers, if you add those extras",
    "New features, and changes after approval, quoted separately",
  ],

  terms: [
    "Payment: 50% advance (INR 1,25,000) to start, and 50% (INR 1,25,000) on completion and testing approval.",
    "This proposal is valid for 30 days from 10 October 2026, until 9 November 2026.",
    "Changes asked for after approval are quoted separately.",
    "Your data is always yours. The source code is handed over on request after the final payment.",
    "From month 4, the monthly maintenance covers the server, hosting, daily backups, security updates and fixes. New features are quoted separately.",
  ],

  // What a Kuwaiti owner asks (no FAQ markup: the answers are about our own offer)
  faqs: [
    {
      q: "Can parents pay the fees online?",
      a: "Yes, with the KNET extra. KNET is Kuwait's own debit card network. We connect SafarDesk to a payment gateway licensed by the Central Bank of Kuwait, such as Tap Payments, MyFatoorah, UPayments or Hesabe. Parents then pay with their Kuwaiti bank card. The gateway charges its own small fee on each payment. Without the extra, your office records cash, cheque and bank transfer payments in SafarDesk.",
    },
    {
      q: "Is SafarDesk available in Arabic?",
      a: "The base system is in English. An Arabic interface, with every screen in Arabic and read from right to left, is an optional extra, quoted separately.",
    },
    {
      q: "Does it work without internet?",
      a: "SafarDesk is cloud software, so it needs an internet connection to save and share data. Normal mobile data is enough. The phone app is light and opens fast, even on a weak signal. If your drivers often lose signal on their routes, tell us. We can make attendance save on the phone and send it when the signal comes back.",
    },
    {
      q: "Who owns the data, and where is it kept?",
      a: "You do. Your data is always yours, and you can export it to Excel at any time. It is kept in the cloud, on Supabase or AWS in Mumbai, India, with an automatic backup every day. The source code is handed over on request after the final payment.",
    },
    {
      q: "Will you train our team?",
      a: "Yes. At delivery, we give your team a walkthrough, role by role: the owner, accounts, the transport manager and the drivers. The driver's and the parent's screens are kept simple, so they need very little training.",
    },
    {
      q: "What support do we get?",
      a: "We look after SafarDesk after delivery. From month 4, the monthly maintenance covers the server, hosting, daily backups, security updates and fixes. Reach us on WhatsApp, by phone or by email. Our office in Kozhikode is open Monday to Saturday, 9:30 am to 6:30 pm India time, which is 7:00 am to 4:00 pm in Kuwait.",
    },
    {
      q: "What if we grow past 60 buses?",
      a: "SafarDesk grows with you. More buses, staff and students are just more records: there is no limit of 60. The monthly maintenance depends on usage, as the price section says.",
    },
    {
      q: "Can we change things later?",
      a: "Yes. Anything in SafarDesk can be changed. Fixes are part of the maintenance. New features, or changes after you approve the plan, are quoted separately, and you see the price before we start.",
    },
  ],

  nextSteps: [
    "Approve this proposal, on WhatsApp or by email.",
    "Pay the 50% advance: INR 1,25,000.",
    "Join a kick-off call. We confirm your routes, fee rules, roles and reports.",
    "See the first draft within 4 to 7 days.",
  ],

  pdf: { href: `/proposals/${SLUG}.pdf`, label: "Download the proposal (PDF)" },

  related: [
    { label: "Custom software development", href: "/services/custom-software-development" },
    { label: "ERP development", href: "/services/erp-development" },
    { label: "CRM development", href: "/services/crm-development" },
    { label: "App development", href: "/services/app-development" },
    { label: "ZAJEL case study", href: "/case-studies/zajel" },
    { label: "ReelsBuddy case study", href: "/case-studies/reelsbuddy" },
    { label: "Xale CRM case study", href: "/case-studies/xale" },
    { label: "Skymark Education case study", href: "/case-studies/skymark-education" },
  ],

  keywords: [
    "school transport management system",
    "transport management system kuwait",
    "student transport software",
    "school bus management software",
    "bus fee management",
  ],
};
