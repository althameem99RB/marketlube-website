/**
 * Live type specimens for brand studies: ONLY families the books name that
 * next/font/google serves (Lora for Damascas, Raleway for Clarix Education).
 * preload: false keeps them off every other page's critical path; a family's
 * file loads only where a specimen renders it.
 */
import { Lora, Raleway } from "next/font/google";

export const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

export const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false,
});

/** each live family: its next/font instance and the style of its sample line */
export const LIVE_FONTS = {
  lora: { font: lora, sample: "italic" },
  raleway: { font: raleway, sample: "" },
} as const;
