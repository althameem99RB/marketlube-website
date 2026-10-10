/**
 * Dev stage for SafarDesk's product tour (the school transport proposal).
 * 404 in production (the /dev layout, and this page on Vercel production).
 *
 *   /dev/proposal-tour             the tour, playing in a loop, with a scrubber
 *   /dev/proposal-tour?record=1    the bare 1280 x 720 stage at the top-left, frozen
 *                                  at t = 0: a recorder steps it with
 *                                  `await window.__tourSeek(ms)` up to
 *                                  `window.__tourDuration` (wait for
 *                                  `window.__tourReady` first: fonts loaded)
 *   /dev/proposal-tour?view=screens  the interactive sample screens on the dark page
 *   /dev/proposal-tour?view=print    the nine screens as the A4 print sheets show them
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TourStage } from "@/components/proposals/transport/TourStage";
import { TransportScreens, TransportScreensPrint } from "@/components/proposals/transport";

export const metadata: Metadata = {
  title: "Proposal tour stage",
  robots: { index: false, follow: false },
};

export default async function ProposalTourStage({ searchParams }: { searchParams: Promise<{ record?: string; view?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { record, view } = await searchParams;

  if (view === "screens") {
    return (
      <div className="container-wide pb-24 pt-[calc(var(--nav-h)+48px)]">
        <h1 className="text-h2">SafarDesk sample screens</h1>
        <div className="mt-8">
          <TransportScreens />
        </div>
      </div>
    );
  }
  if (view === "print") {
    return (
      <div className="pb-24 pt-[calc(var(--nav-h)+48px)]">
        <TransportScreensPrint onScreen />
      </div>
    );
  }
  return <TourStage record={record === "1"} />;
}
