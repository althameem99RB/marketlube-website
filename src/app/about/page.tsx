/**
 * /about — who Marketlube is (seo-architecture.md §5.3 "About").
 * Opens on the positioning: a growth partner, and the rule it works by —
 * every rupee a client spends has to earn its keep (a principle, never a
 * guaranteed-return claim). Hero (+ real-work film strip) → story + own
 * numbers → principles → timeline → the founders + the five crafts → meet
 * the team (Onam 2026) → how we work → the head office (real NAP) → CTA.
 * 9 sections, v3 "natural, not AI".
 * SEO: brand-navigational (SEO-KEYWORDS §1.1). The homepage owns "digital
 * marketing agency calicut" (PRACTICES §2.1), so the title and kicker are
 * brand-first and never carry that head term (X-13). The description is
 * built from the site-wide projects stat (content/stats.ts), so it follows
 * the countable/legacy stats switch and the portfolio count.
 * Schema: AboutPage in the /#website node, about the Organization — the
 * organisation itself (founding date, founders, logo) is declared once in
 * the layout's site graph, never again here (A4) — + BreadcrumbList via
 * crumbs. The founders block carries the Person pages' anchors.
 */
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { C, INK } from "@/components/sections/places/markets";
import { aboutStory, aboutStoryLinks, processSteps, timeline, values } from "@/content/company";
import { AUTHOR_KEYS, authors, site } from "@/content/site";
import { projectsStat } from "@/content/stats";
import { ORG_ID, SITE_URL, WEBSITE_ID, buildMetadata } from "@/lib/seo";
import { WorkStrip } from "./_components/WorkStrip";
import { Story } from "./_components/Story";
import { Values } from "./_components/Values";
import { Timeline } from "./_components/Timeline";
import { Crew } from "./_components/Crew";
import { MeetTheTeam } from "@/components/sections/MeetTheTeam";
import { HowWeWork } from "./_components/HowWeWork";
import { Office } from "./_components/Studio";
import { Disclosure } from "@/components/ui/Disclosure";
import hero from "./_components/hero.module.css";

const FOUNDERS = AUTHOR_KEYS.map((k) => ({ key: k, ...authors[k] }));

// Brand-first, no head term (X-13); already carries the brand, so no " | Marketlube" suffix
const TITLE = "About Marketlube: Our Story, Team and Office";
// "26 portfolio projects", the site-wide number from content/stats.ts (or "59+ projects delivered" if the legacy stats come back)
const PROJECTS = `${projectsStat.prefix ?? ""}${projectsStat.value}${projectsStat.suffix} ${projectsStat.label.toLowerCase()}`;
const DESCRIPTION = `Marketlube is the growth partner ${FOUNDERS.map((f) => f.name).join(" and ")} founded in ${site.address.city}, Kerala in ${site.founded}. Read our story, meet the team and see ${PROJECTS}.`;

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  absoluteTitle: true,
  description: DESCRIPTION,
  path: "/about",
});

function aboutJsonLd() {
  const url = `${SITE_URL}/about`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": `${url}#webpage`,
      url,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-IN",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      mainEntity: { "@id": ORG_ID },
    },
  ];
}

/** Hero aside: the rule we work by, on a flat lime block */
function Rule() {
  return (
    <aside
      aria-label="The rule we work by"
      className="flex flex-col justify-between gap-5 rounded-[8px] p-5 sm:gap-10 sm:p-6 md:p-8 lg:min-h-[21rem]"
      style={{ backgroundColor: C.lime, color: INK }}
    >
      <p className="text-[0.8125rem] font-semibold">The rule we work by</p>
      <div>
        {/* phones: full measure, so the line sets in 3 lines instead of 4 */}
        <p className="text-[clamp(1.75rem,1.4rem+1.6vw,2.875rem)] font-semibold leading-[1.02] tracking-[-0.04em] sm:max-w-[14ch]">
          Every rupee you spend with us has to earn its keep.
        </p>
        {/* phones: behind the hero's "Read more" (hero.module.css) */}
        <p className={`${hero.ruleMore} mt-4 max-w-[42ch] text-[0.9375rem] leading-relaxed text-[#0b0d12]/75 sm:mt-5`}>
          So before we design anything, we agree the number that matters, whether that&apos;s enquiries, sales or
          cost per lead, and every report answers to it.
        </p>
      </div>
    </aside>
  );
}

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutJsonLd()} />

      {/* 1 — Hero: growth partner + the rule, then the real-work film strip */}
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow={`About Marketlube · Calicut, since ${site.founded}`}
        title={["Your growth", "partner."]}
        kicker="About Marketlube: our story, the team and the office in Calicut"
        className={hero.hero}
        summary={
          <>
            {/* phones: the first sentence, whole; "Read more" shows the rest (no mid-sentence clamp) */}
            <p>
              Marketlube is a growth partner for brands in Kerala, across India and the GCC.{" "}
              <span className={hero.rest}>
                Strategists, designers, film-makers, engineers and media buyers work as one team at HiLITE Business Park,
                Calicut (Kozhikode). {`Since ${site.founded} we've`} built brands, websites, CRMs and campaigns,{" "}
                <span className="text-fg">planned together and measured by the same number.</span>
              </span>
            </p>
            {/* phones only: opens the summary + the rule's supporting line */}
            <Disclosure
              variant="more"
              summary="Read more"
              summaryOpen="Show less"
              className={`${hero.more} mt-1`}
              contentClassName="hidden"
            >
              {null}
            </Disclosure>
          </>
        }
        actions={
          <>
            {/* phones: slimmer sides so both sit on one row (360 px and up); "!" because
                max-[374px] sorts before max-sm in the CSS and would otherwise lose */}
            <Button href="/work" size="lg" arrow className="max-sm:px-5 max-[374px]:px-4!">
              See the work
            </Button>
            <Button href="#story" variant="glass" size="lg" className="max-sm:px-5 max-[374px]:px-4!">
              Read our story
            </Button>
          </>
        }
        aside={<Rule />}
      >
        <WorkStrip />
      </PageHero>

      {/* 2 — Story + Marketlube's own numbers */}
      <Story paragraphs={aboutStory} links={aboutStoryLinks} />

      {/* 3 — Principles */}
      <Values values={values} />

      {/* 4 — Timeline */}
      {timeline.length > 0 && <Timeline items={timeline.map(({ year, title, body }) => ({ year, title, body }))} />}

      {/* 5 — The founders (real names + titles, no photos or invented bios) + the five crafts */}
      <Crew
        founders={FOUNDERS.map(({ key, name, alternateName, jobTitle, url, page, consultTitle }) => ({
          key,
          name,
          alternateName,
          jobTitle,
          href: page ? url : undefined,
          // consultant spec §7.7: "AI consultant and SEO expert" / "Digital marketing consultant" (the registry's
          // consulting title without its place), and the booking link to the person page's consult section
          consultTitle: consultTitle?.replace(/ in Kerala$/, ""),
          consultHref: page && consultTitle ? `${url}#consult` : undefined,
        }))}
      />

      {/* 5b — Meet the team: Onam 2026 (a reel and two photos in a deck you flick through) */}
      {/* its link goes to how to apply, not /careers again: the Crew band just above already says "Careers at Marketlube" */}
      <MeetTheTeam link={{ href: "/careers#openings", label: "How to apply" }} />

      {/* 6 — How we work */}
      <HowWeWork steps={processSteps} />

      {/* 7 — Head office */}
      <Office />

      {/* 8 — CTA */}
      <CTABand
        eyebrow="Work with Marketlube"
        title="Let's build what's next."
        lead="Tell us where you want to be in 12 months. A strategist replies within one working day, and after a short call the plan, the numbers and the team follow in writing within 48 hours."
      />
    </>
  );
}
