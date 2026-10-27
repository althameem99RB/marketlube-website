/**
 * Per-service art direction for /services and /services/[slug] (v3 —
 * natural, not AI). Each discipline gets one signal colour, a lowercase
 * craft word for its flat colour tile (like the home hero's word tiles) and
 * the real Marketlube work it is shown with:
 *
 * - `wall`    — the hero strip, four tiles in slot order
 *               wide · square · tall · tall (one of them is the colour tile)
 * - `gallery` — the "What's included" pictures: one big, two small
 * - `cover`   — the /services row picture and the "Pairs well with" thumb
 * - `blurb`   — the hero eyebrow line after the pillar ("Brand · …") when
 *               the pillar's own blurb doesn't fit the discipline
 *
 * Any service without an entry (new data in services.ts) falls back to its
 * pillar's look, so every slug renders. Server-only by convention.
 *
 * Honesty: Hiline's site is captioned "first website" (ours, since replaced;
 * today's hilinedevelopers.com is another team's). `media`, `still` and `file` pictures are real client work or
 * Marketlube's own products and carry a "Client · what" caption. `photo`
 * pictures are Unsplash placeholders: illustrative only, never captioned
 * as client work. `film` pictures are real AI films from
 * content/ai-videos.ts (captioned with the client the film was made for).
 * `motion` pictures are the Xale product films we made (content/showcase/
 * saas-videos.ts): their posters, opening the whole film with sound.
 * ZAJEL is published (PENDING-FROM-FOUNDER #25, resolved 30 Sep 2026): its
 * customs portal sign-in and its app screens show on both copies. Every
 * look is the same on the review copy and the live site: no project is held
 * back (founder, 1 Oct 2026), so Furnixr's store pictures show on both.
 */
import type { MediaKey } from "@/content/media";
import type { CaseStudySlug } from "@/content/case-studies";
import type { Service } from "@/content/types";

/* ———————————————— Signal palette ———————————————— */

export type Tone = "lime" | "green" | "coral" | "tangerine" | "sun" | "cyan" | "cream" | "indigo";

export const INK = "#0b0d12";

/** `c` = the flat fill, `ink` = the type that sits on it */
export const TONES: Record<Tone, { c: string; ink: string }> = {
  lime: { c: "#c6f432", ink: INK },
  green: { c: "#3cd282", ink: INK },
  coral: { c: "#ff5b4a", ink: INK },
  tangerine: { c: "#ff6b2c", ink: INK },
  sun: { c: "#ffd23f", ink: INK },
  cyan: { c: "#4cc9ff", ink: INK },
  cream: { c: "#f1ece2", ink: INK },
  indigo: { c: "#280cf2", ink: "#ffffff" },
};

/**
 * CSS custom properties that theme a subtree with a tone. `--ac` is also
 * used as text on the dark page, so a dark fill (indigo) swaps to blue-300.
 */
export function toneVars(tone: Tone): Record<string, string> {
  const t = TONES[tone];
  return { "--ac": t.ink === INK ? t.c : "var(--color-blue-300)", "--ac-ink": t.ink };
}

/* ———————————————— Pictures ———————————————— */

export type Pic =
  /** Real work from media.ts (image, or a reel that plays in view) */
  | { kind: "media"; id: MediaKey; client?: string; what: string; position?: string }
  /** A still frame of a real reel (no second video in the same view) */
  | { kind: "still"; id: MediaKey; client?: string; what: string; position?: string }
  /** A real screenshot in /public */
  | { kind: "file"; src: string; alt: string; client: string; what: string; position?: string }
  /** Unsplash placeholder — illustrative only, never captioned as client work */
  | { kind: "photo"; src: string; alt: string; position?: string }
  /**
   * A real AI film (id in content/ai-videos.ts): its poster, and with `play`
   * its muted preview, which plays only in view from md up (shared budget)
   */
  | { kind: "film"; id: string; client?: string; what: string; play?: boolean; position?: string }
  /**
   * One of the Xale product films (id in content/showcase/saas-videos.ts):
   * its poster, and a press opens the whole film with sound in the viewer.
   * Designed motion graphics, never labelled AI-made.
   */
  | { kind: "motion"; id: string; client: string; what: string; position?: string }
  /** Flat colour tile in the service tone with its craft word */
  | { kind: "word" };

export interface Look {
  tone: Tone;
  /** Lowercase craft word for the colour tile (complements the H1 word) */
  word: string;
  wall: [Pic, Pic, Pic, Pic];
  gallery: [Pic, Pic, Pic];
  cover: Pic;
  /** Hero eyebrow after the pillar label; defaults to the pillar's blurb */
  blurb?: string;
  /** Case study to feature first; `null` = none, even if one lists the service */
  caseStudy?: CaseStudySlug | null;
  /** The service this look is for (set by lookFor): the hero wall reads its work feed by it */
  slug?: Service["slug"];
  /** The service's name (set by lookFor), for the wall's caption line */
  name?: string;
}

const WORD: Pic = { kind: "word" };
const md = (id: MediaKey, what: string, client?: string, position?: string): Pic => ({ kind: "media", id, what, client, position });
const still = (id: MediaKey, what: string, client?: string): Pic => ({ kind: "still", id, what, client });
const film = (id: string, what: string, client?: string, position?: string, play = false): Pic => ({
  kind: "film",
  id,
  what,
  client,
  position,
  play,
});
const file = (src: string, alt: string, client: string, what: string, position = "50% 0%"): Pic => ({
  kind: "file",
  src,
  alt,
  client,
  what,
  position,
});
/** A Xale product film's poster that opens the whole film (content/showcase/saas-videos.ts) */
const motion = (id: string, what: string, position = "50% 40%"): Pic => ({ kind: "motion", id, client: "Xale CRM", what, position });

/* Unsplash placeholders (each verified 200, 2026-09-29) */
// Unsplash: Sushmita Nag — placeholder, replace with real photo
const PHOTO_MESSAGE: Pic = {
  kind: "photo",
  src: "https://images.unsplash.com/photo-1645538165779-81d7f49baa6f",
  alt: "A woman reading a message on her phone outdoors",
  position: "50% 35%",
};
// Unsplash: Kelli McClintock — placeholder, replace with real photo
const PHOTO_CHAT: Pic = {
  kind: "photo",
  src: "https://images.unsplash.com/photo-1593733925160-6f78dc0be8b6",
  alt: "Hands holding a phone mid-conversation",
  position: "50% 45%",
};
// Unsplash: Saad Ahmad — placeholder, replace with real photo
const PHOTO_SHOP: Pic = {
  kind: "photo",
  src: "https://images.unsplash.com/photo-1753184863498-72e77c60888b",
  alt: "A small neighbourhood shop stocked with snacks and drinks",
  position: "50% 45%",
};
// Unsplash: airfocus — placeholder, replace with real photo
const PHOTO_WALL: Pic = {
  kind: "photo",
  src: "https://images.unsplash.com/photo-1590402494587-44b71d7772f6",
  alt: "Two people planning a project on a wall of sticky notes",
};
// Unsplash: Amy Hirschi — placeholder, replace with real photo
const PHOTO_NOTES: Pic = {
  kind: "photo",
  src: "https://images.unsplash.com/photo-1551836022-8b2858c9c69b",
  alt: "Two people going through notes and a laptop at a wooden table",
};
// Unsplash: Sanket Mishra — placeholder, replace with real photo
const PHOTO_TEAM: Pic = {
  kind: "photo",
  src: "https://images.unsplash.com/photo-1682962232755-f1d051ddb638",
  alt: "A group of colleagues talking around a table",
  position: "50% 40%",
};
// Unsplash: Valentin Lacoste — placeholder, replace with real photo
const PHOTO_RACK: Pic = {
  kind: "photo",
  src: "https://images.unsplash.com/photo-1785682117346-4b114502e9b8",
  alt: "A technician's hands testing a server rack",
  position: "72% 45%",
};
// Unsplash photo-1572721546624-05bf65ad7679 (photographer unverified) — placeholder, replace with real photo
const PHOTO_CABLES: Pic = {
  kind: "photo",
  src: "https://images.unsplash.com/photo-1572721546624-05bf65ad7679",
  alt: "Orange charging cables against a pale blue wall",
  position: "55% 50%",
};
// Unsplash photo-1522125670776-3c7abb882bc2 (photographer unverified) — placeholder, replace with a real app shot
const PHOTO_APP: Pic = {
  kind: "photo",
  src: "https://images.unsplash.com/photo-1522125670776-3c7abb882bc2",
  alt: "Hands holding a phone with an app open",
};

/* Real screenshots in /public */
// left-top: a tall tile keeps the start of the guide's headline (a centred crop cut its first letters)
const CLARIX_GUIDE = file(
  "/case-studies/clarix/clarix-bca-trivandrum-desktop.webp",
  "Clarix Education guide to the best BCA colleges in Trivandrum",
  "Clarix Education",
  "ranking guide page",
  "0% 0%",
);
const XALE_HOME = file("/case-studies/xale/xale-home-hero-desktop.webp", "Xale CRM homepage on desktop", "Xale CRM", "our study-abroad CRM");
const XALE_MOBILE = file("/case-studies/xale/xale-home-hero-mobile.webp", "Xale CRM homepage on a phone", "Xale CRM", "on a phone");
/** ReelsBuddy (a Marketlube company) runs on a platform we built; client names are blurred in the captures */
const rb = (name: string, alt: string, what: string, position = "0% 0%") =>
  file(`/case-studies/reelsbuddy/${name}.webp`, alt, "ReelsBuddy", what, position);
const RB_REPORTS = rb("reports", "ReelsBuddy sales reports screen with deals and payments by day and by month", "sales reports on the platform we built");
const RB_BOARD = rb("projects-board", "ReelsBuddy projects board with scripting cards by stage", "projects board");
const RB_HIRING = rb("hiring", "ReelsBuddy hiring screen listing applications by role", "hiring tracker");
const RB_LEADS = rb("leads", "ReelsBuddy leads screen on its own platform", "leads");
/**
 * Furnixr's store, which we built (founder-reported). The Healthy Sugar Company's store pictures never
 * show here: they are its WooCommerce store, which is not our build (founder, 7 Oct 2026: we built its
 * first store, on Shopify, and gave inputs on this one)
 */
const FURNIXR_HOME = file("/work/ecommerce/site-furnixr-desktop.webp", "Furnixr furniture store homepage", "Furnixr", "online store");
/** Luxart Builders: the website we designed and built (its case study) */
const LUXART_SITE = file(
  "/case-studies/luxart/luxart-site-home-1440.webp",
  "Luxart Builders website home page on desktop",
  "Luxart Builders",
  "website we designed and built",
  "0% 0%",
);
/** Luxart's live Meta ads (our team reports running them; the Ad Library itself doesn't say who made them) */
const LUXART_ADS = file(
  "/case-studies/luxart/luxart-meta-ad-library-2026-09-30.webp",
  "Meta Ad Library results for Luxart Builders: active video ads started on 28 Sep 2026, two asking Planning to build a home above 3,000 sq. ft.?",
  "Luxart Builders",
  "Meta ads",
  "0% 0%",
);
/** Frames from our Meta ads for VONA School of Design (never the "Guaranteed" internship frame) */
const VONA_AD_ADMISSIONS = file(
  "/case-studies/vona/vona-meta-ad-admissions-open.webp",
  "Presenter at a desk against a blue wall, raising a hand beside the words Admissions open, in a VONA School of Design Meta ad",
  "VONA School of Design",
  "Meta ad",
  "50% 45%",
);
const VONA_AD_GCC = file(
  "/case-studies/vona/vona-meta-ad-gcc-placements.webp",
  "A frame from a VONA School of Design Meta ad: a presenter under the word GCC in large white type",
  "VONA School of Design",
  "Meta ad",
  "50% 20%",
);
/** ZAJEL: the app whose interface we designed (development supported), from its Google Play listing */
const ZAJEL_APP_HOME = file(
  "/case-studies/zajel/zajel-app-home.webp",
  "ZAJEL app home screen: a tracking search, then domestic or international booking from sender to receiver",
  "ZAJEL",
  "app we designed",
  "50% 0%",
);
const ZAJEL_APP_TRACK = file(
  "/case-studies/zajel/zajel-app-track.webp",
  "ZAJEL app shipment details and live tracking on a map, with the receiver's name and the shipment number blurred",
  "ZAJEL",
  "app: live tracking",
  "50% 0%",
);
/** ZAJEL's Dubai Customs portal: its sign-in screen (no client data) */
const ZAJEL_PORTAL = file(
  "/case-studies/zajel/zajel-customs-portal-login.webp",
  "Sign-in screen of ZAJEL's Dubai Customs Portal: username and password fields beside the line One Portal for All Customs Documents",
  "ZAJEL",
  "customs portal sign-in",
  "0% 0%",
);

export const LOOKS: Partial<Record<Service["slug"], Look>> = {
  /* ——— Grow ——— */
  "performance-marketing": {
    tone: "lime",
    word: "ads",
    wall: [
      md("performanceDash", "campaign reporting"),
      WORD,
      // Evergreen: we ran its ads and made this film (founder, 30 Sep 2026). Not Bosq's films here:
      // nobody has said they ran as ads.
      md("evergreenFilmStudio", "3D product film", "Evergreen"),
      PHOTO_MESSAGE,
    ],
    // real ad work only (the strip is captioned as our work): Luxart's live Meta ads and two of our VONA ads
    gallery: [LUXART_ADS, VONA_AD_ADMISSIONS, VONA_AD_GCC],
    cover: md("performanceDash", "campaign reporting"),
    // Drillshore leads (push 24a, SpiderWorks plan 24a-8; decision D53m, SW15): its course enquiries are Meta's own
    // count, read from its Ads Manager export (case-studies.ts DRILLSHORE_ADS), which beats a reported figure.
    // VONA (reported by our team; its written OK, ask 1, still pending) follows in service-meta's PROOF list
    caseStudy: "drillshore-academy",
  },
  "social-media-marketing": {
    tone: "coral",
    word: "feed",
    wall: [
      WORD,
      md("evergreenFeed", "Instagram grid", "Evergreen"),
      md("reelStreet", "streetwear reel"),
      md("socialBigDeals", "Instagram profile", "Big Deals"),
    ],
    gallery: [
      md("socialTailor", "campaign grid", "Tailor on Wheels"),
      md("evergreenProfile", "Instagram profile", "Evergreen"),
      md("socialShine", "Instagram profile", "Shine On Cleaning"),
    ],
    cover: md("evergreenFeed", "Instagram grid", "Evergreen"),
    caseStudy: null,
  },
  seo: {
    tone: "cyan",
    word: "seo",
    wall: [
      CLARIX_GUIDE,
      WORD,
      file("/case-studies/clarix/clarix-bca-kerala-mobile.webp", "Clarix Education Kerala BCA guide on a phone", "Clarix Education", "Kerala guide on a phone"),
      file(
        "/case-studies/xale/xale-best-study-abroad-crm-page-mobile.webp",
        "Xale CRM best study abroad CRM page on a phone",
        "Xale CRM",
        "comparison page on a phone",
      ),
    ],
    gallery: [
      file("/case-studies/xale/xale-hyderabad-location-page.webp", "Xale CRM location page for Hyderabad", "Xale CRM", "location page"),
      file("/case-studies/clarix/clarix-college-profile.webp", "Clarix Education college profile page", "Clarix Education", "college profile page"),
      PHOTO_SHOP,
    ],
    cover: CLARIX_GUIDE,
    caseStudy: "clarix",
  },

  /* ——— Brand ——— */
  branding: {
    tone: "sun",
    word: "identity",
    wall: [
      md("kursiiFleet", "fleet and stationery", "Kursii"),
      WORD,
      md("teaLogoOrange", "logo", "Tea Today"),
      md("motoHoodies", "merch", "Moto Craze"),
    ],
    gallery: [
      md("kursiiBillboard", "billboard", "Kursii"),
      md("motoLogo", "logo", "Moto Craze"),
      md("teaStages", "sketch to final", "Tea Today"),
    ],
    cover: md("kursiiHero", "identity", "Kursii"),
    caseStudy: null,
  },
  "packaging-design": {
    tone: "tangerine",
    word: "packs",
    wall: [
      md("teaBoxes", "takeaway packaging", "Tea Today"),
      md("proteinJar", "tub", "Proteinuts"),
      WORD,
      md("proteinPineapple", "pineapple crunch", "Proteinuts"),
    ],
    gallery: [
      md("proteinChoco", "dark choc range", "Proteinuts"),
      md("teaSnackBag", "snack bag", "Tea Today"),
      md("teaCup", "takeaway cup", "Tea Today"),
    ],
    cover: md("teaBoxes", "takeaway packaging", "Tea Today"),
    caseStudy: null,
  },
  "video-production": {
    tone: "coral",
    word: "film",
    wall: [
      md("proteinReel", "product film", "Proteinuts"),
      still("bosqFilmLime", "3D product film", "Bosq"),
      still("reelSkymarkEdit", "reel", "Skymark"),
      WORD,
    ],
    gallery: [
      still("reelFestival", "festival film"),
      still("reelHills", "travel reel"),
      still("reelSkymarkAustria", "reel", "Skymark"),
    ],
    cover: still("proteinReel", "product film", "Proteinuts"),
    blurb: "Films people remember",
    // Bosq leads (the only story that is all video); production is credited to Marketlube, never ReelsBuddy
    caseStudy: "bosq",
  },
  "ai-video-production": {
    tone: "indigo",
    word: "ai films",
    blurb: "AI films, directed by people",
    // one film plays (the wide tile, md up); the rest are posters of real AI films
    wall: [
      film("every-city-has-its-rhythm", "AI courier film", "ZAJEL", "40% 55%", true),
      film("a-divine-visit", "AI Ganesh Chaturthi film", "Selvi Furniture", "50% 40%"),
      WORD,
      film("maveli-comes-home", "AI Onam film", "Selvi Furniture", "50% 45%"),
    ],
    gallery: [
      // 27 Oct 2026: Tagus Global's brand film (Saudi Arabia) in place of Selvi's third (Selvi has two on the wall)
      film("every-move-begins-with-a-question", "AI moving film", "Tagus Global", "50% 50%"),
      film("escape-to-the-hills", "AI resort film", "Ynad Mount Resort", "50% 62%"),
      film("once-she-stitched", "AI Eid film", "Tailor on Wheels", "50% 55%"),
    ],
    cover: film("every-city-has-its-rhythm", "AI courier film", "ZAJEL", "35% 60%"),
  },
  // The ten Xale product films (founder, 4 Oct 2026: the portfolio). The word tile takes the wide slot,
  // so no 4:5 poster is cropped to a band; every picture opens its whole film with sound
  "saas-explainer-videos": {
    tone: "green",
    word: "saas",
    blurb: "Software, shown working",
    wall: [
      WORD,
      motion("xale-product-tour", "product tour", "50% 30%"),
      motion("xale-call-audit-ai", "AI feature demo"),
      motion("xale-whatsapp-automation", "feature explainer", "50% 55%"),
    ],
    gallery: [
      motion("xale-numbers-you-can-open", "AI feature demo", "50% 52%"),
      motion("xale-three-universities", "feature explainer", "50% 45%"),
      motion("xale-ads-never-the-problem", "hook ad", "50% 38%"),
    ],
    cover: motion("xale-call-audit-ai", "AI feature demo", "50% 45%"),
    caseStudy: "xale",
  },

  /* ——— Build ——— */
  "web-development": {
    tone: "cyan",
    word: "sites",
    wall: [
      md("hilineLaptop", "first website", "Hiline"),
      md("motoWeb", "website", "Moto Craze"),
      WORD,
      md("skymarkMobile", "website on a phone", "Skymark"),
    ],
    // no Kursii website exists (its laptop picture is a brand mockup), so Luxart's site takes the big cell
    gallery: [
      LUXART_SITE,
      md("skymarkLaptop", "study-abroad website", "Skymark"),
      file("/case-studies/clarix/clarix-home-mobile.webp", "Clarix Education homepage on a phone", "Clarix Education", "homepage on a phone"),
    ],
    cover: md("hilineLaptop", "first website", "Hiline"),
    caseStudy: "clarix",
  },
  "ecommerce-development": {
    tone: "green",
    word: "cart",
    wall: [
      FURNIXR_HOME,
      md("proteinTablet", "store on a tablet", "Proteinuts"),
      file("/work/ecommerce/site-furnixr-mobile.webp", "Furnixr online store on a phone", "Furnixr", "store on a phone"),
      WORD,
    ],
    gallery: [
      file(
        "/work/ecommerce/site-furnixr-collection-desktop.webp",
        "Furnixr footstools and pouffes collection page with filters",
        "Furnixr",
        "collection page",
      ),
      file("/work/ecommerce/site-furnixr-product-mobile.webp", "Furnixr chair product page on a phone", "Furnixr", "product page"),
      md("proteinMobile", "mobile store", "Proteinuts"),
    ],
    cover: FURNIXR_HOME,
    caseStudy: null,
  },
  "ui-ux-design": {
    tone: "cream",
    word: "ui/ux",
    wall: [
      md("accoundingsDash", "accounting dashboard", "Branch Accounts CRM"),
      file("/case-studies/xale/xale-feature-grid.webp", "Xale CRM feature grid", "Xale CRM", "feature pages", "50% 20%"),
      PHOTO_WALL,
      WORD,
    ],
    gallery: [
      md("motoWeb", "website", "Moto Craze"),
      file("/case-studies/clarix/clarix-home-mobile.webp", "Clarix Education homepage on a phone", "Clarix Education", "homepage on a phone"),
      PHOTO_NOTES,
    ],
    cover: md("accoundingsDash", "accounting dashboard", "Branch Accounts CRM"),
    caseStudy: "xale",
  },
  "crm-development": {
    tone: "lime",
    word: "crm",
    wall: [XALE_HOME, md("accoundingsDash", "accounting dashboard", "Branch Accounts CRM"), WORD, PHOTO_CHAT],
    gallery: [
      file("/case-studies/reelsbuddy/leads.webp", "ReelsBuddy leads screen on its own platform", "ReelsBuddy", "leads on its own platform", "0% 0%"),
      file("/case-studies/xale/xale-whatsapp-crm-section.webp", "Xale CRM website section on its WhatsApp CRM", "Xale CRM", "WhatsApp CRM page"),
      file("/case-studies/reelsbuddy/projects-board.webp", "ReelsBuddy projects board", "ReelsBuddy", "projects board", "0% 0%"),
    ],
    cover: XALE_HOME,
    caseStudy: "xale",
  },
  // A mobile website never stands in for an app: the real app work is ZAJEL's (UI designed, development supported)
  "app-development": {
    tone: "coral",
    word: "mobile",
    wall: [PHOTO_APP, WORD, ZAJEL_APP_HOME, ZAJEL_APP_TRACK],
    gallery: [PHOTO_NOTES, ZAJEL_APP_HOME, ZAJEL_APP_TRACK],
    cover: ZAJEL_APP_HOME,
    caseStudy: "zajel",
  },
  "custom-software-development": {
    tone: "sun",
    word: "tools",
    wall: [RB_REPORTS, RB_BOARD, WORD, PHOTO_TEAM],
    // ZAJEL's customs portal (published with the founder's approval, PENDING #25) beside the platform we built for ReelsBuddy
    gallery: [ZAJEL_PORTAL, RB_HIRING, RB_LEADS],
    cover: RB_BOARD,
  },
  // Push 25 (IT plan §5.7): the custom ERP page. Its hero is the labelled sample screen (Service.sample), so the
  // wall stands only if the sample ever leaves. Its pictures are the ERP we built for ReelsBuddy, a Marketlube
  // company, whose case study leads the proof: never our accounting software (it stays private) and never the
  // Branch Accounts dashboard (G27c: no new page shows or links it until the founder answers)
  "erp-development": {
    tone: "tangerine",
    word: "erp",
    wall: [RB_BOARD, RB_REPORTS, WORD, PHOTO_NOTES],
    gallery: [RB_BOARD, RB_HIRING, RB_REPORTS],
    cover: RB_REPORTS,
    caseStudy: "reelsbuddy",
  },
  // Release 16 (founder, 4 Oct 2026: "our xale is ai powered ... So make that the proof"): Xale AI's films
  // (they open in full, with sound), ReelsBuddy's ERP board and the campaign-tagged enquiry form we built for
  // DiYES. No client AI build is claimed: every picture is our own product's or a published client page's
  "ai-automation": {
    tone: "coral",
    word: "workflows",
    blurb: "Workflows, with AI where it pays",
    wall: [
      WORD,
      rb("projects-board", "ReelsBuddy production board on the ERP we built: job cards by stage, each with its deadline", "ERP production board"),
      motion("xale-numbers-you-can-open", "Xale AI, asked by voice", "50% 45%"),
      motion("xale-call-audit-ai", "call reports and Xale AI", "50% 45%"),
    ],
    gallery: [
      file(
        "/case-studies/diyes/diyes-popup-form-desktop.webp",
        "DiYES admissions enquiry form with grade buttons, parent name, email and a phone field: each enquiry reaches the school's CRM tagged with its campaign",
        "DiYES International",
        "campaign-tagged enquiry form",
        "50% 40%",
      ),
      motion("xale-whatsapp-automation", "WhatsApp automation", "50% 55%"),
      rb("reports", "ReelsBuddy sales report on the ERP we built: period comparisons, balances and a day-by-day chart", "ERP sales reports"),
    ],
    cover: motion("xale-numbers-you-can-open", "Xale AI, asked by voice", "50% 45%"),
    caseStudy: "xale",
  },
  "it-support": {
    tone: "cream",
    word: "helpdesk",
    blurb: "IT that stays out of the way",
    // calm on purpose: natural photos and one flat block, no screens
    wall: [PHOTO_TEAM, WORD, PHOTO_RACK, { ...PHOTO_CHAT, position: "70% 50%" }],
    gallery: [PHOTO_NOTES, PHOTO_CABLES, PHOTO_MESSAGE],
    cover: PHOTO_RACK,
  },
};

/* ———————————————— Pillar fallbacks (new services) ———————————————— */

const PILLAR_LOOK: Record<Service["pillar"], Omit<Look, "word">> = {
  grow: {
    tone: "lime",
    wall: [md("performanceDash", "campaign reporting"), WORD, md("evergreenFeed", "Instagram grid", "Evergreen"), PHOTO_MESSAGE],
    gallery: [md("proteinMobile", "mobile store", "Proteinuts"), PHOTO_SHOP, md("socialTailor", "campaign grid", "Tailor on Wheels")],
    cover: md("performanceDash", "campaign reporting"),
  },
  brand: {
    tone: "tangerine",
    wall: [md("kursiiHero", "identity", "Kursii"), WORD, md("teaLogoOrange", "logo", "Tea Today"), md("proteinJar", "tub", "Proteinuts")],
    gallery: [md("kursiiBillboard", "billboard", "Kursii"), md("teaBoxes", "takeaway packaging", "Tea Today"), still("proteinReel", "product film", "Proteinuts")],
    cover: md("kursiiHero", "identity", "Kursii"),
  },
  build: {
    tone: "cyan",
    wall: [XALE_HOME, WORD, XALE_MOBILE, PHOTO_TEAM],
    gallery: [md("hilineLaptop", "first website", "Hiline"), md("accoundingsDash", "accounting dashboard", "Branch Accounts CRM"), PHOTO_NOTES],
    cover: XALE_HOME,
  },
};

/** A short lowercase word from the service's own copy */
function fallbackWord(service: Service): string {
  const tag = service.tagline.replace(/[^a-z0-9/ ]/gi, "").trim().toLowerCase();
  if (tag && tag.length <= 8) return tag;
  return service.name.split(/\s+/)[0].toLowerCase();
}

export function lookFor(service: Service): Look {
  const look = LOOKS[service.slug] ?? { ...PILLAR_LOOK[service.pillar], word: fallbackWord(service) };
  return { ...look, slug: service.slug, name: service.name };
}
