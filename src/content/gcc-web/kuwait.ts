/**
 * Website development for Kuwait (founder, 27 Oct 2026). One country page, written from the sourced research
 * (gcc-research/kuwait.json, read 27 Oct 2026). No Kuwait client exists, so `work` is left out; Sanbouk is a
 * concept build for a fictional brand and is named only as one. Legal points are "what to plan for", never
 * "we make you compliant". The digital commerce decree-law enters into force six months after its publication in the
 * official gazette (Kuwait Times, 23 Feb 2026); the gazette date and the executive regulations were not confirmed,
 * so no calendar date is given.
 */
import type { GccWebPage } from "./index";

const READ = "27 Oct 2026";

const page: GccWebPage = {
  slug: "website-development-company-kuwait",
  market: "kuwait",
  country: "Kuwait",
  countryShort: "Kuwait",
  places: ["Kuwait City", "Hawalli and Salmiya", "Farwaniya"],
  keyword: "website development company kuwait",
  title: "Website Development Company for Kuwait Businesses",
  metaDescription:
    "Websites for Kuwait businesses, built from Calicut in Kuwait hours: KNET and Apple Pay checkout, English and Arabic pages. See our starting prices in dinars.",
  navLabel: "Website development for Kuwait",
  eyebrow: "Web development · Kuwait",
  tagline: ["Websites for Kuwait,", "built to take KNET."],
  h1: "Website development company for Kuwait businesses",
  summary:
    "Marketlube designs and builds websites for Kuwait businesses from Calicut, Kerala, in Kuwait's working hours, over WhatsApp and video calls. We have no office in Kuwait. What we bring is the Kuwait detail, built in from the first call: KNET checkout, Apple Pay through KNET, totals to three decimals, English and Arabic layouts, and the policy pages a KNET bank agreement and the new commerce law ask for.",
  facts: [
    { label: "Currency", value: "Kuwaiti dinar, three decimals" },
    { label: "VAT", value: "None in force" },
    { label: "Local payments", value: "KNET, and Apple Pay via KNET" },
    { label: "Data law", value: "No general law; CITRA rules" },
    { label: "Working week", value: "Sunday to Thursday" },
    { label: "Time", value: "UTC+3, 2 hours 30 minutes behind Calicut" },
  ],
  introTitle: "What does a Kuwait website need that a template misses?",
  intro: [
    "A website for Kuwait has a few parts a generic template does not cover. KNET, the country's own card network, opens on its own hosted page and charges only in dinars. Apple Pay in Kuwait runs through KNET too. The dinar has three decimals, not two, so a cart that rounds like a dirham or dollar store gets totals wrong. And with Instagram's ad reach in Kuwait at about 3.0 million and Snapchat's at about 2.4 million (DataReportal, late 2025), a business that sells through social media needs a site that holds its prices, policies and checkout in one place.",
    "The rules are moving as well. Amiri Decree-Law No. 10 of 2026 brings online selling under the Ministry of Commerce and Industry, the consumer law asks for product information in Arabic, and CITRA's data rules can reach any website that collects personal details. We build to what each of these asks of a website, and list our sources below with the date we read them. It is planning help for your build, not legal advice.",
    "We are a web team in Calicut (Kozhikode), Kerala, with no office, licence or staff in Kuwait. We build for Kuwait businesses remotely, in Kuwait's working hours, over WhatsApp and video calls, and the .com.kw domain, the gateway account, the hosting and the code are all in your name, not ours.",
  ].join("\n\n"),
  needsTitle: "What a Kuwait business website has to handle.",
  needs: [
    {
      title: "A gateway on the Central Bank's register",
      body: "The Central Bank of Kuwait keeps a register of licensed payment companies. KNET is registered as an e-payment systems operator, and MyFatoorah, Tap Payments, Payzah and Casheer were added as e-payment service providers in April 2024. We integrate a registered gateway or your own bank's, never a workaround that takes money outside that system.",
      source: {
        name: "Central Bank of Kuwait, CBK adds 5 new companies to e-payment services providers",
        url: "https://www.cbk.gov.kw/en/cbk-news/announcements-and-press-releases/press-releases/2024/04/202404071100-cbk-adds-5-new-companies-to-e-payment-services-providers-e-money-services",
        read: READ,
      },
    },
    {
      title: "KNET opens on its own page",
      body: "KNET accepts dinars only, and sending the shopper to KNET's hosted payment page to enter card details is mandatory. So a KNET checkout is a redirect with return pages and payment notifications, not a card form inside your site. We build and test the success, failure and cancel paths so no order is lost on the way back.",
      source: { name: "Tap Payments developer docs, KNET", url: "https://developers.tap.company/docs/knet", read: READ },
    },
    {
      title: "Apple Pay goes through KNET",
      body: "To take Apple Pay in Kuwait, the payment has to use the KNET network: the Apple Pay processing certificate is added in the KNET portal with credentials from your acquiring bank. On the web, each domain that shows the Apple Pay button must also be verified, as MyFatoorah's docs require. We set up both and test the button on iPhones before launch.",
      source: {
        name: "Checkout.com docs, Apple Pay via KNET",
        url: "https://www.checkout.com/docs/payments/add-payment-methods/apple-pay/apple-pay-via-knet",
        read: READ,
      },
    },
    {
      title: "The pages your bank asks for",
      body: "Commercial Bank of Kuwait's 2026 KNET hosted gateway agreement asks that the merchant website state its contact details clearly, give full delivery details, and publish its returns and refund policy where they apply. Its Apple Pay annex asks for HTTPS with TLS 1.2 and Apple Pay shown with equal prominence to the other ways to pay. Your bank's terms may differ, so we read them with you before the build.",
      source: {
        name: "Commercial Bank of Kuwait, KNET Hosted Payment Gateway Agreement 2026",
        url: "https://www.cbk.com/media/46b11ab0-4388-47ca-90a4-c7e3f1d36546/12D3dg/Knet%20Hosted%20Payment%20Gateway%20Agreement%202026.pdf",
        read: READ,
      },
    },
    {
      title: "Kuwait's digital commerce law",
      body: "Amiri Decree-Law No. 10 of 2026 puts digital commerce under the Ministry of Commerce and Industry, and no one may operate in digital commerce without being registered in its records. Stores must show clear prices, specifications and contact details; shoppers may withdraw within 14 days of receiving a product in its original condition, except in set cases; and only payment services licensed by the Central Bank of Kuwait may be used. It enters into force six months after its publication in the official gazette, and its executive regulations were not confirmed when we checked, so we build the price, contact and returns pages in from day one rather than wait for it.",
      source: {
        name: "Kuwait Times, Kuwait issues law regulating e-commerce",
        url: "https://kuwaittimes.com/article/40244/kuwait/other-news/kuwait-issues-law-regulating-e-commerce/",
        read: READ,
      },
    },
    {
      title: "Product information in Arabic",
      body: "Kuwait's Consumer Protection Law No. 39 of 2014 and its 2015 executive regulation ask suppliers to give clear product information in Arabic, state prices clearly and issue accurate receipts, and the regulation brings selling over the internet under the law. So a shop needs Arabic product pages, not only an Arabic menu. We build right-to-left layouts that mirror properly, using your Arabic copy or a native reviewer you choose.",
      source: {
        name: "UNEP LEAP, Kuwait Law No. 39 of 2014 on Consumer Protection",
        url: "https://leap.unep.org/en/countries/kw/national-legislation/law-no39-2014-consumer-protection",
        read: READ,
      },
    },
    {
      title: "Data rules without a single law",
      body: "Kuwait has no general personal data protection law. The rules sit in the Electronic Transactions Law (No. 20 of 2014), the Cybercrime Law (No. 63 of 2015) and CITRA's Decision No. 26 of 2024, whose wide definition of a service provider can include anyone running a website or app that processes personal data. Breaches go to CITRA and the people affected within 24 hours unless effective protections were in place, and transfers abroad are recorded with the country names. We build consent into forms, write a clear privacy notice and document where the data is stored.",
      source: { name: "DLA Piper, Data Protection Laws of the World: Kuwait", url: "https://www.dlapiperdataprotection.com/index.html?c=KW&t=law", read: READ },
    },
    {
      title: "A .com.kw domain in your name",
      body: "CITRA runs the .kw domains: .com.kw is for registered commercial entities, .org.kw for locally registered non-profits and .edu.kw for registered schools and colleges. Registration goes through CITRA's accredited registrars (Solutions by STC, FastTelco, Beonline, KEMS and MADA) and is for residents and entities registered in Kuwait. So you register the domain, and we connect it to the site.",
      source: { name: "CITRA, Kuwait Domain (.kw)", url: "https://citra.gov.kw/sites/en/Pages/KuwaitDomainKw.aspx", read: READ },
    },
    {
      title: "Dinars to three decimals",
      body: "The Kuwaiti dinar (KWD) has three minor units: one dinar is 1,000 fils, so twelve and a half dinars is written 12.500. Prices, carts, invoices and gateway amounts must all carry three decimals, where most themes and plugins assume two and round without telling you. We set the store's currency, rounding and gateway amounts in fils and check the totals line by line.",
      source: { name: "SIX, ISO 4217 currency code list", url: "https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-one.xml", read: READ },
    },
  ],
  placesTitle: "Across Kuwait, served remotely from Calicut.",
  placeNotes: [
    {
      place: "Kuwait City",
      body: "The Capital Governorate holds most of Kuwait's financial and business centres, including the stock exchange, in districts such as Sharq, Mirqab, Jibla, Dasman and Shuwaikh. A firm here needs a bilingual company site that loads fast on a phone and states its registration and contact details plainly, so a bank, partner or buyer can check who it is dealing with. We build those in English and Arabic from the same content, so the two never drift apart.",
    },
    {
      place: "Hawalli and Salmiya",
      body: "Hawalli Governorate (also spelt Hawally) is dense and busy, and Salmiya is its most populous area. Many of Kuwait's own web agencies list addresses here; we are not one of them, and we work for Hawalli and Salmiya businesses remotely. What we suit is a shop or service business that already sells through Instagram or Snapchat and wants a site that holds its prices, policies and KNET checkout in one place.",
    },
    {
      place: "Farwaniya",
      body: "Farwaniya is the most populous of Kuwait's six governorates and holds Kuwait International Airport, with areas such as Jleeb Al-Shuyoukh, Khaitan and Ardiya. A business delivering here needs booking and checkout forms built around area, block, street and building, and +965 numbers that a driver can call or message. A car rental or travel business serving the airport needs booking that works on a phone in the arrivals hall.",
    },
  ],
  conceptsTitle: "Kuwait concept builds, labelled as such.",
  concepts: ["car-rental-website-kuwait", "gym-website-kuwait"],
  pricesTitle: "Starting prices, in Kuwaiti dinars.",
  prices: ["web-site", "web-nextjs", "care-web"],
  currency: "KWD",
  priceNote:
    "Kuwait has no VAT in force today, so none is added; the figures are before any tax that applies if that changes. Your written quote lists what the project includes, such as the KNET and card gateway it needs, Arabic pages, and calls in Kuwait's working hours.",
  process: [
    {
      title: "A first call in Kuwait hours",
      body: "We start on WhatsApp or a video call, Monday to Thursday between 7am and 4pm Kuwait time. You tell us what the site must do and who it is for; we come back with a written scope, a fixed quote and the list of accounts the site will need.",
    },
    {
      title: "Accounts in your name",
      body: "You register the .com.kw domain through an accredited registrar and open the KNET or gateway merchant account under your commercial registration. We give you the exact technical details each one asks for, and nothing is held in our name.",
    },
    {
      title: "Design in English and Arabic",
      body: "We design both languages together, with the Arabic layout mirrored right to left from the start rather than flipped at the end. Arabic copy comes from you or a native reviewer you choose, and you approve every page on your own phone.",
    },
    {
      title: "Build and test",
      body: "We build the site, then test the KNET redirect and return pages, Apple Pay domain verification, three-decimal totals, +965 number checks and block-based address fields on real phones before you see a launch date.",
    },
    {
      title: "Launch and hand over",
      body: "We launch, hand over the code, hosting and admin logins, and show your team how to edit pages. The care plan then covers updates, backups and fixes, handled in the hours our week and yours overlap.",
    },
  ],
  whyTitle: "Why work with us from Kuwait.",
  whyUs: [
    {
      title: "Straight about where we are",
      body: "We are a web team in Calicut, Kerala, with no office, licence or staff in Kuwait, and we will not pretend otherwise. We build for Kuwait businesses remotely, in your working hours, over WhatsApp and video calls, in English or Malayalam.",
    },
    {
      title: "Kuwait's details, planned in",
      body: "KNET's hosted page, Apple Pay through KNET, totals in fils, Arabic product pages and the policy pages a bank asks for are in the plan from the first call, not fixes after launch.",
    },
    {
      title: "Everything in your name",
      body: "Your domain, gateway account, hosting and code belong to you from day one. At hand over you have every login, and no part of the site depends on us to keep running.",
    },
    {
      title: "Prices first, and Arabic done properly",
      body: "Our starting prices are published in dinars, and the written quote lists every item before work begins. Our Arabic client work so far is design, so for Arabic we build from your copy or a native reviewer's, and never pass machine translation off as finished copy.",
    },
  ],
  faqs: [
    {
      question: "Does an online store in Kuwait need KNET?",
      answer:
        "KNET is Kuwait's domestic card network, registered with the Central Bank of Kuwait as an e-payment systems operator, and gateways such as Tap and PayTabs offer it beside international cards. KNET payments open on KNET's own hosted page and are charged in dinars, so the checkout is built around that redirect. PayTabs says KNET does not support recurring payments, so a subscription business needs a card option as well.",
      informational: true,
    },
    {
      question: "Is there VAT on online sales in Kuwait?",
      answer:
        "Not today. PwC's tax summary, reviewed in July 2026, says VAT is not in force in Kuwait and the government is still preparing a draft law. Kuwait and Qatar are the two GCC states without VAT. We still build carts so a tax line can be switched on later without a rebuild.",
      informational: true,
    },
    {
      question: "What does Kuwait's 2026 digital commerce law mean for my website?",
      answer:
        "Al Rai reports that Decree-Law No. 10 of 2026 requires online sellers to be registered with the Ministry of Commerce and Industry and to disclose their trade name, commercial register details and contact methods, with clear prices, payment methods and a return policy. It adds that advertising through social media or selling apps needs a ministry licence, and that courts can fine violators and close a store. Kuwait Times reports that it enters into force six months after its publication in the official gazette; its executive regulations were not confirmed when we checked, so plan for it now and confirm the details with your lawyer.",
      informational: true,
    },
    {
      question: "Can I register a .com.kw domain, and who should own it?",
      answer:
        ".com.kw needs a valid commercial licence from the Ministry of Commerce and Industry and is limited to Kuwaiti citizens, residents, companies and organisations, registered through CITRA's accredited registrars. A foreign applicant whose name matches a trademark must own that mark in Kuwait or prove the right to use it. Either way the domain should be registered in your company's name, which is how we set it up.",
      informational: true,
    },
    {
      question: "Does my website need to be in Arabic?",
      answer:
        "Arabic is Kuwait's official language under Article 3 of the Constitution, and the consumer law asks for clear product information in Arabic, so a shop needs Arabic product pages. A company site can lead in English, but an Arabic version widens who can read it. We build right-to-left layouts with your Arabic copy or a native Arabic reviewer, and give each Arabic page its own address, so search engines can show it to Arabic readers.",
      informational: true,
    },
    {
      question: "What should a checkout form ask for in Kuwait?",
      answer:
        "Kuwait numbers are +965 followed by eight digits, with no area codes; mobiles start with 5, 6, 9 or 41 and landlines with 2. Addresses are written by area, block, street and building, so delivery forms need those fields rather than Western address lines. WhatsApp links need the number in full international form to open on the shopper's phone.",
      informational: true,
    },
    {
      question: "How do you work with a Kuwait business from Calicut?",
      answer:
        "Kuwait is UTC+3 and Calicut UTC+5:30, so Kuwait is 2 hours 30 minutes behind all year. Our hours, Monday to Saturday 9:30am to 6:30pm in Calicut, are 7am to 4pm in Kuwait, so Monday to Thursday share most of Kuwait's working day; a Sunday message is answered on Monday morning. We work over WhatsApp and video calls, with written updates you can forward to your team.",
    },
  ],
  sources: [
    { name: "Central Bank of Kuwait, E-payment services", url: "https://www.cbk.gov.kw/en/supervision/e-payment-services", read: READ },
    { name: "MyFatoorah docs, Apple Pay", url: "https://docs.myfatoorah.com/docs/apple-pay", read: READ },
    {
      name: "PayTabs, KNET activation and workflow",
      url: "https://support.paytabs.com/en/support/solutions/articles/60000692059-knet-activation-and-workflow",
      read: READ,
    },
    {
      name: "Al Rai, digital commerce law: licences and penalties (Arabic)",
      url: "https://www.alraimedia.com/article/1757657/اقتصاد/حظر-البيع-والترويج-أون-لاين-دون-ترخيص-وعقوبات-تشمل-الحبس",
      read: READ,
    },
    { name: "PwC Worldwide Tax Summaries, Kuwait: other taxes", url: "https://taxsummaries.pwc.com/kuwait/corporate/other-taxes", read: READ },
    {
      name: "VATupdate, Kuwait keeps VAT off the table in the 2026 to 2030 fiscal plan",
      url: "https://www.vatupdate.com/2026/07/24/kuwait-keeps-vat-off-the-table-no-adoption-in-the-2026-2030-fiscal-plan/",
      read: READ,
    },
    { name: "Wikipedia, .kw", url: "https://en.wikipedia.org/wiki/.kw", read: READ },
    { name: "AGIP, Kuwait .com.kw domains and trademarks", url: "https://www.agip.com/news/en/news/21830", read: READ },
    { name: "Constitute Project, Kuwait's Constitution of 1962, reinstated 1992", url: "https://www.constituteproject.org/constitution/Kuwait_1992", read: READ },
    {
      name: "Access Partnership, Kuwaiti regulator introduces new data protection regulation",
      url: "https://accesspartnership.com/access-alert-kuwaiti-regulator-introduces-new-data-protection-regulation",
      read: READ,
    },
    { name: "Wikipedia, Telephone numbers in Kuwait", url: "https://en.wikipedia.org/wiki/Telephone_numbers_in_Kuwait", read: READ },
    { name: "Universal Postal Union, Kuwait addressing guide", url: "https://www.upu.int/UPU/media/upu/PostalEntitiesFiles/addressingUnit/kwtEn.pdf", read: READ },
    { name: "Wikipedia, Time in Kuwait", url: "https://en.wikipedia.org/wiki/Time_in_Kuwait", read: READ },
    { name: "Wikipedia, Workweek and weekend", url: "https://en.wikipedia.org/wiki/Workweek_and_weekend", read: READ },
    { name: "DataReportal, Digital 2026: Kuwait", url: "https://datareportal.com/reports/digital-2026-kuwait", read: READ },
  ],
  updated: "2026-10-27",
};

export default page;
