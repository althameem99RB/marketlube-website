import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Deck } from "@/components/deck/Deck";
import { downloadLinks } from "./_lib/downloads";
import { slides } from "./_components/slides";
import "@/components/deck/deck.css";
import "./deck.css";

/*
 * marketlube.in/proposal/jaibharath (founder, 18 Nov 2026): the website and SEO proposal for
 * Jai Bharath College of Management and Engineering Technology, Perumbavoor (jaibharathengg.com):
 * a new site at ₹60,000 + GST, a first SEO month at ₹30,000 + GST and Vercel hosting at ₹2,000 a month.
 * Like /proposal/zajel: open to anyone with the link, never indexed (noindex here and in the
 * X-Robots-Tag header for /proposal/:path* in next.config.ts), in no sitemap, linked from no page.
 * Rendered per request, so it stays out of the prerendered pages the SEO lint audits for search.
 */
export const dynamic = "force-dynamic";

// The college's own typeface (jaibharathengg.com sets --font-1: Montserrat), loaded on this route only
const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
  variable: "--font-jb",
});

export const metadata: Metadata = {
  title: { absolute: "Website and SEO proposal for Jai Bharath | Marketlube" },
  description: "A proposal from Marketlube.",
  robots: { index: false, follow: false, nocache: true },
};

export default function JaiBharathProposalPage() {
  const downloads = downloadLinks();
  return (
    <div className={`${montserrat.variable} zd-root jb`} data-zdeck="">
      <Deck
        slides={slides(downloads)}
        downloads={downloads}
        label="Website and SEO proposal for Jai Bharath · Marketlube · 18 November 2026"
        brand={
          <>
            <span>Jai Bharath</span>
            <span aria-hidden>×</span>
            <span className="jb-ml">
              marketlube<span className="jb-ml-dot">.</span>
            </span>
          </>
        }
      />
    </div>
  );
}
