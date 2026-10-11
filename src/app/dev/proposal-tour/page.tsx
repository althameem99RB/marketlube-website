/**
 * Dev stage for the proposals' product tours: SafarDesk's (the school
 * transport proposal) and Odanta's (the dental clinic software proposal,
 * ?kit=dental). 404 in production (the /dev layout, and this page on Vercel
 * production).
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
 *   ?kit=dental                    Odanta's tour, the same way: the preview;
 *   ?kit=dental&record=1           the recorder's stage (&wide=1: the camera reset to
 *                                  wide and no scene label, for the poster);
 *   ?kit=dental&view=screens       Odanta's ten interactive sample screens, with the page's
 *                                  own titles, captions, "Add-on" chips and proof line;
 *   ?kit=dental&view=print         the ten screens and the extra sheets as A4 sheets.
 *
 *   ?kit=pets                      Tailora's tour (the pet care proposal, 11 Oct 2026), the same way: the preview;
 *   ?kit=pets&record=1             the recorder's stage (window.__tourSeek, window.__tourDuration);
 *   ?kit=pets&view=screens         Tailora's twelve interactive sample screens with the page's titles and captions;
 *   ?kit=pets&view=print           the twelve screens as A4 sheets;
 *   ?kit=pets&view=hero            the page's hero (the laptop and the phone).
 *
 *   ?kit=construction              Lintora's tour (the construction ERP proposal, 11 Oct 2026; 16 scenes, 75.36 s),
 *                                  the same way: the preview;
 *   ?kit=construction&record=1     the recorder's stage (window.__tourSeek, window.__tourDuration, window.__tourReady;
 *                                  &wide=1: the camera held wide, no screen name and no caption, for the poster at
 *                                  window.__tourPoster; &captions=0: no burned-in captions);
 *   ?kit=construction&view=screens Lintora's sixteen interactive sample screens with the page's titles and captions;
 *   ?kit=construction&view=print   the sixteen screens as A4 sheets;
 *   ?kit=construction&view=hero    the page's hero (the laptop and the phone).
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TourStage } from "@/components/proposals/transport/TourStage";
import { TransportScreens, TransportScreensPrint } from "@/components/proposals/transport";
import { DentalScreens, DentalScreensPrint } from "@/components/proposals/dental";
import { DentalTourStage } from "@/components/proposals/dental/DentalTourStage";
import { proposal as dentalProposal } from "@/content/proposals/dental-clinic-management-software";
import { TailoraScreens } from "@/components/proposals/pets/TailoraScreens";
import { TailoraScreensPrint } from "@/components/proposals/pets/TailoraScreensPrint";
import { TailoraHero } from "@/components/proposals/pets/Hero";
import { TailoraTourStage } from "@/components/proposals/pets/TailoraTourStage";
import { proposal as petsProposal } from "@/content/proposals/pet-care-management-software";
import { ConstructionScreens } from "@/components/proposals/construction/ConstructionScreens";
import { ConstructionScreensPrint } from "@/components/proposals/construction/ConstructionScreensPrint";
import { ConstructionHero } from "@/components/proposals/construction/Hero";
import { ConstructionTourStage } from "@/components/proposals/construction/ConstructionTourStage";
import { proposal as constructionProposal } from "@/content/proposals/construction-erp-software";

export const metadata: Metadata = {
  title: "Proposal tour stage",
  robots: { index: false, follow: false },
};

export default async function ProposalTourStage({ searchParams }: { searchParams: Promise<{ record?: string; view?: string; kit?: string; wide?: string }> }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  const { record, view, kit, wide } = await searchParams;

  if (kit === "pets") {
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

  if (kit === "construction") {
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
    const { captions } = (await searchParams) as { captions?: string };
    return <ConstructionTourStage record={record === "1"} wide={wide === "1"} captions={captions !== "0"} />;
  }

  if (kit === "dental") {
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
