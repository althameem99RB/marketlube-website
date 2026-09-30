/**
 * /ai-videos — Marketlube's AI video showcase (SEO-KEYWORDS §1.1: no head
 * term; it must not compete with /services/ai-video-production and links
 * to it). H1 "AI videos" + "AI ad films, walkthroughs and reels by
 * Marketlube", a short honest intro
 * (what AI is good for, where a real shoot still wins), the filterable
 * films, how we make them, and the closing CTA.
 *
 * Everything comes from src/content/ai-videos.ts: adding a film is one
 * entry there. The page is noindex only while every entry is a sample slot
 * (no real film with a `src`). No VideoObject JSON-LD yet: the page plays
 * muted previews of up to 15 s and "Watch the full film" opens Drive, so the
 * marked-up film is not watchable here (PRACTICES §3, PENDING-FROM-FOUNDER
 * #24, BRIEF B5). Flip FULL_FILMS_ON_PAGE once each film plays in full on
 * this page (an on-page player or YouTube `film` data).
 */
import Link from "next/link";
import { AiVideoGallery } from "@/components/ai-videos/AiVideoGallery";
import { HowWeMake } from "@/components/ai-videos/HowWeMake";
import { posterFor } from "@/components/ai-videos/media";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { aiVideos, aiVideosLive, isLiveAiVideo, type AiVideo } from "@/content/ai-videos";
import { buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";

const PATH = "/ai-videos";
/* SEO-KEYWORDS §1.1, verbatim (56 with " | Marketlube"). Never the "AI video
   production" head term: /services/ai-video-production owns it. */
const TITLE = "AI Videos: Ad Films, Walkthroughs and Reels";
const DESCRIPTION =
  "AI films by Marketlube for brands in India and the UAE: Onam, Diwali and Eid campaigns, furniture product films, a Dubai courier film and a hill resort film.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, noindex: !aiVideosLive });

// a child openGraph object drops the root opengraph-image: share the first film's poster
const OG_IMAGE = `${SITE_URL}/ai-videos/every-city-has-its-rhythm.webp`;
metadata.openGraph = {
  ...metadata.openGraph,
  images: [{ url: OG_IMAGE, width: 1280, height: 720, alt: "Every city has its rhythm, an AI film by Marketlube" }],
};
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
 * VideoObject for each real film with a poster (Google needs a thumbnail).
 * The whole film is the Drive player (embedUrl) with its real running time;
 * the on-page MP4 is only a 15 s muted preview, so it's the contentUrl only
 * when a film has no full link.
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
        ...(v.full ? { embedUrl: embedOf(v.full) } : { contentUrl: abs(v.src) }),
        ...(v.length ? { duration: isoDuration(v.length) } : {}),
        ...(v.date ? { uploadDate: v.date } : {}),
        creator: { "@id": ORG_ID },
      },
    ];
  });
}

/** true once every marked-up film plays in full on this page (see the header note) */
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
                AI ad films, walkthroughs and reels by Marketlube
              </span>
            </h1>
            <div className="max-w-[52ch] space-y-4 text-pretty text-[1.0625rem] leading-relaxed text-fg-2 lg:col-span-5">
              <p>
                We&apos;ve made festive films for Onam, Diwali, Eid and Raksha Bandhan, product films for a furniture
                retailer, a courier film on Dubai&apos;s roads and a resort film set in the hills. AI shows what a
                shoot can&apos;t, like a sofa airlifted over a city. Our{" "}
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
              </p>
              <p>
                A real shoot still wins when people need to trust what they see: your team, real customers, food,
                testimonials and finished spaces. We&apos;ll tell you which one your brief needs, and our{" "}
                <Link href="/services/video-production" className={link}>
                  video production team
                </Link>{" "}
                shoots the rest. And some products are best rendered in 3D, like the{" "}
                <Link href="/case-studies/bosq" className={link}>
                  chair films we made for Bosq
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="pt-[clamp(1.5rem,4vw,3.5rem)]">
        <AiVideoGallery videos={aiVideos} samplesOnly={!aiVideosLive} />
      </div>

      <HowWeMake />

      <CTABand
        eyebrow="AI videos"
        title="Got a launch, a listing or a festival coming up?"
        lead="Tell us the product and the date. We'll come back with a script, style frames and an honest call on what to make with AI and what to shoot."
      />
    </>
  );
}
