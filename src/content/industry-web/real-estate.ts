/**
 * Real estate website design: developers, builders and brokerages (28 Oct 2026).
 * Facts: DLD (Trakheesi permit, Madmoun QR, sale registration fees), Dubai Law No. 8 of 2007 (escrow), REGA's 2026
 * marketing and advertising regulations (LexisNexis, reporting the Saudi Gazette), Qatar's Law No. 22 of 2017 and the
 * Ministry of Justice's broker list (The Peninsula), the RERA Act 2016, the Kerala RERA Regulations 2020 and K-RERA's
 * order of 5 November 2024 (as cited in our post /blog/real-estate-video-marketing), the Kerala Migration Survey 2023
 * (via Outlook India) and ASCI's 2026 labelling guidelines. All read 28 Oct 2026; DLD, Law 8, LexisNexis, The Peninsula,
 * REGA's inquiry service, u.ae and the Kerala Regulations 2020 refetched in review the same day.
 * Real work: Luxart Builders and Hiline Developers, both Calicut builders, in their case studies' own words. Hiline's
 * first website has since been replaced by another team's, so it is told in the past tense. No Gulf property client:
 * the Dubai brokerage (Lintel) and the Calicut builder (Mukhappu Homes) are concept builds for fictional brands.
 */
import type { IndustryWebPage } from "./index";

const READ = "28 Oct 2026";

const page: IndustryWebPage = {
  slug: "real-estate-website-design",
  industry: "Real estate developers and brokerages",
  keyword: "real estate website design",
  title: "Real Estate Website Design for Developers and Brokers",
  metaDescription:
    "Real estate websites for developers, builders and brokers in Dubai, Saudi Arabia and Kerala: permit fields, floor plans, fee calculators and WhatsApp leads.",
  navLabel: "Real estate websites",
  eyebrow: "Websites for property firms",
  tagline: ["Plans, prices", "and the permit, in view."],
  h1: "Real estate website design for developers, builders and brokerages",
  summary:
    "Marketlube designs and builds websites for property developers, home builders and brokerages in Kerala and the Gulf, from Calicut, with no office in the Gulf. We designed and built the Luxart Builders website and Hiline Developers' first website, both for Calicut builders, and our concept builds show the same thinking for a fictional Dubai brokerage and a fictional Calicut villa builder. Each site puts what buyers ask first on the page: the permit or RERA number, the full cost, the payment plan, the floor plan and a one-tap enquiry.",
  facts: [
    { label: "Core pages", value: "Projects, listings, floor plans, costs" },
    { label: "Regulator fields", value: "DLD permit, REGA licence, K-RERA number" },
    { label: "Enquiries", value: "WhatsApp carrying the listing reference" },
    { label: "Real work", value: "Two Calicut builders' websites" },
    { label: "Samples", value: "Lintel and Mukhappu Homes, concept builds" },
    { label: "Team", value: "Calicut, Kerala; no Gulf office" },
  ],
  introTitle: "Buyers check the numbers before they call.",
  intro:
    "A home is the largest thing most families ever buy, and they research it for months before a site visit. By the time someone sends a WhatsApp message, they have usually compared your project with four others on the portals, read the floor plan on their phone and tried to work out what the price leaves out. A property website earns its keep when it answers those questions better than the portal listing does, and when it shows the registration details a careful buyer looks for.\n\nThose details differ by market. In Dubai every property advert needs a Dubai Land Department permit, and DLD has required its Madmoun QR code on print and audiovisual adverts since 24 April 2023. In Saudi Arabia each advert needs a valid REGA advertising licence, and its number shows on the advert. In Kerala, a registered project's website has to show the K-RERA registration number, the K-RERA web address and the project's QR code. We build a field for each into the listing or project template, so a page cannot go live with the gap empty.\n\nOur own property work so far is in Kerala: the Luxart Builders website and Hiline Developers' first website, for two Calicut builders. We have not built a site for a Gulf developer or brokerage, so the samples on this page are concept builds: our Lintel concept build, a real estate website for a fictional Dubai brokerage, and our Mukhappu Homes concept build, a builder website for a fictional Calicut home builder. Each is labelled as a concept build on the page itself. The rules below are what we build features for; whether a listing complies stays with your business and your advisers, and nothing here is legal advice.",
  needsTitle: "Permit, cost, plan, stage: what a property site must show.",
  needs: [
    {
      need: "Every Dubai listing carries its DLD permit and QR code",
      why:
        "DLD has told real estate companies to show the QR on print and audiovisual adverts since 24 April 2023; scanning it shows whether the advert is approved and still valid, and whether the home has already been sold or let.",
      feature:
        "Listing templates with required fields for the Trakheesi permit number and its Madmoun QR code.",
      youGet: [
        "A permit number and QR slot on every listing card and listing page",
        "A listing that will not publish while either field is empty",
        "An expiry date per permit, so a lapsed listing is unpublished, not left live",
        "Fields for the broker's and the office's registration numbers on the team pages",
      ],
      source: {
        name: "Dubai Land Department, Madmoun service to verify real estate ads via QR codes",
        url: "https://dubailand.gov.ae/en/news-media/dubai-land-department-provides-madmoun-service-to-verify-validity-of-real-estate-ads-via-qr-codes/",
        read: READ,
      },
    },
    {
      need: "K-RERA details on every Kerala project page",
      why:
        "Section 11(2) of the RERA Act requires adverts to mention prominently the Authority's website address and the registration number, and section 3 bars advertising a project that must register before it is registered.",
      feature:
        "A project template that prints the K-RERA registration number, the K-RERA website address and the project's QR code together, high on the page and again beside the enquiry form.",
      youGet: [
        "Registration number, K-RERA address and scannable QR on each project",
        "A draft state that keeps a project offline until its registration number is entered",
        "The agent's own K-RERA number on pages run by a registered channel partner",
        "The occupancy certificate slot on completed projects",
      ],
      source: {
        name: "Government of India, The Real Estate (Regulation and Development) Act, 2016 (K-RERA copy)",
        url: "https://reraonline.kerala.gov.in/PDF/RERA%20Act,%202016.pdf",
        read: READ,
      },
    },
    {
      need: "The full cost of buying, not just the price",
      why:
        "In Dubai, DLD's sale registration page lists, among other fees, a transfer fee of 2% of the sale value from the seller and 2% from the buyer, a AED 250 title deed fee, AED 10 knowledge and AED 10 innovation fees, and a Real Estate Trustee Centre fee of AED 4,000 plus VAT (AED 2,000 plus VAT below AED 500,000).",
      feature:
        "A cost calculator that adds the government fees to the price. Each line links to the official page and shows the date it was checked, because fees change.",
      youGet: [
        "A cash or mortgage switch, with every fee shown line by line",
        "Each official fee linked to its source page, with the date checked",
        "Your own agency fee or booking amount as an editable line",
        "Map and trustee centre fees counted too, so the smaller fees are not left out",
      ],
      source: {
        name: "Dubai Land Department, Property Sale Registration",
        url: "https://dubailand.gov.ae/en/eservices/property-sale-registration/",
        read: READ,
      },
    },
    {
      need: "Off-plan buyers want the payment plan and the build stage",
      feature:
        "Payment schedules drawn as instalments with the quarter or construction milestone each falls due, and a stage tracker per project with dated site photographs. For Dubai projects we add a plain note on escrow: under Law No. 8 of 2007, off-plan buyers' payments go into an escrow account in the project's name, held with an escrow agent and kept for building that project.",
      youGet: [
        "Instalments in the local currency, with the due milestone beside each",
        "A progress bar per project that your team moves as the build moves",
        "Dated stage photos and short walkthroughs in a gallery per project",
        "Handover date shown on the card, the page and the enquiry message",
      ],
      source: {
        name: "Dubai Legislation Portal, Law No. (8) of 2007 Concerning Escrow Accounts for Real Estate Development",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%288%29%20of%202007.html",
        read: READ,
      },
    },
    {
      need: "Floor plans a buyer can read on a phone",
      feature:
        "Floor plans drawn as scalable vector graphics instead of brochure images, so they stay sharp when pinched on a phone. A room list beside each plan highlights the room on the drawing, and sizes switch between square feet and square metres.",
      youGet: [
        "Plans that zoom without blurring, with no PDF download needed",
        "A sq ft and m² switch on every room size and the built-up area",
        "Tabs for each unit type and each floor of a villa or townhouse",
        "Carpet area and built-up area labelled separately for Kerala projects",
      ],
    },
    {
      need: "Inventory that matches what is actually for sale",
      feature:
        "A listings and projects database your sales team updates from an admin panel, with each unit marked available, booked or sold. Filters by community or location, bedrooms, price band and ready or off-plan let a buyer narrow twelve homes or three hundred units without a portal-style card wall.",
      youGet: [
        "Available, booked and sold states that change on the site the moment your team sets them",
        "Filters and sort orders that keep the visitor on the same page",
        "A page per community or location with schools, transport and service charges",
        "An admin view that sales staff can use without calling us",
      ],
    },
    {
      need: "Enquiries that reach a broker with the right listing",
      feature:
        "Enquiry routes that carry the listing or project reference with them: a WhatsApp button that writes the message for the buyer, a short callback form and a site visit request with open slots. Visitors can save a shortlist and send it in one message, so the broker knows which homes they mean.",
      youGet: [
        "WhatsApp messages that open with the listing reference already in them",
        "A callback form that takes a name, a mobile number with country code and a time",
        "Site visit requests by date, with a video call option",
        "Each form tagged with the page and campaign it came from",
      ],
    },
    {
      need: "Families buying in Kerala from the Gulf",
      why:
        "A section for buyers abroad matters to a Kerala builder: the Kerala Migration Survey 2023 estimated 2.2 million emigrants from the state, 80.5% of them in GCC countries.",
      feature:
        "A section for buyers abroad that sets out call hours in Gulf time, video walkthroughs, payment by stage and how paperwork such as a power of attorney is handled.",
      youGet: [
        "Call and visit hours shown in UAE, Saudi and Qatar time",
        "A video site visit option on the booking form",
        "A plain page on paying from abroad, written with your accountant",
        "Short Malayalam lines for the relatives who read along",
      ],
      source: {
        name: "Outlook India, Kerala Migration Survey 2023",
        url: "https://www.outlookindia.com/national/employment-migration-at-saturation-point-student-migration-on-the-rise-survey",
        read: READ,
      },
    },
  ],
  pagesTitle: "From the launch banner to the site visit slot.",
  pages: [
    {
      name: "Home",
      body: "The current launch or the homes on the market now, a search by location, type and budget, the registration details and one enquiry button that follows the visitor down the page.",
    },
    {
      name: "Projects",
      body: "For developers and builders: ongoing, completed and newly launched projects, each card with its starting price, build stage, handover date and registration number.",
    },
    {
      name: "Project page",
      body: "One per project: gallery, location map, floor plans, specifications, amenities, payment plan, stage photographs, registration and QR, and the site visit form.",
    },
    {
      name: "Listings",
      body: "For brokerages: buy, rent and off-plan tabs with filters, each row showing the permit, size, price and service charge or rent terms.",
    },
    {
      name: "Listing page",
      body: "Photos, floor plan, the cost panel, the permit and QR, the broker who handles it and a WhatsApp button carrying the reference.",
    },
    {
      name: "Floor plans and specifications",
      body: "Every unit type's plan in one place, with room sizes and a build sheet listing structure, finishes, fittings and brands.",
    },
    {
      name: "Costs and payment plans",
      body: "The fee calculator, off-plan instalment schedules and, for rentals in Dubai, how yearly rent splits into cheques.",
    },
    {
      name: "Areas",
      body: "A page per community or locality with what it is like to live there, so the site answers the searches that name a place.",
    },
    {
      name: "Buying from abroad",
      body: "For overseas and Gulf-based buyers: call hours, video visits, staged payments and the documents a remote purchase needs.",
    },
    {
      name: "About and team",
      body: "The firm's history, its registration and licence numbers, and each broker or sales lead with their own registration number.",
    },
    {
      name: "Contact and site visits",
      body: "Office address, a map, WhatsApp, a callback form and a site visit request with open days to pick from.",
    },
  ],
  marketsTitle: "One listing, four regulators' fields.",
  markets: [
    {
      market: "Dubai and the UAE",
      body: "DLD issues advertising permits through Trakheesi for fourteen kinds of advert, including electronic, classified and promotion platform ads, in one working day: AED 1,000 for most permits and AED 5,000 for a project launch event, plus a AED 20 knowledge and innovation fee. A broker applying for most permit types attaches its marketing contract with the owner, so our listing form asks for the permit and the contract reference before anything else. The UAE portal lists a five-year Golden visa for real estate investors, with a minimum capital of AED 2 million, and we keep that to a link to the official page: a broker's site should never promise residency.",
      source: {
        name: "Dubai Land Department, Real Estate Ad Permit",
        url: "https://dubailand.gov.ae/en/eservices/real-estate-ad-permit/",
        read: READ,
      },
    },
    {
      market: "Saudi Arabia",
      body: "REGA has approved Real Estate Marketing and Advertising Regulations, reported by LexisNexis on 8 May 2026. They apply across social media, online platforms, print, broadcast and billboards: an advert shows its licence number, the property's type, location, area, description and value, the price, rent or brokerage fee, and a valid contact, and it comes down once the deal is done or the licence expires. Only owners, their authorised representatives or licensed brokers may advertise. On a Saudi listing template we make those fields required, add a licence expiry date that takes the listing offline, and build the Arabic version first.",
      source: {
        name: "LexisNexis, KSA Real Estate Authority approves marketing and advertising regulations",
        url: "https://www.lexisnexis.com/blogs/ae-legal/b/insights/posts/ksa-real-estate-authority-approves-marketing-advertising-regulations",
        read: READ,
      },
    },
    {
      market: "Qatar and the other Gulf markets",
      body: "Qatar licenses brokers under Law No. 22 of 2017, and the Ministry of Justice publishes its list of licensed brokers with each licence number and contact; the June 2025 update listed 672. A buyer can check a Doha brokerage against that list, so its licence number belongs on the team and contact pages. For Oman, Bahrain and Kuwait we confirm the current advertising rules for your market before the quote, rather than assume Dubai's apply.",
      source: {
        name: "The Peninsula, Ministry of Justice announces update to licensed real estate brokers list",
        url: "https://thepeninsulaqatar.com/article/24/06/2025/ministry-of-justice-announces-update-to-licensed-real-estate-brokers-list",
        read: READ,
      },
    },
    {
      market: "Kerala",
      body: "Kerala's RERA Regulations, 2020 apply the advertising rule to print, electronic and social media, and K-RERA's order of 5 November 2024 names websites: the QR code from the project's page on the K-RERA portal must be prominently displayed and easily scannable. A registered agent's own adverts carry its agent number as well as the project's. Plans, specifications and loan papers are usually read in English, so we keep those in English and use Malayalam for headings and the site visit invitation.",
      source: {
        name: "K-RERA, Kerala Real Estate (Regulation and Development) Regulations, 2020",
        url: "https://reraonline.kerala.gov.in/PDF/Kerala%20RERA%20Regulations%202020.pdf",
        read: READ,
      },
    },
  ],
  samplesTitle: "Two property sites you can click through.",
  concepts: ["real-estate-website-dubai", "builders-website-calicut"],
  workTitle: "Websites we built for Calicut builders",
  work: [
    {
      caseStudy: "luxart-builders",
      line:
        "Luxart Builders is a premium home builder in Calicut that pairs each homeowner with one of its empanelled architects. We designed and built luxartbuilders.com around that model, with projects grouped by architect and an enquiry button that opens WhatsApp in one tap. It has been live since July 2025.",
      image: {
        src: "/case-studies/luxart/luxart-site-home-1440.webp",
        alt: "Luxart Builders website home page: Premium Housing at not so premium pricing, above Luxart's own counters and an Enquire now button",
        width: 1440,
        height: 900,
      },
    },
    {
      caseStudy: "hiline-developers",
      line:
        "We designed and built Hiline Developers' first website, live by December 2024. It opened on a white villa at dusk under the words \"Your Dream Place\", with projects as a gallery of rounded cards and a property management section for owners. Hiline has since moved to a new website built by another team.",
      image: {
        src: "/case-studies/hiline/hiline-first-site-laptop.webp",
        alt: "Hiline's first website on a laptop, from our portfolio: Your Dream Place in light serif capitals over a white villa at dusk",
        width: 760,
        height: 1013,
        position: "50% 32%",
      },
    },
  ],
  pricesTitle: "Prices for a builder's or a broker's site.",
  prices: ["web-site", "web-nextjs", "care-web"],
  priceNote:
    "Before GST for Kerala firms, and before VAT where it applies to Gulf firms. A builder with a handful of projects usually fits the business website; a brokerage with a listings database and filters needs the Next.js build. Your written quote lists the number of project and listing templates, the floor plans we draw, the fee calculator and payment plan schedules, the regulator fields, the Arabic or Malayalam version and any portal feed.",
  included: [
    "Project and listing templates your team fills in from an admin panel",
    "Required fields for the DLD permit and QR, the REGA licence or the K-RERA number and QR",
    "Floor plans drawn as vector graphics, with a sq ft and m² switch",
    "A buying-cost calculator with each official fee linked to its source",
    "Off-plan payment schedules and a build stage tracker per project",
    "WhatsApp, callback and site visit enquiries that carry the listing reference",
    "A page per community or locality, written to be found in search",
    "Enquiry tracking by project and listing, so you can see which launch brings the calls",
  ],
  notIncluded: [
    "Applying for Trakheesi permits, REGA licences or K-RERA registration: your firm holds those",
    "Property photography, drone footage and 3D renders, quoted separately",
    "Automatic feeds to property portals, scoped once we see the portal's format",
    "Legal review of your fee figures, payment plans and disclosures",
    "Running your property ads, which is a separate service",
  ],
  process: [
    {
      title: "An inventory call",
      body: "We start with what you sell: how many projects or listings, which markets, which permits or registrations each carries and who on your team updates them. A brokerage and a villa builder need different templates, and this call decides which.",
    },
    {
      title: "The listing model and quote",
      body: "You get the site map, the fields every project or listing will hold (permit, stage, service charge, payment plan, plan drawings) and a written quote with dates. Getting the fields right first is what keeps the site accurate after launch.",
    },
    {
      title: "One project page, then the rest",
      body: "We design the home page and one full project or listing page first, using a real project of yours. Once you approve that, the remaining pages follow its pattern, and you review them as links on your phone.",
    },
    {
      title: "Load the inventory and test it",
      body: "We build the admin panel, draw the floor plans, load your current inventory and connect WhatsApp and the forms. We then try to publish a listing with no permit, let a permit lapse and send a WhatsApp enquiry from each listing type, and fix whatever gets through.",
    },
    {
      title: "Launch and train the sales team",
      body: "We launch on your domain and run a session with the people who add listings and move build stages, so the site stays current without us. The care plan covers updates, backups and fixes after that.",
    },
  ],
  faqs: [
    {
      question: "What should a property developer's website show for each project?",
      answer:
        "A page per project with its location, floor plans, specifications, payment plan, current build stage and handover date, and the registration details your regulator asks for, such as the K-RERA number and QR in Kerala. Add completed projects with photographs, a page per locality, and a site visit request. Buyers compare projects on their phones, so the plans and the enquiry button have to work well there.",
      informational: true,
    },
    {
      question: "Do listings on a Dubai brokerage website need the DLD permit?",
      answer:
        "Treat every listing as an advert. DLD's Trakheesi permit covers fourteen kinds of advert, including electronic ads, classified ads and real estate promotion platforms, and since 24 April 2023 DLD has required companies to show the Madmoun QR code on print and audiovisual adverts so buyers can check them. Show the permit number and QR on each listing, and confirm anything unclear with DLD.",
      informational: true,
    },
    {
      question: "Can a Kerala builder list an unregistered project online?",
      answer:
        "Not if the project has to register. Section 3 of the RERA Act bars advertising, marketing, booking or offering such a project for sale, or inviting people to buy, before it is registered. Once it is registered, section 11(2) requires the registration number and the Authority's website address to appear prominently, and K-RERA's order of 5 November 2024 adds the project's QR code on websites too. Your adviser confirms whether a project needs to register.",
      informational: true,
    },
    {
      question: "What does a property advert in Saudi Arabia have to show?",
      answer:
        "Under REGA's Real Estate Marketing and Advertising Regulations, reported in May 2026, each advert needs a valid advertising licence and must show the licence number, the property's type, location, area, description and value, its price, rent or brokerage fee, and a valid contact. Only owners, authorised representatives or licensed brokers may advertise. REGA's inquiry service lets brokers, owners and buyers check a licence by its number and see whether it is active, expired or cancelled.",
      informational: true,
    },
    {
      question: "How should renders of an unbuilt project be labelled?",
      answer:
        "In India, ASCI's guidelines on synthetically generated content, released on 29 September 2026, make a label mandatory when an advert shows a product that does not yet exist, with a 3D model of an unbuilt housing complex as their example. They take effect three months after publication. A line such as \"Computer-generated impression\" on each render works, and showing facilities that will not exist is not allowed with or without a label.",
      informational: true,
    },
    {
      question: "Does a brokerage need its own website if it lists on the portals?",
      answer:
        "The portals bring volume, but a listing there sits beside your competitors' and the enquiry history stays on the portal. Your own site is where a buyer checks who you are, reads your area notes and sends a shortlist straight to your broker. Most firms do both: the portals for reach, and their own site for the listings, the team and the enquiries they keep.",
      informational: true,
    },
  ],
  related: [
    { text: "Real estate lead generation in Dubai", href: "/blog/real-estate-lead-generation-dubai" },
    { text: "Real estate video marketing for Kerala builders", href: "/blog/real-estate-video-marketing" },
    { text: "Website development for Dubai and the UAE", href: "/website-development-company-dubai" },
    { text: "Website development for Saudi Arabia", href: "/website-development-company-saudi-arabia" },
    { text: "Web design in Calicut", href: "/web-design-company-calicut" },
    { text: "Web development", href: "/services/web-development" },
    { text: "Pricing", href: "/pricing" },
    { text: "Projects and concept builds", href: "/projects" },
  ],
  sources: [
    {
      name: "K-RERA, Order of 5 November 2024 on QR codes and registration details in advertisements (archived copy)",
      url: "https://web.archive.org/web/20250417182911/https://rera.kerala.gov.in/storage/documents/332.pdf",
      read: READ,
    },
    {
      name: "REGA, Real estate advertisement licence inquiry service",
      url: "https://rega.gov.sa/en/media-center/news/rega-launches-real-estate-advertisement-license-inquiry-service/",
      read: READ,
    },
    {
      name: "UAE Government portal, Golden visa",
      url: "https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa",
      read: READ,
    },
    {
      name: "ASCI, Guidelines for Responsible Labelling of Synthetically Generated Content in Advertising",
      url: "https://www.ascionline.in/wp-content/uploads/2026/09/Guidelines-for-Responsible-Labelling-of-Synthetically-Generated-Content-in-Advertising.pdf",
      read: READ,
    },
  ],
  updated: "2026-10-28",
};

export default page;
