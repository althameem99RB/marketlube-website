/**
 * A project's cover for grid tiles (Server Component). Real stills render
 * exactly as <Art> draws them (the flat ink ground, the image filling it);
 * concept mockups render through <MockArt>; a film cover rests on its
 * first-frame poster so no grid ever autoplays — the client tile plays
 * the reel on hover (see Reel.tsx). A project whose pictures show the
 * client's own site, not our build (clientSitePictures), is a flat block in
 * its accent with its name (<NameBlock>), never that site: here, so every
 * tile, ProjectCard rail and NextProject panel gets it.
 *
 * Stills are drawn here rather than through <Art>/<Media> (speed follow-up,
 * 1 Oct 2026): <Media> imports InViewVideo, a client component that looks
 * every video up in the whole media table, so any route that rendered a
 * tile shipped that table in its first-load JavaScript. A tile never plays
 * a video in place, so it needs neither.
 *
 * A still is drawn from its anchor (media-fit.ts anchorFor: media.ts
 * `position`, else its kind's, a site screenshot from the left top), on no
 * ground of its own: the tile's box behind it is the ink, or the mat where
 * the box draws the picture whole (src/lib/fit.ts drawFor).
 */
import Image from "next/image";
import type { Project } from "@/content/types";
import { cldSrc, isGoneItem, media } from "@/content/media";
import { anchorFor } from "@/content/media-fit";
import { MockArt } from "@/components/art/MockArt";
import { NameBlock } from "@/components/art/NameBlock";
import { posterSrc } from "@/app/work/_components/project-meta";

export function TileArt({ project, sizes, priority }: { project: Project; sizes: string; priority?: boolean }) {
  const clientSite = project.clientSitePictures;
  if (clientSite) return <NameBlock name={project.title} color={project.accent} label={clientSite.label} />;
  const cover = project.cover;
  // concept mockups get the tile's real `sizes` so the photos inside stay sharp but small
  if (cover.type === "mock") return <MockArt art={cover} sizes={sizes} priority={priority} />;
  const item = media[cover.key];
  // a cover whose file went with Cloudinary (src/lib/gone-media.ts): the project's flat block with its name
  if (isGoneItem(item)) return <NameBlock name={project.title} color={project.accent} />;
  if (item.kind === "video") {
    return (
      <Image
        src={posterSrc(item)}
        alt={item.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    );
  }
  // A still names its own crop anchor where it needs one (as in <Media>), else its kind's
  const position = anchorFor(cover.key);
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Image
        src={cldSrc(item)}
        alt={item.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={position ? { objectPosition: position } : undefined}
      />
    </div>
  );
}
