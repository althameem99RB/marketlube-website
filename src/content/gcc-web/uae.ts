/**
 * The UAE web development page (Dubai first, with Abu Dhabi and Sharjah), 27 Oct 2026.
 * Research: the gcc-research uae.json brief (sources read 27 Oct 2026). Only facts the research confirmed with high or
 * medium confidence; Telr's licence line and PayTabs' UAE acquiring (low or unconfirmed) are left out on purpose.
 * Real work: ZAJEL (case study "zajel"), in its own words. Concept builds are named only as concept builds.
 */
import type { GccWebPage } from "./index";

const READ = "27 Oct 2026";

const page: GccWebPage = {
  slug: "website-development-company-dubai",
  market: "uae",
  country: "United Arab Emirates",
  countryShort: "UAE",
  places: ["Dubai", "Abu Dhabi", "Sharjah"],
  keyword: "website development company dubai",
  title: "Website Development Company for Dubai and the UAE",
  metaDescription:
    "Websites for businesses in Dubai, Abu Dhabi and Sharjah, built from Calicut in UAE hours. Arabic, VAT-inclusive prices, UAE gateways: see the checklist.",
  navLabel: "Website development for the UAE",
  eyebrow: "Web development for the UAE",
  tagline: ["Websites built", "for the UAE."],
  h1: "Website development company for Dubai and the wider UAE",
  summary:
    "Marketlube designs and builds websites for businesses in Dubai, Abu Dhabi and Sharjah from Calicut, Kerala, in UAE working hours, over WhatsApp and video calls. We have no UAE office. We built ZAJEL's new website, live in English at zajel.com, and every UAE quote covers Arabic for what customers read, VAT-inclusive dirham prices, the e-commerce law's disclosures and your payment gateway.",
  facts: [
    { label: "Currency", value: "UAE dirham (AED)" },
    { label: "VAT", value: "5%, inside consumer prices" },
    { label: "Data law", value: "PDPL, Decree-Law 45 of 2021" },
    { label: "Consumer language", value: "Arabic, English alongside" },
    { label: "Government weekend", value: "Sat and Sun (Sharjah: Fri to Sun)" },
    { label: "Time gap", value: "UAE is 1 h 30 min behind Calicut" },
  ],
  introTitle: "What a UAE business should ask its web team.",
  intro:
    "Most agency pages that rank for this search lead with a Dubai street address and a +971 number. We have none of those, because we have no office, licence or staff in the UAE. The team designs and builds from HiLITE Business Park in Calicut, 90 minutes ahead of Dubai, and meets you on video calls and WhatsApp. What we can show instead is a Dubai website we built, sites you can open and click through, and a list of what the UAE asks of a business website, with the source for every line.\n\nThat list is the useful part. The consumer protection rules want website information and invoices in Arabic. Prices shown to consumers must include 5% VAT. The 2023 e-commerce law sets out what a shop has to show before anyone pays, and the federal data protection law reaches anyone outside the country who handles data of people in it, a web team in Calicut included. The ranking agency pages we read in October 2026 did not name these rules. Your quote from us names each one and what we build for it.\n\nOne honest limit: we build the features, and compliance stays with your business and its advisers. Nothing here is legal or tax advice, and every fact carries the date we checked it.",
  needsTitle: "What a UAE business website has to handle.",
  needs: [
    {
      title: "Arabic on what customers read",
      body:
        "The Consumer Protection Executive Regulations (Cabinet Resolution No. 66 of 2023, in force since 14 October 2023) require data, advertising, contracts, website information and invoices to be in Arabic at a minimum, with other languages allowed alongside. So a consumer site starts bilingual: a right-to-left Arabic version with its own addresses, linked to the English one with hreflang (ar-AE and en-AE), not a translate button. Our own ZAJEL site is in English today and our Arabic client work so far is design, so an Arabic site is scoped with a native Arabic writer before we quote. The ministry's list of laws now includes Cabinet Resolution No. 166 of 2026, which amends parts of it, so check the current text with your adviser.",
      source: {
        name: "Pinsent Masons, UAE consumer protection regime revamped",
        url: "https://www.pinsentmasons.com/out-law/analysis/uae-consumer-protection-regime-revamped",
        read: READ,
      },
    },
    {
      title: "Prices that include 5% VAT",
      body:
        "Prices published or advertised for taxable supplies must include VAT (Article 38 of Federal Decree-Law No. 8 of 2017, read with Article 27 of its Executive Regulation), and the penalty for not showing them that way is AED 5,000 per violation. Prices without VAT are allowed only for exports and for VAT-registered buyers, clearly labelled. We set up a shop to show VAT-inclusive dirham prices everywhere, and a trade portal to label \"excl. VAT\" where that applies.",
      source: {
        name: "Habib Al Mulla, VAT-inclusive displayed prices",
        url: "https://habibalmulla.com/articles/vat-inclusive-displayed-prices-rule-exceptions-and-implications/",
        read: READ,
      },
    },
    {
      title: "What the e-commerce law makes a shop show",
      body:
        "Federal Decree-Law No. 14 of 2023 covers selling through websites, apps and social media, including orders taken on Instagram, TikTok and WhatsApp. Your licence, address and contact details must be publicly available, and terms, prices, delivery fees and any payment charge must be set out before the customer pays; a charge not disclosed cannot be added later. Every order needs a detailed invoice, there must be a complaints channel with tracking, and customers can opt out of marketing. Since 28 November 2025 a first breach usually brings a warning and 15 days to fix it, and later ones fines of between AED 500 and AED 100,000.",
      source: {
        name: "BDO Legal, E-commerce in the UAE (Decree-Law No. 14 of 2023)",
        url: "https://www.bdolegal.ae/en-gb/insights/e-commerce-in-the-uae-understanding-the-impact-of-trading-by-modern-technological-means-law",
        read: READ,
      },
    },
    {
      title: "An e-commerce licence before the shop opens",
      body:
        "A mainland business selling online needs a commercial licence that includes e-commerce, from its own emirate's economic department, and e-commerce licences also need a TDRA no-objection certificate. A free zone company may need a local distributor or extra approvals to sell straight to the mainland. The licence then appears on the site, so we leave a place for it in the footer and the checkout.",
      source: {
        name: "u.ae, E-commerce",
        url: "https://u.ae/en/information-and-services/business/Managing-and-growing-your-business/ecommerce",
        read: READ,
      },
    },
    {
      title: "Consent under the federal data law",
      body:
        "Federal Decree-Law No. 45 of 2021 on Personal Data Protection has applied since 2 January 2022, including to processing by systems outside the UAE. Processing without the person's consent is prohibited except in listed cases, and people can ask for correction or for processing to stop. Its Executive Regulations were still unpublished in August 2026 reports, so we build to the law itself: an opt-in banner for analytics and ad tags, forms that say what they collect and why, and a clear way to ask for changes.",
      source: {
        name: "u.ae, Data protection laws",
        url: "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws",
        read: READ,
      },
    },
    {
      title: "Health and card data stay in the UAE",
      body:
        "Health information may not be transferred outside the UAE except in cases the health authorities set (Federal Law No. 2 of 2019), and Central Bank rules require stored-value and retail payment data to be kept in the country. For a clinic, that means patient forms and portals hosted in the UAE or covered by an approved exception. For any shop, card details stay on the licensed gateway's hosted page or SDK and never pass through the website's own server.",
      source: {
        name: "DLA Piper, Data protection laws: UAE",
        url: "https://www.dlapiperdataprotection.com/countries/uae-general/law.html",
        read: READ,
      },
    },
    {
      title: "Gateways, Apple Pay and Jaywan",
      body:
        "Checkout.com's UAE company is licensed by the Central Bank of the UAE as a Retail Payment Services provider, and Network International's N-Genius Online offers hosted pages, an API, a WooCommerce extension and pay-by-link, with Apple Pay, Samsung Pay and Google Pay. Jaywan, the UAE's own card scheme, began issuing cards nationwide in July 2026; whether a site accepts it depends on the gateway. We connect the gateway you contract with and add a Jaywan card to the test list where it is supported.",
      source: {
        name: "Checkout.com, Licences and certificates",
        url: "https://www.checkout.com/legal/certificates",
        read: READ,
      },
    },
    {
      title: "Who can hold a .ae domain",
      body:
        "The .ae domain is run by the .ae Domain Administration of TDRA. A plain name.ae is open to any legal person, local or foreign, through an accredited registrar, with no general local-presence rule. The zones co.ae, net.ae, org.ae, sch.ae, ac.ae and gov.ae have extra eligibility rules and go through a UAE-based registrar, so a school or a company wanting those names should check them first.",
      source: {
        name: "Morgan Lewis, Guide to UAE domains and domain names",
        url: "https://www.morganlewis.com/blogs/sourcingatmorganlewis/2022/10/guide-to-uae-domains-and-domain-names",
        read: READ,
      },
    },
    {
      title: "E-invoicing is for B2B, not the shop",
      body:
        "The UAE e-invoicing system covers B2B and B2G invoices and excludes B2C. Businesses with revenue of AED 50 million or more go live by 1 January 2027 and the rest by 1 July 2027, through an Accredited Service Provider rather than through the website. A shop selling to the public sits outside it; a trade portal or ordering site should pass clean invoice data to your accounting system and its provider.",
      source: {
        name: "KPMG UAE, Implementation of the electronic invoicing system in the UAE",
        url: "https://kpmg.com/ae/en/insights/tax-insights/implementation-of-the-electronic-invoicing-system-in-the-uae.html",
        read: READ,
      },
    },
  ],
  placesTitle: "Dubai, Abu Dhabi and Sharjah.",
  placeNotes: [
    {
      place: "Dubai",
      body:
        "Dubai is where trade, logistics, property, tourism and finance meet, so its sites often serve visitors, residents and companies at once, and a firm in the DIFC follows its own Data Protection Law (DIFC Law No. 5 of 2020) rather than the federal one. Under it, a firm files a notification with the Commissioner of Data Protection that is published on a public register, so its privacy page and forms are written to that law. Mainland online sellers can use Dubai's eTrader licence through Invest in Dubai. The Dubai work we can show is ZAJEL's website, and four of our concept builds are set here.",
    },
    {
      place: "Abu Dhabi",
      body:
        "Abu Dhabi is the capital, and a company registered in ADGM follows ADGM's Data Protection Regulations 2021, benchmarked against the EU's GDPR and overseen by its own Office of Data Protection. E-commerce licences in the emirate go through Tajer Abu Dhabi. Our Lanternfield concept build shows what we would build for a British-curriculum international school in the city.",
    },
    {
      place: "Sharjah",
      body:
        "Sharjah's government works Monday to Thursday and takes Friday to Sunday off, half a day shorter than the federal week, so a project that needs a Sharjah authority's approval plans its reviews inside those four days. Online sellers apply through Sharjah's e-commerce licence services, linked on u.ae. Its sites answer to the same federal rules as the rest of the country: Arabic, VAT-inclusive prices and the e-commerce disclosures.",
    },
  ],
  conceptsTitle: "Sites you can open, and the Dubai work.",
  concepts: ["car-rental-website-dubai", "college-website-dubai", "school-website-abu-dhabi", "restaurant-website-dubai", "real-estate-website-dubai"],
  workTitle: "Client work for a Dubai business",
  work: [
    {
      caseStudy: "zajel",
      line:
        "For ZAJEL, a Dubai courier since 2008, we designed and built its new website, now live at zajel.com, designed the portal its clients use for customs documents with Dubai Customs and the ZAJEL app. Around them run an AI brand film, creatives, SEO and IT support.",
      image: {
        src: "/case-studies/zajel/zajel-site-scroll-desktop.webp",
        alt: "Home page of the new ZAJEL website: Intelligent Movement, Nationwide and Beyond, an AWB tracking field and a green ZAJEL parcel, above quick links for rates, tracking, sending, business and branches",
        width: 1440,
        height: 810,
      },
    },
  ],
  pricesTitle: "What a UAE website costs.",
  prices: ["web-site", "web-nextjs", "care-web"],
  currency: "AED",
  priceNote:
    "Figures are in UAE dirhams and are before VAT: where the UAE's 5% VAT applies, it is not in these figures. Your written quote lists what the project includes: the payment gateway and Apple Pay set-up, the Arabic version and who writes and checks it, the checkout disclosures, and meetings in UAE hours.",
  process: [
    {
      title: "A call in your hours",
      body:
        "We start with a video call at a time that suits you; our working day runs 8 am to 5 pm UAE time. We ask what the site must do, who buys, which emirate or free zone licenses you and whether you sell to consumers, businesses or both, because that decides the VAT display and the disclosures.",
    },
    {
      title: "A written plan and quote",
      body:
        "You get the page list, the Arabic plan (who writes it and who checks it), the gateway, the checkout disclosures and the dates. UAE private-sector hours were cut by two hours a day in Ramadan 2026, so the calendar marks Ramadan and Eid and keeps review rounds light then.",
    },
    {
      title: "Design in both directions",
      body:
        "We design the English and Arabic layouts together, so the Arabic mirrors right to left instead of being squeezed in later. You review the designs as links on your phone and send comments on WhatsApp or in the file.",
    },
    {
      title: "Build, connect and test",
      body:
        "We build the site, connect your gateway in its test mode, link the language versions with hreflang and set up the consent banner. The UAE counts 23.0 million mobile connections for 11.4 million people, so checkout is tested on phones first.",
    },
    {
      title: "Launch and look after it",
      body:
        "We point your .ae or .com domain through your registrar, launch on a weekday morning UAE time and hand over the admin logins. The care plan keeps updates, backups and fixes going after launch.",
    },
  ],
  whyTitle: "Why a Calicut team for a UAE site.",
  whyUs: [
    {
      title: "Honest about where we work",
      body:
        "The team is in Calicut, Kerala, with no office, licence or staff in the UAE, and we won't rent a Dubai address to look local. We work Monday to Saturday, 8 am to 5 pm UAE time, on WhatsApp and video calls, and if your team speaks Malayalam, briefs and reviews can run in Malayalam.",
    },
    {
      title: "A Dubai website we built",
      body:
        "ZAJEL, a Dubai courier, runs on the website we designed and built at zajel.com, in English, and we designed its customs portal and app. For Tailor on Wheels, a UAE doorstep tailoring service, we made a social campaign and an Eid AI film.",
      link: { text: "the website we designed and built", href: "/case-studies/zajel" },
    },
    {
      title: "Sites you can click through",
      body:
        "Our UAE concept builds are complete, working websites for fictional brands: a Dubai car rental, a Dubai college, a Dubai restaurant group, a Dubai property brokerage and an Abu Dhabi school. Open them on your phone and judge the speed and the details yourself. Every page says it is a concept build.",
      link: { text: "concept builds", href: "/projects" },
    },
    {
      title: "The UAE rules in the quote",
      body:
        "Arabic, VAT-inclusive prices, the e-commerce disclosures, consent and the gateway are lines in your quote, each with what we build for it. We build the features; your advisers confirm compliance.",
    },
  ],
  faqs: [
    {
      question: "Does my UAE website have to be in Arabic?",
      answer:
        "If you sell to consumers, plan for it. The Consumer Protection Executive Regulations (Cabinet Resolution No. 66 of 2023) require website information, advertising, contracts and invoices to be in Arabic at a minimum, with English or other languages allowed alongside. Hogan Lovells cites a fine of AED 100,000 for failing to issue an invoice in Arabic. The Ministry of Economy lists a 2026 amendment, so confirm the current text with your adviser.",
      informational: true,
    },
    {
      question: "Should the prices on my website include VAT?",
      answer:
        "For consumers, yes. Prices published or advertised for taxable supplies must include the 5% VAT, and the penalty for not showing VAT-inclusive prices is AED 5,000. Prices without VAT are allowed only for exports and for sales to VAT-registered customers, and must be clearly labelled, so a B2B portal can show \"excl. VAT\" where that applies.",
      informational: true,
    },
    {
      question: "Does my website need to handle UAE e-invoicing?",
      answer:
        "Not if it only sells to the public: the e-invoicing system covers B2B and B2G invoices and excludes B2C. Businesses with revenue of AED 50 million or more go live by 1 January 2027 and the rest by 1 July 2027, through an Accredited Service Provider. A website does not make a business e-invoicing compliant; a trade portal should pass invoice data cleanly to the accounting system that does.",
      informational: true,
    },
    {
      question: "What does a UAE online shop have to show before checkout?",
      answer:
        "Under Federal Decree-Law No. 14 of 2023, your licence, address, contact and website details, then the terms, prices, delivery fees and any digital payment charge before the transaction; anything not disclosed cannot be charged later. Each purchase needs a detailed invoice, and the site needs a complaints channel with tracking and a way to opt out of marketing.",
      informational: true,
    },
    {
      question: "Which payment options can a UAE website offer?",
      answer:
        "Cards through a gateway licensed by the Central Bank, Apple Pay (Apple lists the UAE as an Apple Pay country) and buy now, pay later. Tabby offers UAE shoppers four interest-free payments and pays the merchant upfront, and Tamara's restricted finance licence from the Central Bank was announced in October 2025. Jaywan, the national card scheme, works where your gateway supports it.",
      informational: true,
    },
    {
      question: "Who can register a .ae domain?",
      answer:
        "Any legal person, local or foreign, can register a plain .ae name through one of TDRA's accredited registrars, with no general local-presence rule. The restricted zones, such as co.ae, org.ae, sch.ae and ac.ae, have extra eligibility rules and must go through a UAE-based registrar.",
      informational: true,
    },
    {
      question: "Can a team in India build a website for a Dubai business?",
      answer:
        "Yes, if it works in your hours and knows the UAE rules. The UAE keeps UTC+4 all year and Calicut is 90 minutes ahead, so a 10:00 call in Dubai is 11:30 for us. One thing we cannot offer is a Dubai listing on Google Maps, because a Google Business Profile needs a place customers can visit, and we have none in the UAE.",
    },
  ],
  sources: [
    { name: "Federal Tax Authority, VAT", url: "https://tax.gov.ae/en/taxes/vat.aspx", read: READ },
    {
      name: "EY Tax News, UAE Ministry of Finance publishes e-invoicing decisions",
      url: "https://taxnews.ey.com/news/2025-1964-uae-ministry-of-finance-publishes-ministerial-decisions-on-e-invoicing",
      read: READ,
    },
    {
      name: "Hogan Lovells, The UAE's enhanced consumer protection law",
      url: "https://www.hlc.com/en/publications/understanding-the-uaes-enhanced-consumer-protection-law",
      read: READ,
    },
    {
      name: "Business Dubai, UAE PDPL and the Executive Regulations",
      url: "https://www.businessdubai.ae/blogs/uae-pdpl-data-protection",
      read: READ,
    },
    {
      name: "DLA Piper, Data protection laws: DIFC",
      url: "https://www.dlapiperdataprotection.com/countries/uae-dubai-difc/law.html",
      read: READ,
    },
    {
      name: "Gulf News, ADGM enacts Data Protection Regulations 2021",
      url: "https://gulfnews.com/business/markets/adgm-enacts-its-new-data-protection-regulations-2021-1.77198232",
      read: READ,
    },
    {
      name: "WooCommerce, N-Genius Online by Network International",
      url: "https://woocommerce.com/document/ngenius",
      read: READ,
    },
    {
      name: "Gulf News, The UAE rolls out Jaywan",
      url: "https://gulfnews.com/business/banking/uae-rolls-out-jaywan-the-first-national-payment-card-banks-launch-new-schemes-1.500614102",
      read: READ,
    },
    { name: "Apple, Apple Pay countries and regions", url: "https://support.apple.com/en-us/102775", read: READ },
    { name: "Tabby, Tabby for business (UAE)", url: "https://tabby.ai/en-AE/business", read: READ },
    {
      name: "Tamara, Central Bank of the UAE approval",
      url: "https://tamara.co/en-ae/blog-post/tamara-secures-central-bank-uae-approval",
      read: READ,
    },
    {
      name: "UAE Ministry of Finance, E-invoicing amendments (May 2026)",
      url: "https://mof.gov.ae/en/news/ministry-of-finance-announces-targeted-amendments-to-einvoicing-system-decisions/",
      read: READ,
    },
    {
      name: "The National, UAE amends e-invoicing regulations (Oct 2026)",
      url: "https://www.thenationalnews.com/business/2026/10/19/uae-amends-e-invoicing-regulations-as-implementation-deadline-draws-closer/",
      read: READ,
    },
    {
      name: "u.ae, Working hours in the public sector",
      url: "https://u.ae/en/information-and-services/jobs/Sector-of-employment/working-in-uae-government-sector/working-hours-in-the-public-sector",
      read: READ,
    },
    {
      name: "Khaleej Times, Ramadan 2026 private-sector hours",
      url: "https://www.khaleejtimes.com/uae/ramadan-2026-private-sector-work-hours",
      read: READ,
    },
    {
      name: "DataReportal, Digital 2026: United Arab Emirates",
      url: "https://datareportal.com/reports/digital-2026-united-arab-emirates",
      read: READ,
    },
    {
      name: "Google Search Central, Localised versions of your pages",
      url: "https://developers.google.com/search/docs/specialty/international/localized-versions",
      read: READ,
    },
    {
      name: "Google Business Profile, Guidelines for representing your business",
      url: "https://support.google.com/business/answer/3038177",
      read: READ,
    },
  ],
  updated: "2026-10-27",
};

export default page;
