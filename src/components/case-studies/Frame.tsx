/**
 * One image frame for the case-study system: real screenshots (known size),
 * frames from our own films and Unsplash placeholders (fill + crop) render the same way — small
 * radius, a hairline so dark captures keep their edge, a quiet caption.
 * An image with a `loop` (ZAJEL's site scroll) gets its muted MP4 over it
 * (CaseLoop): poster first, the video only after load and only in view.
 * `live` (a LiveLayer: a website we built, scrolling) takes the loop's place
 * over the same still, which stays the poster and the LCP.
 */
import Image from "next/image";
import type { ReactNode } from "react";
import type { CaseImage } from "@/content/case-studies";
import { cn } from "@/lib/cn";
import { CaseLoop } from "./CaseLoop";

export function Frame({
  img,
  sizes,
  aspect,
  className,
  boxClassName,
  preload = false,
  caption = true,
  zoom = false,
  live,
}: {
  img: CaseImage;
  sizes: string;
  /** CSS aspect-ratio ("16/10"); null = size from the parent (h-full) */
  aspect?: string | null;
  className?: string;
  boxClassName?: string;
  preload?: boolean;
  caption?: boolean;
  /** hover zoom hook (case.module.css .zoom) */
  zoom?: string | false;
  /** the living capture over this still (LiveLayer); replaces a `loop` */
  live?: ReactNode;
}) {
  const ratio =
    aspect === null
      ? undefined
      : (aspect ?? (img.width && img.height ? `${img.width}/${img.height}` : "4/3"));
  // screenshots anchor at the top (the page's head); photos and film frames at the centre
  const position = img.position ?? (img.kind === "screenshot" ? "top" : "center");

  return (
    <figure className={className}>
      <div
        className={cn(
          "relative overflow-hidden rounded-[10px] bg-bg-2 ring-1 ring-white/10",
          boxClassName,
        )}
        style={ratio ? { aspectRatio: ratio } : undefined}
      >
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes={sizes}
          preload={preload}
          // Next 16's preload no longer raises the priority: the hero still (the LCP) asks for it
          fetchPriority={preload ? "high" : undefined}
          className={cn("object-cover", zoom || undefined)}
          style={{ objectPosition: position }}
        />
        {live ??
          (img.loop ? (
            // ZAJEL's site scroll: the image above is its poster (and the LCP); the loop joins after load
            <CaseLoop
              src={img.loop}
              minWidth={img.loopMinWidth}
              className={cn("absolute inset-0 size-full object-cover", zoom || undefined)}
              style={{ objectPosition: position }}
            />
          ) : null)}
      </div>
      {caption && img.caption ? (
        <figcaption className="mt-3 text-[0.8125rem] leading-snug text-fg-3">{img.caption}</figcaption>
      ) : null}
    </figure>
  );
}
