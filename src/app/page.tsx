/**
 * Home — Calicut is the homepage (no separate city page). Fourteen compact
 * sections, one job each: hero, intro, the brand film, services, the video block (showreel,
 * reels, AI films), the proof run (selected work → case studies and the
 * live stores we built → numbers), how we work, industries, insights, FAQ
 * and the closing call to action. (The stores were their own strip; they
 * now close the case-study section, so the home has one proof run and fits
 * its phone budget.)
 * The two pinned scenes (showreel, work rail; desktop only) are split by
 * the reels strip so the page never scroll-jacks twice in a row. The AI
 * video teaser joins after the reels strip once the first real AI film is
 * in (VideoPair, which also renders the showreel).
 * Phones (mobile plan §6): services fold into Grow · Brand · Build tabs,
 * the showreel, reels and AI films share one block with three tabs (it
 * opens on the reels), the process and the case studies become swipe
 * rails — every word and link stays in the server HTML. 500+ words of
 * server-rendered copy sit under the motion layers.
 * JSON-LD: none of its own — the layout's @graph already carries
 * /#organization, /#website and /#localbusiness (SEO-PRACTICES §5.4).
 */
import { WorkWall } from "@/components/home/WorkWall";
import { HomeIntro } from "@/components/home/HomeIntro";
import { BrandFilm } from "@/components/home/BrandFilm";
import { ServicesBento } from "@/components/home/ServicesBento";
import { WorkRail } from "@/components/home/WorkRail";
import { StatsPresence } from "@/components/home/StatsPresence";
import { VideoPair } from "@/components/home/VideoPair";
import { ProofStory } from "@/components/home/ProofStory";
import { ProcessStory } from "@/components/home/process/ProcessStory";
import { IndustriesProof } from "@/components/home/IndustriesProof";
import { LatestInsights } from "@/components/home/LatestInsights";
import { HomeFaq } from "@/components/home/HomeFaq";
import { CTABand } from "@/components/sections/CTABand";
import { buildMetadata } from "@/lib/seo";

// hourly (the layout's daily rotation still turns once a day): the hand-picked
// insights pick up a scheduled post on its day (src/lib/publish.ts)
export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Digital Marketing Agency in Calicut (Kozhikode) | Marketlube",
  absoluteTitle: true,
  // the meta names three clients the page shows (SpiderWorks plan 24a-9, push 24a, 10 Oct 2026); title, H1 and capsule unchanged
  description:
    "Digital marketing agency in Calicut (Kozhikode) since 2022: ads, websites, software and video for brands like Clarix Education, Bosq and ZAJEL. Talk to us.",
  path: "/",
});

export default function Home() {
  return (
    <>
      {/* 1 · Hero (contains the page's only H1) */}
      <WorkWall />
      {/* 2 · Clients + manifesto + answer capsule */}
      <HomeIntro />
      {/* 2b · The brand film, "Get it sorted" (muted in view; sound one press away) */}
      <BrandFilm />
      {/* 3 · Services bento, grouped Grow / Brand / Build (tabs on phones) */}
      <ServicesBento />
      {/* 4 · Pinned statement + showreel (desktop pin; three films, one plays at a time), then
             5 · the reels strip and the AI video teaser once a real film exists (one video plays at a
             time; phones: one block with "Showreel · Reels · AI films" tabs, opening on the reels) */}
      <VideoPair />
      {/* 6 · Pinned selected-work rail (real client work, lime "all work" end tile) */}
      <WorkRail />
      {/* 7 · From the house of Marketlube — Xale, ReelsBuddy, Clarix, ZAJEL + the stores we built */}
      <ProofStory />
      {/* 8 · Numbers as flat colour tiles + Calicut/Dubai photos + markets index */}
      <StatsPresence />
      {/* 9 · How we work — five steps (desktop scroll story; a swipe rail on phones) */}
      <ProcessStory />
      {/* 10 · Industries + testimonial */}
      <IndustriesProof />
      {/* 11 · Latest insights */}
      <LatestInsights />
      {/* 12 · FAQ */}
      <HomeFaq />
      {/* 13 · Closing CTA */}
      <CTABand title="Let's grow." />
    </>
  );
}
