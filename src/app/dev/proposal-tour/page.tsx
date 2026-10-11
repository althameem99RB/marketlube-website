/**
 * Dev stage for the proposals' product tours: SafarDesk's (the school
 * transport proposal); Odanta's (the dental clinic software proposal) has its
 * own route, /dev/dental-tour, and ?kit=dental here redirects there with the
 * other parameters, so a recorder's old address keeps working. One page never
 * imports both kits: Next's CSS chunking merges the CSS modules a page imports
 * side by side, and a stage holding both kits put both kits' CSS into a chunk
 * both proposal pages loaded (found on a LIVE build, 11 Oct 2026). 404 in
 * production (the /dev layout, and this page on Vercel production).
 *
 *   /dev/proposal-tour             SafarDesk's tour, playing in a loop, with a scrubber
 *   /dev/proposal-tour?record=1    the bare 1280 x 720 stage at the top-left, frozen
 *                                  at t = 0: a recorder steps it with
 *                                  `await window.__tourSeek(ms)` up to
 *                                  `window.__tourDuration` (wait for
 *                                  `window.__tourReady` first: fonts loaded)
 *   /dev/proposal-tour?view=screens  the interactive sample screens on the dark page
 *   /dev/proposal-tour?view=print    the nine screens as the A4 print sheets show them
 *
 *   ?kit=dental (with record, view, wide)        → /dev/dental-tour (see that page)
 *   ?kit=pets (Tailora, the pet care proposal)   → /dev/pets-tour
 *   ?kit=construction (Lintora, the construction ERP proposal; also &captions=0) → /dev/construction-tour
 */
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { TourStage } from "@/components/proposals/transport/TourStage";
import { TransportScreens, TransportScreensPrint } from "@/components/proposals/transport";

export const metadata: Metadata = {
  title: "Proposal tour stage",
  robots: { index: false, follow: false },
};

const KIT_ROUTES: Record<string, string> = { dental: "/dev/dental-tour", pets: "/dev/pets-tour", construction: "/dev/construction-tour" };

export default async function ProposalTourStage({ searchParams }: { searchParams: Promise<{ record?: string; view?: string; kit?: string; wide?: string; captions?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { record, view, kit, wide, captions } = await searchParams;

  if (kit && KIT_ROUTES[kit]) {
    const q = new URLSearchParams();
    if (record) q.set("record", record);
    if (view) q.set("view", view);
    if (wide) q.set("wide", wide);
    if (captions) q.set("captions", captions);
    const qs = q.toString();
    redirect(`${KIT_ROUTES[kit]}${qs ? `?${qs}` : ""}`);
  }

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
