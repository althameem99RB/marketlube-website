/**
 * /video-edits — reels we edited from our clients' own shoots (founder, 12 Nov
 * 2026: "take best videos and post on our website"). H1 "Video edits" + a
 * line on what the edits are, a short intro that links to video production
 * and the AI films, the films (the AI films' gallery, tiles and film
 * viewer, src/content/video-edits.ts), and the closing CTA. Since 14 Nov
 * 2026 the pills under the intro switch between all videos (/videos), the AI
 * films and these, and a "View all N videos" band closes the reels.
 *
 * Every film plays in full, with sound, in the site-wide film viewer; each
 * has a VideoObject (src/lib/video-objects.ts) that says it was cut from the
 * client's own shoot. These are not AI films: no "AI-made" label anywhere.
 * SEO-KEYWORDS §1.1: a showcase with no head term; it must not compete with
 * /services/video-production.
 */
import Link from "next/link";
import { AiVideoGallery } from "@/components/ai-videos/AiVideoGallery";
import { VideoPagesNav, ViewAllVideos } from "@/components/ai-videos/VideoPages";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { videoEdits } from "@/content/video-edits";
import { buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";
import { aiVideoObjects, VIDEO_EDITS_PATH } from "@/lib/video-objects";

const PATH = VIDEO_EDITS_PATH;
/* SEO-KEYWORDS §1.1, verbatim (53 with " | Marketlube") */
const TITLE = "Video Edits: Client Reels, Graded and Cut";
const DESCRIPTION =
  "Reels we edited from our clients' own shoots in Kerala and the UAE: graded, cut on the beat, captioned and finished with motion graphics. Watch each in full.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const link = "text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg";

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
    "@id": `${SITE_URL}/services/video-production#service`,
    name: "Video production",
    url: `${SITE_URL}/services/video-production`,
  },
};

export default function VideoEditsPage() {
  const videos = aiVideoObjects(videoEdits, PATH);
  const collection = videos.length ? { ...collectionJsonLd, hasPart: videos.map((v) => ({ "@id": v["@id"] })) } : collectionJsonLd;

  return (
    <>
      <JsonLd data={[collection, ...videos]} />

      <section className="pt-[calc(var(--nav-h)+1.75rem)] md:pt-[calc(var(--nav-h)+2.75rem)]">
        <div className="container-wide">
          <Breadcrumbs items={[{ name: "Video edits", path: PATH }]} />
          <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h1 className="lg:col-span-7">
              {/* the space between the two blocks never shows; it keeps the H1's text "Video edits Reels…" */}
              <span className="block text-display-xl text-fg">Video edits</span>{" "}
              <span className="mt-4 block max-w-[22ch] text-balance text-h3 font-medium text-fg-2">
                Reels we cut from our clients&apos; own shoots
              </span>
            </h1>
            <p className="max-w-[52ch] text-pretty text-[1.0625rem] leading-relaxed text-fg-2 lg:col-span-5">
              Every reel here starts from a real client shoot. Our editors grade the footage, cut it on the beat, write
              the captions and build the motion graphics around the person speaking, for brands in Kerala and the UAE,
              from coaching and colleges to travel, business set-up and real estate. Planning a shoot? See our{" "}
              <Link href="/services/video-production" className={link}>
                video production
              </Link>
              , or the films we make with no shoot at all on our{" "}
              <Link href="/ai-videos" className={link}>
                AI videos
              </Link>{" "}
              page.
            </p>
          </div>
          {/* the video pages as one portfolio: every film and reel (/videos), the AI films, these */}
          <VideoPagesNav current="edits" className="mt-8 lg:mt-10" />
        </div>
      </section>

      <AiVideoGallery
        videos={videoEdits}
        samplesOnly={false}
        heading="Reels we've edited for clients"
        note="Each reel is a real client shoot, edited by our team. Previews play muted and short; open any reel to watch it in full, with sound."
        set="video-edits"
        gridId="video-edit-grid"
        footer={<ViewAllVideos from="edits" />}
      />

      <CTABand
        eyebrow="Video edits"
        title="Got footage that needs a sharp edit?"
        lead="Send us your shoot and the brief. We grade it, cut it to the beat and add captions and graphics in your brand, in English or Malayalam."
      />
    </>
  );
}
