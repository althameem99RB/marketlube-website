/**
 * Dev stage for Tailora's product tour (the pet care proposal), on a route of its own: no page imports two
 * proposals' kits (Next's CSS chunking merges the CSS modules a page imports side by side; see
 * /dev/dental-tour). /dev/proposal-tour?kit=pets… redirects here. 404 in production (the /dev layout, and
 * this page on Vercel production).
 *
 *   /dev/pets-tour                  Tailora's tour, playing in a loop, with a scrubber
 *   /dev/pets-tour?record=1         the recorder's stage (window.__tourSeek, window.__tourDuration; &wide=1)
 *   /dev/pets-tour?view=screens     the twelve interactive sample screens with the page's titles and captions
 *   /dev/pets-tour?view=print       the twelve screens as A4 sheets
 *   /dev/pets-tour?view=hero        the page's hero (the laptop and the phone)
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TailoraScreens } from "@/components/proposals/pets/TailoraScreens";
import { TailoraScreensPrint } from "@/components/proposals/pets/TailoraScreensPrint";
import { TailoraHero } from "@/components/proposals/pets/Hero";
import { TailoraTourStage } from "@/components/proposals/pets/TailoraTourStage";
import { proposal as petsProposal } from "@/content/proposals/pet-care-management-software";

export const metadata: Metadata = {
  title: "Tailora tour stage",
  robots: { index: false, follow: false },
};

export default async function PetsTourStagePage({ searchParams }: { searchParams: Promise<{ record?: string; view?: string; wide?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { record, view, wide } = await searchParams;
  if (view === "screens") {
    return (
      <div className="container-wide pb-24 pt-[calc(var(--nav-h)+48px)]">
        <h1 className="text-h2">Tailora sample screens</h1>
        <div className="mt-8">
          <TailoraScreens screens={petsProposal.screens} productName={petsProposal.productName} />
        </div>
      </div>
    );
  }
  if (view === "print") {
    return (
      <div className="pb-24 pt-[calc(var(--nav-h)+48px)]">
        <TailoraScreensPrint screens={petsProposal.screens} productName={petsProposal.productName} onScreen />
      </div>
    );
  }
  if (view === "hero") {
    return (
      <div className="container-wide pb-24 pt-[calc(var(--nav-h)+48px)]">
        <TailoraHero productName={petsProposal.productName} />
      </div>
    );
  }
  return <TailoraTourStage record={record === "1"} wide={wide === "1"} />;
}
