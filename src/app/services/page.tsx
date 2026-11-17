/**
 * /services — the hub (art direction v3: natural, not AI). Poster
 * "Services." hero with a plain pillar index, then Grow · Brand · Build —
 * each opened by a flat colour block with the pillar word, followed by an
 * editorial index of its services (real work, name, one-liner, what's
 * included) — the three engagement models as colour blocks and the CTA.
 * Phones: a 3-tile strip (grow word tile + real brand and build work) sits
 * under the hero buttons (mobile plan §5.5); md and up are unchanged.
 * CollectionPage + ItemList(Service) JSON-LD; BreadcrumbList via PageHero.
 * Only service pages that pass their gate are listed, on the page and in both
 * ItemLists (SpiderWorks plan 24b-2, D53k; SEO-PRACTICES §5.2): all 17 today.
 */
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";
import { HeroMoreLinks } from "@/components/sections/HeroMoreLinks";
import { SocialIcon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/seo/JsonLd";
import { PillarSection } from "@/app/services/_components/PillarSection";
import { EngageStrip } from "@/app/services/_components/EngageStrip";
import { PillarIndex, PillarJump } from "@/app/services/_components/PillarIndex";
import { PILLAR_BLOCK } from "@/app/services/_components/PillarSection";
import { HeroStrip, type StripTile } from "@/app/services/_components/HeroStrip";
import { serviceSlides } from "@/lib/work-slides";
import { INK } from "@/app/services/_components/looks";
import { services } from "@/content/services";
import { pillars, site, type PillarKey } from "@/content/site";
import { buildMetadata, collectionPageJsonLd, ORG_ID, SITE_URL } from "@/lib/seo";
import { serviceIndexable } from "@/lib/gates";
import { whatsappHref } from "@/lib/whatsapp";
import Link from "@/components/ui/IntentLink";
import { proposalHubIndexable } from "@/content/proposals";

const TITLE = "Marketing Services for India & Gulf Brands";
// release 16: AI films and AI automation named (16 services); 157 characters
const DESCRIPTION =
  "Ads, social, SEO, branding, packaging, video, AI films, websites, CRMs, software and AI automation for India & Gulf brands, from one Calicut team since 2022.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/services" });

/**
 * The phone strip's two pictures: the newest brand work and the newest website (each feed's fresh
 * head rotates daily), never one client twice; the old picks stand in only if a feed is empty
 */
function hubWork(): StripTile[] {
  const brand = serviceSlides("branding", { salt: "hub-strip:brand", head: 1, max: 3, perClient: 1 });
  const build = serviceSlides("web-development", { salt: "hub-strip:build", head: 1, max: 3, perClient: 1 });
  const a = brand[0];
  const b = build.find((x) => x.client !== a?.client) ?? build[0];
  return [
    a ? { kind: "slide", src: a.src, alt: a.alt, focus: a.focus } : { kind: "media", id: "kursiiStorefront" },
    b ? { kind: "slide", src: b.src, alt: b.alt, focus: b.focus } : { kind: "media", id: "hilineLaptop" },
  ];
}

export default function ServicesPage() {
  // only service pages that may be indexed (24b-2): a held-out page is never listed here or in the ItemLists
  const listed = services.filter(serviceIndexable);
  const groups = (Object.keys(pillars) as PillarKey[])
    .map((key) => ({ key, items: services.filter((s) => s.pillar === key && serviceIndexable(s)) }))
    .filter((g) => g.items.length);

  const base = collectionPageJsonLd({
    name: TITLE,
    description: DESCRIPTION,
    path: "/services",
    items: listed.map((s) => ({ name: s.name, path: `/services/${s.slug}` })),
  });
  // ItemList of typed Services (seo-architecture §5.3)
  const collection = {
    ...base,
    mainEntity: {
      ...base.mainEntity,
      itemListElement: listed.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Service",
          "@id": `${SITE_URL}/services/${s.slug}#service`,
          name: s.name,
          description: s.short,
          url: `${SITE_URL}/services/${s.slug}`,
          provider: { "@id": ORG_ID },
        },
      })),
    },
  };

  return (
    <>
      <JsonLd data={collection} />

      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Grow · Brand · Build"
        title={["Services."]}
        kicker="Marketing, branding & technology services for India & Gulf brands"
        size="poster"
        // the phone strip (children) is phones/small tablets only: md+ keeps the pillar index hero
        className="md:[&>div:last-child]:hidden"
        summary={
          <p>
            Marketlube is a growth partner and digital marketing agency in Calicut, Kerala, with {listed.length}{" "}
            services across three pillars for businesses in Kerala, across India and in the UAE and wider GCC.
            Strategy, creative and engineering sit in one team, and every rupee you spend has to earn its keep.
          </p>
        }
        actions={
          <>
            <Button href="/contact" size="lg" arrow>
              Start a project
            </Button>
            <Button href={whatsappHref("your services")} variant="glass" size="lg">
              <span className="flex items-center gap-2">
                <SocialIcon name="whatsapp" className="size-4" /> WhatsApp us
              </span>
            </Button>
            <HeroMoreLinks videos />
          </>
        }
        aside={<PillarIndex groups={groups} />}
      >
        {/* Phones (plan §5.5): grow word tile · brand work · build work, under the buttons */}
        <HeroStrip tiles={[{ kind: "word", word: "grow", bg: PILLAR_BLOCK.grow, fg: INK }, ...hubWork()]} />
      </PageHero>

      {/* The phone jump row sticks while any pillar is on screen */}
      <div className="relative">
        <PillarJump groups={groups} />
        {groups.map((g) => (
          <PillarSection
            key={g.key}
            pillar={g.key}
            items={g.items}
            // SEO release 1 (docs/research/product-seo-pages-2026-10-11/plan.md 4.1.6): one line under the software
            // services, to the products we have scoped and priced; only while that page is indexable (PRACTICES 5.2).
            // Xale as the platform (12 Oct 2026; plan.md 2.1 and 2.3): they are ready products on the Xale platform, the
            // founder's report with its label, and none has a customer yet
            after={
              g.key === "build" && proposalHubIndexable() ? (
                <p className="mt-5 max-w-[62ch] text-[1rem] leading-relaxed text-fg-2 sm:mt-6">
                  Want to see software before you ask for a quote? We publish ready products on the Xale platform (reported by our team), with their
                  sample screens, scope and prices:{" "}
                  <Link
                    href="/proposals"
                    className="font-medium text-fg underline decoration-line-3 underline-offset-4 transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300"
                  >
                    the software we design and build
                  </Link>
                  . None has a customer yet.
                </p>
              ) : undefined
            }
          />
        ))}
      </div>

      <EngageStrip />

      <CTABand
        title="Not sure where to start?"
        lead="Tell us what you sell and where. We'll review your ads, website and funnel, then recommend the two or three services that move revenue first."
      />
    </>
  );
}
