/**
 * Dev stage for Odanta's product tour (the dental clinic software proposal), on a route of its own: no page
 * imports both proposals' kits. Next's CSS chunking merges the CSS modules a page imports side by side, so
 * one stage importing SafarDesk's kit and Odanta's put both kits' CSS (and Outfit's @font-face) into one
 * chunk that both proposal pages loaded (found on a LIVE build, 11 Oct 2026). /dev/proposal-tour?kit=dental…
 * redirects here, so the recorder's old address keeps working. 404 in production (the /dev layout, and
 * this page on Vercel production).
 *
 *   /dev/dental-tour                  Odanta's tour, playing in a loop, with a scrubber
 *   /dev/dental-tour?record=1         the recorder's stage (&wide=1: the camera reset to wide and no
 *                                     scene label, for the poster)
 *   /dev/dental-tour?view=screens     the ten interactive sample screens, with the page's own titles,
 *                                     captions, "Add-on" chips and proof line
 *   /dev/dental-tour?view=print       the ten screens and the extra sheets as A4 sheets
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DentalScreens, DentalScreensPrint } from "@/components/proposals/dental";
import { DentalTourStage } from "@/components/proposals/dental/DentalTourStage";
import { proposal as dentalProposal } from "@/content/proposals/dental-clinic-management-software";

export const metadata: Metadata = {
  title: "Odanta tour stage",
  robots: { index: false, follow: false },
};

export default async function DentalTourStagePage({ searchParams }: { searchParams: Promise<{ record?: string; view?: string; wide?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { record, view, wide } = await searchParams;
  if (view === "screens") {
    return (
      <div className="container-wide pb-24 pt-[calc(var(--nav-h)+48px)]">
        <h1 className="text-h2">Odanta sample screens</h1>
        <div className="mt-8">
          <DentalScreens screens={dentalProposal.screens} productName={dentalProposal.productName} />
        </div>
      </div>
    );
  }
  if (view === "print") {
    return (
      <div className="pb-24 pt-[calc(var(--nav-h)+48px)]">
        <DentalScreensPrint screens={dentalProposal.screens} productName={dentalProposal.productName} onScreen />
      </div>
    );
  }
  return <DentalTourStage record={record === "1"} wide={wide === "1"} />;
}
