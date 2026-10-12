/**
 * /case-studies — the index. H1 with the keyword, then two editorial groups:
 * products our team built (Xale CRM, ReelsBuddy) and client
 * work (Clarix Education, DiYES, VONA, Skymark Education, Hiline Developers, Bosq, Luxart Builders, Yesjay, Big Deals Realtors, TasHeel, Willmount, and ZAJEL where it may
 * be linked; an odd count opens with one full-width feature so the 2-up rows
 * close even). ZAJEL is listed where it may be linked
 * (components/case-studies/linkable); CollectionPage JSON-LD lists only the
 * indexable stories. Closes with the brand identity studies band
 * (→ /case-studies/branding). Phones: no note beside the H1; the stories
 * come first and the note follows them, so real work reaches the first
 * screen.
 */
import { CaseList } from "@/components/case-studies/CaseList";
import { BrandStudiesStrip } from "@/components/brand-studies/BrandStudiesStrip";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { caseStudies } from "@/content/case-studies";
import { ZAJEL_LINKABLE, linkableCaseStudies } from "@/components/case-studies/linkable";
import { buildMetadata, collectionPageJsonLd } from "@/lib/seo";

/** SEO-KEYWORDS §1.1, verbatim (52 with " | Marketlube") */
const TITLE = "Case Studies: Work That Ranked and Sold";
const DESCRIPTION =
  "Marketlube case studies: Xale CRM and ReelsBuddy, built by our team, plus client work for Clarix, DiYES International and more, with real screens and sources.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/case-studies" });

/** How to read the proof: beside the H1 from md up, under the stories on phones */
const NOTE =
  "Finished stories are told with the real screens; work in progress is marked as such. Rankings are marked as checked by us, seen on Google or reported by our team, and every number carries its source and date.";

export default function CaseStudiesPage() {
  const house = linkableCaseStudies.filter((c) => c.kind === "Product");
  const clients = linkableCaseStudies.filter((c) => c.kind === "Client");

  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          name: "Marketlube case studies",
          description: DESCRIPTION,
          path: "/case-studies",
          items: caseStudies.filter((c) => !c.noindex).map((c) => ({ name: c.name, path: `/case-studies/${c.slug}` })),
        })}
      />

      <section className="pt-[calc(var(--nav-h)+1.75rem)] md:pt-[calc(var(--nav-h)+2.75rem)]">
        <div className="container-wide">
          <Breadcrumbs items={[{ name: "Case studies", path: "/case-studies" }]} />
          <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h1 className="lg:col-span-8">
              {/* the space between the two blocks never shows; it keeps the H1's text "studies. Work", not "studies.Work" */}
              <span className="block text-display-xl text-fg">Case studies.</span>{" "}
              <span className="mt-4 block max-w-[28ch] text-balance text-h3 font-medium text-fg-2">
                Work that ranked and sold: CRMs, websites and SEO in Kerala and the UAE
              </span>
            </h1>
            {/* phones read this note under the stories (below), so the first card's picture makes the first screen */}
            <p className="max-w-[48ch] text-pretty text-[1.0625rem] leading-relaxed text-fg-2 max-md:hidden lg:col-span-4">
              {NOTE}
            </p>
          </div>
        </div>
      </section>

      <div className="md:pt-[clamp(2.5rem,5vw,4.5rem)]">
        <CaseList
          id="house"
          label="Built by our team"
          title="Products our team built, then grew."
          // the Xale platform release (12 Oct 2026): who makes each product, then our part in it. Xale is a product of a
          // separate company, so no line here calls these products a place where we test ideas
          lead="Xale CRM is made by Xale Private Limited, and ReelsBuddy is a Marketlube company. These stories show our part in each: the CRM, the search work and the operations software."
          color="#3cd282"
          items={house}
        />
        <CaseList
          id="clients"
          label="Client work"
          title="What we've built and grown for clients."
          lead={`Research, design, development, search, ads, social and film as one team: for a college guide, a Cambridge school, a new design school and a study abroad consultancy in Kerala, two home builders in Calicut, a firm of chartered accountants, location films and ads for a Calicut realtor, 3D product films for an office chair brand, marketing and Instagram growth for an online Quran academy${ZAJEL_LINKABLE ? ", story-led Instagram for a Kerala stays brand, and a courier in the UAE." : ", and story-led Instagram for a Kerala stays brand."}`}
          color="#c6f432"
          items={clients}
        />
        {/* phones: the hero's note, after the stories (md up it sits beside the H1) */}
        <div className="container-wide md:hidden">
          <p className="max-w-[48ch] border-t border-line pt-6 text-pretty text-[0.9375rem] leading-relaxed text-fg-3">
            {NOTE}
          </p>
        </div>
      </div>

      {/* Brand identity studies — the six brand books, linking to /case-studies/branding */}
      <BrandStudiesStrip title="Identities and brand books we designed." />

      <CTABand
        eyebrow="Your story next"
        title="Want results you can check like these?"
        lead="Tell us what you're building and where you want to be found. We'll show you the plan, the numbers we'll track and the team."
      />
    </>
  );
}
