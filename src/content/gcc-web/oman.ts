import type { GccWebPage } from "./index";

/*
 * Oman (27 Oct 2026). Facts from the sourced research of the same day; every legal or tax point is one the research
 * confirmed with high or medium confidence. No Omani client yet: no `work`, and the concept builds are labelled.
 */
const READ = "27 Oct 2026";

const page: GccWebPage = {
  slug: "website-development-company-oman",
  market: "oman",
  country: "Oman",
  countryShort: "Oman",
  places: ["Muscat", "Sohar", "Salalah"],
  keyword: "website development company oman",
  title: "Website Development Company for Oman Businesses",
  metaDescription:
    "Websites for Oman businesses, built from Calicut: OmanNet and Thawani checkout, PDPL consent forms, Arabic pages and Fawtara-ready invoice data. See prices.",
  navLabel: "Website development for Oman",
  eyebrow: "Website development · Oman",
  tagline: ["Websites built", "for Oman."],
  h1: "Website development company for businesses in Oman",
  summary:
    "Marketlube designs and builds websites for businesses in Oman from our office in Calicut, Kerala, working in Gulf hours over WhatsApp and video calls. We have no office in Oman. What we bring is the Omani detail: OmanNet cards and a local gateway in place of Stripe, PDPL consent on every form, VAT-inclusive prices in rials and invoice data ready for Fawtara.",
  facts: [
    { label: "Currency", value: "Omani rial (OMR), 3 decimals" },
    { label: "VAT", value: "5%, prices shown with VAT" },
    { label: "Cards", value: "OmanNet debit; no Stripe" },
    { label: "Data law", value: "PDPL, Royal Decree 6/2022" },
    { label: "E-invoicing", value: "Fawtara from April 2027" },
    { label: "Weekend", value: "Friday and Saturday" },
  ],
  introTitle: "Choosing a web team for an Omani business?",
  intro:
    "A website in Oman has to do things a template does not. It has to take OmanNet debit cards without Stripe, show prices in rials with VAT included, ask for consent the way the Personal Data Protection Law expects, and, from 2027, hand invoice data to an e-invoicing provider the Tax Authority approves. Those are the questions we ask on the first call, and each one has its source on this page.\n\n" +
    "Oman is a phone-first market. DataReportal counts 5.28 million internet users among 5.54 million people and 6.93 million mobile connections, and the median mobile download is faster than the median fixed line. So we design every page for a phone first, put WhatsApp and call buttons where a thumb finds them, and keep pages light enough to open on a site visit or in a car park.\n\n" +
    "We build in English and Arabic, with right-to-left layouts planned from the first wireframe. Our Arabic client work so far is design, so the Arabic copy comes from your writer or a native Arabic writer we scope with you before we quote. For Kerala-run trading, contracting, clinic and education businesses in Oman, we can add a Malayalam version too.",
  needsTitle: "What a website in Oman has to handle.",
  needs: [
    {
      title: "Most cards are OmanNet debit cards",
      body: "Every debit card issued in Oman carries the OmanNet brand, and Checkout.com puts OmanNet cards at about 95% of the cards in the country. Taking them online needs a gateway and a direct agreement with a local acquiring bank; payments settle in rials, and only full refunds are supported, with no partial refunds or recurring payments. We plan refunds and any subscription around that before we design the checkout.",
      source: { name: "Checkout.com, OmanNet", url: "https://www.checkout.com/payment-methods/omannet", read: READ },
    },
    {
      title: "No Stripe, so plan a local gateway",
      body: "Oman is not on Stripe's list of supported countries, so an Omani merchant's checkout runs through a local provider or a bank gateway. Thawani holds a Central Bank of Oman payment service provider licence and publishes an API, SDKs and webhooks; AmwalPay offers a gateway with Shopify and WooCommerce connections and pay by link. Apple Pay has worked in Oman since September 2024, so it belongs on the checkout too.",
      source: { name: "Stripe, Global availability", url: "https://stripe.com/global", read: READ },
    },
    {
      title: "Forms need explicit consent you can prove",
      body: "The Personal Data Protection Law needs a person's explicit consent before you process their data, you must be able to prove it in writing, and it can be withdrawn. The privacy notice names the controller, the data protection officer's contact details, the purpose and the person's rights. Marketing by email, SMS or WhatsApp needs its own written consent first, and a child's data needs a guardian's approval, which matters for school and academy forms.",
      source: { name: "Royal Decree 6/2022, Personal Data Protection Law (decree.om)", url: "https://decree.om/2022/rd20220006/", read: READ },
    },
    {
      title: "Health data and hosting abroad need more",
      body: "Health, biometric, genetic and other sensitive data need a permit from the Ministry of Transport, Communications and Information Technology before processing. The Ministry has 45 days to decide, and no answer in that time counts as a refusal. Sending personal data outside Oman, which includes hosting, analytics and form tools abroad, needs the person's explicit consent first unless the transfer meets an international obligation. So we check clinic and school forms, and where the site and its tools are hosted, before launch.",
      source: {
        name: "DLA Piper, Oman's new data protection implementing regulation",
        url: "https://www.dlapiper.com/en/insights/publications/2024/03/omans-leap-towards-data-protection-unveiling-the-new-implementing-regulation",
        read: READ,
      },
    },
    {
      title: "Prices shown with VAT, in rials",
      body: "Oman's VAT has been 5% since 16 April 2021, and the VAT Executive Regulations list failing to show prices inclusive of VAT as an offence, so product, menu and booking pages show the VAT-inclusive price. The rial divides into 1,000 baisa, so prices carry three decimals. The Central Bank launched a rial symbol in November 2025; until fonts carry it, we keep OMR or RO as text beside it.",
      source: {
        name: "Deloitte, Oman issues its VAT Executive Regulations",
        url: "https://www.deloitte.com/middle-east/en/services/tax/perspectives/oman-issues-its-vat-executive-regulations.html",
        read: READ,
      },
    },
    {
      title: "Invoice data ready for Fawtara",
      body: "Tax Authority Decision 189/2026 makes electronic tax invoices mandatory from 1 April 2027 for businesses with annual supplies above five million rials, and from 1 October 2027 for every other VAT-registered business. Invoices must be XML, sent through e-invoicing service providers the Tax Authority approves; paper, a PDF or an emailed image will not count. For a VAT-registered business, a store or booking site has to pass its order data to your provider or ERP, so we build that hand-off instead of a PDF email.",
      source: {
        name: "Oman Observer, Oman mandates electronic tax invoices from April 2027",
        url: "https://www.omanobserver.om/article/1194184/business/oman-mandates-electronic-tax-invoices-from-april-2027",
        read: READ,
      },
    },
    {
      title: "An e-commerce licence and a Ma'roof Oman listing",
      body: "Ministerial Decision 499/2023 requires individuals and businesses to apply for an e-commerce licence from the Ministry of Commerce, Industry and Investment Promotion before selling online. Sellers must set up a clear complaints process, an exchange and return policy and published contact details, keep customer data confidential and say how they protect it. Buyers can check a licensed store on Ma'roof Oman, the Ministry's free verification platform, and the Ministry tells them to check that a store's contact details match its commercial registration and never to pay into a personal account. So the site shows its licence, links its listing and takes payment into the business's own merchant account.",
      source: {
        name: "Oman Observer, Oman unveils new e-commerce regulatory framework",
        url: "https://www.omanobserver.om/article/1142617/business/oman-unveils-new-e-commerce-regulatory-framework",
        read: READ,
      },
    },
    {
      title: "A .om domain takes paperwork and time",
      body: "The Telecommunications Regulatory Authority runs the .om registry, including .com.om, .co.om and the Arabic .عمان. Omani companies register with their commercial registration, and since a December 2025 change foreign companies can register .om, .com.om and .co.om without a trademark. One registrar quotes about two months to process, so we start the domain at kick-off, not at launch.",
      source: { name: "Telecommunications Regulatory Authority, Domain names", url: "https://tra.gov.om/telecom?tab=domain", read: READ },
    },
    {
      title: "Arabic on its own URLs, right to left",
      body: "Arabic is Oman's official language under the Basic Statute of the State, and consumer rules require it on price displays, though we found no rule that a private business website must have an Arabic version. Where you want one, Google's guidance is a separate URL for each language, linked with hreflang tags such as ar-OM and en-OM. We design the right-to-left layout from the first wireframe, so the Arabic pages are never a mirrored afterthought.",
      source: {
        name: "Google Search Central, Localised versions of your pages",
        url: "https://developers.google.com/search/docs/specialty/international/localized-versions",
        read: READ,
      },
    },
  ],
  placesTitle: "Muscat, Sohar and Salalah need different sites.",
  placeNotes: [
    {
      place: "Muscat",
      body: "Muscat is the capital and Oman's main business centre: head offices, contractors, consultancies and firms that deal with government. Many of the sites it needs are English and Arabic company profiles that procurement teams read before a meeting, and stores that take OmanNet cards through Thawani, AmwalPay or a bank gateway. We are not in Google Maps results for Muscat because we have no office there, so this page and our concept build have to make the case.",
    },
    {
      place: "Sohar",
      body: "Sohar, the capital of Al Batinah North, is built around Sohar Industrial Port, with steel and aluminium among its industries. Its websites are B2B: company profiles for tenders and prequalification, certification and HSE pages, and project lists that load fast on a site engineer's phone. Manufacturers, logistics firms and contractors serving the port need bilingual layouts for buyers and partners who read in either language.",
    },
    {
      place: "Salalah",
      body: "Salalah, the capital of Dhofar, runs on two calendars: the Port of Salalah and the Salalah Free Zone all year, and the khareef monsoon season from about June to September, when visitors arrive in large numbers. Hotels, tour operators, apartment and car-rental firms need booking sites that hold up at the khareef peak, with Arabic for visitors from the rest of the Gulf and a phone checkout with Apple Pay. Logistics firms near the port need the same tender-ready profile as Sohar's.",
    },
  ],
  conceptsTitle: "Concept builds for Muscat and Salalah.",
  concepts: ["construction-company-website-muscat", "resort-website-salalah"],
  pricesTitle: "What a website for Oman costs.",
  prices: ["web-site", "web-nextjs", "care-web"],
  currency: "OMR",
  priceNote:
    "Figures are fixed prices in Omani rials, before VAT at 5% where it applies. The written quote lists what your project includes, such as the payment gateway it connects (Thawani, AmwalPay or your bank's OmanNet gateway), Arabic pages and calls in Oman hours.",
  process: [
    {
      title: "A call in Muscat hours",
      body: "We start on WhatsApp or a video call, between 8 am and 5 pm Muscat time. We agree the pages, the languages, the payment gateway and whether you need an e-commerce licence or a sensitive-data permit, and you get a written quote.",
    },
    {
      title: "Sitemap and wireframes in both languages",
      body: "We map the pages and wireframe English and Arabic together, right to left from the start. You review on a screen-share and comment in a shared file, so nothing waits for a flight.",
    },
    {
      title: "Design and content",
      body: "We design for phones first and write the English copy; the Arabic comes from your writer or a native Arabic writer we scope with you. Consent wording and the privacy notice go to your lawyer to confirm.",
    },
    {
      title: "Build and connect",
      body: "We build the site and connect the gateway to your own merchant account, then add consent records, VAT-inclusive prices in rials and, where you need it, the invoice hand-off for Fawtara. You test everything on a staging link from Oman.",
    },
    {
      title: "Launch and care",
      body: "We point your .om domain, launch and check the site on phones and browsers. After launch the care plan keeps updates, backups and fixes going, and the same team can run your SEO and ads.",
    },
  ],
  whyTitle: "Why a Calicut team works for Oman.",
  whyUs: [
    {
      title: "Honest about where we are",
      body: "Our office is at HiLITE Business Park in Calicut, and we have none in Oman. Our day, 9:30 am to 6:30 pm in Calicut, is 8 am to 5 pm in Muscat, so Monday to Thursday overlap in full, and we travel for a kick-off or a shoot when a project needs it.",
    },
    {
      title: "Oman's rules in the build",
      body: "OmanNet and a local gateway, PDPL consent, VAT-inclusive prices and the Fawtara hand-off are in scope from the first call, each with its source on this page. We build the parts; your lawyer or tax adviser confirms the legal reading.",
    },
    {
      title: "A working site you can open",
      body: "Hasik Engineering and Contracting and Fazayah are concept builds: a working contractor homepage for a fictional Muscat brand and a resort homepage for a fictional Salalah one, live for you to click through. Neither is a client. We have not yet built a website for a client in Oman, so we show you how we work instead of a list of names.",
    },
    {
      title: "One team after launch",
      body: "The team that builds the site also runs its SEO, Google and Meta ads and video, so the site is built to be found and to bring in enquiries without a second vendor.",
    },
  ],
  faqs: [
    {
      question: "Can an Omani business use Stripe on its website?",
      answer:
        "No. Oman is not on Stripe's list of supported countries, so a business based in Oman needs a local payment provider or a bank gateway. Thawani and AmwalPay offer website gateways, and OmanNet debit cards are accepted online through a gateway and an agreement with a local acquiring bank. Apple Pay has been available in Oman since September 2024.",
      informational: true,
    },
    {
      question: "What does the PDPL mean for a website's forms?",
      answer:
        "Oman's Personal Data Protection Law needs explicit consent that you can prove in writing, so enquiry and booking forms need an unticked consent box, a stored consent record and a way to withdraw. The privacy notice must give the data protection officer's contact details, the purpose and the person's rights, and marketing messages need their own written consent and a way to opt out. The Executive Regulation's grace period, extended by MTCIT Decision 6/2025, ran to February 2026, so your lawyer should confirm the wording for your business now.",
      informational: true,
    },
    {
      question: "When does e-invoicing (Fawtara) start in Oman?",
      answer:
        "Under Tax Authority Decision 189/2026, electronic tax invoices are mandatory from 1 April 2027 for businesses with annual supplies above five million rials, and from 1 October 2027 for all other VAT-registered businesses. Invoices must be XML and go through an e-invoicing service provider the Tax Authority approves; paper, PDFs and emailed images will not count. A store or booking site should pass its order data to that provider or your ERP.",
      informational: true,
    },
    {
      question: "Do I need a licence to sell online in Oman?",
      answer:
        "Yes. Ministerial Decision 499/2023 requires individuals and businesses to apply for an e-commerce licence from the Ministry of Commerce, Industry and Investment Promotion before selling online. Sellers must also offer a complaints process, an exchange and return policy and published contact details. Buyers can check a licensed store on Ma'roof Oman, the Ministry's free verification platform, so it is worth linking your listing from the site.",
      informational: true,
    },
    {
      question: "Can a foreign company register a .om domain?",
      answer:
        "Since a December 2025 change by the Telecommunications Regulatory Authority, foreign companies can register .om, .com.om and .co.om without a trademark, using a commercial registration or equivalent company documents. Omani companies register with their Omani commercial registration. Allow time: one registrar quotes about two months to process.",
      informational: true,
    },
    {
      question: "Should my website be in Arabic as well as English?",
      answer:
        "Arabic is Oman's official language under the Basic Statute of the State, and consumer rules require it on price displays, but we found no rule that a private business website must have an Arabic version. Treat it as an expectation rather than a legal duty, and weigh it by who your buyers are. If you add it, give each language its own URL, link them with hreflang tags such as ar-OM and en-OM, and have a native writer check the Arabic.",
      informational: true,
    },
    {
      question: "How long does a website take, and how do meetings work from Calicut?",
      answer:
        "A business website takes 4 to 8 weeks and a Next.js site with a CMS 8 to 14 weeks, depending on pages, languages and the gateway. Calicut is 90 minutes ahead of Muscat, so our 9:30 am to 6:30 pm day is 8 am to 5 pm in Oman; Oman's weekend is Friday and Saturday, and ours is Sunday, so Monday to Thursday overlap in full. Calls run on WhatsApp or video, with travel for a kick-off when a project needs it.",
    },
  ],
  sources: [
    { name: "Thawani, Payment gateway", url: "https://thawani.om/payment-gateway", read: READ },
    {
      name: "Times of Oman, CBO grants first payment service provider licence to Thawani",
      url: "https://timesofoman.com/article/88584-cbo-grants-first-payment-service-provider-license-to-thawani",
      read: READ,
    },
    {
      name: "Oman Observer, Oman payment platforms move towards integrated services",
      url: "https://www.omanobserver.om/article/1196495/business/economy/oman-payment-platforms-move-towards-integrated-services",
      read: READ,
    },
    { name: "Shopify App Store, AmwalPay", url: "https://apps.shopify.com/amwalpay", read: READ },
    { name: "Apple, Apple Pay countries and regions", url: "https://support.apple.com/en-us/102775", read: READ },
    {
      name: "Times of Oman, Sohar International brings Apple Pay to customers in Oman",
      url: "https://timesofoman.com/article/150214-sohar-international-brings-apple-pay-to-customers-in-oman",
      read: READ,
    },
    {
      name: "Pinsent Masons, Oman data protection regulation now in force",
      url: "https://www.pinsentmasons.com/out-law/news/oman-data-protection-regulation-now-in-force",
      read: READ,
    },
    {
      name: "decree.om, Extension of the grace period to comply with the data protection regulation",
      url: "https://blog.decree.om/2025/extension-of-the-grace-period-to-comply-with-data-protection-regulation/",
      read: READ,
    },
    { name: "PwC Worldwide Tax Summaries, Oman other taxes", url: "https://taxsummaries.pwc.com/oman/corporate/other-taxes", read: READ },
    { name: "Wikipedia, Omani rial", url: "https://en.wikipedia.org/wiki/Omani_rial", read: READ },
    { name: "Fonoa, Oman e-invoicing", url: "https://www.fonoa.com/resources/blog/oman-e-invoicing", read: READ },
    {
      name: "Oman Observer, Symbol for Omani rial launched",
      url: "https://www.omanobserver.om/article/1179940/business/economy/symbol-for-omani-rial-launched",
      read: READ,
    },
    {
      name: "Times of Oman, MoCIIP issues resolution on e-commerce practice in Oman",
      url: "https://timesofoman.com/article/135856-mociip-issues-resolution-on-e-commerce-practise-in-oman",
      read: READ,
    },
    {
      name: "Ministry of Commerce, Industry and Investment Promotion, Ma'roof Oman",
      url: "https://tejarah.gov.om/media/news/ced1y174djgng3puktwwi9c9",
      read: READ,
    },
    { name: "Oman Observer, MoCIIP warning on fake e-stores", url: "https://www.omanobserver.om/ampArticle/1167764", read: READ },
    {
      name: "Times of Oman, How Oman's consumer protection law regulates price display",
      url: "https://timesofoman.com/article/173264-how-omans-consumer-protection-law-regulates-price-display",
      read: READ,
    },
    { name: "AGIP, Oman opens .om domains to foreign companies", url: "https://www.agip.com/news/en/news/23510", read: READ },
    { name: "101domain, .om domain registration", url: "https://www.101domain.com/om.htm", read: READ },
    { name: "Royal Decree 6/2021, Basic Statute of the State (decree.om)", url: "https://decree.om/2021/rd20210006/", read: READ },
    { name: "DataReportal, Digital 2026: Oman", url: "https://datareportal.com/reports/digital-2026-oman", read: READ },
    {
      name: "Gulf News, Oman to follow uniform Friday-Saturday weekend",
      url: "https://gulfnews.com/world/gulf/oman/oman-to-follow-uniform-friday-saturday-weekend-1.1167447",
      read: READ,
    },
    { name: "Wikipedia, Time in Oman", url: "https://en.wikipedia.org/wiki/Time_in_Oman", read: READ },
  ],
  updated: "2026-10-27",
};

export default page;
