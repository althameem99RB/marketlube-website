/**
 * Web app manifest — name, theme colour and the app icons: the LogoMark
 * (gradient full stop on the near-black tile) as SVG + 192/512 PNGs and a
 * full-bleed maskable 512. Regenerate with scripts/gen-brand-icons.mjs.
 */
import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} · Digital Marketing Agency`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#04060e",
    theme_color: "#04060e",
    lang: "en-IN",
    categories: ["business", "marketing"],
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
