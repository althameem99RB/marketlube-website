/**
 * /careers — jobs at Marketlube's Calicut head office (seo-architecture.md
 * §5.3). v3 "natural, not AI": hero ("Build the new age with us.") with
 * the open roles (or the crafts we take open applications for) on a flat
 * sun block, then a wall of natural photos (placeholders), a lime block
 * and real Marketlube work → life at Marketlube (perks, values as
 * fallback) → meet the team (Onam 2026: the reel and two photos) → open
 * roles (or the open-application index) → a flat coral apply band.
 * SEO-KEYWORDS §1.1: /careers lists no openings unless they are real. The
 * founder has confirmed none (29 Sep 2026), so `openings` is empty and
 * nothing on the page may say or imply a role is open: the copy switches
 * on `roles`. No JobPosting schema until a real role exists — add it (with
 * validThrough) per role. Schema: WebPage about the Organization, part of
 * the /#website node, + BreadcrumbList via crumbs.
 */
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { openings, perks, values } from "@/content/company";
import { ORG_ID, SITE_URL, WEBSITE_ID, buildMetadata } from "@/lib/seo";
import { HiringCard } from "./_components/HiringCard";
import { LifeWall } from "./_components/LifeWall";
import { Culture } from "./_components/Culture";
import { Openings, applyHref } from "./_components/Openings";
import { MeetTheTeam } from "@/components/sections/MeetTheTeam";
import { ApplyBand } from "./_components/ApplyBand";

// Already carries the brand, so skip the " | Marketlube" suffix
const TITLE = "Careers at Marketlube: Jobs in Calicut";
const ROLES = openings.length;
// With no real openings the description must not promise any (A1c)
const DESCRIPTION =
  ROLES > 0
    ? "Marketing, design and tech jobs in Calicut. Join Marketlube's strategists, designers, film-makers and engineers growing brands across Kerala, India and the GCC."
    : "Careers at Marketlube in Calicut. No roles are listed today; strategists, designers, film-makers, engineers and media buyers can send their work any time.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  path: "/careers",
});

function careersJsonLd() {
  const url = `${SITE_URL}/careers`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
  };
}

export default function CareersPage() {
  const roles = ROLES;

  return (
    <>
      <JsonLd data={careersJsonLd()} />

      {/* 1 — Hero + open roles, then the life wall */}
      <PageHero
        crumbs={[
          { name: "About", path: "/about" },
          { name: "Careers", path: "/careers" },
        ]}
        eyebrow="Careers · HiLITE Business Park, Calicut"
        title={["Build the", "new age", "with us."]}
        kicker={
          roles > 0
            ? "Careers at Marketlube: marketing, design and tech jobs in Calicut"
            : "Careers at Marketlube: marketing, design and tech work in Calicut"
        }
        summary={
          <p>
            Marketlube is a growth partner for brands across Kerala, India and the GCC: strategists, designers,
            film-makers, engineers and media buyers in one team at HiLITE Business Park, Calicut (Kozhikode).{" "}
            {roles > 0 ? (
              <>
                If you care about craft and numbers in equal measure,{" "}
                <span className="text-fg">there&apos;s a seat for you.</span>
              </>
            ) : (
              <>
                No roles are listed today, but if you care about craft and numbers in equal measure,{" "}
                <span className="text-fg">send us your work.</span>
              </>
            )}
          </p>
        }
        actions={
          <>
            <Button href="#openings" size="lg" arrow>
              {roles > 0 ? `See ${roles} open ${roles === 1 ? "role" : "roles"}` : "How to apply"}
            </Button>
            <Button href={applyHref("Open application")} variant="glass" size="lg">
              Email your work
            </Button>
          </>
        }
        aside={<HiringCard roles={openings.map(({ slug, title, team }) => ({ slug, title, team }))} />}
      >
        <LifeWall />
      </PageHero>

      {/* 2 — Life at Marketlube */}
      <Culture perks={perks} values={values} />

      {/* 2b — Meet the team: Onam 2026 (a reel and two photos); its link goes to the openings below */}
      <MeetTheTeam link={{ href: "#openings", label: "How to apply" }} />

      {/* 3 — Open roles (or the open-application index) */}
      <Openings openings={openings} />

      {/* 4 — Apply */}
      <ApplyBand />
    </>
  );
}
