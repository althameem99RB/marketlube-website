import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Deck } from "@/components/deck/Deck";
import { downloadLinks } from "./_lib/downloads";
import { slides } from "./_components/slides";
import "@/components/deck/deck.css";
import "./deck.css";

/*
 * marketlube.in/proposal/zajel (founder, 6 Nov 2026): the ZAJEL SEO page plan of 3 Nov 2026 as a
 * one-slide-at-a-time deck, with the slides, the full PDF and the Excel file to download.
 * Open to anyone with the link (the founder removed the password the same night), but never
 * indexed: noindex here and in the X-Robots-Tag header (next.config.ts), in no sitemap, linked from
 * no page. /proposal redirects here. Rendered per request, so it stays out of the prerendered pages
 * the SEO lint audits for search.
 */
export const dynamic = "force-dynamic";

// ZAJEL's own typeface (zajel.com sets Manrope), loaded on this route only; variable, 200 to 800 in one file
const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
  variable: "--font-zd",
});

export const metadata: Metadata = {
  title: { absolute: "SEO page plan for ZAJEL | Marketlube" },
  description: "A proposal from Marketlube.",
  robots: { index: false, follow: false, nocache: true },
};

export default function ZajelProposalPage() {
  const downloads = downloadLinks();
  return (
    <div className={`${manrope.variable} zd-root zj`} data-zdeck="">
      <Deck
        slides={slides(downloads)}
        downloads={downloads}
        label="SEO page plan for ZAJEL · Marketlube · 3 November 2026"
        brand={
          <>
            <span>ZAJEL</span>
            <span aria-hidden>×</span>
            <span className="zd-ml">
              marketlube<span className="zd-ml-dot">.</span>
            </span>
          </>
        }
      />
    </div>
  );
}
