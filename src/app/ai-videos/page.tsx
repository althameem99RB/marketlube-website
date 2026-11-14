/**
 * /ai-videos — Marketlube's AI video showcase (SEO-KEYWORDS §1.1: no head
 * term; it must not compete with /services/ai-video-production and links
 * to it). H1 "AI videos" + "AI brand, product and festive films by
 * Marketlube", a short intro (what we've made, what AI is good for, and the
 * AI-or-shoot guide, a plain-text mention until that post is public; on
 * phones its first sentence, the rest behind "Read more"), the filterable
 * films, how we make them (and where a real shoot still wins), and the
 * closing CTA. Since 14 Nov 2026 (founder: "we dont have view all button")
 * the pills under the intro switch between all videos (/videos), these and
 * the client edits, and a "View all N videos" band closes the films.
 *
 * Everything comes from src/content/ai-videos.ts: adding a film is one
 * entry there. The page is noindex only while every entry is a sample slot
 * (no real film with a `src`). Since 3 Oct 2026 every film plays in full,
 * with sound, on this page: a tile opens its self-hosted copy (`film`) in
 * the site-wide film viewer, and ?film=<id> links straight to it (the
 * canonical stays the clean path). Since 4 Oct 2026 each of those films
 * has VideoObject JSON-LD (PRACTICES §3: only a full film a visitor can
 * watch; SEO-V2 §5.1 #8), built in src/lib/video-objects.ts, which also
 * feeds the video sitemap; AI_FULL_FILMS_ON_PAGE there turns both off again.
 */
import Link from "next/link";
import { AiVideoGallery } from "@/components/ai-videos/AiVideoGallery";
import { HowWeMake } from "@/components/ai-videos/HowWeMake";
import { VideoPagesNav, ViewAllVideos } from "@/components/ai-videos/VideoPages";
import s from "@/components/ai-videos/ai-videos.module.css";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CopyLink } from "@/components/ui/CopyLink";
import { Disclosure } from "@/components/ui/Disclosure";
import { aiVideos, aiVideosLive } from "@/content/ai-videos";
import { buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";
import { aiVideoObjects } from "@/lib/video-objects";

const PATH = "/ai-videos";
/* SEO-KEYWORDS §1.1, verbatim (56 with " | Marketlube"). Never the "AI video
   production" head term: /services/ai-video-production owns it. */
const TITLE = "AI Videos: Brand, Product and Festive Films";
/* Release 16 (AI plan §1.1): the showcase owns "ai video ads examples" (the pillar owns the hiring query) */
// 27 Oct 2026: Tagus Global's three films (a Saudi mover) joined the showcase; 10 Nov 2026: its fourth (a car moved
// from Riyadh to Dubai) and Selvi Furniture's modern Deepavali film (founder: "post the tagus and selvi videos");
// 12 Nov 2026: its fifth (a car shipped from Jeddah to London)
const DESCRIPTION =
  "AI video ad examples for India, the UAE and Saudi Arabia: festive campaigns, furniture product films, a Dubai courier film and a Saudi mover's five films.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, noindex: !aiVideosLive });

// a child openGraph object drops the root opengraph-image: share the first film's poster, as a
// 1200 × 630 JPEG (scripts/agent-tools/share-cards.mjs; LinkedIn shows no WebP og:image)
const OG_IMAGE = {
  url: `${SITE_URL}/ai-videos/og.jpg`,
  width: 1200,
  height: 630,
  alt: "Every city has its rhythm, an AI film by Marketlube",
  type: "image/jpeg",
};
metadata.openGraph = { ...metadata.openGraph, images: [OG_IMAGE] };
metadata.twitter = { ...metadata.twitter, images: [OG_IMAGE] };

const link = "text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg";

/** The page is a collection of films, not a service (the pillar is the Service) */
const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}${PATH}#collection`,
  name: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  publisher: { "@id": ORG_ID },
  about: {
    "@type": "Service",
    "@id": `${SITE_URL}/services/ai-video-production#service`,
    name: "AI video production",
    url: `${SITE_URL}/services/ai-video-production`,
  },
};

export default function AiVideosPage() {
  const videos = aiVideoObjects();
  // the collection names its films (each declared in its own block below)
  const collection = videos.length ? { ...collectionJsonLd, hasPart: videos.map((v) => ({ "@id": v["@id"] })) } : collectionJsonLd;

  return (
    <>
      <JsonLd data={[collection, ...videos]} />

      <section className="pt-[calc(var(--nav-h)+1.75rem)] md:pt-[calc(var(--nav-h)+2.75rem)]">
        <div className="container-wide">
          <Breadcrumbs items={[{ name: "AI videos", path: PATH }]} />
          <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h1 className="lg:col-span-7">
              {/* the space between the two blocks never shows; it keeps the H1's text "AI videos AI brand…", not "videosAI" */}
              <span className="block text-display-xl text-fg">AI videos</span>{" "}
              <span className="mt-4 block max-w-[22ch] text-balance text-h3 font-medium text-fg-2">
                AI brand, product and festive films by Marketlube
              </span>
            </h1>
            {/* Phones: the first sentence, then "Read more" (the rest stays in the HTML), so the films
                start a screen sooner (mobile plan rule 2: proof before prose). From md up it reads as one
                paragraph. Where a real shoot still beats AI is in "How we make them", by the process. */}
            <div className="max-w-[52ch] text-pretty text-[1.0625rem] leading-relaxed text-fg-2 lg:col-span-5">
              Every AI video example on this page is our own work: festive films for Onam, Diwali, Eid and Raksha
              Bandhan, product films for a furniture retailer, a courier film on Dubai&apos;s roads, a resort film set
              in the hills and five films for Tagus Global, an international mover in Saudi Arabia.{" "}
              <Disclosure
                variant="more"
                openFrom="md"
                summary="Read more"
                summaryOpen="Show less"
                className={s.inlineFold}
                contentClassName="pt-1 md:inline md:pt-0"
              >
                AI shows what a shoot can&apos;t, like a sofa airlifted over a city. Our{" "}
                <Link href="/services/ai-video-production" className={link}>
                  AI video production
                </Link>{" "}
                team in Calicut scripts, directs and edits every film for brands in{" "}
                <Link href="/digital-marketing-agency-kerala" className={link}>
                  Kerala
                </Link>
                , across India and in the{" "}
                <Link href="/digital-marketing-agency-dubai" className={link}>
                  UAE
                </Link>
                . Deciding between{" "}
                {/* C26, the AI-or-shoot guide (wave 2 plan §8.2): plain text until its day (CopyLink) */}
                <CopyLink href="/blog/ai-video-ads-vs-shoot" className={link}>
                  AI video ads and a real shoot
                </CopyLink>
                ? Start with what the viewer needs to trust. Reels we cut from our clients&apos; own shoots are on our{" "}
                <Link href="/video-edits" className={link}>
                  video edits
                </Link>{" "}
                page.
              </Disclosure>
            </div>
          </div>
          {/* the video pages as one portfolio: every film and reel (/videos), these, the client edits */}
          <VideoPagesNav current="ai" className="mt-8 lg:mt-10" />
        </div>
      </section>

      {/* no spacer above the films: the gallery's own section padding is the gap, so they start sooner */}
      <AiVideoGallery
        videos={aiVideos}
        samplesOnly={!aiVideosLive}
        footer={aiVideosLive ? <ViewAllVideos from="ai" /> : undefined}
      />

      <HowWeMake />

      <CTABand
        eyebrow="AI videos"
        title="Got a launch, a listing or a festival coming up?"
        lead="Tell us the product and the date. We'll come back with a script, style frames and an honest call on what to make with AI and what to shoot."
      />
    </>
  );
}
