/**
 * Live type specimens for brand studies — ONLY families the books name that
 * next/font/google serves (Lora for Damascas). preload: false keeps them off
 * every other page's critical path; they load when a specimen renders.
 */
import { Lora } from "next/font/google";

export const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

export const LIVE_FONTS = { lora } as const;
