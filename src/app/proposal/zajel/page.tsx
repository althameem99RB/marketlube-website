import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { cookies } from "next/headers";
import { COOKIE, downloadLinks, tokenValid } from "./_lib/access";
import { Gate } from "./_components/Gate";
import { Deck } from "./_components/Deck";
import { slides } from "./_components/slides";
import "./deck.css";

/*
 * marketlube.in/proposal/zajel (founder, 6 Nov 2026): the ZAJEL SEO page plan of 3 Nov 2026 as a
 * one-slide-at-a-time deck, with the slides, the full PDF and the Excel file to download.
 * Password gated (src/app/proposal/zajel/_lib/access.ts), noindex here and in the X-Robots-Tag
 * header (next.config.ts), in no sitemap and linked from no page. /proposal redirects here.
 * Rendered per request: the slides exist only in a response to a signed-in visitor.
 */
export const dynamic = "force-dynamic";

// ZAJEL's own typeface (zajel.com sets Manrope), loaded on this route only. Variable (200 to 800 in
// one file): a list of weights makes Turbopack's production build fail on the font's CSS
const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
  variable: "--font-zd",
});

export const metadata: Metadata = {
  title: { absolute: "SEO page plan for ZAJEL | Marketlube" },
  description: "A private proposal from Marketlube.",
  robots: { index: false, follow: false, nocache: true },
};

export default async function ZajelProposalPage() {
  const signedIn = tokenValid((await cookies()).get(COOKIE)?.value);
  return (
    <div className={`${manrope.variable} zd-root`} data-zdeck="">
      {signedIn ? <Deck slides={slides(downloadLinks())} downloads={downloadLinks()} /> : <Gate />}
    </div>
  );
}
