/**
 * A project's cover for grid tiles (Server Component). Real media and
 * concept mockups render through <Art>/<MockArt>; a film cover rests on its
 * first-frame poster so no grid ever autoplays — the client tile plays
 * the reel on hover (see Reel.tsx).
 */
import Image from "next/image";
import type { Project } from "@/content/types";
import { media } from "@/content/media";
import { Art } from "@/components/art/Art";
import { MockArt } from "@/components/art/MockArt";
import { posterSrc } from "@/app/work/_components/project-meta";

export function TileArt({ project, sizes, priority }: { project: Project; sizes: string; priority?: boolean }) {
  const cover = project.cover;
  if (cover.type === "media" && media[cover.key].kind === "video") {
    const item = media[cover.key];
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
  // concept mockups get the tile's real `sizes` so the photos inside stay sharp but small
  if (cover.type === "mock") return <MockArt art={cover} sizes={sizes} priority={priority} />;
  return <Art art={cover} sizes={sizes} priority={priority} />;
}
