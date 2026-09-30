/**
 * Content for the code-drawn concept mockups: placeholder photography
 * (natural Unsplash shots, loaded through next/image and the global
 * loader) and a little real-sounding copy per fictional brand, so a
 * concept reads like a real site or app instead of grey bars.
 *
 * Every photo is a placeholder for an ILLUSTRATIVE concept project — never
 * captioned as client work. IDs verified (HTTP 200) on 2026-09-29; the
 * photographers were not verifiable offline — credit them (or swap in real
 * photography) before these concepts are replaced by client work.
 */

export interface MockPhoto {
  id: string;
  /** what the photo shows (for maintainers; mock art is decorative) */
  about: string;
  /** CSS object-position */
  pos?: string;
}

// Unsplash photo IDs (photographers unverified) — placeholders, replace with real photos
const PHOTOS = {
  aptBlock: { id: "1545324418-cc1a3fa10c00", about: "Modern apartment block against a blue sky" },
  aptBright: { id: "1522708323590-d24dbb6b0267", about: "Bright apartment living room" },
  aptLiving: { id: "1502672260266-1c1ef2d93688", about: "Apartment living room with plants" },
  livingLight: { id: "1600607687939-ce8a6c25118c", about: "Minimal light living room" },
  livingSofa: { id: "1560448204-e02f11c3d0e2", about: "Living room with a cream sofa" },
  livingMod: { id: "1618221195710-dd6b41faaea6", about: "Modern living room, warm wood" },
  livingWarm: { id: "1616594039964-ae9021a400a0", about: "Bedroom-lounge in warm tones" },
  chairWarm: { id: "1586023492125-27b2c045efd7", about: "Yellow armchair in a styled corner" },
  bedroom: { id: "1505691938895-1758d7feb511", about: "Bedroom with blue cushions" },
  kitchen: { id: "1600566753190-17f0baa2a6c3", about: "Modern house with a timber facade" },
  kitchenIsland: { id: "1600585152220-90363fe7e115", about: "White kitchen with an island" },
  homePool: { id: "1600585154340-be6161a56a0c", about: "Modern home with a pool at dusk", pos: "50% 60%" },
  houseWhite: { id: "1564013799919-ab600027ffc6", about: "White villa with a pool and palms" },
  houseMod: { id: "1580587771525-78b9dba3b914", about: "Modern house with a pool" },
  villaNight: { id: "1582268611958-ebfd161ef9cf", about: "Villa with a pool at sunset" },
  towers: { id: "1486406146926-c627a92ad1ab", about: "Glass towers looking up" },
  houseboat: { id: "1602216056096-3b40cc0c9944", about: "Houseboat on the Kerala backwaters" },
  dubaiSunset: { id: "1607414851776-f2fcc379fb48", about: "Dubai skyline across the water at sunset" },
  bathTiles: { id: "1584622650111-993a426fbf0a", about: "Bright tiled bathroom" },
  constrCrane: { id: "1541888946425-d81bb19240f5", about: "Construction site from above" },
  constrDraw: { id: "1503387762-592deb58ef4e", about: "Hands over architectural drawings" },
  clinic: { id: "1631217868264-e5b90bb7e133", about: "Doctor with a patient in a clinic" },
  clinicDesk: { id: "1758691462878-6edc3d3da1be", about: "Doctor talking with a patient across a desk" },
  reception: { id: "1519494026892-80bbd2d6fd0d", about: "Clinic reception desk" },
  dental: { id: "1629909613654-28e377c37b09", about: "Clean dental treatment room" },
  doctorPhone: { id: "1576091160399-112ba8d25d1d", about: "Doctor holding a phone" },
  students: { id: "1522202176988-66273c2fd55f", about: "Students working together on laptops" },
  lecture: { id: "1524178232363-1fb2b075b655", about: "Lecture room from the back" },
  study: { id: "1434030216411-0b793f4b4173", about: "Writing notes at a desk" },
  books: { id: "1497633762265-9d179a990aa6", about: "Stack of books" },
  coding: { id: "1581094794329-c8112a89af12", about: "Developer reading code on a screen" },
  carRoad: { id: "1568605117036-5fe5e7bab0b7", about: "Car on an open road" },
  carDesert: { id: "1552519507-da3b142c6e3d", about: "Coupe parked in the desert" },
  carBlue: { id: "1502877338535-766e1452684a", about: "Blue coupe outside a garage" },
  carGarage: { id: "1492144534655-ae79c964c9d7", about: "Sports car in a dark garage" },
  carCity: { id: "1549317661-bd32c8ce0db2", about: "Small blue car on a street" },
  palmPool: { id: "1520250497591-112f2f40a3f4", about: "Resort pool with palms" },
  resortPool: { id: "1571896349842-33c89424de2d", about: "Resort pool at dusk" },
  resortDeck: { id: "1566073771259-6a8506099945", about: "Resort deck and pool" },
  hotelRoom: { id: "1582719478250-c89cae4dc85b", about: "Hotel room with a view" },
  beach: { id: "1507525428034-b723cf961d3e", about: "Quiet beach at sunrise" },
  bakery: { id: "1517433670267-08bbd4be890f", about: "Bakery shelves of fresh bread" },
  bread: { id: "1509440159596-0249088772ff", about: "Rustic loaves with wheat" },
  croissant: { id: "1555507036-ab1f4038808a", about: "Croissant dusted with flour" },
  coffee: { id: "1509042239860-f550ce710b93", about: "Latte art on a café table" },
  grill: { id: "1555939594-58d7cb561ad1", about: "Grilled skewers and sides" },
  grillPlate: { id: "1504674900247-0877df9cc836", about: "Grilled meat on a plate" },
  burger: { id: "1568901346375-23c9450c58cd", about: "Burger on a dark board" },
  oats: { id: "1517673400267-0251440c45dc", about: "Fruit and oat bowls from above" },
  breakfast: { id: "1490645935967-10de6ba17061", about: "Breakfast spread with eggs and greens" },
  bowl: { id: "1546069901-ba9599a7e63c", about: "Colourful salad bowl" },
  healthy: { id: "1512621776951-a57141f2eefd", about: "Vegetable bowl from above" },
  spices: { id: "1596040033229-a9821ebd058d", about: "Whole spices laid out on white" },
  spiceMarket: { id: "1532336414038-cf19250c5757", about: "Bowls of spices at a market" },
  coconut: { id: "1580984969071-a8da5656c2fb", about: "Halved coconuts on dark stone" },
  gym: { id: "1534438327276-14e5300c3a48", about: "Gym floor with dumbbells" },
  lift: { id: "1517836357463-d25dfeac3438", about: "Barbell lift, close up" },
  workout: { id: "1571019613454-1cb2f99b2d8b", about: "Home workout on a mat" },
  facial: { id: "1570172619644-dfd03ed5d881", about: "Facial treatment with a mask" },
  spaStill: { id: "1540555700478-4be289fbecef", about: "Towel, pump bottle and tulips" },
  spaOil: { id: "1515377905703-c4788e51af15", about: "Oil poured into cupped hands" },
  massage: { id: "1544161515-4ab6ce6db874", about: "Massage with oil" },
  ayurveda: { id: "1775133263714-848c8fe09e73", about: "Ayurveda oil treatment" },
  salon: { id: "1562322140-8baeececf3df", about: "Stylist blow-drying a client's hair" },
  salonFloor: { id: "1560066984-138dadb4c035", about: "Salon chairs and mirrors" },
  saree: { id: "1610030469983-98e550d6193c", about: "Woman in a silk saree on red" },
  sareeOutdoor: { id: "1583391733956-3750e0ff4e8b", about: "Woman in a white saree outdoors" },
  sariShop: { id: "1761549924624-6a00e5dfabb7", about: "Mannequins in silk saris in a shop window" },
  goldSet: { id: "1640183298005-3a4497cc6a37", about: "Gold necklace and earring set" },
  pendant: { id: "1599643478518-a784e5dc4c8f", about: "Gold pendant on a chain, close up" },
  ring: { id: "1605100804763-247f67b3557e", about: "Diamond ring on black" },
  pearls: { id: "1515562141207-7a88fb7ce338", about: "Pearl necklace in a box" },
  grocery: { id: "1542838132-92c53300491e", about: "Fresh produce shelves" },
  vegMarket: { id: "1488459716781-31db52582fe9", about: "Vegetables at a market" },
  aisle: { id: "1604719312566-8912e9227c6a", about: "Supermarket aisle" },
  restaurant: { id: "1517248135467-4c7edcad34c4", about: "Restaurant interior, warm light" },
} satisfies Record<string, MockPhoto>;

export type PhotoKey = keyof typeof PHOTOS;

export const photoSrc = (p: MockPhoto) => `https://images.unsplash.com/photo-${p.id}`;

export type AppKind = "book" | "shop" | "list";

export interface BrandInfo {
  /** photos in order of use (hero first) */
  photos: PhotoKey[];
  /** one line under the headline */
  sub: string;
  cta: string;
  nav: [string, string, string, string];
  /** product names for stores / packs */
  products?: string[];
  /** price prefix */
  cur?: string;
}

const B: Record<string, BrandInfo> = {
  Harbourline: {
    photos: ["aptBlock", "livingSofa", "houseboat", "kitchenIsland"],
    sub: "Ready-to-move 2 & 3 BHK homes on the Kochi waterfront.",
    cta: "Book a site visit",
    nav: ["Projects", "Floor plans", "Location", "Contact"],
  },
  Nexbuild: {
    photos: ["dubaiSunset", "aptBright", "livingMod"],
    sub: "Off-plan 1–3 bedroom homes on a 60/40 payment plan.",
    cta: "Register interest",
    nav: ["Residences", "Payment plan", "Location", "Contact"],
    cur: "AED ",
  },
  Aveora: {
    photos: ["spaStill", "facial", "spaOil"],
    sub: "Barrier-first skincare for humid days.",
    cta: "Shop the ritual",
    nav: ["Shop", "Routines", "Ingredients", "Journal"],
    products: ["Barrier Cream", "Gentle Cleanser", "Daily SPF 50", "Hydrating Serum"],
  },
  FitFuel: {
    photos: ["gym", "lift", "workout"],
    sub: "Clean protein and supplements, delivered monthly.",
    cta: "Build my stack",
    nav: ["Protein", "Stacks", "Subscribe", "Learn"],
    products: ["Whey Isolate", "Creatine", "Electrolytes", "Oat Protein"],
  },
  Medcove: {
    photos: ["reception", "clinicDesk", "facial"],
    sub: "Dermatology and skin care across three clinics.",
    cta: "Book an appointment",
    nav: ["Treatments", "Doctors", "Clinics", "Book"],
  },
  EduRise: {
    photos: ["students", "lecture", "study"],
    sub: "Diploma and placement programmes with a career cell.",
    cta: "Apply now",
    nav: ["Courses", "Placements", "Campus", "Admissions"],
  },
  "Zayn Motors": {
    photos: ["carDesert", "carGarage", "carRoad"],
    sub: "New and certified pre-owned, with test drives at home.",
    cta: "Book a test drive",
    nav: ["New cars", "Pre-owned", "Finance", "Service"],
    cur: "AED ",
  },
  Palmgrove: {
    photos: ["palmPool", "resortPool", "hotelRoom"],
    sub: "Private pool villas an hour from Kochi.",
    cta: "Check availability",
    nav: ["Villas", "Dining", "Experiences", "Offers"],
  },
  Coastline: {
    photos: ["livingSofa", "livingMod", "chairWarm"],
    sub: "Homes and villas, designed and fitted out end to end.",
    cta: "Start your project",
    nav: ["Projects", "Process", "About", "Contact"],
  },
  Brightbite: {
    photos: ["dental", "clinic", "clinicDesk"],
    sub: "Gentle dental care for the whole family.",
    cta: "Book a check-up",
    nav: ["Treatments", "Our dentists", "Prices", "Book"],
  },
  CareNest: {
    photos: ["clinic", "reception", "doctorPhone"],
    sub: "Book a token and wait at home, not in the lobby.",
    cta: "Get a token",
    nav: ["Clinics", "Doctors", "Tokens", "Help"],
  },
  Wheelhouse: {
    photos: ["carBlue", "carGarage", "carCity"],
    sub: "150-point checked cars with a one-year warranty.",
    cta: "Book a test drive",
    nav: ["Buy", "Sell", "Finance", "Visit"],
  },
  Tilecraft: {
    photos: ["bathTiles", "kitchenIsland", "kitchen"],
    sub: "Porcelain, ceramic and sanitaryware for trade buyers.",
    cta: "Request a quote",
    nav: ["Catalogue", "Stock", "Orders", "Account"],
    products: ["Carrara Matt 60×60", "Terrazzo Grey", "Oak Plank 20×120", "Onyx Gloss 80×80"],
    cur: "OMR ",
  },
  Pepperleaf: {
    photos: ["spices", "spiceMarket"],
    sub: "Single-estate spices from the Western Ghats.",
    cta: "Shop spices",
    nav: ["Shop", "Gift boxes", "Recipes", "Our farms"],
    products: ["Malabar Black Pepper", "Green Cardamom", "Ceylon Cinnamon", "Kashmiri Chilli"],
  },
  Oudhaus: {
    photos: ["spaOil", "dubaiSunset"],
    sub: "Oud and attar, blended in small batches.",
    cta: "Find your scent",
    nav: ["Perfumes", "Attars", "Gifts", "Stores"],
    products: ["Amber Dune", "Rose Oud", "White Musk", "Saffron Night"],
    cur: "AED ",
  },
  Threadloom: {
    photos: ["saree", "sareeOutdoor", "sariShop"],
    sub: "Handwoven kasavu and silk, straight from the looms.",
    cta: "Shop the edit",
    nav: ["Sarees", "Set mundu", "Kurtas", "Weavers"],
    products: ["Kasavu Saree", "Set Mundu", "Silk Dupatta", "Cotton Kurta"],
  },
  Northstar: {
    photos: ["study", "students", "books"],
    sub: "IELTS coaching with a free mock test every Saturday.",
    cta: "Book a mock test",
    nav: ["Courses", "Mock tests", "Batches", "Contact"],
  },
  Keystone: {
    photos: ["houseMod", "constrCrane", "constrDraw"],
    sub: "Homes built on a fixed price and a fixed date.",
    cta: "Get an estimate",
    nav: ["Homes", "Process", "Handovers", "Contact"],
  },
  "Crumb & Co.": {
    photos: ["bakery", "croissant", "coffee"],
    sub: "Sourdough, croissants and coffee from 7am.",
    cta: "Order ahead",
    nav: ["Menu", "Order", "Cakes", "Visit"],
    products: ["Sourdough Loaf", "Butter Croissant", "Cardamom Bun", "Banana Bread"],
  },
  Lumira: {
    photos: ["goldSet", "pendant", "ring"],
    sub: "Bridal gold and diamonds, made to be handed down.",
    cta: "Book a viewing",
    nav: ["Bridal", "Gold", "Diamonds", "Stores"],
  },
  Dunebridge: {
    photos: ["villaNight", "towers", "livingMod"],
    sub: "Residences in North Riyadh, handing over 2027.",
    cta: "Register your interest",
    nav: ["Residences", "Masterplan", "Location", "Contact"],
    cur: "SAR ",
  },
  Kayavi: {
    photos: ["ayurveda", "massage", "spaStill"],
    sub: "Classical Ayurveda oils and rituals from Kerala.",
    cta: "Shop rituals",
    nav: ["Oils", "Rituals", "Therapies", "About"],
    products: ["Kumkumadi Oil", "Nalpamaradi", "Herbal Ubtan", "Hair Oil"],
  },
  "Charcoal Street": {
    photos: ["grill", "grillPlate", "burger"],
    sub: "Charcoal-grilled everything, open till 1am.",
    cta: "Order now",
    nav: ["Menu", "Order", "Locations", "Catering"],
    products: ["Mixed Grill", "Shish Tawook", "Smash Burger", "Loaded Fries"],
  },
  Greenacre: {
    photos: ["houseWhite", "livingWarm", "homePool"],
    sub: "Gated villas on two acres of green, near Calicut.",
    cta: "Book a site visit",
    nav: ["Villas", "Amenities", "Location", "Contact"],
  },
  SkillForge: {
    photos: ["coding", "students", "lecture"],
    sub: "Full-stack and data bootcamps with placement support.",
    cta: "Talk to a mentor",
    nav: ["Programmes", "Mentors", "Placements", "Apply"],
  },
  "Aurum Lane": {
    photos: ["pendant", "goldSet", "pearls"],
    sub: "Heritage gold and temple jewellery.",
    cta: "Visit a store",
    nav: ["Collections", "Bridal", "Gold rate", "Stores"],
  },
  "Coconut Grove": {
    photos: ["coconut", "healthy"],
    sub: "Coconut chips, oil and milk, pressed the same day.",
    cta: "Shop now",
    nav: ["Shop", "Recipes", "Our farms", "Wholesale"],
    products: ["Coconut Chips", "Virgin Coconut Oil", "Coconut Milk", "Toasted Flakes"],
  },
  "Dough Republic": {
    photos: ["bread", "bakery", "croissant"],
    sub: "Slow-fermented bread, baked every morning.",
    cta: "Find a store",
    nav: ["Breads", "Bakes", "Stores", "Wholesale"],
    products: ["Country Sourdough", "Multigrain", "Brioche Buns", "Rye Loaf"],
  },
  Rentwise: {
    photos: ["aptLiving", "bedroom", "aptBlock"],
    sub: "Rent, repairs and receipts in one app.",
    cta: "Get the app",
    nav: ["Tenants", "Owners", "Pricing", "Help"],
  },
  TripNest: {
    photos: ["houseboat", "resortDeck", "beach"],
    sub: "Family stays across Kerala, booked in three taps.",
    cta: "Find a stay",
    nav: ["Stays", "Experiences", "Offers", "Help"],
  },
  Cartwise: {
    photos: ["grocery", "vegMarket", "aisle"],
    sub: "Groceries at your door, sorted by Sunday.",
    cta: "Start shopping",
    nav: ["Fresh", "Pantry", "Offers", "Orders"],
    products: ["Kerala Rice 5 kg", "Farm Eggs", "Fresh Milk", "Nendran Bananas"],
  },
  "Glow Theory": {
    photos: ["salon", "salonFloor", "facial"],
    sub: "Cuts, colour and skin, by appointment.",
    cta: "Book your stylist",
    nav: ["Services", "Stylists", "Prices", "Book"],
  },
  "Harvest Bowl": {
    photos: ["oats", "breakfast", "bowl"],
    sub: "Oats and muesli for suhoor and busy mornings.",
    cta: "Shop oats",
    nav: ["Shop", "Recipes", "Ramadan", "Stores"],
    products: ["Rolled Oats", "Date & Nut Muesli", "Overnight Oats", "Oat Bran"],
  },
  "Tidewell Clinic": {
    photos: ["clinicDesk", "reception", "clinic"],
    sub: "Same-day appointments with family doctors.",
    cta: "Book today",
    nav: ["Doctors", "Services", "Clinics", "Book"],
  },
  "Halcyon Spa": {
    photos: ["massage", "ayurveda", "spaStill"],
    sub: "Massage, Ayurveda and quiet, by the lake.",
    cta: "Book a treatment",
    nav: ["Treatments", "Packages", "Stay", "Book"],
  },
  "Marketlube Apps": {
    photos: ["restaurant", "hotelRoom", "salon"],
    sub: "Book a table, a room or a chair in two taps.",
    cta: "Book now",
    nav: ["Explore", "Bookings", "Offers", "Profile"],
  },
};

const FALLBACK: BrandInfo = {
  photos: [],
  sub: "Made with care, delivered on time.",
  cta: "Get started",
  nav: ["Shop", "About", "Journal", "Contact"],
};

const BY_KEY = new Map(Object.entries(B).map(([k, v]) => [k.toLowerCase(), v]));

/** Case-insensitive, so "Tripnest" and "TripNest" share one entry */
export function brandInfo(brand: string): BrandInfo {
  return BY_KEY.get(brand.trim().toLowerCase()) ?? FALLBACK;
}

/** The k-th photo of a brand (wraps), or undefined when the brand has none */
export function brandPhoto(info: BrandInfo, k: number): MockPhoto | undefined {
  if (!info.photos.length) return undefined;
  return PHOTOS[info.photos[k % info.photos.length]];
}

/** Phone screen layout from the headline's intent */
export function appKind(headline: string): AppKind {
  if (/book|register|talk to|mock test|test drive|appointment|check-up|stylist|villa|calm/i.test(headline)) return "book";
  if (/bakes|projects|gift|signature|reorder|shop|stack|kasavu|drop/i.test(headline)) return "shop";
  return "list";
}
