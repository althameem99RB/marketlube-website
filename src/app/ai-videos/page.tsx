/**
 * /ai-videos — Marketlube's AI video showcase (SEO-KEYWORDS §1.1: no head
 * term; it must not compete with /services/ai-video-production and links
 * to it). H1 "AI videos" + "AI brand, product and festive films by
 * Marketlube", a short intro (what we've made, what AI is good for; on
 * phones its first sentence, the rest behind "Read more"), the filterable
 * films, how we make them (and where a real shoot still wins), and the
 * closing CTA.
 *
 * Everything comes from src/content/ai-videos.ts: adding a film is one
 * entry there. The page is noindex only while every entry is a sample slot
 * (no real film with a `src`). Since 3 Oct 2026 every film plays in full,
 * with sound, on this page: a tile opens its self-hosted copy (`film`) in
 * the site-wide film viewer, and ?film=<id> links straight to it (the
 * canonical stays the clean path). No VideoObject JSON-LD yet
 * (PRACTICES §3, PENDING-FROM-FOUNDER #24, BRIEF B5): flipping
 * FULL_FILMS_ON_PAGE is an SEO decision, and the markup it emits already
 * points at the on-page file (contentUrl).
 */
import Link from "next/link";
import { AiVideoGallery } from "@/components/ai-videos/AiVideoGallery";
import { HowWeMake } from "@/components/ai-videos/HowWeMake";
import { posterFor } from "@/components/ai-videos/media";
import s from "@/components/ai-videos/ai-videos.module.css";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Disclosure } from "@/components/ui/Disclosure";
import { aiVideos, aiVideosLive, isLiveAiVideo, type AiVideo } from "@/content/ai-videos";
import { buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";

const PATH = "/ai-videos";
/* SEO-KEYWORDS §1.1, verbatim (56 with " | Marketlube"). Never the "AI video
   production" head term: /services/ai-video-production owns it. */
const TITLE = "AI Videos: Brand, Product and Festive Films";
const DESCRIPTION =
  "AI films by Marketlube for brands in India and the UAE: Onam, Diwali and Eid campaigns, furniture product films, a Dubai courier film and a hill resort film.";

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

const abs = (url: string) => (url.startsWith("/") ? `${SITE_URL}${url}` : url);

/** seconds → ISO 8601 duration (32 → "PT32S", 75 → "PT1M15S") */
const isoDuration = (sec: number) => {
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `PT${m ? `${m}M` : ""}${s || !m ? `${s}S` : ""}`;
};

/** Drive's embeddable player for a Drive view link; other links pass through as-is */
const embedOf = (url: string) =>
  url.includes("drive.google.com/file/d/") ? url.replace(/\/view(\?.*)?$/, "/preview") : url;

/**
 * VideoObject for each real film with a poster (Google needs a thumbnail):
 * the whole film that plays on this page (`film`, contentUrl) with its real
 * running time; else the Drive player (embedUrl), else the preview.
 */
function videoJsonLd(list: AiVideo[]) {
  return list.filter(isLiveAiVideo).flatMap((v) => {
    const poster = posterFor(v);
    if (!poster || !v.src) return [];
    return [
      {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: v.title,
        description: v.brief,
        thumbnailUrl: abs(poster.src),
        ...(v.film ? { contentUrl: abs(v.film) } : v.full ? { embedUrl: embedOf(v.full) } : { contentUrl: abs(v.src) }),
        ...(v.length ? { duration: isoDuration(v.length) } : {}),
        ...(v.date ? { uploadDate: v.date } : {}),
        creator: { "@id": ORG_ID },
      },
    ];
  });
}

/** VideoObject markup on or off (see the header note: the films play in full here now) */
const FULL_FILMS_ON_PAGE = false;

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
  const videos = FULL_FILMS_ON_PAGE ? videoJsonLd(aiVideos) : [];

  return (
    <>
      <JsonLd data={[collectionJsonLd, ...videos]} />

      <section className="pt-[calc(var(--nav-h)+1.75rem)] md:pt-[calc(var(--nav-h)+2.75rem)]">
        <div className="container-wide">
          <Breadcrumbs items={[{ name: "AI videos", path: PATH }]} />
          <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h1 className="lg:col-span-7">
              <span className="block text-display-xl text-fg">AI videos</span>
              <span className="mt-4 block max-w-[22ch] text-balance text-h3 font-medium text-fg-2">
                AI brand, product and festive films by Marketlube
              </span>
            </h1>
            {/* Phones: the first sentence, then "Read more" (the rest stays in the HTML), so the films
                start a screen sooner (mobile plan rule 2: proof before prose). From md up it reads as one
                paragraph. Where a real shoot still beats AI is in "How we make them", by the process. */}
            <div className="max-w-[52ch] text-pretty text-[1.0625rem] leading-relaxed text-fg-2 lg:col-span-5">
              We&apos;ve made festive films for Onam, Diwali, Eid and Raksha Bandhan, product films for a furniture
              retailer, a courier film on Dubai&apos;s roads and a resort film set in the hills.{" "}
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
                .
              </Disclosure>
            </div>
          </div>
        </div>
      </section>

      {/* no spacer above the films: the gallery's own section padding is the gap, so they start sooner */}
      <AiVideoGallery videos={aiVideos} samplesOnly={!aiVideosLive} />

      <HowWeMake />

      <CTABand
        eyebrow="AI videos"
        title="Got a launch, a listing or a festival coming up?"
        lead="Tell us the product and the date. We'll come back with a script, style frames and an honest call on what to make with AI and what to shoot."
      />
    </>
  );
}
