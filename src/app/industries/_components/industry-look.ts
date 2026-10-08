/**
 * How each industry looks across the site (home grid, /industries hub,
 * /industries/[slug] cover + targets band): one flat signal colour with
 * its type colour, one picture, and whether its tile shows the colour or
 * the picture.
 *
 * Pictures are real Marketlube work (media.ts) wherever the vertical has
 * it. Where it doesn't, a natural Unsplash photo stands in — those are
 * placeholders only: never captioned as client work or results, and
 * flagged `stock` so captions can say "Illustrative photo".
 */
import { media, cldSrc, type MediaKey } from "@/content/media";
import type { IndustrySlug } from "@/content/types";

export const INK = "#0b0d12";

export interface IndustryPicture {
  src: string;
  alt: string;
  /** true = Unsplash placeholder (illustrative), false = real Marketlube work */
  stock: boolean;
  /** Real work only: the client/project the picture comes from */
  from?: string;
  /** object-position for the crop */
  focus?: string;
  /**
   * Mostly light picture (white paper, pale walls): white type laid over it
   * needs a stronger scrim than the default bottom fade (IndustryCard)
   */
  light?: boolean;
}

export interface IndustryLook {
  /** Flat signal colour */
  bg: string;
  /** Type colour on `bg` (AA) */
  fg: string;
  /** What the grid tile shows */
  tile: "colour" | "picture";
  picture: IndustryPicture;
}

const real = (key: MediaKey, from: string, focus?: string): IndustryPicture => ({
  src: cldSrc(media[key]),
  alt: media[key].alt,
  stock: false,
  from,
  focus,
});

/** A real screenshot in /public (sharper than the 660 px portfolio exports in a 5-column tile or the hero) */
const shot = (src: string, alt: string, from: string, focus?: string, light = false): IndustryPicture => ({
  src,
  alt,
  stock: false,
  from,
  focus,
  light,
});

const stock = (id: string, alt: string, focus?: string): IndustryPicture => ({
  src: `https://images.unsplash.com/photo-${id}`,
  alt,
  stock: true,
  focus,
});

const LOOKS: Record<IndustrySlug, IndustryLook> = {
  "real-estate": {
    bg: "#280cf2",
    fg: "#ffffff",
    tile: "picture",
    // Unsplash: Karen Dalton — placeholder, replace with real photo
    picture: stock("1607414851776-f2fcc379fb48", "The Dubai skyline across the water at sunset", "50% 60%"),
  },
  healthcare: {
    bg: "#4cc9ff",
    fg: INK,
    tile: "colour",
    // Unsplash: Vitaly Gariev — placeholder, replace with real photo
    picture: stock("1758691462878-6edc3d3da1be", "A doctor talking with a patient across a clinic desk", "50% 40%"),
  },
  education: {
    bg: "#c6f432",
    fg: INK,
    tile: "picture",
    picture: real("skymarkLaptop", "Skymark Education", "62% 50%"),
  },
  "restaurants-cafes": {
    bg: "#ff6b2c",
    fg: INK,
    tile: "picture",
    picture: real("teaTakeaway", "Tea Today", "50% 40%"),
  },
  "hotels-tourism": {
    bg: "#3cd282",
    fg: INK,
    tile: "picture",
    // Unsplash: Nature Photographer — placeholder, replace with real photo
    picture: stock("1602216056096-3b40cc0c9944", "A houseboat on the Kerala backwaters between coconut palms", "50% 55%"),
  },
  "retail-ecommerce": {
    bg: "#ffffff",
    fg: INK,
    tile: "picture",
    picture: real("kursiiDining", "Kursii", "50% 35%"),
  },
  jewellery: {
    bg: "#ffd23f",
    fg: INK,
    tile: "colour",
    // Unsplash: Shruti Singh — placeholder, replace with real photo
    picture: stock("1640183298005-3a4497cc6a37", "A gold necklace and earring set in a jewellery display case", "50% 35%"),
  },
  "construction-interiors": {
    bg: "#f1ece2",
    fg: INK,
    tile: "picture",
    // Luxart's website (the case study that proves this industry): a project page's bedroom, 1440 px,
    // where Evergreen's brochure spreads (660 px) went soft in the 5-column tile and the hero.
    // Pale walls and bedding → flagged light for the scrim
    picture: shot(
      "/case-studies/luxart/luxart-site-project-1440.webp",
      "A bedroom with a timber-beamed ceiling and wooden doors on a project page of the Luxart Builders website",
      "Luxart Builders",
      "50% 78%",
      true,
    ),
  },
  automotive: {
    bg: "#ffd23f",
    fg: INK,
    tile: "picture",
    // the website we built (1280 px) rather than the 660 px merch shot, which went soft at 5 columns
    picture: real("motoWeb", "Moto Craze", "50% 50%"),
  },
  "fashion-textiles": {
    bg: "#ff5b4a",
    fg: INK,
    tile: "colour",
    // Unsplash: Ranmali Kirinde — placeholder, replace with real photo
    picture: stock("1761549924624-6a00e5dfabb7", "Mannequins in silk saris in a textile showroom window", "40% 40%"),
  },
  "fmcg-food-brands": {
    bg: "#c6f432",
    fg: INK,
    tile: "picture",
    picture: real("proteinBillboard", "Proteinuts", "50% 45%"),
  },
  "beauty-wellness": {
    bg: "#f1ece2",
    fg: INK,
    tile: "colour",
    // Tejori's Instagram post (7 Oct 2026), the vertical's first real work, in place of the Unsplash
    // Ayurveda photo (Charanjeet Dhiman, 1775133263714-848c8fe09e73). The crop keeps its headline, its
    // icon and the hair parting; the tile stays a colour block, so the hub mosaic is unchanged
    picture: real("tejoriScalpStandard", "Tejori", "50% 12%"),
  },
};

const FALLBACK: IndustryLook = {
  bg: "#f1ece2",
  fg: INK,
  tile: "colour",
  // Unsplash: Karen Dalton — placeholder, replace with real photo
  picture: stock("1607414851776-f2fcc379fb48", "The Dubai skyline across the water at sunset"),
};

export function industryLook(slug: IndustrySlug): IndustryLook {
  return LOOKS[slug] ?? FALLBACK;
}

/** Honest caption for a picture: the real client, or "Illustrative photo" */
export function pictureCaption(p: IndustryPicture): string {
  return p.stock ? "Illustrative photo" : `Our work: ${p.from}`;
}
