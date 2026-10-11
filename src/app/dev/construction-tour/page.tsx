/**
 * Dev stage for Lintora's product tour (the construction ERP proposal; 16 scenes, 75.36 s), on a route of its
 * own: no page imports two proposals' kits (Next's CSS chunking merges the CSS modules a page imports side by
 * side; see /dev/dental-tour). /dev/proposal-tour?kit=construction… redirects here. 404 in production (the
 * /dev layout, and this page on Vercel production).
 *
 *   /dev/construction-tour                Lintora's tour, playing in a loop, with a scrubber
 *   /dev/construction-tour?record=1       the recorder's stage (window.__tourSeek, window.__tourDuration,
 *                                         window.__tourReady; &wide=1: the camera held wide, no screen name and
 *                                         no caption, for the poster at window.__tourPoster; &captions=0: no
 *                                         burned-in captions)
 *   /dev/construction-tour?view=screens   the sixteen interactive sample screens with the page's titles and captions
 *   /dev/construction-tour?view=print     the sixteen screens as A4 sheets
 *   /dev/construction-tour?view=hero      the page's hero (the laptop and the phone)
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConstructionScreens } from "@/components/proposals/construction/ConstructionScreens";
import { ConstructionScreensPrint } from "@/components/proposals/construction/ConstructionScreensPrint";
import { ConstructionHero } from "@/components/proposals/construction/Hero";
import { ConstructionTourStage } from "@/components/proposals/construction/ConstructionTourStage";
import { proposal as constructionProposal } from "@/content/proposals/construction-erp-software";

export const metadata: Metadata = {
  title: "Lintora tour stage",
  robots: { index: false, follow: false },
};

export default async function ConstructionTourStagePage({ searchParams }: { searchParams: Promise<{ record?: string; view?: string; wide?: string; captions?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { record, view, wide, captions } = await searchParams;
  if (view === "print") {
    return (
      <div className="pb-24 pt-[calc(var(--nav-h)+48px)]">
        <ConstructionScreensPrint screens={constructionProposal.screens} productName={constructionProposal.productName} onScreen />
      </div>
    );
  }
  if (view === "hero") {
    return (
      <div className="container-wide pb-24 pt-[calc(var(--nav-h)+48px)]">
        <ConstructionHero productName={constructionProposal.productName} />
      </div>
    );
  }
  if (view === "screens") {
    return (
      <div className="container-wide pb-24 pt-[calc(var(--nav-h)+48px)]">
        <h1 className="text-h2">{constructionProposal.productName} sample screens</h1>
        <div className="mt-8">
          <ConstructionScreens screens={constructionProposal.screens} productName={constructionProposal.productName} />
        </div>
      </div>
    );
  }
  // no view (or view=tour): the tour; &captions=0 drops the burned-in captions
  return <ConstructionTourStage record={record === "1"} wide={wide === "1"} captions={captions !== "0"} />;
}
