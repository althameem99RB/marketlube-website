/**
 * /videos — every film and reel we've made, on one page: the portfolio link
 * to share (founder, 14 Nov 2026: "we dont have view all button ... to view
 * all video as in like a portfolio link"). H1 "Videos" + a line, a short
 * intro, the pills (VideoPages.tsx), then the AI films (campaign rows,
 * filter and grid, as on /ai-videos), the client reels (as on /video-edits),
 * each closed by a link to its own page, the motion videos (founder, 16 Nov
 * 2026: "publish these video to our all video page, and in which sortable
 * under motion videos": its own gallery, the "Motion videos" pill jumps to
 * it), and the closing CTA.
 *
 * Every film plays in full, with sound, in the site-wide film viewer; the
 * two galleries are one viewer set, so next and previous run through all of
 * them. The AI films keep their "AI-made" label; the edits and the motion
 * videos never carry one.
 *
 * noindex, follow: the page repeats the two showcases, which are the
 * indexed pages and the only ones that state each film as a VideoObject
 * (SEO-KEYWORDS: a showcase owns its films). No JSON-LD here beyond the
 * crumbs, and no sitemap entry.
 */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AiVideoGallery } from "@/components/ai-videos/AiVideoGallery";
import { MOTION_ID, VideoPagesNav, VIDEOS_PATH, videoCounts } from "@/components/ai-videos/VideoPages";
import { CTABand } from "@/components/sections/CTABand";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { aiVideos } from "@/content/ai-videos";
import { motionVideos } from "@/content/motion-videos";
import { videoEdits } from "@/content/video-edits";
import { buildMetadata, SITE_URL } from "@/lib/seo";

const TITLE = "Videos: AI Films, Client Reels, Motion Videos";
const DESCRIPTION =
  "Every film and reel Marketlube has made, on one page: AI films, reels edited from our clients' own shoots and motion videos. Watch each in full.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: VIDEOS_PATH, noindex: true });

// a shared link shows the AI films' card (1200 × 630 JPEG; LinkedIn shows no WebP og:image)
const OG_IMAGE = {
  url: `${SITE_URL}/ai-videos/og.jpg`,
  width: 1200,
  height: 630,
  alt: "Every city has its rhythm, an AI film by Marketlube",
  type: "image/jpeg",
};
metadata.openGraph = { ...metadata.openGraph, images: [OG_IMAGE] };
metadata.twitter = { ...metadata.twitter, images: [OG_IMAGE] };

/** The one viewer set for both galleries */
const SET = "videos";

function PageLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="group/pl -my-2 inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-fg md:min-h-0">
      <span className="underline decoration-line-3 underline-offset-4 transition-colors duration-hover ease-hover group-hover/pl:decoration-fg">
        {children}
      </span>
      <ArrowRight aria-hidden className="size-3.5 transition-transform duration-hover-move ease-hover group-hover/pl:translate-x-1" />
    </Link>
  );
}

export default function VideosPage() {
  const n = videoCounts();

  return (
    <>
      <section className="pt-[calc(var(--nav-h)+1.75rem)] md:pt-[calc(var(--nav-h)+2.75rem)]">
        <div className="container-wide">
          <Breadcrumbs items={[{ name: "Videos", path: VIDEOS_PATH }]} />
          <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h1 className="lg:col-span-7">
              {/* the space between the two blocks never shows; it keeps the H1's text "Videos Every film…" */}
              <span className="block text-display-xl text-fg">Videos</span>{" "}
              <span className="mt-4 block max-w-[22ch] text-balance text-h3 font-medium text-fg-2">
                Every film and reel we&apos;ve made, on one page
              </span>
            </h1>
            <p className="max-w-[52ch] text-pretty text-[1.0625rem] leading-relaxed text-fg-2 lg:col-span-5">
              {/* phones: the counts only, so the films start sooner (the pills hide their counts there) */}
              <span className="tnum">{n.ai}</span> films we made with AI, <span className="tnum">{n.edits}</span> reels we
              edited from our clients&apos; own shoots and <span className="tnum">{n.motion}</span> motion videos
              <span className="max-md:hidden">
                , for brands in India, the UAE and Saudi Arabia. Open any of them to watch it in full, with sound
              </span>
              .
            </p>
          </div>
          <VideoPagesNav current="all" className="mt-8 lg:mt-10" />
        </div>
      </section>

      <AiVideoGallery
        videos={aiVideos}
        samplesOnly={false}
        heading="AI films"
        note="Made with AI and finished by our team: festive campaigns, product films and brand films. Previews play muted and short."
        set={SET}
        headingId="videos-ai"
        footer={<PageLink href="/ai-videos">How we make AI films, on the AI videos page</PageLink>}
      />

      <AiVideoGallery
        videos={videoEdits}
        samplesOnly={false}
        heading="Video edits"
        note="Each reel is a real client shoot, graded, cut, captioned and finished by our team. Previews play muted and short."
        set={SET}
        gridId="video-edit-grid"
        headingId="videos-edits"
        footer={<PageLink href="/video-edits">The video edits page</PageLink>}
      />

      <AiVideoGallery
        videos={motionVideos}
        samplesOnly={false}
        heading="Motion videos"
        note="Motion graphics we animate in code, frame by frame, in bold colour blocks: no stock footage. Previews play muted and short."
        set={SET}
        gridId="motion-video-grid"
        headingId={MOTION_ID}
      />

      <CTABand
        eyebrow="Videos"
        title="Got a launch, a shoot or a festival coming up?"
        lead="Tell us the product and the date. We'll come back with a script and an honest call on what to make with AI, what to shoot and how we'd edit it."
      />
    </>
  );
}
