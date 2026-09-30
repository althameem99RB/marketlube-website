/**
 * One image frame for the case-study system: real screenshots (known size),
 * frames from our own films and Unsplash placeholders (fill + crop) render the same way — small
 * radius, a hairline so dark captures keep their edge, a quiet caption.
 * An image with a `loop` (ZAJEL's site scroll) gets its muted MP4 over it
 * (CaseLoop): poster first, the video only after load and only in view.
 */
import Image from "next/image";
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
          className={cn("object-cover", zoom || undefined)}
          style={{ objectPosition: position }}
        />
        {img.loop ? (
          // ZAJEL's site scroll: the image above is its poster (and the LCP); the loop joins after load
          <CaseLoop
            src={img.loop}
            className={cn("absolute inset-0 size-full object-cover", zoom || undefined)}
            style={{ objectPosition: position }}
          />
        ) : null}
      </div>
      {caption && img.caption ? (
        <figcaption className="mt-3 text-[0.8125rem] leading-snug text-fg-3">{img.caption}</figcaption>
      ) : null}
    </figure>
  );
}
