/**
 * Brand identity case studies (/case-studies/branding) — six brand books
 * Marketlube designed, told from the books themselves.
 *
 * Honesty rules for this file:
 * - Everything here comes from the books (research: docs/research/brand-*.md).
 *   No results, metrics, dates, quotes or launch claims: the books have none.
 * - Every application page is a presentation mockup and is captioned or
 *   introduced as one. Photography in the books is mood imagery, never "the
 *   property", "the restaurant" or "our staff".
 * - Welt International is a PROPOSAL: labelled as one, noindex, never "launched".
 * - Page images were redacted at export (phones, emails, names, QR codes, CR
 *   numbers). Don't re-crop from the source PDFs. Exception: TBJ, which the
 *   founder cleared to show in full and unblurred (30 Sep 2026: "yes show it
 *   all, need not blur it"), live photography and the artist's likeness included.
 * - `founderChecks` lists what the founder still has to confirm (not rendered).
 */
import type { IndustrySlug, ServiceSlug } from "@/content/types";
import type { Keep } from "@/lib/fit";

export type BrandPageRole =
  | "cover"
  | "logo"
  | "construction"
  | "palette"
  | "type"
  | "devices"
  /** the book's own photography (TBJ's live pages): a block closing the System section */
  | "photo"
  | "story"
  | "application";

export type BrandPage = {
  src: string;
  width: number;
  height: number;
  /** public caption (also the alt text) */
  caption: string;
  role: BrandPageRole;
  /** what was blurred or cropped at export (internal) */
  redacted?: string;
  /** exported but kept off the page (e.g. a typo'd label) */
  hide?: boolean;
  /**
   * The cover's part that must stay whole in a tile, as fractions [x0, y0, x1, y1]: its wordmark and title,
   * not the whole page (crop fix, work plan 2.5; src/lib/fit.ts). Set on every cover page.
   */
  keep?: Keep;
};

export type BrandSwatch = {
  name: string;
  hex: string;
  role: string;
  /** core = the big blocks · support = smaller blocks · tint = the ramp strip */
  tier: "core" | "support" | "tint";
  /** extra specs the book states (RGB / CMYK) */
  specs?: string;
  /** share of the colour split the book prescribes, in % */
  share?: number;
};

export type BrandFace = {
  family: string;
  role: string;
  /** a live specimen, only for families served by next/font/google */
  live?: "lora" | "raleway";
  /** the specimen's sample line, set in the live face (copy from the book) */
  sample?: string;
};

export type BrandStudy = {
  slug: string;
  /** full name (breadcrumbs, credits, metadata) */
  name: string;
  /** the name set huge (hero, tiles) */
  word: string;
  kind: "Brand identity" | "Brand guidelines" | "Brand book" | "Brand proposal";
  proposal?: boolean;
  noindex?: boolean;
  /** ISO date the study went on the site: the work sliders show new work first by it (set it on every new study) */
  added?: string;
  industry: { label: string; slug?: IndustrySlug };
  location?: string;
  /** market page for the credits, when the book states a place */
  market?: { label: string; href: string };
  /** the keyword line inside the H1 */
  kicker: string;
  oneLiner: string;
  /** short line for tiles and the strip */
  teaser: string;
  /** the brand's own line, set big in the idea block */
  line: string;
  brief: string[];
  idea: string[];
  logo: string[];
  palette: BrandSwatch[];
  /** the book states no colour values, so the swatches are sampled from its artwork (the heading says so) */
  paletteSampled?: boolean;
  paletteNote?: string;
  typography: BrandFace[];
  typeNote?: string;
  devices: string[];
  applications: string[];
  pages: BrandPage[];
  /** heading and intro for the "photo" pages' block (System section) */
  photography?: { title: string; note: string };
  /** CSS object-position for the thumb where a centred crop cuts the subject (default "50% 50%") */
  thumbPosition?: string;
  /** primary brand colour + the ink that reads on it */
  accent: string;
  ink: string;
  /** second brand colour (hover shift, the idea block) + its ink */
  accent2: string;
  ink2: string;
  services: ServiceSlug[];
  related?: { href: string; label: string; text: string };
  seo: { title: string; description: string };
  /** open questions for the founder (not rendered) */
  founderChecks: string[];
};

const dir = (slug: string) => `/case-studies/branding/${slug}`;

/* ───────────────────────── Damascas ───────────────────────── */

const damascas: BrandStudy = {
  slug: "damascas",
  added: "2026-09-29",
  name: "Damascas",
  word: "Damascas",
  kind: "Brand guidelines",
  industry: { label: "Restaurant & fine dining", slug: "restaurants-cafes" },
  location: "Kozhikode, Kerala",
  market: { label: "Kerala", href: "/digital-marketing-agency-kerala" },
  kicker: "Restaurant brand identity, Kozhikode",
  oneLiner:
    "A brand for a premium world-cuisine restaurant in Kozhikode: a gold emblem of wave, fire and chef's cap on Deep Teal, under the line \"Global tastes, Kozhikodan soul.\"",
  teaser: "A gold wave, fire and chef's-cap emblem on Deep Teal, for a world-cuisine restaurant in Kozhikode.",
  line: "Global tastes, Kozhikodan soul.",
  brief: [
    "A new premium world-cuisine restaurant in Kozhikode needed an identity that reads as global fine dining without losing its Calicut roots.",
    "The city's food culture and its history as a spice port had to fit a quiet, luxurious system, one that holds up on the façade, the uniforms, the menus, social media and outdoor.",
  ],
  idea: [
    "Global elegance on local roots. The book tells Kozhikode's story as a city shaped by the ocean, whose ports brought travellers and spices into Malabar food, a place where \"food is more than tradition; it is emotion, identity, and legacy\".",
    "The emblem draws three ideas into one. The Wave of Calicut Beach and the Arabian Sea rises into the Fire of the dum and the charcoal grill, then settles into a Chef's Cap: modern, disciplined, premium dining.",
    "Colour tells the same story. Deep Teal is \"the colour of mastery… a sanctuary\"; Champagne Gold is \"the spark against the shadow\", the warmth of hospitality.",
  ],
  logo: [
    "Five flame-and-wave strokes fan into a shell-like toque, the right-hand strokes curling into wave scrolls. The wordmark uses soft, flared letters, with THE ART OF WORLDLY DINING letterspaced beneath.",
    "The system has a stacked primary logo (gold on teal, teal on gold), a horizontal lockup, the emblem alone for crests and tiles, and a circular badge seal in solid and outline forms. Clear space, one-colour versions and minimum sizes are all set: 355 px recommended for the lockups, 90 px for the emblem.",
  ],
  palette: [
    { name: "Deep Teal", hex: "#00574d", role: "Primary: backgrounds, fascia, uniforms. The book's 'gravity'.", tier: "core" },
    { name: "Champagne Gold", hex: "#e9b47a", role: "Primary partner: the logo on teal, warmth, highlights.", tier: "core" },
    { name: "Porcelain White", hex: "#f9f9f9", role: "'Canvas for detail': monograms and patterns.", tier: "support" },
    { name: "Obsidian Black", hex: "#1c1c1c", role: "'Grounding force': body text, structural lines, footers.", tier: "support" },
    { name: "Teal 80", hex: "#337971", role: "Teal tint", tier: "tint" },
    { name: "Teal 60", hex: "#669a94", role: "Teal tint", tier: "tint" },
    { name: "Teal 40", hex: "#99bcb8", role: "Teal tint", tier: "tint" },
    { name: "Teal 20", hex: "#ccdddb", role: "Teal tint", tier: "tint" },
    { name: "Gold 80", hex: "#edc395", role: "Gold tint", tier: "tint" },
    { name: "Gold 60", hex: "#f2d2af", role: "Gold tint", tier: "tint" },
    { name: "Gold 40", hex: "#f6e1ca", role: "Gold tint", tier: "tint" },
    { name: "Gold 20", hex: "#faf0e4", role: "Gold tint: the cream page ground", tier: "tint" },
  ],
  typography: [
    { family: "Vonca", role: "The hook: main titles, headlines, menu section titles, poster headlines." },
    { family: "Gotham", role: "Things to scan quickly: sub-categories, menu prices, navigation, signage, buttons." },
    { family: "Lora", role: "Things to read and feel: menu descriptions, the brand story, captions, letterheads.", live: "lora", sample: "Crafting moments through taste." },
  ],
  devices: [
    "A wave-scroll pattern of fine line-art ocean swirls, teal on teal or gold on teal, used as border bands and full-bleed texture.",
    "A wave-cut edge: a teal field cut into a wave, with GLOBAL TASTES, KOZHIKODAN SOUL set along the curve.",
    "Teal pill-tabs with gold caps, rounded colour blocks in teal and gold, and the gold emblem tiled as a quiet background.",
    "A heritage line illustration: a panorama of Kozhikode landmarks and spice-trade ships.",
    "Photography direction: low-key world-cuisine plates, candle-lit teal-and-brass rooms, chefs at work and the old Kozhikode pier at sunset. In the book it is mood imagery, not the restaurant.",
    "Voice: quiet luxury in short lines. \"Tradition, Plated.\" \"Pure. Refined. Remarkable.\" \"Sizzle & Savour.\"",
    "A Malayalam teaser, ആരും പറയാത്തൊരു കഥ (a story no one has told), with a smile-curve under കഥ and \"Spreading soon\".",
  ],
  applications: [
    "Façade signage",
    "Embossed wall logo",
    "Hanging badge sign",
    "Badge pin and stamp",
    "Front-of-house uniform",
    "Chef jackets",
    "Place setting",
    "Key visual",
    "Outdoor billboard",
    "Menu and typography cards",
    "Malayalam teaser poster",
    "Illustrated posters",
    "Social posts and stories",
  ],
  pages: [
    { src: `${dir("damascas")}/01-cover.webp`, width: 2000, height: 1285, role: "cover", keep: [0.33, 0.27, 0.67, 0.68] /* the emblem */, caption: "The Damascas emblem, embossed in gold on Deep Teal." },
    { src: `${dir("damascas")}/02-logo-primary.webp`, width: 2000, height: 1285, role: "logo", caption: "Primary logo: the emblem over the wordmark and 'The Art of Worldly Dining', Champagne Gold on Deep Teal." },
    { src: `${dir("damascas")}/03-logo-concept.webp`, width: 1500, height: 1680, role: "construction", caption: "Logo concept: the Wave of the Arabian Sea rises into the Fire of Malabar kitchens and settles into a Chef's Cap." },
    { src: `${dir("damascas")}/04-logo-secondary.webp`, width: 2000, height: 1285, role: "logo", caption: "The horizontal lockup in both brand colourways." },
    { src: `${dir("damascas")}/05-badge.webp`, width: 2000, height: 1285, role: "logo", caption: "Badge seal in solid and outline versions, for pins, stamps and signs." },
    { src: `${dir("damascas")}/06-palette.webp`, width: 1762, height: 1285, role: "palette", caption: "Deep Teal and Champagne Gold with their tint ramps, over a teal-and-brass dining room.", redacted: "Mislabelled black/white column cropped out" },
    { src: `${dir("damascas")}/07-typography.webp`, width: 2000, height: 1285, role: "type", caption: "Three typefaces: Vonca for the hook, Gotham for things you scan, Lora for things you read and feel." },
    { src: `${dir("damascas")}/08-pattern.webp`, width: 2000, height: 1285, role: "devices", caption: "A wave-cut teal field with 'Global tastes, Kozhikodan soul' set along the curve, over the old Kozhikode beach pier at sunset." },
    { src: `${dir("damascas")}/09-signage-facade.webp`, width: 2000, height: 1095, role: "application", caption: "Façade signage mockup: gold 3D letters on a teal slatted fascia." },
    { src: `${dir("damascas")}/10-uniform.webp`, width: 2000, height: 1285, role: "application", caption: "Front-of-house uniform mockup: a teal waistcoat with the gold emblem crest." },
    { src: `${dir("damascas")}/11-signage-hanging.webp`, width: 1000, height: 1285, role: "application", caption: "Hanging badge sign mockup." },
    { src: `${dir("damascas")}/12-billboard.webp`, width: 2000, height: 1285, role: "application", caption: "Outdoor concept: 'Tradition, Plated. The classics you know. The presentation you don't.'" },
    { src: `${dir("damascas")}/13-teaser-poster.webp`, width: 2000, height: 1285, role: "application", caption: "Malayalam teaser poster concept: 'ആരും പറയാത്തൊരു കഥ' (a story no one has told), 'Spreading soon'." },
    { src: `${dir("damascas")}/14-social.webp`, width: 2000, height: 1285, role: "application", caption: "Social and story templates: 'The Chef's Canvas', 'Collect Moments', 'Sizzle & Savour'." },
  ],
  accent: "#00574d",
  ink: "#ffffff",
  accent2: "#e9b47a",
  ink2: "#0b0d12",
  // the book's social and story templates are part of the identity; we ran no feed for Damascas
  services: ["branding"],
  seo: {
    title: "Damascas restaurant brand identity case study",
    description:
      "Damascas, a world-cuisine restaurant in Kozhikode: a gold wave, fire and chef's-cap emblem on Deep Teal, with its palette, type, signage and social templates.",
  },
  founderChecks: [
    "Photography in the book is mood imagery (some apparently AI-generated); captions call applications mockups or concepts.",
    "Pre-launch in spirit ('Spreading soon'): the page makes no claim that the restaurant has opened.",
  ],
};

/* ───────────────────────── Ynad Mount Resort ───────────────────────── */

const ynad: BrandStudy = {
  slug: "ynad-mount-resort",
  added: "2026-09-29",
  name: "Ynad Mount Resort",
  word: "Ynad",
  kind: "Brand guidelines",
  industry: { label: "Nature & heritage resort", slug: "hotels-tourism" },
  location: "Wayanad, Kerala",
  market: { label: "Kerala", href: "/digital-marketing-agency-kerala" },
  kicker: "Resort brand identity, Wayanad",
  oneLiner: "An identity for a Wayanad hill resort, built from six interlocking Ys in forest green, mist grey and sunset orange.",
  teaser: "Six interlocking Ys in forest green, mist grey and sunset orange, for a hill resort in Wayanad.",
  line: "Lost in the Mist.",
  brief: [
    "Ynad Mount Resort is a resort in the hills and forests of Wayanad. It presents itself as \"a harmonious blend of modern luxury and tribal traditions\", a place where guests \"become a part of Wayanad's timeless journey\".",
    "The identity had to hold three things together: a landscape of dense forest, rolling hills and mist; the region's tribal heritage, from the Edakkal cave carvings to Warli art; and a calm, premium stay. It also had to run across the whole guest journey, from stationery and signage to in-room amenities and the restaurant.",
  ],
  idea: [
    "The identity grows from the Y in Ynad. Six Y strokes interlock around a hexagonal centre into a radial mark that reads as forest branches, as winding trails through the hills and as a ring of people holding hands: connection between people and land.",
    "The strokes mix sharp angles with gentle curves, after the Stone Age carvings in the Edakkal Caves, so the mark feels hand-cut and old rather than corporate. The palette is Wayanad's day: Forest Green for the forest, Silver Gray for the mist, Burnt Orange for sunset and Sand Dollar for the light at dusk.",
  ],
  logo: [
    "Six interlocking Y forms around a hexagonal centre, with a hand-drawn lowercase \"ynad\" (its Y in Burnt Orange) and MOUNT RESORT in wide-tracked geometric capitals. The construction page builds it in three layers: the Y, the ring of connected forms, and the angle-and-curve strokes of the Edakkal carvings.",
    "Variants cover a stacked primary lockup, green-and-silver primary colourways, burnt-orange-and-sand secondaries, horizontal lockups, one-colour versions and a circular seal for embossing and stamping. Clear space is set for each, with minimum sizes of 125 px stacked and 200 px horizontal.",
  ],
  palette: [
    { name: "Forest Green", hex: "#153F26", role: "Primary. Lush forests and the earth beneath.", tier: "core", share: 45 },
    { name: "Silver Gray", hex: "#C4C4C4", role: "Accent. The mist over Wayanad's hills and its cool climate.", tier: "core", share: 30 },
    { name: "Burnt Orange", hex: "#914110", role: "Secondary. Sunset over the hills; the wordmark's Y.", tier: "core", share: 20 },
    { name: "Sand Dollar", hex: "#EFCFA0", role: "Neutral. The golden warmth of Wayanad at dusk.", tier: "core", share: 5 },
  ],
  paletteNote: "The book sets the split: 45% Forest Green, 30% Silver Gray, 20% Burnt Orange, 5% Sand Dollar.",
  typography: [
    { family: "Leotaro Regular", role: "Primary: titles and main headings. A high-contrast display serif with diamond-shaped counters." },
    { family: "Neue Metana", role: "Secondary: headings, sub-headings and paragraphs. A wide geometric sans in Regular and Bold." },
  ],
  devices: [
    "A pattern: the logomark tessellated into a continuous lattice, silver on green, tone on tone behind green pages, and green on white napkins.",
    "A super-graphic: the logomark oversized and cropped, in outline or solid, on the cover, section dividers, cards, flags, key tags and the tote.",
    "A circular seal with YNAD MOUNT RESORT set around the mark, for embossing, stamps, door hangers and napkins.",
    "Flat colour blocking in green, burnt orange and sand, with orange bars bracketing photographs.",
    "A thin-line icon set (stairs, lift, no smoking, restrooms, restaurant, pool) for wayfinding.",
    "Photography direction: misty Western Ghats rainforest, hills at sunrise, green-toned rooms. In the book these are mood references, not the property.",
    "Voice: calm, sensory, place-proud. \"Lost in the Mist.\" \"The art of Escape.\" \"Your sanctuary awaits.\" On the business card: \"Hills . Rills . Thrills\".",
  ],
  applications: [
    "Business card",
    "Envelope and letterhead",
    "Timber entrance sign",
    "Door hangers",
    "Toiletries set",
    "Candle",
    "Billboards and flags",
    "Flyer and brochure",
    "Tote bag",
    "Key tags and bed linen",
    "Wayfinding finger-posts",
    "Blade sign and window vinyl",
    "Staff apron and placemats",
    "Restaurant napkins",
  ],
  pages: [
    { src: `${dir("ynad-mount-resort")}/01-cover.webp`, width: 1800, height: 1125, role: "cover", keep: [0.25, 0.58, 0.75, 0.88] /* the title block under the outline mark */, caption: "The guidelines cover: an oversized outline of the mark over the pattern, on Forest Green." },
    { src: `${dir("ynad-mount-resort")}/02-logo.webp`, width: 1800, height: 1125, role: "logo", caption: "The primary lockup: six interlocking Ys above a hand-drawn \"ynad\" with a Burnt Orange Y." },
    { src: `${dir("ynad-mount-resort")}/03-construction.webp`, width: 1800, height: 1125, role: "construction", caption: "How the mark is built: the Y, the ring of connected forms, and strokes drawn from the Edakkal cave carvings." },
    { src: `${dir("ynad-mount-resort")}/04-logo-lockups.webp`, width: 1800, height: 1125, role: "logo", caption: "Horizontal lockups: primary in green and silver, secondary in burnt orange and sand." },
    { src: `${dir("ynad-mount-resort")}/05-badge.webp`, width: 1800, height: 1125, role: "devices", caption: "The circular seal as a letterpress emboss and a brass rubber stamp." },
    { src: `${dir("ynad-mount-resort")}/06-palette.webp`, width: 1800, height: 1125, role: "palette", caption: "Forest Green leads at 45%, with Silver Gray mist, Burnt Orange sunset and Sand Dollar dusk.", hide: true, redacted: "Page label typo ('Nuteral Color'): palette rendered natively instead" },
    { src: `${dir("ynad-mount-resort")}/07-type.webp`, width: 1800, height: 1125, role: "type", caption: "Leotaro Regular, the display serif for titles, with its diamond counters." },
    { src: `${dir("ynad-mount-resort")}/08-pattern.webp`, width: 1800, height: 1125, role: "devices", caption: "The mark tessellated into a continuous lattice pattern." },
    { src: `${dir("ynad-mount-resort")}/09-business-card.webp`, width: 1800, height: 1125, role: "application", caption: "Business card mockup with the line \"Hills . Rills . Thrills\".", redacted: "Phone, email, web line and QR codes blurred" },
    { src: `${dir("ynad-mount-resort")}/10-signage.webp`, width: 1800, height: 1125, role: "application", caption: "The horizontal lockup routed into a timber sign on a forest trail (mockup)." },
    { src: `${dir("ynad-mount-resort")}/11-door-hangers.webp`, width: 1800, height: 1125, role: "application", caption: "Door hangers in green and burnt orange, topped with the pattern and closed with the seal." },
    { src: `${dir("ynad-mount-resort")}/12-amenities.webp`, width: 1800, height: 1125, role: "application", caption: "Guest amenities: hydrating cream, a slipper with the embroidered mark, and a tube." },
    { src: `${dir("ynad-mount-resort")}/13-wayfinding.webp`, width: 1800, height: 1125, role: "application", caption: "Wayfinding: finger-posts with the thin-line icon set." },
    { src: `${dir("ynad-mount-resort")}/14-table-linen.webp`, width: 1800, height: 1125, role: "application", caption: "A restaurant napkin printed with the pattern and seal." },
  ],
  accent: "#153F26",
  ink: "#ffffff",
  accent2: "#914110",
  ink2: "#ffffff",
  services: ["branding", "packaging-design"],
  seo: {
    title: "Ynad Mount Resort brand identity case study",
    description:
      "Ynad Mount Resort, Wayanad: an identity of six interlocking Ys after the Edakkal carvings, in forest green, mist grey and sunset orange, from seal to amenities.",
  },
  founderChecks: [
    "The book's campaign line is misspelled throughout ('Verdant Luxuary'); it is not quoted and those pages were not exported.",
    "All applications are mockups; confirm before saying any were produced.",
    "Two web domains in the book (ynadresort.in, ynadmountresort.com): neither is linked.",
  ],
};

/* ───────────────────────── Tagus Global ───────────────────────── */

const tagus: BrandStudy = {
  slug: "tagus-global",
  added: "2026-09-29",
  name: "Tagus Global",
  // the collage's facade tile sits left: a centred crop on narrow tiles read "agus Global"
  thumbPosition: "20% 50%",
  word: "Tagus",
  kind: "Brand guidelines",
  industry: { label: "Logistics, facilities & travel group" },
  location: "Saudi Arabia",
  market: { label: "Saudi Arabia", href: "/digital-marketing-agency-riyadh" },
  kicker: "Master brand guidelines for a Saudi group",
  oneLiner:
    "A master brand for a Saudi parent company: a globe carved with a T, in oasis green and Diriyah gold, built to run across freight, facilities and travel.",
  teaser: "A globe carved with a T, in oasis green and Diriyah gold, for a Saudi group spanning freight, facilities and travel.",
  line: "Rooted in Strength. Reach without Limits.",
  brief: [
    "Tagus Global is a Saudi parent company that bridges \"essential services and world-class experiences\" across three businesses: Freight & Logistics, Facility Management, and Travel & Holidays.",
    "It needed one master brand, \"the unifying force behind a diverse portfolio\", rooted in the Kingdom and still credible worldwide. The book calls it a Heritage-Tech fusion of Diriyah's mud-brick past and Saudi Arabia's forward vision. And the system had to scale from trucks, containers and façades down to cards, uniforms, cartons and social tiles.",
  ],
  idea: [
    "The mark is a perfect circle, the Globe: a borderless network and a stable base for every subsidiary. Four parallel bands rise to the right for growth, and the negative space on the left is carved into a stylised T, so the Tagus name sits at the core of the symbol. The gaps between the bands stand for synergy and transparency.",
    "Colour carries the heritage. Najd Forest green comes from the Wadi Hanifa oases, At-Turaif Gold from the sun-baked clay walls of historic Diriyah, and Horizon White from the open Arabian horizon.",
  ],
  logo: [
    "Drawn from concentric construction circles: a globe of four upward-slanting bands with a T cut into its left side, beside the Tagus Global wordmark in Ego Regular.",
    "Primary horizontal and secondary stacked lockups come in gold on Najd Forest or Najd Forest on white, with one-colour versions, a favicon, an app icon and a bilingual English–Arabic seal. The same lockup carries each division with a spaced descriptor: FREIGHT & LOGISTICS, TRAVEL & HOLIDAYS, FACILITY MANAGEMENT. Clear space comes from an X-unit taken from the mark, and no stretching, recolouring, gradients, shadows or glows are allowed.",
  ],
  palette: [
    { name: "Najd Forest", hex: "#073028", role: "Primary identity: authority. From the Wadi Hanifa oases.", tier: "core", specs: "RGB 7, 48, 40 · CMYK 89, 45, 76, 56", share: 30 },
    { name: "At-Turaif Gold", hex: "#BA9E6F", role: "Signature accent: premium distinction. From Diriyah's mud-brick walls.", tier: "core", specs: "RGB 186, 158, 111 · CMYK 31, 35, 63, 2", share: 10 },
    { name: "Horizon White", hex: "#FFFFFF", role: "Visual clarity: openness. The Arabian horizon.", tier: "core", specs: "RGB 255, 255, 255 · CMYK 0, 0, 0, 0", share: 60 },
  ],
  paletteNote: "A fixed split: 60% white for clarity, 30% Najd Forest for authority, 10% At-Turaif Gold as the signature.",
  typography: [
    { family: "Ego Regular", role: "The wordmark, titles and main headings: a wide geometric display face." },
    { family: "Lenia Sans", role: "Headings, sub-headings and body copy: the geometric workhorse." },
  ],
  devices: [
    "The mark as a super-graphic: rising bands and the globe arc scaled up and cropped off the edge, as fine gold or green line art on stationery and cartons, and as solid bands on truck and container livery.",
    "Two gold patterns cut from the mark: tight mirrored clusters and a looser rotated scatter.",
    "A flat colour-block social grid: green, white and gold tiles with the outline mark.",
    "A bilingual English–Arabic company seal, also used as a stamp.",
    "Photography of ports, fleets, towers, teams and travel, framed with diagonal cut-outs that echo the slant of the mark.",
    "Voice: confident, infrastructural, borderless. \"Bridging borders, Building Futures.\" \"Powering Global Logistics.\" \"The World, Delivered on Time.\"",
  ],
  applications: [
    "Façade lettering and wall signage",
    "Blade signs and a lightbox",
    "Trailer and box-truck livery",
    "Shipping container livery",
    "Billboards",
    "Campaign posters",
    "Business cards, envelopes, brochure",
    "Notebook and tablet screen",
    "Kraft cartons and tape",
    "Uniform polo",
    "Event stage screen",
    "Social stories, grid and posts",
    "Favicon and app icon",
    "Company seal and stamp",
  ],
  pages: [
    { src: `${dir("tagus-global")}/01-cover.webp`, width: 1800, height: 1157, role: "cover", keep: [0.1, 0.1, 0.9, 0.9] /* a collage: its middle 80% */, caption: "The system at full scale: façade lettering, trailer livery, cards, an embossed gold mark, a billboard and a container (mockups).", redacted: "Business card contact line blurred" },
    { src: `${dir("tagus-global")}/02-logo.webp`, width: 1800, height: 1157, role: "logo", caption: "Primary lockup: the mark and the Tagus Global wordmark in At-Turaif Gold on Najd Forest." },
    { src: `${dir("tagus-global")}/03-construction.webp`, width: 1800, height: 1157, role: "construction", caption: "The mark is drawn from concentric circles, a globe carved with a T, and the lockup sits on a measured grid." },
    { src: `${dir("tagus-global")}/04-sub-brands.webp`, width: 1800, height: 1157, role: "logo", caption: "One master brand for three divisions: Freight & Logistics, Travel & Holidays and Facility Management share the mark with a spaced descriptor." },
    { src: `${dir("tagus-global")}/05-palette-najd-forest.webp`, width: 1800, height: 1157, role: "palette", caption: "Najd Forest set against Diriyah's mud-brick skyline, the Heritage-Tech source of the palette." },
    { src: `${dir("tagus-global")}/06-palette-spectrum.webp`, width: 1800, height: 1157, role: "palette", caption: "Three colours with HEX, RGB and CMYK, in a fixed 60 / 30 / 10 split." },
    { src: `${dir("tagus-global")}/07-type.webp`, width: 1800, height: 1157, role: "type", caption: "Ego Regular, the wide display face behind the wordmark and headlines. Lenia Sans carries the body copy." },
    { src: `${dir("tagus-global")}/08-pattern.webp`, width: 1800, height: 1157, role: "devices", caption: "Two patterns cut from the mark, both in At-Turaif Gold: tight mirrored clusters and a looser rotated scatter." },
    { src: `${dir("tagus-global")}/09-seal.webp`, width: 1800, height: 1157, role: "devices", caption: "A bilingual company seal, English around the top and Arabic below, reversed on green and set on gold.", redacted: "CR number blurred on both seals" },
    { src: `${dir("tagus-global")}/10-facade-signage.webp`, width: 1800, height: 1157, role: "application", caption: "Dimensional façade lettering on a green glass curtain wall (mockup)." },
    { src: `${dir("tagus-global")}/11-fleet.webp`, width: 1800, height: 1157, role: "application", caption: "Box-truck livery mockup: the mark's rising bands scaled into a super-graphic across the body." },
    { src: `${dir("tagus-global")}/12-stationery.webp`, width: 1800, height: 1157, role: "application", caption: "Stationery: business cards, DL and A4 envelopes, and a brochure cover that reads \"Bridging borders, Building Futures.\"", redacted: "Card and envelope contact lines blurred" },
    { src: `${dir("tagus-global")}/13-uniform-packaging.webp`, width: 1800, height: 1157, role: "application", caption: "Logistics uniform and cartons mockup: a white polo with Najd Forest trims, and kraft boxes that read \"Powering Global Logistics.\"" },
    { src: `${dir("tagus-global")}/14-campaign-posters.webp`, width: 1800, height: 1157, role: "application", caption: "Campaign posters for enterprise, travel and freight, with diagonal photo crops that echo the slant of the mark." },
  ],
  accent: "#073028",
  ink: "#ffffff",
  accent2: "#BA9E6F",
  ink2: "#073028",
  services: ["branding", "packaging-design"],
  seo: {
    title: "Tagus Global brand guidelines case study",
    description:
      "Tagus Global, a Saudi parent company: a master brand of a globe carved with a T, in Najd Forest green and At-Turaif gold, across freight, facilities and travel.",
  },
  founderChecks: [
    "Every application is a mockup; the page does not claim anything was produced or rolled out.",
    "The book shows three web domains; none is printed or linked.",
  ],
};

/* ───────────────────────── Clarix Education ───────────────────────── */

const clarix: BrandStudy = {
  slug: "clarix-education",
  added: "2026-09-29",
  name: "Clarix Education",
  word: "Clarix",
  kind: "Brand identity",
  industry: { label: "Education consultancy", slug: "education" },
  // its offices, as the Clarix case study and the /work SEO entry give them (the book says it serves students across India)
  location: "Kochi and Calicut, Kerala",
  market: { label: "Kerala", href: "/digital-marketing-agency-kerala" },
  kicker: "Brand identity for an education consultancy",
  oneLiner:
    "A brand identity for a college-admissions and career-guidance consultancy: a purple wordmark that steps up like progress and opens like a book.",
  teaser: "A purple wordmark that steps up like progress and opens like a book, for an admissions consultancy.",
  line: "Guiding Students With Clarity",
  brief: [
    "Clarix Educational Consultancy works with students from every part of India. It supports college admissions and career planning end to end: it simplifies the process, helps families compare options and helps students make confident decisions.",
    "It needed an identity that reads as clarity and progress, feels friendly to students and parents, and works as a wordmark, as an app icon and on everyday stationery.",
  ],
  idea: [
    "Clarity as a path forward. Two ideas are drawn into the name itself. A step between the \"r\" and the \"i\" stands for progress: the r's arm sits a level above the i. And an open book sits inside the \"x\", its split halves opening like pages.",
    "A friendly student-guide mascot and the line \"Guiding Students With Clarity\" carry the idea into a warm, student-first voice. The book states the goal plainly: \"to guide every student towards success\".",
  ],
  logo: [
    "A lowercase geometric \"clarix\" built on the Ronta logo font, with EDUCATION letterspaced under the right half of the word. The i-dot is a full circle, the \"r\" is cut short so its arm steps above the \"i\", and the \"x\" splits into an open book.",
    "The stand-alone icon takes the stepped \"r\" corner, an inverted L, and frames it in a rounded square: a solid purple tile or a white outline on purple. The logo grid boxes the word on its x-height, with square corner modules setting the clear space. Four colourways are approved: purple on white, white on purple, black on white and white on black.",
  ],
  palette: [
    { name: "Clarix Purple", hex: "#513392", role: "Primary: backgrounds, the wordmark, the icon tile, stationery fields.", tier: "core" },
    { name: "White", hex: "#FFFFFF", role: "Secondary: the reversed logo, paper, the app screen.", tier: "core" },
    { name: "Black", hex: "#000000", role: "One-colour logo use only: black on white, white on black.", tier: "support" },
  ],
  typography: [
    { family: "Ronta", role: "The primary logo font." },
    { family: "NewBlack", role: "Titles and headlines." },
    { family: "Raleway", role: "The EDUCATION tagline and paragraph text.", live: "raleway", sample: "Our goal is to guide every student towards success." },
  ],
  devices: [
    "Flat, confident fields of Clarix Purple and white. No gradients, textures or patterns.",
    "The stepped-r icon in its rounded frame, as a stand-alone mark and as a ghosted watermark on the letterhead.",
    "A mascot family: a flat-illustrated student guide in a purple overshirt, shown pointing, sitting and gesturing.",
    "The line \"Guiding Students With Clarity\".",
    "No photography system: applications are shown as clean presentation mockups on neutral grey.",
    "Voice: plain, reassuring, supportive. \"We simplify the process, help compare options, and ensure students make confident decisions about their future.\"",
  ],
  applications: [
    "App icon",
    "Phone home-screen mockup",
    "Double-sided business cards",
    "Letterhead",
    "DL envelopes",
  ],
  pages: [
    { src: `${dir("clarix-education")}/01-cover.webp`, width: 1800, height: 1157, role: "cover", keep: [0.05, 0.25, 0.95, 0.94] /* the icon, the mascot and both title lines (0.09 to 0.91 across, to 0.90 down), with the 3% a fit may give to spare */, caption: "The stepped \"r\" icon in its rounded frame, with the Clarix mascot on brand purple." },
    { src: `${dir("clarix-education")}/02-logo.webp`, width: 1800, height: 1157, role: "logo", caption: "The primary lockup: \"clarix\" in Clarix Purple, EDUCATION spaced beneath, on white." },
    { src: `${dir("clarix-education")}/03-logo-reversed.webp`, width: 1800, height: 1157, role: "logo", caption: "The same lockup reversed to white on Clarix Purple." },
    { src: `${dir("clarix-education")}/04-construction.webp`, width: 1800, height: 1157, role: "construction", caption: "Logo grid: the word boxed on its x-height, with square corner modules setting the clear space." },
    { src: `${dir("clarix-education")}/05-logo-concept.webp`, width: 1800, height: 1157, role: "logo", caption: "The concept: a step between the \"r\" and the \"i\" for progress, and an open book inside the \"x\"." },
    { src: `${dir("clarix-education")}/06-palette.webp`, width: 1800, height: 1157, role: "palette", caption: "Primary purple #513392 and secondary white #FFFFFF, plus a black-and-white pair for one-colour use." },
    { src: `${dir("clarix-education")}/07-logo-usage.webp`, width: 1800, height: 1157, role: "logo", caption: "Four approved colourways: purple on white, white on purple, black on white, white on black." },
    { src: `${dir("clarix-education")}/08-type.webp`, width: 1800, height: 1157, role: "type", caption: "The type page: Ronta for the logo, NewBlack for headlines, Raleway for the tagline and paragraphs." },
    { src: `${dir("clarix-education")}/09-mascots.webp`, width: 1800, height: 1157, role: "devices", caption: "The mascot family under the line \"Guiding Students With Clarity\"." },
    { src: `${dir("clarix-education")}/10-app-icon.webp`, width: 1800, height: 1157, role: "application", caption: "The app icon as a solid purple tile and as a white outline on purple." },
    { src: `${dir("clarix-education")}/11-app-mockup.webp`, width: 1800, height: 1157, role: "application", caption: "Mockup: the icon at home-screen size on a phone." },
    { src: `${dir("clarix-education")}/12-business-card.webp`, width: 1800, height: 1157, role: "application", caption: "Mockup: double-sided business cards, with the icon and contact face and a wordmark reverse.", redacted: "Name, role, phone, email and web blurred" },
    { src: `${dir("clarix-education")}/13-letterhead.webp`, width: 1800, height: 1157, role: "application", caption: "Mockup: letterhead with the wordmark top left, a ghosted icon watermark and a purple foot band." },
    { src: `${dir("clarix-education")}/14-envelope.webp`, width: 1800, height: 1157, role: "application", caption: "Mockup: DL envelopes, a purple flap carrying the icon and an all-purple reverse.", redacted: "Return phone and email blurred" },
  ],
  accent: "#513392",
  ink: "#ffffff",
  accent2: "#ffffff",
  ink2: "#513392",
  services: ["branding"],
  related: {
    href: "/case-studies/clarix",
    label: "Clarix Education case study",
    text: "The same brand at work: the marketing, website, videos and SEO we did for Clarix.",
  },
  seo: {
    title: "Clarix Education brand identity case study",
    description:
      "How we built the Clarix Education identity: a purple wordmark with a step for progress and a book in the x, plus an app icon, mascots and stationery.",
  },
  // The book's type page spells the secondary face "Railway": a typo for Raleway (founder, 30 Sep 2026), named Raleway here, with a live specimen.
  founderChecks: [],
};

/* ───────────────────────── TBJ — The Baby Jean ───────────────────────── */

const tbj: BrandStudy = {
  slug: "tbj",
  added: "2026-09-29",
  name: "TBJ (The Baby Jean)",
  word: "TBJ",
  kind: "Brand book",
  industry: { label: "Music & entertainment" },
  kicker: "Brand book for the rapper The Baby Jean",
  oneLiner:
    "A brand book for the rapper The Baby Jean: a slanted TBJ monogram with a bull cut into the B, a green, cream and charcoal palette and a star-grid pattern, run across gig posters, merch, tickets and streaming art.",
  teaser: "A slanted monogram with a bull cut into the B, for a rapper's stage, merch and streaming world.",
  line: "Misfits build their own space.",
  brief: [
    "An artist's personal brand. The book has no formal brief: its two manifesto pages, in the artist's own words, set out what the brand had to carry. He came to rap through writing in the pandemic, with fashion as his first love, and wants lyrics that feel raw because \"they carry my culture, my grind, my truth\".",
    "So the identity had to hold both rap and fashion, feel real rather than polished, and work where the artist lives: on stage, on merch, on gig promotion and on streaming.",
  ],
  idea: [
    "The brand book's manifesto presents hip-hop and fashion as both born from misfits, and TBJ as someone who \"never fit in a box, so I built my own\".",
    "We turned that into a performer's brand. A heavy, forward-leaning monogram carries a bull for force and presence, and a four-point spark for the star moment on stage. It sits in a restrained three-colour world of cream, deep green and charcoal, so the live photography carries the heat. (The bull and spark reading is ours; the book doesn't spell it out.)",
  ],
  logo: [
    "A heavy, forward-slanted TBJ monogram, cream on deep green. The bowl of the B is cut into a bull's head in profile: the horn sweeps out of the top, a notch forms the eye and the muzzle rounds off the lower bowl. A four-point spark is cut between the B and the J, and the J's tail hooks under the mark.",
    "Secondary usage runs cream on charcoal and green on cream. A clear-space grid and minimum sizes (280 px recommended, 200 px minimum) are set. In the mockups the monogram locks up with a boxed LIVE tag for gigs, and over a widely tracked THE BABY JEAN on cards.",
  ],
  palette: [
    { name: "Cream", hex: "#EEEBD9", role: "The light ground; the logo on green and charcoal; card backs and the tote.", tier: "core" },
    { name: "Deep green", hex: "#045842", role: "The primary brand colour: covers, posters, card fronts, flat backgrounds.", tier: "core" },
    { name: "Charcoal", hex: "#282B2A", role: "The dark ground: reverse logo, night and stage contexts.", tier: "core" },
  ],
  typography: [
    { family: "TGS Perfect Condensed", role: "Headings: heavy condensed capitals, like THE BABY JEAN and NEXT GEN CYPHER." },
    { family: "Helvetica", role: "Sub-headings and body, plus widely tracked capitals for event details." },
  ],
  devices: [
    "A star-grid pattern: circles on a grid whose gaps form four-point stars, the same spark as the logo. It runs in cream, charcoal and green, often as a band across the foot of posters and covers.",
    "A single four-point spark as a loose accent, scattered on the tote.",
    "A green duotone that tones performance photos into the brand green, for the cover, gig poster, ticket and wall poster.",
    "Photography of live shows and crowd energy: stage-light beams, raised phones, high-contrast black-and-white portraits, with grain and paper texture over flat green.",
    "A boxed LIVE tag with an antenna dot for gig lockups (TBJ LIVE).",
    "Condensed capitals set big against small, widely tracked Helvetica details.",
    "Voice: first person, raw, manifesto-like. It keeps returning to misfits, the grind, 'no filters' and 'I'm living it'.",
  ],
  applications: [
    "Business cards",
    "Stationery set",
    "Story templates",
    "Video thumbnails",
    "Streaming artwork",
    "Album art",
    "Street billboard",
    "Framed gig poster",
    "Highway billboard",
    "Concert ticket",
    "Cap with woven patch",
    "Tote bag",
    "Stage LED screen",
  ],
  pages: [
    { src: `${dir("tbj")}/01-cover.webp`, width: 1800, height: 1168, role: "cover", keep: [0.03, 0.05, 0.9, 0.9] /* the small cover label at the top left (from 0.065 across, 0.089 down), the headline name and the stage shot */, caption: "The cover: the full name in the heavy condensed headline face over the star grid, beside a green-duotone stage shot." },
    { src: `${dir("tbj")}/02-logo.webp`, width: 1800, height: 1168, role: "logo", caption: "Primary logo: a forward-slanted TBJ monogram, the B's bowl cut into a bull's head and a four-point spark between B and J." },
    { src: `${dir("tbj")}/03-logo-variants.webp`, width: 1800, height: 1168, role: "logo", caption: "Secondary usage: cream on charcoal and green on cream, above black-and-white stage photography." },
    { src: `${dir("tbj")}/04-clear-space.webp`, width: 1800, height: 1168, role: "construction", caption: "The clear-space grid around the monogram, beside black-and-white live photography." },
    { src: `${dir("tbj")}/05-palette.webp`, width: 1800, height: 1168, role: "palette", caption: "Three colours: cream #EEEBD9, deep green #045842 and charcoal #282B2A." },
    { src: `${dir("tbj")}/06-typography.webp`, width: 1800, height: 1168, role: "type", caption: "TGS Perfect Condensed for headings, Helvetica for sub-heads and body." },
    { src: `${dir("tbj")}/07-pattern.webp`, width: 1800, height: 660, role: "devices", caption: "The star grid: circles on a grid whose gaps form four-point stars, run in cream, charcoal and green.", redacted: "Cropped to the pattern band (third-party watermark removed)" },
    // the book's live pages (pp. 3, 8, 14, 19, 20, 31, 32), in book order; shown with the founder's clearance (30 Sep 2026)
    { src: `${dir("tbj")}/14-live-stage.webp`, width: 1800, height: 1168, role: "photo", caption: "The artist in a white puffer under stage-light beams, phones raised in the crowd, with the three brand colours as a band along the foot." },
    { src: `${dir("tbj")}/15-live-portrait.webp`, width: 1800, height: 1168, role: "photo", caption: "A black-and-white close-up on stage: mic in hand, a TBJ pendant on the chain." },
    { src: `${dir("tbj")}/16-live-gold.webp`, width: 1800, height: 1168, role: "photo", caption: "A warm, gold-toned stage shot, framed across a split ground of charcoal and green." },
    { src: `${dir("tbj")}/17-live-lasers.webp`, width: 1800, height: 1168, role: "photo", caption: "Laser beams over the stage and hands up in the crowd, the frame stamped with the white monogram." },
    { src: `${dir("tbj")}/18-live-collage.webp`, width: 1800, height: 1168, role: "photo", caption: "A collage of show photography on flat green, two frames stamped with the white monogram." },
    { src: `${dir("tbj")}/19-live-screen.webp`, width: 1800, height: 1168, role: "photo", caption: "The monogram on the stage screen behind the artist, over a crowd of raised phones." },
    { src: `${dir("tbj")}/20-live-crowd.webp`, width: 1800, height: 1168, role: "photo", caption: "Fans reaching up to the stage, then a green-toned crowd photo with the artist at the front." },
    { src: `${dir("tbj")}/08-business-cards.webp`, width: 1800, height: 1168, role: "application", caption: "Business cards: cream monogram on green fronts, green monogram on cream backs." },
    { src: `${dir("tbj")}/09-gig-poster.webp`, width: 1800, height: 1168, role: "application", caption: "A TBJ LIVE gig poster mockup: green-duotone portrait over the star grid, with the boxed LIVE tag." },
    { src: `${dir("tbj")}/10-billboard.webp`, width: 1800, height: 1168, role: "application", caption: "Billboard mockup: a condensed NEXT GEN CYPHER headline over a crew shot, the monogram in a solid green block." },
    { src: `${dir("tbj")}/11-ticket.webp`, width: 1800, height: 1168, role: "application", caption: "A TBJ LIVE ticket mockup in the green duotone, with the monogram and LIVE tag." },
    { src: `${dir("tbj")}/12-tote.webp`, width: 1800, height: 1168, role: "application", caption: "Tote mockup: a halftone green print on cream canvas, with loose four-point sparks." },
    { src: `${dir("tbj")}/13-streaming.webp`, width: 1800, height: 1168, role: "application", caption: "Streaming artwork mockup: an 'Audio Jukebox' cover in a desktop player." },
  ],
  photography: {
    title: "The live pages",
    note: "Live photography from the book: stage-light beams, raised phones and a black-and-white close-up, with the monogram stamped on frames and lit up on the stage screen.",
  },
  accent: "#045842",
  ink: "#ffffff",
  accent2: "#EEEBD9",
  ink2: "#045842",
  // the book's story templates and thumbnails are part of the identity; we ran no feed for TBJ
  services: ["branding"],
  seo: {
    title: "TBJ (The Baby Jean) rapper brand book",
    description:
      "The Baby Jean's brand book: a TBJ monogram with a bull cut into the B, a green, cream and charcoal palette and a star grid, on posters, merch and tickets.",
  },
  // Cleared 30 Sep 2026 (founder: "yes show it all, need not blur it"): the artist's likeness, the live pages and the unblurred cards and ticket.
  founderChecks: [
    "Mockup event copy (Vancouver, Beach · Calicut, ticket numbers) and titles (TBJ LIVE, NEXT GEN CYPHER) are not presented as real events or releases.",
    "Third-party marks inside mockups and photos (Spotify UI, Paytm/UPI, DIVINETHREADS, a Corteiz tank top, Pakka Local watermarks and stage signs): no partnership implied, and the live captions name no event, venue or date.",
  ],
};

/* ───────────────────────── Welt International (proposal) ───────────────────────── */

const welt: BrandStudy = {
  slug: "welt-international",
  added: "2026-09-29",
  name: "Welt International",
  word: "Welt",
  kind: "Brand proposal",
  proposal: true,
  noindex: true,
  industry: { label: "Study-abroad consultancy", slug: "education" },
  kicker: "Brand proposal for a study-abroad consultancy",
  oneLiner:
    "A proposed identity for a study-abroad brand, in which one letter, the T, carries the whole journey: plane, book and graduate.",
  teaser: "A proposed mark in which one letter, the T, carries the whole study-abroad journey.",
  line: "The world is your campus.",
  brief: [
    "This is a proposal: a creative direction, not a launched brand. It has no written brief page, so the brief is read from its content. An international-education brand needed a mark that feels aspirational and global, yet trustworthy enough for students and their parents.",
    "The proposal answers by showing the direction rather than stating a brief: study-abroad dreams, learning and a successful career ahead, in one symbol.",
  ],
  idea: [
    "The direction is built on one line and one symbol. The final T of the WELT wordmark becomes a gold wing on a white stem.",
    "In the proposal's own words it combines an aeroplane facing forward (global opportunities, international journeys and study-abroad dreams), an open book (knowledge, learning and a brighter future) and a figure with arms raised in a V (achievement, confidence and a successful career ahead). One glyph reads as leave, learn, arrive.",
  ],
  logo: [
    "A custom, sharp-cornered wordmark. The W is a long, low, open chevron like a swept wing, and the letters have flat terminals and angled cuts. The T's crossbar becomes a gold wing, two flat blades meeting in a V notch: the only gold in the lockup, and a symbol that can stand alone.",
    "INTERNATIONAL sits beneath in widely tracked capitals. The proposal shows the lockup reversed on navy, positive on a white card and small on photography. As a proposal, it doesn't set clear-space or minimum-size rules yet.",
  ],
  palette: [
    { name: "Welt Navy", hex: "#07153A", role: "The ground: backgrounds, the signage panel, reversed lockups.", tier: "core" },
    { name: "Wing Gold", hex: "#E7B52C", role: "The wing, the T's crossbar: the single accent.", tier: "core" },
    { name: "Paper White", hex: "#F4F4F4", role: "The wordmark and descriptor on navy.", tier: "core" },
    { name: "Slate Grey", hex: "#AEB4C2", role: "The supporting symbol drawings: plane, book, figure.", tier: "support" },
  ],
  paletteSampled: true,
  paletteNote: "The proposal states no colour values. These are sampled from flat areas of the artwork.",
  typography: [
    { family: "Custom lettering", role: "The WELT wordmark, drawn rather than typeset." },
    { family: "Corbel Bold", role: "Supporting captions." },
    { family: "Wide-tracked capitals", role: "The INTERNATIONAL descriptor and the campaign headline (outlined in the proposal)." },
  ],
  typeNote: "The proposal ships its lettering as outlines, so only the caption face is named.",
  devices: [
    "The gold wing: the T's crossbar as a stand-alone symbol and the only warm accent.",
    "A three-icon symbol set (a forward-facing plane, an open book, a figure with arms raised in a V) in slate grey on navy, each with a one-line meaning.",
    "Flat deep-navy grounds with a single gold accent: restrained and editorial.",
    "Wide letter-spacing on every secondary capital line.",
    "Photography: bright open sky, a low angle, a student celebrating with a degree scroll and a plane overhead (presentation imagery).",
    "Architectural material: fluted navy panels with dimensional white letters and a raised gold wing.",
    "Voice: short, declarative, second person. \"The world is your campus.\"",
  ],
  applications: ["Campaign key visual", "Business card", "Entrance signage"],
  pages: [
    { src: `${dir("welt-international")}/01-cover.webp`, width: 2000, height: 1125, role: "cover", keep: [0.33, 0.4, 0.67, 0.62] /* the wordmark */, caption: "The proposed lockup: a custom WELT wordmark on deep navy, with a single gold wing for the T." },
    { src: `${dir("welt-international")}/02-logo-mark.webp`, width: 1600, height: 1600, role: "logo", caption: "The symbol on its own: a gold wing on a white stem makes the T." },
    { src: `${dir("welt-international")}/03-construction.webp`, width: 2000, height: 1125, role: "construction", caption: "How the mark reads: a plane facing forward, an open book and a graduate with arms raised in a V." },
    { src: `${dir("welt-international")}/04-symbolism.webp`, width: 2000, height: 325, role: "devices", caption: "The three ideas behind the mark, in the proposal's own words: global journeys, learning, and a confident career ahead." },
    { src: `${dir("welt-international")}/05-campaign.webp`, width: 2000, height: 1125, role: "story", caption: "\"The world is your campus\": the proposed key visual, with open sky, a degree in hand and a plane overhead." },
    { src: `${dir("welt-international")}/06-business-card.webp`, width: 2000, height: 1125, role: "application", caption: "Proposal mockup: the positive lockup on an uncoated white card, navy letters and a gold wing." },
    { src: `${dir("welt-international")}/07-signage.webp`, width: 2000, height: 1125, role: "application", caption: "Proposal mockup: entrance signage with dimensional white letters on a fluted navy panel." },
    { src: `${dir("welt-international")}/08-signage-detail.webp`, width: 1800, height: 1199, role: "application", caption: "Up close, the gold wing is cut as its own raised piece, the one warm note on the navy." },
  ],
  accent: "#07153A",
  ink: "#ffffff",
  accent2: "#E7B52C",
  ink2: "#07153A",
  services: ["branding"],
  seo: {
    title: "Welt International brand proposal",
    description:
      "A brand proposal for Welt International, a study-abroad consultancy: a custom wordmark whose gold-winged T carries a plane, a book and a graduate in one letter.",
  },
  founderChecks: [
    "Proposal only: labelled as one and noindex. Never say it launched or was adopted.",
    "Colours are sampled from the artwork, not official specs.",
  ],
};

/** Display order: Kerala first, then the Gulf, then education and music; the proposal last */
export const brandStudies: BrandStudy[] = [damascas, ynad, tagus, clarix, tbj, welt];

export function getBrandStudy(slug: string) {
  return brandStudies.find((b) => b.slug === slug);
}

export const brandStudyPath = (slug: string) => `/case-studies/branding/${slug}`;

/** The cover page of a study */
export const coverOf = (b: BrandStudy) => b.pages.find((p) => p.role === "cover") ?? b.pages[0];

/** Small cover for tiles, the strip and the next-brand teaser (public/case-studies/branding/thumbs) */
export const thumbOf = (b: BrandStudy) => ({
  src: `/case-studies/branding/thumbs/${b.slug}.webp`,
  width: 960,
  height: Math.round((960 * coverOf(b).height) / coverOf(b).width),
  position: b.thumbPosition ?? "50% 50%",
});
