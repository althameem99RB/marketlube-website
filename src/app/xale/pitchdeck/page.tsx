/**
 * /xale/pitchdeck: the private Xale investor deck (trial 11 Oct 2026; live on marketlube.in 6 Nov 2026, redesigned
 * in the look of Xale's own Instagram, one slide at a time). Behind a password (gate.ts), never indexed (noindex here
 * and the /xale X-Robots-Tag header in next.config.ts), never in a sitemap, never linked from the site, and without the
 * site's header and footer (the deck engine hides them). Rendered on each request, so the build writes no HTML for it.
 * The slides and their sources: _components/slides.tsx.
 */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Poppins } from "next/font/google";
import { cookies } from "next/headers";
import { Deck } from "@/components/deck/Deck";
import { unlock } from "./actions";
import { COOKIE, tokenOf } from "./gate";
import { XaleLogo } from "./_components/Logo";
import { slides } from "./_components/slides";
import "@/components/deck/deck.css";
import "./xale-deck.css";

export const dynamic = "force-dynamic";

// Xale's posts set Poppins at 800 with italic accent words; loaded on this route only
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
  adjustFontFallback: true,
  variable: "--font-xd",
});

export const metadata: Metadata = {
  title: { absolute: "Xale: investor deck (private)" },
  description: "Private.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

/** The deck's full-screen root: its font, its colours, and the marker that hides the site's header and footer */
function Root({ children }: { children: ReactNode }) {
  return (
    <div className={`${poppins.variable} zd-root xd`} data-zdeck="">
      {children}
    </div>
  );
}

function Gate({ wrong }: { wrong: boolean }) {
  return (
    <Root>
      <div className="xd-gate" data-lenis-prevent="">
        <XaleLogo />
        <form action={unlock}>
          <h1>
            Xale: investor <span className="xd-hl-box">deck.</span>
          </h1>
          <p>This page is private. Enter the password you were given.</p>
          <label className="sr-only" htmlFor="password">
            Password
          </label>
          <div className="xd-gate-row">
            <input id="password" name="password" type="password" autoComplete="current-password" required placeholder="Password" autoFocus />
            <button type="submit">Open the deck</button>
          </div>
          {wrong && (
            <p className="xd-gate-wrong" role="alert">
              That password is not right. Try again.
            </p>
          )}
        </form>
        <p className="xd-gate-foot">xale.in · confidential</p>
      </div>
    </Root>
  );
}

export default async function XalePitchDeck({ searchParams }: { searchParams: Promise<{ wrong?: string }> }) {
  const ok = (await cookies()).get(COOKIE)?.value === tokenOf();
  if (!ok) return <Gate wrong={(await searchParams).wrong === "1"} />;
  return (
    <Root>
      <Deck slides={slides()} brand={<XaleLogo />} label="Xale · investor deck · confidential" />
    </Root>
  );
}
