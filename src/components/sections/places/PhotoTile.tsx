/**
 * A photograph (via next/image + the global loader) captioned by place or
 * subject. Unsplash placeholders carry a small credit and are never shown as
 * client work or as Marketlube's own team; Marketlube's own photos (no
 * credit) can say what they are. Flat, small radius, no glass; the
 * parent sets the size (aspect or grid row).
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import type { Photo } from "./markets";

export function PhotoTile({
  photo,
  className,
  sizes,
  priority = false,
  style,
  zoom = false,
}: {
  photo: Photo;
  className?: string;
  sizes: string;
  priority?: boolean;
  style?: CSSProperties;
  /** hover zoom — only when a parent `.group` link wraps the tile */
  zoom?: boolean;
}) {
  return (
    <figure className={cn("relative isolate overflow-hidden rounded-[8px] bg-surface-1", className)} style={style}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn(
          "object-cover",
          zoom && "transition-transform duration-hover-move ease-hover group-hover:scale-[1.03]",
        )}
        style={{ objectPosition: photo.pos ?? "50% 50%" }}
      />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/60 to-transparent" />
      <figcaption className="absolute inset-x-3 bottom-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-[0.75rem] leading-snug text-white sm:inset-x-4 sm:bottom-4 sm:text-[0.8125rem]">
        <span className="font-medium">{photo.place}</span>
        {photo.credit && <span className="text-white/70">Photo: {photo.credit} / Unsplash</span>}
      </figcaption>
    </figure>
  );
}
