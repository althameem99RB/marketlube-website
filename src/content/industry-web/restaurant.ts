/**
 * Restaurant and café websites (industry page), 28 Oct 2026.
 * Facts reused from the published posts /blog/payment-gateway-uae-saudi-kuwait and /blog/instagram-marketing-restaurants-kerala,
 * the gcc-web research briefs (oman.json: VAT-inclusive menus, Times of Oman on price lists) and the Fustuq concept brief
 * (concepts/restaurant-website-dubai.md: Gulf News on VAT-inclusive prices). New on this page, each read 28 Oct 2026:
 * Gulf News on the SFDA menu rules from 1 July 2025, S.S. Rana on FSSAI menu labelling, AIR News on the Delhi High Court's
 * service charge ruling (Bar and Bench on the appeal), Onmanorama on Kerala's parcel sticker rule, BDO Legal on the UAE e-commerce law, and Google Search
 * Central on restaurant structured data. Review 28 Oct 2026: Pinsent Masons on the UAE Arabic minimum for e-commerce
 * providers' websites (Cabinet Resolution No. 66 of 2023) and FSSAI's own menu-labelling guidance note (23 Feb 2022).
 * Real work: no restaurant website (case-studies.ts and projects/real.ts checked). Tea Today is real brand and packaging
 * work for a Gulf tea café (said "GCC", never "UAE", as real.ts asks), so `work` is left out and the copy says the sample
 * is a concept build. Fustuq is a fictional brand.
 */
import type { IndustryWebPage } from "./index";

const READ = "28 Oct 2026";

const page: IndustryWebPage = {
  slug: "restaurant-website-design",
  industry: "Restaurants and cafés",
  keyword: "restaurant website design",
  title: "Restaurant Website Design for Gulf and Kerala Cafés",
  metaDescription:
    "Restaurant website design for the Gulf and Kerala: a phone menu with tax-inclusive prices and allergens, ordering by area, table booking and catering.",
  navLabel: "Restaurant websites",
  eyebrow: "Websites for restaurants and cafés",
  tagline: ["The menu first,", "the order next."],
  h1: "Restaurant website design for Gulf and Kerala kitchens",
  summary:
    "Marketlube designs and builds websites for restaurants, cafés, cloud kitchens and small restaurant groups in the UAE, Saudi Arabia, the wider Gulf and Kerala, working from Calicut; we have no office in the Gulf. A restaurant site we build puts the menu on the page as real text, with photos, prices that include tax where the law asks, allergens and the nutrition fields each market needs, then lets the diner order delivery or pickup from the right branch, book a table or ask for catering. We have not yet built a website for a real restaurant, so the sample here is a concept build for a fictional brand.",
  facts: [
    { label: "Built for", value: "Restaurants, cafés, cloud kitchens" },
    { label: "Markets", value: "UAE, Saudi Arabia, Gulf, Kerala" },
    { label: "Heart of the site", value: "A phone menu that takes the order" },
    { label: "Menu fields", value: "Price with tax, allergens, nutrition" },
    { label: "Samples", value: "Fustuq, a Dubai grill concept build" },
    { label: "Team", value: "Calicut, Kerala; no Gulf office" },
  ],
  introTitle: "Diners pick where to eat on a phone.",
  intro:
    "Most people meet a restaurant on a phone: a reel, a Maps pin, a link in a WhatsApp group. They tap through wanting four things fast: what is on the menu and what it costs, whether you deliver to them or how far the drive is, whether there is a table on Thursday night, and whether a dish is safe for the child with the nut allergy. A menu posted as a PDF or a photo of the printed card answers none of that well. It has to be pinched and zoomed, a photo of a card gives search engines no text to read, and either one is out of date the day a price changes.\n\nSo we build a restaurant site around the menu as data. Each dish is one record, with its name in English and in Arabic or Malayalam where you use them, a photo, a price, allergens, the veg or non-veg mark in India and the nutrition fields your market asks for. The menu page, the order ticket, the branch pages and the structured data Google reads all draw from that one list, so a price you change on Monday is right everywhere by Monday lunch.\n\nAbout the sample below: Marketlube has not built a website for a real restaurant or café. Our real food work so far is brand and packaging, such as the bilingual English and Arabic identity and the takeaway range we designed for Tea Today, a tea café brand in the GCC. Fustuq, shown below, is a concept build: a working homepage we coded for a fictional group of three grill kitchens in Dubai, with a menu and prices we made up. It shows how the features behave on your phone, and nothing about orders or results. Nothing on this page is legal, tax or food safety advice.",
  needsTitle: "From the menu to the kitchen ticket.",
  needs: [
    {
      need: "A menu people can read on a phone",
      why: "The menu is a page, with prices that include tax where the market requires it.",
      feature:
        "A menu board built from one dish list: category tabs, a photo and short line for each dish, the price with tax inside it and the tax share shown on the order.",
      youGet: [
        "Categories that filter in place without reloading the page",
        "Dish names in English, with Arabic or Malayalam beside them where your regulars use them",
        "Prices edited once in the dish list and repeated everywhere they appear",
        "A printable version of the same menu for the counter, made from the same list",
      ],
      source: {
        name: "Gulf News, Is VAT already included in UAE prices or added at checkout?",
        url: "https://gulfnews.com/living-in-uae/ask-us/is-vat-already-included-in-uae-prices-or-added-at-checkout-1.500323158",
        read: READ,
      },
    },
    {
      need: "Allergens and nutrition, market by market",
      why: "Carry the allergen and nutrition details each market asks for, on the website menu as well as the printed one.",
      feature:
        "Dish records with allergen tags, a veg or non-veg mark for India, and nutrition fields that switch on by market: calories, a salt icon, caffeine and the time to burn the calories off for Saudi menus.",
      youGet: [
        "Allergen chips on every dish, with a cross-contact note your kitchen writes",
        "Calorie and serving size fields filled from your own recipe calculation, never estimated by us",
        "The Saudi fields shown only on Saudi branches' menus, so one group can run both",
        "An allergy note box on the order that prints first on the kitchen ticket",
      ],
      source: {
        name: "Gulf News, Saudi Arabia enforces new menu rules to flag salt, caffeine and calorie burn",
        url: "https://gulfnews.com/world/gulf/saudi/saudi-arabia-enforces-new-menu-rules-to-flag-salt-caffeine-and-calorie-burn-1.500183654",
        read: READ,
      },
    },
    {
      need: "Delivery and pickup orders, taken directly",
      why: "The area's fee, minimum order and timing are clear before the diner pays.",
      feature:
        "A branch-aware order ticket: the diner picks an area or a branch, the site finds the kitchen that cooks for it, and the ticket adds the dishes, the delivery fee, the minimum and the earliest time.",
      youGet: [
        "Delivery areas grouped by the branch that serves them, each with its own fee and minimum",
        "Dishes a branch does not make greyed out once that branch is chosen",
        "Today and tomorrow time slots that follow each kitchen's hours",
        "A WhatsApp route that sends the same order, line by line, if the diner prefers it",
      ],
      source: {
        name: "BDO Legal, E-commerce in the UAE (Decree-Law No. 14 of 2023)",
        url: "https://www.bdolegal.ae/en-gb/insights/e-commerce-in-the-uae-understanding-the-impact-of-trading-by-modern-technological-means-law",
        read: READ,
      },
    },
    {
      need: "Orders in the kitchen the moment they are paid",
      why: "No one should have to copy an order from an inbox.",
      feature:
        "Order hand-off to the kitchen by the route you already use: a WhatsApp message to the branch, an email to a kitchen printer, or your POS where it accepts online orders.",
      youGet: [
        "One order format the cooks can read at a glance: items, notes, allergy flags, delivery or pickup time",
        "Each order routed to the branch that will cook it, not to one shared number",
        "A confirmation to the diner with the order number and the expected time",
        "In Kerala, the preparation time on the ticket so the parcel sticker can be filled from it",
      ],
    },
    {
      need: "Payment the way diners already pay",
      why: "Cash on delivery, cards and wallets, mada in Saudi Arabia, KNET in Kuwait, UPI in India.",
      feature:
        "A checkout that hands the card step to your licensed gateway, with cash on delivery and pay at the counter kept as options where you allow them.",
      youGet: [
        "Card numbers entered with the gateway, so the order site only ever stores the order and its paid status",
        "mada, KNET or UPI placed first on the branches that need them, cards and wallets after",
        "Cash on delivery limits by area or order size, if you set them",
        "A paid test order on every method, refunded, before the first real diner pays",
      ],
      source: {
        name: "Tap Payments developer docs, KNET",
        url: "https://developers.tap.company/docs/knet",
        read: READ,
      },
    },
    {
      need: "Tables filled on the nights that need it",
      why: "A booking should not need a phone ringing through service.",
      feature:
        "A table booking form whose time slots follow the chosen branch's hours, with a party size limit that sends larger groups to the catering form.",
      youGet: [
        "Slots in your own steps, such as every 30 minutes, closed where you are full or closed",
        "Seating notes for a high chair, a birthday or the family section",
        "Your hold policy stated beside the form, so a late arrival knows the rule",
        "Requests delivered to the branch by message, with your confirmation going back the same way",
      ],
    },
    {
      need: "Catering, group trays and the festive seasons",
      why: "The seasons that make a restaurant's year: iftar and suhoor, Onam sadya, Christmas and Eid.",
      feature:
        "A catering page with a live per-person estimate and lead times, and seasonal sections you switch on and off by date.",
      youGet: [
        "Packages with what each includes and a guest count that updates the estimate",
        "Lead times by party size, so a request for tomorrow knows if it is possible",
        "A Ramadan section for iftar, suhoor and delivery hours, or a sadya pre-order with a closing date",
        "Enquiries that arrive with the date, headcount, area and dietary notes filled in",
      ],
    },
    {
      need: "Found in search and maps, with one set of details",
      why: "The same hours, menu and address everywhere a diner looks.",
      feature:
        "Restaurant structured data on every branch page, with the menu link, cuisine and opening hours, kept in step with what you show on Maps and the delivery apps.",
      youGet: [
        "One page per branch with its own address, hours, parking and phone",
        "Restaurant markup with the menu URL, the cuisine served and opening hours",
        "Holiday and Ramadan hours entered once and shown on every page that lists times",
        "A checklist to match your Google Business Profile and app listings to the site",
      ],
      source: {
        name: "Google Search Central, Local business structured data",
        url: "https://developers.google.com/search/docs/appearance/structured-data/local-business",
        read: READ,
      },
    },
  ],
  pagesTitle: "Twelve pages around one dish list.",
  pages: [
    {
      name: "Home",
      body: "The food in the first screen, then the three things people came for: order, book, find the nearest branch. Opening hours for today sit under the buttons.",
    },
    {
      name: "Menu",
      body: "Every dish by category, with photo, price, allergens and the nutrition fields your market needs, written as text a search engine can read and a diner can zoom.",
    },
    {
      name: "Order online",
      body: "Delivery or pickup, the area or the branch, the order ticket with fees and the minimum, a time slot and the checkout, all usable with one thumb.",
    },
    {
      name: "Branch pages",
      body: "One for each location: address, hours, parking, the areas it delivers to, the phone and a map, so a search for your name plus a neighbourhood lands on the right kitchen.",
    },
    {
      name: "Book a table",
      body: "Branch, date, time from that branch's hours, party size and notes, with the hold policy and what to do for a group larger than the form takes.",
    },
    {
      name: "Catering and private dining",
      body: "Packages for offices, weddings, majlis gatherings and family events, the per-person estimate, lead times and an enquiry form your events lead receives.",
    },
    {
      name: "Seasonal menu",
      body: "Ramadan hours and the iftar tray, an Onam sadya pre-order, a Christmas or Eid set menu. Switched on when the season starts and off when it ends.",
    },
    {
      name: "Allergens and nutrition",
      body: "How allergens are marked, the cross-contact note, where the calorie figures come from and what to do if you have an allergy, written once and linked from every dish.",
    },
    {
      name: "Our kitchen",
      body: "Who cooks, where the meat, fish and spices come from, and what is made in-house. Real photos of the team and the kitchen, not stock pictures of chefs.",
    },
    {
      name: "Gift cards and offers",
      body: "Weeknight offers with their days, times and terms in plain words, and gift cards if you sell them, each kept to its own page so an expired offer can be taken down cleanly.",
    },
    {
      name: "Jobs",
      body: "Open roles by branch with shifts and how to apply. Restaurants hire all year, and a jobs page keeps those messages out of the order line.",
    },
    {
      name: "FAQ and contact",
      body: "Answers to what your floor staff hear every day, each branch's phone and WhatsApp, and your trade licence and food safety documents in the footer.",
    },
  ],
  marketsTitle: "Menus follow different rules in each market.",
  markets: [
    {
      market: "United Arab Emirates",
      body: "Prices shown to diners include the 5% VAT; Gulf News, explaining the Federal Tax Authority's rule, notes that the amount on a menu is the total you pay. For online orders, the 2023 e-commerce law, as BDO Legal summarises it, needs terms and charges disclosed before payment, and a delivery or payment fee not set out upfront cannot be added later, so the area's fee and minimum belong on the ticket before checkout. Many Dubai diners read the menu in English, but the Consumer Protection Executive Regulations (Cabinet Resolution No. 66 of 2023), as Pinsent Masons summarises them, require information on websites run by e-commerce providers to be in Arabic at a minimum, with other languages allowed alongside, so a site that takes orders is planned with an Arabic version; your adviser confirms how this applies to you. Our Fustuq concept build, a restaurant website for a fictional Dubai brand, shows the branch-aware ticket, the delivery table and the Ramadan section together.",
      source: {
        name: "BDO Legal, E-commerce in the UAE (Decree-Law No. 14 of 2023)",
        url: "https://www.bdolegal.ae/en-gb/insights/e-commerce-in-the-uae-understanding-the-impact-of-trading-by-modern-technological-means-law",
        read: READ,
      },
    },
    {
      market: "Saudi Arabia",
      body: "The Saudi Food and Drug Authority's menu rules, in force from 1 July 2025 as Gulf News reported, ask for detailed nutrition on menus, a salt shaker icon on high-sodium meals, the caffeine in drinks and the time needed to burn off each item's calories, on physical and digital menus including delivery apps. A Saudi restaurant website is a digital menu, so we build those fields in and fill them from your own figures. Prices carry 15% VAT, mada sits first at checkout, and diners expect a proper right-to-left Arabic menu, not English with Arabic headings.",
      source: {
        name: "Gulf News, Saudi Arabia enforces new menu rules to flag salt, caffeine and calorie burn",
        url: "https://gulfnews.com/world/gulf/saudi/saudi-arabia-enforces-new-menu-rules-to-flag-salt-caffeine-and-calorie-burn-1.500183654",
        read: READ,
      },
    },
    {
      market: "Kuwait, Qatar, Bahrain and Oman",
      body: "The tax line on a menu differs in each: Kuwait and Qatar have no VAT in force, Bahrain's standard rate is 10% and Oman's is 5%. A Times of Oman summary of Oman's consumer protection rules says restaurant and café price lists must include any applicable tax and display Arabic, though it does not say how that applies online. In Kuwait, Bahrain and Oman a delivery fee such as 0.750 dinar or rial has three decimals, so the order ticket must add fils and baisa without rounding them away. Diners there pay with KNET in Kuwait, BENEFIT in Bahrain and OmanNet in Oman, alongside cards and Apple Pay through your gateway.",
      source: {
        name: "Times of Oman, How Oman's consumer protection law regulates price display",
        url: "https://timesofoman.com/article/173264-how-omans-consumer-protection-law-regulates-price-display",
        read: READ,
      },
    },
    {
      market: "Kerala and India",
      body: "Under FSSAI's labelling and display rules, as S.S. Rana summarises them, food service businesses with a central licence or outlets in ten or more locations must show calories per serving and the serving size on menus, with allergens, the veg or non-veg logo and a line on an adult's daily energy needs, and online platforms selling their food are expected to show those details on their own pages where they apply. Below that threshold the calorie rule does not apply. In Kerala, since a state order announced in January 2023, food sent out as a parcel has had to carry a sticker with the date and time it was prepared and the time within which it should be eaten, as Onmanorama reported, so an ordering site should pass the preparation time to the kitchen. Most Kerala diners also check Swiggy, Zomato and Google Maps, so the site's menu and hours must match those listings.",
      source: {
        name: "S.S. Rana and Co., Display calorie values on menu cards: FSSAI",
        url: "https://ssrana.in/articles/display-calorie-values-menus-fssai/",
        read: READ,
      },
    },
  ],
  samplesTitle: "Try the Fustuq menu, a concept build.",
  concepts: ["restaurant-website-dubai"],
  pricesTitle: "What a menu and ordering site costs.",
  prices: ["web-site", "web-nextjs", "store-custom", "care-web"],
  priceNote:
    "Figures are before GST in India and before VAT where it applies in the Gulf. The written quote for a restaurant site lists how many branches and delivery areas the ordering covers, the payment gateway and cash on delivery rules, table booking, the Arabic or Malayalam menu, the nutrition fields your market needs, and any link to your POS or kitchen printer, which moves the price most.",
  included: [
    "A dish list (names, photos, prices with tax, allergens, nutrition fields) set up and signed off before design",
    "A menu board with category tabs, built from that list as readable text",
    "Branch pages with hours, parking, delivery areas and restaurant structured data",
    "A delivery and pickup order ticket with fees, minimums and time slots by branch",
    "Your payment gateway connected in test mode, then live, with cash on delivery where you allow it",
    "Orders sent to each branch by WhatsApp, email or your POS where it accepts them",
    "Table booking, a catering form with a live per-person estimate, and seasonal sections for Ramadan, Onam, Eid or Christmas you switch on and off",
    "An Arabic right-to-left menu where the market needs it, with dish names set in a proper Arabic typeface",
    "Cookie consent, order and booking analytics, and logins for the people who change the menu",
  ],
  notIncluded: [
    "POS, kitchen display or inventory software: the site sends orders to yours, it does not replace it",
    "Listings, commissions and contracts on Talabat, Swiggy, Zomato or other delivery apps",
    "Nutrition analysis and allergen checks, which come from your recipes and your food safety adviser",
    "A food photography shoot, which is quoted separately if you need one",
    "Gateway charges, the merchant account and your riders or delivery partner, which sit in your own name",
    "Trade, food safety and halal licences, which you hold and we only display",
  ],
  process: [
    {
      title: "Your menu, branches and service",
      body: "A video call before or after your lunch rush. We ask for the current menu with prices, each branch's hours and delivery areas, how orders reach the kitchen today, which gateway you use, and what your seasons look like.",
    },
    {
      title: "The dish list, in writing",
      body: "We turn the menu into one sheet: every dish with its names, price, tax treatment, allergens, nutrition figures where your market asks for them, and which branches cook it. Your kitchen checks the allergens and you sign it off before any design.",
    },
    {
      title: "Photos, then the phone design",
      body: "We plan the dish photos with you, from your own shoot or a new one, then design the phone menu, the order ticket and the booking form first. Your manager tries them between services and marks up any dish that reads wrong.",
    },
    {
      title: "Build, then order from every area",
      body: "We build the site and connect the gateway in test mode. Then we place test orders from each delivery area and each branch, check the fee, minimum and time on every one, and confirm the kitchen received it in the format the cooks asked for.",
    },
    {
      title: "Launch on a quiet day",
      body: "We switch the site on during a weekday morning lull, never before a Friday or a festival, and show the shift leads how to mark a dish sold out. Your team changes dishes, prices and seasonal sections themselves; on a care plan we look after updates, backups and fixes, and check the menu data before each Ramadan or Onam.",
    },
  ],
  faqs: [
    {
      question: "Which pages and details should a restaurant website carry?",
      answer:
        "The menu as a readable page with photos, prices and allergens, each branch with its address, hours and parking, and a clear way to order delivery or pickup, book a table or ask about catering. Add seasonal hours, such as Ramadan, when they apply. Keep the menu, hours and phone numbers the same as on Google Maps and the delivery apps, so diners never meet two versions.",
      informational: true,
    },
    {
      question: "Is a PDF menu enough for a restaurant website?",
      answer:
        "It works as a download, but not as the main menu. A PDF has to be pinched and zoomed on a phone, the whole file must be replaced whenever a price changes, and it cannot take an order or filter by allergen. A menu built as a web page avoids all three, and the menu property in Google's local business structured data lets a restaurant give search engines that page's address.",
      informational: true,
    },
    {
      question: "Should a restaurant take orders on its own website if it is already on delivery apps?",
      answer:
        "Many do both. The apps bring diners who do not know you yet; your own site and WhatsApp serve regulars who already do, with your own fees and no app between you and them. For that to work, the site has to be as clear as the apps: the area's delivery fee, the minimum order and the expected time shown before payment.",
      informational: true,
    },
    {
      question: "Does a restaurant website need to show calories?",
      answer:
        "It depends on the market. In Saudi Arabia, the SFDA's menu rules from July 2025 cover digital menus and delivery apps and ask for calories, salt, caffeine and calorie-burn time. In India, FSSAI's calorie rule applies to food businesses with a central licence or outlets in ten or more locations. Elsewhere, check the current rule with your municipality or food authority before launch.",
      informational: true,
    },
    {
      question: "Can a restaurant in India add a service charge to online orders?",
      answer:
        "Not as a compulsory charge, on the current ruling. In March 2025 a single judge of the Delhi High Court upheld the Central Consumer Protection Authority's guidelines and held that restaurants cannot impose a mandatory service charge on food bills, and that tipping is the diner's choice. The restaurant associations have appealed to a Division Bench, so check the latest position before you set your checkout. Either way, an ordering website should not add the charge by default. Take your own legal advice on your bills.",
      informational: true,
    },
    {
      question: "Should the menu be in Arabic as well as English for Gulf diners?",
      answer:
        "In Saudi Arabia, yes in practice: diners expect a full right-to-left Arabic menu. In the UAE, the consumer protection regulations ask e-commerce providers to show website information in Arabic at a minimum, with other languages such as English allowed alongside, so a Dubai site that takes orders needs an Arabic version beside the English one, even if most guests read English; check how this applies to you with your adviser. In Oman, consumer rules on price lists ask for Arabic, so a bilingual menu is the safer choice there.",
      informational: true,
    },
    {
      question: "How should a restaurant handle table bookings online?",
      answer:
        "Offer time slots that follow each branch's opening hours, cap the party size the form accepts, and send larger groups to a catering or events form. State how long you hold a table and how you confirm, whether by message or call. A booking request that arrives at the right branch with the name, size and notes filled in saves a phone call during service.",
      informational: true,
    },
  ],
  related: [
    { text: "Instagram marketing for restaurants in Kerala", href: "/blog/instagram-marketing-restaurants-kerala" },
    { text: "Payment gateways for the UAE, Saudi Arabia and Kuwait", href: "/blog/payment-gateway-uae-saudi-kuwait" },
    { text: "Website development for Dubai and the UAE", href: "/website-development-company-dubai" },
    { text: "Website development for Saudi Arabia", href: "/website-development-company-saudi-arabia" },
    { text: "Restaurant marketing in Kerala and the Gulf", href: "/industries/restaurants-cafes" },
    { text: "Web development", href: "/services/web-development" },
    { text: "Pricing", href: "/pricing" },
    { text: "Projects and concept builds", href: "/projects" },
  ],
  sources: [
    {
      name: "FSSAI, Guidance note on menu labelling (23 Feb 2022)",
      url: "https://www.fssai.gov.in/upload/uploadfiles/files/Guidance_Note_Labelling_23_02_2022.pdf",
      read: READ,
    },
    {
      name: "Pinsent Masons, UAE consumer protection regime revamped",
      url: "https://www.pinsentmasons.com/out-law/analysis/uae-consumer-protection-regime-revamped",
      read: READ,
    },
    {
      name: "AIR News, Delhi HC rules restaurants can't impose mandatory service charge in bills",
      url: "https://www.newsonair.gov.in/delhi-hc-rules-restaurants-cant-impose-mandatory-service-charge-in-bills",
      read: READ,
    },
    {
      name: "Bar and Bench, Delhi High Court to hear appeals against restaurant service charge ban (29 Apr 2025)",
      url: "https://www.barandbench.com/news/litigation/delhi-high-court-to-hear-appeals-against-restaurant-service-charge-ban-on-may-9",
      read: READ,
    },
    {
      name: "Onmanorama, Kerala bans food parcels without dates of manufacture, expiry",
      url: "https://www.onmanorama.com/news/kerala/2023/01/21/food-parcels-sticker-preparation-time-veena-george-ban.amp.html",
      read: READ,
    },
    {
      name: "PwC Worldwide Tax Summaries, Saudi Arabia: other taxes",
      url: "https://taxsummaries.pwc.com/saudi-arabia/corporate/other-taxes",
      read: READ,
    },
    {
      name: "PwC Worldwide Tax Summaries, Kuwait: other taxes",
      url: "https://taxsummaries.pwc.com/kuwait/corporate/other-taxes",
      read: READ,
    },
    {
      name: "PwC Worldwide Tax Summaries, Qatar: other taxes",
      url: "https://taxsummaries.pwc.com/qatar/corporate/other-taxes",
      read: READ,
    },
    {
      name: "PwC Worldwide Tax Summaries, Bahrain: other taxes",
      url: "https://taxsummaries.pwc.com/bahrain/corporate/other-taxes",
      read: READ,
    },
    {
      name: "PwC Worldwide Tax Summaries, Oman: other taxes",
      url: "https://taxsummaries.pwc.com/oman/corporate/other-taxes",
      read: READ,
    },
    { name: "Moyasar, payment methods", url: "https://moyasar.com/en/", read: READ },
    {
      name: "Checkout.com, BENEFIT payment gateway",
      url: "https://www.checkout.com/payment-methods/benefit-payment-gateway",
      read: READ,
    },
    { name: "Checkout.com, OmanNet", url: "https://www.checkout.com/payment-methods/omannet", read: READ },
    {
      name: "Google Search Central, Localised versions of your pages",
      url: "https://developers.google.com/search/docs/specialty/international/localized-versions",
      read: READ,
    },
  ],
  updated: "2026-10-28",
};

export default page;
